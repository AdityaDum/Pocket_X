import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

REQUIRED_FILES = [
    "index.html",
    "advisor.html",
    "cards.html",
    "perks.html",
    "logo-studio.html",
    "assets/pocket-x-logo-monogram.jpg",
    "assets/pocket-x-logo-emblem.jpg",
    "styles.css",
    "src/app.js",
    "src/botEngine.js",
    "src/cardsData.js",
    "src/nav.js",
    "src/welcomeCanvas.js",
    "src/welcomePage.js",
    "src/cardsPage.js",
    "src/perksPage.js",
    "README.md",
]

for rel in REQUIRED_FILES:
    path = ROOT / rel
    assert path.exists(), f"Missing required file: {rel}"

PAGE_SCRIPT_PAIRS = [
    ("advisor.html", "src/app.js"),
    ("cards.html", "src/cardsPage.js"),
    ("perks.html", "src/perksPage.js"),
    ("index.html", "src/welcomePage.js"),
]

for html_rel, js_rel in PAGE_SCRIPT_PAIRS:
    html_text = (ROOT / html_rel).read_text(encoding="utf-8")
    js_text = (ROOT / js_rel).read_text(encoding="utf-8")
    html_ids = set(re.findall(r'id="([^"]+)"', html_text))
    referenced_ids = set(re.findall(r"getElementById\('([^']+)'\)", js_text))
    missing_ids = referenced_ids - html_ids
    assert not missing_ids, f"IDs referenced in {js_rel} missing in {html_rel}: {missing_ids}"

# Verify ES module imports across src/
for js_file in (ROOT / "src").glob("*.js"):
    src_text = js_file.read_text(encoding="utf-8")
    for imp in re.findall(r"from\s+'(\./[^']+)'", src_text):
        target = ROOT / "src" / imp.lstrip("./")
        assert target.exists(), f"Broken import {imp} in {js_file.name} -> {target}"

# Verify catalog contains Amex, HDFC, and jewellery support
cards_js = (ROOT / "src/cardsData.js").read_text(encoding="utf-8")
assert "HDFC Infinia" in cards_js
assert "Amex Platinum Travel" in cards_js
assert "jewellery" in cards_js

print("Verification passed: all 4 pages, DOM IDs, ES module imports, and card catalog entries are valid.")
