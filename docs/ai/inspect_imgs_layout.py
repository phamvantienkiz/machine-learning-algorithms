from bs4 import BeautifulSoup
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open(r"presentation\another-resources\translated_paper.html", "r", encoding="utf-8") as f:
    soup = BeautifulSoup(f.read(), "html.parser")

imgs = soup.find_all("img")
print(f"Total img tags: {len(imgs)}")
for i, img in enumerate(imgs):
    alt = img.get("alt", "")[:80]
    next_p = img.find_next_sibling("p") or (img.parent.find_next_sibling("p") if img.parent else None)
    cap = next_p.get_text()[:120] if next_p else "None"
    print(f"Img {i+1}: Alt='{alt}' | Next P='{cap}'")
