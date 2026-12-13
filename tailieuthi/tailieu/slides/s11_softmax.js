window.ML_MODULES.push({
  id: "s11_softmax",
  order: 11,
  code: "MOD 11 · SOFTMAX REG",
  title: "Softmax Regression (Phân lớp đa lớp)",
  sourceFile: "Softmax Regression.pdf",
  examRef: "Câu 22",
  sheets: [
    {
      title: "1. Từ Nhị phân sang Đa lớp C Lớp, One-Hot Vector & Kiến trúc Softmax",
      slideRange: "Slide 1–8",
      html: String.raw`
        <div class="grid-45-55">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>1.1. Từ Nhị phân sang Đa lớp $C$ Lớp &amp; One-Hot Vector (Slide 4–7)</h3>
              <ul>
                <li><strong>Bài toán phân lớp đa lớp:</strong> Cho điểm dữ liệu $\boldsymbol{x} \in \mathbb{R}^d$ (ví dụ $\boldsymbol{x} = (x_1, x_2)$ thuộc 3 lớp: Đỏ $0$, Xanh lá $1$, Xanh dương $2$). Mô hình cần xuất vector xác suất $\boldsymbol{a} = (a_1, \dots, a_C)^\top \in [0, 1]^C$, trong đó $a_k = P(y = k \mid \boldsymbol{x})$ và bắt buộc thỏa điều kiện tổng bằng $1$: $\sum_{k=1}^C a_k = 1$.</li>
                <li><strong>Biểu diễn One-Hot Vector $\boldsymbol{y} \in \{0, 1\}^C$ (Slide 5):</strong> Mã hóa nhãn rời rạc thành vector $C$ chiều có đúng <strong>một phần tử bằng $1$</strong> tại vị trí lớp đúng, các phần tử còn lại bằng $0$ (tránh ngộ nhận thứ tự giả tạo $0 &lt; 1 &lt; 2$):
                  $$\text{Đỏ }(0) \sim \begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix}, \qquad \text{Xanh lá }(1) \sim \begin{bmatrix} 0 \\ 1 \\ 0 \end{bmatrix}, \qquad \text{Xanh dương }(2) \sim \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix}$$
                </li>
                <li><strong>Vì sao $C$ mô hình Logistic độc lập thất bại? (Slide 6–7):</strong> Một mô hình Logistic chỉ cho $a = \sigma(z) \in (0, 1)$ cho 2 lớp. Nếu dựng $C$ bộ phân lớp Logistic riêng lẻ $a_k = \sigma(z_k) = \frac{1}{1+e^{-z_k}}$ với $z_k = \boldsymbol{w}_k^\top \boldsymbol{x} + b_k$, mỗi xác suất $a_k$ được tính <em>độc lập</em> nên <strong>không thể ràng buộc $\sum_{k=1}^C a_k = 1$</strong>.</li>
              </ul>
            </div>

            <div class="card" style="flex:1;">
              <h3>1.2. Kiến trúc Softmax Regression &amp; Hàm Softmax (Slide 7–8)</h3>
              <ul>
                <li>Tính đồng thời $C$ điểm số tuyến tính (<em>logits</em>) qua ma trận trọng số $W \in \mathbb{R}^{C \times d}$ và vector độ chệch $\boldsymbol{b} \in \mathbb{R}^C$, rồi áp dụng hàm <code>softmax</code> chuẩn hóa trên toàn bộ $C$ lớp:</li>
              </ul>
              <div class="formula-box">
                $$\boldsymbol{z} = W\boldsymbol{x} + \boldsymbol{b}, \qquad a_k = \operatorname{softmax}(\boldsymbol{z})_k = \frac{e^{z_k}}{\sum_{j=1}^C e^{z_j}} \quad (k = 1, \dots, C) \implies a_k \in (0, 1),\; \sum_{k=1}^C a_k = 1$$
              </div>
              <ul>
                <li><strong>Dự đoán nhãn cuối cùng:</strong> Chọn lớp có xác suất (hoặc logit) cao nhất: $\hat{y} = \arg\max_{k} a_k = \arg\max_{k} z_k$ (vì $e^{z_k}$ đồng biến và chia chung mẫu số dương $\sum_j e^{z_j}$).</li>
              </ul>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <figure class="slide-fig">
              <img src="assets/slides/s11_softmax_p008.png" alt="Slide 8: Kiến trúc mạng Softmax Regression và tham số W, b" style="max-height:110mm;" />
              <figcaption>Slide 8: Sơ đồ Softmax Regression ($C=3, d=2$): từ $\boldsymbol{x}$ tính $\boldsymbol{z} = W\boldsymbol{x}+\boldsymbol{b}$, sau đó dùng chung mẫu số $\sum_j e^{z_j}$ để tạo phân phối xác suất $\boldsymbol{a}$ có tổng bằng $1$.</figcaption>
            </figure>

            <div class="callout callout-intuition" style="flex:1;">
              <span class="callout-title">💡 Giải thích "Dành cho người học chậm": Tại sao gọi là "Soft-max"?</span>
              <ul style="padding-left:16px; margin-top:3px; display:flex; flex-direction:column; gap:4px;">
                <li><strong>Soft-max là bản làm mượt của <code>argmax</code>:</strong> Hàm <code>argmax</code> chỉ trả về vector cứng $[1,0,0]$ (bậc thang gián đoạn, đạo hàm bằng $0$ hoặc không tồn tại) nên không thể học bằng Gradient Descent.</li>
                <li><strong>Hai bước tạo xác suất:</strong> Hàm mũ $e^{z_k}$ biến mọi logit $z_k \in \mathbb{R}$ (kể cả âm) thành số <em>dương</em> và khuếch đại chênh lệch (số lớn vượt trội hẳn); sau đó chia cho tổng $\sum_j e^{z_j}$ để ép tổng thành $100\%$. Nhờ vậy vừa giữ ý nghĩa "chọn lớp lớn nhất" vừa trơn mượt khả vi khắp nơi!</li>
              </ul>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "2. Bất biến Dịch chuyển, Thủ thuật Log-Sum-Exp & Ví dụ Tính xuôi",
      slideRange: "Slide 8–9 · Ổn định số",
      html: String.raw`
        <div class="grid-55-45">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>2.1. Bất biến Dịch chuyển (Shift Invariance) &amp; Tránh Tràn số (Slide 8)</h3>
              <ul>
                <li><strong>Tính chất Bất biến dịch chuyển:</strong> Cộng hoặc trừ cùng một hằng số $c \in \mathbb{R}$ vào mọi phần tử của vector $\boldsymbol{z}$ hoàn toàn <em>không làm thay đổi</em> phân phối xác suất đầu ra:
                  $$\frac{e^{z_k - c}}{\sum_{j=1}^C e^{z_j - c}} = \frac{e^{-c} e^{z_k}}{e^{-c} \sum_{j=1}^C e^{z_j}} = \frac{e^{z_k}}{\sum_{j=1}^C e^{z_j}} = a_k$$
                </li>
                <li><strong>Chọn $c = \max_{j=1,\dots,C} z_j$:</strong> Khi đó mọi hiệu số thỏa $z_k - c \le 0 \implies e^{z_k - c} \in (0, 1]$, triệt tiêu hoàn toàn lỗi <strong>tràn số trên (overflow)</strong> khi $z_k$ lớn (ví dụ $e^{1000} = \infty$), đồng thời có ít nhất một số hạng $e^{0} = 1$ ở mẫu số nên tránh lỗi <strong>chia cho $0$ (underflow)</strong>.</li>
              </ul>
            </div>

            <div class="card">
              <h3>2.2. Thủ thuật Log-Sum-Exp (LSE) trong Tính Log-Softmax &amp; Loss</h3>
              <p>Khi tính Cross-Entropy cần $\log(a_k) = z_k - \log\sum_{j=1}^C e^{z_j}$. Nếu tính $a_k$ trước rồi lấy $\log$, xác suất rất nhỏ dễ làm tròn về $0$ gây lỗi $\log(0) = -\infty$. Áp dụng <strong>Log-Sum-Exp Trick</strong> với $c = \max_j z_j$:</p>
              <div class="formula-box">
                $$\operatorname{LSE}(\boldsymbol{z}) = \log \sum_{j=1}^C e^{z_j} = c + \log \sum_{j=1}^C e^{z_j - c}, \qquad \log a_k = z_k - c - \log \sum_{j=1}^C e^{z_j - c}$$
              </div>
              <ul>
                <li>Trong PyTorch, <code>nn.CrossEntropyLoss()</code> gộp sẵn <code>LogSoftmax</code> (dùng Log-Sum-Exp) + <code>NLLLoss</code>, nên mô hình chỉ trả về <strong>logits thô</strong> $\boldsymbol{z} = W\boldsymbol{x}+\boldsymbol{b}$, tuyệt đối không gọi <code>torch.softmax</code> trước!</li>
              </ul>
            </div>

            <div class="card" style="flex:1;">
              <h3>2.3. Ví dụ Tính xuôi Chi tiết (Forward Pass — Slide 9)</h3>
              <p>Với $\boldsymbol{x} = [-0.1,\; 1.4]^\top$, mô hình tính logits $\boldsymbol{z} = W\boldsymbol{x}+\boldsymbol{b} = [6.699,\; 1.901,\; -6.803]^\top$. Trừ $c = \max z = 6.699$ thu được $[0,\; -4.798,\; -13.502]^\top$, lũy thừa $e^{z_k-c} = [1.0,\; 0.0082,\; 1.4\times 10^{-6}]^\top$, chuẩn hóa cho $\boldsymbol{a} = [0.992,\; 0.008,\; 0.000]^\top \implies$ dự đoán <strong>nhãn 0 (Đỏ)</strong> với độ tin cậy $99.2\%$.</p>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <figure class="slide-fig" style="padding:8px;">
              <svg viewBox="0 0 430 225" width="100%" style="max-height:82mm; background:#ffffff; border-radius:4px;">
                <text x="215" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e293b">Luồng Forward Ổn định số (Shift + Log-Sum-Exp — Slide 9)</text>

                <!-- Box 1: Input x -->
                <rect x="12" y="42" width="76" height="62" rx="6" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.3"/>
                <text x="50" y="61" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">Đầu vào x</text>
                <text x="50" y="79" text-anchor="middle" font-size="9.5" fill="#334155">[-0.1, 1.4]ᵀ</text>
                <text x="50" y="95" text-anchor="middle" font-size="8.5" fill="#64748b">d = 2</text>

                <line x1="88" y1="73" x2="112" y2="73" stroke="#475569" stroke-width="1.4"/>
                <polygon points="112,73 105,69 105,77" fill="#475569"/>

                <!-- Box 2: Logits z -->
                <rect x="114" y="34" width="96" height="78" rx="6" fill="#f8fafc" stroke="#64748b" stroke-width="1.3"/>
                <text x="162" y="51" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">z = Wx + b</text>
                <text x="162" y="68" text-anchor="middle" font-size="9" fill="#b91c1c">z₀ =  6.699 (max)</text>
                <text x="162" y="83" text-anchor="middle" font-size="9" fill="#334155">z₁ =  1.901</text>
                <text x="162" y="98" text-anchor="middle" font-size="9" fill="#334155">z₂ = -6.803</text>

                <line x1="210" y1="73" x2="234" y2="73" stroke="#475569" stroke-width="1.4"/>
                <polygon points="234,73 227,69 227,77" fill="#475569"/>

                <!-- Box 3: Shifted z - c -->
                <rect x="236" y="34" width="92" height="78" rx="6" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.3"/>
                <text x="282" y="51" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">z − max(z)</text>
                <text x="282" y="68" text-anchor="middle" font-size="9" font-weight="700" fill="#b45309"> 0.000 (e⁰ = 1)</text>
                <text x="282" y="83" text-anchor="middle" font-size="9" fill="#334155">-4.798</text>
                <text x="282" y="98" text-anchor="middle" font-size="9" fill="#334155">-13.502</text>

                <line x1="328" y1="73" x2="348" y2="73" stroke="#475569" stroke-width="1.4"/>
                <polygon points="348,73 341,69 341,77" fill="#475569"/>

                <!-- Box 4: Softmax a -->
                <rect x="350" y="34" width="70" height="78" rx="6" fill="#ecfdf5" stroke="#10b981" stroke-width="1.4"/>
                <text x="385" y="51" text-anchor="middle" font-size="10" font-weight="700" fill="#065f46">Xác suất a</text>
                <text x="385" y="68" text-anchor="middle" font-size="9.5" font-weight="700" fill="#047857">0.992 ★</text>
                <text x="385" y="83" text-anchor="middle" font-size="9" fill="#334155">0.008</text>
                <text x="385" y="98" text-anchor="middle" font-size="9" fill="#334155">0.000</text>

                <!-- Bottom comparison: Overflow vs Safe -->
                <rect x="14" y="132" width="194" height="80" rx="6" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.2"/>
                <text x="111" y="150" text-anchor="middle" font-size="9.8" font-weight="700" fill="#991b1b">Cách ngây thơ (Không trừ max)</text>
                <text x="111" y="168" text-anchor="middle" font-size="9" fill="#7f1d1d">Nếu z = [1000, 999, 0]</text>
                <text x="111" y="185" text-anchor="middle" font-size="9" fill="#7f1d1d">e¹⁰⁰⁰ = ∞ → ∞ / ∞ = NaN!</text>
                <text x="111" y="201" text-anchor="middle" font-size="8.5" fill="#991b1b">log(a₂) = log(0) = −∞</text>

                <rect x="222" y="132" width="196" height="80" rx="6" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1.2"/>
                <text x="320" y="150" text-anchor="middle" font-size="9.8" font-weight="700" fill="#065f46">Dùng Shift + Log-Sum-Exp</text>
                <text x="320" y="168" text-anchor="middle" font-size="9" fill="#064e3b">z − 1000 = [0, −1, −1000]</text>
                <text x="320" y="185" text-anchor="middle" font-size="9" fill="#064e3b">e⁰=1, e⁻¹=0.368, mẫu ≥ 1 luôn an toàn</text>
                <text x="320" y="201" text-anchor="middle" font-size="8.5" fill="#065f46">a ≈ [0.731, 0.269, 0.000]</text>
              </svg>
              <figcaption>Minh họa quy trình trừ $\max z$ và Log-Sum-Exp giúp giữ nguyên phân phối xác suất nhưng loại bỏ hoàn toàn tràn số <code>NaN</code>.</figcaption>
            </figure>

            <div class="callout callout-intuition" style="flex:1;">
              <span class="callout-title">💡 Giải thích "Dành cho người học chậm": Mẹo trừ $\max z$</span>
              <p>Giống như đo chiều cao của 3 người bằng cách trừ đi chiều cao của <strong>người cao nhất</strong> ($0,\; -3\text{cm},\; -15\text{cm}$): độ chênh lệch tương đối giữa mọi người vẫn y hệt như cũ, nhưng toàn bộ con số đều $\le 0$ nên hàm mũ $e^{z_k - \max z}$ không bao giờ vượt quá $1$ để làm tràn bộ nhớ!</p>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "3. Ước lượng Hợp lý Cực đại (MLE), Categorical Cross-Entropy & Gradient w.r.t. Logits",
      slideRange: "Slide 10–27 · Trọng tâm Câu 22",
      html: String.raw`
        <div class="grid-55-45">
          <div style="display:flex; flex-direction:column; gap:5px;">
            <div class="card">
              <h3>3.1. Từ MLE đến Hàm Mất mát Categorical Cross-Entropy (Slide 11–15)</h3>
              <ul>
                <li><strong>Khớp dự đoán $\boldsymbol{a}^{(i)}$ với nhãn one-hot $\boldsymbol{y}^{(i)}$ (Slide 13):</strong> Vì $\boldsymbol{y}^{(i)} \in \{0,1\}^C$ chỉ có đúng $y_c^{(i)} = 1$ tại lớp thật $c$, xác suất mô hình gán cho nhãn đúng của mẫu $i$ viết gọn là $\prod_{k=1}^C (a_k^{(i)})^{y_k^{(i)}} = a_c^{(i)}$. <em>(Ví dụ: $\boldsymbol{y}^{(i)}=(1,0,0)$, $\boldsymbol{a}^{(i)}=(0.9,0.1,0) \implies 0.9^1 \cdot 0.1^0 \cdot 0^0 = 0.9$).</em></li>
                <li><strong>Cực đại hóa Hợp lý (MLE) trên $N$ mẫu i.i.d. (Slide 14):</strong> Lấy $\log$ biến tích thành tổng (giữ nguyên điểm cực đại), rồi đổi dấu thành bài toán cực tiểu hóa <strong>Categorical Cross-Entropy (CE) Loss</strong>:</li>
              </ul>
              <div class="formula-box">
                $$\widehat{W}, \widehat{\boldsymbol{b}} = \arg\max_{W,\boldsymbol{b}} \prod_{i=1}^N \prod_{k=1}^C \left(a_k^{(i)}\right)^{y_k^{(i)}} = \arg\min_{W,\boldsymbol{b}} \underbrace{\left(-\sum_{i=1}^N \sum_{k=1}^C y_k^{(i)} \log\!\left(a_k^{(i)}\right)\right)}_{L(W,\boldsymbol{b}) \;\text{(hoặc } J(W,\boldsymbol{b})\text{)}}$$
              </div>
            </div>

            <div class="card" style="flex:1;">
              <h3>3.2. Dẫn xuất Gradient theo Logits $\frac{\partial L}{\partial z_k}$ &amp; $\nabla_W L, \nabla_{\boldsymbol{b}} L$ (Slide 17–27)</h3>
              <ul>
                <li>Xét 1 điểm $(\boldsymbol{x}, \boldsymbol{y})$ với $L = -\sum_{j=1}^C y_j \log(a_j)$. Theo quy tắc dây chuyền $\boldsymbol{x} \to \boldsymbol{z} \to \boldsymbol{a} \to L$: (1) $\frac{\partial z_m}{\partial w_{m,n}} = x_n$, $\frac{\partial z_m}{\partial b_m} = 1$; (2) $\frac{\partial L}{\partial a_i} = -\frac{y_i}{a_i}$.</li>
                <li><strong>Jacobian của Softmax $\frac{\partial \boldsymbol{a}}{\partial \boldsymbol{z}}$ (Slide 20–23):</strong> Dùng đạo hàm thương số cho $a_i = \frac{e^{z_i}}{\sum_j e^{z_j}}$:
                  $$\frac{\partial a_i}{\partial z_m} = \begin{cases} a_m(1 - a_m) & \text{nếu } i = m \\ -a_m a_i & \text{nếu } i \neq m \end{cases} \quad \Longleftrightarrow \quad \frac{\partial \boldsymbol{a}}{\partial \boldsymbol{z}} = \boldsymbol{a}\mathbf{1}^\top \circ (\mathbf{I} - \mathbf{1}\boldsymbol{a}^\top)$$
                </li>
                <li><strong>Rút gọn Gradient theo từng logit $z_k$ (Slide 25–26):</strong> Nhờ tính chất one-hot $\sum_{i=1}^C y_i = 1$:
                  $$\frac{\partial L}{\partial z_k} = \sum_{i=1}^C \left(-\frac{y_i}{a_i}\right)\frac{\partial a_i}{\partial z_k} = -y_k(1-a_k) + \sum_{i \neq k} y_i a_k = a_k\sum_{i=1}^C y_i - y_k = a_k - y_k \implies \frac{\partial L}{\partial \boldsymbol{z}} = \boldsymbol{a} - \boldsymbol{y}$$
                </li>
                <li><strong>Gradient hoàn chỉnh trên $N$ mẫu (Slide 24 &amp; 27):</strong>
                  $$\nabla_W L = \sum_{i=1}^N \left(\boldsymbol{a}^{(i)} - \boldsymbol{y}^{(i)}\right){\boldsymbol{x}^{(i)}}^\top \in \mathbb{R}^{C \times d}, \qquad \nabla_{\boldsymbol{b}} L = \sum_{i=1}^N \left(\boldsymbol{a}^{(i)} - \boldsymbol{y}^{(i)}\right) \in \mathbb{R}^C$$
                </li>
              </ul>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:5px;">
            <figure class="slide-fig">
              <img src="assets/slides/s11_softmax_p015.png" alt="Slide 15: Đồ thị tính toán Softmax Regression và Cross-Entropy Loss" style="max-height:86mm;" />
              <figcaption>Slide 15: Toàn bộ luồng tính xuôi từ đặc trưng $\boldsymbol{x}$ qua logits $\boldsymbol{z}$, xác suất $\boldsymbol{a}$ tới hàm mất mát Cross-Entropy $L$.</figcaption>
            </figure>

            <div class="callout callout-intuition">
              <span class="callout-title">💡 Giải thích "Dành cho người học chậm": Phép màu triệt tiêu $\boldsymbol{a} - \boldsymbol{y}$</span>
              <p>Dù Jacobian của <code>softmax</code> ($C \times C$) và đạo hàm của <code>log</code> nhìn rất phức tạp, nhưng khi ghép đôi <strong>Softmax + Cross-Entropy</strong>, mẫu số $a_i$ triệt tiêu sạch sẽ, để lại đúng phần sai lệch <strong>(Dự đoán $-$ Đáp án đúng) $= \boldsymbol{a} - \boldsymbol{y}$</strong>! Nếu lớp đúng được đoán quá thấp ($a_c = 0.1 &lt; y_c = 1$), sai số âm $-0.9$ kéo $\boldsymbol{w}_c$ tiến về phía $+\boldsymbol{x}$ để tăng điểm lớp $c$.</p>
            </div>

            <div class="callout callout-exam" style="flex:1;">
              <span class="callout-title">🎯 CHỐT NHANH ĐỀ THI CAO HỌC UIT — CÂU 22</span>
              <p><strong>Câu 22:</strong> Mô hình Softmax Regression với $N$ mẫu, $C$ lớp, đầu ra xác suất $\boldsymbol{a}=(a_1,\dots,a_C) \in [0,1]^C$ và nhãn one-hot $\boldsymbol{y}=(y_1,\dots,y_C) \in \{0,1\}^C$. Hàm mất mát $L$ cho cả tập dữ liệu là:</p>
              <div class="formula-box" style="margin:4px 0; background:#fff7ed; border-color:#fdba74; border-left-color:#d97706;">
                $$L = -\sum_{i=1}^N \sum_{k=1}^C y_k^{(i)} \log\!\left(a_k^{(i)}\right) \quad \Longrightarrow \quad \textbf{Chọn Đáp án A}$$
              </div>
              <ul style="padding-left:16px;">
                <li><strong>Bẫy B:</strong> Thiếu dấu trừ <code>−</code> phía trước (vì $a_k \in (0,1)$ nên $\log a_k &lt; 0$; thiếu dấu trừ sẽ khiến tối thiểu hóa $L$ đẩy $a_k \to 0$!).</li>
                <li><strong>Bẫy C, D:</strong> Sai số bình phương / trị tuyệt đối không tương thích với xác suất Softmax.</li>
              </ul>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "4. So sánh Softmax vs Logistic vs One-vs-Rest (OvR), Biên Tuyến tính & MNIST",
      slideRange: "Slide 28–35",
      html: String.raw`
        <div class="grid-50-50 grid-2">
          <div style="display:flex; flex-direction:column; gap:5px;">
            <div class="card">
              <h3>4.1. So sánh: Logistic ($C=2$) vs. One-vs-Rest (OvR) vs. Softmax</h3>
              <table class="compact-table">
                <thead>
                  <tr>
                    <th style="width:20%;">Tiêu chí</th>
                    <th style="width:26%;">Logistic ($C=2$)</th>
                    <th style="width:27%;">One-vs-Rest (OvR / $C$ Sigmoid)</th>
                    <th style="width:27%;">Softmax ($C$ lớp)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Nhãn &amp; Đầu ra</strong></td>
                    <td>$y \in \{0,1\}$, $a=\sigma(z) \in (0,1)$</td>
                    <td>$C$ bộ Logistic độc lập $a_k = \sigma(z_k)$</td>
                    <td>One-hot $\boldsymbol{y} \in \{0,1\}^C$, $\sum_{k=1}^C a_k = 1$</td>
                  </tr>
                  <tr>
                    <td><strong>Tham số</strong></td>
                    <td>$\boldsymbol{w}\in\mathbb{R}^d, b\in\mathbb{R}$ ($d+1$)</td>
                    <td>$C$ cặp $(\boldsymbol{w}_k, b_k)$ độc lập</td>
                    <td>$W \in \mathbb{R}^{C\times d}, \boldsymbol{b}\in\mathbb{R}^C$ ($C-1$ bậc tự do)</td>
                  </tr>
                  <tr>
                    <td><strong>Hàm mất mát</strong></td>
                    <td>Binary Cross-Entropy (BCE)</td>
                    <td>Tổng $C$ hàm BCE riêng lẻ</td>
                    <td>Categorical CE: $-\sum_i\sum_k y_k^{(i)}\log a_k^{(i)}$</td>
                  </tr>
                  <tr>
                    <td><strong>Khi nào dùng?</strong></td>
                    <td>Phân lớp nhị phân chuẩn</td>
                    <td><em>Multi-label</em> (1 ảnh có nhiều nhãn) hoặc tách nhị phân; không chuẩn hóa $\sum a_k = 1$</td>
                    <td><em>Multi-class</em> (các lớp loại trừ lẫn nhau: mỗi mẫu đúng 1 nhãn)</td>
                  </tr>
                </tbody>
              </table>
              <p><strong>Liên hệ $C=2$:</strong> $a_1 = \frac{e^{z_1}}{e^{z_1}+e^{z_2}} = \frac{1}{1+e^{-(z_1-z_2)}} = \sigma(z_1-z_2)$ với $\boldsymbol{w}=\boldsymbol{w}_1-\boldsymbol{w}_2$, $b=b_1-b_2$. Vậy <strong>Logistic là trường hợp riêng của Softmax khi $C=2$</strong> (BCE là Categorical CE thu gọn).</p>
            </div>

            <div class="card">
              <h3>4.2. Gradient Descent, Biên Tuyến tính &amp; Thực nghiệm MNIST (Slide 28–35)</h3>
              <ul>
                <li><strong>Cập nhật GD (Slide 28):</strong> $W \leftarrow W - \alpha \frac{1}{N}\sum_{i=1}^N (\boldsymbol{a}^{(i)}-\boldsymbol{y}^{(i)}){\boldsymbol{x}^{(i)}}^\top$, $\boldsymbol{b} \leftarrow \boldsymbol{b} - \alpha \frac{1}{N}\sum_{i=1}^N (\boldsymbol{a}^{(i)}-\boldsymbol{y}^{(i)})$.</li>
                <li><strong>Biên quyết định tuyến tính:</strong> $a_j = a_k \iff z_j = z_k \iff (\boldsymbol{w}_j - \boldsymbol{w}_k)^\top \boldsymbol{x} + (b_j - b_k) = 0$ — tạo <strong>siêu phẳng</strong> chia không gian thành $C$ miền lồi (<em>Discriminative</em> vs LDA <em>Generative</em>).</li>
                <li><strong>Thực nghiệm MNIST (Slide 30–35):</strong> Ảnh $28\times 28$ duỗi thành $\boldsymbol{x} \in \mathbb{R}^{784}$ vào <code>nn.Linear(784, 10)</code> ($7850$ tham số), SGD (<code>lr=0.001</code>, 5 epochs) đạt <strong>84.77%</strong>. Hàng $\boldsymbol{w}_k$ là <em>khuôn mẫu (template)</em> của chữ số $k$.</li>
              </ul>
            </div>

            <div class="callout callout-warn" style="flex:1;">
              <span class="callout-title">⚠️ 3 Bẫy Thường gặp khi Cài đặt &amp; Thi (Slide 30–34)</span>
              <p><strong>1.</strong> <code>nn.CrossEntropyLoss()</code> nhận <strong>logits thô</strong> (tự chạy <code>LogSoftmax</code>); <strong>2.</strong> Bất biến dịch chuyển tạo $C-1$ bậc tự do độc lập; <strong>3.</strong> Softmax thuần không tách được dữ liệu phi tuyến (như XOR) nếu không qua tầng ẩn (MLP).</p>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px; justify-content:space-between;">
            <figure class="slide-fig">
              <img src="assets/slides/s11_softmax_p028.png" alt="Slide 28: Quá trình giảm Loss, biên quyết định thẳng và heatmap xác suất" style="max-height:74mm;" />
              <figcaption>Slide 28: Hàm Loss giảm mượt sau 40 epochs ($\alpha=2.0$); 3 đường biên quyết định thẳng phân chia 3 vùng xác suất liên tục (Heatmap).</figcaption>
            </figure>

            <figure class="slide-fig">
              <img src="assets/slides/s11_softmax_p035.png" alt="Slide 35: Trực quan hóa ma trận trọng số W trên tập MNIST" style="max-height:74mm;" />
              <figcaption>Slide 35: Reshape hàng trọng số lớp 0 ($784$ chiều) thành ảnh $28\times 28$ lộ rõ khuôn mẫu chữ số 0 (template matching).</figcaption>
            </figure>
          </div>
        </div>
      `
    }
  ]
});
