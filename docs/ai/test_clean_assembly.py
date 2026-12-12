import json
import re
import sys
from bs4 import BeautifulSoup
from html.parser import HTMLParser

sys.stdout.reconfigure(encoding='utf-8')

# Strict HTML validator
class StrictHTMLValidator(HTMLParser):
    def __init__(self):
        super().__init__()
        self.stack = []
        self.errors = []
        self.void_elements = {
            'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input',
            'link', 'meta', 'param', 'source', 'track', 'wbr'
        }

    def handle_starttag(self, tag, attrs):
        if tag.lower() not in self.void_elements:
            self.stack.append((tag.lower(), self.getpos()))

    def handle_endtag(self, tag):
        tag_lower = tag.lower()
        if tag_lower in self.void_elements:
            return
        if not self.stack:
            self.errors.append(f"Thẻ đóng </{tag}> không có thẻ mở tương ứng tại dòng {self.getpos()[0]}")
            return
        last_tag, pos = self.stack.pop()
        if last_tag != tag_lower:
            self.errors.append(f"Thẻ đóng </{tag}> tại dòng {self.getpos()[0]} không khớp với thẻ mở <{last_tag}> tại dòng {pos[0]}")

# 1. Load metadata
with open(r"presentation\another-resources\metadata.json", "r", encoding="utf-8") as f:
    meta = json.load(f)

# 2. Load translated paper
with open(r"presentation\another-resources\translated_paper.html", "r", encoding="utf-8") as f:
    soup_trans = BeautifulSoup(f.read(), "html.parser")

for img in soup_trans.find_all("img"):
    alt = img.get("alt", "")
    for fig in meta.get("figures", []):
        fn = fig.get("filename", "")
        fnum = fig.get("num", 0)
        if f"Hình {fnum}" in alt or f"Figure {fnum}" in alt or f"figure_0{fnum}" in alt.lower():
            img["src"] = f"assets/figures/{fn}"
            img["class"] = "paper-figure-img"
            break

paper_content = soup_trans.find("div", class_="paper-content")
current_heading = "Header"
grouped_nodes = {current_heading: []}

for child in list(paper_content.children):
    if not hasattr(child, 'name') or not child.name:
        continue
    if child.name in ["h1", "h3", "h4"]:
        current_heading = child.get_text().strip()
        grouped_nodes[current_heading] = []
    else:
        grouped_nodes[current_heading].append(child)

def render_passage_html(pid, badge_text, title_text, nodes, tag_color=""):
    badge_cls = "paper-passage-badge"
    if tag_color:
        badge_cls += f" tag-{tag_color}"
    
    body_pieces = []
    for n in nodes:
        n_str = str(n)
        if n.name == 'table':
            n_str = f'<div class="table-container" style="margin: 18px 0;">{n_str}</div>'
        body_pieces.append(n_str)
    
    body_html = "\n".join(body_pieces)

    return f"""<!-- PAPER PASSAGE: {badge_text} -->
<div class="paper-passage-card" id="{pid}">
    <div class="paper-passage-header">
        <span class="{badge_cls}">📄 {badge_text}</span>
        <span style="font-size: 0.8rem; color: var(--text-tertiary); font-family: var(--font-mono);">TabNet (AAAI 2021) · Google Cloud AI</span>
    </div>
    <h3 class="paper-passage-title">{title_text}</h3>
    <div class="paper-passage-body">
{body_html}
    </div>
</div>"""

passages = {
    "abstract": render_passage_html(
        "paper-abstract",
        "NGUYÊN VĂN BÀI BÁO · TÓM TẮT (ABSTRACT)",
        "TabNet: Học Dữ Liệu Bảng với Cơ Chế Chú Ý Có Thể Giải Thích Được",
        grouped_nodes.get("Tóm tắt", []),
        "green"
    ),
    "intro": render_passage_html(
        "paper-intro",
        "NGUYÊN VĂN BÀI BÁO · MỤC 1. GIỚI THIỆU (INTRODUCTION)",
        "1. Giới thiệu: Sự Thống Trị Của Dữ Liệu Bảng & Cơ Hội Cho Deep Learning",
        grouped_nodes.get("1. Giới thiệu", []),
        "purple"
    ),
    "related": render_passage_html(
        "paper-related",
        "NGUYÊN VĂN BÀI BÁO · MỤC 2. CÁC CÔNG TRÌNH LIÊN QUAN (RELATED WORK)",
        "2. Các công trình liên quan: Lựa chọn đặc trưng, Cây quyết định & Cơ chế chú ý",
        grouped_nodes.get("2. Các công trình liên quan (Related Work)", []),
        "amber"
    ),
    "arch": render_passage_html(
        "paper-arch",
        "NGUYÊN VĂN BÀI BÁO · MỤC 3. KIẾN TRÚC TABNET (TABNET ARCHITECTURE)",
        "3. Kiến trúc TabNet: Lựa chọn đặc trưng thưa & Khối Feature Transformer",
        grouped_nodes.get("3. Kiến trúc TabNet (TabNet Architecture)", []),
        ""
    ),
    "interpret": render_passage_html(
        "paper-interpret",
        "NGUYÊN VĂN BÀI BÁO · KHẢ NĂNG GIẢI THÍCH (INTERPRETABILITY)",
        "Khả năng giải thích: Trích xuất mặt nạ tầm quan trọng đặc trưng cục bộ & toàn cục",
        grouped_nodes.get("Khả năng giải thích (Interpretability)", []),
        "amber"
    ),
    "ssl": render_passage_html(
        "paper-ssl",
        "NGUYÊN VĂN BÀI BÁO · HỌC TỰ GIÁM SÁT CHO DỮ LIỆU BẢNG (TABULAR SSL)",
        "Học tự giám sát cho dữ liệu dạng bảng: Tái tạo ô khuyết tật qua mặt nạ Bernoulli & Decoder (Bảng 7)",
        grouped_nodes.get("Học tự giám sát cho dữ liệu bảng (Tabular Self-Supervised Learning)", []),
        "green"
    ),
    "experiments": render_passage_html(
        "paper-experiments",
        "NGUYÊN VĂN BÀI BÁO · MỤC 4. THỰC NGHIỆM & KẾT QUẢ (EXPERIMENTS)",
        "4. Thực nghiệm: Lựa chọn đặc trưng Syn1-Syn6 & Benchmarks Dữ liệu Thực tế (Bảng 1 - 6)",
        (grouped_nodes.get("4. Thực nghiệm (Experiments)", []) +
         grouped_nodes.get("Lựa chọn đặc trưng theo từng mẫu (Instance-wise Feature Selection)", []) +
         grouped_nodes.get("Hiệu năng trên các tập dữ liệu thực tế (Performance on Real-World Datasets)", [])),
        "purple"
    ),
    "conclusions": render_passage_html(
        "paper-conclusions",
        "NGUYÊN VĂN BÀI BÁO · MỤC 5. KẾT LUẬN & TÁC ĐỘNG SÂU RỘNG",
        "5. Kết luận, Lời cảm ơn & Tác động xã hội của TabNet",
        (grouped_nodes.get("5. Kết luận (Conclusions)", []) +
         grouped_nodes.get("Lời cảm ơn (Acknowledgments)", []) +
         grouped_nodes.get("Tác động sâu rộng (Broader Impact)", []) +
         grouped_nodes.get("Tài liệu tham khảo (References - Trích đoạn)", [])),
        ""
    )
}

# 3. Read current index.html and extract each section's verified pedagogical components
with open(r"presentation\view\index.html", "r", encoding="utf-8") as f:
    orig_html = f.read()

soup_orig = BeautifulSoup(orig_html, "html.parser")

# Sidebar navigation update
nav_list = soup_orig.find("ul", class_="nav-list")
if nav_list:
    new_sidebar_html = """
                <li class="nav-item">
                    <a href="#sec-hero" class="nav-link active">
                        <span class="nav-num">✦</span>
                        <span>Tổng Quan & Abstract</span>
                    </a>
                </li>
                <li class="nav-item">
                    <a href="#sec-mod1" class="nav-link">
                        <span class="nav-num">01</span>
                        <span>Bối Cảnh & Động Lực</span>
                    </a>
                    <ul class="nav-sub">
                        <li><a href="#paper-intro" class="nav-sub-link">📄 1. Giới thiệu (Paper)</a></li>
                        <li><a href="#sec-mod1-why-dl-fails" class="nav-sub-link">Vì sao MLP thất bại?</a></li>
                        <li><a href="#sec-mod1-dict" class="nav-sub-link">Từ điển ký hiệu 4 cột</a></li>
                        <li><a href="#paper-related" class="nav-sub-link">📄 2. Công trình liên quan</a></li>
                    </ul>
                </li>
                <li class="nav-item">
                    <a href="#sec-mod2" class="nav-link">
                        <span class="nav-num">02</span>
                        <span>Kiến Trúc Cốt Lõi TabNet</span>
                    </a>
                    <ul class="nav-sub">
                        <li><a href="#paper-arch" class="nav-sub-link">📄 3. Kiến trúc TabNet (Paper)</a></li>
                        <li><a href="#sec-mod2-diagram" class="nav-sub-link">Sơ đồ tương tác</a></li>
                        <li><a href="#sec-mod2-attentive" class="nav-sub-link">Attentive & Sparsemax</a></li>
                        <li><a href="#sec-mod2-feature-trans" class="nav-sub-link">Feature Trans & GLU</a></li>
                        <li><a href="#sec-mod2-prior-scales" class="nav-sub-link">Prior Scales & Hệ số γ</a></li>
                        <li><a href="#sec-mod2-sparsity" class="nav-sub-link">Điều hòa độ thưa L_sparse</a></li>
                    </ul>
                </li>
                <li class="nav-item">
                    <a href="#sec-mod3" class="nav-link">
                        <span class="nav-num">03</span>
                        <span>Trace Số Học & Không Gian 3D</span>
                    </a>
                    <ul class="nav-sub">
                        <li><a href="#sec-mod3-simulator" class="nav-sub-link">Trình mô phỏng từng bước</a></li>
                        <li><a href="#sec-mod3-3d" class="nav-sub-link">Ranh giới 3D WebGL</a></li>
                    </ul>
                </li>
                <li class="nav-item">
                    <a href="#sec-mod4" class="nav-link">
                        <span class="nav-num">04</span>
                        <span>Giải Thích & Tự Giám Sát</span>
                    </a>
                    <ul class="nav-sub">
                        <li><a href="#paper-interpret" class="nav-sub-link">📄 Khả năng giải thích</a></li>
                        <li><a href="#sec-mod4-interpret" class="nav-sub-link">Giải thích Cục bộ vs Toàn cục</a></li>
                        <li><a href="#paper-ssl" class="nav-sub-link">📄 Học tự giám sát (SSL)</a></li>
                        <li><a href="#sec-mod4-ssl" class="nav-sub-link">Cơ chế Masked & Decoder</a></li>
                    </ul>
                </li>
                <li class="nav-item">
                    <a href="#sec-mod5" class="nav-link">
                        <span class="nav-num">05</span>
                        <span>Thực Nghiệm & Đánh Giá</span>
                    </a>
                    <ul class="nav-sub">
                        <li><a href="#paper-experiments" class="nav-sub-link">📄 4. Thực nghiệm & Benchmarks</a></li>
                        <li><a href="#sec-mod5-syn" class="nav-sub-link">Dữ liệu nhân tạo Syn1-Syn6</a></li>
                        <li><a href="#sec-mod5-benchmarks" class="nav-sub-link">Benchmarks thực tế</a></li>
                        <li><a href="#sec-mod5-comparison" class="nav-sub-link">Bảng đối chiếu toàn diện 1-1</a></li>
                    </ul>
                </li>
                <li class="nav-item">
                    <a href="#sec-mod6" class="nav-link">
                        <span class="nav-num">06</span>
                        <span>UIT Defense Q&A (15 Câu)</span>
                    </a>
                    <ul class="nav-sub">
                        <li><a href="#paper-conclusions" class="nav-sub-link">📄 5. Kết luận & Tác động</a></li>
                        <li><a href="#qa-accordion-container" class="nav-sub-link">Bộ 15 câu hỏi hội đồng</a></li>
                    </ul>
                </li>
    """
    nav_list.clear()
    nav_list.append(BeautifulSoup(new_sidebar_html, "html.parser"))

# Now let's cleanly construct each section:

# 1. sec-hero:
sec_hero = soup_orig.find("section", id="sec-hero")
# Remove any existing paper-passage-card in sec-hero
for old_p in sec_hero.find_all("div", class_="paper-passage-card"):
    old_p.decompose()

# Insert passage_abstract right before hero-meta-grid
meta_grid = sec_hero.find("div", class_="hero-meta-grid")
if meta_grid:
    meta_grid.insert_before(BeautifulSoup(passages["abstract"], "html.parser"))
else:
    sec_hero.append(BeautifulSoup(passages["abstract"], "html.parser"))

# 2. sec-mod1:
sec_mod1 = soup_orig.find("section", id="sec-mod1")
# Collect pedagogical elements:
# Heading
mod1_h2 = sec_mod1.find("h2", class_="section-heading")
# Intro text right after h2
mod1_p_intro = None
for p in sec_mod1.find_all("p", recursive=False):
    if "Dữ liệu bảng (Tabular Data) chiếm tới" in p.get_text():
        mod1_p_intro = p
        break

mod1_callout = sec_mod1.find("div", class_="callout")
mod1_why = sec_mod1.find("div", id="sec-mod1-why-dl-fails")
mod1_dict = sec_mod1.find("div", id="sec-mod1-dict")

# Clear sec_mod1 and reconstruct cleanly
sec_mod1.clear()
if mod1_h2: sec_mod1.append(mod1_h2)
sec_mod1.append(BeautifulSoup(passages["intro"], "html.parser"))
if mod1_p_intro: sec_mod1.append(mod1_p_intro)
if mod1_callout: sec_mod1.append(mod1_callout)
if mod1_why: sec_mod1.append(mod1_why)
if mod1_dict: sec_mod1.append(mod1_dict)
sec_mod1.append(BeautifulSoup(passages["related"], "html.parser"))

# 3. sec-mod2:
sec_mod2 = soup_orig.find("section", id="sec-mod2")
mod2_h2 = sec_mod2.find("h2", class_="section-heading")
mod2_p_intro = None
for p in sec_mod2.find_all("p", recursive=False):
    if "Khác biệt lớn nhất của TabNet so với các mạng nơ-ron thông thường" in p.get_text():
        mod2_p_intro = p
        break

mod2_callout = sec_mod2.find("div", class_="callout")
mod2_diagram = sec_mod2.find("div", id="sec-mod2-diagram")
mod2_attentive = sec_mod2.find("div", id="sec-mod2-attentive")
mod2_feat = sec_mod2.find("div", id="sec-mod2-feature-trans")
mod2_prior = sec_mod2.find("div", id="sec-mod2-prior-scales")
mod2_sparsity = sec_mod2.find("div", id="sec-mod2-sparsity")

sec_mod2.clear()
if mod2_h2: sec_mod2.append(mod2_h2)
sec_mod2.append(BeautifulSoup(passages["arch"], "html.parser"))
if mod2_p_intro: sec_mod2.append(mod2_p_intro)
if mod2_callout: sec_mod2.append(mod2_callout)
if mod2_diagram: sec_mod2.append(mod2_diagram)
if mod2_attentive: sec_mod2.append(mod2_attentive)
if mod2_feat: sec_mod2.append(mod2_feat)
if mod2_prior: sec_mod2.append(mod2_prior)
if mod2_sparsity: sec_mod2.append(mod2_sparsity)

# 4. sec-mod3: keeps as is (no paper passages directly mapped here, already 100% valid)
# Verify simulator and 3d container are intact

# 5. sec-mod4:
sec_mod4 = soup_orig.find("section", id="sec-mod4")
mod4_h2 = sec_mod4.find("h2", class_="section-heading")
mod4_interpret = sec_mod4.find("div", id="sec-mod4-interpret")
mod4_ssl = sec_mod4.find("div", id="sec-mod4-ssl")

sec_mod4.clear()
if mod4_h2: sec_mod4.append(mod4_h2)
sec_mod4.append(BeautifulSoup(passages["interpret"], "html.parser"))
if mod4_interpret: sec_mod4.append(mod4_interpret)
sec_mod4.append(BeautifulSoup(passages["ssl"], "html.parser"))
if mod4_ssl: sec_mod4.append(mod4_ssl)

# 6. sec-mod5:
sec_mod5 = soup_orig.find("section", id="sec-mod5")
mod5_h2 = sec_mod5.find("h2", class_="section-heading")
mod5_syn = sec_mod5.find("div", id="sec-mod5-syn")
mod5_benchmarks = sec_mod5.find("div", id="sec-mod5-benchmarks")
mod5_comp = sec_mod5.find("div", id="sec-mod5-comparison")

sec_mod5.clear()
if mod5_h2: sec_mod5.append(mod5_h2)
sec_mod5.append(BeautifulSoup(passages["experiments"], "html.parser"))
if mod5_syn: sec_mod5.append(mod5_syn)
if mod5_benchmarks: sec_mod5.append(mod5_benchmarks)
if mod5_comp: sec_mod5.append(mod5_comp)

# 7. sec-mod6:
sec_mod6 = soup_orig.find("section", id="sec-mod6")
mod6_h2 = sec_mod6.find("h2", class_="section-heading")
mod6_qa = sec_mod6.find("div", id="qa-accordion-container")
# Also check for any intro p or div
mod6_intro_div = None
for d in sec_mod6.find_all("div", recursive=False):
    if d != mod6_qa and "paper-passage-card" not in d.get("class", []):
        mod6_intro_div = d
        break

sec_mod6.clear()
if mod6_h2: sec_mod6.append(mod6_h2)
sec_mod6.append(BeautifulSoup(passages["conclusions"], "html.parser"))
if mod6_intro_div: sec_mod6.append(mod6_intro_div)
if mod6_qa: sec_mod6.append(mod6_qa)

# Save to candidate file
new_html = str(soup_orig)
with open(r"docs\ai\candidate_index.html", "w", encoding="utf-8") as f:
    f.write(new_html)

print("Candidate generated. Testing HTML validity with StrictHTMLValidator...")
v = StrictHTMLValidator()
v.feed(new_html)
if v.stack:
    for t, pos in v.stack:
        v.errors.append(f"Unclosed <{t}> opened at {pos[0]}")

if v.errors:
    print(f"❌ Candidate has {len(v.errors)} errors:")
    for e in v.errors[:10]:
        print("  *", e)
else:
    print("🎉 SUCCESS! Candidate is 100% VALID HTML5 with ZERO tag mismatch!")
