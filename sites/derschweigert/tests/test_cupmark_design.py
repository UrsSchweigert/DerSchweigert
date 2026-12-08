"""Guards for the Cupmark pages' design: what the redesign removed must not creep back, and the
self-hosted stylesheet and fonts the pages depend on must exist.

test_app.py pins the content (section order, prices, legal texts); this file pins the craft."""

from pathlib import Path
import re

from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)

STATIC = Path(__file__).parent.parent / "static"
PAGES = ("/cupmark", "/cupmark/en")
CSS = (STATIC / "cupmark.css").read_text(encoding="utf-8")


def test_cupmark_pages_show_no_developer_notes():
    # Three "TODO" lines (the TestFlight link, the screenshots) used to render for visitors.
    for path in PAGES:
        html = client.get(path).text
        assert "TODO" not in html, path
        assert "cm-todo" not in html, path


def test_cupmark_pages_have_no_section_labels():
    # Hallmark's floor: no eyebrows. Each section's own heading says what it is.
    for path in PAGES:
        html = client.get(path).text
        assert 'class="eyebrow"' not in html, path


def test_cupmark_hero_leads_with_the_tagline_not_a_paragraph():
    expected = {
        "/cupmark": ("Wissen, wie ein Kaffee schmeckt.", "Bevor die Packung offen ist: scannen, festhalten, bewerten."),
        "/cupmark/en": ("Know how a coffee tastes.", "Before you open the bag: scan, log, rate."),
    }
    for path, (tagline, sentence) in expected.items():
        html = client.get(path).text
        assert f'<p class="cm-tagline">{tagline}</p>' in html, path
        assert sentence in html, path
        # The brand stays the page's h1; the tagline is display type, not a second heading.
        assert re.findall(r"<h1[^>]*>(.*?)</h1>", html) == ["Cupmark"], path


def test_the_sentence_that_left_the_hero_lives_in_the_app_section():
    # Moved, not dropped: a redesign keeps every claim the page made.
    expected = {
        "/cupmark": "Alles per Tipp und aus Listen – und wenn du zustimmst, helfen deine Bewertungen auch anderen.",
        "/cupmark/en": "Everything is a tap or a pick from a list – and if you agree, your ratings help others too.",
    }
    for path, sentence in expected.items():
        html = client.get(path).text
        app_section = html.split('id="app"', 1)[1].split("</section>", 1)[0]
        assert sentence in app_section, path


def test_cupmark_pages_link_the_shared_stylesheet_and_no_inline_theme():
    for path in PAGES:
        html = client.get(path).text
        assert '<link rel="stylesheet" href="/static/cupmark.css" />' in html, path
        assert "<style" not in html, path
        # An inline colour beats the stylesheet: one of them once made the test-band footnote
        # dark text on the dark test band.
        assert not re.search(r'style="[^"]*\bcolor\s*:', html), path


def test_cupmark_assets_resolve_and_nothing_is_third_party():
    for path in PAGES:
        assert client.get(path).status_code == 200
    assert client.get("/static/cupmark.css").status_code == 200
    urls = re.findall(r'url\(\s*["\']?([^"\')]+)', CSS)
    assert urls, "the stylesheet should reference its fonts and the marble plate"
    for url in urls:
        assert url.startswith("/static/"), url
        assert (STATIC / url.removeprefix("/static/")).is_file(), url
        assert client.get(url).status_code == 200, url
    assert "http" not in CSS.replace("http-equiv", "")
    assert "fonts.googleapis" not in CSS


def test_self_hosted_fonts_ship_with_their_licences():
    # The pages say they load no third-party fonts; that is only true if the files are ours,
    # and the OFL asks that its text travels with them.
    for font, licence in (
        ("bodoni-moda-latin-opsz-normal.woff2", "OFL-bodoni-moda.txt"),
        ("geist-latin-wght-normal.woff2", "OFL-geist.txt"),
    ):
        assert (STATIC / "fonts" / font).stat().st_size > 10_000, font
        assert "SIL OPEN FONT LICENSE" in (STATIC / "fonts" / licence).read_text(encoding="utf-8"), licence


def test_the_marble_plate_is_named_in_the_page_not_only_the_stylesheet():
    # test_app.py requires the pages themselves to reference marble.jpg; the hero band does it
    # through a custom property that cupmark.css paints.
    for path in PAGES:
        html = client.get(path).text
        assert "--cm-marble: url(/static/projects/cupmark/marble.jpg)" in html, path
    assert "var(--cm-marble)" in CSS


def test_stylesheet_keeps_hallmarks_floor():
    # The first line is the stamp; labels are never tracked capitals; nothing animates "all".
    assert CSS.startswith("/* Hallmark "), CSS[:40]
    assert "text-transform: uppercase" not in CSS
    assert "transition: all" not in CSS
    assert not re.search(r"letter-spacing:\s*0?\.[1-9]", CSS), "tracked (positive letter-spacing) labels are banned"
    assert "overflow-x: clip" in CSS
    assert "prefers-reduced-motion: reduce" in CSS
    # Colours and fonts are declared once, as tokens, on the page body.
    after_tokens = CSS.split("body.cm-page::before", 1)[1]
    assert not re.search(r"#[0-9A-Fa-f]{3,8}\b", after_tokens), "literal colour outside the token block"
