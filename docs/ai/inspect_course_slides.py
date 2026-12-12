import pypdf
import sys

sys.stdout.reconfigure(encoding='utf-8')

def summarize_pdf(fpath, max_pages=15):
    reader = pypdf.PdfReader(fpath)
    print(f"=== {fpath} (Total Pages: {len(reader.pages)}) ===")
    for i in range(min(max_pages, len(reader.pages))):
        text = reader.pages[i].extract_text() or ""
        lines = [line.strip() for line in text.split("\n") if line.strip()]
        if lines:
            print(f"Page {i+1}: {lines[:3]}")

summarize_pdf(r"presentation\paper\Deep Learning_Computer Vision_NLP.pdf", 25)
print("\n" + "="*50 + "\n")
summarize_pdf(r"presentation\paper\AIO2025_GradientVanishing.pdf", 20)
