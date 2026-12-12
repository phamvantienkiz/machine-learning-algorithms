import sys

sys.stdout.reconfigure(encoding='utf-8')
with open('presentation/view/index.html', 'r', encoding='utf-8') as f:
    text = f.read()

idx = text.find('id="sec-mod2-feature-trans"')
print(text[idx-50:idx+600])
