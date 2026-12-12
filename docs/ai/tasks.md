# Kế Hoạch Triển Khai & Nhật Ký Sửa Lỗi: Hệ Thống Bài Giảng Trực Quan Hóa TabNet (CS2229 - UIT)

## Mục Tiêu & Yêu Cầu
- **Môn học**: CS2229 - Algorithms and machine learning theory, Cao học Computer Science, UIT - VNUHCM (2026).
- **Paper**: *TabNet: Attentive Interpretable Tabular Learning* (Sercan Ö. Arık & Tomas Pfister, Google Cloud AI, AAAI 2021).
- **Nơi lưu trữ**:
  - Giao diện và mã nguồn visualization: `presentation/view/`
  - Tài liệu phân tích AI & báo cáo tiến độ: `docs/ai/`

---

## Nhật Ký Các Lỗi Đã Khắc Phục (Bugfixes Log)

### 1. Sửa Lỗi Chuyển Đổi Dark/Light Mode (Glitch & Đổi 1-2 lần mới ăn)
- **Nguyên nhân**:
  - `theme.js` được nạp ở cuối thẻ `<body>`, gây độ trễ (FOUC) khi DOM đã vẽ xong ở Light mode rồi mới đổi sang Dark mode.
  - Khác biệt độ ưu tiên CSS (specificity) giữa `:root` và `[data-theme="dark"]`.
  - Một số thành phần callout và dynamic HTML trong `diagrams.js` bị dính cú pháp màu không hợp lệ (`var(--data-1)22`).
- **Giải pháp**:
  - Đưa `<script src="js/theme.js"></script>` lên đầu `<head>` của tất cả 5 file HTML để thực thi đồng bộ trước khi vẽ pixel đầu tiên.
  - Chuẩn hóa CSS specificity: `:root, html[data-theme="light"]` và `html[data-theme="dark"]` có cùng độ ưu tiên `(0, 1, 1)`.
  - Chuẩn hóa màu chữ kế thừa trong `.callout` để đạt độ tương phản chuẩn WCAG AAA ở cả 2 chế độ.

### 2. Sửa Lỗi Header Không Co Giãn Trên Laptop 15.6 inch
- **Nguyên nhân**:
  - Chiều rộng khả dụng trên laptop 15.6" (độ phân giải scale 125%/150% ~ 1280px - 1366px) chỉ còn ~950px sau khi trừ sidebar, trong khi nội dung header cần tới >1200px, dẫn đến việc tiêu đề và các nút đè bẹp vào nhau không có khoảng đệm.
- **Giải pháp**:
  - Tích hợp bố cục linh hoạt với `padding: 0 clamp(14px, 2vw, 32px)` và `gap: 12px`.
  - Cắt ngắn tiêu đề với `ellipsis` và ẩn bớt phần chữ thừa trên màn hình laptop (`@media (max-width: 1440px)` và `1260px`).
  - Sử dụng thẻ kép `.nav-btn-text-long` (trên màn 24 inch) và `.nav-btn-text-short` (trên màn laptop 15.6 inch) để giữ khoảng cách thoáng đãng, sang trọng.

### 3. Sửa Lỗi 3D Canvas Bị Đen (Trực quan hóa Không gian 3D)
- **Nguyên nhân**:
  - Đường dẫn CDN `three@0.158.0/examples/js/controls/OrbitControls.js` bị lỗi **HTTP 404 Not Found** (do Three.js từ bản r150 đã xóa thư mục `examples/js`).
  - Hàm `new THREE.OrbitControls` quăng ngoại lệ `TypeError`, làm sập toàn bộ hàm `init3D()` trước khi vẽ đối tượng hay bật đèn.
- **Giải pháp**:
  - Chuyển sang phiên bản ổn định Three.js r128 (`three.min.js` và `OrbitControls.js` từ cdnjs & jsdelivr đạt 200 OK).
  - Bổ sung cơ chế phòng thủ (defensive fallback): Nếu không tải được OrbitControls, tự động kích hoạt xoay chuột thủ công không bao giờ sập.
  - Đồng bộ màu nền 3D Canvas theo theme (`theme-changed`): Dark mode nền sâu `#080D1A`, Light mode nền sáng `#F1F5F9`.

### 4. Sửa Lỗi Công Thức LaTeX Không Hiển Thị Trên 3 Trang Nền Tảng
- **Nguyên nhân**:
  - `foundations-attention-transformers.html` chỉ gọi KaTeX trong hàm trượt và thiếu delimiter `$$`.
  - `foundations-deep-blocks.html` chỉ gọi KaTeX trên một khối con `grid`.
  - `foundations-self-supervised.html` hoàn toàn không gọi `renderMathInElement`.
- **Giải pháp**:
  - Viết hàm `renderAllMath()` quét toàn bộ `document.body` hỗ trợ đầy đủ `$$...$$`, `$...$`, `\[...\]`, `\(...\)`.
  - Lắng nghe cả `DOMContentLoaded` lẫn sự kiện `window.onload` phòng trường hợp script `defer` chạy trễ.
  - Tự động gọi lại KaTeX khi các widget tương tác sinh ra HTML mới.
---

## 14. Xây Dựng Trang Kịch Bản Thuyết Trình Bằng Ngôn Ngữ Tự Nhiên: Feature Transformer, GLU và Decision Aggregation

### Bối Cảnh & Nhu Cầu Người Dùng
- Người dùng cần một trang HTML kịch bản thuyết trình độc lập (`presentation-script-feature-transformer.html`) làm điểm tựa (presentation script / cue board) để thuyết trình hoặc giảng giải cho người khác về toàn bộ cơ chế **Feature Transformer, GLU và Decision Aggregation** trong TabNet.
- Yêu cầu cốt lõi:
  1. Giải thích chi tiết, đầy đủ bằng ngôn ngữ tự nhiên, không viết ngắn gọn kiểu paper mà diễn giải cặn kẽ bản chất toán học, hình học, luồng dữ liệu.
  2. Giọng văn hoàn toàn trung lập, không dùng bất kỳ ngôi thứ nào ("tôi", "em", "chúng tôi", "bạn", "quý vị", "thầy").
  3. Bố cục bảng kịch bản phân cảnh có mốc thời gian, công thức KaTeX, hình ảnh, lời thoại tự nhiên chi tiết và ghi chú bám víu phản biện.
  4. Liên kết trực tiếp hai chiều với `deep-dive-feature-transformer.html`.
  5. Thao tác chỉnh sửa trực tiếp trên file HTML/CSS/JS, không sử dụng script python để sửa file.

### Tiến Độ Thực Hiện
- [x] Soạn thảo kế hoạch chi tiết tại `docs/ai/feature_transformer_presentation_script_plan.md`.
- [x] Thiết kế và xây dựng giao diện kịch bản `presentation/view/presentation-script-feature-transformer.html` tương thích 100% với Design System của UIT.
- [x] Tích hợp bảng kịch bản phân cảnh (Cue Board), chế độ Teleprompter, đồng hồ đếm giờ thuyết trình, các anchor cards và KaTeX toán học.
- [x] Cập nhật liên kết hai chiều trong `presentation/view/deep-dive-feature-transformer.html` và `presentation/view/index.html`.
- [x] Kiểm tra hiển thị, responsive trên laptop 15.6" và màn hình lớn, kiểm toán công thức KaTeX và rà soát ngữ điệu trung lập (zero pronouns).

---

## Giai Đoạn Nâng Cấp Sâu Sắc 4 Module Nền Tảng (Phục Vụ Người Học Chậm)

### Bối Cảnh & Mục Tiêu Nâng Cấp
- Học viên chỉ mới có nền tảng cơ bản về Deep Learning / CNN và Machine Learning (Decision Tree), chưa nắm sâu về Attention, Transformer, Gradient Boosting, GBN, SSL.
- Các module nền tảng ban đầu còn quá tóm tắt, mang tính điểm xuyết, chưa đủ chiều sâu giải thích bằng ngôn ngữ tự nhiên từ tốn, chi tiết để học viên hiểu bản chất.
- Tận dụng toàn diện bộ tài liệu người dùng đã bổ sung trong `presentation/paper/`:
  1. `Induction_of_Decision_Trees.pdf` (J.R. Quinlan 1986 - ID3, Shannon Entropy, Information Gain)
  2. `XGBoos_BA_Scalable_Tree_Boosting_System-1603.02754v3.pdf` (Tianqi Chen & Carlos Guestrin 2016 - 2nd order Taylor, Optimal leaf weight, Gain score)
  3. `Attention_Is_All_You_Need-1706.03762v7.pdf` (Vaswani et al. 2017 - Scaled Dot-Product Attention, Variance of dot products)
  4. `Batch_Normalization-Accelerating_Deep_Network_Training_by-Reducing_Internal_Covariate_Shift-1502.03167v3.pdf` (Ioffe & Szegedy 2015 - Internal Covariate Shift)
  5. `AIO2025_GradientVanishing.pdf` (AI VIET NAM 2025 - Vanishing Gradient, Chain rule, Activation saturation, BatchNorm, Skip connections)
  6. `Deep Learning_Computer Vision_NLP.pdf` (AIO / UIT Course Slide - RNN, LSTM, Information bottleneck, Optimization)
  7. `Self-Supervised_Representation_Learning-Introduction_Advances_and_Challenges-2110.09327v1.pdf` (Ericsson et al. 2022 - SSL Taxonomy, Pretext tasks)

### Chi Tiết Cải Tiến Từng Module:
1. **Module 01 (`foundations-tree-vs-nn.html`):**
   - Ẩn dụ đời thường: Bác sĩ cấp cứu & Trò chơi hỏi đố 20 câu hỏi.
   - Toán học Quinlan 1986: Shannon Entropy, Information Gain, ví dụ số học tính tay trên bài toán cho vay vốn.
   - Bệnh nan y High Variance & Hai trường phái Rừng Cây (Bagging vs Boosting).
   - Toán học XGBoost: Khai triển Taylor bậc 2, gradient $g_i$, hessian $h_i$, trọng số tối ưu lá $w_j^* = -G/(H+\lambda)$, điểm phân chia $\text{Gain}$.
   - 4 rào cản chí mạng khiến MLP thất bại trên bảng dữ liệu (Bất đối xứng cột, Manifold không trơn, Bất biến co giãn đơn điệu, Thiếu giá trị).
   - Hình học không gian: Cắt trực giao (Axis-aligned staircase) vs Cắt xiên (Oblique hyperplane).
   - Tích hợp **Widget 2D Canvas Interactive Visualizer** mô phỏng vết cắt bậc thang của cây vs siêu phẳng xiên của TabNet.
   - Cây cầu nối TabNet & Bảng đối chiếu 1-1 toàn diện.

2. **Module 02 (`foundations-attention-transformers.html`):**
   - Ẩn dụ đời thường: Chiếc đèn pin rọi đồ trong kho tối & Bác sĩ đọc bệnh án 50 trang.
   - Từ nghẽn cổ chai của RNN/LSTM trong slide khóa học đến sự ra đời của Attention.
   - Giải phẫu Transformer: Bộ ba $Q, K, V$, chứng minh toán học vì sao phương sai tích vô hướng bằng $d_k$ và bắt buộc phải chia cho $\sqrt{d_k}$.
   - Vì sao Self-Attention $O(D^2)$ bị cấm trên dữ liệu bảng & Giải pháp Chú ý tuần tự $O(D)$ của TabNet.
   - Chứng minh giải tích vì sao hàm mũ $e^z > 0$ khiến Softmax không bao giờ cho ra số 0 tuyệt đối và nguy hại cho tính minh bạch.
   - Toán học chiếu Simplex của Sparsemax (Martins & Astudillo 2016): Bài toán tối ưu khoảng cách Euclidean, thiết lập Lagrange và chứng minh điều kiện KKT.
   - Thuật toán giải tích 3 bước và bài toán tính tay bằng số cụ thể từng bước ra ngưỡng $\tau(z)$.
   - Widget tương tác 5 thanh trượt Logits tính toán động cả Softmax lẫn Sparsemax, hiển thị ngưỡng $\tau(z)$ và trạng thái số 0 tuyệt đối.
   - Mở rộng họ hàm $\alpha$-Entmax (Peters et al. 2019) và gợi ý đề tài nghiên cứu cao học.

3. **Module 03 (`foundations-deep-blocks.html`):**
   - Nguồn căn sâu xa: Vấn đề Triệt tiêu Gradient (Vanishing Gradient) từ tài liệu AIO2025, công thức đạo hàm dây chuyền qua $L$ tầng và sự bão hòa của Sigmoid/Tanh.
   - Khối Gated Linear Unit (GLU): Bản chất van điều áp thông tin, khắc phục căn bệnh Dying ReLU, chứng minh đạo hàm theo nhánh tuyến tính không bị suy hao.
   - Hiện tượng trôi phân phối nội tại (Internal Covariate Shift) và thuật toán Batch Normalization (Ioffe & Szegedy 2015).
   - Nghịch lý Lô lớn (Large-batch training): Thống kê quá nhẵn triệt tiêu độ nhiễu chính quy ngẫu nhiên.
   - Ghost Batch Normalization (GBN): Cơ chế chia lô ảo $B_V$ kết hợp tốc độ tính toán phần cứng GPU với độ khái quát hóa đỉnh cao.
   - Kiến trúc Feature Transformer: 2 tầng dùng chung (Shared) vs 2 tầng riêng biệt (Step-dependent).
   - Chứng minh toán học xác suất vì sao hệ số kết nối tắt bắt buộc phải là $\sqrt{0.5} \approx 0.7071$ để bảo toàn phương sai tín hiệu bằng 1.0 qua $L$ tầng.
   - Widget tương tác Variance Simulator so sánh 3 kịch bản: Hệ số 1.0 (bùng nổ $2^L$), Hệ số 0.5 (suy hao $(0.5)^L$), và Hệ số $\sqrt{0.5}$ (ổn định hoàn hảo 1.0).

4. **Module 04 (`foundations-self-supervised.html`):**
   - Ẩn dụ đời thường: Phương pháp tự luyện thi bằng bút xóa bôi đen từ.
   - Toàn cảnh phân loại Học tự giám sát (SSL Taxonomy - Ericsson et al. 2022): Predictive / Generative vs Contrastive vs Bootstrap.
   - Nghịch lý thiếu nhãn trong bảng dữ liệu: Dữ liệu chưa gán nhãn chiếm 99.9%, GBDT vứt bỏ hoàn toàn; các phép tăng cường của Computer Vision (xoay, lật ảnh) không dùng được cho bảng.
   - Cơ chế tạo mặt nạ nhị phân Bernoulli của TabNet: Tận dụng các ràng buộc ngữ nghĩa ngầm định (Nghề nghiệp - Học vấn, Quan hệ - Giới tính).
   - Giải phẫu kiến trúc TabNet Decoder: Quá trình giải mã tuần tự và cộng dồn tái tạo $\hat{f}_{\text{recon}}$.
   - Toán học hàm mất mát $L_{\text{unsup}}$: Chứng minh cặn kẽ vì sao bắt buộc phải chia cho phương sai mẫu $\sigma_j^2$ để tránh bẫy lệch thang đo (Scale Dominance Trap).
   - Quy trình huấn luyện 2 giai đoạn (Unsupervised Pre-training $\to$ Supervised Fine-tuning) và bằng chứng thực nghiệm vượt trội so với XGBoost/LightGBM khi thiếu nhãn.
   - Widget tương tác SSL Simulator cho phép kéo tỉ lệ che $p_s$ từ 10% đến 70% và giả lập che ô tự động.

### Kết Quả Kiểm Tra
- Đã chạy kiểm tra cú pháp HTML5 qua script `docs/ai/verify_html.py`: Toàn bộ 5 file HTML (bao gồm `index.html` và 4 trang nền tảng) đạt tiêu chuẩn hợp lệ 100%, không còn bất kỳ lỗi thẻ mở/đóng hay lệch cú pháp.
- Toán học KaTeX hiển thị mượt mà trên toàn bộ các trang ở cả desktop và mobile.

---

## 4. Tích Hợp Hệ Thống "Đọc Kép" (Dual-Reading System): Ánh Xạ Trực Tiếp Toàn Bộ Paper Tiếng Việt Vào `index.html`

### Mục Tiêu Triển Khai
- Tích hợp nguyên văn 8 phân đoạn bản dịch tiếng Việt của bài báo TabNet từ `presentation/another-resources/translated_paper.html` trực tiếp xen kẽ vào từng phần giải thích tương ứng trong `presentation/view/index.html`.
- Quy trình trải nghiệm của người học: **Đọc nguyên văn bài báo (Nắm ý gốc tác giả Google Cloud AI) $\to$ Đọc giải thích sư phạm (Thấu triệt trực giác, ví dụ đời thực & trace số học) $\to$ Sang trang Foundation mở rộng (khi cần học lại từ đầu CNN, Transformers, Self-Supervised)**.

### Chi Tiết 8 Cặp Khối Song Hành (Paper Passages $\leftrightarrow$ Pedagogical Modules)
1. **Tổng Quan & Tóm Tắt**: Khối thẻ `paper-abstract` đi trước Khối Tổng Quan Bức Tranh Toàn Cảnh & Metric cards.
2. **01. Giới Thiệu & Bối Cảnh**: Khối thẻ `paper-intro` (Mục 1) $\to$ Giải thích vì sao MLP thất bại $\to$ Từ điển quy đổi ký hiệu 4 cột $\to$ Khối thẻ `paper-related` (Mục 2 bài báo kèm Hình 1 Adult Income).
3. **02. Kiến Trúc Cốt Lõi**: Khối thẻ `paper-arch` (Mục 3 bài báo kèm Hình 3 & Hình 4) $\to$ Sơ đồ luồng dữ liệu tương tác $\to$ Attentive Transformer & Sparsemax $\to$ Feature Transformer, GLU & $\sqrt{0.5}$ $\to$ Prior Scales & $\gamma$ $\to$ Hàm điều hòa độ thưa $L_{sparse}$.
4. **03. Trace Số Học & Không Gian 3D**: Trình mô phỏng trace từng bước trên Toy Dataset $\to$ WebGL Three.js trực quan hóa không gian phân chia ranh giới TabNet vs Cây quyết định.
5. **04. Khả Năng Giải Thích & SSL**: Khối thẻ `paper-interpret` (kèm Hình 5, 6) $\to$ Giải thích cục bộ vs toàn cục (Heatmap, t-SNE) $\to$ Khối thẻ `paper-ssl` (kèm Hình 2 & Bảng 7) $\to$ Kiến trúc Masked Tabular & Decoder.
6. **05. Thực Nghiệm & Đánh Giá**: Khối thẻ `paper-experiments` (Mục 4 bài báo kèm Bảng 1 đến 6) $\to$ Phân tích Synthetic Syn1-Syn6 $\to$ Benchmarks dữ liệu thực tế (Higgs, Covertype, Forest, Rossmann) $\to$ Bảng đối chiếu 1-1 toàn diện.
7. **06. Kết Luận & Bảo Vệ Đề Tài UIT**: Khối thẻ `paper-conclusions` (Mục 5 bài báo) $\to$ Bộ 15 câu hỏi phản biện bảo vệ đề tài trước Hội đồng Cao học UIT.

### Kiểm Tra & Nghiệm Thu
- Toàn bộ 8 hình ảnh (`assets/figures/figure_01.png` đến `figure_07.png`) và 10 bảng số liệu đều được nhúng và hiển thị sắc nét.
- Thanh Sidebar Navigation được nâng cấp 2 tầng (dual-level) với các nhãn `📄` điều hướng trực tiếp tới từng đoạn bài báo và từng mô-đun giải thích.
- Chạy `uv run python docs/ai/verify_html.py`: 100% Valid HTML5 trên cả 5 file.

---

## 5. Đóng Gói Chế Độ Hiểu Paper Khoa Học Vào Skill `lecture-visualizer`

### Các Hạng Mục Đã Thực Hiện:
1. **Tạo tài liệu hướng dẫn chuyên sâu**: [`references/paper-understanding-mode.md`](file:///E:/UITCourses/CSS229%20-%20Machine%20Learnig_Theory%20and%20Algorithms/.agents/skills/lecture-visualizer/references/paper-understanding-mode.md).
   - Thiết lập **Cổng Kiểm Tra Tài Nguyên Bắt Buộc (MANDATORY RESOURCE GATE)**: Nếu là bài toán hiểu paper mà thiếu bản dịch tiếng Việt hoặc thư mục tài nguyên thì **DỪNG NGAY LẬP TỨC (HALT)** và yêu cầu người dùng cung cấp.
   - Chuẩn hóa cấu trúc **Đọc Kép (Dual-Reading)**: Cặp khối song hành `.paper-passage-card` $\leftrightarrow$ Phân tích sư phạm.
   - Bố cục thư mục tách biệt (`index.html`, `foundations-*.html`, `css/`, `js/`, `assets/figures/`).
   - Thiết kế Sidebar Navigation 2 tầng có biểu tượng `📄`.
2. **Cập nhật `SKILL.md`**: [SKILL.md](file:///E:/UITCourses/CSS229%20-%20Machine%20Learnig_Theory%20and%20Algorithms/.agents/skills/lecture-visualizer/SKILL.md).
   - Bổ sung triggers cho case nghiên cứu, thuyết trình và hiểu sâu paper khoa học.
   - Bổ sung Mục 6: **Chế Độ Đọc Kép Khi Nghiên Cứu & Hiểu Paper Khoa Học**.
   - Cập nhật **Staff Engineer Checklist** (Mục 7) với các tiêu chí kiểm tra cổng tài nguyên và ánh xạ thẻ paper.
   - Bảo toàn $100\%$ các luồng bài giảng môn học thông thường hiện có.


---

## 6. Xây Dựng Trang Chuyên Đề Sâu Riêng Biệt: "Feature Transformer, GLU và Decision Aggregation"

### Mục Tiêu & Bối Cảnh Yêu Cầu
- Thành viên nhóm phụ trách thuyết trình chuyên sâu phần: **Feature Transformer, Gated Linear Unit (GLU) và Decision Aggregation**.
- Giảng viên yêu cầu hiểu sâu sắc từng công thức toán học: nguồn gốc ra đời, cấu tạo thành phần, biến đổi toán học/chứng minh từ công thức gốc, diễn đạt bằng ngôn ngữ tự nhiên trơn tru và ví dụ tính tay cụ thể.
- Tích hợp tài liệu tham khảo nhóm đã chuẩn bị (`presentation/report/refer_to_the_explanation.md` và 26 ảnh chụp màn hình trong `presentation/report/images/`).
- Tuân thủ nghiêm ngặt phong cách **Đọc Kép (Dual-Reading)**: đưa trích đoạn bản dịch paper Mục 3 vào trước, sau đó là hệ thống diễn giải sư phạm, ví dụ số học, bộ mô phỏng tương tác và câu hỏi phản biện.

### Các Hạng Mục Đã Hoàn Thành:
1. **Trang Chuyên Đề Chính (`presentation/view/deep-dive-feature-transformer.html`):**
   - **Phần I: Đọc Song Hành Paper**: Nguyên văn trích đoạn Mục 3 (Feature processing & Decision aggregation), Hình 4(a), (c) và công thức trung tâm $[\mathbf{d}[i], \mathbf{a}[i]] = f_i(\mathbf{M}[i] \odot \mathbf{f})$.
   - **Phần II: Bức Tranh Tổng Thể**: 3 câu hỏi chiến lược, Từ điển ký hiệu toán học 4 cột, và Sơ đồ luồng xử lý cấp hệ thống.
   - **Phần III: Động Lực Kỹ Thuật**: Vì sao chọn đặc trưng xong vẫn cần mạng nơ-ron sâu? Rào cản của ánh xạ tuyến tính và bài toán tương tác đặc trưng chéo (Học vấn vs Nghề nghiệp).
   - **Phần IV: Giải Phẫu Toán Học FC → BN → GLU**: Phép chiếu ma trận tổ hợp tuyến tính, hiện tượng Internal Covariate Shift và cơ chế **Ghost Batch Normalization** (Hoffer et al. 2017) với virtual batch size $B_V$ và momentum $m_B$.
   - **Phần V: Gated Linear Unit (GLU)**: Công thức gốc Dauphin et al. 2016, cơ chế van điều áp thông tin, **chứng minh giải tích đạo hàm không bị triệt tiêu Dying ReLU** ($\frac{\partial GLU}{\partial z_A} = \sigma(z_B) > 0$), và ví dụ tính tay số học từng bước.
   - **Phần VI: Residual Connection & Hệ Số $\sqrt{0.5}$**: Công thức Gehring et al. 2017, **chứng minh toán học bảo toàn phương sai tín hiệu bằng 1.0** qua $L$ tầng sâu ($\text{Var}(y) = 2c^2 = 1 \iff c = \sqrt{0.5}$), bảng so sánh 3 kịch bản hệ số (1.0 vs 0.5 vs $\sqrt{0.5}$), và ví dụ số học.
   - **Phần VII: Cơ Chế Phân Tầng Shared vs Step-Dependent**: Mô hình hàm ghép $f_i(x) = F_{\text{ind}, i}(F_{\text{shared}}(x))$, phân tích tiết kiệm 40% tham số bộ nhớ, và nghịch lý FLOPs vs Model Size khi trả lời giảng viên.
   - **Phần VIII: Khối Split $[\mathbf{d}[i], \mathbf{a}[i]]$**: Phân tách trách nhiệm (Decoupled representation learning) để triệt tiêu xung đột gradient giữa hàm mất mát phân loại và cơ chế định hướng chú ý.
   - **Phần IX: Decision Aggregation & Ánh Xạ Đầu Ra**: Công thức $\mathbf{d}_{\text{out}} = \sum \text{ReLU}(\mathbf{d}[i])$, lý do áp dụng ReLU để lọc bằng chứng dương, so sánh Phép Cộng (Summation) vs Nối Chuỗi (Concatenation), và ví dụ tính tay từ đầu đến Softmax (Lớp 1: 4.74%, Lớp 2: 95.26%).
   - **Phần X: Trace Forward Pass & Pseudocode**: Mã giả chi tiết từng dòng phản ánh chính xác cấu trúc thực thi của TabNet Encoder.
   - **Phần XI: Bộ 7 Câu Hỏi Phản Biện Sâu**: Tích hợp toàn bộ 7 câu hỏi phản biện hóc búa nhất của giảng viên dạng Accordion mở rộng với câu trả lời 3 phần (Bản chất, Toán học, Lời khuyên thuyết trình).
   - **Phần XII: Bảng Kiểm Chứng Luận Điểm**: Phân định rạch ròi giữa khẳng định của paper vs nhận định diễn giải vs câu hỏi mở.
   - **Phần XIII: Kịch Bản Thuyết Trình 5 Phút**: Bài nói mẫu tự nhiên, chuyên nghiệp để sinh viên trình bày tự tin trước Hội đồng UIT.

2. **Mã Nguồn JavaScript Chuyên Dụng (`presentation/view/js/feature-transformer.js`):**
   - **Widget 1: Interactive GLU Gating Simulator**: Thanh trượt $z_B \in [-6, 6]$, input $z_A$, vẽ đồ thị hàm Sigmoid động dạng SVG với điểm trượt chuyển động thời gian thực.
   - **Widget 2: Interactive Decision Step Aggregation**: Checkbox bật/tắt từng step $1, 2, 3$, tự động cập nhật vector tổng $\mathbf{d}_{\text{out}}$, tính logits qua $\mathbf{W}_{\text{final}}$ và vẽ thanh xác suất Softmax thích ứng.
   - **Widget 3: Parameter Scaling Calculator**: Máy tính co giãn tham số so sánh số lượng trọng số giữa Independent 100%, Fully Shared, và TabNet Hybrid theo các kích thước $H$ và $N_{\text{steps}}$.
   - **Bộ điều khiển Accordion & Nút Expand/Collapse All**: Cho phép mở/đóng 7 câu hỏi phản biện dễ dàng.
   - **Tích hợp KaTeX an toàn**: Tự động render toán học công thức block và inline.

3. **Liên Kết Hệ Thống & Kiểm Tra Cú Pháp:**
   - Cập nhật banner điều hướng và link trong Sidebar của `index.html`.
   - Cập nhật nút điều hướng trên Topbar của `foundations-deep-blocks.html`.
   - Kiểm tra toàn diện bằng `uv run python docs/ai/verify_html.py`: Toàn bộ 6 file HTML đạt chuẩn HTML5 100%, không có bất kỳ thẻ lỗi.

---

## 7. Kế Hoạch & Tiến Độ: Nâng Cấp Giao Diện & Chi Tiết Sư Phạm BT2 View (`BT2_Gaussian-Naive_Bayes-LDA-QDA-classifiers/view`)

### Mục Tiêu & Yêu Cầu Cốt Lõi Từ Người Dùng
1. **Khắc phục lỗi hiển thị tại card "Bảng Độc Quyền" (`index.html`)**:
   - Cột "Học Giám Sát?": Bọc chữ bằng badge nhưng chữ bị ép co cụm, rớt dòng vụn vặt do dùng nhầm `.filter-chip`.
   - Cần thay bằng badge chuyên dụng `.table-badge` với `white-space: nowrap`, kích cỡ chữ và padding thoáng đãng, sắc nét, có icon sinh động.
2. **Bộ màu Độc Lập cho Dark Mode**:
   - Thiết kế bảng màu Dark Mode thủ công theo chuẩn Deep Obsidian / Slate (`html[data-theme="dark"]`), không phụ thuộc thư viện bên ngoài hay bộ lọc đảo màu tự động `filter: invert()`.
   - Đồng bộ token CSS biến thể cho mọi thành phần: Header, Sidebar, Card, Math Breakdown, Callout Intuition, Takeaways, Simulator, Table, Modal.
   - Thêm nút chuyển đổi giao diện (Theme Toggle Button) trên Header của cả 4 trang, lưu `localStorage` và nạp sớm trong `<head>` để triệt tiêu hiện tượng nhấp nháy FOUC.
3. **Mở Rộng Chi Tiết Toán Học & Diễn Đạt Ngôn Ngữ Tự Nhiên Sâu Sắc ("Dành Cho Người Học Chậm")**:
   - **Phần 1. PCA**: Slide 15 - 18, 25.
   - **Phần 2. Classification**: Slide 5, 9, 13, 14, 15, 16, 17.
   - **Phần 3. Discriminant**: Slide 15 - 24, 42 - 44, 48 - 58.
   - Diễn giải từng bước biến đổi đại số ma trận, không bỏ sót bước trung gian; bổ sung lời giảng tự nhiên tỉ mỉ, ví dụ đời thường, giải mã nguyên nhân từng số hạng và các câu hỏi cốt lõi FAQ.

### Danh Sách Hạng Mục Triển Khai:
- [x] Cập nhật `css/components.css` & `css/main.css`: Thêm styling `.table-badge`, `.table-badge-supervised`, `.table-badge-unsupervised`.
- [x] Thiết kế bộ token CSS Dark Mode độc lập hoàn chỉnh trong `css/main.css`, `css/components.css`, `css/widgets.css`.
- [x] Tạo module `js/theme.js` và tích hợp `initThemeToggle()` vào `js/app.js`.
- [x] Nhúng nút Theme Toggle và script chống FOUC vào cả 4 file HTML: `index.html`, `pca.html`, `classification.html`, `discriminant.html`.
- [x] Thay thế thẻ cột "Học Giám Sát?" trong `index.html` bằng `.table-badge`.
- [x] Nâng cấp chi tiết toán học & ngôn ngữ tự nhiên cho PCA (Slide 15 - 18, 25) trong `data/pca-data.js`.
- [x] Nâng cấp chi tiết toán học & ngôn ngữ tự nhiên cho Classification (Slide 5, 9, 13 - 17) trong `data/classification-data.js`.
- [x] Nâng cấp chi tiết toán học & ngôn ngữ tự nhiên cho Discriminant (Slide 15 - 24, 42 - 44, 48 - 58) trong `data/discriminant-data.js`.
- [x] Chạy kiểm thử tự động HTML syntax, JSON data schema và KaTeX delimiters bằng Python trong `.venv` (`verify_all.py` [PASS] 100%).
- [x] Viết báo cáo hoàn thành chi tiết vào `docs/ai/walkthrough.md`.

---

## 9. Khắc Phục Lỗi Tràn Nội Dung Ra Ngoài & Đè Ra Khỏi Màn Hình Khi Thêm Chi Tiết Slide

### Bối Cảnh & Phân Tích Nguyên Nhân Gốc (Root Cause Analysis)
1. **Lỗi Tràn Ra Ngoài (Horizontal Overflow Blowout)**:
   - Các slide sau khi bổ sung 3-6 bước toán học có chứa nhiều công thức ma trận, phân rã trị riêng, bảng đối chiếu 5 cột (Slide 58), và hệ phương trình mở rộng.
   - Trong `main.css`, `.main-content` là một flex item trong `.layout-wrapper`. Theo chuẩn W3C Flexbox, giá trị mặc định của `min-width` là `auto` (`min-content`). Khi công thức KaTeX hoặc bảng biểu bên trong rộng hơn khung nhìn, `.main-content` **không co lại** mà bị ép phình rộng ra tới >1900px, đẩy toàn bộ card và văn bản tràn ra khỏi mép phải màn hình.
   - Trong `components.css`, `.slide-card-body` sử dụng `grid-template-columns: 460px 1fr;`. Đơn vị `1fr` trong CSS Grid có kích thước tối thiểu là `auto` (`minmax(auto, 1fr)`). Khi công thức KaTeX bên trong rộng 800px, cột `1fr` bị giãn to thành 800px thay vì kích hoạt thanh cuộn, thổi phồng toàn bộ layout.
2. **Lỗi Đè Lên Chữ Khi Cuộn (Sticky Image Overlay)**:
   - Trong `components.css`, `.slide-image-wrapper` được đặt `position: sticky; top: calc(var(--header-height) + 24px);`.
   - Khi giao diện chuyển sang chế độ 1 cột (màn hình laptop <= 1200px hoặc thu nhỏ cửa sổ), ảnh slide nằm trên cùng nhưng vẫn mang thuộc tính `position: sticky`. Khi người dùng cuộn chuột xuống dưới để đọc nội dung giải thích dài 2000px, ảnh slide bị **đóng băng ngay đỉnh màn hình** và **toàn bộ văn bản giải thích phía dưới cuộn chui vào gầm, bị che lấp ("đè lên") hoàn toàn**, không thể đọc được.

### Các Giải Pháp Triệt Để Đã Triển Khai
1. **Khóa Chặt Giới Hạn Chiều Ngang Cấp Hệ Thống (`main.css`)**:
   - `html, body`: Bổ sung `width: 100%; max-width: 100vw; overflow-x: hidden;` cấm triệt để việc sinh thanh cuộn ngang cấp trang.
   - `.layout-wrapper`: Bổ sung `min-width: 0; max-width: 100%; overflow-x: clip;`.
   - `.main-content`: Thiết lập `flex: 1 1 0%; min-width: 0; max-width: calc(100% - var(--sidebar-width)); box-sizing: border-box; overflow-x: hidden;`.
2. **Tái Cấu Trúc Grid Bố Cục Thích Ứng (`components.css`)**:
   - `.slide-card`: Thêm `min-width: 0; width: 100%; max-width: 100%; box-sizing: border-box; overflow: hidden;`.
   - `.slide-card-body`: Thay `460px 1fr` bằng `minmax(320px, 390px) minmax(0, 1fr)` để triệt tiêu việc cột tự ý phình to theo `min-content`.
   - Breakpoint thông minh: Khi màn hình <= 1360px (laptop 13-15.6" độ phân giải HD/FHD scale 125%/150%), tự động chuyển sang bố cục **1 Cột Toàn Chiều Rộng (Stacked Full-Width)**. Ảnh slide nằm ở trên, còn phần giải thích toán học chiếm trọn vẹn 100% không gian cực kỳ thoáng đãng.
3. **Triệt Tiêu Hoàn Toàn Lỗi Đè Chữ (`components.css`)**:
   - Trong chế độ 1 cột (màn hình <= 1360px hoặc khi kích hoạt layout 1 cột), `.slide-image-wrapper` được ép buộc `position: relative !important; top: auto !important; max-width: 680px; margin: 0 auto;`. Khi cuộn trang, ảnh slide trôi tự nhiên cùng bài học, **hoàn toàn không bao giờ đóng băng che chữ**.
   - Chỉ áp dụng `position: sticky` khi màn hình cực rộng (> 1360px) VÀ chiều cao viewport đủ lớn (>= 850px).
4. **Bảo Vệ KaTeX Display & Bổ Sung Chỉ Dẫn Cuộn Ngang (`components.css` & `app.js`)**:
   - Thiết lập `.katex-display` với `max-width: 100% !important; overflow-x: auto !important; -webkit-overflow-scrolling: touch;`.
   - Tạo thanh cuộn mini tinh tế (height 5-6px, bo tròn pill) cho `.math-latex-container` và `.katex-display` ở cả chế độ sáng và tối.
   - Thêm nhãn gợi ý tự động `.math-scroll-hint` (`Cuộn ngang để xem đầy đủ biểu thức`) khi bước giải chứa bảng hoặc biểu thức dài.
   - Bổ sung `word-wrap: break-word; overflow-wrap: break-word; word-break: break-word;` cho toàn bộ các khối chữ.
5. **Nút Chuyển Đổi Bố Cục Chủ Động (`#layout-toggle-btn`)**:
   - Thêm nút chuyển đổi bố cục trên header của `pca.html`, `classification.html`, `discriminant.html`.
   - Cho phép người dùng linh hoạt chọn giữa: Chế độ 2 cột song song (Split View) hoặc Chế độ 1 cột toàn chiều rộng (Full-Width Reading View) tùy theo thói quen học tập.

---

## 10. Khắc Phục Lỗi Thanh Sidebar Bên Trái Bị Mất Khi Cuộn Xuống (Fixed Sidebar Implementation)

### Bối Cảnh & Nguyên Nhân Gốc (Root Cause Analysis)
- **Triệu chứng**: Khi học viên lướt trang xuống dưới để đọc nội dung bài giảng, thanh sidebar bên trái không cố định mà bị trôi theo và biến mất hoàn toàn.
- **Nguyên nhân kỹ thuật**:
  - `sidebar` sử dụng `position: sticky; top: var(--header-height);`.
  - Theo đặc tả W3C CSS Positioning, khi bất kỳ phần tử cha (ancestor) nào như `html`, `body` hoặc `.layout-wrapper` có thiết lập `overflow`, `overflow-x: hidden`, hoặc `overflow-x: clip`, nó sẽ tạo ra một ngữ cảnh cuộn / cắt riêng biệt (scroll/clipping context). Điều này khiến `position: sticky` trên `sidebar` bị mất hoàn toàn khả năng bám theo viewport trình duyệt khi cuộn trang (`window scroll`).
  - Hậu quả: Toàn bộ thẻ `sidebar` bị trôi thẳng lên trên và biến mất khi người dùng cuộn xem slide 2 trở đi.

### Giải Pháp Kỹ Thuật Đã Triển Khai
1. **Chuyển Đổi Sang Kiến Trúc Fixed Sidebar Chuẩn Mực (`main.css`)**:
   - Chuyển `sidebar` từ `position: sticky` sang `position: fixed`:
     ```css
     .sidebar {
       width: var(--sidebar-width);
       height: calc(100vh - var(--header-height));
       position: fixed;
       top: var(--header-height);
       left: 0;
       z-index: 90;
       background: var(--bg-sidebar);
       border-right: 1px solid var(--border-card);
       overflow-y: auto;
       display: flex;
       flex-direction: column;
       padding: 20px 16px;
       box-sizing: border-box;
       flex-shrink: 0;
     }
     ```
   - Cơ chế này neo trực tiếp `sidebar` vào khung nhìn trình duyệt (Viewport), **hoàn toàn miễn nhiễm** với mọi thuộc tính `overflow` của các thẻ cha. Thanh sidebar được giữ cố định 100% bên trái màn hình trong suốt quá trình cuộn trang.
2. **Cân Chỉnh Lề Vùng Nội Dung Chính (`.layout-wrapper .main-content`)**:
   - Thiết lập `margin-left: var(--sidebar-width)` cho `.layout-wrapper .main-content` để đẩy nội dung bài giảng sang phải một khoảng bằng đúng độ rộng của sidebar, đảm bảo văn bản bài giảng không bị sidebar che khuất.
   - Giữ nguyên bố cục không có sidebar trên trang Dashboard `index.html` với `margin: 0 auto`.
   - Trong chế độ Responsive màn hình nhỏ (<= 1024px), tự động chuyển `sidebar` về `position: static` và đưa `margin-left: 0`.

---

## 11. Khắc Phục Lỗi Thanh Header Bị Mất Khi Cuộn Xuống (Fixed Header Upgrade)

### Bối Cảnh & Nguyên Nhân Gốc (Root Cause Analysis)
- **Triệu chứng**: Sau khi cố định thanh Sidebar, khi cuộn trang xuống thì thanh Header (`.app-header`) ở đỉnh màn hình lại bị trôi mất.
- **Nguyên nhân kỹ thuật**:
  - `.app-header` sử dụng `position: sticky; top: 0;`.
  - Giống như trường hợp của Sidebar, `position: sticky` trên bất kỳ phần tử con trực tiếp nào của `body` sẽ bị vô hiệu hóa khi `body` hoặc `html` có thuộc tính `overflow-x: hidden`. Trình duyệt chuyển ngữ cảnh cuộn của phần tử thành khối con, khiến header không bám dính được vào đỉnh cửa sổ trình duyệt khi cuộn trang.

### Giải Pháp Kỹ Thuật Đã Triển Khai
1. **Chuyển `.app-header` Sang `position: fixed` (`main.css`)**:
   ```css
   .app-header {
     position: fixed;
     top: 0;
     left: 0;
     right: 0;
     width: 100%;
     z-index: 1000;
     background: rgba(255, 255, 255, 0.95);
     backdrop-filter: blur(12px);
     -webkit-backdrop-filter: blur(12px);
     border-bottom: 1px solid var(--border-card);
     height: var(--header-height);
     display: flex;
     align-items: center;
     padding: 0 24px;
     box-sizing: border-box;
   }
   ```
2. **Bù Trừ Khoảng Cách Đỉnh Bằng `padding-top` Trên `body`**:
   ```css
   body {
     min-height: 100vh;
     display: flex;
     flex-direction: column;
     overflow-x: hidden;
     padding-top: var(--header-height);
     box-sizing: border-box;
   }
   ```
3. **Phân Phối Lớp Hiển Thị `z-index` Chuẩn Mực**:
   - `#reading-progress`: `z-index: 10001` (thanh chỉ báo mảnh 4px ở đỉnh cùng).
   - `.app-header`: `z-index: 1000` (thanh điều hướng trên cùng, cố định 100%).
   - `.sidebar`: `z-index: 900` (thanh danh sách slide bên trái, cố định 100%, nằm dưới header).
   - Slide Zoom Modal: `z-index: 99999` (khi phóng to toàn màn hình).

---

## 12. Tối Ưu Nút Chuyển Đổi Bố Cục Sang Icon-Only (`#layout-toggle-btn`)

### Bối Cảnh & Nguyên Nhân Gốc (Root Cause)
- **Vấn đề**: Nút chuyển đổi bố cục 1 cột / 2 cột trước đó hiển thị text dài (`"1 Cột (Toàn Rộng)"` / `"2 Cột (Song Song)"`).
- **Hậu quả**: Chiều rộng của nút tăng vọt chiếm dụng không gian của thanh tiêu đề Header, gây chật chội và làm vỡ hàng / co ép 3 nút chuyển trang chuyên đề (`1. PCA`, `2. Classification`, `3. Discriminant`).

### Giải Pháp Đã Triển Khai
1. **Chuyển Thành Nút Icon Tinh Gọn (`header-icon-btn`)**:
   - Loại bỏ hoàn toàn text hiển thị bên trong nút trong cả 3 file HTML: [pca.html](file:///E:/UIT/Courses/CSS229%20-%20Machine%20Learnig_Theory%20and%20Algorithms/BT2_Gaussian-Naive_Bayes-LDA-QDA-classifiers/view/pca.html), [classification.html](file:///E:/UIT/Courses/CSS229%20-%20Machine%20Learnig_Theory%20and%20Algorithms/BT2_Gaussian-Naive_Bayes-LDA-QDA-classifiers/view/classification.html), [discriminant.html](file:///E:/UIT/Courses/CSS229%20-%20Machine%20Learnig_Theory%20and%20Algorithms/BT2_Gaussian-Naive_Bayes-LDA-QDA-classifiers/view/discriminant.html).
   - Thiết kế nút dạng hình tròn compact `38px x 38px`, bo tròn pill chuẩn giao diện hiện đại:
     ```css
     .header-icon-btn {
       display: inline-flex;
       align-items: center;
       justify-content: center;
       width: 38px;
       height: 38px;
       border-radius: var(--radius-pill);
       background: #f1f5f9;
       border: 1px solid var(--border-card);
       color: var(--text-muted);
       font-size: 0.95rem;
       cursor: pointer;
       transition: var(--transition-normal);
       flex-shrink: 0;
     }
     ```
   - Đồng bộ màu sắc tự động ở cả 2 chế độ Light Mode (`#4338ca`) và Dark Mode (`#818cf8`).
2. **Cập Nhật Động Icon & Tooltip (`app.js`)**:
   - Khi ở chế độ 2 Cột: Hiển thị icon `fa-table-columns` kèm tooltip `title="Đang xem 2 Cột song song. Nhấn để chuyển sang 1 Cột toàn chiều rộng"`.
   - Khi ở chế độ 1 Cột: Tự động đổi sang icon `fa-file-lines` kèm tooltip `title="Đang xem 1 Cột toàn chiều rộng. Nhấn để chuyển sang 2 Cột song song"`.
   - Hoàn toàn không chèn text vào DOM, giải phóng 100% không gian thoáng đãng cho 3 tab điều hướng các chuyên đề.
---

## 14. Xây Dựng Trang Kịch Bản Thuyết Trình Bằng Ngôn Ngữ Tự Nhiên: Feature Transformer, GLU và Decision Aggregation

### Bối Cảnh & Nhu Cầu Người Dùng
- Người dùng cần một trang HTML kịch bản thuyết trình độc lập (`presentation-script-feature-transformer.html`) làm điểm tựa (presentation script / cue board) để thuyết trình hoặc giảng giải cho người khác về toàn bộ cơ chế **Feature Transformer, GLU và Decision Aggregation** trong TabNet.
- Yêu cầu cốt lõi:
  1. Giải thích chi tiết, đầy đủ bằng ngôn ngữ tự nhiên, không viết ngắn gọn kiểu paper mà diễn giải cặn kẽ bản chất toán học, hình học, luồng dữ liệu.
  2. Giọng văn hoàn toàn trung lập, không dùng bất kỳ ngôi thứ nào ("tôi", "em", "chúng tôi", "bạn", "quý vị", "thầy").
  3. Bố cục trực quan liên tục gồm 18 phân cảnh Whiteboard SVG kết hợp ảnh nguyên văn Hình 4 từ paper gốc.
  4. Trực tiếp tích hợp toàn bộ các chứng minh toán học sâu, bảng tính tay số học từng bước từ Mục III, IV, V của trang deep dive (FC affine hand calc, Ghost BN & Internal Covariate Shift, GLU Hadamard hand calc, đạo hàm triệt tiêu Dying ReLU, chứng minh Gehring $\sqrt{0.5}$, bảng 3 kịch bản phương sai, 2 shared vs 2 indep & nghịch lý FLOPs, Split block decoupling, ReLU positive voting, Sum vs Concat, và toàn bộ trace 4 bước ra Softmax $95.26\%$).
  5. Liên kết trực tiếp hai chiều với `deep-dive-feature-transformer.html`.
  6. Thao tác chỉnh sửa trực tiếp trên file HTML/CSS/JS, không sử dụng script python để sửa file.

### Tiến Độ Thực Hiện
- [x] Soạn thảo kế hoạch chi tiết tại `docs/ai/feature_transformer_presentation_script_plan.md`.
- [x] Thiết kế và xây dựng giao diện kịch bản `presentation/view/presentation-script-feature-transformer.html` tương thích 100% với Design System của UIT.
- [x] Tích hợp dòng chảy trực quan liên tục với 18 SVG Whiteboard Visualizers và Hình 4 nguyên văn bài báo.
- [x] Tích hợp trọn vẹn kịch bản giảng giải tự nhiên phong phú (rich natural language lecture narration) không sử dụng bất kỳ ngôi thứ nào (zero personal pronouns).
- [x] Map và nhúng toàn bộ các nội dung toán học, chứng minh và tính tay số học từ Mục III, IV, V của `deep-dive-feature-transformer.html`.
- [x] Cập nhật liên kết hai chiều trong `presentation/view/deep-dive-feature-transformer.html` và `presentation/view/index.html`.
- [x] Kiểm toán công thức KaTeX ($$ và $ đều cân bằng chẵn 100%), kiểm toán không ngôi thứ (zero personal pronouns).
- [x] **Khắc phục lỗi tự động cuộn trang xuống phần Video**: Phát hiện và triệt tiêu lệnh `scrollIntoView()` trên nút phân cảnh `.scene-pill-btn` trong `presentation/view/js/video-monitor.js`. Đảm bảo trang luôn ở vị trí đầu trang khi chuyển tab và chỉ cuộn ngang trong container thanh phân cảnh khi video đang thực sự phát.


