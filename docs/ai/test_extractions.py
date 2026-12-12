import re
import sys
from bs4 import BeautifulSoup
import json

sys.stdout.reconfigure(encoding='utf-8')

print("Preparing to build comprehensive mapped index.html...")

# 1. Load metadata
with open(r"presentation\another-resources\metadata.json", "r", encoding="utf-8") as f:
    meta = json.load(f)

# 2. Load translated paper HTML
with open(r"presentation\another-resources\translated_paper.html", "r", encoding="utf-8") as f:
    soup_trans = BeautifulSoup(f.read(), "html.parser")

# Replace img tags in soup_trans with relative paths
for img in soup_trans.find_all("img"):
    alt = img.get("alt", "")
    for fig in meta.get("figures", []):
        fn = fig.get("filename", "")
        fnum = fig.get("num", 0)
        if f"Hình {fnum}" in alt or f"Figure {fnum}" in alt or f"figure_0{fnum}" in alt.lower():
            img["src"] = f"assets/figures/{fn}"
            img["class"] = "paper-figure-img"
            break

# Helper to get HTML between headers
def extract_section_html(header_text):
    for h in soup_trans.find_all(["h1", "h3", "h4"]):
        if h.get_text().strip() == header_text:
            pieces = []
            curr = h.next_sibling
            while curr:
                if hasattr(curr, 'name') and curr.name in ["h1", "h3", "h4"]:
                    break
                if hasattr(curr, 'prettify'):
                    pieces.append(str(curr))
                curr = curr.next_sibling
            return "".join(pieces)
    return ""

# Test extractions
sections = [
    "Tóm tắt",
    "1. Giới thiệu",
    "2. Các công trình liên quan (Related Work)",
    "3. Kiến trúc TabNet (TabNet Architecture)",
    "4. Thực nghiệm (Experiments)",
    "Lựa chọn đặc trưng theo từng mẫu (Instance-wise Feature Selection)",
    "Hiệu năng trên các tập dữ liệu thực tế (Performance on Real-World Datasets)",
    "Khả năng giải thích (Interpretability)",
    "Học tự giám sát cho dữ liệu bảng (Tabular Self-Supervised Learning)",
    "5. Kết luận (Conclusions)",
    "Lời cảm ơn (Acknowledgments)",
    "Tác động sâu rộng (Broader Impact)",
    "Tài liệu tham khảo (References - Trích đoạn)"
]

extracted_data = {}
for s in sections:
    html_content = extract_section_html(s)
    extracted_data[s] = html_content
    print(f"Extracted '{s}': {len(html_content)} chars")

print("All sections extracted successfully.")
