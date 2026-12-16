#!/usr/bin/env python3
"""Capture app-bundle screens (mobile/www) for the in-app purchase review.

Build the bundle first (`cd sites/ffm/mobile && npm ci && npm run copy-assets`), then:

  python3 sites/ffm/store-art/tools/capture-review.py sites/ffm/mobile/www OUT_DIR en players

LOCALE is en or de; SCENE is players | paywall | title | bundle. SCENE bundle scrolls the Players page to the
bundle offer: nothing bought shows "All adventures", FULL=1 (one campaign owned) shows "Complete your
collection". The fake store reports no price, so the buy buttons show their generic labels. CHANNEL= (empty) uses the bundled Chromium instead of Chrome. The default viewport 414x896 at
3x gives 1242x2688 PNGs; convert them to JPEG for store-art/review/.

The default install is a fresh one: one player, no level cleared, nothing bought. That is
what App Review sees, and it shows that both products, the full unlock (Campaign I) and
Campaign II (Genius), are offered side by side on the Players page with no level to beat
first. FULL=1 makes the store own the full unlock, UPTO=n seeds a player who has cleared
levels 1..n; neither changes where Campaign II is offered. Needs Playwright with the Chrome
channel.
"""
import functools, http.server, json, os, socketserver, sys, threading
from pathlib import Path
from playwright.sync_api import sync_playwright

www, out, locale, scene = Path(sys.argv[1]), Path(sys.argv[2]), sys.argv[3], sys.argv[4]
width = int(sys.argv[5]) if len(sys.argv) > 5 else 414
height = int(sys.argv[6]) if len(sys.argv) > 6 else 896
out.mkdir(parents=True, exist_ok=True)
owns_full = os.environ.get("FULL") == "1"
upto = int(os.environ.get("UPTO", "0"))
PID = 'review-player'
name = 'Spieler 1' if locale == 'de' else 'Player 1'
PROFILES = {"version": 1, "activeProfileId": PID, "profiles": [{
    "id": PID, "name": name, "best": [], "history": [], "completed": list(range(1, upto + 1)), "completions": {}}]}
NOTICE = {"version": 1, "acknowledged": True, "acknowledged_at": "2026-11-18T00:00:00.000Z"}
seed = {
    "arithmoslayer:profiles": PROFILES,
    "arithmoslayer:first-open-notice": NOTICE,
}
if owns_full:
    seed["arithmoslayer:entitlement"] = {
        "version": 1, "entitled": True, "product_id": "arithmoslayer_full_unlock",
        "transaction_id": "t-full", "checked_at": "2026-11-18T00:00:00.000Z", "reason": "store_purchase"}
purchases = [{"productIdentifier": "arithmoslayer_full_unlock", "transactionId": "t-full"}] if owns_full else []
init = """
window.Capacitor = { Plugins: {
  Preferences: {
    get: async (o) => ({ value: localStorage.getItem(o.key) }),
    set: async (o) => { localStorage.setItem(o.key, o.value); },
    remove: async (o) => { localStorage.removeItem(o.key); },
    keys: async () => ({ keys: Object.keys(localStorage) }),
  },
  // A store account that owns nothing (or, with FULL=1, only the full unlock). No price is
  // reported, so the app shows its generic buy labels instead of an invented amount.
  NativePurchases: {
    getProduct: async () => ({ product: null }),
    getPurchases: async () => ({ purchases: %s }),
    purchaseProduct: async () => { throw new Error('cancelled'); },
    restorePurchases: async () => {},
    acknowledgePurchase: async () => {},
  },
} };
""" % json.dumps(purchases) + "".join("localStorage.setItem(%s, %s);\n" % (json.dumps(k), json.dumps(json.dumps(v))) for k, v in seed.items()) + f"""
localStorage.setItem('arithmoslayer:story-intro-open-shown', '1');
localStorage.setItem('ffm_locale', '{locale}');
"""


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


handler = functools.partial(Quiet, directory=str(www))
with socketserver.TCPServer(("127.0.0.1", 0), handler) as httpd:
    port = httpd.server_address[1]
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    with sync_playwright() as p:
        channel = os.environ.get("CHANNEL", "chrome")
        browser = p.chromium.launch(channel=channel) if channel else p.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH") or None)
        ctx = browser.new_context(viewport={"width": width, "height": height}, device_scale_factor=3,
                                  locale='de-DE' if locale == 'de' else 'en-US', is_mobile=True, has_touch=True)
        ctx.add_init_script(init)
        page = ctx.new_page()
        page.on("console", lambda m: m.type == "error" and print("console:", m.text))
        page.goto(f"http://127.0.0.1:{port}/index.html")
        page.wait_for_timeout(2500)
        # The "what is new" notice shows once per version; a reviewer taps through it, so does the capture.
        cont = page.get_by_role("button", name="Continue")
        if cont.count() and cont.first.is_visible():
            cont.first.click()
            page.wait_for_timeout(800)
        if scene in ("players", "paywall", "bundle"):
            page.locator("#title-family-btn").click()
            page.wait_for_timeout(1000)
            page.wait_for_selector("[data-entitlement-campaign2]", timeout=5000)
            # Scroll the Players page so the switch and both products are in view, and the
            # player list above is scrolled out completely: the switch (its box includes the
            # dragons' overhang) starts right at the sheet's inner top edge, so no sliver of
            # the list's pagination buttons is left at the top of the shot.
            page.evaluate("""() => {
              const pageEl = document.getElementById('local-profiles');
              const sw = document.getElementById('genius-campaign');
              const inner = pageEl.getBoundingClientRect().top + pageEl.clientTop;
              pageEl.scrollTop += sw.getBoundingClientRect().top - inner - 2;
            }""")
            page.wait_for_timeout(400)
        if scene == "bundle":
            page.wait_for_selector(".entitlement-bundle", timeout=5000)
            page.evaluate("""() => {
              const pageEl = document.getElementById('local-profiles');
              const b = document.querySelector('.entitlement-bundle').getBoundingClientRect();
              const r = pageEl.getBoundingClientRect();
              pageEl.scrollTop += b.top - r.top - (r.height - b.height) / 2;
            }""")
            page.wait_for_timeout(500)
        if scene == "paywall":
            page.locator("#genius-campaign-btn").click()
            page.wait_for_selector(".paywall-card", timeout=5000)
            page.wait_for_timeout(600)
        target = out / f"{scene}-{locale}-{width * 3}x{height * 3}.png"
        page.screenshot(path=str(target))
        print(target)
        browser.close()
    httpd.shutdown()
