from bs4 import BeautifulSoup
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open(r"presentation\another-resources\translated_paper.html", "r", encoding="utf-8") as f:
    soup = BeautifulSoup(f.read(), "html.parser")

tables = soup.find_all("table")
print(f"Total tables in translated_paper.html: {len(tables)}")
for i, tab in enumerate(tables):
    rows = tab.find_all("tr")
    print(f"\nTable {i+1} has {len(rows)} rows:")
    for r in rows[:3]:
        print("  |", " | ".join([c.get_text().strip() for c in r.find_all(["th", "td"])]))
