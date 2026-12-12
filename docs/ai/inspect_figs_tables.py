from bs4 import BeautifulSoup
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open(r"presentation\another-resources\translated_paper.html", "r", encoding="utf-8") as f:
    soup = BeautifulSoup(f.read(), "html.parser")

figures = soup.find_all("figure")
print(f"Total figures in soup: {len(figures)}")
for i, fig in enumerate(figures):
    cap = fig.find("figcaption")
    cap_text = cap.get_text()[:100] if cap else "No caption"
    img = fig.find("img")
    alt = img.get("alt", "")[:60] if img else "No img"
    print(f"Figure {i+1}: Cap='{cap_text}' | Alt='{alt}'")

tables = soup.find_all("table")
print(f"\nTotal tables in soup: {len(tables)}")
for i, tab in enumerate(tables):
    print(f"Table {i+1}: class={tab.get('class')} | parent={tab.parent.name}")
