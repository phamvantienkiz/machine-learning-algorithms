import sys
from bs4 import BeautifulSoup
import json

sys.stdout.reconfigure(encoding='utf-8')

with open(r"presentation\another-resources\translated_paper.html", "r", encoding="utf-8") as f:
    soup_trans = BeautifulSoup(f.read(), "html.parser")

with open(r"presentation\another-resources\metadata.json", "r", encoding="utf-8") as f:
    meta = json.load(f)

# Update images
for img in soup_trans.find_all("img"):
    alt = img.get("alt", "")
    for fig in meta.get("figures", []):
        fn = fig.get("filename", "")
        fnum = fig.get("num", 0)
        if f"Hình {fnum}" in alt or f"Figure {fnum}" in alt or f"figure_0{fnum}" in alt.lower():
            img["src"] = f"assets/figures/{fn}"
            img["class"] = "paper-figure-img"
            break

headers_map = {}
for h in soup_trans.find_all(["h1", "h3", "h4"]):
    t = h.get_text().strip()
    headers_map[t] = h

def get_html_between(h_tag):
    pieces = []
    curr = h_tag.next_sibling
    while curr:
        if hasattr(curr, 'name') and curr.name in ["h1", "h3", "h4"]:
            break
        if hasattr(curr, 'prettify'):
            pieces.append(str(curr))
        curr = curr.next_sibling
    return "".join(pieces)

for title, tag in headers_map.items():
    content = get_html_between(tag)
    print(f"=== {title} === (length {len(content)})")
    # print snippet
    clean_txt = BeautifulSoup(content, "html.parser").get_text()[:150].replace("\n", " ")
    print(f"  Snippet: {clean_txt}")
