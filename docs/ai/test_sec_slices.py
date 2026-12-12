from bs4 import BeautifulSoup
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open(r"presentation\view\index.html", "r", encoding="utf-8") as f:
    content = f.read()

# Let's inspect each section
sections = ["sec-hero", "sec-mod1", "sec-mod2", "sec-mod3", "sec-mod4", "sec-mod5", "sec-mod6"]
for sid in sections:
    start_str = f'<section id="{sid}"'
    end_str = '</section>'
    p1 = content.find(start_str)
    if p1 != -1:
        p2 = content.find(end_str, p1)
        sec_text = content[p1:p2+len(end_str)]
        soup = BeautifulSoup(sec_text, "html.parser")
        # Check if soup can parse properly
        print(f"Section '{sid}' has {len(sec_text)} chars. Parsed heading: {soup.find(['h1','h2']).get_text().strip()[:40] if soup.find(['h1','h2']) else 'None'}")
