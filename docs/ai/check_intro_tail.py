import sys
from bs4 import BeautifulSoup

sys.stdout.reconfigure(encoding='utf-8')

with open(r"presentation\another-resources\translated_paper.html", "r", encoding="utf-8") as f:
    soup_trans = BeautifulSoup(f.read(), "html.parser")

def extract_section_html(header_text):
    for h in soup_trans.find_all(["h1", "h3", "h4"]):
        if h.get_text().strip() == header_text:
            pieces = []
            curr = h.next_sibling
            while curr:
                if hasattr(curr, 'name') and curr.name in ["h1", "h3", "h4"]:
                    break
                if hasattr(curr, 'prettify'):
                    pieces.append(str(curr))
                curr = curr.next_sibling
            return "".join(pieces)
    return ""

t = extract_section_html("1. Giới thiệu")
print("Tail of '1. Giới thiệu':")
print(t[-400:])
