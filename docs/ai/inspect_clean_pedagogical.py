import sys
from bs4 import BeautifulSoup

sys.stdout.reconfigure(encoding='utf-8')

with open(r'presentation\view\index.html', 'r', encoding='utf-8') as f:
    soup = BeautifulSoup(f.read(), 'html.parser')

sections = soup.find_all('section')
for sec in sections:
    sid = sec.get('id')
    h2 = sec.find(['h1', 'h2'])
    h2_text = h2.get_text(strip=True) if h2 else 'None'
    print(f"\n================ SECTION: {sid} ({h2_text}) ================")
    for child in sec.children:
        if not hasattr(child, 'name') or not child.name:
            continue
        c_class = child.get('class', [])
        c_id = child.get('id', '')
        if 'paper-passage-card' in c_class:
            print(f"  [PASSAGE] id={c_id}")
        else:
            h3 = child.find('h3')
            h3_t = h3.get_text(strip=True)[:50] if h3 else ''
            print(f"  [PEDAGOGICAL] tag=<{child.name}> id={c_id} class={c_class} title='{h3_t}'")
