import os
import sys

sys.stdout.reconfigure(encoding='utf-8')

html_content = """<!DOCTYPE html>
<html lang="vi" data-theme="light">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Chuyên Đề Sâu: Feature Transformer, GLU & Decision Aggregation | CS2229 UIT</title>

    <!-- Theme Controller (In Head to prevent flash) -->
    <script src="js/theme.js"></script>

    <!-- Google Fonts & KaTeX -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.8/dist/katex.min.css">
    <script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.8/dist/katex.min.js"></script>
    <script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.8/dist/contrib/auto-render.min.js"></script>

    <!-- Modular CSS -->
    <link rel="stylesheet" href="css/design-system.css">
    <link rel="stylesheet" href="css/layout.css">
    <link rel="stylesheet" href="css/components.css">
</head>
<body>
    <div id="progress-bar"></div>

    <!-- TOPBAR -->
    <header class="topbar">
        <div class="topbar-left">
            <span class="brand-badge">CS2229 · UIT VNUHCM</span>
            <span class="topbar-title">Chuyên Đề Sâu: Feature Transformer, GLU & Aggregation</span>
        </div>
        <div class="topbar-right">
            <a href="index.html" class="nav-link-btn" title="Trở về Trang Tổng Quan Paper">
                <span>🏠</span>
                <span class="nav-btn-text-long">Trang Chủ Paper</span>
                <span class="nav-btn-text-short">Home</span>
            </a>
            <a href="foundations-deep-blocks.html" class="nav-link-btn" title="Về Nền tảng 03: Khối Nơ-ron">
                <span>🧩</span>
                <span class="nav-btn-text-long">Nền Tảng 03</span>
                <span class="nav-btn-text-short">Blocks</span>
            </a>
            <a href="foundations-attention-transformers.html" class="nav-link-btn" title="Về Nền tảng 02: Attention">
                <span>⚡</span>
                <span class="nav-btn-text-long">Attention & Math</span>
                <span class="nav-btn-text-short">Attention</span>
            </a>
            <button id="theme-toggle" class="theme-toggle-btn" aria-label="Đổi giao diện">
            </button>
        </div>
    </header>

    <!-- 2-TIER SIDEBAR -->
    <aside class="sidebar">
        <div class="sidebar-brand">
            <div class="sidebar-logo">
                <div class="sidebar-logo-icon" style="background: var(--data-1);">🔬</div>
                <div>
                    <h1>Chuyên Đề Trọng Tâm</h1>
                    <p>Feature Transformer & Aggregation</p>
                </div>
            </div>
        </div>

        <nav class="nav-list">
            <span class="nav-group-title">I. Đọc Song Hành Paper</span>
            <a class="nav-item active" href="#sec-paper-passage">📄 Trích Đoạn Paper Gốc & Hình 4</a>

            <span class="nav-group-title">II. Tổng Quan & Động Lực</span>
            <a class="nav-item" href="#sec-overview">01. Bức Tranh Tổng Thể</a>
            <a class="nav-item sub-item" href="#sec-three-questions">Ba Câu Hỏi Chiến Lược</a>
            <a class="nav-item sub-item" href="#sec-central-formula">Công Thức Trung Tâm</a>
            <a class="nav-item sub-item" href="#sec-notation-dict">Từ Điển Ký Hiệu 4 Cột</a>
            <a class="nav-item" href="#sec-motivation">02. Tại Sao Cần Mạng Nơ-ron?</a>
            <a class="nav-item sub-item" href="#sec-linear-limitation">Rào Cản Ánh Xạ Tuyến Tính</a>

            <span class="nav-group-title">III. Giải Phẫu Toán Học Khối</span>
            <a class="nav-item" href="#sec-fc-bn">03. Giải Phẫu FC & Ghost BN</a>
            <a class="nav-item sub-item" href="#sec-fc-math">Fully Connected & Tổ Hợp Tuyến Tính</a>
            <a class="nav-item sub-item" href="#sec-gbn-math">Batch Normalization & Ghost BN</a>
            <a class="nav-item" href="#sec-glu">04. Gated Linear Unit (GLU)</a>
            <a class="nav-item sub-item" href="#sec-glu-derivation">Đạo Hàm Tuyến Tính Không Suy Hao</a>
            <a class="nav-item sub-item" href="#sec-glu-hand-calc">Ví Dụ Tính Tay GLU Từng Bước</a>
            <a class="nav-item sub-item" href="#sec-glu-widget">Bộ Mô Phỏng GLU Gating</a>

            <span class="nav-group-title">IV. Cân Bằng Năng Lượng & Kiến Trúc</span>
            <a class="nav-item" href="#sec-residual">05. Residual & Bí Mật Hệ Số $\sqrt{0.5}$</a>
            <a class="nav-item sub-item" href="#sec-variance-proof">Chứng Minh Bảo Toàn Phương Sai</a>
            <a class="nav-item sub-item" href="#sec-variance-compare">So Sánh 3 Kịch Bản Hệ Số</a>
            <a class="nav-item" href="#sec-shared-indep">06. Shared vs Step-Dependent Layers</a>
            <a class="nav-item sub-item" href="#sec-param-savings">Phân Tích Tiết Kiệm Tham Số</a>
            <a class="nav-item sub-item" href="#sec-flops-vs-params">Nghịch Lý Tham Số vs FLOPs</a>
            <a class="nav-item sub-item" href="#sec-param-calculator">Máy Tính Co Giãn Tham Số</a>

            <span class="nav-group-title">V. Phân Tách & Tổng Hợp Quyết Định</span>
            <a class="nav-item" href="#sec-split-block">07. Khối Split: Tách Đôi $[d[i], a[i]]$</a>
            <a class="nav-item" href="#sec-aggregation">08. Decision Aggregation</a>
            <a class="nav-item sub-item" href="#sec-relu-voting">Cơ Chế Bỏ Phiếu Dương ReLU</a>
            <a class="nav-item sub-item" href="#sec-sum-vs-concat">Cộng Dồn (Sum) vs Nối Chuỗi (Concat)</a>
            <a class="nav-item sub-item" href="#sec-agg-hand-calc">Ví Dụ Tính Tay Decision Từng Bước</a>
            <a class="nav-item sub-item" href="#sec-agg-widget">Bộ Mô Phỏng Decision Aggregation</a>

            <span class="nav-group-title">VI. Trace & Phản Biện Học Thuật</span>
            <a class="nav-item" href="#sec-forward-trace">09. Trace Forward Pass & Pseudocode</a>
            <a class="nav-item" href="#sec-defense-qa">10. Bộ 7 Câu Hỏi Phản Biện Sâu</a>
            <a class="nav-item" href="#sec-claims-verify">11. Bảng Kiểm Chứng Luận Điểm</a>
            <a class="nav-item" href="#sec-presentation-script">12. Kịch Bản Thuyết Trình 5 Phút</a>
        </nav>
    </aside>

    <!-- MAIN CONTENT -->
    <main class="content">

        <!-- HERO HEADER -->
        <header class="hero-header" id="sec-hero">
            <div style="display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 12px;">
                <span class="hero-pill" style="background: rgba(37, 99, 235, 0.1); color: var(--data-1); border-color: rgba(37, 99, 235, 0.25);">CHUYÊN ĐỀ PHÂN TÍCH CHUYÊN SÂU</span>
                <span class="hero-pill" style="background: rgba(16, 185, 129, 0.1); color: var(--data-4); border-color: rgba(16, 185, 129, 0.25);">DUAL-READING SYSTEM</span>
                <span class="hero-pill" style="background: rgba(245, 158, 11, 0.1); color: var(--data-3); border-color: rgba(245, 158, 11, 0.25);">CS2229 · UIT VNUHCM 2026</span>
            </div>
            <h1 class="hero-title" style="font-size: clamp(1.8rem, 3.2vw, 2.6rem); line-height: 1.25;">
                Feature Transformer, GLU và Decision Aggregation
            </h1>
            <p class="hero-subtitle">
                Giải phẫu chuyên sâu cơ chế biến đổi đặc trưng phi tuyến, van điều áp Gated Linear Unit, chứng minh toán học hệ số chuẩn hóa $\sqrt{0.5}$ và phép cộng tích lũy quyết định của TabNet.
            </p>

            <div class="hero-meta-grid">
                <div class="hero-meta-item">
                    <span class="metric-label">HỌC PHẦN</span>
                    <span class="metric-number" style="font-size: 1.05rem;">CS2229 - Lý Thuyết ML</span>
                </div>
                <div class="hero-meta-item">
                    <span class="metric-label">TRỌNG TÂM PHÂN TÍCH</span>
                    <span class="metric-number" style="font-size: 1.05rem;">Feature Transformer & GLU</span>
                </div>
                <div class="hero-meta-item">
                    <span class="metric-label">PHƯƠNG PHÁP</span>
                    <span class="metric-number" style="font-size: 1.05rem;">Chứng Minh Toán & Trực Quan</span>
                </div>
                <div class="hero-meta-item">
                    <span class="metric-label">MỤC TIÊU ĐẠT ĐƯỢC</span>
                    <span class="metric-number" style="font-size: 1.05rem;">Bảo Vệ & Phản Biện Hoàn Hảo</span>
                </div>
            </div>
        </header>

        <!-- SECTION I: DUAL-READING PAPER PASSAGE -->
        <section id="sec-paper-passage">
            <h2 class="section-heading">
                <span class="section-number">00</span>
                Đọc Song Hành: Nguyên Văn Bài Báo Về Feature Processing & Aggregation
            </h2>

            <div class="paper-passage-card">
                <div class="paper-passage-header">
                    <span class="paper-passage-badge tag-green">📄 Paper Gốc: Mục 3 — Feature Processing & Decision Aggregation</span>
                    <span style="font-size: 0.8rem; color: var(--text-muted); font-family: var(--font-mono);">TabNet.pdf (Trang 3–4, Hình 4)</span>
                </div>
                <div class="paper-passage-title">
                    Xử lý đặc trưng (Feature processing) & Phép cộng quyết định tổng thể (Overall decision embedding)
                </div>
                <div class="paper-passage-body">
                    <p>
                        <strong>Xử lý đặc trưng (Feature processing):</strong> Chúng tôi xử lý các đặc trưng đã qua chọn lọc bằng một khối biến đổi đặc trưng (feature transformer, xem Hình 4) và sau đó phân tách thành đầu ra của bước quyết định cùng thông tin chuyển tiếp cho bước tiếp theo:
                    </p>
                    <div style="background: var(--bg-subtle); padding: 14px; border-radius: var(--radius-sm); text-align: center; margin: 14px 0; border: 1px solid var(--border-hairline);">
                        $$[\mathbf{d}[i], \mathbf{a}[i]] = \mathrm{f}_i(\mathbf{M}[i] \cdot \mathbf{f})$$
                    </div>
                    <p>
                        trong đó $\mathbf{d}[i] \in \mathbb{R}^{B \times N_d}$ và $\mathbf{a}[i] \in \mathbb{R}^{B \times N_a}$. Để đảm bảo học tập hiệu quả về tham số, bền vững và có dung lượng cao, một khối biến đổi đặc trưng cần bao gồm các lớp được chia sẻ qua tất cả các bước quyết định (vì cùng các đặc trưng đầu vào được truyền qua các bước quyết định khác nhau), cũng như các lớp phụ thuộc riêng vào từng bước quyết định.
                    </p>

                    <div class="paper-figure">
                        <img src="assets/figures/figure_04.png" alt="Hình 4: (a) Bộ mã hóa TabNet, (b) Bộ giải mã TabNet, (c) Khối Feature Transformer, (d) Khối Attentive Transformer" class="paper-figure-img" style="max-height: 480px; width: auto;">
                        <div class="figure-caption">
                            <strong>Hình 4:</strong> (a) Bộ mã hóa TabNet gồm feature transformer, attentive transformer và cơ chế che đặc trưng (feature masking). Khối split phân tách biểu diễn đã xử lý thành thông tin chuyển tiếp cho attentive transformer ở bước sau và thông tin tổng hợp cho đầu ra. (b) Bộ giải mã TabNet. (c) Khối Feature Transformer 4 lớp — 2 lớp dùng chung (shared) và 2 lớp riêng từng bước (step-dependent). Mỗi lớp gồm tầng Fully-Connected (FC), Chuẩn hóa theo lô (BN) và hàm phi tuyến Gated Linear Unit (GLU) kết nối tắt chuẩn hóa nhân hệ số $\sqrt{0.5}$.
                        </div>
                    </div>

                    <p>
                        Hình 4(c) minh họa việc ghép nối 2 lớp chia sẻ chung và 2 lớp riêng cho từng bước quyết định. Mỗi lớp FC được theo sau bởi BN và hàm kích hoạt phi tuyến Gated Linear Unit (GLU) (Dauphin et al. 2016), cuối cùng kết nối với một kết nối tắt chuẩn hóa (normalized residual connection) nhân với hệ số $\sqrt{0.5}$. Chuẩn hóa với $\sqrt{0.5}$ giúp ổn định quá trình học bằng cách đảm bảo phương sai trong toàn mạng không bị biến động quá mạnh (Gehring et al. 2017).
                    </p>
                    <p>
                        Để tăng tốc độ huấn luyện, chúng tôi sử dụng kích thước lô lớn với BN. Do đó, ngoại trừ lớp áp dụng cho các đặc trưng đầu vào, chúng tôi sử dụng dạng Ghost BN (Hoffer, Hubara, and Soudry 2017) với kích thước lô ảo (virtual batch size) $B_V$ và hệ số đà (momentum) $m_B$. Đối với các đặc trưng đầu vào, chúng tôi nhận thấy lợi ích của phép lấy trung bình phương sai thấp nên không áp dụng Ghost BN.
                    </p>
                    <p>
                        Cuối cùng, lấy cảm hứng từ cơ chế tổng hợp dạng cây quyết định như trong Hình 3, chúng tôi xây dựng vector nhúng quyết định tổng thể (overall decision embedding):
                    </p>
                    <div style="background: var(--bg-subtle); padding: 14px; border-radius: var(--radius-sm); text-align: center; margin: 14px 0; border: 1px solid var(--border-hairline);">
                        $$\mathbf{d}_{\text{out}} = \sum_{i=1}^{N_{\text{steps}}} \mathrm{ReLU}(\mathbf{d}[i])$$
                    </div>
                    <p>
                        và sau đó áp dụng phép biến đổi tuyến tính $\mathbf{W}_{\text{final}} \mathbf{d}_{\text{out}}$ để thu được ánh xạ đầu ra cuối cùng (đối với đầu ra phân loại rời rạc, chúng tôi áp dụng thêm hàm softmax trong khi huấn luyện và argmax khi suy luận).
                    </p>
                </div>
            </div>
        </section>

        <!-- SECTION II: BỨC TRANH TỔNG THỂ -->
        <section id="sec-overview">
            <h2 class="section-heading">
                <span class="section-number">01</span>
                Bức Tranh Tổng Thể: Vị Trí Cốt Tử của Feature Transformer
            </h2>

            <div class="callout intuition" id="sec-three-questions">
                <div class="callout-title">💡 3 Câu Hỏi Sống Còn Trước Giảng Viên & Hội Đồng</div>
                <p>Ở bài trước, ta đã biết cách Attentive Transformer sử dụng Sparsemax và Prior Scale để chọn ra tập đặc trưng thưa thớt $M[i]$ tại mỗi decision step. Tuy nhiên, <strong>chọn đặc trưng chỉ mới là phát súng lệnh đầu tiên</strong>. Mô hình bắt buộc phải trả lời 3 câu hỏi hóc búa sau:</p>
                <ol style="margin-left: 20px; line-height: 1.8;">
                    <li><strong>Sau khi chọn feature, làm thế nào để trích xuất thông tin hữu ích phi tuyến?</strong> Nếu chỉ nhân ma trận tuyến tính, mô hình có giải được các hàm logic phức tạp không?</li>
                    <li><strong>Tại sao một số lớp nơ-ron được chia sẻ (shared) giữa các decision steps, còn những lớp khác thì độc lập (step-dependent)?</strong> Tại sao không chia sẻ 100% hay tách biệt 100%?</li>
                    <li><strong>Tại sao mô hình cộng kết quả từ tất cả decision steps ($\sum \text{ReLU}$) thay vì chỉ lấy bước cuối cùng hoặc nối chuỗi (concatenation)?</strong></li>
                </ol>
                <p style="margin-top: 8px;">Đây chính là sứ mệnh sống còn của <strong>Feature Transformer</strong> và <strong>Decision Aggregation</strong>.</p>
            </div>

            <!-- Central Formula -->
            <div id="sec-central-formula" style="background: var(--bg-card); border: 2px solid var(--data-1); border-radius: var(--radius-lg); padding: 22px 26px; margin: 24px 0; box-shadow: var(--shadow-md);">
                <div style="font-size: 0.82rem; font-weight: 700; color: var(--data-1); text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 8px;">CÔNG THỨC TRUNG TÂM CỦA CHUYÊN ĐỀ</div>
                <div style="font-size: 1.35rem; text-align: center; margin: 12px 0;">
                    $$\boxed{ [\mathbf{d}[i], \mathbf{a}[i]] = f_i(\mathbf{M}[i] \odot \mathbf{f}) }$$
                </div>
                <p style="font-size: 0.92rem; color: var(--text-secondary); text-align: center; margin: 0;">
                    Toán tử $\odot$ là phép nhân từng phần tử (Hadamard product), $f_i$ là hàm Feature Transformer ở step $i$, sản sinh đồng thời 2 vector: vector đóng góp quyết định $\mathbf{d}[i]$ và vector dẫn đường chú ý $\mathbf{a}[i]$.
                </p>
            </div>

            <!-- Notation Dictionary Table -->
            <h3 class="sub-heading" id="sec-notation-dict">Từ Điển Ký Hiệu Toán Học 4 Cột</h3>
            <div class="table-container">
                <table style="width: 100%; border-collapse: collapse; font-size: 0.92rem;">
                    <thead>
                        <tr style="background: var(--bg-subtle); border-bottom: 2px solid var(--border-card); text-align: left;">
                            <th style="padding: 12px 14px;">Ký Hiệu</th>
                            <th style="padding: 12px 14px;">Tên Gọi Kỹ Thuật</th>
                            <th style="padding: 12px 14px;">Số Chiều (Tensor Shape)</th>
                            <th style="padding: 12px 14px;">Bản Chất Toán Học & Vai Trò Trong Mạng</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr style="border-bottom: 1px solid var(--border-hairline);">
                            <td style="padding: 12px 14px; font-weight: 700; color: var(--data-1);">$\mathbf{f}$</td>
                            <td style="padding: 12px 14px;">Input Feature Matrix</td>
                            <td style="padding: 12px 14px; font-family: var(--font-mono);">$B \times D$</td>
                            <td style="padding: 12px 14px;">Ma trận dữ liệu bảng thô đầu vào gồm $B$ mẫu (batch size) và $D$ đặc trưng/thuộc tính.</td>
                        </tr>
                        <tr style="border-bottom: 1px solid var(--border-hairline);">
                            <td style="padding: 12px 14px; font-weight: 700; color: var(--data-2);">$\mathbf{M}[i]$</td>
                            <td style="padding: 12px 14px;">Feature Selection Mask</td>
                            <td style="padding: 12px 14px; font-family: var(--font-mono);">$B \times D$</td>
                            <td style="padding: 12px 14px;">Mặt nạ thưa thớt sinh ra từ Attentive Transformer + Sparsemax tại step $i$. Giá trị trong $[0, 1]$, tổng mỗi dòng bằng 1.</td>
                        </tr>
                        <tr style="border-bottom: 1px solid var(--border-hairline);">
                            <td style="padding: 12px 14px; font-weight: 700; color: var(--data-3);">$\odot$</td>
                            <td style="padding: 12px 14px;">Hadamard Product</td>
                            <td style="padding: 12px 14px; font-family: var(--font-mono);">$B \times D$</td>
                            <td style="padding: 12px 14px;">Phép nhân từng phần tử. Chỉ giữ lại năng lượng tín hiệu của những đặc trưng có trọng số mask $> 0$, triệt tiêu các đặc trưng rác bằng 0.</td>
                        </tr>
                        <tr style="border-bottom: 1px solid var(--border-hairline);">
                            <td style="padding: 12px 14px; font-weight: 700; color: var(--data-4);">$\mathbf{f}_i$</td>
                            <td style="padding: 12px 14px;">Feature Transformer</td>
                            <td style="padding: 12px 14px; font-family: var(--font-mono);">$B \times D \to B \times (N_d + N_a)$</td>
                            <td style="padding: 12px 14px;">Mạng nơ-ron sâu phi tuyến gồm các lớp FC, Ghost BN, GLU và kết nối tắt $\sqrt{0.5}$ tại step $i$.</td>
                        </tr>
                        <tr style="border-bottom: 1px solid var(--border-hairline);">
                            <td style="padding: 12px 14px; font-weight: 700; color: var(--data-1);">$\mathbf{d}[i]$</td>
                            <td style="padding: 12px 14px;">Decision Representation</td>
                            <td style="padding: 12px 14px; font-family: var(--font-mono);">$B \times N_d$</td>
                            <td style="padding: 12px 14px;">Vector biểu diễn phục vụ ra quyết định của step $i$. Được đẩy vào khối Decision Aggregation ($\sum \text{ReLU}$).</td>
                        </tr>
                        <tr>
                            <td style="padding: 12px 14px; font-weight: 700; color: var(--data-2);">$\mathbf{a}[i]$</td>
                            <td style="padding: 12px 14px;">Attention Guidance Vector</td>
                            <td style="padding: 12px 14px; font-family: var(--font-mono);">$B \times N_a$</td>
                            <td style="padding: 12px 14px;">Vector dẫn đường cho Attentive Transformer ở step kế tiếp $i+1$, giúp mạng biết step trước đã khai thác được gì để chuyển hướng chú ý.</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <!-- Architecture Flow -->
            <div style="margin: 28px 0; background: var(--bg-card); border: 1px solid var(--border-card); border-radius: var(--radius-lg); padding: 22px;">
                <div style="font-weight: 700; margin-bottom: 14px; color: var(--text-primary); font-size: 1.05rem;">
                    Sơ Đồ Luồng Xử Lý Cấp Hệ Thống: Từ Dữ Liệu Thô Đến Hai Nhánh Đầu Ra
                </div>
                <div style="display: flex; flex-direction: column; gap: 12px; align-items: center;">
                    <div style="background: var(--bg-subtle); padding: 12px 24px; border-radius: var(--radius-md); border: 1px solid var(--border-card); font-weight: 700; width: 85%; text-align: center;">
                        Dữ Liệu Đầu Vào $\mathbf{f} \in \mathbb{R}^{B \times D}$ (Toàn bộ đặc trưng bảng)
                    </div>
                    <div style="font-size: 1.2rem; color: var(--text-muted);">↓</div>
                    <div style="background: rgba(177, 59, 240, 0.08); border: 1px solid rgba(177, 59, 240, 0.3); padding: 12px 24px; border-radius: var(--radius-md); width: 85%; text-align: center;">
                        <strong>Attentive Transformer:</strong> Sinh mặt nạ $\mathbf{M}[i] = \text{sparsemax}(P[i-1] \odot h_i(a[i-1]))$
                    </div>
                    <div style="font-size: 1.2rem; color: var(--text-muted);">↓</div>
                    <div style="background: rgba(255, 138, 31, 0.08); border: 1px solid rgba(255, 138, 31, 0.3); padding: 12px 24px; border-radius: var(--radius-md); width: 85%; text-align: center;">
                        <strong>Feature Masking:</strong> $\mathbf{x}[i] = \mathbf{M}[i] \odot \mathbf{f}$ (Chỉ giữ lại đặc trưng được chọn)
                    </div>
                    <div style="font-size: 1.2rem; color: var(--text-muted);">↓</div>
                    <div style="background: rgba(31, 95, 255, 0.08); border: 2px solid var(--data-1); padding: 16px 24px; border-radius: var(--radius-md); width: 85%;">
                        <div style="text-align: center; font-weight: 700; color: var(--data-1); margin-bottom: 8px;">Khối Feature Transformer $\mathbf{f}_i$</div>
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
                            <div style="background: var(--bg-card); padding: 10px; border-radius: var(--radius-sm); border: 1px solid var(--border-card); text-align: center;">
                                <div style="font-weight: 700; color: var(--text-primary); font-size: 0.85rem;">2 Shared Layers</div>
                                <div style="font-size: 0.78rem; color: var(--text-secondary);">FC → GBN → GLU (Dùng chung cho mọi step)</div>
                            </div>
                            <div style="background: var(--bg-card); padding: 10px; border-radius: var(--radius-sm); border: 1px solid var(--border-card); text-align: center;">
                                <div style="font-weight: 700; color: var(--text-primary); font-size: 0.85rem;">2 Step-Dependent Layers</div>
                                <div style="font-size: 0.78rem; color: var(--text-secondary);">FC → GBN → GLU (Trọng số riêng cho step $i$)</div>
                            </div>
                        </div>
                    </div>
                    <div style="font-size: 1.2rem; color: var(--text-muted);">↓</div>
                    <div style="background: rgba(16, 185, 129, 0.08); border: 1px solid rgba(16, 185, 129, 0.3); padding: 14px 24px; border-radius: var(--radius-md); width: 85%;">
                        <div style="text-align: center; font-weight: 700; color: var(--data-4); margin-bottom: 8px;">Khối Split: Chẻ Đôi Kênh Biểu Diễn</div>
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 14px;">
                            <div style="background: var(--bg-card); padding: 10px; border-radius: var(--radius-sm); border-left: 4px solid var(--data-1); text-align: center;">
                                <div style="font-weight: 700; color: var(--data-1);">$\mathbf{d}[i] \in \mathbb{R}^{B \times N_d}$</div>
                                <div style="font-size: 0.8rem; color: var(--text-secondary);">Đưa vào Decision Aggregation $\sum \text{ReLU}$</div>
                            </div>
                            <div style="background: var(--bg-card); padding: 10px; border-radius: var(--radius-sm); border-left: 4px solid var(--data-2); text-align: center;">
                                <div style="font-weight: 700; color: var(--data-2);">$\mathbf{a}[i] \in \mathbb{R}^{B \times N_a}$</div>
                                <div style="font-size: 0.8rem; color: var(--text-secondary);">Chuyển tiếp cho Attentive Transformer step $i+1$</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- SECTION III: TẠI SAO CHỌN FEATURE XONG VẪN CẦN MẠNG NƠ-RON -->
        <section id="sec-motivation">
            <h2 class="section-heading">
                <span class="section-number">02</span>
                Động Lực Kỹ Thuật: Vì Sao Chọn Xong Vẫn Cần Mạng Nơ-ron Sâu?
            </h2>

            <p>
                Xét ví dụ thực tế về bài toán thẩm định tín dụng ngân hàng hoặc dự đoán mức thu nhập $Y \in \{0, 1\}$ từ 4 thuộc tính đầu vào:
            </p>
            <div style="background: var(--bg-subtle); padding: 14px; border-radius: var(--radius-sm); font-family: var(--font-mono); margin: 12px 0;">
                $$\mathbf{f} = [\text{Tuổi (Age)}, \text{Học Vấn (Education)}, \text{Nghề Nghiệp (Occupation)}, \text{Lợi Nhuận Vốn (CapitalGain)}]$$
            </div>
            <p>
                Tại bước $i$, Attentive Transformer sinh ra mặt nạ:
            </p>
            <div style="background: var(--bg-subtle); padding: 14px; border-radius: var(--radius-sm); font-family: var(--font-mono); margin: 12px 0;">
                $$\mathbf{M}[i] = [0.0, \quad 0.45, \quad 0.55, \quad 0.0]$$
            </div>
            <p>
                Phép Feature Masking đã hoàn thành xuất sắc nhiệm vụ: <em>Nó chỉ điểm rõ ràng rằng chỉ có Education và Occupation là có ý nghĩa tại bước này</em>, hai đặc trưng còn lại bị triệt tiêu hoàn toàn về 0.
            </p>

            <div class="callout intuition" id="sec-linear-limitation">
                <div class="callout-title">⚠️ Nhưng Mặt Nạ Selection CHƯA THỂ Trả Lời Câu Hỏi:</div>
                <p style="font-size: 1.02rem; font-weight: 600; color: var(--text-primary); margin: 6px 0;">
                    "Education và Occupation tương tác phi tuyến với nhau như thế nào để quyết định mức thu nhập?"
                </p>
                <p>
                    Hãy tưởng tượng:
                </p>
                <ul>
                    <li>Một người có bằng <strong>Tiến sĩ</strong> nhưng làm nghề <strong>Nghiên cứu sinh tự do</strong> có mức thu nhập rất khác so với một người có bằng <strong>Tiến sĩ</strong> làm <strong>Giám đốc Trí tuệ Nhân tạo</strong>.</li>
                    <li>Mối quan hệ giữa Học vấn và Nghề nghiệp là một bài toán <strong>tương tác chéo bậc cao (high-order feature interaction)</strong> phi tuyến tính cực kỳ phức tạp (tương tự bài toán cổng XOR).</li>
                </ul>
                <p style="margin-top: 8px;">
                    <strong>Nếu ta chỉ áp dụng một phép biến đổi tuyến tính đơn thuần $y = Wx + b$:</strong> Phép nhân ma trận chỉ có thể xoay và co giãn không gian vector. Nó tuyệt đối bất lực trước các mối quan hệ phi tuyến, không thể mô phỏng được các mặt cắt ranh giới quyết định phức tạp như Cây Quyết Định (Decision Tree).
                </p>
                <p style="margin-top: 8px; font-weight: 600; color: var(--data-1);">
                    👉 Đó là lý do kiến trúc TabNet bắt buộc phải có Feature Transformer — một mạng nơ-ron sâu kết hợp các khối Fully Connected (FC), Ghost Batch Normalization (GBN), và đặc biệt là Gated Linear Unit (GLU) có cơ chế cổng đóng mở thông tin linh hoạt!
                </p>
            </div>
        </section>

        <!-- SECTION IV: GIẢI PHẪU TOÁN HỌC FC -> BN -> GLU -->
        <section id="sec-fc-bn">
            <h2 class="section-heading">
                <span class="section-number">03</span>
                Giải Phẫu Toán Học Từng Phép Toán: FC → BN → GLU
            </h2>

            <!-- 3.1 FC -->
            <h3 class="sub-heading" id="sec-fc-math">3.1. Lớp Tuyến Tính Fully Connected (FC)</h3>
            <p>
                Lớp FC nhận đầu vào $x \in \mathbb{R}^D$ (hoặc vector đặc trưng đã qua các tầng trước) và thực hiện phép chiếu tuyến tính sang không gian ẩn $2H$ chiều (vì GLU phía sau cần chẻ đôi vector thành 2 nhánh $H$ chiều):
            </p>
            <div style="background: var(--bg-card); border: 1px solid var(--border-card); border-radius: var(--radius-md); padding: 18px; margin: 14px 0;">
                $$\boxed{ z = W x + b } \quad \text{hoặc theo batch} \quad \boxed{ Z = X W^T + \mathbf{1} b^T }$$
                <p style="font-size: 0.88rem; color: var(--text-secondary); margin-top: 8px;">
                    Trong đó $W \in \mathbb{R}^{2H \times H_{\text{in}}}$ là ma trận trọng số học được, $b \in \mathbb{R}^{2H}$ là vector bias.
                </p>
            </div>

            <!-- Hand calculation FC -->
            <div style="background: var(--bg-subtle); border-left: 4px solid var(--data-1); border-radius: var(--radius-sm); padding: 14px 18px; margin: 14px 0;">
                <div style="font-weight: 700; color: var(--data-1); font-size: 0.92rem; margin-bottom: 6px;">
                    📝 Ví Dụ Tính Tay Số Học Lớp FC:
                </div>
                <p style="margin-bottom: 6px;">Giả sử đầu vào sau khi chọn đặc trưng là vector 2 chiều $x = \begin{bmatrix} 2 \\ 3 \end{bmatrix}$. Ma trận trọng số và bias là:</p>
                $$W = \begin{bmatrix} 1 & 2 \\ -1 & 1 \end{bmatrix}, \qquad b = \begin{bmatrix} 0 \\ 1 \end{bmatrix}$$
                <p style="margin-top: 6px;">Phép biến đổi tuyến tính sinh ra:</p>
                $$z = W x + b = \begin{bmatrix} 1 \cdot 2 + 2 \cdot 3 + 0 \\ -1 \cdot 2 + 1 \cdot 3 + 1 \end{bmatrix} = \begin{bmatrix} 8 \\ 2 \end{bmatrix}$$
                <p style="margin-top: 6px; font-size: 0.88rem; color: var(--text-muted);">
                    Biểu diễn mới $z = [8, 2]^T$ là tổ hợp tuyến tính đã trộn lẫn thông tin của cả 2 đặc trưng ban đầu.
                </p>
            </div>

            <!-- 3.2 BN & GBN -->
            <h3 class="sub-heading" id="sec-gbn-math">3.2. Batch Normalization & Ghost Batch Normalization (GBN)</h3>
            <p>
                Sau phép chiếu FC, các giá trị kích hoạt $z$ dễ bị lệch phân phối qua các bước huấn luyện (hiện tượng <em>Internal Covariate Shift</em>, theo Ioffe & Szegedy 2015). TabNet sử dụng Batch Normalization để chuẩn hóa:
            </p>
            <div style="background: var(--bg-card); border: 1px solid var(--border-card); border-radius: var(--radius-md); padding: 18px; margin: 14px 0;">
                $$\mu_B = \frac{1}{|B|} \sum_{i \in B} z_i, \qquad \sigma_B^2 = \frac{1}{|B|} \sum_{i \in B} (z_i - \mu_B)^2$$
                $$\hat{z}_i = \frac{z_i - \mu_B}{\sqrt{\sigma_B^2 + \epsilon}}$$
                $$\boxed{ \text{BN}(z_i) = \alpha \hat{z}_i + \beta }$$
                <p style="font-size: 0.88rem; color: var(--text-secondary); margin-top: 8px;">
                    Trong đó $\alpha, \beta$ là các tham số scale và shift học được. (Ta dùng ký hiệu $\alpha$ để tránh trùng lặp với hệ số nới lỏng $\gamma$ của Prior Scale).
                </p>
            </div>

            <div class="callout def">
                <div class="callout-title">⚡ Ghost Batch Normalization (GBN) — Hoffer et al. 2017</div>
                <p>
                    Trong dữ liệu bảng, TabNet thường được huấn luyện với batch size cực lớn (ví dụ $B = 4096$ hoặc $8192$) để tối ưu tốc độ tính toán phần cứng GPU.
                </p>
                <p>
                    <strong>Nghịch lý của Lô Lớn:</strong> Khi batch size quá lớn, các giá trị thống kê trung bình $\mu_B$ và phương sai $\sigma_B^2$ trở nên quá mịn màng và chính xác, làm mất đi tính ngẫu nhiên (stochastic regularization noise). Mạng dễ bị overfitting và mất khả năng khái quát hóa!
                </p>
                <p>
                    <strong>Giải pháp GBN:</strong> Chia batch lớn $B$ thành các batch ảo nhỏ hơn $B_V$ (Virtual Batch Size, thường chọn $B_V = 128, 256, 512$). Mỗi batch ảo tự tính $\mu_{B_V}, \sigma_{B_V}^2$ độc lập. Nhờ đó, mô hình vừa tận dụng được khả năng chạy song song cực nhanh của GPU trên toàn bộ $B$, vừa giữ được độ nhiễu chính quy hóa tuyệt vời của batch nhỏ $B_V$.
                </p>
                <p style="margin-top: 6px; font-weight: 600; color: var(--data-3);">
                    📌 Quy tắc kiến trúc TabNet: Lớp BN áp dụng cho đặc trưng thô ban đầu sử dụng BN chuẩn (để giữ phương sai thấp, ổn định), còn TẤT CẢ các lớp bên trong Feature Transformer đều sử dụng Ghost BN với momentum $m_B = 0.02$.
                </p>
            </div>
        </section>

        <!-- SECTION V: GATED LINEAR UNIT (GLU) -->
        <section id="sec-glu">
            <h2 class="section-heading">
                <span class="section-number">04</span>
                Gated Linear Unit (GLU): Trái Tim Phi Tuyến Của Feature Transformer
            </h2>

            <p>
                Hàm kích hoạt phi tuyến GLU được đề xuất bởi Yann N. Dauphin et al. (2016) trong công trình kinh điển <em>Language Modeling with Gated Convolutional Networks</em>. Thay vì sử dụng các hàm kích hoạt đơn thuần như ReLU hay Tanh, GLU sử dụng một <strong>cơ chế cổng (gating mechanism)</strong> mô phỏng van điều tiết dòng chảy thông tin.
            </p>

            <div style="background: var(--bg-card); border: 2px solid var(--data-2); border-radius: var(--radius-lg); padding: 22px; margin: 18px 0;">
                <div style="font-size: 0.85rem; font-weight: 700; color: var(--data-2); text-transform: uppercase; margin-bottom: 8px;">CÔNG THỨC GIẢI TÍCH CỐT LÕI CỦA GLU</div>
                <div style="font-size: 1.3rem; text-align: center; margin: 12px 0;">
                    $$\boxed{ \text{GLU}(z) = z_A \odot \sigma(z_B) }$$
                </div>
                <p style="font-size: 0.92rem; color: var(--text-secondary); text-align: center;">
                    Trong đó vector $z \in \mathbb{R}^{2H}$ sau tầng FC + GBN được chẻ đôi thành hai nửa có cùng số chiều: $z = [z_A, z_B]$ với $z_A, z_B \in \mathbb{R}^H$, và $\sigma(t) = \frac{1}{1 + e^{-t}}$ là hàm Sigmoid.
                </p>
            </div>

            <!-- Mathematical Intuition -->
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin: 18px 0;">
                <div style="background: var(--bg-subtle); padding: 16px; border-radius: var(--radius-md); border-top: 4px solid var(--data-1);">
                    <div style="font-weight: 700; color: var(--data-1); margin-bottom: 6px;">Nhánh Dữ Liệu $z_A$ (Content Stream)</div>
                    <p style="font-size: 0.88rem; color: var(--text-secondary); margin: 0; line-height: 1.6;">
                        Chứa thông tin đặc trưng tuyến tính thu được sau phép biến đổi FC. Đây là "nội dung" cần truyền đi qua các tầng mạng.
                    </p>
                </div>
                <div style="background: var(--bg-subtle); padding: 16px; border-radius: var(--radius-md); border-top: 4px solid var(--data-2);">
                    <div style="font-weight: 700; color: var(--data-2); margin-bottom: 6px;">Nhánh Điều Khiển Cổng $z_B$ (Gating Stream)</div>
                    <p style="font-size: 0.88rem; color: var(--text-secondary); margin: 0; line-height: 1.6;">
                        Đi qua hàm Sigmoid để biến đổi thành các giá trị $\sigma(z_B) \in (0, 1)$, đóng vai trò là tỷ lệ phần trăm van mở cho từng chiều thông tin của $z_A$.
                    </p>
                </div>
            </div>

            <!-- Rigorous Gradient Derivation -->
            <div class="proof-box" id="sec-glu-derivation">
                <div class="callout-title">📐 Chứng Minh Giải Tích: Vì Sao GLU Triệt Tiêu Dying ReLU & Giữ Gradient Ổn Định?</div>
                <div class="proof-content">
                    <p>Xét đạo hàm riêng của $\text{GLU}(z)$ theo từng nhánh:</p>
                    <p><strong>1. Đạo hàm theo nhánh dữ liệu $z_A$:</strong></p>
                    $$\frac{\partial \text{GLU}(z)}{\partial z_A} = \sigma(z_B)$$
                    <p>
                        Nhìn vào công thức trên, ta thấy một điều kỳ diệu: <strong>Đạo hàm không phụ thuộc vào chính $z_A$!</strong> Ngược lại hoàn toàn với ReLU ($\frac{\partial \text{ReLU}}{\partial z} = \mathbb{I}(z > 0)$ vốn ngay lập tức biến thành 0 nếu $z \le 0$, gây chết nơ-ron), GLU luôn duy trì một con đường truyền gradient tuyến tính mềm mại $\sigma(z_B) > 0$. Miễn là cổng chưa đóng sập hoàn toàn, gradient vẫn chảy ngược về cập nhật các tham số phía trước!
                    </p>
                    <p><strong>2. Đạo hàm theo nhánh cổng $z_B$:</strong></p>
                    $$\frac{\partial \text{GLU}(z)}{\partial z_B} = z_A \odot \sigma(z_B) (1 - \sigma(z_B))$$
                    <p>
                        Gradient của nhánh cổng tỷ lệ thuận với lượng thông tin $z_A$ và đạo hàm của hàm Sigmoid. Điều này cho phép mạng tự điều chỉnh độ mở của cổng dựa trên mức độ quan trọng của tín hiệu $z_A$ đi qua nó.
                    </p>
                </div>
            </div>

            <!-- Hand Calculation GLU -->
            <h3 class="sub-heading" id="sec-glu-hand-calc">Ví Dụ Tính Tay Số Học GLU Từng Bước</h3>
            <div style="background: var(--bg-card); border: 1px solid var(--border-card); border-radius: var(--radius-md); padding: 20px; margin: 16px 0;">
                <p>Giả sử đầu vào sau feature selection là vector 2 chiều $x = \begin{bmatrix} 2 \\ 1 \end{bmatrix}$.</p>
                <p>Lớp FC có 4 đầu ra (để chẻ thành hai nhánh 2 chiều) với ma trận trọng số $W$ và bias $b = 0$:</p>
                $$W = \begin{bmatrix} 1 & 0 \\ 0 & 2 \\ 0 & -2 \\ -1 & 0 \end{bmatrix} \implies Wx = \begin{bmatrix} 1 \cdot 2 + 0 \cdot 1 \\ 0 \cdot 2 + 2 \cdot 1 \\ 0 \cdot 2 - 2 \cdot 1 \\ -1 \cdot 2 + 0 \cdot 1 \end{bmatrix} = \begin{bmatrix} 2 \\ 2 \\ -2 \\ -2 \end{bmatrix}$$
                
                <div style="margin: 16px 0; padding: 14px; background: var(--bg-subtle); border-radius: var(--radius-sm);">
                    <div style="font-weight: 700; color: var(--data-1); margin-bottom: 6px;">Bước 1: Chẻ đôi vector $z \in \mathbb{R}^4$ thành hai nhánh $z_A, z_B \in \mathbb{R}^2$</div>
                    $$z_A = [2, \quad 2]^T, \qquad z_B = [-2, \quad -2]^T$$
                </div>

                <div style="margin: 16px 0; padding: 14px; background: var(--bg-subtle); border-radius: var(--radius-sm);">
                    <div style="font-weight: 700; color: var(--data-2); margin-bottom: 6px;">Bước 2: Tính Sigmoid của nhánh điều khiển cổng $z_B$</div>
                    $$\sigma(-2) = \frac{1}{1 + e^{-(-2)}} = \frac{1}{1 + e^2} \approx \frac{1}{1 + 7.389} \approx 0.1192$$
                    $$\sigma(z_B) = [0.1192, \quad 0.1192]^T$$
                </div>

                <div style="margin: 16px 0; padding: 14px; background: var(--bg-subtle); border-radius: var(--radius-sm);">
                    <div style="font-weight: 700; color: var(--data-4); margin-bottom: 6px;">Bước 3: Nhân Hadamard từng phần tử giữa $z_A$ và $\sigma(z_B)$</div>
                    $$\text{GLU}(z) = z_A \odot \sigma(z_B) = [2, \quad 2] \odot [0.1192, \quad 0.1192]$$
                    $$\boxed{ \text{GLU}(z) \approx [0.2384, \quad 0.2384] }$$
                </div>
                <p style="font-size: 0.92rem; color: var(--text-secondary); margin-top: 10px;">
                    <strong>Nhận xét quan trọng:</strong> Mặc dù tín hiệu $z_A$ ban đầu mang năng lượng khá lớn (bằng $2.0$), nhưng vì giá trị cổng điều khiển $z_B = -2.0$ là số âm, van chỉ mở $11.92\%$, dìm giá trị đầu ra xuống chỉ còn $0.2384$. Nếu $z_B = +4.0$, van sẽ mở $\approx 98.2\%$, cho phép gần như toàn bộ thông tin đi qua!
                </p>
            </div>

            <!-- INTERACTIVE WIDGET 1: GLU SIMULATOR -->
            <div class="interactive-card" id="sec-glu-widget">
                <div class="card-header">
                    <div class="card-header-left">
                        <h3>Trình Mô Phỏng Tương Tác: Khối Gated Linear Unit (GLU)</h3>
                        <p class="card-desc">Kéo thanh trượt $z_B$ (giá trị cổng) và thay đổi $z_A$ (dữ liệu truyền) để quan sát sự đóng mở của van Sigmoid và điểm trượt động trên đồ thị hàm số.</p>
                    </div>
                    <span class="card-badge">Live Math Widget</span>
                </div>

                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 24px; align-items: center; margin-bottom: 20px;">
                    <div>
                        <div style="background: var(--bg-subtle); padding: 14px; border-radius: var(--radius-md); margin-bottom: 14px;">
                            <div style="display: flex; justify-content: space-between; font-weight: 700; margin-bottom: 6px;">
                                <span>Giá trị điều khiển cổng $z_B$:</span>
                                <span id="glu-zb-val" style="color: var(--data-2); font-family: var(--font-mono); font-size: 1.1rem;">-2.00</span>
                            </div>
                            <input type="range" class="slider-input" id="glu-zb-slider" min="-6" max="6" step="0.1" value="-2.0">
                            <div style="display: flex; justify-content: space-between; font-size: 0.75rem; color: var(--text-muted); margin-top: 4px;">
                                <span>-6.0 (Đóng chặt)</span>
                                <span>0.0 (Mở 50%)</span>
                                <span>+6.0 (Mở toang)</span>
                            </div>
                        </div>

                        <div style="background: var(--bg-subtle); padding: 14px; border-radius: var(--radius-md);">
                            <div style="display: flex; justify-content: space-between; font-weight: 700; margin-bottom: 6px;">
                                <span>Dữ liệu truyền dẫn $z_A$:</span>
                                <span id="glu-za-val" style="color: var(--data-1); font-family: var(--font-mono); font-size: 1.1rem;">2.00</span>
                            </div>
                            <input type="range" class="slider-input" id="glu-za-input" min="-5" max="5" step="0.2" value="2.0">
                            <div style="display: flex; justify-content: space-between; font-size: 0.75rem; color: var(--text-muted); margin-top: 4px;">
                                <span>-5.0</span>
                                <span>0.0</span>
                                <span>+5.0</span>
                            </div>
                        </div>
                    </div>

                    <!-- SVG Curve & Live Results -->
                    <div style="background: var(--bg-subtle); border: 1px solid var(--border-card); border-radius: var(--radius-md); padding: 16px; text-align: center;">
                        <div style="font-weight: 700; font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 8px;">
                            Đồ Thị Sigmoid $\sigma(z_B)$ & Điểm Kích Hoạt
                        </div>
                        <svg viewBox="0 0 400 160" style="width: 100%; height: auto; max-height: 140px; background: var(--bg-card); border-radius: var(--radius-sm); border: 1px solid var(--border-hairline);">
                            <!-- Grid lines -->
                            <line x1="35" y1="135" x2="365" y2="135" stroke="var(--border-hairline)" stroke-width="1"/>
                            <line x1="35" y1="25" x2="365" y2="25" stroke="var(--border-hairline)" stroke-width="1" stroke-dasharray="3,3"/>
                            <line x1="200" y1="25" x2="200" y2="135" stroke="var(--border-hairline)" stroke-width="1"/>
                            <!-- Sigmoid Path -->
                            <path id="glu-curve-path" d="" fill="none" stroke="var(--data-1)" stroke-width="3"/>
                            <!-- Active Dot -->
                            <circle id="glu-curve-dot" cx="200" cy="80" r="6" fill="var(--data-4)" stroke="#ffffff" stroke-width="2"/>
                        </svg>

                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 14px;">
                            <div style="background: var(--bg-card); padding: 10px; border-radius: var(--radius-sm);">
                                <div style="font-size: 0.78rem; color: var(--text-muted);">Độ Mở Cổng $\sigma(z_B)$</div>
                                <div id="glu-sigmoid-val" style="font-family: var(--font-mono); font-size: 1.15rem; font-weight: 700; color: var(--data-2);">0.1192</div>
                            </div>
                            <div style="background: var(--bg-card); padding: 10px; border-radius: var(--radius-sm); border: 1px solid var(--data-4);">
                                <div style="font-size: 0.78rem; color: var(--data-4); font-weight: 700;">Đầu Ra GLU $(z_A \cdot \sigma(z_B))$</div>
                                <div id="glu-out-val" style="font-family: var(--font-mono); font-size: 1.15rem; font-weight: 700; color: var(--data-4);">0.2384</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- SECTION VI: RESIDUAL CONNECTION & BÍ MẬT CỦA CĂN 0.5 -->
        <section id="sec-residual">
            <h2 class="section-heading">
                <span class="section-number">05</span>
                Kết Nối Tắt Residual & Bí Mật Toán Học Của Hệ Số $\sqrt{0.5}$
            </h2>

            <p>
                Quan sát kỹ Hình 4(c) trong bài báo TabNet, các kết nối tắt (residual connections) không đơn thuần thực hiện $y = x + F(x)$ như ResNet truyền thống, mà luôn có một hệ số nhân:
            </p>
            <div style="background: var(--bg-card); border: 2px solid var(--data-3); border-radius: var(--radius-lg); padding: 20px; margin: 18px 0; text-align: center;">
                $$\boxed{ y = \sqrt{0.5} \cdot [x + F(x)] } \qquad \text{với } \sqrt{0.5} = \frac{1}{\sqrt{2}} \approx 0.707106$$
            </div>

            <div class="proof-box" id="sec-variance-proof">
                <div class="callout-title">📐 Chứng Minh Toán Học: Định Lý Bảo Toàn Phương Sai Tín Hiệu (Gehring et al. 2017)</div>
                <div class="proof-content">
                    <p>
                        Xét hai biến ngẫu nhiên đại diện cho tín hiệu đầu vào $x$ và tín hiệu đầu ra của khối biến đổi $F(x)$.
                    </p>
                    <p>
                        Theo công thức phương sai của tổng hai biến ngẫu nhiên:
                    </p>
                    $$\text{Var}(x + F(x)) = \text{Var}(x) + \text{Var}(F(x)) + 2\,\text{Cov}(x, F(x))$$
                    <p>
                        Giả thiết chuẩn hóa (được đảm bảo nhờ các lớp Batch Normalization phía trước):
                    </p>
                    $$\text{Var}(x) = 1.0, \qquad \text{Var}(F(x)) = 1.0$$
                    <p>
                        Giả định hai nhánh không tương quan hoặc tương quan rất yếu trong không gian nhiều chiều: $\text{Cov}(x, F(x)) \approx 0$. Khi đó:
                    </p>
                    $$\text{Var}(x + F(x)) = 1.0 + 1.0 = 2.0$$
                    <p>
                        Nếu ta nhân tổng này với một hằng số co giãn $c$:
                    </p>
                    $$\text{Var}(c \cdot [x + F(x)]) = c^2 \cdot \text{Var}(x + F(x)) = 2 c^2$$
                    <p>
                        <strong>Mục tiêu sống còn trong Mạng Nơ-ron Sâu:</strong> Để ngăn chặn hiện tượng bùng nổ tín hiệu (activation explosion) hoặc triệt tiêu tín hiệu (signal attenuation), phương sai đầu ra của khối residual bắt buộc phải bằng đúng phương sai đầu vào, tức là:
                    </p>
                    $$\text{Var}(y) = 1.0 \iff 2 c^2 = 1.0 \iff c^2 = \frac{1}{2} = 0.5 \iff \boxed{ c = \frac{1}{\sqrt{2}} = \sqrt{0.5} }$$
                </div>
            </div>

            <!-- Comparison Table 3 Scenarios -->
            <h3 class="sub-heading" id="sec-variance-compare">Bảng So Sánh 3 Kịch Bản Hệ Số Residual Qua $L$ Tầng Sâu</h3>
            <div class="table-container">
                <table style="width: 100%; border-collapse: collapse; font-size: 0.92rem;">
                    <thead>
                        <tr style="background: var(--bg-subtle); border-bottom: 2px solid var(--border-card); text-align: left;">
                            <th style="padding: 12px 14px;">Hệ Số $c$ Áp Dụng</th>
                            <th style="padding: 12px 14px;">Phương Sai Sau 1 Block</th>
                            <th style="padding: 12px 14px;">Phương Sai Sau $L$ Tầng</th>
                            <th style="padding: 12px 14px;">Hậu Quả Đối Với Mô Hình</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr style="border-bottom: 1px solid var(--border-hairline);">
                            <td style="padding: 12px 14px; font-weight: 700; color: var(--accent);">Không nhân ($c = 1.0$)</td>
                            <td style="padding: 12px 14px; font-family: var(--font-mono);">$2.0$</td>
                            <td style="padding: 12px 14px; font-family: var(--font-mono);">$2^L \to \infty$</td>
                            <td style="padding: 12px 14px; color: var(--accent);"><strong>Bùng nổ phương sai & gradient!</strong> Các giá trị activations tăng gấp đôi sau mỗi tầng, khiến mạng cực kỳ bất ổn định khi huấn luyện sâu.</td>
                        </tr>
                        <tr style="border-bottom: 1px solid var(--border-hairline);">
                            <td style="padding: 12px 14px; font-weight: 700; color: var(--data-3);">Trung bình cộng ($c = 0.5$)</td>
                            <td style="padding: 12px 14px; font-family: var(--font-mono);">$0.5$</td>
                            <td style="padding: 12px 14px; font-family: var(--font-mono);">$(0.5)^L \to 0$</td>
                            <td style="padding: 12px 14px; color: var(--data-3);"><strong>Triệt tiêu tín hiệu!</strong> Năng lượng activations bị giảm một nửa sau mỗi khối, thông tin từ các tầng đầu tắt dần khi đến các tầng sau.</td>
                        </tr>
                        <tr style="background: rgba(16, 185, 129, 0.06);">
                            <td style="padding: 12px 14px; font-weight: 700; color: var(--data-4);">$c = \sqrt{0.5} \approx 0.7071$</td>
                            <td style="padding: 12px 14px; font-family: var(--font-mono); font-weight: 700; color: var(--data-4);">$1.0$</td>
                            <td style="padding: 12px 14px; font-family: var(--font-mono); font-weight: 700; color: var(--data-4);">$1.0$ (Bảo toàn)</td>
                            <td style="padding: 12px 14px; color: var(--data-4);"><strong>Trạng thái cân bằng vàng!</strong> Phương sai được giữ nguyên ở mức 1.0 qua vô hạn tầng, gradient lan truyền hoàn hảo.</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <!-- Hand calculation Residual -->
            <div style="background: var(--bg-subtle); border-left: 4px solid var(--data-3); border-radius: var(--radius-sm); padding: 14px 18px; margin: 18px 0;">
                <div style="font-weight: 700; color: var(--data-3); font-size: 0.92rem; margin-bottom: 6px;">
                    📝 Ví Dụ Tính Tay Số Học Normalized Residual:
                </div>
                <p>Cho vector đầu vào $x = [2, \quad 4]$ và đầu ra của tầng GLU $F(x) = [4, \quad 0]$.</p>
                <ul>
                    <li>Tổng thô trước chuẩn hóa: $x + F(x) = [2 + 4, \quad 4 + 0] = [6, \quad 4]$.</li>
                    <li>Áp dụng hệ số chuẩn hóa $\sqrt{0.5}$:
                        $$y = \sqrt{0.5} \cdot [6, \quad 4] \approx [6 \times 0.7071, \quad 4 \times 0.7071] \approx [4.2426, \quad 2.8284]$$
                    </li>
                </ul>
            </div>
        </section>

        <!-- SECTION VII: SHARED VS STEP-DEPENDENT LAYERS -->
        <section id="sec-shared-indep">
            <h2 class="section-heading">
                <span class="section-number">06</span>
                Cơ Chế Phân Tầng: 2 Lớp Dùng Chung vs 2 Lớp Riêng Biệt
            </h2>

            <p>
                Tại sao các tác giả Google Cloud AI không thiết kế toàn bộ Feature Transformer dùng chung hoặc toàn bộ riêng biệt, mà lại chia làm <strong>2 Shared Layers + 2 Step-Dependent Layers</strong>?
            </p>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 18px; margin: 18px 0;">
                <div style="background: var(--bg-card); border: 1px solid var(--border-card); border-radius: var(--radius-md); padding: 18px;">
                    <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px;">
                        <span style="background: rgba(31, 95, 255, 0.12); color: var(--data-1); padding: 4px 10px; border-radius: var(--radius-xs); font-weight: 700; font-size: 0.8rem;">2 SHARED LAYERS</span>
                        <span style="font-weight: 700; color: var(--text-primary);">Học Tri Thức Chung</span>
                    </div>
                    <p style="font-size: 0.88rem; color: var(--text-secondary); line-height: 1.6;">
                        Tất cả các decision steps đều nhận các đặc trưng từ cùng một bảng dữ liệu đầu vào. Tầng Shared có chung trọng số $W_{\text{shared}}$ học cách mã hóa các mối tương quan phổ quát, dạng hình học tổng thể của dataset. Nhờ đó, gradient từ mọi step đều góp phần cập nhật, giúp các tầng này học cực kỳ vững chắc và tiết kiệm tham số.
                    </p>
                </div>
                <div style="background: var(--bg-card); border: 1px solid var(--border-card); border-radius: var(--radius-md); padding: 18px;">
                    <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px;">
                        <span style="background: rgba(177, 59, 240, 0.12); color: var(--data-2); padding: 4px 10px; border-radius: var(--radius-xs); font-weight: 700; font-size: 0.8rem;">2 STEP-DEPENDENT</span>
                        <span style="font-weight: 700; color: var(--text-primary);">Chuyên Biệt Hóa Từng Bước</span>
                    </div>
                    <p style="font-size: 0.88rem; color: var(--text-secondary); line-height: 1.6;">
                        Mỗi decision step có trọng số $W_{\text{ind}, i}$ hoàn toàn độc lập. Step 1 có thể tập trung phân tích quan hệ giữa Tuổi và Vốn; Step 2 tập trung phân tích Học Vấn và Nghề Nghiệp. Điều này mô phỏng các phân nhánh sâu khác nhau trong Cây Quyết Định (Decision Tree), mang lại dung lượng biểu diễn (capacity) cao cho mô hình.
                    </p>
                </div>
            </div>

            <!-- Mathematical Model -->
            <div style="background: var(--bg-subtle); padding: 14px 18px; border-radius: var(--radius-md); margin: 16px 0; text-align: center;">
                $$\boxed{ f_i(x) = F_{\text{ind}, i} \Big( F_{\text{shared}}(x) \Big) }$$
                <span style="font-size: 0.85rem; color: var(--text-muted);">Mô hình hàm ghép: Dữ liệu đi qua phép biến đổi chia sẻ $F_{\text{shared}}$ trước, sau đó mới đi qua phép biến đổi riêng $F_{\text{ind}, i}$.</span>
            </div>

            <!-- Flops vs Params Nuance -->
            <div class="callout intuition" id="sec-flops-vs-params">
                <div class="callout-title">⚠️ Điểm Tinh Tế Cần Nhớ Khi Trả Lời Giảng Viên:</div>
                <p>
                    <strong>"Chia sẻ tham số có làm giảm thời gian tính toán (FLOPs) hay không?"</strong>
                </p>
                <p>
                    <strong>Câu trả lời chuẩn mực:</strong> <span style="color: var(--accent); font-weight: 700;">HOÀN TOÀN KHÔNG!</span> Chia sẻ tham số giúp giảm <strong>dung lượng bộ nhớ mô hình (Model Size / Memory footprint)</strong>, nhưng <strong>số phép tính FLOPs vẫn giữ nguyên</strong>. Lý do là tại mỗi step $i$, vector đầu vào $M[i] \odot f$ là khác biệt, do đó GPU vẫn phải thực hiện phép nhân ma trận độc lập $N_{\text{steps}}$ lần cho tầng shared đó.
                </p>
            </div>

            <!-- INTERACTIVE WIDGET 3: PARAMETER SCALING CALCULATOR -->
            <div class="interactive-card" id="sec-param-calculator">
                <div class="card-header">
                    <div class="card-header-left">
                        <h3>Máy Tính Co Giãn Tham Số Kiến Trúc (Architecture Parameter Calculator)</h3>
                        <p class="card-desc">Thử nghiệm các giá trị số chiều ẩn ($H$), số bước ($N_{\text{steps}}$) để thấy rõ mức độ tiết kiệm tham số của kiến trúc Hybrid TabNet so với Fully Independent.</p>
                    </div>
                    <span class="card-badge">Capacity Calculator</span>
                </div>

                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 14px; margin-bottom: 20px;">
                    <div style="background: var(--bg-subtle); padding: 12px; border-radius: var(--radius-sm);">
                        <label style="font-size: 0.82rem; font-weight: 700; display: block; margin-bottom: 4px;">Số Chiều Ẩn $H$ ($N_d + N_a$):</label>
                        <select id="calc-h" style="width: 100%; padding: 8px; border-radius: var(--radius-xs); border: 1px solid var(--border-card); background: var(--bg-card); color: var(--text-primary); font-family: var(--font-mono);">
                            <option value="32">H = 32 (Nhẹ)</option>
                            <option value="64" selected>H = 64 (Tiêu Chuẩn)</option>
                            <option value="128">H = 128 (Lớn)</option>
                            <option value="256">H = 256 (Rất Lớn)</option>
                        </select>
                    </div>

                    <div style="background: var(--bg-subtle); padding: 12px; border-radius: var(--radius-sm);">
                        <label style="font-size: 0.82rem; font-weight: 700; display: block; margin-bottom: 4px;">Số Bước $N_{\text{steps}}$:</label>
                        <select id="calc-steps" style="width: 100%; padding: 8px; border-radius: var(--radius-xs); border: 1px solid var(--border-card); background: var(--bg-card); color: var(--text-primary); font-family: var(--font-mono);">
                            <option value="3">N_steps = 3</option>
                            <option value="5" selected>N_steps = 5 (Mặc định)</option>
                            <option value="7">N_steps = 7</option>
                            <option value="10">N_steps = 10 (Sâu)</option>
                        </select>
                    </div>

                    <div style="background: var(--bg-subtle); padding: 12px; border-radius: var(--radius-sm);">
                        <label style="font-size: 0.82rem; font-weight: 700; display: block; margin-bottom: 4px;">Số Tầng Shared ($L_{\text{shared}}$):</label>
                        <input type="number" id="calc-shared" min="1" max="4" value="2" style="width: 100%; padding: 8px; border-radius: var(--radius-xs); border: 1px solid var(--border-card); background: var(--bg-card); color: var(--text-primary); font-family: var(--font-mono);">
                    </div>

                    <div style="background: var(--bg-subtle); padding: 12px; border-radius: var(--radius-sm);">
                        <label style="font-size: 0.82rem; font-weight: 700; display: block; margin-bottom: 4px;">Số Tầng Riêng ($L_{\text{indep}}$):</label>
                        <input type="number" id="calc-indep" min="1" max="4" value="2" style="width: 100%; padding: 8px; border-radius: var(--radius-xs); border: 1px solid var(--border-card); background: var(--bg-card); color: var(--text-primary); font-family: var(--font-mono);">
                    </div>
                </div>

                <!-- Result Grid -->
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 14px; text-align: center;">
                    <div style="background: var(--bg-subtle); padding: 14px; border-radius: var(--radius-md);">
                        <div style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 4px;">Nếu Tách Riêng 100%</div>
                        <div id="calc-out-indep-params" style="font-family: var(--font-mono); font-size: 1.25rem; font-weight: 700; color: var(--accent);">171,520</div>
                        <div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 4px;">tham số FC + GBN</div>
                    </div>

                    <div style="background: var(--bg-subtle); padding: 14px; border-radius: var(--radius-md); border: 2px solid var(--data-1);">
                        <div style="font-size: 0.8rem; color: var(--data-1); font-weight: 700; margin-bottom: 4px;">TabNet Hybrid (Chuẩn Paper)</div>
                        <div id="calc-out-hybrid-params" style="font-family: var(--font-mono); font-size: 1.25rem; font-weight: 700; color: var(--data-1);">102,912</div>
                        <div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 4px;">tham số tối ưu</div>
                    </div>

                    <div style="background: var(--bg-subtle); padding: 14px; border-radius: var(--radius-md);">
                        <div style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 4px;">Tỷ Lệ Tiết Kiệm Bộ Nhớ</div>
                        <div id="calc-out-savings" style="font-family: var(--font-mono); font-size: 1.25rem; font-weight: 700; color: var(--data-4);">40.0%</div>
                        <div style="font-size: 0.75rem; color: var(--data-4); margin-top: 4px;">nhờ chia sẻ tham số</div>
                    </div>
                </div>
            </div>
        </section>

        <!-- SECTION VIII: KHỐI PHÂN TÁCH SPLIT BLOCK -->
        <section id="sec-split-block">
            <h2 class="section-heading">
                <span class="section-number">07</span>
                Khối Phân Tách Split Block: Tách Đôi $[\mathbf{d}[i], \mathbf{a}[i]]$
            </h2>

            <p>
                Sau khi đi qua 4 tầng Feature Transformer, đầu ra là một tensor biểu diễn tiềm ẩn kích thước $B \times (N_d + N_a)$. Khối Split thực hiện phép cắt đôi không gian chiều:
            </p>
            <div style="background: var(--bg-card); border: 1px solid var(--border-card); border-radius: var(--radius-md); padding: 18px; margin: 16px 0; text-align: center;">
                $$\mathbf{h}[i] \in \mathbb{R}^{B \times (N_d + N_a)} \quad \xrightarrow{\text{Split}} \quad \begin{cases} \mathbf{d}[i] = \mathbf{h}[i]_{[:, 0:N_d]} \in \mathbb{R}^{B \times N_d} & \text{(Nhánh Quyết Định)} \\ \mathbf{a}[i] = \mathbf{h}[i]_{[:, N_d:N_d+N_a]} \in \mathbb{R}^{B \times N_a} & \text{(Nhánh Dẫn Đường Chú Ý)} \end{cases}$$
            </div>

            <div class="callout def">
                <div class="callout-title">❓ Tại Sao Không Dùng Chung Một Vector Cho Cả 2 Mục Đích?</div>
                <p>
                    Đây là một câu hỏi rất hay mà giảng viên có thể hỏi bạn!
                </p>
                <p>
                    <strong>Lý giải:</strong> Đây là bài toán <strong>phân tách trách nhiệm (Decoupling representations)</strong> để triệt tiêu xung đột gradient (gradient interference):
                </p>
                <ul>
                    <li>$\mathbf{d}[i]$ chịu áp lực trực tiếp từ hàm mất mát phân loại (Cross-Entropy Loss). Nhiệm vụ của nó là tổng hợp thông tin để phân loại đúng mẫu dữ liệu.</li>
                    <li>$\mathbf{a}[i]$ chịu áp lực từ cơ chế định hướng chú ý (Attention Guidance). Nhiệm vụ của nó là cho Attentive Transformer ở bước sau biết <em>"Tôi đã tìm ra được những gì, bước tới bạn nên tìm kiếm ở những cột đặc trưng nào khác"</em>.</li>
                </ul>
                <p style="margin-top: 6px;">
                    Nếu ép dùng chung một vector, gradient của bài toán phân loại và gradient của bài toán chú ý sẽ giằng co nhau, khiến quá trình hội tụ bị dao động mạnh. Tách làm hai nhánh độc lập giúp mỗi nhánh toàn tâm toàn ý tối ưu chức năng riêng của mình.
                </p>
            </div>

            <!-- Hand calculation Split -->
            <div style="background: var(--bg-subtle); border-left: 4px solid var(--data-4); border-radius: var(--radius-sm); padding: 14px 18px; margin: 16px 0;">
                <div style="font-weight: 700; color: var(--data-4); font-size: 0.92rem; margin-bottom: 6px;">
                    📝 Ví Dụ Số Học Phép Tách Chiều:
                </div>
                <p>Cấu hình mạng: $N_d = 2, N_a = 3$. Tổng số chiều là $N_d + N_a = 5$.</p>
                <p>Giả sử đầu ra sau Feature Transformer là vector 5 chiều: $h = [1.2, \quad -0.5, \quad 0.8, \quad 1.5, \quad -0.2]$.</p>
                <ul>
                    <li>2 chiều đầu tiên: $\mathbf{d}[i] = [1.2, \quad -0.5]$ (Chuyển sang Decision Aggregation).</li>
                    <li>3 chiều tiếp theo: $\mathbf{a}[i] = [0.8, \quad 1.5, \quad -0.2]$ (Chuyển sang Attentive Transformer $i+1$).</li>
                </ul>
            </div>
        </section>

        <!-- SECTION IX: DECISION AGGREGATION -->
        <section id="sec-aggregation">
            <h2 class="section-heading">
                <span class="section-number">08</span>
                Decision Aggregation: Cơ Chế Cộng Dồn Tuyệt Vời Của TabNet
            </h2>

            <p>
                Đây là chặng cuối cùng của bộ mã hóa TabNet (TabNet Encoder). Lấy cảm hứng trực tiếp từ các mô hình Rừng Cây Quyết Định (Random Forest, Gradient Boosting) — nơi mỗi cây đưa ra một dự đoán nhỏ và kết quả cuối cùng là tổng hợp của toàn bộ các cây:
            </p>

            <div style="background: var(--bg-card); border: 2px solid var(--data-1); border-radius: var(--radius-lg); padding: 22px; margin: 18px 0; text-align: center;">
                <div style="font-size: 0.85rem; font-weight: 700; color: var(--data-1); text-transform: uppercase; margin-bottom: 8px;">CÔNG THỨC DECISION AGGREGATION & ÁNH XẠ ĐẦU RA</div>
                <div style="font-size: 1.35rem; margin: 12px 0;">
                    $$\boxed{ \mathbf{d}_{\text{out}} = \sum_{i=1}^{N_{\text{steps}}} \mathrm{ReLU}(\mathbf{d}[i]) }$$
                </div>
                <div style="font-size: 1.25rem; margin: 12px 0;">
                    $$\boxed{ \text{Logits} = \mathbf{W}_{\text{final}} \mathbf{d}_{\text{out}} }$$
                </div>
                <p style="font-size: 0.9rem; color: var(--text-secondary); margin-top: 8px;">
                    Với bài toán phân loại đa lớp: $\hat{y} = \text{softmax}(\mathbf{W}_{\text{final}} \mathbf{d}_{\text{out}})$. Với bài toán hồi quy: $\hat{y} = \mathbf{W}_{\text{final}} \mathbf{d}_{\text{out}}$.
                </p>
            </div>

            <!-- Why ReLU on d[i]? -->
            <div class="callout intuition" id="sec-relu-voting">
                <div class="callout-title">💡 Tại Sao Lại Áp Dụng Hàm ReLU Lên $\mathbf{d}[i]$ Trước Khi Cộng Dồn?</div>
                <p>
                    Tại sao không cộng thẳng $\mathbf{d}[i]$ mà phải cho qua $\text{ReLU}(\mathbf{d}[i])$?
                </p>
                <p>
                    <strong>Ý nghĩa sư phạm:</strong> Hàm $\text{ReLU}(z) = \max(0, z)$ đóng vai trò là một <strong>bộ lọc bằng chứng tích cực (positive evidence filter)</strong>:
                </p>
                <ul>
                    <li>Nếu một chiều trong $\mathbf{d}[i] > 0$: Điều này có nghĩa là tại step $i$, tập đặc trưng được chọn đã phát hiện ra các bằng chứng có giá trị đóng góp cho quyết định. Tín hiệu này được giữ nguyên để cộng vào tổng.</li>
                    <li>Nếu một chiều trong $\mathbf{d}[i] \le 0$: Nghĩa là step này không tìm thấy bằng chứng tích cực cho chiều đó. ReLU sẽ dập tắt nó về 0 tuyệt đối, ngăn không cho các giá trị âm làm triệt tiêu hay gây nhiễu cho các bằng chứng tích cực mà các step khác đã tìm được!</li>
                </ul>
            </div>

            <!-- Sum vs Concat -->
            <div class="callout def" id="sec-sum-vs-concat">
                <div class="callout-title">⚡ Phép Cộng (Summation) vs Nối Chuỗi (Concatenation): So Sánh Bản Chất</div>
                <p>
                    Nếu ta không cộng dồn mà nối chuỗi các vector lại $[\mathbf{d}[1], \mathbf{d}[2], \dots, \mathbf{d}[N_{\text{steps}}]]$, điều gì sẽ xảy ra?
                </p>
                <ul>
                    <li><strong>Nếu Nối Chuỗi (Concatenation):</strong> Vector đầu ra sẽ có số chiều là $N_{\text{steps}} \times N_d$. Số lượng tham số của lớp cuối cùng $\mathbf{W}_{\text{final}} \in \mathbb{R}^{C \times (N_{\text{steps}} N_d)}$ sẽ phình to tỷ lệ thuận với số bước $N_{\text{steps}}$. Khi tăng $N_{\text{steps}}$ để học sâu hơn, nguy cơ overfitting ở tầng cuối tăng vọt!</li>
                    <li><strong>Nếu Dùng Phép Cộng (Summation):</strong> Vector $\mathbf{d}_{\text{out}}$ luôn cố định ở số chiều $N_d$ dù mô hình có $N_{\text{steps}} = 3, 5$ hay $10$ bước! Nhờ đó, lớp phân loại cuối cùng cực kỳ gọn nhẹ, đồng thời kế thừa hoàn hảo nguyên lý mô hình cộng (additive model) của Gradient Boosting: <em>"Mỗi cây/bước đóng góp một lượng gia tăng vào kết quả chung"</em>.</li>
                </ul>
            </div>

            <!-- Hand calculation Aggregation -->
            <h3 class="sub-heading" id="sec-agg-hand-calc">Ví Dụ Tính Tay Decision Aggregation Từ Đầu Đến Cuối</h3>
            <div style="background: var(--bg-card); border: 1px solid var(--border-card); border-radius: var(--radius-md); padding: 20px; margin: 16px 0;">
                <p>Giả sử mô hình TabNet có $N_{\text{steps}} = 3$ bước và số chiều quyết định $N_d = 2$. Các vector quyết định thô thu được là:</p>
                <div style="background: var(--bg-subtle); padding: 12px; border-radius: var(--radius-sm); font-family: var(--font-mono); margin: 10px 0;">
                    $$\mathbf{d}[1] = [2.0, \quad -1.0], \qquad \mathbf{d}[2] = [-0.5, \quad 3.0], \qquad \mathbf{d}[3] = [1.0, \quad 2.0]$$
                </div>

                <p><strong>Bước 1: Áp dụng ReLU lên từng vector:</strong></p>
                <ul>
                    <li>$\text{ReLU}(\mathbf{d}[1]) = [\max(0, 2.0), \quad \max(0, -1.0)] = [2.0, \quad 0.0]$</li>
                    <li>$\text{ReLU}(\mathbf{d}[2]) = [\max(0, -0.5), \quad \max(0, 3.0)] = [0.0, \quad 3.0]$</li>
                    <li>$\text{ReLU}(\mathbf{d}[3]) = [\max(0, 1.0), \quad \max(0, 2.0)] = [1.0, \quad 2.0]$</li>
                </ul>

                <p><strong>Bước 2: Cộng dồn các vector quyết định:</strong></p>
                $$\mathbf{d}_{\text{out}} = [2.0, \quad 0.0] + [0.0, \quad 3.0] + [1.0, \quad 2.0] = \mathbf{[3.0, \quad 5.0]}$$

                <p><strong>Bước 3: Chiếu qua ma trận phân loại $\mathbf{W}_{\text{final}}$ (bài toán 2 lớp):</strong></p>
                $$\mathbf{W}_{\text{final}} = \begin{bmatrix} 1.0 & -0.5 \\ -0.5 & 1.0 \end{bmatrix} \implies \text{Logits} = \begin{bmatrix} 1.0 \cdot 3.0 - 0.5 \cdot 5.0 \\ -0.5 \cdot 3.0 + 1.0 \cdot 5.0 \end{bmatrix} = \mathbf{\begin{bmatrix} 0.5 \\ 3.5 \end{bmatrix}}$$

                <p><strong>Bước 4: Tính xác suất Softmax:</strong></p>
                $$P(\text{Lớp 1}) = \frac{e^{0.5}}{e^{0.5} + e^{3.5}} = \frac{1.6487}{1.6487 + 33.115} \approx \mathbf{4.74\%}$$
                $$P(\text{Lớp 2}) = \frac{e^{3.5}}{e^{0.5} + e^{3.5}} = \frac{33.115}{1.6487 + 33.115} \approx \mathbf{95.26\%}$$
                <p style="margin-top: 8px; font-weight: 700; color: var(--data-4);">
                    👉 Kết luận: Mô hình dự đoán Lớp 2 với độ tin cậy áp đảo 95.26%!
                </p>
            </div>

            <!-- INTERACTIVE WIDGET 2: AGGREGATION SIMULATOR -->
            <div class="interactive-card" id="sec-agg-widget">
                <div class="card-header">
                    <div class="card-header-left">
                        <h3>Trình Mô Phỏng Tương Tác: Decision Step Aggregation & Softmax</h3>
                        <p class="card-desc">Bật hoặc tắt từng Decision Step dưới đây để quan sát cách vector tổng $\mathbf{d}_{\text{out}}$, logits và phân phối xác suất Softmax thay đổi theo thời gian thực.</p>
                    </div>
                    <span class="card-badge">Decision Simulator</span>
                </div>

                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 14px; margin-bottom: 22px;">
                    <!-- Step 1 Card -->
                    <div style="background: var(--bg-subtle); padding: 14px; border-radius: var(--radius-md); border: 1px solid var(--border-card);">
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                            <span style="font-weight: 700; color: var(--data-1);">Decision Step 1</span>
                            <input type="checkbox" id="agg-step1-chk" checked style="width: 18px; height: 18px; cursor: pointer;">
                        </div>
                        <div style="font-family: var(--font-mono); font-size: 0.85rem; color: var(--text-secondary);">
                            d[1] = [2.0, -1.0]<br>
                            <span style="color: var(--data-1); font-weight: 700;">ReLU = [2.0, 0.0]</span>
                        </div>
                    </div>

                    <!-- Step 2 Card -->
                    <div style="background: var(--bg-subtle); padding: 14px; border-radius: var(--radius-md); border: 1px solid var(--border-card);">
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                            <span style="font-weight: 700; color: var(--data-2);">Decision Step 2</span>
                            <input type="checkbox" id="agg-step2-chk" checked style="width: 18px; height: 18px; cursor: pointer;">
                        </div>
                        <div style="font-family: var(--font-mono); font-size: 0.85rem; color: var(--text-secondary);">
                            d[2] = [-0.5, 3.0]<br>
                            <span style="color: var(--data-2); font-weight: 700;">ReLU = [0.0, 3.0]</span>
                        </div>
                    </div>

                    <!-- Step 3 Card -->
                    <div style="background: var(--bg-subtle); padding: 14px; border-radius: var(--radius-md); border: 1px solid var(--border-card);">
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                            <span style="font-weight: 700; color: var(--data-3);">Decision Step 3</span>
                            <input type="checkbox" id="agg-step3-chk" checked style="width: 18px; height: 18px; cursor: pointer;">
                        </div>
                        <div style="font-family: var(--font-mono); font-size: 0.85rem; color: var(--text-secondary);">
                            d[3] = [1.0, 2.0]<br>
                            <span style="color: var(--data-3); font-weight: 700;">ReLU = [1.0, 2.0]</span>
                        </div>
                    </div>
                </div>

                <!-- Live Aggregation Display -->
                <div style="background: var(--bg-subtle); border: 1px solid var(--border-card); border-radius: var(--radius-md); padding: 18px;">
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 14px; margin-bottom: 16px;">
                        <div>
                            <div style="font-size: 0.78rem; color: var(--text-muted);">Vector Tổng $\mathbf{d}_{\text{out}}$</div>
                            <div id="agg-dout-val" style="font-family: var(--font-mono); font-size: 1.25rem; font-weight: 700; color: var(--data-1);">[3.00, 5.00]</div>
                        </div>
                        <div>
                            <div style="font-size: 0.78rem; color: var(--text-muted);">Logits ($\mathbf{W}_{\text{final}} \mathbf{d}_{\text{out}}$)</div>
                            <div id="agg-logits-val" style="font-family: var(--font-mono); font-size: 1.25rem; font-weight: 700; color: var(--text-primary);">[0.50, 3.50]</div>
                        </div>
                        <div>
                            <div style="font-size: 0.78rem; color: var(--text-muted);">Phán Quyết Mô Hình</div>
                            <div id="agg-verdict" style="font-size: 1.05rem; font-weight: 700; color: var(--data-4); margin-top: 2px;">Dự đoán Lớp 2 (95.26%)</div>
                        </div>
                    </div>

                    <!-- Softmax Probability Bars -->
                    <div style="margin-top: 10px;">
                        <div style="display: flex; justify-content: space-between; font-size: 0.85rem; font-weight: 600; margin-bottom: 4px;">
                            <span>Xác suất Lớp 1:</span>
                            <span id="agg-p1-val" style="color: var(--accent); font-family: var(--font-mono);">4.74%</span>
                        </div>
                        <div style="background: var(--bg-card); height: 10px; border-radius: 5px; overflow: hidden; margin-bottom: 12px;">
                            <div id="agg-bar1" style="height: 100%; width: 4.74%; background: var(--accent); transition: width 0.3s ease;"></div>
                        </div>

                        <div style="display: flex; justify-content: space-between; font-size: 0.85rem; font-weight: 600; margin-bottom: 4px;">
                            <span>Xác suất Lớp 2:</span>
                            <span id="agg-p2-val" style="color: var(--data-4); font-family: var(--font-mono);">95.26%</span>
                        </div>
                        <div style="background: var(--bg-card); height: 10px; border-radius: 5px; overflow: hidden;">
                            <div id="agg-bar2" style="height: 100%; width: 95.26%; background: var(--data-4); transition: width 0.3s ease;"></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- SECTION X: TRACE FORWARD PASS & PSEUDOCODE -->
        <section id="sec-forward-trace">
            <h2 class="section-heading">
                <span class="section-number">09</span>
                Trace Toàn Diện Một Vòng Lan Truyền Tiến (Forward Pass) & Pseudocode
            </h2>

            <p>
                Dưới đây là mã giả (pseudocode) chuẩn kỹ thuật phản ánh chính xác từng dòng tính toán của TabNet Encoder, tích hợp đầy đủ các nhánh Residual, GBN, Split và Decision Aggregation:
            </p>

            <div style="background: #0d1117; color: #c9d1d9; border-radius: var(--radius-lg); padding: 22px; font-family: var(--font-mono); font-size: 0.88rem; line-height: 1.7; overflow-x: auto; margin: 18px 0; border: 1px solid #30363d;">
                <span style="color: #8b949e;"># ========================================================</span><br>
                <span style="color: #8b949e;"># TABNET FORWARD PASS PSEUDOCODE (CS2229 SPECIFICATION)</span><br>
                <span style="color: #8b949e;"># ========================================================</span><br><br>
                <span style="color: #ff7b72;">def</span> <span style="color: #d2a8ff;">tabnet_forward_pass</span>(features_raw, n_steps, gamma):<br>
                &nbsp;&nbsp;&nbsp;&nbsp;<span style="color: #8b949e;"># 1. Chuẩn hóa đặc trưng đầu vào bằng Standard BatchNorm (low-variance)</span><br>
                &nbsp;&nbsp;&nbsp;&nbsp;f = input_batch_norm(features_raw)&nbsp;&nbsp;<span style="color: #8b949e;"># Shape: [B, D]</span><br>
                &nbsp;&nbsp;&nbsp;&nbsp;prior = torch.ones_like(f)&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span style="color: #8b949e;"># P[0] = 1, Shape: [B, D]</span><br>
                &nbsp;&nbsp;&nbsp;&nbsp;a_prev = initial_transform(f)&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span style="color: #8b949e;"># a[0], Shape: [B, N_a]</span><br><br>
                &nbsp;&nbsp;&nbsp;&nbsp;decision_outputs = []<br><br>
                &nbsp;&nbsp;&nbsp;&nbsp;<span style="color: #ff7b72;">for</span> i <span style="color: #ff7b72;">in</span> <span style="color: #79c0ff;">range</span>(n_steps):<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span style="color: #8b949e;"># ----------------------------------------------------</span><br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span style="color: #8b949e;"># BƯỚC A: ATTENTIVE TRANSFORMER & FEATURE SELECTION</span><br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span style="color: #8b949e;"># ----------------------------------------------------</span><br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;z = attentive_fc_gbn(a_prev)&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span style="color: #8b949e;"># Shape: [B, D]</span><br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;mask = sparsemax(prior * z)&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span style="color: #8b949e;"># M[i], Shape: [B, D]</span><br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;selected_features = mask * f&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span style="color: #8b949e;"># M[i] ⊙ f, Shape: [B, D]</span><br><br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span style="color: #8b949e;"># ----------------------------------------------------</span><br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span style="color: #8b949e;"># BƯỚC B: FEATURE TRANSFORMER (SHARED & INDEPENDENT)</span><br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span style="color: #8b949e;"># ----------------------------------------------------</span><br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span style="color: #8b949e;"># Shared Layer 1 (FC + GBN + GLU)</span><br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;h = glu(gbn(fc_shared_1(selected_features)))<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span style="color: #8b949e;"># Shared Layer 2 có kết nối tắt nhân căn 0.5</span><br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;h = math.sqrt(<span style="color: #79c0ff;">0.5</span>) * (h + glu(gbn(fc_shared_2(h))))<br><br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span style="color: #8b949e;"># Step-Dependent Layer 3</span><br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;h = math.sqrt(<span style="color: #79c0ff;">0.5</span>) * (h + glu(gbn(fc_indep_3[i](h))))<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span style="color: #8b949e;"># Step-Dependent Layer 4</span><br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;h = math.sqrt(<span style="color: #79c0ff;">0.5</span>) * (h + glu(gbn(fc_indep_4[i](h))))<br><br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span style="color: #8b949e;"># ----------------------------------------------------</span><br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span style="color: #8b949e;"># BƯỚC C: SPLIT BLOCK & DECISION RECORDING</span><br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span style="color: #8b949e;"># ----------------------------------------------------</span><br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;d_step, a_prev = torch.split(h, [n_d, n_a], dim=-<span style="color: #79c0ff;">1</span>)<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;decision_outputs.append(torch.relu(d_step))<br><br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span style="color: #8b949e;"># ----------------------------------------------------</span><br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span style="color: #8b949e;"># BƯỚC D: PRIOR SCALE UPDATE (HỆ SỐ NỚI LỎNG GAMMA)</span><br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span style="color: #8b949e;"># ----------------------------------------------------</span><br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;prior = prior * (gamma - mask)<br><br>
                &nbsp;&nbsp;&nbsp;&nbsp;<span style="color: #8b949e;"># ----------------------------------------------------</span><br>
                &nbsp;&nbsp;&nbsp;&nbsp;<span style="color: #8b949e;"># BƯỚC E: DECISION AGGREGATION & FINAL MAPPING</span><br>
                &nbsp;&nbsp;&nbsp;&nbsp;<span style="color: #8b949e;"># ----------------------------------------------------</span><br>
                &nbsp;&nbsp;&nbsp;&nbsp;d_out = torch.sum(torch.stack(decision_outputs), dim=<span style="color: #79c0ff;">0</span>)&nbsp;&nbsp;<span style="color: #8b949e;"># [B, N_d]</span><br>
                &nbsp;&nbsp;&nbsp;&nbsp;logits = final_linear(d_out)&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span style="color: #8b949e;"># [B, NumClasses]</span><br>
                &nbsp;&nbsp;&nbsp;&nbsp;<span style="color: #ff7b72;">return</span> logits<br>
            </div>
        </section>

        <!-- SECTION XI: BỘ 7 CÂU HỎI PHẢN BIỆN HỌC THUẬT -->
        <section id="sec-defense-qa">
            <h2 class="section-heading">
                <span class="section-number">10</span>
                Bộ 7 Câu Hỏi Phản Biện Học Thuật & Lời Giải Chuyên Sâu (FAQ)
            </h2>

            <p>
                Dưới đây là 7 câu hỏi phản biện sắc bén nhất từ tài liệu chuyên sâu của nhóm. Mỗi câu hỏi đã được biên soạn theo tiêu chuẩn bảo vệ luận văn Cao học UIT với cấu trúc 3 phần: <strong>Bản chất cốt lõi</strong>, <strong>Lý giải toán học & cơ chế</strong>, và <strong>Lời khuyên khi thuyết trình miệng</strong>.
            </p>

            <div style="display: flex; gap: 10px; margin-bottom: 18px;">
                <button class="interactive-btn" id="btn-qa-expand-all">Mở Tất Cả Câu Trả Lời</button>
                <button class="interactive-btn" id="btn-qa-collapse-all" style="background: var(--bg-subtle); color: var(--text-primary); border-color: var(--border-card);">Thu Gọn</button>
            </div>

            <div class="qa-grid">
                <!-- QA 1 -->
                <div class="qa-card open">
                    <div class="qa-question">
                        <div style="display: flex; align-items: center;">
                            <span class="qa-badge">Câu 01</span>
                            <span>Nếu Feature Transformer đã có GLU gating, tại sao TabNet vẫn cần Attentive Transformer?</span>
                        </div>
                        <span class="qa-chevron">▼</span>
                    </div>
                    <div class="qa-answer">
                        <p><strong>1. Bản chất cốt lõi:</strong> Hai cơ chế gating này hoạt động ở <em>hai cấp độ trừu tượng hoàn toàn khác nhau</em> trong kiến trúc.</p>
                        <p><strong>2. Lý giải chi tiết:</strong></p>
                        <ul>
                            <li><strong>Attentive Transformer (Cấp độ Đặc Trưng Đầu Vào $D$ chiều):</strong> Sử dụng Sparsemax để tạo mặt nạ $\mathbf{M}[i]$ trên không gian đặc trưng thô. Mục tiêu là <em>Feature Selection</em> — loại bỏ các cột dữ liệu không liên quan, tạo tính giải thích được (interpretability) để biết mô hình đang nhìn vào cột nào.</li>
                            <li><strong>GLU trong Feature Transformer (Cấp độ Biểu Diễn Ẩn $H$ chiều):</strong> Hoạt động bên trong mạng nơ-ron sâu sau khi các đặc trưng đã được chọn. Mục tiêu là <em>Non-linear Feature Processing</em> — tạo van điều áp để kiểm soát tương tác phi tuyến và giữ gradient ổn định.</li>
                        </ul>
                        <p><strong>3. Lời khuyên trước Giảng viên:</strong> Trả lời ngắn gọn: <em>"Attentive Transformer quyết định NÊN XEM ĐẶC TRƯNG NÀO ở bên ngoài, còn GLU quyết định NÊN XỬ LÝ NỘI DUNG ĐÓ NHƯ THẾ NÀO ở bên trong."</em></p>
                    </div>
                </div>

                <!-- QA 2 -->
                <div class="qa-card">
                    <div class="qa-question">
                        <div style="display: flex; align-items: center;">
                            <span class="qa-badge">Câu 02</span>
                            <span>Tại sao không chia sẻ toàn bộ các lớp (100% Shared Layers) để tối đa hóa việc tiết kiệm tham số?</span>
                        </div>
                        <span class="qa-chevron">▼</span>
                    </div>
                    <div class="qa-answer">
                        <p><strong>1. Bản chất cốt lõi:</strong> Đánh đổi giữa <em>tính tổng quát hóa (Generalization)</em> và <em>dung lượng biểu diễn chuyên biệt (Capacity)</em>.</p>
                        <p><strong>2. Lý giải chi tiết:</strong> Nếu 100% các lớp đều shared, hàm biến đổi $f_i$ tại mọi step đều có cùng trọng số $W$. Mặc dù đầu vào khác nhau do $M[i]$, nhưng mạng bị bó hẹp trong cùng một phép biến đổi tĩnh, không thể học được các quy luật cục bộ khác nhau (ví dụ: Step 1 phân loại quy tắc thô, Step 3 xử lý các trường hợp ngoại lệ tinh tế). Sự kết hợp 2 Shared + 2 Step-Dependent mang lại điểm cân bằng hoàn hảo giữa tiết kiệm tham số và khả năng học sâu.</p>
                    </div>
                </div>

                <!-- QA 3 -->
                <div class="qa-card">
                    <div class="qa-question">
                        <div style="display: flex; align-items: center;">
                            <span class="qa-badge">Câu 03</span>
                            <span>Nếu hai steps cùng dùng chung Shared Layers, có phải chúng sẽ sinh ra cùng một đầu ra không?</span>
                        </div>
                        <span class="qa-chevron">▼</span>
                    </div>
                    <div class="qa-answer">
                        <p><strong>1. Bản chất cốt lõi:</strong> <strong style="color: var(--accent);">HOÀN TOÀN KHÔNG!</strong> Đầu ra chắc chắn khác nhau.</p>
                        <p><strong>2. Lý giải toán học:</strong> Đầu ra của một hàm nơ-ron $y = f(W, x)$ phụ thuộc vào cả trọng số $W$ và vector đầu vào $x$. Dù trọng số $W_{\text{shared}}$ là giống nhau, nhưng đầu vào tại hai step $i$ và $j$ là:
                        $$x[i] = M[i] \odot f \quad \neq \quad x[j] = M[j] \odot f$$
                        Do mặt nạ $M[i]$ và $M[j]$ được điều khiển bởi cơ chế chú ý khác nhau, nên tín hiệu đi vào tầng Shared hoàn toàn khác nhau, sinh ra các activations độc lập.</p>
                    </div>
                </div>

                <!-- QA 4 -->
                <div class="qa-card">
                    <div class="qa-question">
                        <div style="display: flex; align-items: center;">
                            <span class="qa-badge">Câu 04</span>
                            <span>Tại sao Feature Transformer lại tách đầu ra thành hai phần $\mathbf{d}[i]$ và $\mathbf{a}[i]$ mà không dùng chung một vector?</span>
                        </div>
                        <span class="qa-chevron">▼</span>
                    </div>
                    <div class="qa-answer">
                        <p><strong>1. Bản chất cốt lõi:</strong> Tách biệt hai mục tiêu tối ưu (Decoupled Representation Learning) để triệt tiêu xung đột gradient.</p>
                        <p><strong>2. Lý giải chi tiết:</strong></p>
                        <ul>
                            <li>$\mathbf{d}[i]$ tối ưu cho hàm mất mát dự đoán (Loss Classification / Regression).</li>
                            <li>$\mathbf{a}[i]$ tối ưu cho việc điều khiển hướng chú ý của step kế tiếp thông qua Prior Scale và Sparsemax.</li>
                        </ul>
                        <p>Nếu ép buộc dùng chung 1 vector, mạng sẽ rơi vào thế giằng co đa nhiệm, gradient từ hàm phân loại sẽ phá vỡ không gian vector dùng để chọn lọc đặc trưng bước sau.</p>
                    </div>
                </div>

                <!-- QA 5 -->
                <div class="qa-card">
                    <div class="qa-question">
                        <div style="display: flex; align-items: center;">
                            <span class="qa-badge">Câu 05</span>
                            <span>Tại sao lại áp dụng hàm kích hoạt ReLU lên $\mathbf{d}[i]$ trước khi cộng dồn vào $\mathbf{d}_{\text{out}}$?</span>
                        </div>
                        <span class="qa-chevron">▼</span>
                    </div>
                    <div class="qa-answer">
                        <p><strong>1. Bản chất cốt lõi:</strong> ReLU đóng vai trò là <em>ngưỡng kích hoạt quy tắc lá cây (Rule Activation Threshold)</em> và lọc bằng chứng tích cực.</p>
                        <p><strong>2. Lý giải chi tiết:</strong> Trong cây quyết định, một mẫu dữ liệu rơi vào một lá cụ thể sẽ kích hoạt đóng góp của lá đó. Trong TabNet, nếu một đặc trưng không được chọn hoặc không mang thông tin phân loại, giá trị chiều tương ứng trong $\mathbf{d}[i]$ sẽ $\le 0$. Việc áp dụng $\text{ReLU}(\mathbf{d}[i])$ đưa các giá trị âm về 0 tuyệt đối, đảm bảo rằng <em>chỉ có các bằng chứng phân loại tích cực mới được đóng góp tiếng nói vào vector tổng $\mathbf{d}_{\text{out}}$</em>, không làm suy giảm tín hiệu của các step khác.</p>
                    </div>
                </div>

                <!-- QA 6 -->
                <div class="qa-card">
                    <div class="qa-question">
                        <div style="display: flex; align-items: center;">
                            <span class="qa-badge">Câu 06</span>
                            <span>Shared Layers có làm thời gian huấn luyện (FLOPs) giảm theo đúng tỷ lệ giảm tham số không?</span>
                        </div>
                        <span class="qa-chevron">▼</span>
                    </div>
                    <div class="qa-answer">
                        <p><strong>1. Bản chất cốt lõi:</strong> Không! Thời gian tính toán (FLOPs) không giảm theo tỷ lệ tham số.</p>
                        <p><strong>2. Lý giải chi tiết:</strong> Chia sẻ tham số giúp tiết kiệm bộ nhớ RAM/VRAM để lưu trữ weights, giảm nguy cơ quá khớp. Nhưng vì mỗi decision step xử lý tuần tự một vector dữ liệu $M[i] \odot f$ khác nhau, GPU vẫn phải thực hiện đầy đủ $N_{\text{steps}}$ phép nhân ma trận trên tầng shared đó. Do đó, số phép tính dấu phẩy động (FLOPs) không hề giảm bớt.</p>
                    </div>
                </div>

                <!-- QA 7 -->
                <div class="qa-card">
                    <div class="qa-question">
                        <div style="display: flex; align-items: center;">
                            <span class="qa-badge">Câu 07</span>
                            <span>Có phải TabNet gồm nhiều bộ phân loại nhỏ (Weak Classifiers) được ensemble lại như Random Forest?</span>
                        </div>
                        <span class="qa-chevron">▼</span>
                    </div>
                    <div class="qa-answer">
                        <p><strong>1. Bản chất cốt lõi:</strong> Đây là điểm rất dễ ngộ nhận! TabNet <strong>KHÔNG PHẢI</strong> là tập hợp các classifier độc lập được ensemble.</p>
                        <p><strong>2. Lý giải chi tiết:</strong></p>
                        <ul>
                            <li>Trong Random Forest hoặc Boosting: Mỗi cây là một classifier độc lập, có hàm dự đoán riêng và được huấn luyện tuần tự/song song.</li>
                            <li>Trong TabNet: Các decision steps không tạo ra dự đoán độc lập. Từng step $i$ chỉ sản sinh ra một <em>vector nhúng biểu diễn cục bộ $\mathbf{d}[i]$</em>. Chỉ có <strong>MỘT ma trận phân loại duy nhất $\mathbf{W}_{\text{final}}$</strong> ở cuối cùng sau khi đã cộng dồn $\mathbf{d}_{\text{out}} = \sum \text{ReLU}(\mathbf{d}[i])$. Toàn bộ mạng được huấn luyện end-to-end đồng thời bằng lan truyền ngược (backpropagation).</li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>

        <!-- SECTION XII: BẢNG KIỂM CHỨNG LUẬN ĐIỂM -->
        <section id="sec-claims-verify">
            <h2 class="section-heading">
                <span class="section-number">11</span>
                Bảng Kiểm Chứng Luận Điểm Khoa Học: Paper Khẳng Định vs Câu Hỏi Mở
            </h2>

            <p>
                Để đảm bảo tính trung thực học thuật và chuẩn mực nghiên cứu cao học, bảng dưới đây phân định rạch ròi giữa những luận điểm được bài báo chứng minh trực tiếp và những nhận định mở cần thêm thực nghiệm kiểm chứng:
            </p>

            <div class="table-container">
                <table style="width: 100%; border-collapse: collapse; font-size: 0.92rem;">
                    <thead>
                        <tr style="background: var(--bg-subtle); border-bottom: 2px solid var(--border-card); text-align: left;">
                            <th style="padding: 12px 14px;">Luận Điểm Kỹ Thuật</th>
                            <th style="padding: 12px 14px;">Tình Trạng Xác Minh</th>
                            <th style="padding: 12px 14px;">Căn Cứ Khoa Học & Phân Tích</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr style="border-bottom: 1px solid var(--border-hairline);">
                            <td style="padding: 12px 14px; font-weight: 700;">Feature Transformer xử lý phi tuyến dữ liệu đã chọn</td>
                            <td style="padding: 12px 14px;"><span style="color: var(--data-4); font-weight: 700;">✅ Paper Nêu Trực Tiếp</span></td>
                            <td style="padding: 12px 14px;">Mục 3, Trang 3–4: Nêu rõ việc dùng FC + GLU phi tuyến để nâng cao dung lượng học.</td>
                        </tr>
                        <tr style="border-bottom: 1px solid var(--border-hairline);">
                            <td style="padding: 12px 14px; font-weight: 700;">Cấu trúc kết hợp Shared Layers và Independent Layers</td>
                            <td style="padding: 12px 14px;"><span style="color: var(--data-4); font-weight: 700;">✅ Paper Nêu Trực Tiếp</span></td>
                            <td style="padding: 12px 14px;">Mục 3, Hình 4(c): 2 lớp dùng chung + 2 lớp riêng từng bước nhằm cân bằng tham số và biểu diễn.</td>
                        </tr>
                        <tr style="border-bottom: 1px solid var(--border-hairline);">
                            <td style="padding: 12px 14px; font-weight: 700;">Residual Connection với hệ số $\sqrt{0.5}$ bảo toàn phương sai</td>
                            <td style="padding: 12px 14px;"><span style="color: var(--data-4); font-weight: 700;">✅ Paper Khẳng Định</span></td>
                            <td style="padding: 12px 14px;">Trích dẫn công trình Gehring et al. 2017 nhằm ổn định quá trình học trong toàn mạng.</td>
                        </tr>
                        <tr style="border-bottom: 1px solid var(--border-hairline);">
                            <td style="padding: 12px 14px; font-weight: 700;">Càng nhiều Shared Layers thì Accuracy luôn luôn cao hơn</td>
                            <td style="padding: 12px 14px;"><span style="color: var(--data-3); font-weight: 700;">⚠️ Chưa Thể Kết Luận</span></td>
                            <td style="padding: 12px 14px;">Tùy thuộc vào độ phức tạp của dataset. Quá nhiều shared layers có thể làm giảm khả năng phân nhánh chuyên biệt của từng step.</td>
                        </tr>
                        <tr style="border-bottom: 1px solid var(--border-hairline);">
                            <td style="padding: 12px 14px; font-weight: 700;">GLU luôn luôn tốt hơn ReLU trên mọi bài toán dữ liệu bảng</td>
                            <td style="padding: 12px 14px;"><span style="color: var(--data-3); font-weight: 700;">⚠️ Chưa Thể Kết Luận</span></td>
                            <td style="padding: 12px 14px;">Paper chọn GLU vì cơ chế cổng van điều áp mềm, nhưng chưa có một bảng ablation study độc lập cô lập riêng GLU vs ReLU trên toàn bộ benchmark.</td>
                        </tr>
                        <tr>
                            <td style="padding: 12px 14px; font-weight: 700;">Phép cộng dồn $\sum \text{ReLU}$ luôn tốt hơn Concatenation</td>
                            <td style="padding: 12px 14px;"><span style="color: var(--data-3); font-weight: 700;">⚠️ Giả Thiết Thiết Kế</span></td>
                            <td style="padding: 12px 14px;">Lấy cảm hứng từ mô hình Cây Quyết Định và giúp cố định số chiều đầu ra. Paper không cung cấp so sánh đối đầu trực tiếp giữa Sum vs Concat.</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </section>

        <!-- SECTION XIII: TỔNG KẾT & KỊCH BẢN THUYẾT TRÌNH 5 PHÚT -->
        <section id="sec-presentation-script">
            <h2 class="section-heading">
                <span class="section-number">12</span>
                Tổng Kết & Kịch Bản Thuyết Trình 5 Phút Trước Hội Đồng UIT
            </h2>

            <div class="callout intuition">
                <div class="callout-title">🎯 5 Điều Cốt Tử Phải Nhớ Nằm Lòng Khi Lên Bục Báo Cáo</div>
                <ol style="margin-left: 20px; line-height: 1.85;">
                    <li><strong>Feature Transformer không chọn feature:</strong> Attentive Transformer mới là bộ phận chọn feature. Feature Transformer đảm nhận việc trích xuất các mối quan hệ phi tuyến bậc cao từ những feature đã được chọn.</li>
                    <li><strong>GLU là van điều áp mềm:</strong> Dùng cơ chế Sigmoid $z_A \odot \sigma(z_B)$, duy trì gradient tuyến tính không bị suy hao theo nhánh $z_A$, khắc phục dứt điểm Dying ReLU.</li>
                    <li><strong>Hệ số $\sqrt{0.5}$ bảo toàn phương sai bằng 1.0:</strong> Được chứng minh chặt chẽ từ công thức $\text{Var}(c(x + F(x))) = 2c^2 = 1 \implies c = \sqrt{0.5}$, ngăn chặn bùng nổ tín hiệu qua nhiều tầng sâu.</li>
                    <li><strong>Shared layers giảm dung lượng bộ nhớ nhưng không giảm FLOPs:</strong> Vì input ở mỗi step khác nhau, GPU vẫn phải thực hiện phép nhân ma trận độc lập.</li>
                    <li><strong>Decision Aggregation là mô hình cộng:</strong> Cộng dồn các vector sau ReLU $d_{\text{out}} = \sum \text{ReLU}(d[i])$, giữ số chiều cố định ở $N_d$ và ánh xạ qua $W_{\text{final}}$ duy nhất.</li>
                </ol>
            </div>

            <!-- 5-minute Speech Script -->
            <div style="background: var(--bg-card); border: 2px solid var(--data-4); border-radius: var(--radius-lg); padding: 24px; margin: 20px 0;">
                <div style="font-size: 0.85rem; font-weight: 700; color: var(--data-4); text-transform: uppercase; margin-bottom: 10px;">
                    🗣️ KỊCH BẢN NÓI MẪU 5 PHÚT (BẢO VỆ CHUYÊN ĐỀ CAO HỌC CS2229)
                </div>
                <div style="font-size: 0.94rem; line-height: 1.85; color: var(--text-primary);">
                    <p>
                        <em>"Kính thưa Thầy và các bạn học viên, sau khi nhóm đã trình bày về cơ chế lựa chọn đặc trưng thưa thớt bằng Sparsemax tại Attentive Transformer, em xin phép đại diện nhóm đi sâu vào trái tim xử lý phi tuyến của TabNet: <strong>Feature Transformer và Decision Aggregation</strong>.</em>
                    </p>
                    <p>
                        <em>Câu hỏi cốt lõi đặt ra là: Sau khi đã che đi các thuộc tính thừa, làm thế nào để mạng học được những tương tác phức tạp giữa các thuộc tính còn lại?</em>
                    </p>
                    <p>
                        <em>Như trong Hình 4(c) của bài báo, các tác giả đề xuất một khối 4 tầng nơ-ron kết hợp giữa Fully Connected, Ghost Batch Normalization và Gated Linear Unit (GLU). Điểm đặc biệt của GLU theo Dauphin 2016 là nó chẻ đôi vector tiềm ẩn: một nhánh mang dữ liệu $z_A$ và một nhánh điều khiển van mở qua hàm Sigmoid $\sigma(z_B)$. Khi lấy đạo hàm theo $z_A$, ta thu được chính $\sigma(z_B)$, nghĩa là con đường gradient tuyến tính luôn được mở, giúp mạng sâu không bao giờ bị hiện tượng chết nơ-ron như ReLU thông thường.</em>
                    </p>
                    <p>
                        <em>Điểm sáng tạo thứ hai trong kiến trúc là sự kết hợp giữa <strong>2 lớp dùng chung (Shared) và 2 lớp riêng (Step-dependent)</strong>. Vì tất cả các bước đều xử lý dữ liệu từ cùng một bảng, 2 tầng Shared sẽ mã hóa cấu trúc hình học tổng quát, giúp tiết kiệm tới 40% số lượng tham số bộ nhớ. Trong khi đó, 2 tầng Step-dependent cho phép từng bước chuyên biệt hóa quy tắc của mình.</em>
                    </p>
                    <p>
                        <em>Tại mỗi tầng, các kết nối tắt residual được nhân với hệ số chính xác là <strong>căn bậc hai của 0.5</strong> ($\approx 0.7071$). Dựa trên định lý bảo toàn phương sai của Gehring et al. 2017, khi hai tín hiệu chuẩn hóa có phương sai bằng 1 cộng lại với nhau, phương sai sẽ tăng gấp đôi thành 2. Việc nhân với $\sqrt{0.5}$ sẽ đưa phương sai trở về đúng 1.0, đảm bảo năng lượng tín hiệu trong toàn mạng luôn ở trạng thái cân bằng hoàn hảo, không bùng nổ cũng không suy hao qua các bước.</em>
                    </p>
                    <p>
                        <em>Cuối cùng, sau khi khối Split chẻ đôi vector thành $a[i]$ (dẫn đường cho bước sau) và $d[i]$ (phục vụ quyết định), TabNet thực hiện <strong>Decision Aggregation</strong>: lấy tổng các vector qua hàm ReLU: $d_{\text{out}} = \sum \text{ReLU}(d[i])$. Phép cộng này lấy cảm hứng trực tiếp từ mô hình Cây Quyết Định: mỗi bước đóng góp một phần bằng chứng tích cực vào kết quả chung. Việc dùng phép cộng thay vì nối chuỗi giúp số chiều đầu ra luôn cố định ở $N_d$, giúp tầng phân loại cuối cùng $W_{\text{final}}$ cực kỳ gọn nhẹ và tránh overfitting.</em>
                    </p>
                    <p>
                        <em>Đó là toàn bộ cơ chế vận hành nhịp nhàng của Feature Transformer và Decision Aggregation. Em xin cảm ơn Thầy và các bạn đã lắng nghe, và em rất sẵn sàng giải đáp các câu hỏi phản biện!"</em>
                    </p>
                </div>
            </div>
        </section>

    </main>

    <!-- SCRIPTS -->
    <script src="js/scrollspy.js"></script>
    <script src="js/feature-transformer.js"></script>
</body>
</html>
"""

target_path = os.path.join('presentation', 'view', 'deep-dive-feature-transformer.html')
with open(target_path, 'w', encoding='utf-8') as f:
    f.write(html_content)

print(f"Successfully generated {target_path} (length: {len(html_content)} chars)")
