window.ML_MODULES.push({
  id: "s08_classification",
  order: 8,
  code: "MOD 08 · CLASSIFICATION",
  title: "Tổng quan Phân lớp & Bayes Decision Theory",
  sourceFile: "CS2229_Classification.pdf",
  examRef: "Câu 16–20",
  sheets: [
    {
      title: "1. Bài toán Phân lớp, Mô hình Xác suất & Miền Quyết định",
      slideRange: "Slide 1–10",
      html: String.raw`
        <div class="grid-60-40">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>1.1. Định nghĩa Bài toán Phân lớp (Classification)</h3>
              <ul>
                <li><strong>Vị trí trong Học máy (Slide 2):</strong> Thuộc nhóm <strong>Học có giám sát (Supervised / Predictive)</strong> với biến đầu ra là <strong>biến định tính rời rạc (Categorical)</strong> — đối lập với <em>Hồi quy (Regression)</em> dự đoán biến liên tục.</li>
                <li><strong>Mục tiêu cốt lõi:</strong> Nhận vector đặc trưng đầu vào $\mathbf{x} = [x_1, \dots, x_p]^\top \in \mathbb{R}^p$ và gán vào một trong $K$ lớp rời rạc $C_1, C_2, \dots, C_K$ (với $y \in \{1, \dots, K\}$).</li>
                <li><strong>Giả định rời nhau (Disjoint):</strong> Các lớp không giao nhau — mỗi đối tượng chỉ thuộc về <strong>duy nhất một lớp</strong>.</li>
                <li><strong>Ví dụ Tín dụng (Credit Scoring, Slide 3 &amp; 6–8):</strong> Từ $p$ thuộc tính (Tuổi, Thu nhập, Nơi ở, Nợ...), gán nhãn <code>Good</code> (trả nợ) hoặc <code>Bad</code> (vỡ nợ). Trong không gian $p$ chiều, mỗi lớp tạo thành một "đám mây điểm". Điểm nằm sâu trong đám mây ($c, d$) được gán nhãn với độ tin cậy cao; điểm nằm ngay vùng giao thoa ($b$) có <strong>độ bất định (uncertainty)</strong> lớn.</li>
              </ul>
              <div class="callout callout-intuition" style="margin-top:2px;">
                <span class="callout-title">💡 Giải thích "Dành cho người học chậm": Tại sao cần xác suất thay vì đoán cứng?</span>
                Tưởng tượng hai khu dân cư <code>Good</code> và <code>Bad</code> trên bản đồ. Người $d$ sống ngay giữa khu <code>Bad</code> nên gần như chắc chắn thuộc lớp <code>Bad</code>; nhưng người $b$ sống ngay ngã tư ranh giới hai khu thì rất khó khẳng định 100%. Thay vì gán nhãn cứng một cách mù quáng, ta cần tính <strong>xác suất hậu nghiệm $P(y = k \mid X = \mathbf{x})$</strong> — tức "với hồ sơ $\mathbf{x}$ này, khả năng thuộc lớp $k$ là bao nhiêu %?".
              </div>
            </div>

            <div class="card">
              <h3>1.2. Cơ chế Học có Giám sát &amp; Miền Quyết định $\mathcal{R}_k$</h3>
              <ul>
                <li><strong>Ba phân phối nền tảng (Slide 4–5):</strong> Dữ liệu $\mathcal{D} = \{(\mathbf{x}_i, y_i)\}_{i=1}^n$ sinh ra từ phân phối đồng thời ẩn $P(\mathbf{x}, y) = P(y \mid \mathbf{x})P(\mathbf{x}) = P(\mathbf{x} \mid y)P(y)$, gồm:
                  (1) <em>Marginal</em> $P(\mathbf{x})$ (phân bố đầu vào),
                  (2) <em>Target conditional</em> $P(y \mid \mathbf{x})$ (phân bố nhãn khi biết $\mathbf{x}$),
                  (3) <em>Class-conditional</em> $P(\mathbf{x} \mid y)$ (đặc trưng $\mathbf{x}$ biến thiên thế nào trong lớp $y$).
                </li>
                <li><strong>Quy tắc học:</strong> Thuật toán $\mathcal{A}$ tìm trên tập giả thuyết $\mathcal{H}$ hàm phân lớp $\hat{f}: \mathcal{X} \to \{1, \dots, K\}$ sao cho $\hat{f}(\mathbf{x}_0) \approx f(\mathbf{x}_0)$ trên mẫu mới $\mathbf{x}_0$.</li>
                <li><strong>Miền quyết định &amp; Biên quyết định (Slide 9):</strong> Hàm phân lớp chia không gian đầu vào $\mathbb{R}^p$ thành $K$ <strong>miền quyết định (decision regions)</strong> $\mathcal{R}_1, \dots, \mathcal{R}_K$ (mỗi miền ứng với một lớp). Ranh giới ngăn cách giữa các miền $\mathcal{R}_k$ gọi là <strong>biên quyết định (decision boundary / surface)</strong> — có thể là đường/mặt thẳng (<em>tuyến tính</em>) hoặc đường cong (<em>phi tuyến</em>).</li>
              </ul>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <figure class="slide-fig">
              <img src="assets/slides/s08_classification_p002.png" alt="Slide 2: Phân loại 4 nhóm bài toán Học máy" style="max-height:53mm;" />
              <figcaption>Slide 2: Phân lớp (Classification) nằm ở góc Supervised + Categorical — dự đoán nhãn rời rạc $C_k$.</figcaption>
            </figure>

            <figure class="slide-fig">
              <img src="assets/slides/s08_classification_p004.png" alt="Slide 4: Sơ đồ Học có giám sát" style="max-height:53mm;" />
              <figcaption>Slide 4: Sơ đồ Học có giám sát: dữ liệu $\mathcal{D}$ theo $P(\mathbf{x}, y)$, thuật toán $\mathcal{A}$ chọn $\hat{f} \in \mathcal{H}$.</figcaption>
            </figure>

            <div class="card" style="padding:6px 8px;">
              <h3>1.3. Từ điển Ký hiệu Chuẩn (Slide &harr; Đề thi)</h3>
              <table class="compact-table" style="font-size:8pt;">
                <thead>
                  <tr><th style="width:26%;">Ký hiệu</th><th style="width:74%;">Ý nghĩa trong Phân lớp</th></tr>
                </thead>
                <tbody>
                  <tr><td>$\mathbf{x} \in \mathbb{R}^p$</td><td>Vector $p$ đặc trưng của 1 mẫu; $K$ là số lớp ($C_1,\dots,C_K$).</td></tr>
                  <tr><td>$\pi_k = P(y=k)$</td><td><strong>Tiên nghiệm (Prior):</strong> tỷ lệ/xác suất gốc của lớp $k$.</td></tr>
                  <tr><td>$f_k(\mathbf{x}) = P(\mathbf{x} \mid y=k)$</td><td><strong>Likelihood:</strong> mật độ có điều kiện của $\mathbf{x}$ trong lớp $k$.</td></tr>
                  <tr><td>$P(y=k \mid X=\mathbf{x})$</td><td><strong>Hậu nghiệm (Posterior):</strong> xác suất mẫu $\mathbf{x}$ thuộc lớp $k$.</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "2. Định lý Bayes, Bayes Decision Rule, 0–1 Loss & Generative vs. Discriminative",
      slideRange: "Slide 11–17",
      html: String.raw`
        <div class="grid-60-40">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>2.1. Từ Phân phối Lớp $f_k(\mathbf{x})$ đến Xác suất Hậu nghiệm (Định lý Bayes)</h3>
              <ul>
                <li><strong>Đảo chiều điều kiện (Slide 12–15):</strong> Từ dữ liệu lịch sử, ta dễ mô tả phân bố đặc trưng bên trong từng lớp $f_k(\mathbf{x}) = p(X=\mathbf{x} \mid y=k)$ (với biến rời rạc: $P(X=\mathbf{x}\mid C_k) \approx \frac{\#\text{mẫu } C_k \text{ có }\mathbf{x}}{\#\text{mẫu } C_k}$) và tỷ lệ lớp $\pi_k = P(y=k)$. Nhưng khi dự đoán khách hàng mới, ta cần <strong>posterior</strong> $P(y=k \mid X=\mathbf{x})$.</li>
                <li><strong>Áp dụng Định lý Bayes &amp; Công thức Xác suất Toàn phần (Slide 15–16):</strong></li>
              </ul>
              <div class="formula-box">
                $$P(y=k \mid X=\mathbf{x}) = \frac{P(X=\mathbf{x} \mid y=k)\,P(y=k)}{P(X=\mathbf{x})} = \frac{f_k(\mathbf{x})\,\pi_k}{\sum_{j=1}^K f_j(\mathbf{x})\,\pi_j} \iff \text{posterior} = \frac{\text{likelihood} \times \text{prior}}{\text{evidence}}$$
              </div>
            </div>

            <div class="card">
              <h3>2.2. Hàm Mất mát 0–1, Bayes Decision Rule &amp; Bayes Error Rate</h3>
              <ul>
                <li><strong>Hàm mất mát 0–1 (0–1 Loss):</strong> Mọi lỗi phân lớp sai đều bị phạt như nhau ($1$ nếu sai, $0$ nếu đúng):
                  $$L\big(y, f(\mathbf{x})\big) = \mathbb{I}\big(f(\mathbf{x}) \neq y\big) = \begin{cases} 0 & \text{nếu } f(\mathbf{x}) = y, \\ 1 & \text{nếu } f(\mathbf{x}) \neq y. \end{cases}$$
                </li>
                <li><strong>Tối thiểu hóa Xác suất Phân lớp Sai (Slide 17):</strong> Tại một điểm $\mathbf{x}$, nếu chọn lớp $k$ thì xác suất đoán sai là $1 - P(y=k \mid X=\mathbf{x})$. Để cực tiểu hóa rủi ro kỳ vọng $R(f) = \mathbb{E}_{X,Y}[\mathbb{I}(f(X) \neq Y)] = P(f(X) \neq Y)$, ta phải chọn lớp có xác suất hậu nghiệm cao nhất — gọi là <strong>Bayes Classifier / Bayes Decision Rule</strong>:</li>
              </ul>
              <div class="formula-box">
                $$f^*(\mathbf{x}) = \arg\max_{k=1,\dots,K} P(y=k \mid X=\mathbf{x}) = \arg\max_{k=1,\dots,K} \big\{ f_k(\mathbf{x})\,\pi_k \big\}$$
              </div>
              <ul>
                <li><strong>Bayes Error Rate (Tỷ lệ lỗi Bayes):</strong> Tỷ lệ lỗi nhỏ nhất về mặt lý thuyết mà mọi bộ phân lớp đều không thể vượt qua (ngay cả $f^*$, do vùng chồng lấn giữa các lớp):
                  $$\text{Bayes Error Rate} = 1 - \mathbb{E}_X\!\left[\max_{k=1,\dots,K} P(Y=k \mid X)\right] = \mathbb{E}_X\!\left[1 - \max_k P(Y=k \mid X)\right]$$
                </li>
              </ul>
              <div class="callout callout-intuition" style="margin-top:2px;">
                <span class="callout-title">💡 Giải thích "Dành cho người học chậm": Bỏ qua mẫu số &amp; "Cận sàn" của Tạo hóa</span>
                (1) Khi so sánh các lớp $k$ cho cùng một khách hàng $\mathbf{x}$, mẫu số $P(X=\mathbf{x}) = \sum_j f_j(\mathbf{x})\pi_j$ giống hệt nhau ở mọi lớp nên ta <strong>chỉ cần so sánh tử số $f_k(\mathbf{x})\pi_k$</strong>. (2) Nếu tại hồ sơ $\mathbf{x}$ có 70% người trả nợ và 30% vỡ nợ, quyết định tốt nhất là đoán <code>Good</code>, nhưng bạn vẫn tất yếu sai <strong>30%</strong> các trường hợp — đó chính là <em>Bayes Error Rate</em> (nhiễu bất khả giảm)!
              </div>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <figure class="slide-fig">
              <img src="assets/slides/s08_classification_p009.png" alt="Slide 9: Miền quyết định Rk và Biên quyết định" style="max-height:48mm;" />
              <figcaption>Slide 9: Quy tắc phân lớp chia không gian thành các miền $\mathcal{R}_k$ qua biên quyết định thẳng (tuyến tính) hoặc cong (phi tuyến).</figcaption>
            </figure>

            <div class="card">
              <h3>2.3. Mô hình Sinh (Generative) vs. Phân biệt (Discriminative)</h3>
              <table class="compact-table" style="font-size:8pt;">
                <thead>
                  <tr>
                    <th style="width:20%;">Tiêu chí</th>
                    <th style="width:40%;">Generative (Sinh)</th>
                    <th style="width:40%;">Discriminative (Phân biệt)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Thứ tự học</strong></td>
                    <td>Ước lượng $f_k(\mathbf{x}) = p(\mathbf{x}\mid y=k)$ và $\pi_k$ $\xrightarrow{\text{Bayes}}$ suy ra $P(y=k\mid\mathbf{x})$.</td>
                    <td>Học <strong>trực tiếp</strong> $P(y=k\mid\mathbf{x})$ hoặc ánh xạ biên $\mathbf{x} \mapsto y$, bỏ qua $p(\mathbf{x})$.</td>
                  </tr>
                  <tr>
                    <td><strong>Đại diện</strong></td>
                    <td><strong>Gaussian Naive Bayes, LDA, QDA</strong>.</td>
                    <td><strong>Logistic / Softmax Regression, SVM, Neural Net</strong>.</td>
                  </tr>
                  <tr>
                    <td><strong>Ưu / Nhược</strong></td>
                    <td>Sinh được dữ liệu mới, tốt khi ít mẫu nếu giả định phân phối đúng; nhiều tham số nếu $\mathbf{x}$ nhiều chiều.</td>
                    <td>Ít giả định phân phối của $\mathbf{x}$, tập trung vào ranh giới nên thường chính xác cao khi dữ liệu lớn.</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div class="callout callout-exam" style="flex:1;">
              <span class="callout-title">🎯 Cầu nối Đề thi — Câu 16–20 (Từ Bayes Rule sang NB / LDA / QDA)</span>
              Vì không biết phân phối thật $f_k(\mathbf{x})$, các mô hình Generative giả định $X \mid y=k \sim \mathcal{N}(\boldsymbol{\mu}_k, \boldsymbol{\Sigma}_k)$ rồi thay vào quy tắc Bayes $\arg\max_k f_k(\mathbf{x})\pi_k$:
              <ul style="padding-left:14px; margin-top:2px;">
                <li><strong>Câu 16 — Gaussian Naive Bayes:</strong> Các đặc trưng độc lập có điều kiện $\implies$ $\boldsymbol{\Sigma}_k$ đường chéo $\implies$ contour elip <strong>trục đứng/ngang</strong> (không xoay), biên cong nhẹ.</li>
                <li><strong>Câu 17 — LDA (chung $\boldsymbol{\Sigma}$):</strong> Dùng chung ma trận hiệp phương sai $\boldsymbol{\Sigma}$ $\implies$ triệt tiêu hạng tử bậc 2 $\implies$ biên phân lớp <strong>tuyến tính</strong> (các tia thẳng).</li>
                <li><strong>Câu 18 &amp; 19 — QDA ($\boldsymbol{\Sigma}_k$ riêng):</strong> Mỗi lớp có $\boldsymbol{\Sigma}_k$ riêng $\implies$ elip xoay nghiêng theo từng lớp, tạo <strong>biên bậc hai phi tuyến</strong> linh hoạt hơn LDA.</li>
                <li><strong>Câu 20 — Overfitting khi $N$ nhỏ:</strong> QDA ước lượng $K$ ma trận $\boldsymbol{\Sigma}_k$ kích thước $d\times d$ (nhiều tham số nhất) $\implies$ <strong>dễ bị overfitting nhất</strong>.</li>
              </ul>
            </div>
          </div>
        </div>
      `
    }
  ]
});
