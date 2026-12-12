import json
import sys
from bs4 import BeautifulSoup
from html.parser import HTMLParser

sys.stdout.reconfigure(encoding='utf-8')

class TagValidator(HTMLParser):
    def __init__(self):
        super().__init__()
        self.stack = []
        self.errors = []
        self.void_tags = {'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 
                          'link', 'meta', 'param', 'source', 'track', 'wbr'}

    def handle_starttag(self, tag, attrs):
        if tag.lower() not in self.void_tags:
            self.stack.append((tag.lower(), self.getpos()))

    def handle_endtag(self, tag):
        tag_lower = tag.lower()
        if tag_lower in self.void_tags:
            return
        if not self.stack:
            self.errors.append(f"Extra closing </{tag}> at line {self.getpos()[0]}")
            return
        expected, pos = self.stack.pop()
        if expected != tag_lower:
            self.errors.append(f"Mismatch: </{tag}> at line {self.getpos()[0]} != opened <{expected}> at line {pos[0]}")

# 1. Load metadata
with open(r"presentation\another-resources\metadata.json", "r", encoding="utf-8") as f:
    meta = json.load(f)

# 2. Load translated paper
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
        # Note: if n is already a table or contains a table, ensure wrapping is clean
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

print("Checking validity of all 8 passages:")
for key, p_html in passages.items():
    v = TagValidator()
    v.feed(p_html)
    if v.stack:
        for t, pos in v.stack:
            v.errors.append(f"Unclosed <{t}> opened at {pos[0]}")
    if v.errors:
        print(f"❌ {key}: {len(v.errors)} errors")
        for e in v.errors[:3]:
            print("   ", e)
    else:
        print(f"✅ {key}: 100% VALID!")
