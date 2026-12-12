from bs4 import BeautifulSoup
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open(r"presentation\another-resources\translated_paper.html", "r", encoding="utf-8") as f:
    soup = BeautifulSoup(f.read(), "html.parser")

for h in soup.find_all(["h1", "h3", "h4"]):
    parents = [p.name + ("." + ".".join(p.get("class", [])) if p.get("class") else "") for p in h.parents]
    print(f"Heading: '{h.get_text().strip()[:40]}' | Parents: {' -> '.join(parents)}")
