from bs4 import BeautifulSoup
import re
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open(r"presentation\another-resources\translated_paper.html", "r", encoding="utf-8") as f:
    soup = BeautifulSoup(f.read(), "html.parser")

# Find main content container
container = soup.find("div", class_="container") or soup.find("main") or soup.body
print("Found container:", container.name if container else "None")

# List all section-like elements or headers
for elem in container.find_all(["h1", "h2", "h3", "h4"]):
    print(f"[{elem.name}] {elem.get_text().strip()}")
