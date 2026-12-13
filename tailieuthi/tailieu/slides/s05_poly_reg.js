window.ML_MODULES.push({
  id: "s05_poly_reg",
  order: 5,
  code: "MOD 05 · POLY & REG",
  title: "Polynomial Regression & Regularizations (L1 / L2)",
  sourceFile: "3 - Polynomial Regression and Regularizations.pdf",
  examRef: "Câu 7, 8, 9, 13, 14, 15",
  sheets: [
    {
      title: "1. Hồi quy Tuyến tính Đa biến, Normal Equations & Phép Chiếu Trực Giao",
      slideRange: "Slide 1–14",
      html: String.raw`
        <div class="grid-45-55">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card" style="flex:1;">
              <h3>1.1. Hồi quy Tuyến tính Đơn giản &amp; Đa biến</h3>
              <ul>
                <li><strong>Đơn giản (1 biến):</strong> $f(x; w_0, w_1) = w_0 + w_1 x$ trên tập dữ liệu $\{(x^{(i)}, y^{(i)})\}_{i=1}^N$. Cực tiểu hóa tổng bình phương phần dư (RSS / Squared Loss) $L(w_0, w_1) = \sum_{i=1}^N (y^{(i)} - f(x^{(i)}; w_0, w_1))^2$ (hoặc MSE $= \frac{1}{N} L$) cho nghiệm bình phương tối thiểu (OLS):
                  $$w_1 = \frac{\sum_{i=1}^N (y^{(i)} - \bar{y})(x^{(i)} - \bar{x})}{\sum_{i=1}^N (x^{(i)} - \bar{x})^2}, \qquad w_0 = \bar{y} - w_1 \bar{x}$$
                </li>
                <li><strong>Đa biến ($D$ đặc trưng):</strong> gộp hệ số chặn $w_0$ (bias) và trọng số $w_1,\dots,w_D$ (weights) vào $\boldsymbol{w} = [w_0, w_1, \dots, w_D]^T$, ghép số $1$ vào đầu $\boldsymbol{x} = [1, x_1, \dots, x_D]^T \implies f(\boldsymbol{x}; \boldsymbol{w}) = \boldsymbol{w}^T\boldsymbol{x}$.</li>
                <li><strong>Dạng ma trận &amp; Normal Equations:</strong> xếp $N$ mẫu thành các hàng của ma trận thiết kế $\boldsymbol{X} \in \mathbb{R}^{N\times(D+1)}$ và vector đích $\boldsymbol{y} \in \mathbb{R}^N$, vector sai số $\boldsymbol{e} = \boldsymbol{y} - \boldsymbol{X}\boldsymbol{w}$:
                  $$L(\boldsymbol{w}) = \|\boldsymbol{y} - \boldsymbol{X}\boldsymbol{w}\|^2 = \boldsymbol{y}^T\boldsymbol{y} - 2\boldsymbol{w}^T\boldsymbol{X}^T\boldsymbol{y} + \boldsymbol{w}^T\boldsymbol{X}^T\boldsymbol{X}\boldsymbol{w}$$
                  $$\nabla_{\boldsymbol{w}} L(\boldsymbol{w}) = -2\boldsymbol{X}^T\boldsymbol{y} + 2\boldsymbol{X}^T\boldsymbol{X}\boldsymbol{w} = \boldsymbol{0} \implies \boldsymbol{w}^* = (\boldsymbol{X}^T\boldsymbol{X})^{-1}\boldsymbol{X}^T\boldsymbol{y}$$
                </li>
              </ul>
            </div>

            <div class="callout callout-intuition">
              <span class="callout-title">💡 Kết nối Hình học $\leftrightarrow$ Đại số của Normal Equations</span>
              <p>Điều kiện tối ưu $\nabla_{\boldsymbol{w}} L(\boldsymbol{w}) = \boldsymbol{0} \iff \boldsymbol{X}^T(\boldsymbol{y} - \boldsymbol{X}\boldsymbol{w}^*) = \boldsymbol{0}$ phát biểu đúng tính chất: vector sai số $\boldsymbol{e} = \boldsymbol{y} - \boldsymbol{X}\boldsymbol{w}^*$ vuông góc với mọi cột của ma trận thiết kế $\boldsymbol{X}$!</p>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <figure class="slide-fig tall" style="flex:1;">
              <img src="assets/slides/s05_poly_reg_p014.png" alt="Chiếu trực giao lên không gian cột" style="max-height:375px;" />
              <figcaption>Slide 14: Hình chiếu trực giao $\boldsymbol{p} = \boldsymbol{X}\boldsymbol{w}^*$ xuống $\text{Col}(A)$ và vector phần dư $\boldsymbol{e} = \boldsymbol{b} - \boldsymbol{p} \perp \text{Col}(A)$.</figcaption>
            </figure>

            <div class="card">
              <h3>1.2. Bản chất Hình học: Phép Chiếu Trực Giao</h3>
              <ul>
                <li>Dự đoán $\boldsymbol{X}\boldsymbol{w}$ là tổ hợp tuyến tính các cột của $\boldsymbol{X}$, nằm trong <strong>không gian cột</strong> $\text{Col}(\boldsymbol{X})$.</li>
                <li>Tìm $\boldsymbol{w}^*$ cực tiểu hóa $\|\boldsymbol{y} - \boldsymbol{X}\boldsymbol{w}\|^2$ tương đương chiếu trực giao $\boldsymbol{y}$ xuống $\text{Col}(\boldsymbol{X})$ sao cho $\boldsymbol{e} = \boldsymbol{y} - \boldsymbol{X}\boldsymbol{w}^* \perp \text{Col}(\boldsymbol{X})$ ($\boldsymbol{X}^T\boldsymbol{e} = \boldsymbol{0}$).</li>
                <li><strong>Ma trận chiếu:</strong> $\boldsymbol{P} = \boldsymbol{X}(\boldsymbol{X}^T\boldsymbol{X})^{-1}\boldsymbol{X}^T$ thỏa $\boldsymbol{p} = \boldsymbol{P}\boldsymbol{y} = \boldsymbol{X}\boldsymbol{w}^*$.</li>
              </ul>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "2. Hồi quy Đa thức: Feature Map φ(x), Design Matrix Φ & Gradient",
      slideRange: "Slide 15–18 · Câu 7, 8, 9",
      html: String.raw`
        <div class="grid-50-50">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>2.1. Feature Map $\phi(x)$ &amp; Design Matrix $\boldsymbol{\Phi}$</h3>
              <ul>
                <li><strong>Chế tác đặc trưng (Feature Engineering):</strong> thay vì chỉ dùng đường thẳng, ta dùng hàm ánh xạ đặc trưng $\phi(\cdot)$ biến đầu vào gốc thành các lũy thừa hoặc tích chéo bậc cao:</li>
              </ul>
              <div class="formula-box">
                $$\phi(x) = [1, x, x^2, \dots, x^m]^T \in \mathbb{R}^{m+1} \implies f(x; \boldsymbol{\theta}) = \boldsymbol{\theta}^T \phi(x) = \sum_{j=0}^m \theta_j x^j$$
              </div>
              <p>Với hai biến $\boldsymbol{x} = (x_1, x_2)$, đa thức bậc 2 có $\phi(\boldsymbol{x}) = [1, x_1, x_2, x_1 x_2, x_1^2, x_2^2]^T$.</p>
              <ul>
                <li><strong>Ma trận thiết kế $\boldsymbol{\Phi}$ (Design Matrix):</strong> xếp từng vector đặc trưng đa thức $\phi(x^{(i)})^T$ thành một hàng của $\boldsymbol{\Phi} \in \mathbb{R}^{N \times (m+1)}$:</li>
              </ul>
              <div class="formula-box">
                $$\boldsymbol{\Phi} = \begin{bmatrix} 1 &amp; x^{(1)} &amp; (x^{(1)})^2 &amp; \dots &amp; (x^{(1)})^m \\ \vdots &amp; \vdots &amp; \vdots &amp; \ddots &amp; \vdots \\ 1 &amp; x^{(N)} &amp; (x^{(N)})^2 &amp; \dots &amp; (x^{(N)})^m \end{bmatrix}, \quad \hat{\boldsymbol{\theta}} = (\boldsymbol{\Phi}^T\boldsymbol{\Phi})^{-1}\boldsymbol{\Phi}^T\boldsymbol{y}$$
              </div>
              <ul>
                <li><strong>Gradient hàm mất mát bình phương:</strong> với $J(\boldsymbol{\theta}) = \frac{1}{2}\|\boldsymbol{\Phi}\boldsymbol{\theta} - \boldsymbol{y}\|^2$ (hoặc $\frac{1}{2N}\|\boldsymbol{\Phi}\boldsymbol{\theta} - \boldsymbol{y}\|^2$ bỏ hằng số $\frac{1}{N}$), lấy đạo hàm theo $\boldsymbol{\theta}$ bằng quy tắc $\nabla_{\boldsymbol{\theta}} (\boldsymbol{\Phi}\boldsymbol{\theta}-\boldsymbol{y}) = \boldsymbol{\Phi}^T$:</li>
              </ul>
              <div class="formula-box">
                $$\nabla_{\boldsymbol{\theta}} J(\boldsymbol{\theta}) = \boldsymbol{\Phi}^T(\boldsymbol{\Phi}\boldsymbol{\theta} - \boldsymbol{y}) \qquad \text{(đặt } = \boldsymbol{0} \text{ ra } \boldsymbol{\Phi}^T\boldsymbol{\Phi}\boldsymbol{\theta} = \boldsymbol{\Phi}^T\boldsymbol{y}\text{)}$$
              </div>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="callout callout-intuition">
              <span class="callout-title">💡 Trực giác "Dành cho người học chậm": Tại sao đường cong lại là mô hình tuyến tính?</span>
              <p>Hãy tưởng tượng ta tính sẵn các cột $z_1 = x, z_2 = x^2, z_3 = x^3$ vào bảng Excel (chính là ma trận $\boldsymbol{\Phi}$). Sau bước đó, mô hình chỉ còn là $\theta_0 + \theta_1 z_1 + \theta_2 z_2 + \theta_3 z_3$ — hoàn toàn giống hồi quy tuyến tính đa biến theo các trọng số $\boldsymbol{\theta}$! Nhờ vậy toàn bộ bộ máy đại số tuyến tính ($\nabla J = \boldsymbol{0}$, Normal Equations) được tái sử dụng nguyên vẹn.</p>
            </div>

            <div class="card-white" style="justify-content:center; align-items:center;">
              <svg viewBox="0 0 500 112" style="width:100%; max-width:485px; max-height:108px; height:auto;">
                <defs>
                  <marker id="poly-arr" markerWidth="8" markerHeight="8" refX="7" refY="3.5" orient="auto">
                    <polygon points="0 0, 8 3.5, 0 7" fill="#1d4ed8"/>
                  </marker>
                </defs>
                <rect x="10" y="24" width="84" height="56" rx="8" fill="#f8fafc" stroke="#64748b" stroke-width="1.4"/>
                <text x="52" y="47" text-anchor="middle" font-size="11.2" font-weight="700" fill="#0f172a">Đầu vào x</text>
                <text x="52" y="65" text-anchor="middle" font-size="10.2" fill="#475569">(1 chiều)</text>

                <line x1="94" y1="52" x2="136" y2="52" stroke="#1d4ed8" stroke-width="1.8" marker-end="url(#poly-arr)"/>
                <text x="115" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">φ(x)</text>

                <rect x="142" y="14" width="166" height="76" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
                <text x="225" y="34" text-anchor="middle" font-size="11.2" font-weight="700" fill="#1e3a8a">Đặc trưng đa thức (m+1)</text>
                <text x="225" y="53" text-anchor="middle" font-size="10.8" fill="#0f172a">[1,  x,  x²,  ...,  xᵐ]ᵀ</text>
                <text x="225" y="75" text-anchor="middle" font-size="10" font-weight="600" fill="#b91c1c">Phi tuyến theo x</text>

                <line x1="308" y1="52" x2="352" y2="52" stroke="#1d4ed8" stroke-width="1.8" marker-end="url(#poly-arr)"/>
                <text x="330" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="#065f46">θᵀφ(x)</text>

                <rect x="358" y="18" width="132" height="68" rx="8" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5"/>
                <text x="424" y="39" text-anchor="middle" font-size="11.2" font-weight="700" fill="#065f46">Dự đoán ŷ</text>
                <text x="424" y="57" text-anchor="middle" font-size="10.2" fill="#064e3b">Tuyến tính theo θ</text>
                <text x="424" y="73" text-anchor="middle" font-size="9.8" fill="#047857">(Giải Normal Eq.)</text>
              </svg>
            </div>

            <div class="callout callout-exam" style="flex:1;">
              <span class="callout-title">🎯 Chốt nhanh Đề thi (Câu 7, Câu 8, Câu 9)</span>
              <ul>
                <li><strong>Câu 7 (Đáp án B):</strong> Nếu hồi quy tuyến tính bị <strong>underfitting</strong> (mô hình quá đơn giản không bám nổi đường cong dữ liệu), bước cải tiến hợp lý là <strong>thêm đặc trưng đa thức</strong> ($x^2, x^3, \dots$) và dùng <strong>hồi quy đa thức</strong>.</li>
                <li><strong>Câu 8 (Đáp án D):</strong> Điểm khác biệt cốt lõi là hồi quy đa thức có biểu diễn <strong>phi tuyến (non-linear) theo đầu vào $x$</strong>, nhưng vẫn <strong>tuyến tính (linear) theo tham số mô hình $\boldsymbol{\theta}$</strong>.</li>
                <li><strong>Câu 9 (Đáp án B):</strong> Với design matrix đa thức $\boldsymbol{\Phi}$ và vector đích $\boldsymbol{y}$, gradient của hàm mất mát bình phương theo $\boldsymbol{\theta}$ là $\nabla_{\boldsymbol{\theta}} J = \boldsymbol{\Phi}^T(\boldsymbol{\Phi}\boldsymbol{\theta} - \boldsymbol{y})$.</li>
              </ul>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "3. Underfitting vs. Overfitting, Bùng nổ Trọng số & Chọn Độ phức tạp",
      slideRange: "Slide 19–24 · Câu 7, 14, 15",
      html: String.raw`
        <div class="grid-45-55">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>3.1. Thực nghiệm So sánh Bậc Đa thức ($N = 10$ mẫu huấn luyện)</h3>
              <p>Xét tập dữ liệu mô phỏng $y^{(i)} = 1 + 0.5 x^{(i)} + \varepsilon$ với $x^{(i)} \in (0, 3)$ và nhiễu ngẫu nhiên nhỏ. Khi nâng dần bậc đa thức trên $N=10$ điểm huấn luyện (và đánh giá trên $10$ điểm validation mới):</p>
              <table class="compact-table">
                <thead>
                  <tr>
                    <th>Mô hình</th>
                    <th>Train MSE</th>
                    <th>Val MSE</th>
                    <th>Độ lớn trọng số $\boldsymbol{w}$</th>
                    <th>Trạng thái</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Linear ($m=1$)</strong></td>
                    <td><code>0.0999</code></td>
                    <td><code>0.2102</code></td>
                    <td>Nhỏ: $[0.33,\, 0.75]$</td>
                    <td>Đơn giản (dễ <em>underfit</em>)</td>
                  </tr>
                  <tr>
                    <td><strong>Poly bậc 3 ($m=3$)</strong></td>
                    <td><code>0.0875</code></td>
                    <td><code>0.2375</code></td>
                    <td>Vừa: $[-0.09,\, 2.35,\, -1.24,\, 0.26]$</td>
                    <td>Khớp tốt (<em>Just right</em>)</td>
                  </tr>
                  <tr>
                    <td><strong>Poly bậc 7 ($m=7$)</strong></td>
                    <td><code>0.0632</code></td>
                    <td><strong style="color:#b91c1c;">5.9576</strong></td>
                    <td><strong>Bùng nổ:</strong> $38.1, -399.6, 1364.7, \mathbf{-2093.2}, \dots$</td>
                    <td><strong style="color:#b91c1c;">Overfitting nặng!</strong></td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div class="card">
              <h3>3.2. Giải thích Đại số: Vì sao Overfitting xảy ra khi số đặc trưng $\to N$?</h3>
              <ul>
                <li>Với $N = 10$ mẫu, khi dùng $\boldsymbol{\Phi}$ chỉ có <strong>2 đặc trưng</strong> ($\boldsymbol{y}_{10\times 1} \approx \boldsymbol{\Phi}_{10\times 2} \boldsymbol{w}_{2\times 1}$), số phương trình ($10$) nhiều hơn số ẩn ($2$), buộc mô hình tìm quy luật tổng quát.</li>
                <li>Khi dùng <strong>10 đặc trưng</strong> ($m+1 = N = 10$): $\boldsymbol{\Phi}_{10\times 10}$ là ma trận vuông. Nếu $\boldsymbol{\Phi}$ khả nghịch, ta giải được chính xác $\boldsymbol{w} = \boldsymbol{\Phi}^{-1}\boldsymbol{y}$!</li>
                <li>Hệ quả: <strong>Training Loss $= 0$</strong> (đi qua 100% điểm train kể cả nhiễu), nhưng giữa các điểm nó uốn lượn điên cuồng với trọng số khổng lồ $\implies$ dự đoán mới sai nghiêm trọng.</li>
              </ul>
            </div>

            <div class="callout callout-intuition" style="flex:1;">
              <span class="callout-title">💡 Trực giác "Học vẹt" &amp; Dấu hiệu Bùng nổ Trọng số</span>
              <p>Đa thức bậc 7 cố bẻ cong đồ thị đi sát từng hạt nhiễu của 10 điểm train nên các hệ số $w_k$ phải mang giá trị dương/âm khổng lồ ($\pm 2000$) để triệt tiêu lẫn nhau đúng tại 10 điểm đó — chỉ cần dịch $x$ đi một chút là đường cong văng xa hàng chục đơn vị!</p>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <figure class="slide-fig">
              <img src="assets/slides/s05_poly_reg_p023.png" alt="Đồ thị Polynomial Regression bậc 1, 3 và 7" style="max-height:335px;" />
              <figcaption>Slide 23: Đường bậc 7 (tím) uốn lượn bám sát điểm xanh (training) nhưng vọt khỏi khung khi gặp điểm đỏ (validation), với trọng số vọt lên $\pm 2093$.</figcaption>
            </figure>

            <div class="card">
              <h3>3.3. Nguyên tắc Chọn Độ phức tạp &amp; Đánh đổi khi Thêm Đặc trưng</h3>
              <ul>
                <li><strong>Định nghĩa Overfitting:</strong> Training Loss rất thấp nhưng Validation/Test Loss rất cao.</li>
                <li><strong>Khi không biết hàm thật $f(\boldsymbol{x})$ (Slide 21 &amp; Câu 14):</strong> không dùng mô hình quá đơn giản (underfit), <strong>tuyệt đối không dùng Test set</strong> để chọn mô hình; phải kết hợp <strong>Regularization</strong> và đánh giá trên <strong>Validation dataset</strong>.</li>
                <li><strong>Thêm nhiều đặc trưng (Câu 15):</strong> mô hình linh hoạt hơn nên <strong>Bias giảm</strong>, nhưng dễ bám nhiễu nên <strong>Variance có thể tăng</strong>.</li>
              </ul>
            </div>

            <div class="callout callout-exam" style="flex:1;">
              <span class="callout-title">🎯 Chốt nhanh Đề thi (Câu 7, Câu 14, Câu 15)</span>
              <ul>
                <li><strong>Câu 7 (B):</strong> Underfitting $\to$ thêm đặc trưng đa thức ($x^2, x^3, \dots$).</li>
                <li><strong>Câu 14 (E):</strong> Không biết true model $\to$ dùng <strong>Regularization</strong> + chọn trên <strong>Validation dataset</strong> (KHÔNG chọn trên Test set).</li>
                <li><strong>Câu 15 (C):</strong> Bổ sung nhiều đặc trưng $\implies$ <strong>Bias giảm, nhưng Variance có thể tăng</strong>.</li>
              </ul>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "4. Điều chuẩn (Regularization): Ridge (L2) vs. Lasso (L1) & Hình học",
      slideRange: "Slide 25–26",
      html: String.raw`
        <div class="grid-45-55">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>4.1. Nguyên lý Điều chuẩn &amp; Vì sao Không phạt $w_0$</h3>
              <p>Ta giữ mô hình bậc cao để đủ linh hoạt, đồng thời cộng thêm <strong>hàm phạt (penalty)</strong> vào hàm mất mát để kìm hãm độ lớn trọng số $\boldsymbol{w}$ ($\lambda \ge 0$ là siêu tham số phạt):</p>
              <div class="formula-box">
                $$\hat{\boldsymbol{w}} = \arg\min_{\boldsymbol{w}} \left\{ L(\boldsymbol{w}) + \text{penalty}(\boldsymbol{w}) \right\}$$
              </div>
              <ul>
                <li><strong>Vì sao thường KHÔNG điều chuẩn $w_0$ (bias)? (Slide 26):</strong> Nếu ta <em>trung tâm hóa (zero-mean)</em> các cột của $\boldsymbol{X}$ (hoặc $\boldsymbol{\Phi}$) để trung bình bằng $0$ trước khi huấn luyện, $w_0$ chỉ đóng vai trò dịch đường hồi quy theo mức trung bình $\bar{y}$, không làm đường cong uốn lượn hay gây overfitting.</li>
                <li><strong>Nghiệm đóng Ridge ($L_2$):</strong> Đặt đạo hàm của $\|\boldsymbol{y}-\boldsymbol{X}\boldsymbol{w}\|^2 + \lambda\|\boldsymbol{w}\|_2^2$ bằng $\mathbf{0}$ cho $\boldsymbol{w}^* = (\boldsymbol{X}^T\boldsymbol{X} + \lambda\mathbf{I})^{-1}\boldsymbol{X}^T\boldsymbol{y}$. Cộng $\lambda\mathbf{I}$ ($\lambda &gt; 0$) giúp ma trận luôn xác định dương và <strong>khả nghịch</strong> kể cả khi $\boldsymbol{X}^T\boldsymbol{X}$ suy biến!</li>
              </ul>
            </div>

            <div class="card" style="flex:1;">
              <h3>4.2. Bảng So sánh 1–1: Ridge ($L_2$) vs. Lasso ($L_1$)</h3>
              <table class="compact-table">
                <thead>
                  <tr>
                    <th style="width:22%;">Tiêu chí</th>
                    <th style="width:39%;">Ridge — $L_2$ Regularization</th>
                    <th style="width:39%;">Lasso — $L_1$ Regularization</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Hàm mục tiêu $L_\lambda(\boldsymbol{w})$</strong></td>
                    <td>$\sum_{i=1}^N (y^{(i)} - f(\boldsymbol{x}^{(i)};\boldsymbol{w}))^2 + \lambda \sum_{k=1}^D w_k^2$</td>
                    <td>$\sum_{i=1}^N (y^{(i)} - f(\boldsymbol{x}^{(i)};\boldsymbol{w}))^2 + \lambda \sum_{k=1}^D |w_k|$</td>
                  </tr>
                  <tr>
                    <td><strong>Khả vi &amp; Nghiệm đóng</strong></td>
                    <td>Khả vi mọi nơi $\implies$ <strong>Có closed-form:</strong><br/>$\boldsymbol{w}^* = (\boldsymbol{X}^T\boldsymbol{X} + \lambda\mathbf{I})^{-1}\boldsymbol{X}^T\boldsymbol{y}$</td>
                    <td><strong>Không có nghiệm đóng đơn giản</strong> do $|w_k|$ không khả vi tại $w_k = 0$ (giải lặp / subgradient).</td>
                  </tr>
                  <tr>
                    <td><strong>Hình học vùng ràng buộc</strong></td>
                    <td>Hình cầu / <strong>hình tròn</strong> ($w_1^2 + w_2^2 \le t$), trơn đều mọi hướng.</td>
                    <td>Hình thoi / <strong>kim cương</strong> ($|w_1| + |w_2| \le t$), có góc nhọn nằm trên các trục tọa độ.</td>
                  </tr>
                  <tr>
                    <td><strong>Tác động lên trọng số</strong></td>
                    <td>Ép mọi $w_k$ nhỏ lại đều về gần $0$, <strong>hiếm khi bằng $0$ hẳn</strong> (giữ lại tất cả đặc trưng).</td>
                    <td>Dễ tiếp xúc ngay góc nhọn $\implies$ <strong>đưa nhiều $w_k = 0$ chính xác</strong> (nghiệm thưa, tự loại đặc trưng thừa).</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <figure class="slide-fig tall" style="flex:1;">
              <img src="assets/slides/s05_poly_reg_p026.png" alt="Hình học L2 Ridge vs L1 Lasso" style="max-height:460px;" />
              <figcaption>Slide 26: Vùng ràng buộc tròn ($L_2$) vs. hình thoi ($L_1$ chạm đỉnh tại $w_1=0$) &amp; nghiệm đóng Ridge $(\boldsymbol{X}^T\boldsymbol{X}+\lambda\mathbf{I})^{-1}\boldsymbol{X}^T\boldsymbol{y}$.</figcaption>
            </figure>

            <div class="callout callout-intuition">
              <span class="callout-title">💡 Trực giác Hình học Vùng ràng buộc ($L_2$ Hình tròn vs. $L_1$ Hình thoi)</span>
              <p>Đường đồng mức của $L(\boldsymbol{w})$ là các hình <strong>elip</strong> lan tỏa từ nghiệm không phạt. Khi bị chặn bởi $\text{penalty}(\boldsymbol{w}) \le t$: hàng rào <strong>tròn ($L_2$)</strong> tiếp xúc trơn nên $w_1, w_2 \ne 0$; còn hàng rào <strong>kim cương ($L_1$)</strong> có 4 mũi nhọn trên các trục nên elip dễ chạm đỉnh, ép $w_k = 0$!</p>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "5. Ảnh hưởng của Siêu tham số λ trong Ridge Bậc 7 & Bias–Variance",
      slideRange: "Slide 27 · Câu 13",
      html: String.raw`
        <div class="grid-45-55">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>5.1. Đọc hiểu Thí nghiệm $\lambda$ trên Ridge Đa thức Bậc 7 (Slide 27)</h3>
              <table class="compact-table">
                <thead>
                  <tr>
                    <th style="width:16%;">Mức $\lambda$</th>
                    <th style="width:32%;">Biên độ trọng số $w_k$</th>
                    <th style="width:52%;">Hình dáng đường cong &amp; Trạng thái Bias–Variance</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>$\lambda = 0$</strong></td>
                    <td>Khổng lồ ($\pm 2093$)</td>
                    <td>Không phạt $\implies$ quay về OLS bậc 7, <strong>Overfit nặng</strong> (Variance cực cao).</td>
                  </tr>
                  <tr>
                    <td><strong>$\lambda = 10^{-5}$</strong></td>
                    <td>Vừa ($[-4.77, 6.15]$)</td>
                    <td>Đường cong xanh lá mượt mà theo dữ liệu thật $\implies$ <strong>Cân bằng tối ưu</strong>.</td>
                  </tr>
                  <tr>
                    <td><strong>$\lambda = 1000$</strong></td>
                    <td>Rất nhỏ ($\sim 10^{-3}$)</td>
                    <td>Đường cong xanh dương quá phẳng $\implies$ bắt đầu <strong>Underfit</strong>.</td>
                  </tr>
                  <tr>
                    <td><strong>$\lambda = 10^{10}$</strong></td>
                    <td>$\approx 10^{-8} \approx 0$</td>
                    <td>Chỉ còn $w_0 \approx 1.504$ (đường ngang đỏ) $\implies$ <strong>Underfit hoàn toàn</strong> (Bias rất cao, Variance $\approx 0$).</td>
                  </tr>
                </tbody>
              </table>
              <ul>
                <li><strong>Chọn $\lambda$ thế nào?</strong> $\lambda$ là <em>hyperparameter</em> (siêu tham số), phải tinh chỉnh bằng tập <strong>Validation</strong> (hoặc Cross-Validation), không thể tự học bằng đạo hàm trên tập Train.</li>
              </ul>
            </div>

            <div class="callout callout-exam" style="flex:1;">
              <span class="callout-title">🎯 Chốt nhanh Đề thi (Câu 13 — Trọng tâm Bias–Variance của L2 Regularization)</span>
              <ul>
                <li><strong>Câu 13 (Đáp án C):</strong> Tác động chính của <strong>L2 regularization (Ridge)</strong> đối với sự đánh đổi Bias–Variance là <strong>Tăng Bias, Giảm Variance</strong>.</li>
                <li><em>Giải thích ngắn:</em> Phạt $\lambda \sum w_k^2$ làm mô hình bị "bó hẹp" (bớt linh hoạt, không thể uốn lượn tự do theo nhiễu mẫu train) $\implies$ độ nhạy giữa các tập dữ liệu khác nhau giảm mạnh (<strong>Variance giảm</strong>), nhưng đổi lại mô hình có xu hướng đơn giản hơn hàm thật một chút (<strong>Bias tăng</strong>).</li>
              </ul>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <figure class="slide-fig tall" style="flex:1;">
              <img src="assets/slides/s05_poly_reg_p027.png" alt="Ảnh hưởng của lambda trong Ridge bậc 7" style="max-height:470px;" />
              <figcaption>Slide 27: Ridge bậc 7 khi tăng $\lambda$: từ overfit ($\lambda=0$) $\to$ vừa khớp ($\lambda=10^{-5}$) $\to$ phẳng dần ($\lambda=1000$) $\to$ đường ngang ($\lambda=10^{10}$).</figcaption>
            </figure>

            <div class="callout callout-warn">
              <span class="callout-title">⚠ Lưu ý quan trọng khi tinh chỉnh $\lambda$</span>
              <p>Nếu chọn $\lambda$ dựa trên <strong>Training Loss</strong>, mô hình luôn chọn $\lambda = 0$ (vì thêm số hạng phạt $\lambda\|\boldsymbol{w}\|^2 \ge 0$ luôn làm Training Loss lớn hơn hoặc bằng OLS). Bắt buộc phải chọn $\lambda$ làm <strong>Validation Loss</strong> nhỏ nhất!</p>
            </div>
          </div>
        </div>
      `
    }
  ]
});
