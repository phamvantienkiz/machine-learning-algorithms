import re
import sys
from bs4 import BeautifulSoup
import json

sys.stdout.reconfigure(encoding='utf-8')

# 1. Load metadata
with open(r"presentation\another-resources\metadata.json", "r", encoding="utf-8") as f:
    meta = json.load(f)

# 2. Load translated paper HTML
with open(r"presentation\another-resources\translated_paper.html", "r", encoding="utf-8") as f:
    soup_trans = BeautifulSoup(f.read(), "html.parser")

# Replace all img tags in soup_trans with relative paths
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

# Helper to wrap section into paper passage card
def make_passage(badge, title, content_html, color_tag=""):
    tag_cls = f" tag-{color_tag}" if color_tag else ""
    # Wrap any bare tables in table-container
    # Replace <div class="table-container"> if not present
    soup_content = BeautifulSoup(content_html, "html.parser")
    for tab in soup_content.find_all("table"):
        if tab.parent and "table-container" not in tab.parent.get("class", []):
            wrapper = soup_content.new_tag("div", **{"class": "table-container", "style": "margin: 18px 0;"})
            tab.wrap(wrapper)
    
    cleaned_html = str(soup_content)

    return f"""
    <!-- PAPER PASSAGE: {badge} -->
    <div class="paper-passage-card">
        <div class="paper-passage-header">
            <span class="paper-passage-badge{tag_cls}">📄 {badge}</span>
            <span style="font-size: 0.8rem; color: var(--text-tertiary); font-family: var(--font-mono);">TabNet (AAAI 2021) · Google Cloud AI</span>
        </div>
        <h3 class="paper-passage-title">{title}</h3>
        <div class="paper-passage-body">
            {cleaned_html}
        </div>
    </div>
    """

# Extract all sections
p_abstract = make_passage(
    "NGUYÊN VĂN BÀI BÁO · TÓM TẮT (ABSTRACT)",
    "TabNet: Học Dữ Liệu Bảng với Cơ Chế Chú Ý Có Thể Giải Thích Được",
    extract_section_html("Tóm tắt"),
    "green"
)

p_intro = make_passage(
    "NGUYÊN VĂN BÀI BÁO · MỤC 1. GIỚI THIỆU (INTRODUCTION)",
    "1. Giới thiệu: Sự Thống Trị Của Dữ Liệu Bảng & Cơ Hội Cho Deep Learning",
    extract_section_html("1. Giới thiệu"),
    "purple"
)

p_related = make_passage(
    "NGUYÊN VĂN BÀI BÁO · MỤC 2. CÁC CÔNG TRÌNH LIÊN QUAN (RELATED WORK)",
    "2. Các công trình liên quan: Lựa chọn đặc trưng, Cây quyết định & Cơ chế chú ý",
    extract_section_html("2. Các công trình liên quan (Related Work)"),
    "amber"
)

p_arch = make_passage(
    "NGUYÊN VĂN BÀI BÁO · MỤC 3. KIẾN TRÚC TABNET (TABNET ARCHITECTURE)",
    "3. Kiến trúc TabNet: Lựa chọn đặc trưng thưa & Khối Feature Transformer",
    extract_section_html("3. Kiến trúc TabNet (TabNet Architecture)"),
    ""
)

# Section 4: Experiments
content_exp_intro = extract_section_html("4. Thực nghiệm (Experiments)")
content_syn = extract_section_html("Lựa chọn đặc trưng theo từng mẫu (Instance-wise Feature Selection)")
content_real = extract_section_html("Hiệu năng trên các tập dữ liệu thực tế (Performance on Real-World Datasets)")

p_exp_all = make_passage(
    "NGUYÊN VĂN BÀI BÁO · MỤC 4. THỰC NGHIỆM & KẾT QUẢ (EXPERIMENTS)",
    "4. Thực nghiệm: Lựa chọn đặc trưng Syn1-Syn6 & Benchmarks Dữ liệu Thực tế (Bảng 1 - 6)",
    content_exp_intro + content_syn + content_real,
    "purple"
)

p_interpret = make_passage(
    "NGUYÊN VĂN BÀI BÁO · KHẢ NĂNG GIẢI THÍCH (INTERPRETABILITY)",
    "Khả năng giải thích: Trích xuất mặt nạ tầm quan trọng đặc trưng cục bộ & toàn cục",
    extract_section_html("Khả năng giải thích (Interpretability)"),
    "amber"
)

p_ssl = make_passage(
    "NGUYÊN VĂN BÀI BÁO · HỌC TỰ GIÁM SÁT CHO DỮ LIỆU BẢNG (TABULAR SSL)",
    "Học tự giám sát cho dữ liệu dạng bảng: Tái tạo ô khuyết tật qua mặt nạ Bernoulli & Decoder (Bảng 7)",
    extract_section_html("Học tự giám sát cho dữ liệu bảng (Tabular Self-Supervised Learning)"),
    "green"
)

p_conclusions = make_passage(
    "NGUYÊN VĂN BÀI BÁO · MỤC 5. KẾT LUẬN & TÁC ĐỘNG SÂU RỘNG",
    "5. Kết luận, Lời cảm ơn & Tác động xã hội của TabNet",
    extract_section_html("5. Kết luận (Conclusions)") + 
    extract_section_html("Lời cảm ơn (Acknowledgments)") + 
    extract_section_html("Tác động sâu rộng (Broader Impact)") + 
    extract_section_html("Tài liệu tham khảo (References - Trích đoạn)"),
    ""
)

print("Passages created successfully. Total passages: 8.")
