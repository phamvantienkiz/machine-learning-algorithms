window.ML_MODULES.push({
  id: "s08_classification",
  order: 8,
  code: "MOD 08 · CLASSIFICATION",
  title: "Tổng quan Phân lớp & Bayes Decision Theory",
  sourceFile: "CS2229_Classification.pdf",
  examRef: "Câu 16–20",
  sheets: [
    {
      title: "1. Bài toán Phân lớp, Ba Phân phối Nền tảng & Khung Học có Giám sát",
      slideRange: "Slide 1–8",
      html: String.raw`
        <div style="display:flex; flex-direction:column; gap:6px; flex:1;">
          <div class="grid-55-45">
            <div class="card">
              <h3>1.1. Định nghĩa Bài toán Phân lớp &amp; Ba Phân phối Nền tảng (Slide 2–8)</h3>
              <ul>
                <li><strong>Vị trí trong Học máy (Slide 2):</strong> Thuộc nhóm <strong>Học có giám sát (Supervised / Predictive)</strong> với đầu ra là <strong>biến định tính rời rạc (Categorical)</strong> — đối lập với <em>Hồi quy (Regression)</em> dự đoán biến liên tục.</li>
                <li><strong>Mục tiêu &amp; giả định rời nhau (Disjoint):</strong> Nhận vector đặc trưng $\mathbf{x} = [x_1, \dots, x_p]^\top \in \mathbb{R}^p$ và gán vào <em>duy nhất một</em> trong $K$ lớp $C_1, \dots, C_K$ ($y \in \{1, \dots, K\}$).</li>
                <li><strong>Ví dụ Tín dụng (Credit Scoring, Slide 3, 6–8):</strong> Gán nhãn <code>Good</code> / <code>Bad</code>. Điểm sâu trong đám mây ($c, d$) có độ tin cậy cao; điểm ở vùng giao thoa ($b$) có <strong>độ bất định (uncertainty)</strong> lớn.</li>
                <li><strong>Ba phân phối nền tảng (Slide 4–5):</strong> Dữ liệu $\mathcal{D} = \{(\mathbf{x}_i, y_i)\}_{i=1}^n$ sinh từ phân phối đồng thời ẩn $P(\mathbf{x}, y) = P(y \mid \mathbf{x})P(\mathbf{x}) = P(\mathbf{x} \mid y)P(y)$: (1) <em>Marginal</em> $P(\mathbf{x})$, (2) <em>Target conditional</em> $P(y \mid \mathbf{x})$, (3) <em>Class-conditional</em> $P(\mathbf{x} \mid y)$.</li>
              </ul>
            </div>

            <div style="display:flex; flex-direction:column; gap:6px;">
              <div class="card">
                <h3>1.2. Từ điển Ký hiệu Chuẩn (Slide &harr; Đề thi)</h3>
                <table class="compact-table">
                  <thead>
                    <tr><th style="width:28%;">Ký hiệu</th><th style="width:72%;">Ý nghĩa trong Phân lớp</th></tr>
                  </thead>
                  <tbody>
                    <tr><td>$\mathbf{x} \in \mathbb{R}^p$</td><td>Vector $p$ đặc trưng của 1 mẫu; $K$ là số lớp ($C_1,\dots,C_K$).</td></tr>
                    <tr><td>$\pi_k = P(y=k)$</td><td><strong>Tiên nghiệm (Prior):</strong> tỷ lệ / xác suất gốc của lớp $k$.</td></tr>
                    <tr><td>$f_k(\mathbf{x}) = P(\mathbf{x} \mid y=k)$</td><td><strong>Likelihood:</strong> mật độ có điều kiện của $\mathbf{x}$ trong lớp $k$.</td></tr>
                    <tr><td>$P(y=k \mid X=\mathbf{x})$</td><td><strong>Hậu nghiệm (Posterior):</strong> xác suất mẫu $\mathbf{x}$ thuộc lớp $k$.</td></tr>
                  </tbody>
                </table>
              </div>

              <div class="callout callout-intuition" style="flex:1;">
                <span class="callout-title">💡 Trực giác "Dành cho người học chậm": Tại sao cần xác suất thay vì đoán cứng?</span>
                <p>Tưởng tượng hai khu dân cư <code>Good</code> và <code>Bad</code> trên bản đồ. Người $d$ sống giữa khu <code>Bad</code> gần như chắc chắn thuộc lớp <code>Bad</code>; nhưng người $b$ sống ngay ngã tư ranh giới thì khó khẳng định 100%. Ta cần tính <strong>hậu nghiệm $P(y = k \mid X = \mathbf{x})$</strong> — "với hồ sơ $\mathbf{x}$ này, khả năng thuộc lớp $k$ là bao nhiêu %?".</p>
              </div>
            </div>
          </div>

          <div class="grid-2" style="flex:1;">
            <figure class="slide-fig">
              <img src="assets/slides/s08_classification_p002.png" alt="Slide 2: Phân loại 4 nhóm bài toán Học máy" style="max-height:380px;" />
              <figcaption>Slide 2: Phân lớp (Classification) nằm ở góc Supervised + Categorical — dự đoán nhãn rời rạc $C_k$.</figcaption>
            </figure>

            <figure class="slide-fig">
              <img src="assets/slides/s08_classification_p004.png" alt="Slide 4: Sơ đồ Học có giám sát" style="max-height:380px;" />
              <figcaption>Slide 4: Sơ đồ Học có giám sát: dữ liệu $\mathcal{D}$ theo $P(\mathbf{x}, y)$, thuật toán $\mathcal{A}$ chọn $\hat{f} \in \mathcal{H}$ sao cho $\hat{f}(\mathbf{x}_0) \approx f(\mathbf{x}_0)$.</figcaption>
            </figure>
          </div>
        </div>
      `
    },
    {
      title: "2. Miền Quyết định, Tính Tách được (Tuyến tính vs. Phi tuyến) & Định lý Bayes",
      slideRange: "Slide 9–16",
      html: String.raw`
        <div class="grid-55-45">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <figure class="slide-fig">
              <img src="assets/slides/s08_classification_p009.png" alt="Slide 9: Miền quyết định Rk và Biên quyết định" />
              <figcaption>Slide 9: Quy tắc phân lớp chia không gian đầu vào thành các miền quyết định $\mathcal{R}_k$ qua biên quyết định thẳng (tuyến tính) hoặc cong (phi tuyến).</figcaption>
            </figure>

            <figure class="slide-fig" style="flex:1;">
              <svg viewBox="0 0 480 185" width="100%" style="max-height: 55mm; background:#f8fafc; border-radius:4px;" aria-label="So sánh tách được tuyến tính và phi tuyến">
                <!-- Left: Linearly Separable -->
                <rect x="8" y="8" width="224" height="169" rx="6" fill="#ffffff" stroke="#cbd5e1"/>
                <text x="120" y="25" font-size="10.5" font-weight="800" text-anchor="middle" fill="#1d4ed8">Tách được Tuyến tính (Linear)</text>
                <line x1="42" y1="158" x2="198" y2="38" stroke="#0f172a" stroke-width="2.2"/>
                <text x="164" y="54" font-size="9" font-weight="700" fill="#0f172a">wᵀx + b = 0</text>
                <text x="58" y="68" font-size="9.5" font-weight="700" fill="#1d4ed8">Miền R₁</text>
                <text x="172" y="148" font-size="9.5" font-weight="700" fill="#dc2626">Miền R₂</text>
                <circle cx="54" cy="96" r="4.5" fill="#2563eb"/>
                <circle cx="76" cy="78" r="4.5" fill="#2563eb"/>
                <circle cx="96" cy="54" r="4.5" fill="#2563eb"/>
                <circle cx="114" cy="82" r="4.5" fill="#2563eb"/>
                <circle cx="62" cy="118" r="4.5" fill="#2563eb"/>
                <rect x="132" y="114" width="8" height="8" fill="#dc2626"/>
                <rect x="158" y="96" width="8" height="8" fill="#dc2626"/>
                <rect x="178" y="118" width="8" height="8" fill="#dc2626"/>
                <rect x="148" y="140" width="8" height="8" fill="#dc2626"/>
                <rect x="114" y="136" width="8" height="8" fill="#dc2626"/>

                <!-- Right: Nonlinearly Separable -->
                <rect x="248" y="8" width="224" height="169" rx="6" fill="#ffffff" stroke="#cbd5e1"/>
                <text x="360" y="25" font-size="10.5" font-weight="800" text-anchor="middle" fill="#0f766e">Tách Phi tuyến (Nonlinear / Chồng lấn)</text>
                <ellipse cx="360" cy="102" rx="46" ry="36" fill="#dbeafe" fill-opacity="0.45" stroke="#0f172a" stroke-width="2" stroke-dasharray="4 2"/>
                <circle cx="350" cy="96" r="4.5" fill="#2563eb"/>
                <circle cx="372" cy="104" r="4.5" fill="#2563eb"/>
                <circle cx="360" cy="116" r="4.5" fill="#2563eb"/>
                <circle cx="342" cy="110" r="4.5" fill="#2563eb"/>
                <rect x="280" y="56" width="8" height="8" fill="#dc2626"/>
                <rect x="424" y="58" width="8" height="8" fill="#dc2626"/>
                <rect x="276" y="142" width="8" height="8" fill="#dc2626"/>
                <rect x="426" y="138" width="8" height="8" fill="#dc2626"/>
                <rect x="356" y="46" width="8" height="8" fill="#dc2626"/>
                <rect x="356" y="152" width="8" height="8" fill="#dc2626"/>
                <text x="360" y="170" font-size="8.8" font-weight="700" text-anchor="middle" fill="#065f46">Cần biên bậc hai (QDA), Kernel hoặc Neural Net</text>
              </svg>
              <figcaption>So sánh 2 bài toán: tách được tuyến tính bằng siêu phẳng $\mathbf{w}^\top\mathbf{x}+b=0$ (trái) vs. cấu trúc phi tuyến cần đường biên cong (phải).</figcaption>
            </figure>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>2.1. Miền Quyết định $\mathcal{R}_k$ &amp; Tính Tách được (Slide 9–10)</h3>
              <ul>
                <li><strong>Miền quyết định &amp; Biên quyết định:</strong> Hàm phân lớp $\hat{f}: \mathbb{R}^p \to \{1,\dots,K\}$ chia không gian đầu vào thành $K$ <strong>miền quyết định (decision regions)</strong> $\mathcal{R}_1, \dots, \mathcal{R}_K$. Ranh giới giữa các miền là <strong>biên quyết định (decision boundary / surface)</strong>.</li>
                <li><strong>Tách được tuyến tính (Linearly Separable):</strong> Tồn tại siêu phẳng $\mathbf{w}^\top\mathbf{x} + b = 0$ phân tách hoàn hảo hai lớp (ví dụ LDA, Logistic Regression, Perceptron, Linear SVM).</li>
                <li><strong>Không tách được tuyến tính (Nonlinearly Separable):</strong> Các lớp đan xen dạng vòng tròn đồng tâm hoặc bài toán <code>XOR</code>, hoặc hai lớp có độ chồng lấn ngẫu nhiên. Giải pháp: dùng biên cong bậc hai (QDA), biến đổi đặc trưng $\phi(\mathbf{x})$, Kernel, hoặc Mạng Neural.</li>
              </ul>
            </div>

            <div class="card">
              <h3>2.2. Từ Phân phối Lớp $f_k(\mathbf{x})$ đến Hậu nghiệm (Định lý Bayes, Slide 11–16)</h3>
              <ul>
                <li><strong>Đảo chiều điều kiện:</strong> Từ dữ liệu lịch sử, ta dễ ước lượng phân bố đặc trưng bên trong từng lớp $f_k(\mathbf{x}) = p(X=\mathbf{x} \mid y=k)$ (với biến rời rạc: $P(X=\mathbf{x}\mid C_k) \approx \frac{\#\text{mẫu } C_k \text{ có }\mathbf{x}}{\#\text{mẫu } C_k}$) và tỷ lệ gốc $\pi_k = P(y=k)$. Nhưng khi dự đoán mẫu mới, ta cần <strong>posterior</strong> $P(y=k \mid X=\mathbf{x})$.</li>
                <li><strong>Áp dụng Định lý Bayes &amp; Công thức Xác suất Toàn phần:</strong></li>
              </ul>
              <div class="formula-box">
                $$P(y=k \mid X=\mathbf{x}) = \frac{P(X=\mathbf{x} \mid y=k)\,P(y=k)}{P(X=\mathbf{x})} = \frac{f_k(\mathbf{x})\,\pi_k}{\sum_{j=1}^K f_j(\mathbf{x})\,\pi_j} \iff \text{posterior} = \frac{\text{likelihood} \times \text{prior}}{\text{evidence}}$$
              </div>
            </div>

            <div class="callout callout-intuition" style="flex:1;">
              <span class="callout-title">💡 Trực giác "Dành cho người học chậm": Vì sao bỏ qua được mẫu số $P(X=\mathbf{x})$?</span>
              <p>Khi so sánh xác suất thuộc các lớp $k = 1, \dots, K$ cho <em>cùng một khách hàng $\mathbf{x}$</em>, mẫu số $P(X=\mathbf{x}) = \sum_{j=1}^K f_j(\mathbf{x})\pi_j$ giống hệt nhau ở mọi lớp! Do đó để chọn lớp có xác suất hậu nghiệm lớn nhất, ta <strong>chỉ cần so sánh tử số $f_k(\mathbf{x})\,\pi_k$</strong> (hoặc lấy $\ln f_k(\mathbf{x}) + \ln \pi_k$).</p>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "3. Hàm Mất mát 0–1 vs. Surrogate Losses, Bayes Error Rate & Generative vs. Discriminative",
      slideRange: "Slide 16–17 · Cầu nối Câu 16–20",
      html: String.raw`
        <div class="grid-2">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>3.1. Hàm Mất mát 0–1, Bayes Decision Rule &amp; Bayes Error Rate</h3>
              <ul>
                <li><strong>Hàm mất mát 0–1 (0–1 Loss):</strong> Mọi lỗi phân lớp sai bị phạt bằng $1$, đúng bằng $0$:
                  $$L\big(y, f(\mathbf{x})\big) = \mathbb{I}\big(f(\mathbf{x}) \neq y\big) = \begin{cases} 0 & \text{nếu } f(\mathbf{x}) = y, \\ 1 & \text{nếu } f(\mathbf{x}) \neq y. \end{cases}$$
                </li>
                <li><strong>Bayes Classifier / Bayes Decision Rule (Slide 17):</strong> Tại $\mathbf{x}$, nếu gán lớp $k$ thì xác suất đoán sai là $1 - P(y=k \mid X=\mathbf{x})$. Để cực tiểu hóa rủi ro kỳ vọng $R(f) = \mathbb{E}_{X,Y}[\mathbb{I}(f(X) \neq Y)]$, phải chọn lớp có hậu nghiệm cao nhất:
                  <div class="formula-box">
                    $$f^*(\mathbf{x}) = \arg\max_{k=1,\dots,K} P(y=k \mid X=\mathbf{x}) = \arg\max_{k=1,\dots,K} \big\{ f_k(\mathbf{x})\,\pi_k \big\}$$
                  </div>
                </li>
                <li><strong>Bayes Error Rate:</strong> Tỷ lệ lỗi tối thiểu lý thuyết (cận dưới không thể vượt qua):
                  $$\text{Bayes Error Rate} = 1 - \mathbb{E}_X\!\left[\max_{k=1,\dots,K} P(Y=k \mid X)\right] = \mathbb{E}_X\!\left[1 - \max_k P(Y=k \mid X)\right]$$
                </li>
              </ul>
            </div>

            <div class="card" style="flex:1;">
              <h3>3.2. Hàm Mất mát Thay thế (Surrogate Losses) cho Tối ưu hóa</h3>
              <figure class="slide-fig">
                <svg viewBox="0 0 440 195" width="100%" style="max-height: 53mm; background:#fff; border-radius:4px;" aria-label="So sánh 0-1 Loss và các Surrogate Losses">
                  <line x1="40" y1="162" x2="418" y2="162" stroke="#334155" stroke-width="1.5"/>
                  <line x1="215" y1="14" x2="215" y2="162" stroke="#334155" stroke-width="1.5"/>
                  <text x="228" y="182" font-size="10.5" font-weight="700" text-anchor="middle" fill="#0f172a">Margin z = y · f(x)  (z &lt; 0: sai, z &gt; 0: đúng)</text>
                  <text x="206" y="175" font-size="9.5" text-anchor="middle" fill="#334155">0</text>
                  <text x="295" y="175" font-size="9.5" text-anchor="middle" fill="#334155">+1</text>
                  <text x="135" y="175" font-size="9.5" text-anchor="middle" fill="#334155">-1</text>
                  <text x="205" y="114" font-size="9.5" text-anchor="end" fill="#334155">1</text>

                  <!-- 0-1 Loss (step function) -->
                  <polyline points="48,112 215,112 215,162 405,162" fill="none" stroke="#0f172a" stroke-width="2.6"/>
                  <!-- Hinge Loss max(0, 1-z) -->
                  <polyline points="85,18 295,162 405,162" fill="none" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="6 3"/>
                  <!-- Logistic / BCE Loss log2(1+e^-z) -->
                  <path d="M 65,16 Q 175,88 215,112 T 405,158" fill="none" stroke="#2563eb" stroke-width="2.4"/>
                  <!-- Squared Loss (1-z)^2 -->
                  <path d="M 118,16 Q 215,158 295,162 Q 355,156 400,118" fill="none" stroke="#059669" stroke-width="2" stroke-dasharray="3 2"/>

                  <text x="54" y="104" font-size="9.5" font-weight="800" fill="#0f172a">0–1 Loss (bậc thang)</text>
                  <text x="148" y="32" font-size="9.5" font-weight="700" fill="#dc2626">Hinge (SVM)</text>
                  <text x="296" y="116" font-size="9.5" font-weight="700" fill="#2563eb">Logistic / BCE</text>
                  <text x="366" y="110" font-size="9.5" font-weight="700" fill="#059669">Squared</text>
                </svg>
                <figcaption>0–1 Loss rời rạc, đạo hàm bằng $0$ hầu khắp nơi và không lồi $\implies$ thuật toán học tối ưu <strong>Surrogate Losses</strong> lồi trơn như Logistic (BCE), Hinge (SVM) làm chặn trên.</figcaption>
              </figure>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>3.3. Mô hình Sinh (Generative) vs. Phân biệt (Discriminative)</h3>
              <table class="compact-table">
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
                    <td>Ít giả định phân phối của $\mathbf{x}$, tập trung vào ranh giới nên chính xác cao khi dữ liệu lớn.</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div class="callout callout-intuition">
              <span class="callout-title">💡 Trực giác "Cận sàn của Tạo hóa" (Bayes Error Rate)</span>
              <p>Nếu tại cùng một hồ sơ $\mathbf{x}$ thực tế có 70% người trả nợ đúng hạn và 30% vỡ nợ, quyết định tối ưu nhất của tạo hóa là đoán <code>Good</code>, nhưng mô hình hoàn hảo $f^*$ vẫn tất yếu đoán sai <strong>30%</strong> số trường hợp ở điểm đó — đó chính là <em>Bayes Error Rate</em> (nhiễu bất khả giảm trong phân lớp)!</p>
            </div>

            <div class="callout callout-exam" style="flex:1;">
              <span class="callout-title">🎯 Cầu nối Đề thi — Câu 16–20 (Từ Bayes Rule sang NB / LDA / QDA)</span>
              <p>Vì không biết phân phối thật $f_k(\mathbf{x})$, các mô hình Generative giả định $X \mid y=k \sim \mathcal{N}(\boldsymbol{\mu}_k, \boldsymbol{\Sigma}_k)$ rồi thay vào quy tắc Bayes $\arg\max_k f_k(\mathbf{x})\pi_k$:</p>
              <ul>
                <li><strong>Câu 16 — Gaussian Naive Bayes:</strong> Các đặc trưng độc lập có điều kiện $\implies$ $\boldsymbol{\Sigma}_k$ đường chéo $\implies$ contour elip <strong>trục thẳng đứng/ngang</strong> (không xoay), biên cong nhẹ.</li>
                <li><strong>Câu 17 — LDA (chung $\boldsymbol{\Sigma}$):</strong> Dùng chung ma trận hiệp phương sai $\boldsymbol{\Sigma}$ $\implies$ triệt tiêu hạng tử bậc 2 $\implies$ biên phân lớp <strong>tuyến tính</strong> (3 tia thẳng).</li>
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
