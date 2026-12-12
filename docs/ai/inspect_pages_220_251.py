import pypdf
import sys

sys.stdout.reconfigure(encoding='utf-8')

reader = pypdf.PdfReader(r"presentation\paper\Deep Learning_Computer Vision_NLP.pdf")
for i in range(219, len(reader.pages)):
    t = reader.pages[i].extract_text() or ""
    lines = [l.strip() for l in t.split("\n") if l.strip()]
    if lines:
        print(f"P{i+1}: {lines[:2]}")
