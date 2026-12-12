import sys

sys.stdout.reconfigure(encoding='utf-8')
with open('presentation/view/index.html', 'r', encoding='utf-8') as f:
    text = f.read()

idx = text.find('<header class="topbar">')
idx_end = text.find('</header>', idx)
print(text[idx:idx_end+9])
