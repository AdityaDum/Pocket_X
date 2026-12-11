import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

REQUIRED_FILES = [
    "index.html",
    "styles.css",
    "src/app.js",
    "src/botEngine.js",
    "src/cardsData.js",
    "README.md",
]

for rel in REQUIRED_FILES:
    path = ROOT / rel
    assert path.exists(), f"Missing required file: {rel}"

html = (ROOT / "index.html").read_text(encoding="utf-8")
app_js = (ROOT / "src/app.js").read_text(encoding="utf-8")
bot_js = (ROOT / "src/botEngine.js").read_text(encoding="utf-8")
cards_js = (ROOT / "src/cardsData.js").read_text(encoding="utf-8")

# Verify every getElementById in app.js exists in index.html
html_ids = set(re.findall(r'id="([^"]+)"', html))
referenced_ids = set(re.findall(r"getElementById\('([^']+)'\)", app_js))
missing_ids = referenced_ids - html_ids
assert not missing_ids, f"IDs referenced in app.js but missing in index.html: {missing_ids}"

# Verify ES module import targets exist
for src_text in (app_js, bot_js):
    for imp in re.findall(r"from\s+'(\./[^']+)'", src_text):
        target = ROOT / "src" / imp.lstrip("./")
        assert target.exists(), f"Broken import {imp} -> {target}"

# Verify catalog contains Amex and HDFC cards as requested
assert "HDFC Infinia" in cards_js
assert "Amex Platinum Travel" in cards_js
assert "Amex Membership Rewards" in cards_js

print("Verification passed: all files, DOM IDs, ES module imports, and card catalog entries are valid.")
