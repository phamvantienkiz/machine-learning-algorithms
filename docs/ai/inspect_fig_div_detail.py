from bs4 import BeautifulSoup
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open(r"presentation\another-resources\translated_paper.html", "r", encoding="utf-8") as f:
    soup = BeautifulSoup(f.read(), "html.parser")

fig_div = soup.find("div", class_="paper-figure")
if fig_div:
    print("Fig div tag name:", fig_div.name)
    print("Fig div classes:", fig_div.get("class"))
    # print all children
    for c in fig_div.children:
        if hasattr(c, 'name'):
            print(f"Child tag: {c.name}, classes: {c.get('class')}")
            if c.name == 'p':
                print(f"  Text: {c.get_text()[:100]}")
    # check next sibling
    sib = fig_div.find_next_sibling()
    if sib:
        print(f"Next sibling tag: {sib.name}, classes: {sib.get('class')}")
        print(f"Next sibling text: {sib.get_text()[:120]}")
