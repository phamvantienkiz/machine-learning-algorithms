window.ML_MODULES.push({
  id: "s03_linreg_gd",
  order: 3,
  code: "MOD 03 · LINREG & GD",
  title: "Linear Regression & Gradient Descent",
  sourceFile: "02-Linear Regression and Gradient Descent.pdf",
  examRef: "Câu 5, 6, 9, 24",
  sheets: [
    {
      title: "1. Bài toán Hồi quy, Vai trò của Nhiễu & Hàm mất mát MSE",
      slideRange: "Slide 1–11",
      html: String.raw`
        <div class="grid-45-55">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>1.1. Bài toán Hồi quy &amp; Vai trò của Nhiễu (Slide 4–8)</h3>
              <p>Cho tập dữ liệu $D = \{(x^{(i)}, t^{(i)})\}_{i=1}^N$ với $x^{(i)} \in (0, 1)$ và $t^{(i)} \in \mathbb{R}$, tồn tại hàm đích thực chưa biết $f(x)$.</p>
              <ul>
                <li><strong>Ví dụ 1 (Không nhiễu):</strong> $t^{(i)} = f(x^{(i)}) = 2x^{(i)}$. Dùng mô hình $y = f_{\mathbf{w}}(x) = w_0 x$, chỉ cần 2 điểm bất kỳ để giải $w_0 = \frac{t^{(k)} - t^{(i)}}{x^{(k)} - x^{(i)}} = 2.0$.</li>
                <li><strong>Ví dụ 2 (Dữ liệu thực có nhiễu):</strong> Thực tế luôn có nhiễu đo đạc $\varepsilon^{(i)} \sim \mathcal{N}(0, \sigma^2)$ nên $t^{(i)} = f(x^{(i)}) + \varepsilon^{(i)}$. Không thể giải qua 2 điểm; phải thử nhiều $w_0$ ($4.0, 3.0, 0.75, 1.25\dots$) và đo bằng <strong>hàm mất mát</strong>.</li>
              </ul>
            </div>

            <div class="card" style="flex:1;">
              <h3>1.2. Từ Sai số có dấu đến MSE &amp; Đạo hàm (Slide 9–11)</h3>
              <ul>
                <li><strong>Bẫy sai số trung bình thô:</strong> $L(\mathbf{w}) = \frac{1}{N}\sum_{i=1}^N (t^{(i)} - f_{\mathbf{w}}(x^{(i)}))$ khiến sai số dương–âm <em>triệt tiêu nhau</em>. Ta cần <strong>độ lớn sai số</strong>.</li>
                <li><strong>Hàm mất mát MSE:</strong> Bình phương sai số không âm, trơn và khả vi mọi nơi:</li>
              </ul>
              <div class="formula-box">
                $$L(\mathbf{w}) = \frac{1}{N}\sum_{i=1}^N \left(t^{(i)} - w_0 x^{(i)}\right)^2 \;\xrightarrow{\frac{dL}{dw_0}=0}\; \frac{dL}{dw_0} = \frac{2}{N}\sum_{i=1}^N \left(w_0 x^{(i)} - t^{(i)}\right)x^{(i)} = 0$$
              </div>
              <div class="callout callout-intuition" style="margin-top:2px;">
                <span class="callout-title">💡 Vì sao $w_0^*$ không bằng $2.0$ khi có nhiễu?</span>
                <p>Các điểm $t^{(i)}$ bị kéo lệch ngẫu nhiên bởi $\varepsilon^{(i)}$, nên đường khớp tối ưu trên $N$ mẫu hữu hạn hơi nghiêng khỏi $2x$ để cân bằng tổng bình phương khoảng cách dọc.</p>
              </div>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <figure class="slide-fig tall" style="flex:1;">
              <img src="assets/slides/s03_linreg_gd_p010.png" alt="Đồ thị parabol hàm mất mát MSE theo w0" style="max-height:360px;" />
              <figcaption>Slide 10: Đường cong $L(w_0) = \text{MSE}(w_0)$ dạng parabol lồi; đáy cực tiểu lệch nhẹ khỏi $2.0$ do nhiễu.</figcaption>
            </figure>

            <div class="card">
              <h3>1.3. Từ điển Ký hiệu Slide $\leftrightarrow$ Đề thi</h3>
              <table class="compact-table">
                <thead>
                  <tr><th>Khái niệm</th><th>Slide môn học</th><th>Đề thi mẫu</th></tr>
                </thead>
                <tbody>
                  <tr><td>Số mẫu / Vector tham số</td><td>$N$, $\mathbf{w} = (w_0, w_1)^T$</td><td>$n$, $\boldsymbol{\theta}$ (hoặc $\boldsymbol{w}$)</td></tr>
                  <tr><td>Vector đích / Hàm mất mát</td><td>$\mathbf{t}$, $L(\mathbf{w}) = \frac{1}{N}\|X\mathbf{w}-\mathbf{t}\|_2^2$</td><td>$\boldsymbol{y}$, $J(\boldsymbol{\theta}) = \frac{1}{2n}\|X\boldsymbol{\theta}-\boldsymbol{y}\|^2$</td></tr>
                  <tr><td>Hệ số học (learning rate)</td><td>$\alpha &gt; 0$</td><td>$\eta &gt; 0$</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "2. Thuật toán Gradient Descent 1D, Vai trò Bias & Đạo hàm 2 Tham số",
      slideRange: "Slide 12–18",
      html: String.raw`
        <div class="grid-50-50">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>2.1. Thuật toán Gradient Descent 1D (Slide 12–14)</h3>
              <p><strong>Đầu vào:</strong> Hàm $f(x)$ (hoặc $L(w_0)$) cần cực tiểu hóa, điểm khởi tạo $x_0$ tại $t=0$, hệ số học $\alpha &gt; 0$.</p>
              <div class="formula-box">
                $$\text{while (chưa thỏa điều kiện dừng): } \quad g_t = f'(x_t), \quad x_{t+1} = x_t - \alpha g_t, \quad t \leftarrow t + 1$$
              </div>
              <ul>
                <li><strong>Cơ chế:</strong> Đi <em>ngược chiều</em> đạo hàm $f'(x_t)$ vì đạo hàm trỏ về hướng hàm tăng. Nếu $f'(x_t)\neq 0$, $f$ thỏa điều kiện trơn (smoothness) và $\alpha$ đủ nhỏ thì $f(x_{t+1}) &lt; f(x_t)$.</li>
                <li><strong>Điều kiện dừng:</strong> (1) Số bước $t$ đạt ngưỡng tối đa $t_{\max}$; hoặc (2) độ lớn đạo hàm nhỏ hơn ngưỡng $\varepsilon &gt; 0$: $|g_t| &lt; \varepsilon$.</li>
              </ul>
            </div>

            <div class="card-white" style="flex:1; justify-content:center; align-items:center;">
              <svg viewBox="0 0 500 220" style="width:100%; max-width:490px; height:auto;">
                <defs>
                  <marker id="gd-arrow" markerWidth="8" markerHeight="8" refX="7" refY="3.5" orient="auto">
                    <polygon points="0 0, 8 3.5, 0 7" fill="#dc2626"/>
                  </marker>
                </defs>
                <line x1="35" y1="185" x2="465" y2="185" stroke="#94a3b8" stroke-width="1.3"/>
                <line x1="250" y1="195" x2="250" y2="18" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3,3"/>
                <text x="455" y="200" font-size="11" fill="#475569">w₀</text>
                <text x="255" y="28" font-size="11" fill="#475569">L(w₀)</text>

                <path d="M 75 30 Q 250 300 425 30" fill="none" stroke="#1d4ed8" stroke-width="2.4"/>
                <circle cx="250" cy="165" r="5" fill="#10b981"/>
                <text x="250" y="205" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">w₀* (g = 0)</text>

                <circle cx="382" cy="70" r="4.5" fill="#dc2626"/>
                <text x="394" y="66" font-size="10.5" font-weight="700" fill="#991b1b">x₀ (f' &gt; 0)</text>
                <line x1="382" y1="70" x2="335" y2="118" stroke="#dc2626" stroke-width="2" marker-end="url(#gd-arrow)"/>

                <circle cx="330" cy="123" r="4.5" fill="#dc2626"/>
                <text x="342" y="124" font-size="10.5" font-weight="700" fill="#991b1b">x₁ = x₀ - αf'(x₀)</text>
                <line x1="330" y1="123" x2="290" y2="152" stroke="#dc2626" stroke-width="2" marker-end="url(#gd-arrow)"/>

                <circle cx="285" cy="155" r="4" fill="#dc2626"/>
                <text x="108" y="88" font-size="10.5" font-weight="600" fill="#1e3a8a">Bên trái cực tiểu: f'(x) &lt; 0</text>
                <text x="108" y="104" font-size="10.5" fill="#334155">⇒ x - αf'(x) dịch sang phải (+)</text>
                <text x="108" y="128" font-size="10.5" font-weight="600" fill="#991b1b">Bên phải cực tiểu: f'(x) &gt; 0</text>
                <text x="108" y="144" font-size="10.5" fill="#334155">⇒ x - αf'(x) dịch sang trái (-)</text>
              </svg>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>2.2. Vai trò Hệ số chặn $w_0$ &amp; Đạo hàm riêng 2 Tham số (Slide 15–18)</h3>
              <ul>
                <li><strong>Ví dụ 3 (Thiếu bias $w_0$):</strong> Dữ liệu sinh từ $f(x) = 3x + 2 + \varepsilon$, nhưng dùng $y = w_0 x$ (ép đi qua gốc $(0,0)$) nên mô hình bị lệch nặng ($f_{\mathbf{w}}(x) = 5.86x$).</li>
                <li><strong>Ví dụ 4 (Đầy đủ tham số):</strong> Dùng $y = f_{\mathbf{w}}(x) = w_0 + w_1 x$ với $\mathbf{w} = (w_0, w_1)^T$ và hàm mất mát MSE:
                  $$L(w_0, w_1) = \frac{1}{N}\sum_{i=1}^N \left(w_0 + w_1 x^{(i)} - t^{(i)}\right)^2$$
                </li>
              </ul>
              <div class="formula-box">
                $$\frac{\partial L(\mathbf{w})}{\partial w_0} = \frac{2}{N}\sum_{i=1}^N \left(w_0 + w_1 x^{(i)} - t^{(i)}\right)\cdot 1$$
                $$\frac{\partial L(\mathbf{w})}{\partial w_1} = \frac{2}{N}\sum_{i=1}^N \left(w_0 + w_1 x^{(i)} - t^{(i)}\right)\cdot x^{(i)}$$
              </div>
            </div>

            <div class="callout callout-intuition" style="flex:1;">
              <span class="callout-title">💡 Tại sao không thể bỏ $w_0$ (Intercept / Bias)?</span>
              <p>Nếu bỏ $w_0$, mọi đường thẳng ứng viên bắt buộc phải đi qua gốc tọa độ $(0, 0)$. Khi dữ liệu thật có tung độ gốc khác $0$ (như $3x + 2$), đường thẳng $y = w_0 x$ buộc phải dốc đứng lên ($5.86x$) để cố chạm đám mây điểm ở vùng $x \in (0, 1)$, gây sai số hệ thống nghiêm trọng (high bias).</p>
              <p style="margin-top:4px;"><strong>Giải pháp:</strong> Thêm hằng số $1$ vào vector đặc trưng $[1, x^{(i)}]^T$ để đồng nhất $w_0$ vào phép nhân ma trận $X\mathbf{w}$.</p>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "3. Vector hóa Ma trận Thiết kế, Quy tắc GD & Quỹ đạo Loss 3D",
      slideRange: "Slide 19–21",
      html: String.raw`
        <div class="grid-45-55">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>3.1. Vector hóa Ma trận Thiết kế &amp; Quy tắc cập nhật GD (Slide 19–21)</h3>
              <p>Gom $N$ mẫu thành ma trận thiết kế $X \in \mathbb{R}^{N\times 2}$ (thêm cột $1$ cho bias), vector $\mathbf{w}$ và $\mathbf{t}$:</p>
              <div class="formula-box">
                $$X = \begin{bmatrix} 1 &amp; x^{(1)} \\ 1 &amp; x^{(2)} \\ \vdots &amp; \vdots \\ 1 &amp; x^{(N)} \end{bmatrix}, \quad \mathbf{w} = \begin{bmatrix} w_0 \\ w_1 \end{bmatrix}, \quad \mathbf{t} = \begin{bmatrix} t^{(1)} \\ t^{(2)} \\ \vdots \\ t^{(N)} \end{bmatrix}$$
                $$\nabla_{\mathbf{w}} L(\mathbf{w}) = \begin{bmatrix} \frac{\partial L}{\partial w_0} \\ \frac{\partial L}{\partial w_1} \end{bmatrix} = \frac{2}{N} X^T (X\mathbf{w} - \mathbf{t})$$
              </div>
              <ul>
                <li><strong>Cập nhật Gradient Descent tổng quát:</strong>
                  $$\mathbf{g}_t = \nabla_{\mathbf{w}} L(\mathbf{w}_t), \qquad \mathbf{w}_{t+1} = \mathbf{w}_t - \alpha \mathbf{g}_t$$
                </li>
                <li><strong>Cài đặt NumPy vector hóa:</strong> <code>(2.0/X.shape[0]) * X.T @ (X @ w - t)</code>.</li>
              </ul>
            </div>

            <div class="callout callout-intuition" style="flex:1;">
              <span class="callout-title">📐 Mẹo kiểm tra nhanh tính hợp lệ công thức ma trận (Dimension Check)</span>
              <p>Luôn nhớ $X \in \mathbb{R}^{n\times d}$, $\boldsymbol{\theta} \in \mathbb{R}^{d\times 1}$, $\boldsymbol{y} \in \mathbb{R}^{n\times 1}$. Sai số $(X\boldsymbol{\theta} - \boldsymbol{y}) \in \mathbb{R}^{n\times 1}$.</p>
              <p style="margin-top:4px;">Để biến đổi về cùng chiều $d\times 1$ của $\nabla_{\boldsymbol{\theta}} J$, bắt buộc phải nhân bên trái với $X^T \in \mathbb{R}^{d\times n}$, <strong>không bao giờ</strong> là $X$ hay $(X X^T)^{-1}$!</p>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <figure class="slide-fig tall" style="flex:1;">
              <img src="assets/slides/s03_linreg_gd_p021.png" alt="Hồi quy hội tụ và quỹ đạo Gradient Descent trên mặt cong Loss 3D" style="max-height:520px;" />
              <figcaption>Slide 21: Sau 100 bước ($\alpha=0.5$), đường hồi quy $f_{\mathbf{w}}(x)=2.03+2.93x$ bám sát $f(x)=2+3x$ (trên) và quỹ đạo đi xuống đáy thung lũng lồi trên mặt Loss 3D &amp; đường đồng mức (dưới).</figcaption>
            </figure>
          </div>
        </div>
      `
    },
    {
      title: "4. Normal Equation vs. Gradient Descent & Chốt nhanh Đề thi",
      slideRange: "Slide 19–21 · Câu 5, 6, 9, 24",
      html: String.raw`
        <div class="grid-50-50">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>4.1. Giải tích Trực tiếp: Normal Equation &amp; Ma trận Hessian</h3>
              <ul>
                <li>Với $J(\boldsymbol{\theta}) = \frac{1}{2n}\|X\boldsymbol{\theta} - \boldsymbol{y}\|_2^2$ ($X \in \mathbb{R}^{n\times d}$), đặt gradient bằng $\mathbf{0}$:
                  $$\nabla_{\boldsymbol{\theta}} J(\boldsymbol{\theta}) = \frac{1}{n}X^T(X\boldsymbol{\theta} - \boldsymbol{y}) = \mathbf{0} \implies X^T X \boldsymbol{\theta}^* = X^T \boldsymbol{y}$$
                  $$\boldsymbol{\theta}^* = (X^T X)^{-1} X^T \boldsymbol{y} \quad (\text{khi } X^T X \in \mathbb{R}^{d\times d} \text{ khả nghịch})$$
                </li>
                <li><strong>Ma trận Hessian (đạo hàm bậc 2):</strong> $\nabla^2 J(\boldsymbol{\theta}) = \frac{1}{n} X^T X$. Vì $\boldsymbol{v}^T (X^T X)\boldsymbol{v} = \|X\boldsymbol{v}\|_2^2 \ge 0$ ($\forall \boldsymbol{v}$), Hessian nửa xác định dương $\implies J(\boldsymbol{\theta})$ là <strong>hàm lồi</strong>, mọi điểm dừng đều là cực tiểu toàn cục!</li>
              </ul>
            </div>

            <div class="card" style="flex:1;">
              <h3>4.2. So sánh Độ phức tạp: Normal Equation vs. Gradient Descent</h3>
              <table class="compact-table">
                <thead>
                  <tr>
                    <th style="width:24%;">Tiêu chí</th>
                    <th style="width:38%;">Normal Equation (Nghiệm đóng)</th>
                    <th style="width:38%;">Gradient Descent (Giải lặp)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Độ phức tạp tính toán</strong></td>
                    <td>$O(d^3 + nd^2)$ để tính &amp; nghịch đảo $X^T X \in \mathbb{R}^{d\times d}$.</td>
                    <td>$O(n d)$ cho mỗi bước lặp $\implies O(K n d)$ sau $K$ bước.</td>
                  </tr>
                  <tr>
                    <td><strong>Siêu tham số $\alpha$</strong></td>
                    <td><strong>Không cần</strong> chọn learning rate $\alpha$, không cần lặp.</td>
                    <td><strong>Phải chọn</strong> $\alpha$ phù hợp &amp; điều kiện dừng.</td>
                  </tr>
                  <tr>
                    <td><strong>Điều kiện áp dụng</strong></td>
                    <td>Chậm nếu số chiều $d$ rất lớn ($d &gt; 10^4$); lỗi nếu $X^T X$ suy biến.</td>
                    <td>Mở rộng tốt với $n, d$ khổng lồ hoặc học trực tuyến (mini-batch/SGD).</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="callout callout-exam" style="flex:1;">
              <span class="callout-title">🎯 CHỐT NHANH ĐỀ THI CAO HỌC UIT — CÂU 5, 6, 9, 24</span>
              <ul>
                <li><strong>Câu 5 (Normal Equation — Đáp án A):</strong> Cho $J(\boldsymbol{\theta}) = \frac{1}{2n}\|X\boldsymbol{\theta} - \boldsymbol{y}\|^2$ với $X \in \mathbb{R}^{n\times d}$. Đặt $\nabla_{\boldsymbol{\theta}} J = \frac{1}{n}X^T(X\boldsymbol{\theta} - \boldsymbol{y}) = \mathbf{0} \Rightarrow X^T X \boldsymbol{\theta}^* = X^T \boldsymbol{y} \Rightarrow \boldsymbol{\theta}^* = (X^T X)^{-1} X^T \boldsymbol{y}$. <em>Chú ý:</em> kích thước $X^T X \in \mathbb{R}^{d\times d}$, tránh bẫy $(X X^T)^{-1}$ hay $X^T(X X^T)^{-1}$.</li>
                <li><strong>Câu 6 (Ma trận Hessian — Đáp án C):</strong> Lấy đạo hàm bậc 2 của $J(\boldsymbol{\theta})$ theo $\boldsymbol{\theta}$ từ $\nabla_{\boldsymbol{\theta}} J = \frac{1}{n}(X^T X \boldsymbol{\theta} - X^T \boldsymbol{y})$: ta thu được $\nabla^2 J(\boldsymbol{\theta}) = \frac{1}{n} X^T X$. Vì $X^T X \succeq 0$, $J(\boldsymbol{\theta})$ là <strong>hàm lồi</strong>.</li>
                <li><strong>Câu 9 (Gradient đặc trưng đa thức — Đáp án B):</strong> Với ma trận thiết kế $\boldsymbol{\Phi} \in \mathbb{R}^{n\times(m+1)}$ (mỗi hàng là $\phi(x^{(i)})^T$) và hàm mất mát $\frac{1}{2}\|\boldsymbol{\Phi}\boldsymbol{\theta} - \boldsymbol{y}\|^2$, gradient là $\nabla_{\boldsymbol{\theta}} J = \boldsymbol{\Phi}^T(\boldsymbol{\Phi}\boldsymbol{\theta} - \boldsymbol{y})$ (kiểm tra chiều: $(m+1)\times n$ nhân $n\times 1$ ra $(m+1)\times 1$).</li>
                <li><strong>Câu 24 (Quy tắc GD — Đáp án A):</strong> Với $\boldsymbol{g}_t = \nabla L(\boldsymbol{w}_t)$ và hệ số học $\eta$, công thức $\boldsymbol{w}_{t+1} = \boldsymbol{w}_t - \eta \boldsymbol{g}_t$ là thuật toán <strong>Gradient Descent (GD)</strong> chuẩn.</li>
              </ul>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "5. Giải tích Hội tụ theo α, Hàm Lồi/Không lồi & Xấp xỉ Bậc hai",
      slideRange: "Slide 22–32",
      html: String.raw`
        <div class="grid-55-45">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>5.1. Giải tích hội tụ &amp; Ảnh hưởng của Hệ số học $\alpha$ (Slide 22–26)</h3>
              <p>Ví dụ 5: cực tiểu hóa $f(x) = 3x^2 + 4x - 2 \Rightarrow f'(x) = 6x + 4 = 0 \Rightarrow x^* = -\frac{2}{3}$. Dùng GD: $x_{t+1} = (1 - 6\alpha)x_t - 4\alpha$. Đặt $r = 1 - 6\alpha$:</p>
              <div class="formula-box">
                $$x_{t+1} = (1-6\alpha)^t\left(x_1 + \frac{2}{3}\right) - \frac{2}{3} \;\xrightarrow{t\to\infty}\; -\frac{2}{3} \iff |1 - 6\alpha| &lt; 1 \iff 0 &lt; \alpha &lt; \frac{1}{3}$$
              </div>
              <table class="compact-table">
                <thead>
                  <tr><th>Giá trị $\alpha$</th><th>$r = 1-6\alpha$</th><th>Hành vi hội tụ (từ $x_0 = -2$)</th></tr>
                </thead>
                <tbody>
                  <tr><td>$\alpha = 1/20, 1/10$</td><td>$0.7, \; 0.4$</td><td>Hội tụ đơn điệu từ một phía về $x^*=-2/3$ (chậm nếu $\alpha$ nhỏ).</td></tr>
                  <tr><td><strong>$\alpha = 1/6$</strong></td><td><strong>$r = 0$</strong></td><td><strong>Hội tụ tối ưu chỉ sau đúng 1 bước</strong> ($x_2 = -2/3$ tức thì).</td></tr>
                  <tr><td>$\alpha = 1/5$</td><td>$-0.2$</td><td>Dao động tắt dần qua hai bên cực tiểu rồi hội tụ.</td></tr>
                  <tr><td>$\alpha \ge 1/3$</td><td>$|r| \ge 1$</td><td>Không hội tụ (dao động vĩnh viễn tại $1/3$, phân kỳ khi $\alpha&gt;1/3$).</td></tr>
                </tbody>
              </table>
            </div>

            <div class="card" style="flex:1;">
              <h3>5.2. Hàm Lồi vs Không Lồi &amp; Xấp xỉ bậc hai (Slide 27–32)</h3>
              <ul>
                <li><strong>Hàm lồi (Convex) khả vi trên $\mathbb{R}^n$:</strong> GD dừng gần cực tiểu toàn cục $\mathbf{x}^*$ với <em>mọi</em> $\mathbf{x}_0$. <strong>Hàm không lồi (Non-convex):</strong> nhiều cực tiểu địa phương, nghiệm phụ thuộc $\mathbf{x}_0$ và $\alpha$.</li>
                <li><strong>Xấp xỉ bậc hai (Quadratic Approximation):</strong> Khai triển Taylor bậc 1 quanh $\mathbf{x}$ cộng phạt khoảng cách $\frac{1}{2\alpha}\|\mathbf{y}-\mathbf{x}\|_2^2$:</li>
              </ul>
              <div class="formula-box">
                $$\mathbf{x}^+ = \arg\min_{\mathbf{y}} \left\{ f(\mathbf{x}) + \nabla f(\mathbf{x})\cdot(\mathbf{y}-\mathbf{x}) + \frac{1}{2\alpha}\|\mathbf{y}-\mathbf{x}\|_2^2 \right\} = \mathbf{x} - \alpha\nabla f(\mathbf{x})$$
              </div>
              <p><strong>Step Size &amp; Hessian:</strong> $\alpha$ nhỏ $\Rightarrow$ phạt $\frac{1}{2\alpha}$ lớn $\Rightarrow$ bước nhỏ (thực tế chọn $\alpha \in [10^{-3}, 10^{-1}]$); thay $\nabla^2 f(\mathbf{x})$ bằng $\frac{1}{\alpha}I$ giúp nhanh nhưng nhạy cảm nếu độ cong các chiều lệch lớn.</p>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <figure class="slide-fig" style="flex:1;">
              <img src="assets/slides/s03_linreg_gd_p031.png" alt="Xấp xỉ bậc hai tại điểm x0=2 trên hàm lồi" style="max-height:280px;" />
              <figcaption>Slide 31: Tại $x_0=2$, parabol xấp xỉ bậc hai (nét đứt đỏ) có đáy chính là $x^+ = x - \alpha\nabla f(x)$.</figcaption>
            </figure>

            <figure class="slide-fig" style="flex:1;">
              <img src="assets/slides/s03_linreg_gd_p032.png" alt="Hàm không lồi có cực tiểu địa phương và cực tiểu toàn cục" style="max-height:280px;" />
              <figcaption>Slide 32: Hàm không lồi $f(x)=x^4 + 2.5x^3 - 0.5x^2 - x + 1$ dễ kẹt tại local minimum hoặc phân kỳ nếu $\alpha$ lớn.</figcaption>
            </figure>
          </div>
        </div>
      `
    }
  ]
});
