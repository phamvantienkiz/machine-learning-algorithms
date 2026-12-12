from bs4 import BeautifulSoup
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open(r"presentation\another-resources\translated_paper.html", "r", encoding="utf-8") as f:
    soup = BeautifulSoup(f.read(), "html.parser")

paper_content = soup.find("div", class_="paper-content")
print("Total children of paper_content:", len(list(paper_content.children)))
for idx, child in enumerate(paper_content.children):
    if hasattr(child, 'name') and child.name:
        txt = child.get_text().strip()[:50].replace('\n', ' ')
        print(f"Child {idx}: <{child.name} class='{child.get('class')}'> {txt}")
