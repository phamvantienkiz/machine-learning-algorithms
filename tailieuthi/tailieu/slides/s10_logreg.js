window.ML_MODULES.push({
  id: "s10_logreg",
  order: 10,
  code: "MOD 10 · LOGISTIC REG",
  title: "Logistic Regression (Hồi quy Logistic)",
  sourceFile: "Logistic Regression.pdf",
  examRef: "Câu 21",
  sheets: [
    {
      title: "1. Phân lớp Nhị phân, Hàm Sigmoid σ(z) & Diễn giải Xác suất P(y=1 | x)",
      slideRange: "Slide 1–13",
      html: String.raw`
        <div class="grid-60-40">
          <div style="display:flex; flex-direction:column; gap:5px;">
            <div class="card">
              <h3>1.1. Từ Bài toán Phân lớp Nhị phân đến Giới hạn của Hồi quy Tuyến tính (Slide 4–5, 10–11)</h3>
              <ul>
                <li><strong>Bài toán (Binary Classification):</strong> Cho tập dữ liệu $\mathcal{D} = \{(\mathbf{x}^{(i)}, y^{(i)})\}_{i=1}^N$ với vector đặc trưng $\mathbf{x}^{(i)} \in \mathbb{R}^d$ (ví dụ 1D: số giờ ôn thi; 2D: $\mathbf{x}=(x_1, x_2)$ thuộc lớp Đỏ $y=0$ hoặc lớp Xanh $y=1$). Mục tiêu là dự đoán nhãn rời rạc $y \in \{0, 1\}$.</li>
                <li><strong>Vì sao không dùng Hồi quy Tuyến tính $\hat{y} = \mathbf{w}^\top\mathbf{x} + b$?</strong>
                  (1) Đầu ra $\mathbf{w}^\top\mathbf{x} + b \in \mathbb{R}$ có thể nhỏ hơn $0$ hoặc lớn hơn $1$, không diễn giải được thành xác suất $\in [0, 1]$;
                  (2) Nhạy cảm với các điểm dữ liệu đúng nhưng nằm rất xa ranh giới (làm lệch đường thẳng hồi quy).</li>
                <li><strong>Ý tưởng chấm điểm (Credit Scoring, Slide 11):</strong> Tính điểm tuyến tính $\text{score} = z = w_1 x_1 + w_2 x_2 + b = \mathbf{w}^\top\mathbf{x} + b$ (đặc trưng tốt như thu nhập có $w_1 &gt; 0$; nợ xấu có $w_2 &lt; 0$; đặc trưng nhiễu có $w_3 \approx 0$). Nếu $z &gt; 0$ thì hồ sơ tốt (&gt;50%), $z &lt; 0$ thì xấu (&lt;50%). Ta cần hàm biến đổi $z \in \mathbb{R}$ thành xác suất $a \in (0, 1)$.</li>
              </ul>
            </div>

            <div class="card">
              <h3>1.2. Hàm Sigmoid (Logistic Function) &amp; Quy tắc Dự đoán Xác suất (Slide 6–8, 12–13)</h3>
              <div class="formula-box">
                $$a = P(y=1 \mid \mathbf{x}) = g(z) = \sigma(z) = \frac{1}{1 + e^{-z}} = \frac{1}{1 + e^{-(\mathbf{w}^\top\mathbf{x} + b)}}, \qquad P(y=0 \mid \mathbf{x}) = 1 - \sigma(z) = \frac{e^{-z}}{1 + e^{-z}}$$
              </div>
              <ul>
                <li><strong>Tính chất giải tích quan trọng của $\sigma(z)$:</strong>
                  <br/>&bull; Miền giá trị bị chặn chặt: $0 &lt; \sigma(z) &lt; 1$ với mọi $z \in \mathbb{R}$ (nên luôn hợp lệ làm xác suất).
                  <br/>&bull; Điểm uốn đối xứng tại tâm: $\sigma(0) = \frac{1}{1+e^0} = 0.5$, và tính đối xứng $\sigma(-z) = 1 - \sigma(z)$.
                  <br/>&bull; Hành vi ở hai đầu: $z \to +\infty \implies e^{-z} \to 0 \implies \sigma(z) \to 1$; ngược lại $z \to -\infty \implies e^{-z} \to +\infty \implies \sigma(z) \to 0$.</li>
                <li><strong>Quy tắc gán nhãn (ngưỡng $0.5$):</strong> Dự đoán $\hat{y} = 1$ (lớp Xanh) nếu $\sigma(\mathbf{w}^\top\mathbf{x}+b) \ge 0.5$ ($\iff z \ge 0$), và $\hat{y} = 0$ (lớp Đỏ) nếu $\sigma(\mathbf{w}^\top\mathbf{x}+b) &lt; 0.5$ ($\iff z &lt; 0$).</li>
                <li><strong>Ví dụ số (Slide 13):</strong> Với tham số đã học $w_1 = 6.33,\; w_2 = -4.22,\; b = 1.99$:
                  <br/>&bull; $\mathbf{x} = [1.1,\; -0.6]^\top \implies z = 11.485 \implies a = \sigma(11.485) \approx 0.99999$ (gần như chắc chắn nhãn $1$).
                  <br/>&bull; $\mathbf{x} = [-1.5,\; 0.0]^\top \implies z = -7.505 \implies a = \sigma(-7.505) \approx 0.00055$ (gần như chắc chắn nhãn $0$).
                  <br/>&bull; $\mathbf{x} = [-0.3,\; 0.0]^\top \implies z = 0.091 \implies a = \sigma(0.091) \approx 0.5227$ (sát biên, độ bất định cao).</li>
              </ul>
            </div>

            <div class="callout callout-intuition">
              <span class="callout-title">💡 Giải thích "Dành cho người học chậm": Hàm Sigmoid giống như chiếc "van ép tỷ lệ %"</span>
              Tưởng tượng phép tính tuyến tính $z = \mathbf{w}^\top\mathbf{x} + b$ là <em>điểm tín dụng thô</em> có thể chạy từ $-\infty$ đến $+\infty$ (ví dụ $-500$ điểm hay $+1000$ điểm). Hàm Sigmoid $\sigma(z)$ đóng vai trò một chiếc máy ép mượt hình chữ S: ép mọi con số âm vô cực về sát $0\%$, ép số dương vô cực về sát $100\%$, và đặt điểm hòa $z=0$ đúng ngay mốc $50\%$. Nhờ vậy ta đọc ngay được <strong>mức độ tự tin</strong> của mô hình!
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:5px;">
            <figure class="slide-fig">
              <img src="assets/slides/s10_logreg_p006.png" alt="Slide 6: Đồ thị hàm Sigmoid" style="max-height:68mm;" />
              <figcaption>Slide 6: Đồ thị hàm Logistic (Sigmoid) $\sigma(z) = \frac{1}{1+e^{-z}}$ — đường cong chữ S mượt nằm trọn trong $(0, 1)$ và đi qua $(0, 0.5)$.</figcaption>
            </figure>

            <figure class="slide-fig">
              <img src="assets/slides/s10_logreg_p008.png" alt="Slide 8: So sánh Logistic Regression và Linear Regression" style="max-height:68mm;" />
              <figcaption>Slide 8: Đường cong Logistic (hồng) bám sát phân bố xác suất đậu/rớt trong $[0, 1]$, khắc phục hoàn toàn đường thẳng Linear Regression (xanh lá) bị vọt ra ngoài $[0, 1]$.</figcaption>
            </figure>

            <div class="card" style="padding:6px 8px;">
              <h3>1.3. Từ điển Ký hiệu Chuẩn (Slide UIT &harr; Đề thi)</h3>
              <table class="compact-table" style="font-size:8pt;">
                <thead>
                  <tr><th style="width:28%;">Ký hiệu</th><th style="width:72%;">Ý nghĩa trong Hồi quy Logistic</th></tr>
                </thead>
                <tbody>
                  <tr><td>$z = \mathbf{w}^\top\mathbf{x} + b$</td><td>Logit / Score tuyến tính ($z = \ln\frac{a}{1-a}$ gọi là <em>log-odds</em>).</td></tr>
                  <tr><td>$a_i = a^{(i)} = \sigma(z^{(i)})$</td><td>Xác suất dự đoán $\hat{y}^{(i)} = P(y^{(i)}=1 \mid \mathbf{x}^{(i)})$.</td></tr>
                  <tr><td>$y_i = y^{(i)} \in \{0, 1\}$</td><td>Nhãn thật (ground truth) của mẫu thứ $i$ ($i = 1, \dots, N$).</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "2. Likelihood, Negative Log-Likelihood / Binary Cross-Entropy (BCE) & Chốt Câu 21",
      slideRange: "Slide 14–18 · Trọng tâm Câu 21",
      html: String.raw`
        <div class="grid-60-40">
          <div style="display:flex; flex-direction:column; gap:5px;">
            <div class="card">
              <h3>2.1. Từ Hợp lý của 1 điểm dữ liệu đến Hàm Hợp lý (Likelihood) toàn tập (Slide 14–17)</h3>
              <ul>
                <li><strong>Mục tiêu trên 1 mẫu $(\mathbf{x}, y)$:</strong> Nếu $y = 1$, ta muốn xác suất dự đoán $a = P(y=1\mid\mathbf{x})$ <em>càng lớn càng tốt</em>; nếu $y = 0$, ta muốn $1 - a = P(y=0\mid\mathbf{x})$ <em>càng lớn càng tốt</em>. Dùng lũy thừa $y \in \{0, 1\}$ gộp hai trường hợp thành một công thức phân phối Bernoulli duy nhất:
                  $$P(y \mid \mathbf{x}; \mathbf{w}, b) = a^y \cdot (1 - a)^{1 - y} = \begin{cases} a & \text{khi } y = 1, \\ 1 - a & \text{khi } y = 0. \end{cases}$$
                </li>
                <li><strong>Ước lượng Hợp lý Cực đại (MLE) trên $N$ mẫu độc lập:</strong> Xác suất đồng thời (Likelihood) mô hình dự đoán đúng toàn bộ tập dữ liệu là tích xác suất của $N$ điểm:
                  $$\hat{\mathbf{w}}, \hat{b} = \arg\max_{\mathbf{w}, b} \mathcal{L}(\mathbf{w}, b) = \arg\max_{\mathbf{w}, b} \prod_{i=1}^N \big(a^{(i)}\big)^{y^{(i)}} \cdot \big(1 - a^{(i)}\big)^{1 - y^{(i)}}$$
                </li>
                <li><strong>Ví dụ so sánh MLE (Slide 16):</strong> Cho 3 mẫu có nhãn $y^{(1)}=1,\; y^{(2)}=0,\; y^{(3)}=1$:
                  <br/>&bull; <em>Bộ phân lớp 1</em> dự đoán $(0.9,\; 0.4,\; 0.8) \implies \mathcal{L}_1 = 0.9^1 \times (1-0.4)^1 \times 0.8^1 = 0.9 \times 0.6 \times 0.8 = \mathbf{0.432}$.
                  <br/>&bull; <em>Bộ phân lớp 2</em> dự đoán $(0.7,\; 0.7,\; 0.7) \implies \mathcal{L}_2 = 0.7^1 \times (1-0.7)^1 \times 0.7^1 = 0.7 \times 0.3 \times 0.7 = \mathbf{0.147}$.
                  <br/>Vì $\mathcal{L}_1 &gt; \mathcal{L}_2$ nên Bộ phân lớp 1 hợp lý (tốt) hơn!</li>
              </ul>
            </div>

            <div class="card">
              <h3>2.2. Hai Dạng Tương đương của Negative Log-Likelihood / Binary Cross-Entropy (Slide 15, 17–18)</h3>
              <ul>
                <li>Vì hàm $\log(\cdot)$ <strong>đơn điệu tăng</strong> nên lấy $\log$ không làm thay đổi nghiệm cực trị, đồng thời biến tích $\prod$ (dễ tràn số về $0$) thành tổng $\sum$. Đổi dấu trừ (chuyển $\arg\max \to \arg\min$) ta thu được <strong>Hàm mất mát / Chi phí (Negative Log-Likelihood &equiv; Binary Cross-Entropy)</strong>:</li>
              </ul>
              <div class="formula-box">
                $$\begin{aligned}
                L(\mathbf{w}, b) &= -\log\left(\prod_{i=1}^N a_i^{y_i}(1 - a_i)^{1 - y_i}\right) \qquad \text{(Dạng 1: Negative Log của tích Likelihood)} \\
                &= -\sum_{i=1}^N \log\Big(a_i^{y_i}(1 - a_i)^{1 - y_i}\Big) = -\sum_{i=1}^N \Big[ y_i \log(a_i) + (1 - y_i)\log(1 - a_i) \Big] \qquad \text{(Dạng 2: Tổng BCE)}
                \end{aligned}$$
              </div>
              <ul>
                <li>Trong slide UIT ký hiệu tách biệt: <strong>Hàm chi phí (Cost)</strong> $J(\mathbf{w}, b) = \sum_{i=1}^N L(\mathbf{w}, b, \mathbf{x}^{(i)}, y^{(i)})$ (hoặc chia $\frac{1}{N}$ trong code), còn $L(\mathbf{w}, b, \mathbf{x}^{(i)}, y^{(i)}) = -\big[y^{(i)}\log(a^{(i)}) + (1-y^{(i)})\log(1-a^{(i)})\big]$ là <strong>Binary Cross-Entropy (BCE) loss</strong> cho 1 điểm.</li>
              </ul>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:5px;">
            <div class="card" style="padding:6px 8px;">
              <h3>2.3. Trực quan hóa $-\log(a)$ vs $-\log(1-a)$</h3>
              <div class="slide-fig" style="padding:3px;">
                <svg viewBox="0 0 320 148" width="100%" style="max-height:48mm; background:#f8fafc; border-radius:4px;">
                  <!-- Lưới & trục tọa độ -->
                  <line x1="36" y1="126" x2="300" y2="126" stroke="#475569" stroke-width="1.2"/>
                  <line x1="36" y1="12" x2="36" y2="126" stroke="#475569" stroke-width="1.2"/>
                  <line x1="286" y1="12" x2="286" y2="126" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,3"/>
                  <line x1="161" y1="12" x2="161" y2="126" stroke="#cbd5e1" stroke-width="0.9" stroke-dasharray="3,3"/>
                  <!-- Nhãn trục -->
                  <text x="36" y="139" font-size="9.5" fill="#334155" text-anchor="middle">0</text>
                  <text x="161" y="139" font-size="9.5" fill="#334155" text-anchor="middle">0.5</text>
                  <text x="286" y="139" font-size="9.5" fill="#334155" text-anchor="middle">1.0</text>
                  <text x="305" y="129" font-size="9.5" fill="#0f172a" font-weight="bold">a</text>
                  <text x="18" y="20" font-size="9" fill="#0f172a" font-weight="bold">Loss</text>
                  <!-- Đường cong -log(a) cho y=1 (xanh dương) -->
                  <path d="M 42,16 Q 55,66 86,88 T 161,108 T 286,126" fill="none" stroke="#1d4ed8" stroke-width="2.2"/>
                  <!-- Đường cong -log(1-a) cho y=0 (đỏ) -->
                  <path d="M 36,126 Q 110,120 161,108 T 236,88 Q 267,66 280,16" fill="none" stroke="#dc2626" stroke-width="2.2"/>
                  <!-- Điểm giao tại a=0.5 -->
                  <circle cx="161" cy="108" r="3" fill="#0f172a"/>
                  <text x="161" y="99" font-size="8.5" fill="#0f172a" text-anchor="middle">log(2)</text>
                  <!-- Chú thích -->
                  <text x="72" y="34" font-size="9.5" fill="#1d4ed8" font-weight="bold">y = 1: -log(a)</text>
                  <text x="72" y="45" font-size="8" fill="#1e40af">(a→0 bị phạt ∞!)</text>
                  <text x="200" y="34" font-size="9.5" fill="#dc2626" font-weight="bold">y = 0: -log(1-a)</text>
                  <text x="200" y="45" font-size="8" fill="#991b1b">(a→1 bị phạt ∞!)</text>
                </svg>
                <figcaption>Đồ thị hàm mất mát BCE cho 1 mẫu: càng đoán ngược nhãn thật, hàm $-\log$ càng vọt lên $+\infty$.</figcaption>
              </div>
            </div>

            <div class="callout callout-intuition" style="padding:5px 8px;">
              <span class="callout-title">💡 Giải thích "Dành cho người học chậm": Chiếc công tắc bật/tắt</span>
              Trong $L = -\big[y\log(a) + (1-y)\log(1-a)\big]$, hai số $y$ và $(1-y)$ giống như <strong>hai công tắc điện trái ngược nhau</strong>:
              <br/>&bull; Khi mẫu thật là <strong>$y=1$</strong>: công tắc đầu bật ($1$), công tắc sau tắt ($0$) $\implies$ chỉ còn $L = -\log(a)$. Nếu mô hình đoán $a = 0.99 \implies L \approx 0.01$ (thưởng, phạt cực nhỏ); nếu đoán sai $a = 0.01 \implies L \approx 4.6$ (phạt nặng!).
              <br/>&bull; Khi mẫu thật là <strong>$y=0$</strong>: chỉ còn $L = -\log(1-a)$. Nếu đoán $a = 0.01 \implies L \approx 0.01$; nếu đoán liều $a = 0.99 \implies L \approx 4.6$!
              <br/><em>(Chú ý: không dùng MSE $(a-y)^2$ với Sigmoid vì MSE kết hợp Sigmoid tạo mặt hàm không lồi, dễ kẹt cực tiểu địa phương; còn BCE là hàm <strong>lồi</strong>!)</em>
            </div>

            <div class="callout callout-exam" style="flex:1; display:flex; flex-direction:column; justify-content:center;">
              <span class="callout-title">🎯 CHỐT NHANH ĐỀ THI CAO HỌC UIT — CÂU 21 (Đáp án: G)</span>
              <p style="margin-bottom:3px;"><strong>Bài toán tìm hàm mất mát của Logistic Regression (Negative Log-Likelihood / Binary Cross-Entropy):</strong> Đừng bị rối khi thấy đề cho biểu thức có dấu tích $\prod$ hay dấu tổng $\sum$ — <strong>cả hai dạng sau là hoàn toàn tương đương nhau</strong>:</p>
              <div class="formula-box" style="background:#ffffff; border-color:#fcd34d; border-left-color:#d97706; margin:2px 0; padding:4px 6px;">
                $$L = -\log\!\left(\prod_{i=1}^N a_i^{y_i}(1-a_i)^{1-y_i}\right) \;\Longleftrightarrow\; L = -\sum_{i=1}^N \big[y_i\log(a_i) + (1-y_i)\log(1-a_i)\big]$$
              </div>
              <p style="margin-top:2px;"><strong>Mẹo kiểm tra 2 giây:</strong> Áp dụng $\log(\prod_i X_i) = \sum_i \log(X_i)$ và $\log(a^y) = y\log(a)$ để bung dạng tích thành dạng tổng. Vì cả hai phương án đều đúng chuẩn $\implies$ chọn ngay <strong>đáp án G</strong>!</p>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "3. Đạo hàm Sigmoid, Chain Rule, Gradient Descent & Đường biên Quyết định Tuyến tính",
      slideRange: "Slide 19–25",
      html: String.raw`
        <div class="grid-60-40">
          <div style="display:flex; flex-direction:column; gap:5px;">
            <div class="card">
              <h3>3.1. Đạo hàm Sigmoid &amp; Quy tắc Dây chuyền (Chain Rule) cho Gradient (Slide 20–22)</h3>
              <ul>
                <li><strong>Chuỗi tính toán (Forward graph):</strong> $(x_1, x_2, w_1, w_2, b) \longrightarrow z = w_1 x_1 + w_2 x_2 + b \longrightarrow a = \sigma(z) \longrightarrow L = -\big[y\log a + (1-y)\log(1-a)\big]$.</li>
                <li><strong>Bước 1 — Đạo hàm Sigmoid $\sigma'(z)$ (bắt buộc nhớ!):</strong>
                  $$\frac{\partial a}{\partial z} = \sigma'(z) = -\frac{(1+e^{-z})'}{(1+e^{-z})^2} = \frac{e^{-z}}{(1+e^{-z})^2} = \frac{1+e^{-z}-1}{(1+e^{-z})^2} = \frac{1}{1+e^{-z}} - \left(\frac{1}{1+e^{-z}}\right)^2 = \sigma(z)\big(1-\sigma(z)\big) = a(1-a)$$
                </li>
                <li><strong>Bước 2 — Đạo hàm BCE theo $a$ và gộp theo Chain Rule:</strong>
                  $$\frac{\partial L}{\partial a} = -\left(\frac{y}{a} - \frac{1-y}{1-a}\right) = \frac{-y}{a} + \frac{1-y}{1-a} \implies \frac{\partial L}{\partial z} = \frac{\partial L}{\partial a}\frac{\partial a}{\partial z} = \left(\frac{-y}{a} + \frac{1-y}{1-a}\right)a(1-a) = -y(1-a) + (1-y)a = \mathbf{a - y}$$
                </li>
                <li><strong>Bước 3 — Đạo hàm riêng theo từng tham số (nhờ $\frac{\partial z}{\partial w_j} = x_j$ và $\frac{\partial z}{\partial b} = 1$):</strong></li>
              </ul>
              <div class="formula-box">
                $$\frac{\partial L}{\partial w_j} = (a - y)x_j, \qquad \frac{\partial L}{\partial b} = a - y \qquad \Longrightarrow \qquad \nabla_{\mathbf{w}} J = \sum_{i=1}^N \big(a^{(i)} - y^{(i)}\big)\mathbf{x}^{(i)}, \quad \frac{\partial J}{\partial b} = \sum_{i=1}^N \big(a^{(i)} - y^{(i)}\big)$$
              </div>
              <div class="callout callout-intuition" style="margin-top:2px; padding:4px 8px;">
                <span class="callout-title">💡 Trực giác "Dành cho người học chậm": Công thức $(a - y)\mathbf{x}$ kỳ diệu</span>
                Mọi hàm $\log$ và hàm mũ $e^{-z}$ phức tạp đã <strong>tự triệt tiêu sạch</strong>, chỉ còn đúng sai số $(a - y)$ nhân với đầu vào $\mathbf{x}$! Nếu nhãn thật $y=1$ mà đoán $a=0.2$, sai số $a - y = -0.8$, khi trừ Gradient ($\mathbf{w} \leftarrow \mathbf{w} - \eta(a-y)\mathbf{x}$) ta <em>cộng thêm</em> $0.8\eta\mathbf{x}$ để kéo $a$ tăng lên; khi $a \approx y$ thì Gradient $\approx 0$ và mô hình dừng học!
              </div>
            </div>

            <div class="card">
              <h3>3.2. Gradient Descent &amp; Đường biên Quyết định Tuyến tính (Slide 23–25)</h3>
              <ul>
                <li><strong>Thuật toán Gradient Descent (hàm $J(\mathbf{w}, b)$ lồi nên chỉ có 1 cực tiểu toàn cục):</strong> Khởi tạo $(\mathbf{w}, b)$, lặp qua các <em>epoch</em> cập nhật (Slide 23 lấy trung bình chia $N$):
                  $$\mathbf{w} \leftarrow \mathbf{w} - \eta \cdot \frac{1}{N}\sum_{i=1}^N \big(a^{(i)} - y^{(i)}\big)\mathbf{x}^{(i)}, \qquad b \leftarrow b - \eta \cdot \frac{1}{N}\sum_{i=1}^N \big(a^{(i)} - y^{(i)}\big)$$
                </li>
                <li><strong>Suy diễn Đường biên Quyết định (Decision Boundary, Slide 24–25):</strong> Ranh giới phân tách lớp $0$ (đỏ) và lớp $1$ (xanh) nằm tại ngưỡng xác suất $a = 0.5$:
                  $$\frac{1}{1 + e^{-(w_1 x_1 + w_2 x_2 + b)}} = 0.5 \iff 1 + e^{-(w_1 x_1 + w_2 x_2 + b)} = 2 \iff e^{-(w_1 x_1 + w_2 x_2 + b)} = 1 \iff \mathbf{w}^\top\mathbf{x} + b = 0$$
                  Trong mặt phẳng 2D $(x_1, x_2)$, đây là phương trình <strong>đường thẳng tuyến tính</strong>: $\;w_1 x_1 + w_2 x_2 + b = 0 \iff x_2 = \dfrac{-w_1 x_1 - b}{w_2}$.</li>
              </ul>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:5px;">
            <figure class="slide-fig">
              <img src="assets/slides/s10_logreg_p023.png" alt="Slide 23: Gradient Descent trên mặt Loss 3D và hội tụ theo Epoch" style="max-height:70mm;" />
              <figcaption>Slide 23: Bề mặt hàm chi phí $J(\mathbf{w}, b)$ dạng chảo lồi 3D (trên phải) và đường cong Loss giảm đều về gần $0$ qua 20 epoch Gradient Descent (dưới phải).</figcaption>
            </figure>

            <figure class="slide-fig">
              <img src="assets/slides/s10_logreg_p025.png" alt="Slide 25: Đường biên quyết định tuyến tính và bản đồ xác suất" style="max-height:66mm;" />
              <figcaption>Slide 25: Từ dữ liệu 2D (trái) $\to$ đường biên quyết định thẳng $w_1 x_1 + w_2 x_2 + b = 0$ (giữa) $\to$ trường xác suất $\sigma(\mathbf{w}^\top\mathbf{x}+b)$ chuyển sắc mượt từ Đỏ ($0$) sang Xanh ($1$) (phải).</figcaption>
            </figure>

            <div class="callout callout-warn" style="padding:5px 8px;">
              <span class="callout-title">⚠️ Điểm hay nhầm khi thi:</span>
              Logistic Regression có hàm kích hoạt $\sigma(z)$ <em>phi tuyến</em>, nhưng <strong>đường biên quyết định</strong> (ứng với $\sigma(z)=0.5 \iff \mathbf{w}^\top\mathbf{x}+b=0$) vẫn là <strong>tuyến tính (đường thẳng / siêu phẳng)</strong> trong không gian $\mathbf{x}$! Muốn tạo biên cong cần thêm đặc trưng đa thức (feature engineering) hoặc dùng Neural Network.
            </div>
          </div>
        </div>
      `
    }
  ]
});
