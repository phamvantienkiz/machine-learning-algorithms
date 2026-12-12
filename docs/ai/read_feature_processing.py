import sys
import re

sys.stdout.reconfigure(encoding='utf-8')
with open('presentation/another-resources/translated_paper.html', 'r', encoding='utf-8') as f:
    text = f.read()

p_start = text.find('<strong>Xử lý đặc trưng (Feature processing):</strong>')
p_end = text.find('<strong>Khả năng diễn giải (Interpretability):</strong>')
snippet = text[p_start:p_end]
snippet_clean = re.sub(r'data:image/[^;]+;base64,[^\"]+', '[BASE64_IMAGE]', snippet)
print(snippet_clean)
