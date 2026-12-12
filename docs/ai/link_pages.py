import sys

sys.stdout.reconfigure(encoding='utf-8')

# 1. Update index.html
with open('presentation/view/index.html', 'r', encoding='utf-8') as f:
    index_html = f.read()

# Add link in sidebar
old_nav_ft = '<a class="nav-item sub-item" href="#sec-mod2-feature-trans">Feature Transformer &amp; GLU</a>'
new_nav_ft = """<a class="nav-item sub-item" href="#sec-mod2-feature-trans">Feature Transformer &amp; GLU</a>
<a class="nav-item sub-item" href="deep-dive-feature-transformer.html" style="color: var(--data-1); font-weight: 700;">🔬 Chuyên Đề: FT, GLU &amp; Aggregation ➔</a>"""

if old_nav_ft in index_html and 'deep-dive-feature-transformer.html' not in index_html:
    index_html = index_html.replace(old_nav_ft, new_nav_ft, 1)

# Add banner in sec-mod2-feature-trans
old_sec_start = '<div id="sec-mod2-feature-trans" style="margin-top: 36px;">\n<h3 class="sub-heading">Feature Transformer, GLU &amp; Hệ Số Chuẩn Hóa Phần Dư $\\sqrt{0.5}$</h3>'
banner_html = """<div id="sec-mod2-feature-trans" style="margin-top: 36px;">
<div style="background: rgba(37, 99, 235, 0.08); border: 2px solid var(--data-1); border-radius: var(--radius-md); padding: 18px 22px; margin: 18px 0; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 14px;">
    <div>
        <div style="font-weight: 700; color: var(--data-1); font-size: 1.05rem; margin-bottom: 4px;">
            🔬 Chuyên Đề Phân Tích Chuyên Sâu: Feature Transformer, GLU &amp; Decision Aggregation
        </div>
        <div style="font-size: 0.88rem; color: var(--text-secondary);">
            Đọc trọn vẹn văn bản dịch paper, giải phẫu toán học chi tiết từng phép biến đổi, chứng minh hệ số $\\sqrt{0.5}$, mô phỏng tương tác GLU và bộ 7 câu hỏi phản biện cao học.
        </div>
    </div>
    <a href="deep-dive-feature-transformer.html" class="interactive-btn" style="text-decoration: none; display: inline-flex; align-items: center; gap: 8px; font-weight: 700;">
        <span>Khám Phá Chuyên Đề Sâu</span>
        <span>➔</span>
    </a>
</div>
<h3 class="sub-heading">Feature Transformer, GLU &amp; Hệ Số Chuẩn Hóa Phần Dư $\\sqrt{0.5}$</h3>"""

if old_sec_start in index_html:
    index_html = index_html.replace(old_sec_start, banner_html, 1)

with open('presentation/view/index.html', 'w', encoding='utf-8') as f:
    f.write(index_html)
print("Updated index.html successfully.")

# 2. Update foundations-deep-blocks.html
with open('presentation/view/foundations-deep-blocks.html', 'r', encoding='utf-8') as f:
    deep_html = f.read()

# Add link in header
old_deep_btn = '<a href="index.html" class="nav-link-btn" title="Trở về Trang Bài Giảng Chính">\n                <span>🏠</span>\n                <span class="nav-btn-text-long">Trang Chủ Paper</span>\n                <span class="nav-btn-text-short">Paper</span>\n            </a>'
new_deep_btn = """<a href="deep-dive-feature-transformer.html" class="nav-link-btn" title="Chuyên đề sâu: FT, GLU & Aggregation">
                <span>🔬</span>
                <span class="nav-btn-text-long">Chuyên Đề FT & GLU</span>
                <span class="nav-btn-text-short">FT Deep-Dive</span>
            </a>
            <a href="index.html" class="nav-link-btn" title="Trở về Trang Bài Giảng Chính">
                <span>🏠</span>
                <span class="nav-btn-text-long">Trang Chủ Paper</span>
                <span class="nav-btn-text-short">Paper</span>
            </a>"""

if old_deep_btn in deep_html and 'deep-dive-feature-transformer.html' not in deep_html:
    deep_html = deep_html.replace(old_deep_btn, new_deep_btn, 1)

with open('presentation/view/foundations-deep-blocks.html', 'w', encoding='utf-8') as f:
    f.write(deep_html)
print("Updated foundations-deep-blocks.html successfully.")
