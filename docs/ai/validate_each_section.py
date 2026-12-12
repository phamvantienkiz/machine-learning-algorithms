import re
import sys
from html.parser import HTMLParser

sys.stdout.reconfigure(encoding='utf-8')

class HTMLValidator(HTMLParser):
    def __init__(self):
        super().__init__()
        self.stack = []
        self.errors = []
        self.void_tags = {'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 
                          'link', 'meta', 'param', 'source', 'track', 'wbr'}

    def handle_starttag(self, tag, attrs):
        if tag.lower() not in self.void_tags:
            self.stack.append((tag.lower(), self.getpos()))

    def handle_endtag(self, tag):
        tag_lower = tag.lower()
        if tag_lower in self.void_tags:
            return
        if not self.stack:
            self.errors.append(f"Thẻ đóng </{tag}> không có thẻ mở tương ứng tại dòng {self.getpos()[0]}")
            return
        expected_tag, pos = self.stack.pop()
        if expected_tag != tag_lower:
            self.errors.append(f"Thẻ đóng </{tag}> tại dòng {self.getpos()[0]} không khớp với thẻ mở <{expected_tag}> tại dòng {pos[0]}")

with open(r"presentation\view\index.html", "r", encoding="utf-8") as f:
    lines = f.readlines()

content = "".join(lines)

sections = ["sec-hero", "sec-mod1", "sec-mod2", "sec-mod3", "sec-mod4", "sec-mod5", "sec-mod6"]
for sid in sections:
    p1 = content.find(f'<section id="{sid}"')
    p2 = content.find('</section>', p1)
    sec_text = content[p1:p2+len('</section>')]
    v = HTMLValidator()
    v.feed(sec_text)
    if v.errors:
        print(f"\nSection '{sid}' has {len(v.errors)} errors:")
        for e in v.errors[:5]:
            print("  *", e)
    else:
        print(f"Section '{sid}' is 100% VALID!")
