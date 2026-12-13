window.ML_MODULES.push({
  id: "s10_logreg",
  order: 10,
  code: "MOD 10 · LOGISTIC REG",
  title: "Logistic Regression (Hồi quy Logistic)",
  sourceFile: "Logistic Regression.pdf",
  examRef: "Câu 21",
  sheets: [
    {
      title: "1. Phân lớp Nhị phân, Giới hạn Linear Regression, Sigmoid & Log-Odds",
      slideRange: "Slide 1–12",
      html: String.raw`
        <div class="grid-45-55">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>1.1. Giới hạn Hồi quy Tuyến tính &amp; Ý tưởng Chấm điểm (Slide 4–5, 10–11)</h3>
              <ul>
                <li><strong>Bài toán (Binary Classification):</strong> Cho tập dữ liệu $\mathcal{D} = \{(\mathbf{x}^{(i)}, y^{(i)})\}_{i=1}^N$ với $\mathbf{x}^{(i)} \in \mathbb{R}^d$ (1D: số giờ ôn thi; 2D: $\mathbf{x}=(x_1, x_2)$ thuộc lớp Đỏ $y=0$ hoặc lớp Xanh $y=1$). Mục tiêu: dự đoán nhãn $y \in \{0, 1\}$.</li>
                <li><strong>Vì sao không dùng Hồi quy Tuyến tính $\hat{y} = \mathbf{w}^\top\mathbf{x} + b$?</strong>
                  (1) Đầu ra $\mathbf{w}^\top\mathbf{x} + b \in \mathbb{R}$ có thể $&lt;0$ hoặc $&gt;1$, không phải xác suất $\in [0, 1]$;
                  (2) Rất nhạy với các điểm đúng nhưng nằm xa ranh giới (kéo lệch đường thẳng).</li>
                <li><strong>Ý tưởng chấm điểm (Credit Scoring, Slide 11):</strong> Tính $\text{score} = z = \mathbf{w}^\top\mathbf{x} + b$ (đặc trưng tốt như thu nhập có $w_1 &gt; 0$; nợ xấu có $w_2 &lt; 0$; nhiễu có $w_3 \approx 0$). Ta cần hàm ép $z \in \mathbb{R}$ vào khoảng xác suất $(0, 1)$.</li>
              </ul>
            </div>

            <div class="card">
              <h3>1.2. Hàm Sigmoid $\sigma(z)$, Tính chất &amp; Diễn giải Log-Odds (Slide 6–8, 12)</h3>
              <div class="formula-box">
                $$a = P(y=1 \mid \mathbf{x}) = \sigma(z) = \frac{1}{1 + e^{-z}} = \frac{1}{1 + e^{-(\mathbf{w}^\top\mathbf{x} + b)}}, \qquad P(y=0 \mid \mathbf{x}) = 1 - \sigma(z) = \frac{e^{-z}}{1 + e^{-z}}$$
              </div>
              <ul>
                <li><strong>Log-Odds (Logit):</strong> Lấy tỷ số xác suất (odds) $\frac{a}{1-a} = e^z$, suy ra phép biến đổi ngược của Sigmoid:
                  <div class="formula-box">
                    $$\ln\!\left(\frac{P(y=1 \mid \mathbf{x})}{P(y=0 \mid \mathbf{x})}\right) = \ln\!\left(\frac{a}{1-a}\right) = z = \mathbf{w}^\top\mathbf{x} + b$$
                  </div>
                  Mỗi trọng số $w_j$ cho biết mức tăng tuyến tính của <em>log-odds</em> khi đặc trưng $x_j$ tăng $1$ đơn vị!
                </li>
                <li><strong>Tính chất &amp; Ngưỡng $0.5$:</strong> $0 &lt; \sigma(z) &lt; 1\;\forall z\in\mathbb{R}$; đối xứng $\sigma(-z) = 1-\sigma(z)$ với $\sigma(0)=0.5$; $z\to +\infty \implies \sigma(z)\to 1$, $z\to -\infty \implies \sigma(z)\to 0$. Gán $\hat{y}=1$ nếu $\sigma(z)\ge 0.5$ ($\iff z \ge 0$).</li>
              </ul>
            </div>

            <div class="callout callout-intuition" style="flex:1;">
              <span class="callout-title">💡 Trực giác "Dành cho người học chậm": Hàm Sigmoid như chiếc "van ép tỷ lệ %"</span>
              <p>Tưởng tượng $z = \mathbf{w}^\top\mathbf{x} + b$ là <em>điểm tín dụng thô</em> chạy từ $-\infty$ đến $+\infty$. Hàm Sigmoid $\sigma(z)$ đóng vai trò chiếc máy ép mượt hình chữ S: ép điểm âm sâu về sát $0\%$, ép điểm dương lớn về sát $100\%$, và đặt điểm hòa $z=0$ đúng mốc $50\%$.</p>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px; justify-content:space-between;">
            <figure class="slide-fig">
              <img src="assets/slides/s10_logreg_p006.png" alt="Slide 6: Đồ thị hàm Sigmoid" style="max-height:295px;" />
              <figcaption>Slide 6: Đồ thị hàm Logistic (Sigmoid) $\sigma(z) = \frac{1}{1+e^{-z}}$ — đường cong chữ S mượt nằm trọn trong $(0, 1)$ và đi qua $(0, 0.5)$.</figcaption>
            </figure>

            <figure class="slide-fig">
              <img src="assets/slides/s10_logreg_p008.png" alt="Slide 8: So sánh Logistic Regression và Linear Regression" style="max-height:295px;" />
              <figcaption>Slide 8: Đường cong Logistic (hồng) bám sát phân bố xác suất đậu/rớt trong $[0, 1]$, khắc phục hoàn toàn đường thẳng Linear Regression (xanh lá) bị vọt ra ngoài $[0, 1]$.</figcaption>
            </figure>
          </div>
        </div>
      `
    },
    {
      title: "2. MLE, Negative Log-Likelihood / Binary Cross-Entropy (BCE) & Chốt Câu 21",
      slideRange: "Slide 14–18 · Trọng tâm Câu 21",
      html: String.raw`
        <div class="grid-2">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>2.1. Phân phối Bernoulli &amp; Hàm Hợp lý (Likelihood) trên $N$ mẫu (Slide 14–17)</h3>
              <ul>
                <li><strong>Mục tiêu trên 1 mẫu $(\mathbf{x}, y)$:</strong> Dùng lũy thừa $y \in \{0, 1\}$ gộp hai trường hợp $y=1$ (muốn $a$ lớn) và $y=0$ (muốn $1-a$ lớn) thành phân phối Bernoulli:
                  $$P(y \mid \mathbf{x}; \mathbf{w}, b) = a^y \cdot (1 - a)^{1 - y} = \begin{cases} a & \text{khi } y = 1, \\ 1 - a & \text{khi } y = 0. \end{cases}$$
                </li>
                <li><strong>Ước lượng Hợp lý Cực đại (MLE) trên $N$ mẫu độc lập:</strong>
                  $$\hat{\mathbf{w}}, \hat{b} = \arg\max_{\mathbf{w}, b} \mathcal{L}(\mathbf{w}, b) = \arg\max_{\mathbf{w}, b} \prod_{i=1}^N \big(a^{(i)}\big)^{y^{(i)}} \cdot \big(1 - a^{(i)}\big)^{1 - y^{(i)}}$$
                </li>
                <li><strong>Ví dụ so sánh MLE (Slide 16):</strong> Cho 3 mẫu có nhãn $y^{(1)}=1,\; y^{(2)}=0,\; y^{(3)}=1$:
                  <br/>&bull; <em>Bộ phân lớp 1</em> dự đoán $(0.9,\; 0.4,\; 0.8) \implies \mathcal{L}_1 = 0.9 \times (1-0.4) \times 0.8 = \mathbf{0.432}$.
                  <br/>&bull; <em>Bộ phân lớp 2</em> dự đoán $(0.7,\; 0.7,\; 0.7) \implies \mathcal{L}_2 = 0.7 \times (1-0.7) \times 0.7 = \mathbf{0.147}$.
                  <br/>Vì $\mathcal{L}_1 &gt; \mathcal{L}_2$ nên Bộ phân lớp 1 hợp lý (tốt) hơn!
                </li>
              </ul>
            </div>

            <div class="card">
              <h3>2.2. Hai Dạng Tương đương của NLL / Binary Cross-Entropy (Slide 15, 17–18)</h3>
              <p>Vì $\log(\cdot)$ <strong>đơn điệu tăng</strong> nên lấy $\log$ giữ nguyên nghiệm cực trị, đồng thời biến tích $\prod$ (dễ tràn số về $0$) thành tổng $\sum$. Đổi dấu trừ ($\arg\max \to \arg\min$) thu được <strong>Hàm mất mát (Negative Log-Likelihood &equiv; Binary Cross-Entropy)</strong>:</p>
              <div class="formula-box">
                $$\begin{aligned}
                L(\mathbf{w}, b) &= -\log\left(\prod_{i=1}^N a_i^{y_i}(1 - a_i)^{1 - y_i}\right) \quad \text{(Dạng 1: NLL của tích)} \\
                &= -\sum_{i=1}^N \Big[ y_i \log(a_i) + (1 - y_i)\log(1 - a_i) \Big] \quad \text{(Dạng 2: Tổng BCE)}
                \end{aligned}$$
              </div>
              <p>Trong slide UIT: <strong>Chi phí (Cost)</strong> $J(\mathbf{w}, b) = \sum_{i=1}^N L(\mathbf{w}, b, \mathbf{x}^{(i)}, y^{(i)})$ (hoặc chia $\frac{1}{N}$), còn $L = -\big[y^{(i)}\log(a^{(i)}) + (1-y^{(i)})\log(1-a^{(i)})\big]$ là <strong>BCE loss</strong> cho 1 điểm.</p>
            </div>

            <div class="callout callout-intuition" style="flex:1;">
              <span class="callout-title">💡 Trực giác "Chiếc công tắc bật/tắt" &amp; Vì sao không dùng MSE</span>
              <p>Trong $L = -\big[y\log(a) + (1-y)\log(1-a)\big]$: khi $y=1$, chỉ còn $-\log(a)$ (đoán $a=0.99 \implies L\approx 0.01$; đoán sai $a=0.01 \implies L\approx 4.6$); khi $y=0$, chỉ còn $-\log(1-a)$. <em>Không dùng MSE $(a-y)^2$ với Sigmoid</em> vì MSE + Sigmoid tạo mặt hàm không lồi, nhiều cực tiểu địa phương; còn BCE là hàm <strong>lồi toàn cục</strong>!</p>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>2.3. Trực quan hóa Hàm Phạt $-\log(a)$ vs. $-\log(1-a)$</h3>
              <figure class="slide-fig">
                <svg viewBox="0 0 385 170" width="100%" style="max-height: 62mm; background:#f8fafc; border-radius:4px;" aria-label="Đồ thị Binary Cross-Entropy">
                  <line x1="42" y1="142" x2="362" y2="142" stroke="#475569" stroke-width="1.4"/>
                  <line x1="42" y1="14" x2="42" y2="142" stroke="#475569" stroke-width="1.4"/>
                  <line x1="340" y1="14" x2="340" y2="142" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,3"/>
                  <line x1="191" y1="14" x2="191" y2="142" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3,3"/>
                  <text x="42" y="158" font-size="10.5" fill="#334155" text-anchor="middle">0</text>
                  <text x="191" y="158" font-size="10.5" fill="#334155" text-anchor="middle">0.5</text>
                  <text x="340" y="158" font-size="10.5" fill="#334155" text-anchor="middle">1.0</text>
                  <text x="368" y="145" font-size="11" fill="#0f172a" font-weight="bold">a</text>
                  <text x="20" y="24" font-size="10.5" fill="#0f172a" font-weight="bold">Loss</text>
                  <path d="M 48,18 Q 66,74 102,99 T 191,120 T 340,142" fill="none" stroke="#1d4ed8" stroke-width="2.5"/>
                  <path d="M 42,142 Q 130,134 191,120 T 280,99 Q 316,74 334,18" fill="none" stroke="#dc2626" stroke-width="2.5"/>
                  <circle cx="191" cy="120" r="3.5" fill="#0f172a"/>
                  <text x="191" y="109" font-size="10" fill="#0f172a" text-anchor="middle">log(2)</text>
                  <text x="86" y="38" font-size="10.5" fill="#1d4ed8" font-weight="bold">y = 1: −log(a)</text>
                  <text x="86" y="52" font-size="9.5" fill="#1e40af">(a → 0 bị phạt ∞!)</text>
                  <text x="240" y="38" font-size="10.5" fill="#dc2626" font-weight="bold">y = 0: −log(1−a)</text>
                  <text x="240" y="52" font-size="9.5" fill="#991b1b">(a → 1 bị phạt ∞!)</text>
                </svg>
                <figcaption>Đồ thị BCE cho 1 mẫu: càng đoán ngược nhãn thật, hàm $-\log$ càng vọt lên $+\infty$.</figcaption>
              </figure>
            </div>

            <div class="card">
              <h3>2.4. Từ điển Ký hiệu Chuẩn (Slide UIT &harr; Đề thi)</h3>
              <table class="compact-table">
                <thead>
                  <tr><th style="width:32%;">Ký hiệu</th><th style="width:68%;">Ý nghĩa trong Hồi quy Logistic</th></tr>
                </thead>
                <tbody>
                  <tr><td>$z = \mathbf{w}^\top\mathbf{x} + b$</td><td>Logit / Score tuyến tính ($z = \ln\frac{a}{1-a}$ gọi là <em>log-odds</em>).</td></tr>
                  <tr><td>$a_i = a^{(i)} = \sigma(z^{(i)})$</td><td>Xác suất dự đoán $\hat{y}^{(i)} = P(y^{(i)}=1 \mid \mathbf{x}^{(i)})$.</td></tr>
                  <tr><td>$y_i = y^{(i)} \in \{0, 1\}$</td><td>Nhãn thật (ground truth) của mẫu thứ $i$ ($i = 1, \dots, N$).</td></tr>
                </tbody>
              </table>
            </div>

            <div class="callout callout-exam" style="flex:1;">
              <span class="callout-title">🎯 CHỐT NHANH ĐỀ THI CAO HỌC UIT — CÂU 21 (Đáp án: G)</span>
              <p><strong>Tìm hàm mất mát của Logistic Regression (NLL / BCE):</strong> Đừng bị rối khi thấy đề cho dấu tích $\prod$ hay dấu tổng $\sum$ — <strong>cả hai dạng C và D đều tương đương nhau</strong>:</p>
              <div class="formula-box" style="background:#ffffff; border-color:#fcd34d; border-left-color:#d97706;">
                $$L = -\log\!\left(\prod_{i=1}^N a_i^{y_i}(1-a_i)^{1-y_i}\right) \;\Longleftrightarrow\; L = -\sum_{i=1}^N \big[y_i\log(a_i) + (1-y_i)\log(1-a_i)\big]$$
              </div>
              <p><strong>Mẹo kiểm tra 2 giây:</strong> Dùng $\log(\prod_i X_i) = \sum_i \log(X_i)$ và $\log(a^y) = y\log(a)$ để bung dạng tích thành dạng tổng $\implies$ chọn ngay <strong>đáp án G (C và D đúng)</strong>!</p>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "3. Đạo hàm Sigmoid, Chain Rule & Gradient Vectorized ∇_θ J(θ) = Xᵀ(σ(Xθ) − y)",
      slideRange: "Slide 19–22",
      html: String.raw`
        <div class="grid-2">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>3.1. Đạo hàm Sigmoid &amp; Chain Rule từng bước (Slide 20–22)</h3>
              <ul>
                <li><strong>Bước 1 — Đạo hàm Sigmoid $\sigma'(z)$ (bắt buộc nhớ!):</strong>
                  <div class="formula-box">
                    $$\frac{\partial a}{\partial z} = \sigma'(z) = \frac{e^{-z}}{(1+e^{-z})^2} = \frac{1}{1+e^{-z}} \cdot \frac{e^{-z}}{1+e^{-z}} = \sigma(z)\big(1-\sigma(z)\big) = a(1-a)$$
                  </div>
                </li>
                <li><strong>Bước 2 — Đạo hàm BCE theo $a$ rồi gộp theo Chain Rule:</strong>
                  <div class="formula-box">
                    $$\frac{\partial L}{\partial a} = -\left(\frac{y}{a} - \frac{1-y}{1-a}\right) \implies \frac{\partial L}{\partial z} = \frac{\partial L}{\partial a}\frac{\partial a}{\partial z} = \left(\frac{-y}{a} + \frac{1-y}{1-a}\right)a(1-a) = -y(1-a) + (1-y)a = \mathbf{a - y}$$
                  </div>
                </li>
                <li><strong>Bước 3 — Đạo hàm riêng theo từng tham số (nhờ $\frac{\partial z}{\partial w_j} = x_j$, $\frac{\partial z}{\partial b} = 1$):</strong>
                  <div class="formula-box">
                    $$\frac{\partial L}{\partial w_j} = (a - y)x_j, \qquad \frac{\partial L}{\partial b} = a - y \quad\Longrightarrow\quad \nabla_{\mathbf{w}} J = \sum_{i=1}^N \big(a^{(i)} - y^{(i)}\big)\mathbf{x}^{(i)}, \quad \frac{\partial J}{\partial b} = \sum_{i=1}^N \big(a^{(i)} - y^{(i)}\big)$$
                  </div>
                </li>
              </ul>
            </div>

            <div class="card" style="flex:1;">
              <h3>3.2. Dạng Ma trận Vectorized: $\nabla_{\boldsymbol{\theta}} J(\boldsymbol{\theta}) = X^\top\big(\sigma(X\boldsymbol{\theta}) - \mathbf{y}\big)$</h3>
              <ul>
                <li><strong>Gộp bias vào vector tham số:</strong> Đặt $\tilde{\mathbf{x}}^{(i)} = [1, x_1^{(i)}, \dots, x_d^{(i)}]^\top \in \mathbb{R}^{d+1}$ làm hàng thứ $i$ của ma trận thiết kế $X \in \mathbb{R}^{N \times (d+1)}$, và $\boldsymbol{\theta} = [b, w_1, \dots, w_d]^\top \in \mathbb{R}^{d+1}$.</li>
                <li><strong>Vector xác suất dự đoán:</strong> $\mathbf{a} = \sigma(X\boldsymbol{\theta}) \in (0, 1)^N$ (áp dụng $\sigma$ từng phần tử). Khi $J(\boldsymbol{\theta}) = -\sum_{i=1}^N [y_i\log a_i + (1-y_i)\log(1-a_i)]$:
                  <div class="formula-box">
                    $$\nabla_{\boldsymbol{\theta}} J(\boldsymbol{\theta}) = X^\top\big(\sigma(X\boldsymbol{\theta}) - \mathbf{y}\big) \qquad \Big(\text{hoặc } \frac{1}{N}X^\top(\sigma(X\boldsymbol{\theta}) - \mathbf{y}) \text{ nếu lấy trung bình}\Big)$$
                  </div>
                </li>
                <li><strong>Kiểm tra chiều (Dimension Check):</strong> $X^\top \in \mathbb{R}^{(d+1)\times N}$, $(\sigma(X\boldsymbol{\theta})-\mathbf{y}) \in \mathbb{R}^{N\times 1} \implies \nabla_{\boldsymbol{\theta}} J \in \mathbb{R}^{(d+1)\times 1}$ (khớp chính xác chiều của $\boldsymbol{\theta}$!).</li>
              </ul>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <figure class="slide-fig">
              <svg viewBox="0 0 460 220" width="100%" style="max-height: 75mm; background:#f8fafc; border-radius:4px;" aria-label="Đồ thị tính toán Forward và Backward Chain Rule">
                <defs>
                  <marker id="s10-arr-f" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8"/>
                  </marker>
                  <marker id="s10-arr-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
                  </marker>
                </defs>
                <!-- Forward Nodes -->
                <rect x="14" y="38" width="90" height="58" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>
                <text x="59" y="60" font-size="11" font-weight="700" text-anchor="middle" fill="#1e3a8a">Đầu vào</text>
                <text x="59" y="78" font-size="10.5" text-anchor="middle" fill="#1e40af">x, w, b</text>

                <line x1="104" y1="67" x2="138" y2="67" stroke="#1d4ed8" stroke-width="1.8" marker-end="url(#s10-arr-f)"/>

                <rect x="142" y="38" width="94" height="58" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>
                <text x="189" y="59" font-size="11" font-weight="700" text-anchor="middle" fill="#1e3a8a">z = wᵀx + b</text>
                <text x="189" y="78" font-size="10" text-anchor="middle" fill="#334155">(Logit)</text>

                <line x1="236" y1="67" x2="270" y2="67" stroke="#1d4ed8" stroke-width="1.8" marker-end="url(#s10-arr-f)"/>

                <rect x="274" y="38" width="88" height="58" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.6"/>
                <text x="318" y="59" font-size="11" font-weight="700" text-anchor="middle" fill="#065f46">a = σ(z)</text>
                <text x="318" y="78" font-size="10" text-anchor="middle" fill="#047857">∈ (0, 1)</text>

                <line x1="362" y1="67" x2="390" y2="67" stroke="#1d4ed8" stroke-width="1.8" marker-end="url(#s10-arr-f)"/>

                <rect x="394" y="38" width="54" height="58" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.6"/>
                <text x="421" y="59" font-size="11" font-weight="800" text-anchor="middle" fill="#991b1b">L</text>
                <text x="421" y="78" font-size="10" text-anchor="middle" fill="#7f1d1d">(BCE)</text>

                <text x="230" y="21" font-size="11" font-weight="800" text-anchor="middle" fill="#1d4ed8">Lan truyền thuận (Forward Pass) →</text>

                <!-- Backward Arrows -->
                <path d="M 416 102 L 416 132 L 328 132" fill="none" stroke="#dc2626" stroke-width="1.8" marker-end="url(#s10-arr-b)"/>
                <text x="374" y="124" font-size="10" font-weight="700" text-anchor="middle" fill="#b91c1c">∂L/∂a</text>

                <path d="M 318 102 L 318 154 L 198 154" fill="none" stroke="#dc2626" stroke-width="2" marker-end="url(#s10-arr-b)"/>
                <text x="260" y="147" font-size="10.5" font-weight="800" text-anchor="middle" fill="#b91c1c">∂L/∂z = a − y</text>

                <path d="M 189 102 L 189 180 L 72 180" fill="none" stroke="#dc2626" stroke-width="2" marker-end="url(#s10-arr-b)"/>
                <text x="132" y="173" font-size="10.5" font-weight="800" text-anchor="middle" fill="#b91c1c">∂L/∂w = (a − y)x</text>

                <text x="230" y="206" font-size="11" font-weight="800" text-anchor="middle" fill="#dc2626">← Lan truyền ngược (Backward Chain Rule)</text>
              </svg>
              <figcaption>Đồ thị tính toán (Computation Graph): thừa số $a(1-a)$ của Sigmoid triệt tiêu đúng mẫu số $a(1-a)$ của đạo hàm BCE, cho kết quả cực gọn $(a-y)$!</figcaption>
            </figure>

            <div class="callout callout-intuition" style="flex:1;">
              <span class="callout-title">💡 Trực giác "Dành cho người học chậm": Công thức $(a - y)\mathbf{x}$ kỳ diệu</span>
              <p>Mọi hàm $\log$ và hàm mũ $e^{-z}$ phức tạp đã <strong>tự triệt tiêu sạch</strong>, chỉ còn đúng sai số $(a - y)$ nhân với đầu vào $\mathbf{x}$ — giống hệt dạng của Hồi quy Tuyến tính!</p>
              <p style="margin-top:4px;">Nếu nhãn thật $y=1$ mà đoán $a=0.2$, sai số $a - y = -0.8$, khi trừ Gradient ($\mathbf{w} \leftarrow \mathbf{w} - \eta(a-y)\mathbf{x}$) ta <em>cộng thêm</em> $0.8\eta\mathbf{x}$ để kéo $a$ tăng lên; khi $a \approx y$ thì Gradient $\approx 0$ và mô hình dừng học!</p>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "4. Tối ưu hóa Hàm Lồi: Gradient Descent, Ma trận Hessian & Phương pháp Newton",
      slideRange: "Slide 23 & Tối ưu Bậc 2",
      html: String.raw`
        <div class="grid-45-55">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>4.1. Gradient Descent cho Hồi quy Logistic (Slide 23)</h3>
              <ul>
                <li>Vì $J(\mathbf{w}, b)$ là hàm lồi, mọi cực tiểu địa phương đều là <strong>cực tiểu toàn cục</strong>.</li>
                <li>Khởi tạo $(\mathbf{w}, b)$, lặp qua các <em>epoch</em> cập nhật (Slide 23 lấy trung bình chia $N$):
                  <div class="formula-box">
                    $$\mathbf{w} \leftarrow \mathbf{w} - \eta \cdot \frac{1}{N}\sum_{i=1}^N \big(a^{(i)} - y^{(i)}\big)\mathbf{x}^{(i)}, \qquad b \leftarrow b - \eta \cdot \frac{1}{N}\sum_{i=1}^N \big(a^{(i)} - y^{(i)}\big)$$
                  </div>
                </li>
                <li>Dạng vectorized: $\boldsymbol{\theta}^{(t+1)} \leftarrow \boldsymbol{\theta}^{(t)} - \eta X^\top(\sigma(X\boldsymbol{\theta}^{(t)}) - \mathbf{y})$ (hoặc chia $N$).</li>
              </ul>
            </div>

            <div class="card" style="flex:1;">
              <h3>4.2. Ma trận Hessian $H = X^\top S X$, Chứng minh Lồi &amp; Newton's Method</h3>
              <ul>
                <li><strong>Đạo hàm bậc 2 (Hessian):</strong> Lấy đạo hàm của $\nabla_{\boldsymbol{\theta}} J = X^\top(\mathbf{a}-\mathbf{y})$ theo $\boldsymbol{\theta}$, dùng $\frac{\partial a_i}{\partial z_i} = a_i(1-a_i)$ và $\frac{\partial z_i}{\partial \boldsymbol{\theta}} = \tilde{\mathbf{x}}^{(i)}$:
                  <div class="formula-box">
                    $$H = \nabla_{\boldsymbol{\theta}}^2 J(\boldsymbol{\theta}) = \sum_{i=1}^N a_i(1-a_i)\,\tilde{\mathbf{x}}^{(i)}(\tilde{\mathbf{x}}^{(i)})^\top = X^\top S X$$
                  </div>
                  với ma trận đường chéo $S = \mathrm{diag}\big(a_1(1-a_1),\; \dots,\; a_N(1-a_N)\big)$.
                </li>
                <li><strong>Chứng minh $J(\boldsymbol{\theta})$ lồi toàn cục:</strong> Với mọi $\mathbf{v} \in \mathbb{R}^{d+1}$, vì $0 &lt; a_i &lt; 1 \implies a_i(1-a_i) &gt; 0$:
                  $$\mathbf{v}^\top H \mathbf{v} = \sum_{i=1}^N a_i(1-a_i)(\mathbf{v}^\top\tilde{\mathbf{x}}^{(i)})^2 \ge 0 \implies H \succeq 0 \text{ (Nửa xác định dương!)}$$
                </li>
                <li><strong>Phương pháp Newton-Raphson (IRLS):</strong> Dùng độ cong $H$ để nhảy thẳng về đáy chảo lồi với tốc độ hội tụ bậc hai:
                  <div class="formula-box">
                    $$\boldsymbol{\theta}^{(t+1)} = \boldsymbol{\theta}^{(t)} - H^{-1}\nabla_{\boldsymbol{\theta}} J(\boldsymbol{\theta}^{(t)}) = \boldsymbol{\theta}^{(t)} - \big(X^\top S X\big)^{-1} X^\top(\mathbf{a}-\mathbf{y})$$
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <figure class="slide-fig tall" style="flex:1;">
              <img src="assets/slides/s10_logreg_p023.png" alt="Slide 23: Gradient Descent trên mặt Loss 3D và hội tụ theo Epoch" />
              <figcaption>Slide 23: Bề mặt hàm chi phí $J(\mathbf{w}, b)$ dạng chảo lồi 3D (trên phải) và đường cong Loss giảm đều về gần $0$ qua 20 epoch Gradient Descent (dưới phải).</figcaption>
            </figure>

            <div class="card">
              <h3>4.3. So sánh Nhanh: Gradient Descent (Bậc 1) vs. Newton (Bậc 2)</h3>
              <table class="compact-table">
                <thead>
                  <tr>
                    <th style="width:24%;">Thuật toán</th>
                    <th style="width:28%;">Chi phí mỗi bước</th>
                    <th style="width:48%;">Ưu &amp; Nhược điểm thực tế</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Gradient Descent</strong></td>
                    <td>$O(Nd)$</td>
                    <td>Mỗi bước rất nhanh, hợp dữ liệu lớn ($d$ hàng nghìn–triệu); cần chỉnh $\eta$.</td>
                  </tr>
                  <tr>
                    <td><strong>Newton / IRLS</strong></td>
                    <td>$O(Nd^2 + d^3)$</td>
                    <td>Không cần $\eta$, hội tụ cực nhanh (vài vòng lặp); nhưng nghịch đảo $H$ quá nặng khi $d$ lớn.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "5. Đường biên Quyết định Tuyến tính, Ví dụ Số & Bản đồ Xác suất 2D",
      slideRange: "Slide 13, 24–25",
      html: String.raw`
        <div class="grid-40-60">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>5.1. Suy diễn Đường biên Quyết định Tuyến tính (Slide 24–25)</h3>
              <ul>
                <li>Ranh giới phân tách lớp $0$ (đỏ) và lớp $1$ (xanh) nằm tại ngưỡng xác suất $a = 0.5$:
                  <div class="formula-box">
                    $$\sigma(\mathbf{w}^\top\mathbf{x} + b) = \frac{1}{1 + e^{-(\mathbf{w}^\top\mathbf{x} + b)}} = 0.5 \iff e^{-(\mathbf{w}^\top\mathbf{x} + b)} = 1 \iff \mathbf{w}^\top\mathbf{x} + b = 0$$
                  </div>
                </li>
                <li>Trong mặt phẳng 2D $(x_1, x_2)$, đây là phương trình <strong>đường thẳng tuyến tính</strong>:
                  $$w_1 x_1 + w_2 x_2 + b = 0 \iff x_2 = \frac{-w_1 x_1 - b}{w_2}$$
                  Tổng quát hơn, mọi đường đồng mức xác suất $P(y=1\mid\mathbf{x}) = c$ ($c \in (0,1)$) đều là các siêu phẳng song song $\mathbf{w}^\top\mathbf{x} + b = \ln\frac{c}{1-c}$, vuông góc với vector trọng số $\mathbf{w}$.
                </li>
              </ul>
            </div>

            <div class="card">
              <h3>5.2. Ví dụ Số Minh họa (Slide 13)</h3>
              <p>Với bộ tham số đã học $w_1 = 6.33,\; w_2 = -4.22,\; b = 1.99$:</p>
              <ul>
                <li>$\mathbf{x} = [1.1,\; -0.6]^\top \implies z = 11.485 \implies a = \sigma(11.485) \approx \mathbf{0.99999}$ (nằm sâu vùng Xanh, gần như chắc chắn nhãn $1$).</li>
                <li>$\mathbf{x} = [-1.5,\; 0.0]^\top \implies z = -7.505 \implies a = \sigma(-7.505) \approx \mathbf{0.00055}$ (nằm sâu vùng Đỏ, gần như chắc chắn nhãn $0$).</li>
                <li>$\mathbf{x} = [-0.3,\; 0.0]^\top \implies z = 0.091 \implies a = \sigma(0.091) \approx \mathbf{0.5227}$ (nằm sát đường biên $z=0$, độ bất định cao).</li>
              </ul>
            </div>

            <div class="callout callout-warn" style="flex:1;">
              <span class="callout-title">⚠️ Điểm hay nhầm khi thi:</span>
              <p>Logistic Regression có hàm kích hoạt $\sigma(z)$ <em>phi tuyến</em>, nhưng <strong>đường biên quyết định</strong> (ứng với $\sigma(z)=0.5 \iff \mathbf{w}^\top\mathbf{x}+b=0$) vẫn là <strong>tuyến tính (đường thẳng / siêu phẳng)</strong> trong không gian $\mathbf{x}$! Muốn tạo biên cong cần thêm đặc trưng đa thức (feature engineering $\phi(\mathbf{x})$) hoặc dùng Neural Network.</p>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <figure class="slide-fig tall" style="flex:1;">
              <img src="assets/slides/s10_logreg_p025.png" alt="Slide 25: Đường biên quyết định tuyến tính và bản đồ xác suất" />
              <figcaption>Slide 25: Từ dữ liệu 2D ban đầu (trái) $\to$ đường biên quyết định thẳng $w_1 x_1 + w_2 x_2 + b = 0$ (giữa) $\to$ trường xác suất $\sigma(\mathbf{w}^\top\mathbf{x}+b)$ chuyển sắc mượt từ Đỏ ($0$) sang Xanh ($1$) (phải).</figcaption>
            </figure>

            <div class="card">
              <h3>5.3. Giải phẫu 3 Đồ thị trên Slide 25</h3>
              <ul>
                <li><strong>Hình trái (Dữ liệu thô):</strong> Tập điểm 2D thuộc hai lớp Đỏ ($y=0$) và Xanh ($y=1$) phân bố gần như tách được tuyến tính.</li>
                <li><strong>Hình giữa (Decision Boundary):</strong> Đường thẳng đen $w_1 x_1 + w_2 x_2 + b = 0$ chia mặt phẳng thành hai nửa không gian $\mathcal{R}_0$ ($z &lt; 0$) và $\mathcal{R}_1$ ($z \ge 0$).</li>
                <li><strong>Hình phải (Probability Map):</strong> Màu chuyển mượt theo hàm $\sigma(z)$ — càng xa đường biên đen về phía Xanh, xác suất càng tiệm cận $1.0$; ngay trên đường biên, xác suất đúng bằng $0.5$.</li>
              </ul>
            </div>
          </div>
        </div>
      `
    }
  ]
});
