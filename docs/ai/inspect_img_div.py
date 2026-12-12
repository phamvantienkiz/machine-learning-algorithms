from bs4 import BeautifulSoup
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open(r"presentation\another-resources\translated_paper.html", "r", encoding="utf-8") as f:
    soup = BeautifulSoup(f.read(), "html.parser")

img = soup.find("img")
if img:
    print("Img parent:", img.parent.name, img.parent.get("class"))
    print("Img parent HTML snippet:", str(img.parent)[:300])
