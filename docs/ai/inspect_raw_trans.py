import sys

sys.stdout.reconfigure(encoding='utf-8')

with open(r"presentation\another-resources\translated_paper.html", "r", encoding="utf-8") as f:
    text = f.read()

pos = text.find("Học dựa trên cây")
if pos != -1:
    print(text[pos-100:pos+300])
