window.ML_MODULES.push({
  id: "s01_intro",
  order: 1,
  code: "MOD 01 · INTRO",
  title: "Nhập môn Thuật toán & Lý thuyết Học máy",
  sourceFile: "01-Introduction.pdf",
  examRef: "Nền tảng toàn môn",
  sheets: [
    {
      title: "1. Bản chất Học máy, Ba Nhánh Học & Quy trình Xây dựng Hệ thống ML",
      slideRange: "Slide 1–16, 45",
      html: String.raw`
        <div class="grid-60-40">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>1.1. Định nghĩa Machine Learning (Tom Mitchell), Inductive Bias &amp; Thống kê</h3>
              <ul>
                <li><strong>Định nghĩa kinh điển (Tom Mitchell, Slide 2):</strong> Một chương trình máy tính được gọi là <em>học</em> từ <strong>kinh nghiệm $E$</strong> (Experience) đối với một lớp <strong>nhiệm vụ $T$</strong> (Task) và <strong>thước đo hiệu năng $P$</strong> (Performance), nếu hiệu năng của nó trên $T$ (đo bởi $P$) <strong>cải thiện theo $E$</strong>.</li>
                <li><strong>Mô hình hóa toán học &amp; Inductive Bias (Slide 3–4):</strong> Tìm hàm giả thuyết $f_{\boldsymbol{\theta}}$ có tham số $\boldsymbol{\theta}$ và <strong>thiên kiến quy nạp $b$</strong> (<em>inductive bias</em> — giả định về cấu trúc mô hình như cây quyết định, mạng neural, KNN, SVM, phân phối $X \sim \mathcal{N}(\mu, \sigma)$, siêu tham số hoặc tri thức chuyển giao $f_1, f_2, \dots \Rightarrow f_{\text{new}}$) sao cho sai số $\mathcal{E}$ nhỏ nhất:
                  $$\hat{\boldsymbol{\theta}}, \hat{b} = \arg\min_{\boldsymbol{\theta}, b} \mathcal{E}\big(f_{\boldsymbol{\theta}, b}(X)\big)$$
                </li>
                <li><strong>Học máy vs. Thống kê (Breiman, 2001 — Slide 5):</strong> Cả hai đều dự đoán đầu ra $y$ từ $x$ do tự nhiên sinh ra. <em>Thống kê</em> giả định mô hình tường minh để con người hiểu thế giới (linear/logistic/Cox); <em>Học máy</em> coi quá trình sinh dữ liệu là ẩn (unknown) và ưu tiên tự động hóa dự đoán chính xác (decision trees, neural nets).</li>
              </ul>
              <div class="callout callout-intuition" style="margin-top:2px;">
                <span class="callout-title">💡 Giải thích "Dành cho người học chậm": Cho cá, Dạy câu cá &amp; Thèm ăn cá (Littman)</span>
                (1) <strong>Lập trình truyền thống:</strong> Cho con người một con cá — lập trình viên tự viết luật <code>if-else</code> cố định.
                (2) <strong>Học có giám sát ($T, E, P$):</strong> Dạy cách câu cá qua hàng ngàn ví dụ mẫu có đáp án ($E$: bộ bài tập có lời giải, $T$: phân loại/dự đoán, $P$: tỷ lệ đúng).
                (3) <strong>Học tăng cường:</strong> Tạo động lực "thèm cá" (hàm thưởng), tác tử tự thử–sai để tìm cách bắt cá kể cả khi môi trường thay đổi!
              </div>
            </div>

            <div class="card">
              <h3>1.2. Phân loại Ba Nhánh Học máy Chính (Slide 6–14)</h3>
              <table class="compact-table" style="font-size:8.1pt;">
                <thead>
                  <tr>
                    <th style="width:22%;">Nhánh học máy</th>
                    <th style="width:39%;">Dữ liệu &amp; Cơ chế học</th>
                    <th style="width:39%;">Bài toán tiêu biểu &amp; Lưu ý</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Supervised Learning</strong><br/><em>(Học có giám sát)</em></td>
                    <td>Có cặp đầu vào–nhãn $\mathcal{D} = \{(\mathbf{x}_n, y_n)\}_{n=1}^N$. Học ánh xạ $f_{\boldsymbol{\theta}}: \mathbf{x} \mapsto \hat{y}$.</td>
                    <td><strong>Classification</strong> (nhãn rời rạc), <strong>Regression</strong> (số thực liên tục), <strong>Structured Prediction</strong> (nhận dạng chữ, chú thích ảnh).</td>
                  </tr>
                  <tr>
                    <td><strong>Unsupervised Learning</strong><br/><em>(Học không giám sát)</em></td>
                    <td>Chỉ có dữ liệu đầu vào $\mathcal{D} = \{\mathbf{x}_n\}_{n=1}^N$, <strong>không có nhãn $y_n$</strong>; tự khám phá cấu trúc ẩn.</td>
                    <td><strong>Clustering</strong> (gom cụm tương đồng như K-Means) &amp; <strong>Dimensionality Reduction</strong> (nén chiều như PCA, LLE — đặc trưng mới <em>mất</em> nghĩa gốc, khác Feature Selection).</td>
                  </tr>
                  <tr>
                    <td><strong>Reinforcement Learning</strong><br/><em>(Học tăng cường)</em></td>
                    <td><strong>Agent</strong> tương tác với <strong>Environment</strong>: quan sát trạng thái $s$, chọn hành động $a = \pi(s)$ (policy), nhận thưởng <strong>Reward</strong>.</td>
                    <td>Tìm chuỗi hành động tối ưu hóa tổng thưởng dài hạn qua khám phá (Cờ vua, Cờ vây). Tín hiệu phản hồi thưa thớt hơn Supervised.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <figure class="slide-fig compact">
              <img src="assets/slides/s01_intro_p014.png" alt="Slide 14: Chiếc bánh Yann LeCun về 3 nhánh Học máy" />
              <figcaption>Slide 14 (Yann LeCun, NIPS 2016): Unsupervised là phần cốt bánh (hàng triệu bit/mẫu), Supervised là lớp kem phủ, Pure RL là quả cherry trên cùng.</figcaption>
            </figure>

            <div class="card" style="flex:1;">
              <h3>1.3. Quy trình Xây dựng Hệ thống ML: 3 Trụ cột &amp; Chia 3 Tập</h3>
              <ul>
                <li><strong>Công thức nền tảng (Slide 15):</strong> $\text{Learning} = \text{Representation} + \text{Evaluation} + \text{Optimization}$:
                  <ol style="padding-left:14px; margin-top:2px;">
                    <li><strong>Representation (Biểu diễn):</strong> Chọn ngôn ngữ hình thức cho mô hình $f_{\boldsymbol{\theta}}$ $\implies$ xác định <strong>không gian giả thuyết</strong> (<em>hypothesis space</em> $\mathcal{H}$, vd cây quyết định, mạng neural).</li>
                    <li><strong>Evaluation (Đánh giá):</strong> Dùng hàm mục tiêu / hàm mất mát $\mathcal{L}(f_{\boldsymbol{\theta}})$ đo sai khác giữa dự đoán và nhãn thật để phân biệt giả thuyết tốt–xấu.</li>
                    <li><strong>Optimization (Tối ưu hóa):</strong> Tìm kiếm hiệu quả trong $\mathcal{H}$ để cập nhật $\boldsymbol{\theta}$ (xuất phát từ giả thuyết đơn giản rồi mở rộng, hoặc tinh chỉnh dần tham số).</li>
                  </ol>
                </li>
                <li><strong>Quy trình phân chia dữ liệu chuẩn 3 tập (Slide 45):</strong>
                  <ul>
                    <li><strong>Training set ($\mathcal{D}_{\text{train}}$):</strong> Dùng để khớp mô hình (ước lượng tham số $\boldsymbol{\theta}$).</li>
                    <li><strong>Validation set ($\mathcal{D}_{\text{val}}$):</strong> Dùng để <strong>chọn mô hình</strong> &amp; chỉnh siêu tham số (bậc đa thức $D$, độ sâu cây, hệ số regularization).</li>
                    <li><strong>Test set ($\mathcal{D}_{\text{test}}$):</strong> Chỉ dùng <strong>một lần cuối</strong> để ước lượng hiệu năng tương lai (population risk). <em>Tuyệt đối không dùng tập Test để train hay chọn mô hình!</em></li>
                  </ul>
                </li>
              </ul>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "2. Khái niệm Nền tảng: Features, Labels, Hypothesis, ERM Loss & Generalization",
      slideRange: "Slide 17–46",
      html: String.raw`
        <div class="grid-60-40">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>2.1. Khái niệm Nền tảng, Classification vs. Regression &amp; Biểu diễn Dữ liệu</h3>
              <ul>
                <li><strong>Từ điển thuật ngữ (Slide 16–20):</strong> Đầu vào $\mathbf{x} \in \mathcal{X}$ gọi là <strong>features / predictors</strong> (đặc trưng); đầu ra $y \in \mathcal{Y}$ là <strong>label / target / response</strong> (nhãn). Tập $N$ mẫu với $D$ đặc trưng lưu dưới dạng <strong>Design Matrix</strong> kích thước $N \times D$ (vd Iris: $150 \times 4$; ảnh màu RGB $D_1 \times D_2$ có $D = 3 \times D_1 \times D_2$). Hàm $f(\mathbf{x}; \boldsymbol{\theta})$ là một <strong>hypothesis</strong> (giả thuyết).</li>
                <li><strong>Classification vs. Regression (Slide 8–9, 17–34):</strong>
                  <ul>
                    <li><strong>Classification:</strong> $y \in \{1, \dots, C\}$ (nhãn rời rạc, không thứ tự; nhị phân: $y \in \{0,1\}$ hoặc $\{+1,-1\}$). Bộ phân lớp tạo ra <strong>decision boundary / surface</strong> (biên quyết định) chia không gian (vd Decision Tree chia bằng chuỗi ngưỡng $\boldsymbol{\theta} = (\text{feature}, \text{threshold})$).</li>
                    <li><strong>Regression:</strong> Dự đoán giá trị thực liên tục $y \in \mathbb{R}$. <em>Simple/Multiple Linear Regression:</em> $f(\mathbf{x}; \boldsymbol{\theta}) = b + \mathbf{w}^\top\mathbf{x}$. <em>Polynomial Regression bậc $D$:</em> $f(x; \mathbf{w}) = \mathbf{w}^\top\boldsymbol{\phi}(x)$ với $\boldsymbol{\phi}(x) = [1, x, x^2, \dots, x^D]^\top$ — <strong>phi tuyến theo $x$ nhưng vẫn tuyến tính theo tham số $\mathbf{w}$</strong>!</li>
                  </ul>
                </li>
                <li><strong>Feature Engineering vs. Deep Learning (Slide 35–41):</strong> Dữ liệu bảng thường cần con người biến đổi $\boldsymbol{\phi}(\mathbf{x})$ thủ công (chọn đặc trưng, giảm chiều, chuẩn hóa). Với ảnh/văn bản, <strong>Deep Neural Networks</strong> tự học bộ trích xuất đặc trưng $\boldsymbol{\phi}(\mathbf{x}; \mathbf{V})$ qua $L$ tầng hàm lồng nhau $f(\mathbf{x}; \mathbf{w}, \mathbf{V}) = \mathbf{w}^\top \boldsymbol{\phi}(\mathbf{x}; \mathbf{V}) = f_L(f_{L-1}(\dots f_1(\mathbf{x})\dots))$ (như CNN cho ảnh, RNN cho chuỗi).</li>
              </ul>
            </div>

            <div class="card">
              <h3>2.2. Hàm Mất mát (Loss) &amp; Empirical Risk Minimization (ERM, Slide 24–28)</h3>
              <div class="formula-box">
                $$\hat{\boldsymbol{\theta}} = \arg\min_{\boldsymbol{\theta}} \mathcal{L}(\boldsymbol{\theta}; \mathcal{D}_{\text{train}}) = \arg\min_{\boldsymbol{\theta}} \frac{1}{N}\sum_{n=1}^N \ell\big(y_n, f(\mathbf{x}_n; \boldsymbol{\theta})\big)$$
              </div>
              <ul>
                <li><strong>Classification — Zero-One Loss:</strong> $\ell_{01}(y, \hat{y}) = \mathbb{I}(y \neq \hat{y})$ cho <em>misclassification rate</em> (coi mọi lỗi như nhau). Khi hậu quả sai khác nhau (vd nhầm hoa <em>Virginica</em> độc thành ăn được bị phạt $10$ thay vì $1$), dùng <strong>Asymmetric Loss</strong> $\ell(y, \hat{y})$.</li>
                <li><strong>Regression — Quadratic ($\ell_2$) Loss &amp; MSE:</strong> Không dùng $\ell_{01}$ vì số thực hiếm khi trùng khít. Dùng $\ell_2(y, \hat{y}) = (y - \hat{y})^2$ để phạt nặng phần dư lớn $y - \hat{y}$, cho rủi ro thực nghiệm là $\mathrm{MSE}(\boldsymbol{\theta}) = \frac{1}{N}\sum_{n=1}^N (y_n - f(\mathbf{x}_n; \boldsymbol{\theta}))^2$.</li>
              </ul>
            </div>

            <div class="card">
              <h3>2.3. Generalization, Overfitting, Underfitting &amp; No Free Lunch (Slide 42–46)</h3>
              <ul>
                <li><strong>Population Risk &amp; Generalization Gap:</strong> Mục tiêu thật là tối thiểu hóa kỳ vọng lỗi trên phân phối ẩn $p^*(\mathbf{x}, y)$: $\mathcal{L}(\boldsymbol{\theta}; p^*) = \mathbb{E}_{p^*(\mathbf{x},y)}[\ell(y, f(\mathbf{x}; \boldsymbol{\theta}))]$ (xấp xỉ bằng $\mathcal{L}(\boldsymbol{\theta}; \mathcal{D}_{\text{test}})$). Độ chênh $\mathcal{L}(\boldsymbol{\theta}; p^*) - \mathcal{L}(\boldsymbol{\theta}; \mathcal{D}_{\text{train}})$ gọi là <strong>generalization gap</strong>.</li>
                <li><strong>Đường cong chữ U:</strong> Mô hình quá đơn giản ($D=1$) bị <strong>underfitting</strong> (lỗi train và test đều cao). Tăng bậc đến $D = N - 1$ sẽ nội suy hoàn hảo ($\mathrm{MSE}_{\text{train}} = 0$) nhưng lỗi test tăng vọt — đó là <strong>overfitting</strong> (generalization gap lớn).</li>
                <li><strong>No Free Lunch Theorem (George Box):</strong> <em>"Mọi mô hình đều sai, nhưng một số mô hình hữu ích."</em> Không có mô hình tốt nhất cho mọi bài toán; thiên kiến quy nạp hợp miền này có thể tệ ở miền khác — cần tri thức miền và kỹ thuật chọn mô hình.</li>
              </ul>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <figure class="slide-fig compact">
              <img src="assets/slides/s01_intro_p021.png" alt="Slide 21: Cây quyết định và bề mặt quyết định trên tập Iris" />
              <figcaption>Slide 21: Decision Tree (a) và bề mặt quyết định 2D (b) phân tách 3 loài hoa Iris theo 2 ngưỡng chiều dài/rộng cánh hoa.</figcaption>
            </figure>

            <figure class="slide-fig compact">
              <img src="assets/slides/s01_intro_p032.png" alt="Slide 32: Hồi quy đa thức bậc 2, 14, 20 và đường cong chữ U Train vs Test MSE" />
              <figcaption>Slide 32: Đa thức bậc 2 vừa khít; bậc 14 &amp; 20 dao động dữ dội (overfitting); đồ thị (d) minh họa lỗi Test tạo hình chữ U.</figcaption>
            </figure>

            <div class="callout callout-intuition" style="flex:1; display:flex; flex-direction:column; justify-content:space-between;">
              <div>
                <span class="callout-title">💡 Giải thích "Dành cho người học chậm": Học vẹt (ERM = 0) vs. Khả năng Tổng quát hóa</span>
                Tưởng tượng sinh viên học thuộc lòng 100 đề cương cũ (<strong>ERM = 0</strong> trên tập Train). Khi đi thi gặp đề mới (tập Test từ $p^*$), người <em>học vẹt</em> (<strong>Overfitting</strong>) làm sai hàng loạt; người chỉ đọc lướt mục lục (<strong>Underfitting</strong>) cũng rớt; chỉ người nắm đúng quy luật cốt lõi (độ phức tạp vừa phải tại đáy chữ U của tập <strong>Validation</strong>) mới đạt điểm cao trên dữ liệu chưa từng thấy (<strong>Generalization</strong>).
              </div>
              <div style="margin-top:4px; font-size:8pt; color:#78350f; border-top:1px dashed #10b981; padding-top:4px;">
                <strong>🎯 Móc nối Đề thi:</strong> Nền tảng này là gốc của <strong>Câu 7–8</strong> (tăng bậc đa thức trị underfitting; vẫn tuyến tính theo $\mathbf{w}$), <strong>Câu 14</strong> (chọn mô hình bằng Validation, cấm đụng Test) và toàn bộ chuỗi bài toán Regression/Classification/RL phía sau.
              </div>
            </div>
          </div>
        </div>
      `
    }
  ]
});
