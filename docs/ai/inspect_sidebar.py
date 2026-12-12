from bs4 import BeautifulSoup
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open(r"presentation\view\index.html", "r", encoding="utf-8") as f:
    soup = BeautifulSoup(f.read(), "html.parser")

sidebar = soup.find("nav", class_="nav-list")
if sidebar:
    for a in sidebar.find_all("a"):
        print(f"{a.get('href')} -> {a.get_text().strip()}")
