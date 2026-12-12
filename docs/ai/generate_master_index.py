import re
import sys
from bs4 import BeautifulSoup
import json

sys.stdout.reconfigure(encoding='utf-8')

print("Generating Master Index with Mapped Paper Passages & Enhanced Sidebar...")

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

def make_passage(pid, badge, title, content_html, color_tag=""):
    tag_cls = f" tag-{color_tag}" if color_tag else ""
    soup_c = BeautifulSoup(content_html, "html.parser")
    for tab in soup_c.find_all("table"):
        if tab.parent and "table-container" not in tab.parent.get("class", []):
            wrapper = soup_c.new_tag("div", **{"class": "table-container", "style": "margin: 18px 0;"})
            tab.wrap(wrapper)
    cleaned = str(soup_c)

    return f"""
    <!-- PAPER PASSAGE: {badge} -->
    <div class="paper-passage-card" id="{pid}">
        <div class="paper-passage-header">
            <span class="paper-passage-badge{tag_cls}">📄 {badge}</span>
            <span style="font-size: 0.8rem; color: var(--text-tertiary); font-family: var(--font-mono);">TabNet (AAAI 2021) · Google Cloud AI</span>
        </div>
        <h3 class="paper-passage-title">{title}</h3>
        <div class="paper-passage-body">
            {cleaned}
        </div>
    </div>
    """

# Build all passage cards with specific IDs
p_abstract = make_passage(
    "paper-abstract",
    "NGUYÊN VĂN BÀI BÁO · TÓM TẮT (ABSTRACT)",
    "TabNet: Học Dữ Liệu Bảng với Cơ Chế Chú Ý Có Thể Giải Thích Được",
    extract_section_html("Tóm tắt"),
    "green"
)

p_intro = make_passage(
    "paper-intro",
    "NGUYÊN VĂN BÀI BÁO · MỤC 1. GIỚI THIỆU (INTRODUCTION)",
    "1. Giới thiệu: Sự Thống Trị Của Dữ Liệu Bảng & Cơ Hội Cho Deep Learning",
    extract_section_html("1. Giới thiệu"),
    "purple"
)

p_related = make_passage(
    "paper-related",
    "NGUYÊN VĂN BÀI BÁO · MỤC 2. CÁC CÔNG TRÌNH LIÊN QUAN (RELATED WORK)",
    "2. Các công trình liên quan: Lựa chọn đặc trưng, Cây quyết định & Cơ chế chú ý",
    extract_section_html("2. Các công trình liên quan (Related Work)"),
    "amber"
)

p_arch = make_passage(
    "paper-arch",
    "NGUYÊN VĂN BÀI BÁO · MỤC 3. KIẾN TRÚC TABNET (TABNET ARCHITECTURE)",
    "3. Kiến trúc TabNet: Lựa chọn đặc trưng thưa & Khối Feature Transformer",
    extract_section_html("3. Kiến trúc TabNet (TabNet Architecture)"),
    ""
)

content_exp_intro = extract_section_html("4. Thực nghiệm (Experiments)")
content_syn = extract_section_html("Lựa chọn đặc trưng theo từng mẫu (Instance-wise Feature Selection)")
content_real = extract_section_html("Hiệu năng trên các tập dữ liệu thực tế (Performance on Real-World Datasets)")

p_exp_all = make_passage(
    "paper-experiments",
    "NGUYÊN VĂN BÀI BÁO · MỤC 4. THỰC NGHIỆM & KẾT QUẢ (EXPERIMENTS)",
    "4. Thực nghiệm: Lựa chọn đặc trưng Syn1-Syn6 & Benchmarks Dữ liệu Thực tế (Bảng 1 - 6)",
    content_exp_intro + content_syn + content_real,
    "purple"
)

p_interpret = make_passage(
    "paper-interpret",
    "NGUYÊN VĂN BÀI BÁO · KHẢ NĂNG GIẢI THÍCH (INTERPRETABILITY)",
    "Khả năng giải thích: Trích xuất mặt nạ tầm quan trọng đặc trưng cục bộ & toàn cục",
    extract_section_html("Khả năng giải thích (Interpretability)"),
    "amber"
)

p_ssl = make_passage(
    "paper-ssl",
    "NGUYÊN VĂN BÀI BÁO · HỌC TỰ GIÁM SÁT CHO DỮ LIỆU BẢNG (TABULAR SSL)",
    "Học tự giám sát cho dữ liệu dạng bảng: Tái tạo ô khuyết tật qua mặt nạ Bernoulli & Decoder (Bảng 7)",
    extract_section_html("Học tự giám sát cho dữ liệu bảng (Tabular Self-Supervised Learning)"),
    "green"
)

p_conclusions = make_passage(
    "paper-conclusions",
    "NGUYÊN VĂN BÀI BÁO · MỤC 5. KẾT LUẬN & TÁC ĐỘNG SÂU RỘNG",
    "5. Kết luận, Lời cảm ơn & Tác động xã hội của TabNet",
    extract_section_html("5. Kết luận (Conclusions)") + 
    extract_section_html("Lời cảm ơn (Acknowledgments)") + 
    extract_section_html("Tác động sâu rộng (Broader Impact)") + 
    extract_section_html("Tài liệu tham khảo (References - Trích đoạn)"),
    ""
)

# Read current index.html
with open(r"presentation\view\index.html", "r", encoding="utf-8") as f:
    curr_html = f.read()

# Remove any old paper-passage-card
curr_html = re.sub(r'<!-- PAPER PASSAGE:.*?-->\s*<div class="paper-passage-card".*?</div>\s*</div>', '', curr_html, flags=re.DOTALL)

# Insert passages at exact insertion points

# 1. Insert p_abstract into #sec-hero: right after `<p class="hero-subtitle">` closing `</p>`
pos_hero_sub = curr_html.find('</p>', curr_html.find('hero-subtitle')) + 4
curr_html = curr_html[:pos_hero_sub] + "\n" + p_abstract + curr_html[pos_hero_sub:]

# 2. Insert p_intro into #sec-mod1: right after `<h2 class="section-heading" id="sec-mod1">`
mod1_h2 = curr_html.find('</h2>', curr_html.find('id="sec-mod1"')) + 5
curr_html = curr_html[:mod1_h2] + "\n" + p_intro + curr_html[mod1_h2:]

# 3. Insert p_related into #sec-mod1: right before the end of #sec-mod1 `</section>`
sec_mod1_end = curr_html.find('</section>', curr_html.find('id="sec-mod1"'))
curr_html = curr_html[:sec_mod1_end] + "\n" + p_related + curr_html[sec_mod1_end:]

# 4. Insert p_arch into #sec-mod2: right after `<h2 class="section-heading" id="sec-mod2">`
mod2_h2 = curr_html.find('</h2>', curr_html.find('id="sec-mod2"')) + 5
curr_html = curr_html[:mod2_h2] + "\n" + p_arch + curr_html[mod2_h2:]

# 5. Insert p_interpret and p_ssl into #sec-mod4:
mod4_h2 = curr_html.find('</h2>', curr_html.find('id="sec-mod4"')) + 5
curr_html = curr_html[:mod4_h2] + "\n" + p_interpret + curr_html[mod4_h2:]

sec_mod4_end = curr_html.find('</section>', curr_html.find('id="sec-mod4"'))
curr_html = curr_html[:sec_mod4_end] + "\n" + p_ssl + curr_html[sec_mod4_end:]

# 6. Insert p_exp_all into #sec-mod5: right after `<h2 class="section-heading" id="sec-mod5">`
mod5_h2 = curr_html.find('</h2>', curr_html.find('id="sec-mod5"')) + 5
curr_html = curr_html[:mod5_h2] + "\n" + p_exp_all + curr_html[mod5_h2:]

# 7. Insert p_conclusions into #sec-mod6: right after `<h2 class="section-heading" id="sec-mod6">`
mod6_h2 = curr_html.find('</h2>', curr_html.find('id="sec-mod6"')) + 5
curr_html = curr_html[:mod6_h2] + "\n" + p_conclusions + curr_html[mod6_h2:]

# Update sidebar nav-list to have clear dual navigation
new_nav_list = """        <nav class="nav-list">
            <span class="nav-group-title">Tổng Quan & Mở Đầu</span>
            <a href="#sec-hero" class="nav-item active">Trang Chủ & Metadata</a>
            <a href="#paper-abstract" class="nav-item sub-item">📄 Paper: Tóm Tắt (Abstract)</a>
            <a href="#sec-mod1" class="nav-item">01. Bối Cảnh & Động Lực</a>
            <a href="#paper-intro" class="nav-item sub-item">📄 Paper: 1. Giới Thiệu (Intro)</a>
            <a href="#sec-mod1-dict" class="nav-item sub-item">Từ Điển Ký Hiệu 4 Cột</a>
            <a href="#sec-mod1-why-dl-fails" class="nav-item sub-item">Vì Sao DL Thất Bại Trước GBDT?</a>
            <a href="#paper-related" class="nav-item sub-item">📄 Paper: 2. Related Work</a>

            <span class="nav-group-title">Kiến Trúc & Giải Tích Toán</span>
            <a href="#sec-mod2" class="nav-item">02. Kiến Trúc Cốt Lõi TabNet</a>
            <a href="#paper-arch" class="nav-item sub-item">📄 Paper: 3. Kiến Trúc (Hình 3 & 4)</a>
            <a href="#sec-mod2-diagram" class="nav-item sub-item">Sơ Đồ Luồng Tương Tác (Flowchart)</a>
            <a href="#sec-mod2-attentive" class="nav-item sub-item">Attentive Transformer & Sparsemax</a>
            <a href="#sec-mod2-feature-trans" class="nav-item sub-item">Feature Transformer & GLU</a>
            <a href="#sec-mod2-prior-scales" class="nav-item sub-item">Prior Scales & Hệ Số Thư Giãn $\\gamma$</a>
            <a href="#sec-mod2-sparsity" class="nav-item sub-item">Hàm Mất Mát Độ Thưa $L_{sparse}$</a>

            <span class="nav-group-title">Mô Phỏng & Trace Số Học</span>
            <a href="#sec-mod3" class="nav-item">03. Trace Số Học Trên Toy Dataset</a>
            <a href="#sec-mod3-simulator" class="nav-item sub-item">Bộ Mô Phỏng Tính Toán Từng Bước</a>
            <a href="#sec-mod3-3d" class="nav-item sub-item">Không Gian 3D: Ranh Giới Quyết Định</a>

            <span class="nav-group-title">Giải Thích & Tự Giám Sát</span>
            <a href="#sec-mod4" class="nav-item">04. Khả Năng Giải Thích & Decoder</a>
            <a href="#paper-interpret" class="nav-item sub-item">📄 Paper: Giải Thích (Hình 5, 6, 7)</a>
            <a href="#sec-mod4-interpret" class="nav-item sub-item">Local vs Global Attribution ($M_{agg}$)</a>
            <a href="#paper-ssl" class="nav-item sub-item">📄 Paper: Tự Giám Sát (Bảng 7)</a>
            <a href="#sec-mod4-ssl" class="nav-item sub-item">Masked Feature Prediction (Self-Supervised)</a>

            <span class="nav-group-title">Thực Nghiệm & Đánh Giá</span>
            <a href="#sec-mod5" class="nav-item">05. Thực Nghiệm & Kết Quả</a>
            <a href="#paper-experiments" class="nav-item sub-item">📄 Paper: Thực Nghiệm (Bảng 1 - 6)</a>
            <a href="#sec-mod5-syn" class="nav-item sub-item">Dữ Liệu Nhân Tạo (Syn1 - Syn6)</a>
            <a href="#sec-mod5-benchmarks" class="nav-item sub-item">Benchmarks Thực Tế (CoverType, Higgs)</a>
            <a href="#sec-mod5-comparison" class="nav-item sub-item">Bảng Đối Chiếu 1-1 Với GBDT</a>

            <span class="nav-group-title">Phản Biện & Kết Luận</span>
            <a href="#sec-mod6" class="nav-item">06. Bộ 15 Câu Hỏi Phản Biện Q&A</a>
            <a href="#paper-conclusions" class="nav-item sub-item">📄 Paper: 5. Kết Luận & Tác Động</a>
        </nav>"""

curr_html = re.sub(r'<nav class="nav-list">.*?</nav>', lambda m: new_nav_list, curr_html, flags=re.DOTALL)

# Save to index.html
with open(r"presentation\view\index.html", "w", encoding="utf-8") as f:
    f.write(curr_html)

print("Master index.html successfully rebuilt with mapped paper passages and enhanced sidebar!")
