import sys
from html.parser import HTMLParser

sys.stdout.reconfigure(encoding='utf-8')

class TagTracer(HTMLParser):
    def __init__(self, sec_id):
        super().__init__()
        self.sec_id = sec_id
        self.stack = []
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
            line, col = self.getpos()
            print(f"[{self.sec_id}] EXTRA CLOSING TAG: </{tag}> at line {line}")
            return
        expected, pos = self.stack.pop()
        if expected != tag_lower:
            line, col = self.getpos()
            print(f"[{self.sec_id}] MISMATCH: </{tag}> at line {line} != opened <{expected}> at line {pos[0]}")
            # put expected back or handle
            self.stack.append((expected, pos))

with open(r'presentation\view\index.html', 'r', encoding='utf-8') as f:
    lines = f.readlines()

content = "".join(lines)

for sid in ["sec-mod1", "sec-mod2", "sec-mod4", "sec-mod5"]:
    p1 = content.find(f'<section id="{sid}"')
    p2 = content.find('</section>', p1)
    sec_content = content[p1:p2+len('</section>')]
    tracer = TagTracer(sid)
    tracer.feed(sec_content)
    if tracer.stack:
        print(f"[{sid}] UNCLOSED TAGS at end of section:")
        for t, pos in tracer.stack:
            print(f"   <{t}> opened at line {pos[0]}")
    print("-" * 50)
