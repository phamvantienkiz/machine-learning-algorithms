from bs4 import BeautifulSoup
import json
import re
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open(r"presentation\another-resources\translated_paper.html", "r", encoding="utf-8") as f:
    soup = BeautifulSoup(f.read(), "html.parser")

with open(r"presentation\another-resources\metadata.json", "r", encoding="utf-8") as f:
    meta = json.load(f)

# Map img src to assets/figures/
for img in soup.find_all("img"):
    alt = img.get("alt", "")
    for fig in meta.get("figures", []):
        fn = fig.get("filename", "")
        fnum = fig.get("num", 0)
        if f"Hình {fnum}" in alt or f"Figure {fnum}" in alt or f"figure_0{fnum}" in alt.lower():
            img["src"] = f"assets/figures/{fn}"
            img["class"] = "paper-figure-img"
            break

# Let's extract sections based on headers
headers = soup.find_all(["h1", "h3", "h4"])
print(f"Found {len(headers)} headers.")

sections_dict = {}

for i, h in enumerate(headers):
    htext = h.get_text().strip()
    # Collect all elements until next header
    curr = h.next_sibling
    html_pieces = []
    while curr and curr not in headers:
        if hasattr(curr, 'prettify'):
            # Convert img tags to styled figure container if needed
            html_pieces.append(str(curr))
        curr = curr.next_sibling
    sections_dict[htext] = "".join(html_pieces)
    print(f"Extracted: '{htext}' ({len(sections_dict[htext])} chars)")

# Save extracted dictionary summary to json
with open(r"docs\ai\paper_sections.json", "w", encoding="utf-8") as f:
    json.dump({k: len(v) for k, v in sections_dict.items()}, f, ensure_ascii=False, indent=2)
