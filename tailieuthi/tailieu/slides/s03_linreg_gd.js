window.ML_MODULES.push({
  id: "s03_linreg_gd",
  order: 3,
  code: "MOD 03 · LINREG & GD",
  title: "Linear Regression & Gradient Descent",
  sourceFile: "02-Linear Regression and Gradient Descent.pdf",
  examRef: "Câu 5, 6, 9, 24",
  sheets: [
    {
      title: "Hồi quy tuyến tính đơn giản, Hàm mất mát MSE & Gradient Descent 1D",
      slideRange: "Slide 1–14",
      html: String.raw`
        <div class="grid-60-40">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>1. Bài toán Hồi quy &amp; Vai trò của Nhiễu (Slide 4–8)</h3>
              <p>Cho tập dữ liệu huấn luyện $D = \{(x^{(i)}, t^{(i)})\}_{i=1}^N$ với $x^{(i)} \in (0, 1)$ là đặc trưng đầu vào và $t^{(i)} \in \mathbb{R}$ là giá trị đích. Ta giả sử tồn tại hàm đích thực chưa biết $f(x)$.</p>
              <ul>
                <li><strong>Ví dụ 1 (Không nhiễu):</strong> $t^{(i)} = f(x^{(i)}) = 2x^{(i)}$. Dùng mô hình $y = f_{\mathbf{w}}(x) = w_0 x$, chỉ cần chọn 2 điểm bất kỳ để tính độ dốc: $w_0 = \frac{t^{(k)} - t^{(i)}}{x^{(k)} - x^{(i)}} = 2.0$.</li>
                <li><strong>Ví dụ 2 (Dữ liệu thực có nhiễu):</strong> Thực tế luôn tồn tại sai số đo đạc $\varepsilon^{(i)} \sim \mathcal{N}(0, \sigma^2)$ nên $t^{(i)} = f(x^{(i)}) + \varepsilon^{(i)}$. Không thể giải đúng qua 2 điểm; phải thử nhiều $w_0$ ($4.0, 3.0, 0.75, 1.25\dots$) và đo chất lượng bằng <strong>hàm mất mát</strong>.</li>
              </ul>
            </div>

            <div class="card">
              <h3>2. Từ Sai số có dấu đến MSE &amp; Đạo hàm cực tiểu hóa (Slide 9–11)</h3>
              <ul>
                <li><strong>Bẫy sai số trung bình thô:</strong> Nếu đặt $L(\mathbf{w}) = \frac{1}{N}\sum_{i=1}^N (t^{(i)} - f_{\mathbf{w}}(x^{(i)}))$, sai số dương và sai số âm sẽ <em>triệt tiêu lẫn nhau</em>. Ta chỉ quan tâm <strong>độ lớn sai số</strong>.</li>
                <li><strong>Hàm mất mát MSE (Mean Squared Error):</strong> Bình phương sai số giúp mọi hạng tử không âm, trơn và khả vi tại mọi nơi:</li>
              </ul>
              <div class="formula-box">
                $$L(\mathbf{w}) = \frac{1}{N}\sum_{i=1}^N \left(t^{(i)} - f_{\mathbf{w}}(x^{(i)})\right)^2 = \frac{1}{N}\sum_{i=1}^N \left(t^{(i)} - w_0 x^{(i)}\right)^2$$
              </div>
              <p>Tìm $w_0^* = \arg\min_{w_0} L(\mathbf{w})$ bằng cách giải $\frac{dL}{dw_0} = 0$, với đạo hàm:</p>
              <div class="formula-box">
                $$\frac{dL}{dw_0} = \frac{1}{N}\sum_{i=1}^N 2\left(t^{(i)} - w_0 x^{(i)}\right)\left(-x^{(i)}\right) = \frac{1}{N}\sum_{i=1}^N 2\left(w_0 x^{(i)} - t^{(i)}\right)x^{(i)}$$
              </div>
            </div>

            <div class="callout callout-intuition">
              <span class="callout-title">Trực giác sư phạm — Vì sao $w_0^*$ không bằng $2.0$ khi có nhiễu?</span>
              Do các điểm $t^{(i)}$ bị kéo lệch ngẫu nhiên bởi $\varepsilon^{(i)}$, đường khớp tốt nhất trên $N$ mẫu hữu hạn sẽ hơi nghiêng so với đường gốc $f(x)=2x$ để cân bằng tổng bình phương khoảng cách thẳng đứng tới mọi điểm dữ liệu.
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <figure class="slide-fig compact">
              <img src="assets/slides/s03_linreg_gd_p010.png" alt="Đồ thị parabol hàm mất mát MSE theo w0" />
              <figcaption>Slide 10: Đường cong $L(w_0) = \text{MSE}(w_0)$ dạng parabol lồi; đáy cực tiểu lệch nhẹ khỏi $2.0$ do nhiễu.</figcaption>
            </figure>

            <div class="card">
              <h3>3. Thuật toán Gradient Descent 1D (Slide 12–14)</h3>
              <p><strong>Đầu vào:</strong> Hàm $f(x)$ (hoặc $L(w_0)$) cần cực tiểu hóa, điểm khởi tạo $x_0$ tại $t=0$, hệ số học $\alpha &gt; 0$.</p>
              <div class="formula-box">
                $$\text{while (chưa thỏa điều kiện dừng): } \quad g_t = f'(x_t), \quad x_{t+1} = x_t - \alpha g_t, \quad t \leftarrow t + 1$$
              </div>
              <ul>
                <li><strong>Cơ chế:</strong> Đi <em>ngược chiều</em> đạo hàm $f'(x_t)$ vì đạo hàm trỏ về hướng hàm tăng. Nếu $f'(x_t)\neq 0$, $f$ thỏa điều kiện trơn (smoothness) và $\alpha$ đủ nhỏ thì $f(x_{t+1}) &lt; f(x_t)$.</li>
                <li><strong>Điều kiện dừng:</strong> (1) Số bước $t$ đạt ngưỡng tối đa $t_{\max}$; hoặc (2) độ lớn đạo hàm nhỏ hơn ngưỡng $\varepsilon &gt; 0$: $|g_t| &lt; \varepsilon$.</li>
              </ul>
            </div>

            <div class="card">
              <h3>Từ điển ký hiệu Slide $\leftrightarrow$ Đề thi</h3>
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
      title: "Dạng Ma trận cho Hồi quy tuyến tính, Normal Equation & Chốt Đề thi",
      slideRange: "Slide 15–21 · Câu 5, 6, 9, 24",
      html: String.raw`
        <div class="grid-60-40">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>4. Vai trò hệ số chặn &amp; Đạo hàm riêng 2 tham số (Slide 15–18)</h3>
              <ul>
                <li><strong>Ví dụ 3 (Thiếu bias $w_0$):</strong> Dữ liệu sinh từ $f(x) = 3x + 2 + \varepsilon$, nhưng dùng $y = w_0 x$ (ép đi qua gốc $(0,0)$) nên mô hình bị lệch nặng ($f_{\mathbf{w}}(x) = 5.86x$).</li>
                <li><strong>Ví dụ 4 (Đầy đủ tham số):</strong> Dùng $y = f_{\mathbf{w}}(x) = w_0 + w_1 x$ với $\mathbf{w} = (w_0, w_1)^T$ và MSE:</li>
              </ul>
              <div class="formula-box">
                $$\frac{\partial L(\mathbf{w})}{\partial w_0} = \frac{2}{N}\sum_{i=1}^N \left(w_0 + w_1 x^{(i)} - t^{(i)}\right)\cdot 1, \qquad \frac{\partial L(\mathbf{w})}{\partial w_1} = \frac{2}{N}\sum_{i=1}^N \left(w_0 + w_1 x^{(i)} - t^{(i)}\right)\cdot x^{(i)}$$
              </div>
            </div>

            <div class="card">
              <h3>5. Vector hóa Ma trận Thiết kế &amp; Quy tắc cập nhật GD (Slide 19–21)</h3>
              <p>Gom $N$ mẫu thành ma trận thiết kế $X \in \mathbb{R}^{N\times 2}$ (thêm cột $1$ cho bias), vector $\mathbf{w}$ và $\mathbf{t}$:</p>
              <div class="formula-box">
                $$X = \begin{bmatrix} 1 &amp; x^{(1)} \\ 1 &amp; x^{(2)} \\ \vdots &amp; \vdots \\ 1 &amp; x^{(N)} \end{bmatrix}, \quad \mathbf{w} = \begin{bmatrix} w_0 \\ w_1 \end{bmatrix}, \quad \mathbf{t} = \begin{bmatrix} t^{(1)} \\ t^{(2)} \\ \vdots \\ t^{(N)} \end{bmatrix} \implies \nabla_{\mathbf{w}} L(\mathbf{w}) = \begin{bmatrix} \frac{\partial L}{\partial w_0} \\ \frac{\partial L}{\partial w_1} \end{bmatrix} = \frac{2}{N} X^T (X\mathbf{w} - \mathbf{t})$$
              </div>
              <p><strong>Cập nhật Gradient Descent tổng quát:</strong> $\mathbf{g}_t = \nabla_{\mathbf{w}} L(\mathbf{w}_t)$, $\mathbf{w}_{t+1} = \mathbf{w}_t - \alpha \mathbf{g}_t$. Trong NumPy: <code>(2.0/X.shape[0]) * X.T @ (X @ w - t)</code>.</p>
            </div>

            <div class="callout callout-exam">
              <span class="callout-title">CHỐT NHANH ĐỀ THI CAO HỌC UIT — CÂU 5, 6, 9, 24</span>
              <ul>
                <li><strong>Câu 5 (Normal Equation):</strong> Cho $J(\boldsymbol{\theta}) = \frac{1}{2n}\|X\boldsymbol{\theta} - \boldsymbol{y}\|^2$ với $X \in \mathbb{R}^{n\times d}$. Đặt $\nabla_{\boldsymbol{\theta}} J = \frac{1}{n}X^T(X\boldsymbol{\theta} - \boldsymbol{y}) = \mathbf{0} \Rightarrow X^T X \boldsymbol{\theta}^* = X^T \boldsymbol{y} \Rightarrow \boldsymbol{\theta}^* = (X^T X)^{-1} X^T \boldsymbol{y}$ (<em>Đáp án A</em>; chú ý kích thước $X^T X \in \mathbb{R}^{d\times d}$, tránh bẫy $(X X^T)^{-1}$).</li>
                <li><strong>Câu 6 (Ma trận Hessian):</strong> Lấy đạo hàm bậc 2 của $J(\boldsymbol{\theta})$ theo $\boldsymbol{\theta}$ từ $\nabla_{\boldsymbol{\theta}} J = \frac{1}{n}(X^T X \boldsymbol{\theta} - X^T \boldsymbol{y})$: ta có $\nabla^2 J(\boldsymbol{\theta}) = \frac{1}{n} X^T X$ (<em>Đáp án C</em>). Vì $\boldsymbol{v}^T (X^T X)\boldsymbol{v} = \|X\boldsymbol{v}\|_2^2 \ge 0$, Hessian nửa xác định dương $\Rightarrow J(\boldsymbol{\theta})$ là <strong>hàm lồi</strong>.</li>
                <li><strong>Câu 9 (Gradient đặc trưng đa thức):</strong> Với ma trận thiết kế $\boldsymbol{\Phi} \in \mathbb{R}^{n\times(m+1)}$ (mỗi hàng là $\phi(x^{(i)})^T$) và hàm mất mát $\frac{1}{2}\|\boldsymbol{\Phi}\boldsymbol{\theta} - \boldsymbol{y}\|^2$, gradient là $\nabla_{\boldsymbol{\theta}} J = \boldsymbol{\Phi}^T(\boldsymbol{\Phi}\boldsymbol{\theta} - \boldsymbol{y})$ (<em>Đáp án B</em>; kiểm tra chiều: $(m+1)\times n$ nhân $n\times 1$ ra $(m+1)\times 1$).</li>
                <li><strong>Câu 24 (Quy tắc GD):</strong> Với $\boldsymbol{g}_t = \nabla L(\boldsymbol{w}_t)$ và hệ số học $\eta$, công thức $\boldsymbol{w}_{t+1} = \boldsymbol{w}_t - \eta \boldsymbol{g}_t$ là thuật toán <strong>Gradient Descent (GD)</strong> chuẩn (<em>Đáp án A</em>).</li>
              </ul>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <figure class="slide-fig tall">
              <img src="assets/slides/s03_linreg_gd_p021.png" alt="Hồi quy hội tụ và quỹ đạo Gradient Descent trên mặt cong Loss 3D" />
              <figcaption>Slide 21: Sau 100 bước ($\alpha=0.5$), đường hồi quy $f_{\mathbf{w}}(x)=2.03+2.93x$ bám sát $f(x)=2+3x$ (trên) và quỹ đạo đi xuống đáy thung lũng lồi trên mặt Loss 3D &amp; đường đồng mức (dưới).</figcaption>
            </figure>

            <div class="callout callout-intuition">
              <span class="callout-title">Mẹo kiểm tra nhanh tính hợp lệ công thức ma trận (Dimension Check)</span>
              Luôn nhớ $X \in \mathbb{R}^{n\times d}$, $\boldsymbol{\theta} \in \mathbb{R}^{d\times 1}$, $\boldsymbol{y} \in \mathbb{R}^{n\times 1}$. Sai số $(X\boldsymbol{\theta} - \boldsymbol{y}) \in \mathbb{R}^{n\times 1}$. Để biến đổi về cùng chiều $d\times 1$ của $\nabla_{\boldsymbol{\theta}} J$, bắt buộc phải nhân bên trái với $X^T \in \mathbb{R}^{d\times n}$, không bao giờ là $X$ hay $(X X^T)^{-1}$!
            </div>
          </div>
        </div>
      `
    },
    {
      title: "Hệ số học (Learning Rate) & Gradient Descent dưới góc độ Xấp xỉ bậc hai",
      slideRange: "Slide 22–32",
      html: String.raw`
        <div class="grid-2">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>6. Giải tích hội tụ &amp; Ảnh hưởng của Hệ số học $\alpha$ (Slide 22–26)</h3>
              <p>Xét Ví dụ 5: cực tiểu hóa $f(x) = 3x^2 + 4x - 2$. Giải $f'(x) = 6x + 4 = 0 \Rightarrow x^* = -\frac{2}{3}$. Dùng GD: $x_{t+1} = x_t - \alpha(6x_t + 4) = (1 - 6\alpha)x_t - 4\alpha$. Khai triển đệ quy từ bước $t=1$ với $r = 1 - 6\alpha$:</p>
              <div class="formula-box">
                $$x_{t+1} = r^t x_1 - \left(r^{t-1} + \cdots + r + 1\right)4\alpha = r^t x_1 - \frac{1-r^t}{1-r}4\alpha = (1-6\alpha)^t\left(x_1 + \frac{2}{3}\right) - \frac{2}{3}$$
              </div>
              <p><strong>Điều kiện hội tụ:</strong> Khi $t\to\infty$, $x_{t+1} \to -\frac{2}{3} \iff |1 - 6\alpha| &lt; 1 \iff 0 &lt; \alpha &lt; \frac{1}{3}$.</p>
              <table class="compact-table">
                <thead>
                  <tr><th>Giá trị $\alpha$</th><th>Hệ số $r = 1-6\alpha$</th><th>Hành vi hội tụ (từ $x_0 = -2$)</th></tr>
                </thead>
                <tbody>
                  <tr><td>$\alpha = 1/20, 1/10$</td><td>$0.7, \; 0.4$</td><td>Hội tụ đơn điệu từ một phía về $x^*=-2/3$ (chậm nếu $\alpha$ nhỏ).</td></tr>
                  <tr><td><strong>$\alpha = 1/6$</strong></td><td><strong>$r = 0$</strong></td><td><strong>Hội tụ tối ưu chỉ sau đúng 1 bước</strong> ($x_2 = -2/3$ tức thì).</td></tr>
                  <tr><td>$\alpha = 1/5$</td><td>$-0.2$</td><td>Dao động tắt dần qua hai bên cực tiểu rồi hội tụ.</td></tr>
                  <tr><td>$\alpha \ge 1/3$</td><td>$|r| \ge 1$</td><td>Không thể hội tụ (dao động vĩnh viễn khi $\alpha=1/3$, phân kỳ khi $\alpha&gt;1/3$).</td></tr>
                </tbody>
              </table>
            </div>

            <div class="card">
              <h3>7. Hàm Lồi vs Không Lồi &amp; Xấp xỉ bậc hai (Slide 27–32)</h3>
              <ul>
                <li><strong>Hàm lồi (Convex) &amp; khả vi trên $\mathbb{R}^n$:</strong> GD dừng gần cực tiểu toàn cục $\mathbf{x}^*$ với <em>mọi</em> điểm khởi tạo $\mathbf{x}_0$.</li>
                <li><strong>Hàm không lồi (Non-convex):</strong> Tồn tại nhiều cực tiểu địa phương (local minima); nghiệm cuối phụ thuộc chặt chẽ vào $\mathbf{x}_0$ và $\alpha$.</li>
                <li><strong>Xấp xỉ bậc hai (Quadratic Approximation):</strong> Khai triển Taylor bậc 1 quanh $\mathbf{x}$ và cộng thêm số hạng phạt khoảng cách $\frac{1}{2\alpha}\|\mathbf{y}-\mathbf{x}\|_2^2$ (vì Taylor bậc 1 chỉ chính xác khi $\mathbf{y}$ gần $\mathbf{x}$):</li>
              </ul>
              <div class="formula-box">
                $$\mathbf{x}^+ = \arg\min_{\mathbf{y}} \left\{ f(\mathbf{x}) + \nabla f(\mathbf{x}) \cdot (\mathbf{y} - \mathbf{x}) + \frac{1}{2\alpha}\|\mathbf{y} - \mathbf{x}\|_2^2 \right\} \xrightarrow{\nabla_{\mathbf{y}} = \mathbf{0}} \nabla f(\mathbf{x}) + \frac{1}{\alpha}(\mathbf{y}-\mathbf{x}) = \mathbf{0} \implies \mathbf{x}^+ = \mathbf{x} - \alpha\nabla f(\mathbf{x})$$
              </div>
              <p><strong>Ý nghĩa Step Size:</strong> $\alpha$ nhỏ $\Rightarrow$ trọng số phạt $\frac{1}{2\alpha}$ lớn $\Rightarrow$ buộc $\mathbf{y}$ ở rất gần $\mathbf{x}$ (bước đi nhỏ); $\alpha$ lớn $\Rightarrow$ $\frac{1}{2\alpha}$ nhỏ $\Rightarrow$ cho phép bước đi lớn.</p>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <figure class="slide-fig compact">
              <img src="assets/slides/s03_linreg_gd_p031.png" alt="Xấp xỉ bậc hai tại điểm x0=2 trên hàm lồi" />
              <figcaption>Slide 31: Tại $x_0=2$, xấp xỉ bậc hai (parabol nét đứt đỏ) có đáy chính là điểm cập nhật kế tiếp $x^+ = x - \alpha\nabla f(x)$.</figcaption>
            </figure>

            <figure class="slide-fig compact">
              <img src="assets/slides/s03_linreg_gd_p032.png" alt="Hàm không lồi có cực tiểu địa phương và cực tiểu toàn cục" />
              <figcaption>Slide 32: Với hàm không lồi $f(x)=x^4 + 2.5x^3 - 0.5x^2 - x + 1$, kết quả phụ thuộc $x_0$ (có thể rơi vào local minimum hoặc phân kỳ nếu $\alpha$ quá lớn).</figcaption>
            </figure>

            <div class="callout callout-warn">
              <span class="callout-title">Cảnh báo bẫy thực hành &amp; Lý thuyết</span>
              <ul>
                <li>Tổng quát không biết trước ngưỡng $\alpha$ tối ưu (như $1/6$), nên thực tế luôn chọn $\alpha$ nhỏ đủ an toàn (thường $10^{-3}\dots 10^{-1}$) hoặc giảm dần theo lịch trình.</li>
                <li>Góc nhìn xấp xỉ bậc hai thay thế ma trận Hessian $\nabla^2 f(\mathbf{x})$ phức tạp bằng ma trận đơn vị tỉ lệ $\frac{1}{\alpha} I$: tiết kiệm chi phí tính đạo hàm bậc 2 nhưng nhạy cảm khi độ cong các chiều chênh lệch lớn.</li>
              </ul>
            </div>
          </div>
        </div>
      `
    }
  ]
});
