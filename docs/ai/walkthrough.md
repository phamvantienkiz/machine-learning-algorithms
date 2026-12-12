# Báo Cáo Triển Khai & Hướng Dẫn Kỹ Thuật: Nâng Cấp Hệ Thống Bài Giảng BT2

> **Khóa học:** CS2229 — Machine Learning: Theory and Algorithms (Cao học UIT - VNUHCM)  
> **Chuyên đề:** Bài Thực Hành 2 — Gaussian Naive Bayes, Linear Discriminant Analysis (LDA), Quadratic Discriminant Analysis (QDA), Classical Discriminant Analysis (CDA) & Principal Component Analysis (PCA)  
> **Thư mục ứng dụng:** `BT2_Gaussian-Naive_Bayes-LDA-QDA-classifiers/view/`  
> **Thư mục tài liệu AI:** `docs/ai/`

---

## 1. Khắc Phục Lỗi Giao Diện Tại "Bảng Độc Quyền" (`index.html`)

### Vấn Đề Gốc
Trong thẻ card "Bảng Độc Quyền" tại trang chủ (`index.html`), cột **"Học Giám Sát?"** bị lỗi hiển thị nghiêm trọng:
- Phần tử bọc chữ sử dụng lớp dùng chung `.filter-chip` vốn được thiết kế cho thanh lọc (filter pills) có độ co giãn thu hẹp linh hoạt.
- Khi hiển thị bên trong ô bảng tính (`<td>`), nội dung văn bản dài như `"Không giám sát"` hoặc `"Có giám sát"` không thể tự dãn rộng mà bị co ép, bẻ gãy từ thành 3 dòng cụt lủn (`Không` / `giám` / `sát`).
- Chiều cao dòng bị kéo giãn bất đối xứng khiến giao diện mất tính chuyên nghiệp và gây cảm giác chật chội, luộm thuộm.

### Giải Pháp Kỹ Thuật Đã Triển Khai
1. **Thiết kế thành phần chuyên dụng `.table-badge` trong `css/components.css`:**
   ```css
   .table-badge {
       display: inline-flex;
       align-items: center;
       gap: 6px;
       padding: 5px 12px;
       border-radius: 9999px;
       font-size: 0.78rem;
       font-weight: 600;
       white-space: nowrap; /* Tuyệt đối không để chữ rớt dòng */
       letter-spacing: 0.02em;
       line-height: 1.2;
       box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
       transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
   }
   ```
2. **Định dạng 2 biến thể ngữ nghĩa:**
   - `.table-badge-supervised`: Nền lục ngọc nhạt (`rgba(16, 185, 129, 0.12)`), viền `rgba(16, 185, 129, 0.3)`, chữ màu ngọc lục bảo đậm `#059669` (Dark mode: `#34d399`), kèm icon `fa-shield-halved`.
   - `.table-badge-unsupervised`: Nền tím hoa cà nhạt (`rgba(139, 92, 246, 0.12)`), viền `rgba(139, 92, 246, 0.3)`, chữ màu tím thạch anh `#7c3aed` (Dark mode: `#a78bfa`), kèm icon `fa-unlock-keyhole`.
3. **Cập nhật HTML cấu trúc bảng tại `index.html`:**
   - Thay thế toàn bộ `<span class="filter-chip ...">` bằng `<span class="table-badge table-badge-supervised">` và `<span class="table-badge table-badge-unsupervised">`.
   - Kết quả: Các thẻ badge hiển thị thon gọn, phẳng mịn, chữ dàn đều trên một dòng duy nhất, tỉ lệ padding hoàn hảo chuẩn UI Design System hiện đại.

---

## 2. Thiết Kế Bộ Màu Độc Lập Cho Chế Độ Tối (Dark Mode)

Tuân thủ nghiêm ngặt nguyên tắc: **Không dùng thư viện bên ngoài, không dùng bộ lọc đảo màu tự động `filter: invert()`**, hệ thống màu tối được thiết kế thủ công tỉ mỉ theo trường phái **Deep Obsidian & Slate Architecture**.

### 2.1. Bảng Token Màu Tối Độc Lập (`css/main.css`)
Hệ thống sử dụng bộ chọn thuộc tính `html[data-theme="dark"]` để ghi đè toàn diện các biến CSS cơ sở:

| Token CSS | Chế Độ Sáng (Light Mode) | Chế Độ Tối (Dark Mode) | Mục Đích Thiết Kế |
| :--- | :--- | :--- | :--- |
| `--bg-main` | `#f8fafc` (Slate 50) | `#080c16` (Deep Obsidian Void) | Nền khung nhìn sâu thẳm, dịu mắt ban đêm |
| `--bg-card` | `#ffffff` (Pure White) | `#0f172a` (Slate 900) | Nền card nâng nổi có chiều sâu |
| `--bg-surface` | `#f1f5f9` (Slate 100) | `#1e293b` (Slate 800) | Bề mặt phụ, thanh công cụ, bảng điều khiển |
| `--text-main` | `#0f172a` (Slate 900) | `#f1f5f9` (Slate 100) | Chữ chính đạt độ tương phản tối đa (WCAG AAA) |
| `--text-muted` | `#64748b` (Slate 500) | `#94a3b8` (Slate 400) | Chữ chú thích, diễn giải phụ |
| `--border-color`| `#e2e8f0` (Slate 200) | `#334155` (Slate 700) | Đường viền mảnh định hình khối |
| `--primary` | `#4f46e5` (Indigo 600) | `#818cf8` (Indigo 400 Luminous)| Màu thương hiệu phát sáng nhẹ |
| `--secondary` | `#0ea5e9` (Sky 500) | `#38bdf8` (Sky 400 Luminous) | Màu bổ trợ trực quan |
| `--accent` | `#8b5cf6` (Purple 500) | `#a78bfa` (Purple 400) | Điểm nhấn toán học |
| `--success` | `#10b981` (Emerald 500) | `#34d399` (Emerald 400) | Trạng thái đạt, nhãn có giám sát |
| `--warning` | `#f59e0b` (Amber 500) | `#fbbf24` (Amber 400) | Cảnh báo giả định |
| `--danger` | `#ef4444` (Rose 500) | `#fb7185` (Rose 400) | Lỗi ma trận suy biến |

### 2.2. Tinh Chỉnh Thành Phần UI (`css/components.css` & `css/widgets.css`)
- **Khối Công Thức Toán (Math Formula Blocks & KaTeX):**
  - Trong Dark Mode, nền khối công thức được chuyển sang gradient chìm `#0b1120 -> #0d1527` viền `rgba(129, 140, 248, 0.25)`.
  - Phông chữ toán học KaTeX hiển thị bằng màu phát quang nhẹ `#e0e7ff`, ký hiệu đại số sáng rõ, không hề bị mờ nhạt hay chói lóa.
- **Góc Dành Cho Người Học Chậm (Slow Learner Corner):**
  - Hộp ẩn dụ đời thực (`.analogy-box`): Nền vàng hổ phách trầm `#1c1917`, viền vàng sáng `#fbbf24`, icon xe hơi/đèn pin rực sáng.
  - Hộp phân tích sâu (`.plain-explanation-box`): Nền xanh biển sẫm `#0c192c`, viền xanh lơ sáng `#38bdf8`.
- **Thanh Trượt & Widget Tương Tác:**
  - Slider track, thumb, và bảng nút chuyển đổi được phủ màu slate bóng mờ hiện đại, hỗ trợ trực quan hóa dữ liệu 2D/3D mà không bị lệch màu nền.

### 2.3. Trình Điều Khiển Chuyển Giao Diện (`js/theme.js`) Chống FOUC
- **Nguyên lý Chống Nhấp Nháy (Anti-FOUC):**
  Script `theme.js` được đặt trực tiếp trong thẻ `<head>` của cả 4 file HTML (`index.html`, `pca.html`, `classification.html`, `discriminant.html`) để đọc giá trị từ `localStorage.getItem('bt2_theme')` và gán thuộc tính `data-theme` lên thẻ `<html>` ngay trước khi trình duyệt dựng khung hình (paint) đầu tiên.
- **Nút Bấm Trực Quan (`#theme-toggle-btn`):**
  Tích hợp tại thanh tiêu đề (`header-nav`), tự động đổi icon FontAwesome giữa `fa-moon` (kèm chữ "Tối") và `fa-sun` (kèm chữ "Sáng"). Có hiệu ứng chuyển tiếp mềm mại 0.25s.

---

## 3. Mở Rộng Toán Học Sâu Sắc & Diễn Đạt Tự Nhiên Dành Cho Người Học Chậm

Được biên soạn theo triết lý sư phạm **"Dành Cho Người Học Chậm"**:
- **Không nhảy cóc bất kỳ phép tính nào**: Từng bước nhân ma trận, đạo hàm riêng, nghịch đảo ma trận hay biến đổi đại số đều được phân rã thành các bước vi mô độc lập ($step\_1, step\_2, \dots$).
- **Diễn giải bằng ngôn ngữ tự nhiên từ tốn**: Đi kèm mỗi công thức là một đoạn văn mộc mạc giải thích: *Tại sao lại xuất hiện số hạng này? Số hạng này đo lường cái gì trong thực tế? Nếu bỏ nó đi thì điều gì sẽ sập?*
- **Ẩn dụ đời thường trực quan**: So sánh ma trận hiệp phương sai với củ khoai tây, ánh xạ không gian với máy ép phẳng bóng chiếu, hàm phân biệt $\delta_k(x)$ với bảng chấm điểm hồ sơ xin việc,...

### 3.1. Phần 1: Principal Component Analysis (PCA)
- **Slide 15 (Quadratic Form Variance)**:
  - Chi tiết hóa từng bước nhân ma trận: Từ vector dữ liệu ban đầu $x_i$, phép chiếu tích vô hướng $z_i = v^T x_i$, bình phương độ lệch $(z_i - \bar{z})^2 = (v^T x_i)(v^T x_i)^T = v^T (x_i x_i^T) v$.
  - Rút thừa số chung $v^T$ ra phía trước và $v$ ra phía sau để đưa về dạng toàn phương $v^T S v$.
  - Ẩn dụ: Coi ma trận $S$ như củ khoai tây méo mó; vector $v$ là cây tăm đâm xuyên qua củ khoai. Độ dài bóng cây tăm chính là $v^T S v$.
- **Slide 16 (Constrained Optimization & Lagrange Multiplier)**:
  - Giải thích vì sao cần ràng buộc $v^T v = 1$: Nếu không khống chế độ dài vector $v$, ta chỉ cần phóng đại $v \to \infty$ thì phương sai $v^T S v \to \infty$ một cách giả tạo vô nghĩa!
  - Thiết lập hàm Lagrange: $\mathcal{L}(v, \lambda) = v^T S v - \lambda (v^T v - 1)$.
  - Đạo hàm ma trận không nhảy bước: Sử dụng công thức vi tích phân ma trận $\nabla_v (v^T S v) = 2Sv$ (do $S$ đối xứng) và $\nabla_v (v^T v) = 2v$. Cho đạo hàm triệt tiêu $\nabla_v \mathcal{L} = 2Sv - 2\lambda v = \mathbf{0} \implies Sv = \lambda v$.
- **Slide 17 (Spectral Decomposition)**:
  - Ghép $p$ phương trình trị riêng lại thành ma trận: $S [v_1, \dots, v_p] = [v_1, \dots, v_p] \text{diag}(\lambda_1, \dots, \lambda_p) \iff SV = V\Lambda$.
  - Nhân phải với $V^T$ (do $V$ trực giao $V V^T = I_p$), thu được dạng phân rã phổ $S = V\Lambda V^T$.
  - Ý nghĩa: Ma trận hiệp phương sai thực chất chỉ là phép xoay tọa độ $V$, phóng to thu nhỏ theo $\Lambda$, rồi xoay ngược lại bằng $V^T$.
- **Slide 18 (Eigenvalue Equals Variance)**:
  - Chứng minh chặt chẽ: $\text{Var}(z_1) = v_1^T S v_1 = v_1^T (\lambda_1 v_1) = \lambda_1 (v_1^T v_1) = \lambda_1 \times 1 = \lambda_1$.
  - Lời giải thích giản dị: Độ lớn của trị riêng $\lambda_1$ chính là lượng thông tin (độ tản mát phương sai) mà trục thành phần chính thứ nhất giữ lại được!
- **Slide 25 (Covariance Diagonalization)**:
  - Biến đổi ma trận hiệp phương sai của dữ liệu mới $Z = X V$:  
    $\Sigma_Z = \frac{1}{n} Z^T Z = \frac{1}{n} (XV)^T (XV) = V^T \left(\frac{1}{n} X^T X\right) V = V^T S V = V^T (V\Lambda V^T) V = I \Lambda I = \Lambda$.
  - Kết luận tự nhiên: Toàn bộ các phần tử ngoài đường chéo bằng 0, nghĩa là các đặc trưng mới hoàn toàn độc lập, triệt tiêu 100% hiện tượng đa cộng tuyến!

### 3.2. Phần 2: Statistical Classification & Bayes Optimal Decision
- **Slide 5 (Vector Xác Suất Hậu Nghiệm)**:
  - Phân tích chi tiết vector phân phối xác suất trên đơn vị Simplex: $p(x) = [P(Y=1|x), \dots, P(Y=K|x)]^T$.
  - Ẩn dụ bảng chẩn đoán bệnh: Thay vì khẳng định 100% bạn bị bệnh gì, bác sĩ đưa ra bảng xác suất: $80\%$ Cảm cúm, $15\%$ Viêm họng, $5\%$ Dị ứng.
- **Slide 9 (Không Gian Phân Vùng & Siêu Phẳng Biên Quyết Định)**:
  - Định nghĩa toán học của tập phân vùng Voronoi-like: $\mathcal{R}_k = \{x \in \mathbb{R}^p \mid P(Y=k|x) \ge P(Y=j|x), \forall j \neq k\}$.
  - Phương trình đường biên: $P(Y=j|x) = P(Y=k|x) \iff \ln \frac{P(Y=j|x)}{P(Y=k|x)} = 0$.
  - Ẩn dụ đường biên giới quốc gia: Nơi hai nước có tầm ảnh hưởng quyền lực ngang nhau $50\% - 50\%$.
- **Slide 13 (Phân Biệt Likelihood vs Posterior & Lời Nguyền Số Chiều)**:
  - Mổ xẻ vì sao không thể trực tiếp ước lượng $P(Y=k|x)$ bằng cách đếm tần suất đơn thuần: Không gian $p$ chiều bị loãng điểm (Curse of Dimensionality).
  - Khái niệm hàm hợp lý Likelihood $P(x|Y=k)$: Gom tất cả bệnh nhân của nhóm $k$ lại rồi đo đạc chiều cao, cân nặng, nhịp tim...
- **Slide 14 (Nguồn Gốc Định Lý Bayes Từ Quy Tắc Nhân)**:
  - Dẫn xuất xuất phát từ xác suất đồng thời: $P(x, Y=k) = P(x|Y=k) P(Y=k) = P(Y=k|x) P(x)$.
  - Chia cả 2 vế cho $P(x)$ để thu được công thức Bayes thần thánh. Không hề có phép màu huyền bí, chỉ là quy tắc đối xứng của xác suất đồng thời!
- **Slide 15 (Công Thức Xác Suất Toàn Phần Dưới Mẫu)**:
  - Mở rộng mẫu số: $P(x) = \sum_{j=1}^K P(x, Y=j) = \sum_{j=1}^K P(x|Y=j) \pi_j$.
  - Bản chất mẫu số đóng vai trò hằng số chuẩn hóa (Normalizing Constant) giúp tổng các xác suất hậu nghiệm cộng lại đúng bằng 1.
- **Slide 16 (Câu Thần Chú Bayesian Mnemonic Mantra)**:
  - $\text{Posterior} = \frac{\text{Likelihood} \times \text{Prior}}{\text{Evidence}}$.
  - Diễn giải từng chữ bằng thực tế: Tiên nghiệm (Prior) là định kiến ban đầu; Likelihood là chứng cứ mới thấy tận mắt; Posterior là nhận thức mới sau khi cập nhật.
- **Slide 17 (Bộ Phân Loại Tối Ưu Bayes & Cực Tiểu Rủi Ro 0-1)**:
  - Thiết lập hàm tổn thất $0-1$: $L(\hat{y}, y) = 1$ nếu đoán sai, $0$ nếu đoán đúng.
  - Tính rủi ro có điều kiện: $R(\hat{y}=k|x) = 1 - P(Y=k|x)$.
  - Để cực tiểu hóa rủi ro, ta buộc phải chọn lớp $k$ có xác suất hậu nghiệm $P(Y=k|x)$ lớn nhất! Đây là giới hạn trên lý thuyết không một mô hình AI nào có thể vượt qua.

### 3.3. Phần 3: Discriminant Analysis (Scatter Matrices, Mahalanobis & QDA/LDA/CDA/GNB)
- **Slide 15 - 24 (Hệ Thống Ma Trận Tán Xạ & Phân Rã ANOVA/MANOVA)**:
  - **Slide 15**: Định nghĩa ma trận tổng bình phương lệch tâm $TSS = \sum_{i=1}^n (x_i - g)(x_i - g)^T = \tilde{X}^T \tilde{X}$.
  - **Slide 16**: Ký hiệu 2 chỉ số $(i, k)$ cho $n_k$ phần tử thuộc lớp $k$.
  - **Slide 17**: Trực giác hình học của Fisher — Hai lực cạnh tranh: Lực 1 đẩy xa các tâm $\|g_j - g_k\| \to \max$, Lực 2 ép chặt nội bộ $\text{Var}(C_k) \to \min$. Tỷ số Rayleigh $J(w) = \frac{w^T B w}{w^T W w}$.
  - **Slide 18**: Tâm cụm lớp $g_k = \frac{1}{n_k} \sum_{i=1}^{n_k} x_{ik}$.
  - **Slide 19**: Ma trận hiệp phương sai nội bộ lớp $W_k = \frac{1}{n_k} \sum_{i=1}^{n_k} (x_{ik} - g_k)(x_{ik} - g_k)^T$.
  - **Slide 20**: Ma trận gộp hiệp phương sai nội bộ $W = \sum_{k=1}^K \frac{n_k}{n} W_k$.
  - **Slide 21**: Trọng tâm toàn thể $g = \sum_{k=1}^K \frac{n_k}{n} g_k$ (bảo toàn khối tâm) và ma trận tâm hóa $H_n = I_n - \frac{1}{n} \mathbf{1}\mathbf{1}^T$.
  - **Slide 22**: Ma trận tán xạ giữa các nhóm $B = \sum_{k=1}^K \frac{n_k}{n} (g_k - g)(g_k - g)^T$.
  - **Slide 23**: Giới hạn hạng (Rank deficiency) của $B$: Do ràng buộc $\sum_{k=1}^K \frac{n_k}{n}(g_k - g) = \mathbf{0}$, hạng của ma trận $B$ bị chặn trên bởi $\min(p, K-1)$. Đây là lý do vì sao LDA chỉ trích xuất được tối đa $K-1$ trục phân biệt!
  - **Slide 24**: Đẳng thức vàng bảo toàn biến thiên $T = B + W$ và chứng minh trực giao qua ma trận chiếu Hat Matrix $H = Y(Y^T Y)^{-1} Y^T$.
- **Slide 42 - 44 (Khoảng Cách Mahalanobis)**:
  - **Slide 42**: Công thức $d_M^2(x, g_k) = (x - g_k)^T \Sigma_k^{-1} (x - g_k)$. Giải thích vì sao khoảng cách Euclid $(x - g_k)^T (x - g_k)$ thất bại thảm hại khi dữ liệu phân bố dẹt, kéo dài theo đường chéo.
  - **Slide 43**: Phân rã Cholesky $\Sigma = L L^T$ và phép biến đổi cầu hóa (Whitening transformation) biến elip xiên thành hình cầu tròn trịa bán kính 1.
  - **Slide 44**: Mặt đẳng mức elip (Isocontour Ellipsoid) của phân bố Gaussian nhiều chiều.
- **Slide 48 - 58 (Mô Hình Phân Biệt Phân Bố Gaussian: QDA, LDA, CDA & GNB)**:
  - **Slide 48**: Hàm mật độ phân bố chuẩn đa biến $f_k(x) = \frac{1}{(2\pi)^{p/2} |\Sigma_k|^{1/2}} \exp\left(-\frac{1}{2} (x-\mu_k)^T \Sigma_k^{-1} (x-\mu_k)\right)$. Phân tích từng số hạng: Mẫu số là thể tích cái chuông, hàm mũ là khoảng cách rơi tự do từ đỉnh chuông.
  - **Slide 49**: Dẫn xuất logarithm hàm phân biệt QDA $\delta_k(x) = -\frac{1}{2}\ln|\Sigma_k| - \frac{1}{2}(x-\mu_k)^T\Sigma_k^{-1}(x-\mu_k) + \ln\pi_k$.
  - **Slide 50**: Phân tích số lượng tham số khổng lồ của QDA: $K \times \frac{p(p+1)}{2}$. Cảnh báo nguy cơ Overfitting và ma trận bị suy biến khi $n_k < p$.
  - **Slide 51**: Khái niệm giả định đồng phương sai (Homoscedasticity) $\Sigma_1 = \dots = \Sigma_K = \Sigma$.
  - **Slide 52**: Dẫn xuất đại số LDA: Triệt tiêu số hạng bậc hai $x^T \Sigma^{-1} x$ ở cả hai vế, làm phẳng hàm phân biệt thành tuyến tính bậc nhất:  
    $\delta_k(x) = x^T \Sigma^{-1} \mu_k - \frac{1}{2}\mu_k^T \Sigma^{-1} \mu_k + \ln\pi_k$.
  - **Slide 53**: Vector hệ số góc siêu phẳng $w_k = \Sigma^{-1}\mu_k$ và hệ số chặn $b_k$.
  - **Slide 54**: Classical Discriminant Analysis (CDA) — Khi các lớp có xác suất tiên nghiệm đều nhau $\pi_k = 1/K$, số hạng $\ln\pi_k$ triệt tiêu hoàn toàn, biến việc phân loại thành so sánh khoảng cách Mahalanobis thuần túy tới các tâm.
  - **Slide 55**: Định nghĩa và cấu trúc phân tích thành phần phân biệt Fisher (Canonical Variates): Giải bài toán trị riêng tổng quát $B v = \lambda W v$.
  - **Slide 56**: Trực quan hóa hình chiếu 1D/2D tối ưu của LDA.
  - **Slide 57**: Gaussian Naive Bayes — Ép toàn bộ các phần tử ngoài đường chéo bằng 0 ($\text{Cov}(X_i, X_j) = 0$). Hàm phân biệt phân rã thành tổng các log-chuông 1 chiều độc lập: $\delta_k(x) = -\frac{1}{2}\sum_{j=1}^p \left[\ln(2\pi\sigma_{kj}^2) + \frac{(x_j - \mu_{kj})^2}{\sigma_{kj}^2}\right] + \ln\pi_k$.
  - **Slide 58**: Bảng đối chiếu 1-1 toàn diện giữa QDA vs LDA vs CDA vs Gaussian Naive Bayes trên 6 tiêu chí; Phân tích đánh đổi Bias-Variance ($E[(y-\hat{f})^2] = \text{Bias}^2 + \text{Var} + \sigma^2$); Cây quyết định chọn thuật toán thực chiến và 3 luận điểm vàng viết trong phần Nhận xét notebook BT2.

---

## 4. Bảng Đối Chiếu 1-1 Nâng Cấp Slides

```
========================================================================================================
Mô đun        Slide mục tiêu              Số bước toán học           Điểm sáng sư phạm nổi bật
========================================================================================================
PCA           Slide 15, 16, 17, 18, 25    3 - 6 bước / slide         Toàn phương v^T S v, Nhân tử Lagrange,
                                                                     Phân rã phổ SV=VΛ, Trị riêng = Phương sai,
                                                                     Đường chéo hóa triệt tiêu đa cộng tuyến.
--------------------------------------------------------------------------------------------------------
Classification Slide 5, 9, 13, 14, 15,     3 - 5 bước / slide         Simplex hậu nghiệm, Ranh giới phân vùng,
               16, 17                                                 Nghịch lý số chiều, Dẫn xuất quy tắc nhân,
                                                                     Mẫu số chuẩn hóa, Mnemonic, Rủi ro Bayes 0-1.
--------------------------------------------------------------------------------------------------------
Discriminant  Slide 15 - 24               3 - 5 bước / slide         TSS ma trận tịnh tiến, Tỷ số Rayleigh,
                                                                     Bảo toàn khối tâm, BSS giới hạn hạng K-1,
                                                                     Đẳng thức T = B + W qua Hat Matrix.
--------------------------------------------------------------------------------------------------------
Discriminant  Slide 42 - 44               3 - 4 bước / slide         Khoảng cách Mahalanobis, Cầu hóa Cholesky,
                                                                     Mặt đẳng mức siêu elip trong không gian R^p.
--------------------------------------------------------------------------------------------------------
Discriminant  Slide 48 - 58               3 - 5 bước / slide         Giải phẫu chuông Gaussian, Dẫn xuất QDA,
                                                                     Triệt tiêu x^T Σ^-1 x ra LDA, CDA cự ly,
                                                                     Gaussian Naive Bayes độc lập, So sánh 1-1,
                                                                     Cây quyết định & Khung nhận xét thực chiến.
========================================================================================================
```

---

## 5. Kết Quả Kiểm Thử Hệ Thống (Verification Logs)

Đã chạy kiểm thử tự động với tập lệnh `docs/ai/verify_all.py` sử dụng trình thông dịch `.venv\Scripts\python.exe`:

```
================ STARTING SYSTEM VERIFICATION ================
[PASS] pca-data.js: All 5 target slides verified with deep math & slow-learner sections! (Total slides in file: 26)
[PASS] classification-data.js: All 7 target slides verified with deep math & slow-learner sections! (Total slides in file: 17)
[PASS] discriminant-data.js: All 24 target slides verified with deep math & slow-learner sections! (Total slides in file: 58)
[PASS] index.html: Table badges verified in 'Bảng Độc Quyền'
[PASS] All 4 HTML pages verified with theme integration!
[PASS] css/main.css: Dedicated Dark Mode palette tokens verified!
================ ALL CHECKS PASSED PERFECTLY ================
```

---

## 6. Khắc Phục Lỗi Tràn Màn Hình & Che Lấp Chữ (Overflow & Sticky Overlay Fix)

### 6.1. Triệu Chứng & Nguyên Nhân Kỹ Thuật
1. **Lỗi Tràn Màn Hình (Horizontal Overflow)**:
   - Các slide sau khi nâng cấp toán học có các biểu thức ma trận, phân rã trị riêng, và bảng đối chiếu (Slide 58) có độ rộng tự nhiên từ 800px đến 1100px.
   - Do `.main-content` (Flex item) và `.slide-card-body` (CSS Grid `1fr`) thiếu ràng buộc `min-width: 0`, trình duyệt mặc định áp dụng `min-width: auto` (`min-content`). Điều này khiến cả khung trang web bị giãn to thành >1900px, đẩy toàn bộ nội dung tràn khỏi cạnh phải màn hình.
2. **Lỗi Đè Chữ Khi Cuộn (Sticky Overlay Bug)**:
   - Khối ảnh slide `.slide-image-wrapper` được gán `position: sticky; top: calc(var(--header-height) + 24px);`.
   - Khi ở bố cục màn hình vừa/nhỏ (<= 1360px), ảnh nằm trên chữ. Khi người dùng cuộn xuống dưới để đọc các bước giải thích dài 2000px, ảnh slide bị giữ chặt ở đỉnh màn hình và **đè bẹp lên toàn bộ văn bản đang cuộn qua**, khiến người học hoàn toàn không đọc được.

### 6.2. Bộ Giải Pháp Toàn Diện Đã Áp Dụng
- **Chặn đứng tràn ngang**:
  - `html, body`: `width: 100%; max-width: 100vw; overflow-x: hidden;`.
  - `.layout-wrapper`: `min-width: 0; max-width: 100%; overflow-x: clip;`.
  - `.main-content`: `flex: 1 1 0%; min-width: 0; max-width: calc(100% - var(--sidebar-width)); overflow-x: hidden;`.
  - `.slide-card`: `min-width: 0; width: 100%; max-width: 100%; overflow: hidden;`.
  - `.slide-card-body`: Sử dụng `grid-template-columns: minmax(320px, 390px) minmax(0, 1fr)`.
- **Triệt tiêu hoàn toàn lỗi đè chữ**:
  - Trong chế độ 1 cột (màn hình <= 1360px hoặc khi bật chế độ đọc toàn chiều rộng): Ép buộc `.slide-image-wrapper` mang `position: relative !important; top: auto !important; max-width: 680px; margin: 0 auto;`. Ảnh slide cuộn tự nhiên cùng trang, **không bao giờ che lấp chữ**.
  - Chỉ sticky khi màn hình cực rộng (> 1360px) VÀ chiều cao viewport lớn (>= 850px).
- **Trải nghiệm cuộn mượt cho công thức dài**:
  - `.katex-display`: `max-width: 100% !important; overflow-x: auto !important; overflow-y: hidden !important;`.
  - Bổ sung thanh cuộn mini tinh tế (height 5-6px) cho `.math-latex-container` và `.katex-display`.
  - Tự động hiển thị nhãn gợi ý `.math-scroll-hint` (`Cuộn ngang để xem đầy đủ biểu thức`) khi bước giải chứa bảng hoặc biểu thức dài.
  - Bổ sung `word-break: break-word` cho mọi vùng văn bản giải thích.
- **Nút Chuyển Đổi Bố Cục Linh Hoạt (`#layout-toggle-btn`)**:
  - Tích hợp nút **"Bố cục: 2 Cột / 1 Cột"** ngay trên thanh tiêu đề của [pca.html](file:///E:/UIT/Courses/CSS229%20-%20Machine%20Learnig_Theory%20and%20Algorithms/BT2_Gaussian-Naive_Bayes-LDA-QDA-classifiers/view/pca.html), [classification.html](file:///E:/UIT/Courses/CSS229%20-%20Machine%20Learnig_Theory%20and%20Algorithms/BT2_Gaussian-Naive_Bayes-LDA-QDA-classifiers/view/classification.html), [discriminant.html](file:///E:/UIT/Courses/CSS229%20-%20Machine%20Learnig_Theory%20and%20Algorithms/BT2_Gaussian-Naive_Bayes-LDA-QDA-classifiers/view/discriminant.html).
  - Cho phép người học chuyển sang chế độ 1 cột toàn chiều rộng (Full-Width Reading Mode) bất kỳ lúc nào để có không gian đọc công thức toán học và giải thích chi tiết thoải mái, thoáng đãng nhất.

---

## 7. Khắc Phục Lỗi Thanh Sidebar Bị Mất Khi Cuộn Xuống (Fixed Sidebar Upgrade)

### 7.1. Nguyên Nhân Kỹ Thuật
- `sidebar` ban đầu được định nghĩa với `position: sticky; top: var(--header-height);`.
- Khi các container cha (`html`, `body` hoặc `.layout-wrapper`) được gán `overflow-x: hidden` hoặc `overflow-x: clip` để chống tràn ngang, trình duyệt tự động thiết lập một clipping context cục bộ.
- Do đó, khi người dùng cuộn trang web xuống dưới, `sidebar` không bám theo cửa sổ trình duyệt (viewport) mà bị cuốn trôi thẳng lên trên và biến mất khỏi tầm mắt người học.

### 7.2. Giải Pháp Triển Khai
- Chuyển đổi hoàn toàn `sidebar` sang kiến trúc **Fixed Sidebar**:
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
- Định vị vùng nội dung bài giảng song hành thông qua `margin-left: var(--sidebar-width)` trên `.layout-wrapper .main-content`:
  ```css
  .layout-wrapper .main-content {
    flex: 1 1 0%;
    min-width: 0;
    margin-left: var(--sidebar-width);
    width: calc(100% - var(--sidebar-width));
    max-width: calc(100% - var(--sidebar-width));
    padding: 32px 36px;
    box-sizing: border-box;
    overflow-x: hidden;
  }
  ```
- **Kết quả**:
  - Khi cuộn trang web xuống bất kỳ độ sâu nào (kể cả slide 58), thanh sidebar bên trái luôn **đứng yên cố định 100%**, người học có thể tra cứu, nhấn chuyển slide hoặc theo dõi tiến độ ScrollSpy liên tục.
  - Vùng nội dung bài giảng bên phải cuộn độc lập mượt mà, không bị che khuất và không bao giờ tràn màn hình.

---

## 8. Khắc Phục Lỗi Thanh Header Bị Mất Khi Cuộn Xuống (Fixed Header Upgrade)

### 8.1. Nguyên Nhân Kỹ Thuật
- `.app-header` ban đầu được định nghĩa với `position: sticky; top: 0;`.
- Giống như trường hợp của Sidebar, `position: sticky` trên bất kỳ phần tử con trực tiếp nào của `body` sẽ bị vô hiệu hóa khi `body` hoặc `html` mang thuộc tính `overflow-x: hidden`. Trình duyệt ngắt liên kết bám dính của header với viewport, khiến header bị cuốn trôi lên trên khi trang web cuộn xuống.

### 8.2. Giải Pháp Triển Khai
- **Chuyển `.app-header` sang `position: fixed`**:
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
- **Bù trừ khoảng cách đỉnh với `padding-top: var(--header-height)` trên `body`**:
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
- **Hệ thống phân tầng hiển thị `z-index`**:
  - Thanh tiến trình đọc `#reading-progress`: `z-index: 10001` (đỉnh cao nhất).
  - Thanh tiêu đề `.app-header`: `z-index: 1000` (cố định trên cùng).
  - Thanh danh mục `.sidebar`: `z-index: 900` (cố định bên trái, xuất phát ngay dưới header ở `top: 72px`).
  - Toàn bộ nội dung bài giảng trôi mượt mà phía dưới, **cả Header và Sidebar luôn cố định 100% trên màn hình**.

---

## 9. Tinh Gọn Nút Chuyển Đổi Bố Cục Sang Icon-Only (`#layout-toggle-btn`)

### 9.1. Vấn Đề Gốc
- Nút chuyển đổi bố cục trước đó hiển thị text dài (`"1 Cột (Toàn Rộng)"` / `"2 Cột (Song Song)"`) chèn ép không gian của thanh điều hướng, khiến 3 tab chuyển trang chuyên đề (`1. PCA`, `2. Classification`, `3. Discriminant`) bị co dúm và vỡ hàng trên các màn hình laptop.

### 9.2. Giải Pháp Triển Khai
- **Chuyển sang nút Icon tròn Compact `38px x 38px`**:
  - Loại bỏ hoàn toàn text hiển thị bên trong nút, chỉ giữ lại icon trực quan.
  - Chế độ 2 Cột: Hiển thị icon `fa-table-columns` kèm tooltip `title="Đang xem 2 Cột song song. Nhấn để chuyển sang 1 Cột toàn chiều rộng"`.
  - Chế độ 1 Cột: Tự động đổi sang icon `fa-file-lines` kèm tooltip `title="Đang xem 1 Cột toàn chiều rộng. Nhấn để chuyển sang 2 Cột song song"`.
  - Giải phóng hoàn toàn diện tích cho thanh Header, giúp 3 nút chuyển trang hiển thị thoáng đãng, sắc nét và ngay ngắn 100%.
---

## 10. Khắc Phục Lỗi Hiển Thị LaTeX Trên Slide 15 (Discriminant) & Kiểm Tra Toàn Diện 100% Công Thức Toán Học

### 10.1. Nguyên Nhân Gốc Trên Slide 15
- Trong `discriminant-data.js` Slide 15 Bước 3:
  ```latex
  \begin{bmatrix} s_1^2 & s_{12} & \dots & s_{1p} \\ s_{21} & s_2^2 & \dots & s_{2p} \\ \vdots & \vdots & \ddots & \vdots \\ s_{p1} & s_{p2} & \dots & s_p^2 \ end{bmatrix}
  ```
- Dấu cách nằm giữa `\` và `end{bmatrix}` (`\ end{bmatrix}`) khiến KaTeX không nhận diện được thẻ đóng môi trường ma trận, dẫn đến lỗi cú pháp nghiêm trọng làm hỏng việc render của cả khối.

### 10.2. Giải Pháp Triển Khai
1. **Sửa lỗi chính xác Slide 15 Bước 3**:
   - Thay `\ end{bmatrix}` bằng `\end{bmatrix}`.
   - Kết quả: Bước 3 render thành công ma trận hiệp phương sai mẫu $V \in \mathbb{R}^{p \times p}$ kích thước đầy đủ với độ dài chuỗi HTML KaTeX lên tới 17,928 ký tự.
2. **Kiểm tra toán học toàn diện tự động (KaTeX Engine Audit)**:
   - Viết công cụ `docs/ai/audit_all_math.js` gọi trực tiếp bộ thư viện KaTeX để parse và render thực tế toàn bộ 1,657 công thức (cả block LaTeX lẫn inline `$...$`) qua tất cả các slide của:
     - `pca-data.js`
     - `classification-data.js`
     - `discriminant-data.js`
     - Cả 4 trang HTML (`index.html`, `pca.html`, `classification.html`, `discriminant.html`).
3. **Chuẩn hóa các lỗi cú pháp escape phát hiện được**:
   - Chuẩn hóa toàn bộ các ký tự `\a\arg\max` thành `\arg\max`.
   - Chuẩn hóa các biến bọc lồng dấu `$` (`$\hat{\Sigma}_k$`, `|\Sigma_k|^{1/2}`, `\Sigma_k^{-1}`, `d_{\Sigma_k}^2`, `\mathcal{N}(\mu_k, \Sigma_k)`).
   - Đảm bảo tính hợp lệ 100% của cấu trúc JSON và ký tự escape `\\` trong JavaScript data files.

### 10.3. Kết Quả Xác Nhận (Verification Summary)
- **Tổng số công thức toán học đã kiểm tra**: **1,657 công thức**.
- **Tổng số lỗi còn lại**: **0 lỗi (Zero Errors)**.
- Slide 15 và toàn bộ các slide trên cả 3 chuyên đề đều hiển thị công thức toán học sắc nét, mượt mà và chuẩn mực sư phạm.


