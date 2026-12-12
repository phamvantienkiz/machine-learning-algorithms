from bs4 import BeautifulSoup
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open(r"presentation\view\index.html", "r", encoding="utf-8") as f:
    soup = BeautifulSoup(f.read(), "html.parser")

for s in soup.find_all("section"):
    sid = s.get("id")
    print(f"Section id: {sid}")
    # list child cards
    cards = s.find_all("div", recursive=False)
    for c in cards:
        print(f"  - div class: {c.get('class')}")
