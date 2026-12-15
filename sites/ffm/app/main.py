from flask import Blueprint, request, jsonify, make_response, current_app, abort
import bcrypt
import sys
import stripe
import hmac
import re
from .jwt_utils import decode_auth_token, InvalidAuthToken, TYPE_ACCESS
from .models import (
    MIN_FIRST_GRADE_YEAR, MAX_FIRST_GRADE_YEAR,
    CHANGE_EMAIL_TTL_SECONDS,
    get_user, update_user_first_grade_year, update_user_hero,
    get_user_by_email, set_password_hash, set_pending_email,
    create_token, delete_user,
    get_level_scores, put_level_score,
    CAMPAIGN_IDS, get_high_score, put_high_score,
    put_score_history, get_score_history,
    get_leaderboard,
    SPEEDRUN_MAX_LEVEL_MS, SPEEDRUN_MIN_LEVEL_MS, SPEEDRUN_TOTAL_TOLERANCE_MS,
    get_speedrun_leaderboard, get_speedrun_records, put_speedrun_run,
)
from .validation import is_valid_int
from . import mailer
from . import levels
from . import entitlements
from . import legal_texts
from . import visits

main_bp = Blueprint('api', __name__, url_prefix='/api')


def require_auth():
    """Validate the bearer access token via the shared validator
    (app/jwt_utils.py) and return the CURRENT username. Every protected
    route (incl. billing) goes through this single choke point."""
    auth_header = request.headers.get('Authorization', '')
    if not auth_header.startswith('Bearer '):
        abort(401, description="Unauthorized")
    token = auth_header[7:]
    try:
        user = decode_auth_token(token, TYPE_ACCESS)
    except InvalidAuthToken:
        abort(401, description="Unauthorized")
    return user['username']


@main_bp.route('/health', methods=['GET'])
def health():
    return jsonify({"ok": True}), 200


@main_bp.route('/levels/<int:level_num>', methods=['GET'])
def get_level(level_num):
    """Deliver premium configuration only after a fresh entitlement check."""
    cfg = levels.get_level_config(level_num)
    if not cfg:
        return jsonify(error='level_not_found'), 404
    if level_num > entitlements.FREE_LEVELS and current_app.config['ACCESS_CONTROL_ENABLED']:
        username = require_auth() if request.headers.get('Authorization') else None
        allowed, code, status = entitlements.require_level_access(username, level_num)
        if not allowed:
            errors = {401: 'registration_required', 403: 'verification_required', 402: 'payment_required'}
            return jsonify(error=errors[code], access=status), code
    if request.args.get('include_baseline') != '1':
        cfg.pop('baseline_score', None)
    return jsonify(cfg)


@main_bp.after_request
def private_api_response(response):
    response.headers['Cache-Control'] = 'private, no-store'
    response.vary.add('Authorization')
    return response


# Levels per campaign and how many of them anyone may play (keep equal to the game's TOTAL_LEVELS /
# FREE_LEVELS constants: static/game/levels.js, campaign2/, campaign3/). Campaign I's free levels are
# entitlements.FREE_LEVELS.
CAMPAIGN_LEVELS = {1: 60, 2: 40, 3: 30}
CAMPAIGN_FREE_LEVELS = {2: 3, 3: 3}


def campaign_arg(source, default=1):
    """The `campaign` value of a request (query or JSON), or None when it is not a campaign we have."""
    raw = source.get('campaign', default)
    # Only a whole number: JSON 2.5 or true must not be truncated into a valid campaign.
    if isinstance(raw, str) and re.fullmatch(r'[0-9]{1,3}', raw):
        raw = int(raw)
    if isinstance(raw, bool) or not isinstance(raw, int):
        return None
    return raw if raw in CAMPAIGN_IDS else None


HERO_ID_RE = re.compile(r'[a-z][a-z0-9-]{0,31}')


@main_bp.route('/profile', methods=['GET'])
def profile():
    username = require_auth()
    user = get_user(username)
    if not user:
        abort(404)

    scores = get_level_scores(username)
    hs = get_high_score(username)
    # One personal best per campaign. `high_score` stays campaign I's, as it always was.
    bests = {}
    for campaign in CAMPAIGN_IDS:
        best = hs if campaign == 1 else get_high_score(username, campaign)
        bests[str(campaign)] = {"score": best['high_score'], "achieved_at": best['achieved_at']} if best else None

    return jsonify({
        "user": {
            "username": user['username'],
            "first_grade_year": user['first_grade_year'],
            "hero": user['hero'],
            "email": user['email'],
            "email_verified": user['email_verified'],
            "pending_email": user['pending_email'],
        },
        "high_score": {"score": hs['high_score'], "achieved_at": hs['achieved_at']} if hs else None,
        "high_scores": bests,
        "scores": scores,
    }), 200


@main_bp.route('/profile', methods=['PATCH'])
def update_profile():
    username = require_auth()
    user = get_user(username)
    if not user:
        abort(404)

    data = request.get_json()
    if not isinstance(data, dict) or not ('first_grade_year' in data or 'hero' in data):
        return jsonify({"error": "Invalid input"}), 400

    first_grade_year = user['first_grade_year']
    hero = user['hero']

    if 'first_grade_year' in data:
        first_grade_year = data['first_grade_year']
        if first_grade_year is not None:
            if not is_valid_int(first_grade_year, MIN_FIRST_GRADE_YEAR, MAX_FIRST_GRADE_YEAR):
                return jsonify({"error": f"first_grade_year must be between {MIN_FIRST_GRADE_YEAR} and {MAX_FIRST_GRADE_YEAR}"}), 400

    if 'hero' in data:
        hero = data['hero']
        if hero is not None and not (isinstance(hero, str) and HERO_ID_RE.fullmatch(hero)):
            return jsonify({"error": "hero must be null or a lowercase id"}), 400

    if 'first_grade_year' in data:
        update_user_first_grade_year(username, first_grade_year)
    if 'hero' in data:
        update_user_hero(username, hero)

    return jsonify({
        "user": {"username": username, "first_grade_year": first_grade_year, "hero": hero}
    }), 200


@main_bp.route('/profile/password', methods=['POST'])
def update_password():
    username = require_auth()
    user = get_user(username)
    if not user:
        abort(404)

    data = request.get_json()
    if not data:
        return jsonify({"error": "Invalid input"}), 400

    current_password = data.get('current_password', '')
    new_password = data.get('new_password', '')

    if not bcrypt.checkpw(current_password.encode('utf-8'), user['password_hash'].encode('utf-8')):
        return jsonify({"error": "Invalid current password"}), 401

    if not new_password or len(new_password) < 8 or len(new_password) > 128:
        return jsonify({"error": "Password must be 8-128 characters"}), 400

    password_hash = bcrypt.hashpw(new_password.encode('utf-8'), bcrypt.gensalt(rounds=12)).decode('utf-8')
    set_password_hash(username, password_hash)

    return jsonify({"ok": True}), 200


@main_bp.route('/profile/email', methods=['POST'])
def update_email():
    username = require_auth()
    user = get_user(username)
    if not user:
        abort(404)

    data = request.get_json()
    if not data:
        return jsonify({"error": "Invalid input"}), 400

    new_email = data.get('new_email', '').strip()
    current_password = data.get('current_password', '')

    if not bcrypt.checkpw(current_password.encode('utf-8'), user['password_hash'].encode('utf-8')):
        return jsonify({"error": "Invalid current password"}), 401

    if not new_email or '@' not in new_email:
        return jsonify({"error": "Valid email required"}), 400

    if new_email == user['email']:
        return jsonify({"error": "New email must be different from current email"}), 400

    existing = get_user_by_email(new_email)
    if existing and existing['username'] != username:
        return jsonify({"error": "Email address already in use"}), 409

    set_pending_email(username, new_email)
    token = create_token(username, 'change_email', CHANGE_EMAIL_TTL_SECONDS, new_email=new_email)
    locale = data.get('locale')
    if locale not in legal_texts.SUPPORTED_LANGUAGES:
        locale = 'en'  # pre-existing default/only behavior before locale propagation
    try:
        mailer.send_email_change_confirmation(new_email, username, token, language=locale)
    except Exception as exc:
        print(f"send_email_change_confirmation failed for {username}: {exc}", file=sys.stderr)

    return jsonify({"pending_email": new_email}), 200


@main_bp.route('/profile', methods=['DELETE'])
def delete_account():
    """Permanently delete the caller's account. Requires the current
    password as a second confirmation factor (beyond whatever the frontend
    already asks), same pattern as changing password/email."""
    username = require_auth()
    user = get_user(username)
    if not user:
        abort(404)

    data = request.get_json(silent=True) or {}
    current_password = data.get('current_password', '')
    if not bcrypt.checkpw(current_password.encode('utf-8'), user['password_hash'].encode('utf-8')):
        return jsonify({"error": "Invalid current password"}), 401

    from .billing import prepare_account_deletion
    try:
        prepare_account_deletion(username)
    except ValueError as exc:
        if str(exc) not in {'billing_busy', 'billing_conflict', 'version_mismatch'}:
            raise
        return jsonify(error='billing_busy', message='Resolve the pending code redemption before deleting your account.'), 409
    except stripe.StripeError:
        current_app.logger.error('Account deletion blocked by Stripe failure')
        return jsonify(error='billing_provider_unavailable'), 503
    delete_user(username)

    # Clear the refresh cookie too, so the deleted session can't be used to
    # silently mint a fresh access token via /auth/refresh.
    response = make_response(jsonify({"ok": True}), 200)
    response.set_cookie(
        "refresh_token", "",
        max_age=0, expires=0,
        httponly=True, secure=True, samesite='Strict',
    )
    return response


@main_bp.route('/score', methods=['POST'])
def submit_score():
    username = require_auth()

    data = request.get_json()
    if not data:
        return jsonify({"error": "Invalid input"}), 400

    level = data.get('level')
    score = data.get('score')
    difficulty = data.get('difficulty', '').strip()

    if not is_valid_int(level, 1, 60):
        return jsonify({"error": "Invalid input"}), 400
    if not is_valid_int(score, min_value=0):
        return jsonify({"error": "Invalid input"}), 400
    if difficulty not in ("easy", "medium", "hard"):
        return jsonify({"error": "Invalid input"}), 400

    allowed, code, status = entitlements.require_level_access(username, level)
    if not allowed:
        return jsonify({"error": "premium_access_required", "access": status}), code

    saved, personal_best = put_level_score(username, level, score, difficulty)
    return jsonify({"saved": saved, "personal_best": personal_best}), 200


@main_bp.route('/high-score', methods=['POST'])
def submit_high_score():
    username = require_auth()

    data = request.get_json()
    if not data:
        return jsonify({"error": "Invalid input"}), 400

    score = data.get('score')
    if not is_valid_int(score, min_value=0):
        return jsonify({"error": "Invalid input"}), 400

    campaign = campaign_arg(data)
    if campaign is None:
        return jsonify({"error": "Invalid input"}), 400

    if current_app.config.get('ACCESS_CONTROL_ENABLED'):
        level = data.get('level')
        if not is_valid_int(level, 1, CAMPAIGN_LEVELS[campaign]):
            return jsonify({"error": "level_required"}), 400
        if campaign == 1:
            allowed, code, status = entitlements.require_level_access(username, level)
        else:
            # Genius and Angles are web-subscription content: the same switch as Campaign I's, with their own free levels.
            status = entitlements.get_access_status(username)
            allowed = level <= CAMPAIGN_FREE_LEVELS[campaign] or not status['access_control_enabled'] or status['premium_access']
            code = 403 if status['reason'] == 'unverified' else 402
        if not allowed:
            return jsonify({"error": "premium_access_required", "access": status}), code

    user = get_user(username)
    first_grade_year = user['first_grade_year'] if user else None

    saved, record = put_high_score(username, score, first_grade_year, campaign)
    put_score_history(username, score, campaign)
    return jsonify({
        "saved": saved,
        "campaign": campaign,
        "high_score": record['high_score'],
        "achieved_at": record['achieved_at'],
    }), 200


@main_bp.route('/leaderboard', methods=['GET'])
def leaderboard():
    first_grade_year_param = request.args.get('first_grade_year')
    first_grade_year_filter = None
    if first_grade_year_param is not None:
        try:
            first_grade_year_filter = int(first_grade_year_param)
        except ValueError:
            return jsonify({"error": "Invalid first_grade_year filter"}), 400
        if not (MIN_FIRST_GRADE_YEAR <= first_grade_year_filter <= MAX_FIRST_GRADE_YEAR):
            return jsonify({"error": "Invalid first_grade_year filter"}), 400

    campaign = campaign_arg(request.args)
    if campaign is None:
        return jsonify({"error": "Invalid campaign"}), 400

    global_entries, grouped_entries = get_leaderboard(first_grade_year_filter, campaign)

    return jsonify({
        "campaign": campaign,
        "first_grade_year_filter": first_grade_year_filter,
        "global_entries": global_entries,
        "grouped_entries": grouped_entries,
    }), 200


@main_bp.route('/speedrun/run', methods=['POST'])
def submit_speedrun_run():
    """Store a finished continuous run.

    The server cannot re-run a run, so it validates the shape of the report
    (sixty distinct levels from 1 to 60, every split a plausible time, the total
    equal to the splits) and records it. A run that fails that shape is a bug in
    the client, not a cheat to be tolerated.
    """
    username = require_auth()

    data = request.get_json()
    if not data:
        return jsonify({"error": "Invalid input"}), 400

    total_ms = data.get('total_ms')
    splits = data.get('splits')
    if not is_valid_int(total_ms, min_value=SPEEDRUN_MIN_LEVEL_MS, max_value=60 * SPEEDRUN_MAX_LEVEL_MS):
        return jsonify({"error": "Invalid input"}), 400
    if not isinstance(splits, list) or len(splits) != 60:
        return jsonify({"error": "Invalid input"}), 400

    levels_seen = set()
    split_total = 0
    clean_splits = []
    for split in splits:
        if not isinstance(split, dict):
            return jsonify({"error": "Invalid input"}), 400
        level = split.get('level')
        ms = split.get('ms')
        if not is_valid_int(level, 1, 60) or level in levels_seen:
            return jsonify({"error": "Invalid input"}), 400
        if not is_valid_int(ms, min_value=SPEEDRUN_MIN_LEVEL_MS, max_value=SPEEDRUN_MAX_LEVEL_MS):
            return jsonify({"error": "Invalid input"}), 400
        levels_seen.add(level)
        split_total += ms
        clean_splits.append({"level": level, "ms": ms})

    if abs(split_total - total_ms) > SPEEDRUN_TOTAL_TOLERANCE_MS:
        return jsonify({"error": "Invalid input"}), 400

    user = get_user(username)
    first_grade_year = user['first_grade_year'] if user else None
    result = put_speedrun_run(username, total_ms, clean_splits, first_grade_year)
    return jsonify(result), 200


@main_bp.route('/speedrun/records', methods=['GET'])
def speedrun_records():
    """The signed-in player's central speedrun records."""
    username = require_auth()
    return jsonify(get_speedrun_records(username)), 200


@main_bp.route('/speedrun/leaderboard', methods=['GET'])
def speedrun_leaderboard():
    """Overall speedrun records: fastest finished runs and fastest levels."""
    return jsonify(get_speedrun_leaderboard()), 200


@main_bp.route('/profile/score-history', methods=['GET'])
def score_history():
    username = require_auth()
    user = get_user(username)
    if not user:
        abort(404)

    campaign = campaign_arg(request.args)
    if campaign is None:
        return jsonify({"error": "Invalid campaign"}), 400
    history = get_score_history(username, campaign=campaign)
    return jsonify({"history": history}), 200


@main_bp.route('/visit', methods=['POST'])
def record_visit():
    """Record a unique visitor. Fire-and-forget endpoint, no auth required.

    Returns 204 on success, 503 on botocore error. Errors are logged
    but not exposed to client (to prevent information leakage).
    """
    from botocore.exceptions import ClientError, BotoCoreError

    try:
        visits.record_visit()
        return '', 204
    except (ClientError, BotoCoreError) as e:
        current_app.logger.error(f"Error recording visit: {e}")
        return jsonify({"error": "service_unavailable"}), 503


def _constant_time_compare(a, b):
    """Compare two strings in constant time to prevent timing attacks."""
    return hmac.compare_digest(a, b) if isinstance(a, str) and isinstance(b, str) else False


@main_bp.route('/admin/visits', methods=['GET'])
def admin_visits():
    """Get daily unique visitor counts. Requires Bearer token auth.

    Returns daily aggregates and total (daily-unique page-loads, not people).
    """
    from botocore.exceptions import ClientError, BotoCoreError

    token = current_app.config.get('ADMIN_VISITS_TOKEN', '')

    if not token:
        abort(403, description="Admin visits endpoint not configured")

    auth_header = request.headers.get('Authorization', '')
    if not auth_header.startswith('Bearer '):
        abort(403, description="Unauthorized")

    provided_token = auth_header[7:]

    if not _constant_time_compare(provided_token, token):
        abort(403, description="Unauthorized")

    try:
        data = visits.get_all_daily_unique_visits()
        return jsonify({
            "daily_counts": data['daily_counts'],
            "total": data['total'],
            "note": "total is sum of daily-unique counts (daily-unique page-loads, not unique people)",
        }), 200
    except (ClientError, BotoCoreError) as e:
        current_app.logger.error(f"Error fetching admin visits: {e}")
        abort(500, description="Internal server error")
