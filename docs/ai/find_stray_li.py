from bs4 import BeautifulSoup
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open(r"presentation\another-resources\translated_paper.html", "r", encoding="utf-8") as f:
    soup = BeautifulSoup(f.read(), "html.parser")

# Find any li whose parent is not ul or ol
stray_lis = []
for li in soup.find_all("li"):
    if li.parent.name not in ["ul", "ol"]:
        stray_lis.append(str(li)[:60])

print(f"Stray <li> tags in translated_paper.html: {len(stray_lis)}")
for s in stray_lis[:5]:
    print(" -", s)
