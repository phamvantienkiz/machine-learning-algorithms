# Báo Cáo Tổng Hợp Session Ngày 25/10/2026

## 1. Thông Tin Tổng Quan
- **Ngày thực hiện:** 25/10/2026
- **Môn học:** CS2229 - Algorithms and machine learning theory (Cao học Computer Science - UIT VNUHCM)
- **Đề tài:** Báo cáo khoa học & Trực quan hóa kiến trúc *TabNet: Attentive Interpretable Tabular Learning* (Google Cloud AI, AAAI 2021)
- **Mục đích Session:** 
  1. Xây dựng và hoàn thiện hệ thống bài giảng trực quan hóa tương tác (Single-Page & Modular Web) cho toàn bộ paper TabNet.
  2. Sửa toàn diện các lỗi hiển thị (Dark/Light mode glitch, responsive header màn hình 15.6 inch, lỗi 3D WebGL Three.js, hiển thị công thức LaTeX KaTeX).
  3. Triển khai Chế độ Đọc Kép (Dual-Reading System): Tích hợp trực tiếp nguyên văn bản dịch tiếng Việt của paper song song với các module giải thích sư phạm.
  4. Đóng gói quy trình Đọc Kép vào kỹ năng `lecture-visualizer` với Cổng Kiểm Tra Tài Nguyên Bắt Buộc (Mandatory Resource Gate).
  5. Xây dựng trang chuyên đề phân tích chuyên sâu độc lập phục vụ thuyết trình nhóm về: **"Feature Transformer, GLU và Decision Aggregation"**.

---

## 2. Các Công Việc Đã Thực Hiện & Output Đạt Được

### A. Sửa Lỗi Giao Diện & Tối Ưu Hệ Thống (`presentation/view/`)
- **Khắc phục lỗi Dark/Light mode:** Chuyển `theme.js` lên `<head>` chống FOUC, đồng bộ CSS specificity và chuẩn hóa màu tương phản WCAG AAA.
- **Sửa lỗi co giãn thanh Topbar:** Tích hợp `clamp()` và ẩn/hiện văn bản nút với `.nav-btn-text-long` (màn hình lớn) và `.nav-btn-text-short` (màn hình laptop 15.6").
- **Sửa lỗi 3D Canvas bị đen:** Chuyển CDN Three.js sang bản ổn định r128, bổ sung cơ chế xoay chuột thủ công dự phòng khi OrbitControls lỗi CDN, đồng bộ màu nền 3D theo theme.
- **Sửa lỗi công thức KaTeX:** Cấu hình hàm `renderAllMath` quét toàn bộ DOM với delimiters `$$`, `$`, `\[`, `\(`, tự động gọi lại sau khi tương tác widget.

### B. Nâng Cấp 4 Module Nền Tảng Cho Người Mới Bắt Đầu
- [`foundations-tree-vs-nn.html`](file:///E:/UIT/Courses/CSS229%20-%20Machine%20Learnig_Theory%20and%20Algorithms/presentation/view/foundations-tree-vs-nn.html): So sánh Cây quyết định (GBDT/XGBoost) vs Neural Network, hình học lát cắt bậc thang vs siêu phẳng xiên, kèm widget 2D Canvas.
- [`foundations-attention-transformers.html`](file:///E:/UIT/Courses/CSS229%20-%20Machine%20Learnig_Theory%20and%20Algorithms/presentation/view/foundations-attention-transformers.html): Bản chất Attention từ RNN, $Q,K,V$, toán học phép chiếu Simplex của Sparsemax (Martins & Astudillo 2016), kèm widget so sánh 5 logits động.
- [`foundations-deep-blocks.html`](file:///E:/UIT/Courses/CSS229%20-%20Machine%20Learnig_Theory%20and%20Algorithms/presentation/view/foundations-deep-blocks.html): Triệt tiêu gradient, van điều áp GLU, Ghost Batch Normalization, chứng minh toán học hệ số $\sqrt{0.5}$.
- [`foundations-self-supervised.html`](file:///E:/UIT/Courses/CSS229%20-%20Machine%20Learnig_Theory%20and%20Algorithms/presentation/view/foundations-self-supervised.html): Phân loại SSL (Ericsson 2022), Masked Feature Prediction, chuẩn hóa phương sai $\sigma_j^2$, kèm widget che ô dữ liệu.

### C. Triển Khai Hệ Thống Đọc Kép (Dual-Reading System) Trong `index.html`
- **Output:** [`index.html`](file:///E:/UIT/Courses/CSS229%20-%20Machine%20Learnig_Theory%20and%20Algorithms/presentation/view/index.html)
- Tích hợp trọn vẹn 8 phân đoạn bản dịch tiếng Việt từ `presentation/another-resources/` vào các thẻ `.paper-passage-card`.
- Ghép nối song hành: Đoạn paper gốc $\leftrightarrow$ Diễn giải sư phạm bằng ngôn ngữ tự nhiên $\leftrightarrow$ Widget tương tác & trace số học.
- Nhúng đầy đủ 8 hình ảnh (`assets/figures/figure_01.png` đến `figure_07.png`) và các bảng benchmark.
- Nâng cấp Sidebar navigation thành hệ thống 2 tầng (dual-tier) có nhãn `📄` dẫn thẳng tới từng đoạn paper.

### D. Đóng Gói Ngược Vào Kỹ Năng `lecture-visualizer`
- **Output:**
  - [`.agents/skills/lecture-visualizer/SKILL.md`](file:///E:/UIT/Courses/CSS229%20-%20Machine%20Learnig_Theory%20and%20Algorithms/.agents/skills/lecture-visualizer/SKILL.md)
  - [`.agents/skills/lecture-visualizer/references/paper-understanding-mode.md`](file:///E:/UIT/Courses/CSS229%20-%20Machine%20Learnig_Theory%20and%20Algorithms/.agents/skills/lecture-visualizer/references/paper-understanding-mode.md)
- Bổ sung quy định **Cổng Kiểm Tra Tài Nguyên Bắt Buộc (Mandatory Resource Gate)**: Dừng ngay lập tức (HALT) nếu thiếu bản dịch tiếng Việt hoặc tài nguyên bóc tách của bài báo.
- Chuẩn hóa quy trình tạo thẻ `.paper-passage-card` và danh mục kiểm tra Staff Engineer Checklist.

### E. Xây Dựng Trang Chuyên Đề Sâu Phục Vụ Thuyết Trình Nhóm
- **Chủ đề phụ trách:** *"Feature Transformer, GLU và Decision Aggregation"*
- **Output chính:**
  - Trang web chuyên đề: [`deep-dive-feature-transformer.html`](file:///E:/UIT/Courses/CSS229%20-%20Machine%20Learnig_Theory%20and%20Algorithms/presentation/view/deep-dive-feature-transformer.html)
  - JavaScript mô phỏng & tương tác: [`js/feature-transformer.js`](file:///E:/UIT/Courses/CSS229%20-%20Machine%20Learnig_Theory%20and%20Algorithms/presentation/view/js/feature-transformer.js)
- **Nội dung chuyên sâu bao gồm:**
  1. Trích đoạn Mục 3 & Hình 4(a), (c) của paper theo chuẩn Dual-Reading.
  2. Bức tranh tổng thể, 3 câu hỏi chiến lược, từ điển ký hiệu toán 4 cột, sơ đồ luồng hệ thống.
  3. Động lực kỹ thuật: Giới hạn của phép nhân ma trận tuyến tính đối với tương tác đặc trưng chéo.
  4. Giải phẫu toán học FC, BN và Ghost Batch Normalization (lô ảo $B_V$, momentum $m_B$).
  5. GLU (Dauphin 2016): Công thức, chứng minh đạo hàm không suy hao khắc phục Dying ReLU, ví dụ tính tay, và **Widget tương tác đồ thị Sigmoid động**.
  6. Kết nối tắt Residual & chứng minh toán học bảo toàn phương sai bằng $1.0$ của hệ số $\sqrt{0.5}$ (Gehring 2017), so sánh 3 kịch bản ($1.0$, $0.5$, $\sqrt{0.5}$).
  7. Cơ chế 2 Shared + 2 Step-Dependent: Tiết kiệm $40\%$ tham số, phân tích nghịch lý Model Size vs FLOPs, kèm **Máy tính co giãn tham số kiến trúc**.
  8. Khối Split: Tách đôi $d[i]$ (dự đoán) và $a[i]$ (định hướng chú ý) để triệt tiêu xung đột gradient.
  9. Decision Aggregation: $\sum \text{ReLU}(d[i])$, lọc bằng chứng tích cực, so sánh Sum vs Concat, ví dụ tính tay Softmax ($4.74\%$ vs $95.26\%$), kèm **Widget tương tác bật/tắt Decision Steps**.
  10. Trace forward pass và Pseudocode chi tiết.
  11. Bộ 7 câu hỏi phản biện sâu của giảng viên dạng Accordion mở rộng (Bản chất, Toán học, Lời khuyên).
  12. Bảng kiểm chứng luận điểm khoa học (Paper khẳng định vs Nhận định mở).
  13. Kịch bản thuyết trình mẫu 5 phút trôi chảy trước Hội đồng UIT.

---

## 3. Các Thư Mục & Tệp Tin Làm Việc (Locations)

| Thư mục / Tệp tin | Vai trò & Mục đích |
| :--- | :--- |
| `presentation/view/` | Thư mục chứa giao diện web trực quan hóa chính (HTML, CSS, JS, assets) |
| `presentation/view/deep-dive-feature-transformer.html` | Trang chuyên đề sâu về Feature Transformer, GLU và Decision Aggregation |
| `presentation/view/index.html` | Landing page chính chứa bài giảng toàn diện bài báo TabNet theo chế độ Đọc Kép |
| `presentation/view/foundations-*.html` | 4 trang bài giảng nền tảng bổ trợ kiến thức cho người học chậm |
| `presentation/view/js/` | Thư mục JavaScript tách biệt (`theme.js`, `scrollspy.js`, `feature-transformer.js`, `diagrams.js`, `simulators.js`, `three-viz.js`, `qa-accordion.js`) |
| `presentation/view/css/` | Thư mục định kiểu CSS Design System (`design-system.css`, `layout.css`, `components.css`) |
| `presentation/session/` | Thư mục lưu trữ nhật ký phiên làm việc theo ngày |
| `.agents/skills/lecture-visualizer/` | Thư mục skill được cập nhật chế độ Đọc Kép và Cổng kiểm tra tài nguyên |
| `docs/ai/` | Thư mục chứa toàn bộ script kiểm tra, phân tích, task tracking (`tasks.md`, `walkthrough.md`, `verify_html.py`) theo quy định của `AGENTS.md` |

---

## 4. Các Quyết Định Kỹ Thuật Đã Đưa Ra Trong Session

1. **Kiến trúc Modular & Tách Biệt Ngôn Ngữ:** Tuyệt đối không dồn toàn bộ code vào một file HTML; tách bạch HTML5, CSS Variables, và Vanilla JS để đảm bảo độ tin cậy và dễ bảo trì.
2. **Nguyên Tắc Đọc Kép (Dual-Reading System):** Đặt trích đoạn bài báo dịch tiếng Việt ở đầu mỗi phần trước khi giải thích sư phạm, giúp người học vừa bám sát cấu trúc bài báo khoa học, vừa hiểu sâu bản chất toán học.
3. **Cổng Tài Nguyên Bắt Buộc Trong Skill:** Đối với các bài toán yêu cầu hiểu paper, nếu thiếu tài nguyên dịch hoặc bóc tách, agent bắt buộc phải dừng và yêu cầu cung cấp thay vì tự suy diễn nội dung văn bản gốc.
4. **Chuẩn Hóa Đạo Hàm & Chứng Minh Toán Học:** Không chỉ đưa công thức tĩnh mà cung cấp đầy đủ: bài toán gốc, phép biến đổi giải tích (chứng minh đạo hàm GLU, chứng minh phương sai $\sqrt{0.5}$), ví dụ số học tính tay từng bước, và bảng đối chiếu 1-1.
5. **Tuân Thủ Tuyệt Đối `AGENTS.md`:** 
   - Mọi thao tác kiểm thử và chạy script đều thực hiện trong môi trường ảo nội bộ qua `uv run`.
   - Toàn bộ file tạm, log, script bổ trợ và tài liệu báo cáo agent sinh ra đều đặt trong `docs/ai/`.
   - Toàn bộ 6 file HTML được kiểm chứng hợp lệ $100\%$ cú pháp HTML5 bằng script kiểm tra tự động trước khi bàn giao.
