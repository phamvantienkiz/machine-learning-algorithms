window.ML_MODULES.push({
  id: "s11_softmax",
  order: 11,
  code: "MOD 11 · SOFTMAX REG",
  title: "Softmax Regression (Phân lớp đa lớp)",
  sourceFile: "Softmax Regression.pdf",
  examRef: "Câu 22",
  sheets: [
    {
      title: "1. Mở rộng Đa lớp C Lớp, One-Hot Vector, Hàm Softmax & Ổn định Số",
      slideRange: "Slide 1–9",
      html: String.raw`
        <div class="grid-60-40">
          <div style="display:flex; flex-direction:column; gap:5px;">
            <div class="card">
              <h3>1.1. Từ Nhị phân sang Đa lớp $C$ Lớp &amp; Biểu diễn One-Hot Vector (Slide 4–7)</h3>
              <ul>
                <li><strong>Bài toán phân lớp đa lớp:</strong> Cho điểm dữ liệu $\boldsymbol{x} \in \mathbb{R}^d$ (ví dụ $\boldsymbol{x} = (x_1, x_2)$ thuộc 3 lớp: Đỏ $0$, Xanh lá $1$, Xanh dương $2$). Mô hình cần xuất vector xác suất $\boldsymbol{a} = (a_1, \dots, a_C)^\top \in [0, 1]^C$, trong đó $a_k = P(y = k \mid \boldsymbol{x})$ và bắt buộc thỏa $\sum_{k=1}^C a_k = 1$.</li>
                <li><strong>Biểu diễn One-Hot Vector $\boldsymbol{y} \in \{0, 1\}^C$ (Slide 5):</strong> Mã hóa nhãn rời rạc thành vector $C$ chiều có đúng <strong>một phần tử bằng $1$</strong> tại vị trí lớp đúng, các phần tử còn lại bằng $0$ (tránh ngộ nhận thứ tự $0 &lt; 1 &lt; 2$):
                  $$\text{Đỏ }(0) \sim \begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix}, \qquad \text{Xanh lá }(1) \sim \begin{bmatrix} 0 \\ 1 \\ 0 \end{bmatrix}, \qquad \text{Xanh dương }(2) \sim \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix}$$
                </li>
                <li><strong>Vì sao $C$ mô hình Logistic độc lập thất bại? (Slide 6–7):</strong> Một mô hình Logistic chỉ cho $a = \sigma(z) \in (0, 1)$ cho 2 lớp. Nếu dựng $C$ bộ phân lớp Logistic riêng lẻ $a_k = \sigma(z_k) = \frac{1}{1+e^{-z_k}}$ với $z_k = \boldsymbol{w}_k^\top \boldsymbol{x} + b_k$, mỗi xác suất $a_k$ được tính <em>độc lập</em> nên <strong>không thể ràng buộc $\sum_{k=1}^C a_k = 1$</strong>.</li>
              </ul>
            </div>

            <div class="card">
              <h3>1.2. Hàm Softmax &amp; Tính chất Bất biến Dịch chuyển (Numerical Stability)</h3>
              <ul>
                <li><strong>Kiến trúc Softmax Regression (Slide 7–8):</strong> Tính đồng thời $C$ điểm số tuyến tính (<em>logits</em>) qua ma trận trọng số $W \in \mathbb{R}^{C \times d}$ và vector bias $\boldsymbol{b} \in \mathbb{R}^C$, rồi áp dụng hàm <code>softmax</code> chuẩn hóa trên tất cả $C$ lớp:</li>
              </ul>
              <div class="formula-box">
                $$\boldsymbol{z} = W\boldsymbol{x} + \boldsymbol{b}, \qquad a_k = \operatorname{softmax}(\boldsymbol{z})_k = \frac{e^{z_k}}{\sum_{j=1}^C e^{z_j}} \quad (k = 1, \dots, C) \implies a_k \in (0, 1),\; \sum_{k=1}^C a_k = 1$$
              </div>
              <ul>
                <li><strong>Bất biến dịch chuyển (Shift Invariance) &amp; Tránh tràn số (Numerical Stability):</strong> Cộng hoặc trừ cùng một hằng số $c$ vào mọi $z_k$ <em>không làm thay đổi</em> phân phối xác suất đầu ra:
                  $$\frac{e^{z_k - c}}{\sum_{j=1}^C e^{z_j - c}} = \frac{e^{-c} e^{z_k}}{e^{-c} \sum_{j=1}^C e^{z_j}} = \frac{e^{z_k}}{\sum_{j=1}^C e^{z_j}} = a_k$$
                  Trong cài đặt thực tế, luôn chọn $c = \max_{j=1,\dots,C} z_j$. Khi đó $z_k - c \le 0 \implies e^{z_k - c} \in (0, 1]$, triệt tiêu lỗi <strong>tràn số trên (overflow)</strong> khi $z_k$ lớn (ví dụ $e^{1000} = \infty$), đồng thời có ít nhất một số hạng $e^{0} = 1$ ở mẫu số nên tránh lỗi chia cho $0$.
                </li>
              </ul>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:5px;">
            <figure class="slide-fig">
              <img src="assets/slides/s11_softmax_p008.png" alt="Slide 8: Kiến trúc mạng Softmax Regression và tham số W, b" style="max-height:58mm;" />
              <figcaption>Slide 8: Sơ đồ Softmax Regression ($C=3, d=2$): từ $\boldsymbol{x}$ tính $\boldsymbol{z} = W\boldsymbol{x}+\boldsymbol{b}$, sau đó dùng chung mẫu số $\sum_j e^{z_j}$ để tạo $\boldsymbol{a}$ có tổng bằng $1$.</figcaption>
            </figure>

            <div class="callout callout-intuition">
              <span class="callout-title">💡 Giải thích "Dành cho người học chậm": Tại sao gọi là "Soft-max" và mẹo trừ $\max z$?</span>
              <ul style="padding-left:14px; margin-top:2px;">
                <li><strong>Soft-max là bản làm mượt của $\arg\max$:</strong> Hàm <code>argmax</code> chỉ trả về $[1,0,0]$ nên bậc thang không khả vi. Hàm mũ $e^{z_k}$ biến mọi $z_k$ thành số dương và <em>khuếch đại khoảng cách</em> (số lớn vượt trội hẳn), rồi chia tổng để đổi sang phần trăm — vừa giữ ý nghĩa "chọn lớn nhất" vừa trơn mượt để tính đạo hàm.</li>
                <li><strong>Mẹo trừ $\max z$:</strong> Giống đo chiều cao bằng cách trừ đi chiều cao của người cao nhất ($0, -3\text{cm}, -15\text{cm}$): độ chênh lệch giữa mọi người y hệt như cũ, nhưng không bao giờ bị con số khổng lồ làm tràn bộ nhớ!</li>
              </ul>
            </div>

            <div class="card" style="padding:6px 8px;">
              <h3>1.3. Ví dụ Tính xuôi (Forward Pass — Slide 9)</h3>
              <p style="font-size:8.4pt; color:var(--text-sub);">Với $\boldsymbol{x} = [-0.1,\; 1.4]^\top$, mô hình tính $\boldsymbol{z} = W\boldsymbol{x}+\boldsymbol{b} = [6.699,\; 1.901,\; -6.803]^\top$. Trừ $\max z = 6.699$ được $[0,\; -4.798,\; -13.502]^\top$, qua <code>softmax</code> cho $\boldsymbol{a} = [0.992,\; 0.008,\; 0.000]^\top$ $\implies$ dự đoán <strong>nhãn 0 (Đỏ)</strong> với độ tin cậy $99.2\%$.</p>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "2. Ước lượng Hợp lý Cực đại (MLE), Categorical Cross-Entropy & Đạo hàm Gradient",
      slideRange: "Slide 10–27 · Câu 22",
      html: String.raw`
        <div class="grid-60-40">
          <div style="display:flex; flex-direction:column; gap:5px;">
            <div class="card">
              <h3>2.1. Từ MLE đến Hàm Mất mát Categorical Cross-Entropy (Slide 11–15)</h3>
              <ul>
                <li><strong>Khớp dự đoán $\boldsymbol{a}^{(i)}$ với nhãn one-hot $\boldsymbol{y}^{(i)}$ (Slide 13):</strong> Vì $\boldsymbol{y}^{(i)} \in \{0,1\}^C$ chỉ có đúng $y_c^{(i)} = 1$ tại lớp thật $c$, xác suất mô hình gán cho nhãn đúng của mẫu $i$ viết gọn là $\prod_{k=1}^C (a_k^{(i)})^{y_k^{(i)}} = a_c^{(i)}$. <em>(Ví dụ: $\boldsymbol{y}^{(i)}=(1,0,0)$, $\boldsymbol{a}^{(i)}=(0.9,0.1,0) \implies 0.9^1 \cdot 0.1^0 \cdot 0^0 = 0.9$).</em></li>
                <li><strong>Cực đại hóa Hợp lý (MLE) trên $N$ mẫu i.i.d. (Slide 14):</strong> Lấy $\log$ biến tích thành tổng (giữ nguyên điểm cực đại), rồi đổi dấu thành bài toán cực tiểu hóa <strong>Categorical Cross-Entropy (CE) Loss</strong>:</li>
              </ul>
              <div class="formula-box">
                $$\widehat{W}, \widehat{\boldsymbol{b}} = \arg\max_{W,\boldsymbol{b}} \prod_{i=1}^N \prod_{k=1}^C \left(a_k^{(i)}\right)^{y_k^{(i)}} = \arg\min_{W,\boldsymbol{b}} \underbrace{\left(-\sum_{i=1}^N \sum_{k=1}^C y_k^{(i)} \log\!\left(a_k^{(i)}\right)\right)}_{L(W,\boldsymbol{b}) \;\text{(hoặc } J(W,\boldsymbol{b})\text{)}}$$
              </div>
            </div>

            <div class="card">
              <h3>2.2. Dẫn xuất Gradient $\nabla_W L$ &amp; $\nabla_{\boldsymbol{b}} L$ bằng Lan truyền ngược (Slide 17–27)</h3>
              <ul>
                <li>Xét 1 điểm $(\boldsymbol{x}, \boldsymbol{y})$ với $L = -\sum_{j=1}^C y_j \log(a_j)$. Theo quy tắc dây chuyền $\boldsymbol{x} \to \boldsymbol{z} \to \boldsymbol{a} \to L$:
                  (1) $\frac{\partial z_m}{\partial w_{m,n}} = x_n$, $\frac{\partial z_m}{\partial b_m} = 1$;
                  (2) $\frac{\partial L}{\partial a_i} = -\frac{y_i}{a_i}$.
                </li>
                <li><strong>Jacobian của hàm Softmax $\frac{\partial \boldsymbol{a}}{\partial \boldsymbol{z}}$ (Slide 20–23):</strong> Dùng đạo hàm thương số cho $a_i = \frac{e^{z_i}}{\sum_j e^{z_j}}$:
                  $$\frac{\partial a_i}{\partial z_m} = \begin{cases} a_m(1 - a_m) & \text{nếu } i = m \\ -a_m a_i & \text{nếu } i \neq m \end{cases} \qquad \Longleftrightarrow \qquad \frac{\partial \boldsymbol{a}}{\partial \boldsymbol{z}} = \boldsymbol{a}\mathbf{1}^\top \circ (\mathbf{I} - \mathbf{1}\boldsymbol{a}^\top)$$
                </li>
                <li><strong>Nhân ma trận $\frac{\partial L}{\partial \boldsymbol{z}} = \frac{\partial \boldsymbol{a}}{\partial \boldsymbol{z}} \frac{\partial L}{\partial \boldsymbol{a}}$ (Slide 25–26):</strong> Nhờ tính chất one-hot $\sum_{i=1}^C y_i = 1$:
                  $$\frac{\partial L}{\partial z_m} = \sum_{i=1}^C \left(-\frac{y_i}{a_i}\right)\frac{\partial a_i}{\partial z_m} = -y_m(1-a_m) + \sum_{i \neq m} y_i a_m = a_m\sum_{i=1}^C y_i - y_m = a_m - y_m \implies \frac{\partial L}{\partial \boldsymbol{z}} = \boldsymbol{a} - \boldsymbol{y}$$
                </li>
                <li><strong>Gradient hoàn chỉnh (1 mẫu &amp; toàn bộ $N$ mẫu, Slide 24 &amp; 27):</strong>
                  $$\nabla_W L = \sum_{i=1}^N \left(\boldsymbol{a}^{(i)} - \boldsymbol{y}^{(i)}\right){\boldsymbol{x}^{(i)}}^\top \in \mathbb{R}^{C \times d}, \qquad \nabla_{\boldsymbol{b}} L = \sum_{i=1}^N \left(\boldsymbol{a}^{(i)} - \boldsymbol{y}^{(i)}\right) \in \mathbb{R}^C$$
                </li>
              </ul>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:5px;">
            <figure class="slide-fig">
              <img src="assets/slides/s11_softmax_p015.png" alt="Slide 15: Đồ thị tính toán Softmax Regression và Cross-Entropy Loss" style="max-height:52mm;" />
              <figcaption>Slide 15: Toàn bộ luồng tính xuôi từ đặc trưng $\boldsymbol{x}$ qua logits $\boldsymbol{z}$, xác suất $\boldsymbol{a}$ tới hàm mất mát Cross-Entropy $L$.</figcaption>
            </figure>

            <div class="callout callout-intuition">
              <span class="callout-title">💡 Giải thích "Dành cho người học chậm": Phép màu triệt tiêu $\boldsymbol{a} - \boldsymbol{y}$</span>
              Dù đạo hàm riêng của hàm <code>softmax</code> (ma trận Jacobian $C \times C$) và đạo hàm của <code>log</code> nhìn rất phức tạp, nhưng khi ghép đôi <strong>Softmax + Cross-Entropy</strong> lại, mẫu số $a_i$ bị triệt tiêu sạch sẽ, để lại đúng phần sai lệch <strong>(Dự đoán $-$ Đáp án đúng) $= \boldsymbol{a} - \boldsymbol{y}$</strong>! Nếu lớp đúng được đoán quá thấp ($a_c = 0.1 &lt; y_c = 1$), sai số âm $-0.9$ kéo trọng số $\boldsymbol{w}_c$ tiến về phía $+\boldsymbol{x}$ để tăng điểm lớp $c$.
            </div>

            <div class="callout callout-exam" style="flex:1;">
              <span class="callout-title">🎯 CHỐT NHANH ĐỀ THI CAO HỌC UIT — CÂU 22</span>
              <p><strong>Câu 22:</strong> Mô hình Softmax Regression với $N$ mẫu, $C$ lớp, đầu ra xác suất $\boldsymbol{a}=(a_1,\dots,a_C) \in [0,1]^C$ và nhãn one-hot $\boldsymbol{y}=(y_1,\dots,y_C) \in \{0,1\}^C$. Hàm mất mát $L$ cho cả tập dữ liệu là:</p>
              <div class="formula-box" style="margin:3px 0; background:#fff7ed; border-color:#fdba74; border-left-color:#d97706;">
                $$L = -\sum_{i=1}^N \sum_{k=1}^C y_k^{(i)} \log\!\left(a_k^{(i)}\right) \quad \Longrightarrow \quad \textbf{Chọn Đáp án A}$$
              </div>
              <ul style="padding-left:14px; font-size:8.2pt;">
                <li><strong>Bẫy B:</strong> Thiếu dấu trừ <code>−</code> phía trước (vì $a_k \in (0,1)$ nên $\log a_k &lt; 0$; thiếu dấu trừ sẽ khiến tối thiểu hóa $L$ đẩy $a_k \to 0$!).</li>
                <li><strong>Bẫy C, D:</strong> Sai số bình phương / trị tuyệt đối không tương thích với xác suất Softmax.</li>
              </ul>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "3. Logistic vs. Softmax, Gradient Descent, Biên Tuyến tính & Thực nghiệm MNIST",
      slideRange: "Slide 28–35",
      html: String.raw`
        <div class="grid-60-40">
          <div style="display:flex; flex-direction:column; gap:5px;">
            <div class="card">
              <h3>3.1. Bảng So sánh Toàn diện: Logistic Regression vs. Softmax Regression</h3>
              <table class="compact-table" style="font-size:8pt;">
                <thead>
                  <tr>
                    <th style="width:20%;">Tiêu chí</th>
                    <th style="width:38%;">Logistic Regression (Nhị phân)</th>
                    <th style="width:42%;">Softmax Regression (Đa lớp)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Số lớp &amp; Nhãn</strong></td>
                    <td>$C = 2$ lớp, nhãn vô hướng $y \in \{0, 1\}$.</td>
                    <td>$C \ge 2$ lớp, vector one-hot $\boldsymbol{y} \in \{0, 1\}^C$.</td>
                  </tr>
                  <tr>
                    <td><strong>Mô hình tuyến tính</strong></td>
                    <td>$z = \boldsymbol{w}^\top\boldsymbol{x} + b \in \mathbb{R}$ ($d+1$ tham số).</td>
                    <td>$\boldsymbol{z} = W\boldsymbol{x} + \boldsymbol{b} \in \mathbb{R}^C$ ($C(d+1)$ tham số).</td>
                  </tr>
                  <tr>
                    <td><strong>Hàm kích hoạt</strong></td>
                    <td>Sigmoid: $a = \sigma(z) = \frac{1}{1+e^{-z}} \in (0,1)$.</td>
                    <td>Softmax: $a_k = \frac{e^{z_k}}{\sum_{j=1}^C e^{z_j}}$, $\sum_{k=1}^C a_k = 1$.</td>
                  </tr>
                  <tr>
                    <td><strong>Hàm mất mát</strong></td>
                    <td>Binary CE: $-\sum_{i=1}^N [y^{(i)}\log a^{(i)} + (1-y^{(i)})\log(1-a^{(i)})]$.</td>
                    <td>Categorical CE: $-\sum_{i=1}^N \sum_{k=1}^C y_k^{(i)} \log a_k^{(i)}$.</td>
                  </tr>
                  <tr>
                    <td><strong>Gradient $\nabla_W L$</strong></td>
                    <td>$\sum_{i=1}^N (a^{(i)} - y^{(i)})\boldsymbol{x}^{(i)} \in \mathbb{R}^d$.</td>
                    <td>$\sum_{i=1}^N (\boldsymbol{a}^{(i)} - \boldsymbol{y}^{(i)}){\boldsymbol{x}^{(i)}}^\top \in \mathbb{R}^{C \times d}$.</td>
                  </tr>
                </tbody>
              </table>
              <p style="font-size:8.3pt; color:var(--text-sub); margin-top:2px;"><strong>Mối liên hệ khi $C = 2$:</strong> Đặt $a_1 = \frac{e^{z_1}}{e^{z_1}+e^{z_2}} = \frac{1}{1+e^{-(z_1 - z_2)}} = \sigma(z_1 - z_2)$ với $\boldsymbol{w} = \boldsymbol{w}_1 - \boldsymbol{w}_2$, $b = b_1 - b_2$. Vậy <strong>Logistic Regression là trường hợp riêng của Softmax Regression khi $C=2$</strong> (và BCE chính là Categorical CE thu gọn).</p>
            </div>

            <div class="card">
              <h3>3.2. Huấn luyện Gradient Descent &amp; Hình học Biên quyết định (Slide 28)</h3>
              <ul>
                <li><strong>Quy tắc cập nhật (Batch / Mini-batch GD):</strong> Với trung bình trên $N$ mẫu, mỗi vòng lặp thực hiện:
                  $$W \leftarrow W - \alpha \cdot \frac{1}{N}\sum_{i=1}^N \left(\boldsymbol{a}^{(i)} - \boldsymbol{y}^{(i)}\right){\boldsymbol{x}^{(i)}}^\top, \qquad \boldsymbol{b} \leftarrow \boldsymbol{b} - \alpha \cdot \frac{1}{N}\sum_{i=1}^N \left(\boldsymbol{a}^{(i)} - \boldsymbol{y}^{(i)}\right)$$
                </li>
                <li><strong>Biên quyết định tuyến tính:</strong> Ranh giới giữa lớp $j$ và $k$ là nơi $a_j = a_k \iff z_j = z_k \iff (\boldsymbol{w}_j - \boldsymbol{w}_k)^\top \boldsymbol{x} + (b_j - b_k) = 0$. Đây là <strong>các siêu phẳng (đường thẳng trong 2D)</strong> chia không gian thành $C$ miền lồi. Khác LDA (<em>Generative</em> giả định Gaussian), Softmax là mô hình <em>Discriminative</em> học trực tiếp biên phân lớp.</li>
              </ul>
            </div>

            <div class="callout callout-warn">
              <span class="callout-title">⚠️ Lưu ý PyTorch &amp; 3 Bẫy thường gặp (Slide 30–34)</span>
              <ul style="padding-left:14px; margin-top:1px;">
                <li><strong>1. PyTorch <code>nn.CrossEntropyLoss()</code>:</strong> Đã tích hợp sẵn <code>LogSoftmax</code> (có trừ $\max z$) + <code>NLLLoss</code>, nên <code>forward()</code> chỉ trả về <strong>logits thô</strong> <code>W x + b</code>, KHÔNG gọi <code>torch.softmax</code> trước khi truyền vào loss!</li>
                <li><strong>2. Dư thừa tham số:</strong> Do bất biến dịch chuyển, $C$ lớp thực chất chỉ có $C-1$ bậc tự do độc lập.</li>
                <li><strong>3. Giới hạn tuyến tính:</strong> Softmax thuần không tách được dữ liệu phi tuyến (như XOR) nếu không biến đổi đặc trưng hoặc xếp thêm tầng ẩn (MLP).</li>
              </ul>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:5px;">
            <figure class="slide-fig">
              <img src="assets/slides/s11_softmax_p028.png" alt="Slide 28: Quá trình giảm Loss, biên quyết định thẳng và heatmap xác suất" style="max-height:54mm;" />
              <figcaption>Slide 28: Hàm Loss giảm mượt sau 40 epochs ($\alpha=2.0$); 3 đường biên quyết định thẳng phân chia 3 vùng xác suất liên tục (Heatmap).</figcaption>
            </figure>

            <figure class="slide-fig">
              <img src="assets/slides/s11_softmax_p035.png" alt="Slide 35: Trực quan hóa ma trận trọng số W trên tập MNIST" style="max-height:54mm;" />
              <figcaption>Slide 35: Reshape hàng trọng số lớp 0 ($784$ chiều) thành ảnh $28\times 28$ lộ rõ khuôn mẫu chữ số 0 (template matching).</figcaption>
            </figure>

            <div class="card" style="padding:6px 8px;">
              <h3>3.3. Thực nghiệm MNIST &amp; Trực giác Khuôn mẫu (Slide 30–35)</h3>
              <p style="font-size:8.3pt; color:var(--text-sub);">Ảnh $28\times 28$ duỗi thành $\boldsymbol{x} \in \mathbb{R}^{784}$ vào <code>nn.Linear(784, 10)</code> ($7850$ tham số), dùng SGD (<code>lr=0.001</code>, 5 epochs) đạt <strong>84.77%</strong> trên tập kiểm tra. Hàng $\boldsymbol{w}_k$ chính là <em>bộ lọc khuôn mẫu</em> của chữ số $k$: tích vô hướng $\boldsymbol{w}_k^\top \boldsymbol{x}$ đo độ khớp giữa ảnh và khuôn mẫu đó.</p>
            </div>
          </div>
        </div>
      `
    }
  ]
});
