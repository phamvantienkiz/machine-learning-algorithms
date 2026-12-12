import re
import sys
from bs4 import BeautifulSoup

sys.stdout.reconfigure(encoding='utf-8')

# Read original index.html
with open(r"presentation\view\index.html", "r", encoding="utf-8") as f:
    orig_html = f.read()

# Read translated_paper.html
with open(r"presentation\another-resources\translated_paper.html", "r", encoding="utf-8") as f:
    trans_html = f.read()

soup_trans = BeautifulSoup(trans_html, "html.parser")
import json
with open(r"presentation\another-resources\metadata.json", "r", encoding="utf-8") as f:
    meta = json.load(f)

# Replace all img srcs in soup_trans with assets/figures/
for img in soup_trans.find_all("img"):
    alt = img.get("alt", "")
    for fig in meta.get("figures", []):
        fn = fig.get("filename", "")
        fnum = fig.get("num", 0)
        if f"Hình {fnum}" in alt or f"Figure {fnum}" in alt or f"figure_0{fnum}" in alt.lower():
            img["src"] = f"assets/figures/{fn}"
            img["class"] = "paper-figure-img"
            break

# Helper function to extract inner HTML of siblings between headers
def get_section_inner_html(header_tag):
    pieces = []
    curr = header_tag.next_sibling
    while curr:
        if hasattr(curr, 'name') and curr.name in ["h1", "h3", "h4"]:
            break
        if hasattr(curr, 'prettify'):
            # clean up raw base64 if any remains
            s = str(curr)
            pieces.append(s)
        curr = curr.next_sibling
    return "".join(pieces)

# Find specific headers in soup_trans
headers_map = {}
for h in soup_trans.find_all(["h1", "h3", "h4"]):
    t = h.get_text().strip()
    headers_map[t] = h

print("Found headers in translated paper:")
for k in headers_map:
    print(" -", k)
