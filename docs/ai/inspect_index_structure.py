from bs4 import BeautifulSoup
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open(r"presentation\view\index.html", "r", encoding="utf-8") as f:
    soup = BeautifulSoup(f.read(), "html.parser")

sidebar = soup.find("nav", class_="nav-list")
if sidebar:
    links = sidebar.find_all("a")
    print(f"Total sidebar links: {len(links)}")
    for a in links:
        print(f" - {a.get('href')}: {a.get_text().strip()}")

main = soup.find("main")
if main:
    sections = main.find_all("section", recursive=False)
    print(f"\nTotal main sections: {len(sections)}")
    for s in sections:
        sid = s.get("id", "no-id")
        h = s.find(["h1", "h2"])
        htext = h.get_text().strip() if h else "No heading"
        print(f"Section [{sid}]: {htext[:80]}")
