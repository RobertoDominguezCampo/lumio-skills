#!/usr/bin/env bash
# qa.sh: visual + structural check of a built deck.
# Usage: bash scripts/qa.sh Deck.pptx
# Output (next to the deck): Deck.pdf, Deck_qa/slide-NN.png, Deck_qa/contact-sheet.png
# and a per-slide count of animation effects PowerPoint will recognise.
set -euo pipefail
DECK="$1"; DIR=$(cd "$(dirname "$DECK")" && pwd); BASE=$(basename "$DECK" .pptx); QA="$DIR/${BASE}_qa"
rm -rf "$QA" && mkdir -p "$QA"

# 1. XML is valid
TMP=$(mktemp -d); (cd "$TMP" && unzip -q "$DIR/$BASE.pptx" && xmllint --noout ppt/slides/*.xml) && echo "XML ok"

# 2. Render (LibreOffice). Aptos is previewed with Inter, so spacing can differ a little from PowerPoint.
soffice --headless --convert-to pdf --outdir "$DIR" "$DIR/$BASE.pptx" >/dev/null 2>&1
pdftoppm -r 72 -png "$DIR/$BASE.pdf" "$QA/slide"

# 3. Contact sheet, 3 columns
python3 - "$QA" <<'PY'
import sys, glob
from PIL import Image
qa = sys.argv[1]; files = sorted(glob.glob(f"{qa}/slide-*.png"))
ims = [Image.open(f) for f in files]; w, h = 640, 360; cols = 3; rows = (len(ims) + cols - 1) // cols
sheet = Image.new("RGB", (cols * w + (cols + 1) * 16, rows * h + (rows + 1) * 16), "#D9DEE6")
for i, im in enumerate(ims):
    sheet.paste(im.convert("RGB").resize((w, h)), (16 + (i % cols) * (w + 16), 16 + (i // cols) * (h + 16)))
sheet.save(f"{qa}/contact-sheet.png")
print("contact sheet:", f"{qa}/contact-sheet.png")
PY

# 4. Animations PowerPoint will play (round trip to ODP)
soffice --headless --convert-to odp --outdir "$TMP/odp" "$DIR/$BASE.pptx" >/dev/null 2>&1 || true
if ls "$TMP"/odp/*.odp >/dev/null 2>&1; then
  (cd "$TMP/odp" && unzip -q -o ./*.odp content.xml && echo "animation effects:" && grep -o 'presentation:preset-id="[^"]*"' content.xml | sort | uniq -c || echo "  none (static build)")
fi
rm -rf "$TMP"
