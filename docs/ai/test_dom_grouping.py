from bs4 import BeautifulSoup, Tag
import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

# Load translated paper
with open(r"presentation\another-resources\translated_paper.html", "r", encoding="utf-8") as f:
    soup_trans = BeautifulSoup(f.read(), "html.parser")

with open(r"presentation\another-resources\metadata.json", "r", encoding="utf-8") as f:
    meta = json.load(f)

# Update img tags
for img in soup_trans.find_all("img"):
    alt = img.get("alt", "")
    for fig in meta.get("figures", []):
        fn = fig.get("filename", "")
        fnum = fig.get("num", 0)
        if f"Hình {fnum}" in alt or f"Figure {fnum}" in alt or f"figure_0{fnum}" in alt.lower():
            img["src"] = f"assets/figures/{fn}"
            img["class"] = "paper-figure-img"
            break

paper_content = soup_trans.find("div", class_="paper-content")
current_heading = "Header"
grouped_nodes = {current_heading: []}

for child in list(paper_content.children):
    if not hasattr(child, 'name') or not child.name:
        continue
    if child.name in ["h1", "h3", "h4"]:
        current_heading = child.get_text().strip()
        grouped_nodes[current_heading] = []
    else:
        # Clone child node
        grouped_nodes[current_heading].append(child)

print("Grouped headings count:", len(grouped_nodes))
for k, nodes in grouped_nodes.items():
    print(f"'{k}' -> {len(nodes)} elements")
