from bs4 import BeautifulSoup
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open(r"presentation\another-resources\translated_paper.html", "r", encoding="utf-8") as f:
    soup = BeautifulSoup(f.read(), "html.parser")

headings = soup.find_all(["h1", "h3", "h4"])

for i, h in enumerate(headings):
    text = h.get_text().strip()
    # Collect content until next heading
    content_parts = []
    curr = h.next_sibling
    while curr and curr not in headings:
        if hasattr(curr, 'get_text'):
            t = curr.get_text().strip()
            if t:
                content_parts.append(t[:120])
            imgs = curr.find_all("img") if hasattr(curr, 'find_all') else []
            for img in imgs:
                content_parts.append(f"[IMG: {img.get('src', '')[:30]} | alt: {img.get('alt', '')}]")
        curr = curr.next_sibling
    print(f"\n=== Section {i+1}: {text} ===")
    print(f"Num items: {len(content_parts)}")
    for cp in content_parts[:4]:
        print("   *", cp)
