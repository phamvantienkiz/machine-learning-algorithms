from bs4 import BeautifulSoup
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open(r"presentation\view\index.html", "r", encoding="utf-8") as f:
    soup = BeautifulSoup(f.read(), "html.parser")

# Check images
imgs = soup.find_all("img")
print(f"Total img tags in index.html: {len(imgs)}")
for i, img in enumerate(imgs):
    print(f"Img {i+1}: src={img.get('src')} | alt={img.get('alt')[:60]}")

# Check paper passage cards
cards = soup.find_all("div", class_="paper-passage-card")
print(f"\nTotal paper-passage-card in index.html: {len(cards)}")
for i, c in enumerate(cards):
    title = c.find("h3", class_="paper-passage-title")
    t_text = title.get_text().strip() if title else "No title"
    badge = c.find("span", class_="paper-passage-badge")
    b_text = badge.get_text().strip() if badge else "No badge"
    print(f"Card {i+1}: Badge='{b_text}' | Title='{t_text[:70]}'")

# Check tables
tables = soup.find_all("table")
print(f"\nTotal tables in index.html: {len(tables)}")
