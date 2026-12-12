import pypdf
import sys

sys.stdout.reconfigure(encoding='utf-8')

reader = pypdf.PdfReader(r"presentation\paper\Deep Learning_Computer Vision_NLP.pdf")
print("Total pages:", len(reader.pages))

# Look for titles or headings across pages
for i in range(0, len(reader.pages), 10):
    t = reader.pages[i].extract_text() or ""
    first_lines = [l.strip() for l in t.split("\n") if l.strip()][:2]
    print(f"Page {i+1}: {first_lines}")
