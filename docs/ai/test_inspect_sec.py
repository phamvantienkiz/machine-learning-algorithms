import sys
from bs4 import BeautifulSoup
import re

sys.stdout.reconfigure(encoding='utf-8')

with open(r"presentation\another-resources\translated_paper.html", "r", encoding="utf-8") as f:
    soup = BeautifulSoup(f.read(), "html.parser")

import json
with open(r"presentation\another-resources\metadata.json", "r", encoding="utf-8") as f:
    meta = json.load(f)

# Update images
for img in soup.find_all("img"):
    alt = img.get("alt", "")
    for fig in meta.get("figures", []):
        fn = fig.get("filename", "")
        fnum = fig.get("num", 0)
        if f"Hình {fnum}" in alt or f"Figure {fnum}" in alt or f"figure_0{fnum}" in alt.lower():
            img["src"] = f"assets/figures/{fn}"
            img["class"] = "paper-figure-img"
            break

# Let's inspect Section 2 (Related work) and Section 3 (Architecture)
def inspect_sec(htext):
    for h in soup.find_all(["h1", "h3", "h4"]):
        if h.get_text().strip() == htext:
            curr = h.next_sibling
            pieces = []
            while curr and curr not in soup.find_all(["h1", "h3", "h4"]):
                if hasattr(curr, 'prettify'):
                    pieces.append(str(curr))
                curr = curr.next_sibling
            print(f"=== Content of {htext} ===")
            print("".join(pieces)[:1200])
            break

inspect_sec("2. Các công trình liên quan (Related Work)")
