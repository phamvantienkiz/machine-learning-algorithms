window.ML_MODULES.push({
  id: "s04_linreg_mle",
  order: 4,
  code: "MOD 04 · MLE",
  title: "Linear Regression dưới góc nhìn Maximum Likelihood (MLE)",
  sourceFile: "LinearRegression-with-MLE.pdf",
  examRef: "Câu 5, 6, 12",
  sheets: [
    {
      title: "Nền tảng Xác suất, MLE (Bernoulli & Gaussian) và Biến đổi Tuyến tính",
      slideRange: "Slide 1–17",
      html: String.raw`
        <div class="grid-2">
          <div class="card">
            <h3>1. Tư duy Ước lượng Hợp lý Tối đa (MLE) &amp; Mô hình Hóa</h3>
            <ul>
              <li><strong>Huấn luyện (Model fitting):</strong> Tìm vector tham số $\mathbf{b}$ từ tập dữ liệu $\mathcal{D}$ bằng bài toán tối ưu $\hat{\mathbf{b}} = \operatorname{argmin}_{\mathbf{b}} \mathcal{L}(\mathbf{b})$.</li>
              <li><strong>Suy diễn (Inference):</strong> Trong thống kê là lượng hóa độ bất định của ước lượng; trong Deep Learning là bước dự đoán $p(y \mid \mathbf{x}, \hat{\mathbf{b}})$.</li>
              <li><strong>Ví dụ túi bi (Slide 2, 5–6):</strong> Túi có 3 viên bi (đỏ/xanh), số bi xanh $\theta \in \{0,1,2,3\}$. Rút 4 lần <em>có hoàn lại</em> được $(1,0,1,1)$ (xanh $=1$, đỏ $=0$). Các biến $X_i \stackrel{\text{i.i.d.}}{\sim} \mathrm{Bernoulli}(\theta/3)$ có xác suất đồng thời:
                $$P(1,0,1,1;\theta) = \left(\frac{\theta}{3}\right)^3\left(1-\frac{\theta}{3}\right)$$
              </li>
            </ul>
            <table class="compact-table">
              <thead>
                <tr><th>Số bi xanh $\theta$</th><th>$0$</th><th>$1$</th><th>$2$ (Cực đại $\hat{\theta}_{\text{MLE}}$)</th><th>$3$</th></tr>
              </thead>
              <tbody>
                <tr><td>$P(1,0,1,1;\theta)$</td><td>$0$</td><td>$0.0247$</td><td><strong>$0.0988$</strong></td><td>$0$</td></tr>
              </tbody>
            </table>
            <div class="formula-box">
              $$\hat{\mathbf{b}}_{\text{mle}} = \operatorname{argmax}_{\mathbf{b}} p(\mathcal{D}\mid\mathbf{b}) \stackrel{\text{i.i.d.}}{=} \operatorname{argmax}_{\mathbf{b}} \prod_{i=1}^n p(y_i\mid\mathbf{x}_i,\mathbf{b})$$
              $$\mathrm{LL}(\mathbf{b}) = \sum_{i=1}^n \log p(y_i\mid\mathbf{x}_i,\mathbf{b}) \;\Longrightarrow\; \mathrm{NLL}(\mathbf{b}) = -\sum_{i=1}^n \log p(y_i\mid\mathbf{x}_i,\mathbf{b})$$
            </div>
            <div class="callout callout-intuition">
              <span class="callout-title">Trực giác: Vì sao chuyển sang Negative Log-Likelihood (NLL)?</span>
              Hàm $\log$ đồng biến chặt nên không làm đổi nghiệm cực đại, lại biến <strong>tích các xác suất nhỏ</strong> (dễ tràn số dưới) thành <strong>tổng dễ lấy đạo hàm</strong>. Đổi dấu trừ thành $\operatorname{argmin}_{\mathbf{b}} \mathrm{NLL}(\mathbf{b})$ để khớp chuẩn cực tiểu hóa hàm mất mát.
            </div>
          </div>

          <div class="card">
            <h3>2. MLE cho Phân bố Bernoulli &amp; Phân bố Chuẩn Gaussian</h3>
            <ul>
              <li><strong>MLE cho Bernoulli (tung xu, Slide 10–11):</strong> Gọi $Y=1$ (ngửa, xác suất $b$), $Y=0$ (sấp, $1-b$). Với $N_1 = \sum \mathbb{I}(y_i=1)$, $N_0 = \sum \mathbb{I}(y_i=0)$ và $N=N_0+N_1$:
                $$\mathrm{NLL}(b) = -\big[N_1\log b + N_0\log(1-b)\big] \;\xrightarrow{\frac{d}{db}\mathrm{NLL}=0}\; \hat{b}_{\text{mle}} = \frac{N_1}{N_0+N_1}$$
                (Chính là tần suất thực nghiệm xuất hiện mặt ngửa).
              </li>
              <li><strong>Phân bố Chuẩn Gaussian $\mathcal{N}(\mu,\sigma^2)$ (Slide 12–14):</strong> Xuất phát từ $\int_{-\infty}^{\infty} e^{-x^2/2}dx = \sqrt{2\pi}$, hàm mật độ xác suất (PDF) có dạng:
                $$f_X(x) = \frac{1}{\sigma\sqrt{2\pi}}\exp\!\left(-\frac{(x-\mu)^2}{2\sigma^2}\right), \quad \mathbb{E}[X]=\mu,\;\mathrm{Var}(X)=\sigma^2$$
                <strong>Tính chất tuyến tính:</strong> Nếu $X \sim \mathcal{N}(\mu,\sigma^2)$ và $Y = aX+b$ thì $Y \sim \mathcal{N}(a\mu+b,\;a^2\sigma^2)$.
              </li>
              <li><strong>MLE cho Gaussian đơn biến (Slide 15–17):</strong> Với mẫu i.i.d. $\mathcal{D}=\{y_1,\dots,y_N\}$:
                $$\mathrm{NLL}(\mu,\sigma^2) = \frac{1}{2\sigma^2}\sum_{n=1}^N (y_n-\mu)^2 + \frac{N}{2}\log(2\pi\sigma^2)$$
                Giải $\frac{\partial \mathrm{NLL}}{\partial \mu}=0$ và $\frac{\partial \mathrm{NLL}}{\partial \sigma^2}=0$ thu được nghiệm:
                $$\hat{\mu}_{\text{mle}} = \frac{1}{N}\sum_{n=1}^N y_n = \bar{y}, \qquad \hat{\sigma}^2_{\text{mle}} = \frac{1}{N}\sum_{n=1}^N (y_n-\hat{\mu}_{\text{mle}})^2 = s^2 - \bar{y}^2$$
              </li>
            </ul>
          </div>
        </div>

        <div class="grid-2">
          <figure class="slide-fig compact">
            <img src="assets/slides/s04_linreg_mle_p013.png" alt="Cấu trúc hàm mật độ Gaussian N(mu, sigma^2)" />
            <figcaption>Slide 13: Biểu thức bậc hai $(x-\mu)^2/(2\sigma^2)$ đặt trong $\exp(-(\cdot))$ tạo thành hình chuông chuẩn đối xứng qua $\mu$.</figcaption>
          </figure>
          <figure class="slide-fig compact">
            <img src="assets/slides/s04_linreg_mle_p014.png" alt="Ảnh hưởng của độ lệch chuẩn sigma lên độ rộng hình chuông Gaussian" />
            <figcaption>Slide 14: Phương sai $\sigma^2$ nhỏ làm phân bố hẹp và cao hơn ($\sigma=0.5$ so với $\sigma=3$); biến đổi $Y=aX+b$ giữ dạng chuẩn.</figcaption>
          </figure>
        </div>
      `
    },
    {
      title: "Linear Regression dưới góc nhìn MLE & Chứng minh Tương đương MSE / OLS",
      slideRange: "Slide 18–22",
      html: String.raw`
        <div class="grid-60-40">
          <div class="card">
            <h3>3. Mô hình Hồi quy Tuyến tính &amp; Giả định Nhiễu Gaussian</h3>
            <ul>
              <li><strong>Từ Kỳ vọng có Điều kiện đến Hồi quy (Slide 18–19):</strong> Ý tưởng cốt lõi là ước lượng kỳ vọng có điều kiện $\hat{y}_0 = \mathrm{avg}(y_i \mid \mathbf{x}_i=\mathbf{x}_0) = \mathbb{E}(y_i \mid x_{i1}^*,\dots,x_{ip}^*)$. Khi không có điểm dữ liệu khớp đúng $\mathbf{x}_0$, ta giả định quan hệ tuyến tính cộng nhiễu:
                $$y_i = b_0 x_{i0} + b_1 x_{i1} + \dots + b_p x_{ip} + \varepsilon_i = \mathbf{b}^\top \mathbf{x}_i + \varepsilon_i \quad (x_{i0}=1)$$
              </li>
              <li><strong>Giả định phân bố chuẩn của nhiễu (Slide 20):</strong> Các nhiễu $\varepsilon_i$ độc lập, có trung bình $0$ và phương sai hằng $\sigma^2$:
                $$\varepsilon_i \stackrel{\text{i.i.d.}}{\sim} \mathcal{N}(0, \sigma^2) \;\Longrightarrow\; y_i \mid \mathbf{x}_i \sim \mathcal{N}(\mathbf{b}^\top \mathbf{x}_i,\; \sigma^2)$$
                <em>(Do biết $\mathbf{x}_i$, đại lượng $\mathbf{b}^\top\mathbf{x}_i$ đóng vai trò hằng số dịch chuyển tâm của $\varepsilon_i$ từ $0$ sang $\mathbf{b}^\top\mathbf{x}_i$).</em>
              </li>
            </ul>
            <div class="callout callout-intuition">
              <span class="callout-title">Trực giác: Vì sao nhiễu Gaussian $\varepsilon \sim \mathcal{N}(0,\sigma^2)$ dẫn tới hàm mất mát bình phương (MSE)?</span>
              Trong mật độ chuẩn $p(y_i\mid\mathbf{x}_i,\mathbf{b}) \propto \exp\!\big(-\frac{1}{2\sigma^2}(y_i-\mathbf{b}^\top\mathbf{x}_i)^2\big)$, phần dư $(y_i-\mathbf{b}^\top\mathbf{x}_i)$ nằm ở dạng <strong>bình phương trên số mũ</strong>. Khi lấy $-\log$, hàm $\log$ triệt tiêu $\exp$ và biến tích xác suất thành <strong>tổng bình phương sai số</strong> $\frac{1}{2\sigma^2}\sum (y_i-\mathbf{b}^\top\mathbf{x}_i)^2$. Hình chuông Gaussian phạt rất nặng các điểm lệch xa (đuôi giảm theo $e^{-z^2}$), nên tối đa hóa xác suất quan sát được dữ liệu đồng nghĩa với việc kéo đường hồi quy sao cho tổng bình phương khoảng cách dọc nhỏ nhất!
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <figure class="slide-fig compact">
              <img src="assets/slides/s04_linreg_mle_p018.png" alt="Ví dụ dự đoán lương NBA theo kỳ vọng có điều kiện" />
              <figcaption>Slide 18: Dự đoán lương cầu thủ NBA bằng giá trị trung bình có điều kiện $\hat{y}_0 = \mathrm{avg}(y_i \mid \mathbf{x}_i = \mathbf{x}_0)$.</figcaption>
            </figure>
            <div class="callout callout-exam">
              <span class="callout-title">Góc ôn thi — Liên hệ Câu 5, 6, 12 (Đề UIT)</span>
              <ul style="padding-left: 15px; display: flex; flex-direction: column; gap: 2px;">
                <li><strong>Câu 5:</strong> Cực tiểu hóa $J(\boldsymbol{\theta}) = \frac{1}{2n}\|X\boldsymbol{\theta}-\mathbf{y}\|^2$ cho $\boldsymbol{\theta}^* = (X^\top X)^{-1}X^\top\mathbf{y}$ — trùng khớp tuyệt đối với $\hat{\mathbf{b}}_{\text{MLE}}$.</li>
                <li><strong>Câu 6:</strong> Ma trận Hessian $\nabla^2 J(\boldsymbol{\theta}) = \frac{1}{n}X^\top X \succeq 0$ (hàm lồi $\implies$ nghiệm phương trình chuẩn là cực tiểu toàn cục).</li>
                <li><strong>Câu 12:</strong> Với $y = f(\mathbf{x})+\varepsilon$, $\varepsilon\sim\mathcal{N}(0,\sigma^2)$, lỗi không thể giảm là $\sigma^2 = \mathbb{E}_y[(y-f(\mathbf{x}))^2]$.</li>
              </ul>
            </div>
          </div>
        </div>

        <div class="grid-2">
          <div class="card">
            <h3>4. Chứng minh Từng bước: $\text{MLE} \equiv \text{MSE / Least Squares}$ (Slide 21–22)</h3>
            <div class="formula-box">
              $$\text{1. Likelihood: } P(\mathbf{y}\mid\mathbf{X},\mathbf{b},\sigma^2) = \prod_{i=1}^n \frac{1}{\sqrt{2\pi\sigma^2}}\exp\!\left\{-\frac{(y_i-\mathbf{b}^\top\mathbf{x}_i)^2}{2\sigma^2}\right\} = (2\pi\sigma^2)^{-\frac{n}{2}}\exp\!\left\{-\frac{1}{2\sigma^2}\sum_{i=1}^n(y_i-\mathbf{b}^\top\mathbf{x}_i)^2\right\}$$
              $$\text{2. Log-Likelihood: } \mathrm{LL}(\mathbf{b},\sigma^2) = -\frac{n}{2}\log(2\pi\sigma^2) - \frac{1}{2\sigma^2}\sum_{i=1}^n(y_i-\mathbf{b}^\top\mathbf{x}_i)^2 = c - \frac{1}{2\sigma^2}(\mathbf{y}-\mathbf{X}\mathbf{b})^\top(\mathbf{y}-\mathbf{X}\mathbf{b})$$
              $$\text{3. Khai triển &amp; Đạo hàm: } \mathrm{LL} = c - \frac{1}{2\sigma^2}\big(\mathbf{b}^\top\mathbf{X}^\top\mathbf{X}\mathbf{b} - 2\mathbf{b}^\top\mathbf{X}^\top\mathbf{y} + \mathbf{y}^\top\mathbf{y}\big)$$
              $$\frac{\partial \mathrm{LL}}{\partial \mathbf{b}} = -\frac{1}{2\sigma^2}\big(2\mathbf{X}^\top\mathbf{X}\mathbf{b} - 2\mathbf{X}^\top\mathbf{y}\big) = \mathbf{0} \;\Longrightarrow\; \mathbf{X}^\top\mathbf{X}\mathbf{b} = \mathbf{X}^\top\mathbf{y} \;\Longrightarrow\; \hat{\mathbf{b}}_{\text{MLE}} = (\mathbf{X}^\top\mathbf{X})^{-1}\mathbf{X}^\top\mathbf{y}$$
            </div>
            <ul>
              <li><strong>Kết luận:</strong> Vì $c = -\frac{n}{2}\log(2\pi\sigma^2)$ và $\frac{1}{2\sigma^2} > 0$ không đổi theo $\mathbf{b}$, cực đại hóa $\mathrm{LL}$ tương đương cực tiểu hóa $\|\mathbf{y}-\mathbf{X}\mathbf{b}\|_2^2$ (OLS/MSE). Nếu $\mathbf{X}^\top\mathbf{X}$ khả nghịch, $\hat{\mathbf{b}}_{\text{MLE}} \equiv \hat{\mathbf{b}}_{\text{OLS}}$.</li>
            </ul>
          </div>

          <div class="card">
            <h3>5. Đối chiếu 1-1 (OLS vs MLE) &amp; Cạm bẫy Đề thi</h3>
            <table class="compact-table">
              <thead>
                <tr><th>Tiêu chí</th><th>Least Squares (OLS / MSE)</th><th>Maximum Likelihood (MLE)</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Giả định nền</strong></td><td>Không giả định phân bố của nhiễu $\varepsilon$</td><td>$\varepsilon_i \stackrel{\text{i.i.d.}}{\sim} \mathcal{N}(0,\sigma^2)$</td></tr>
                <tr><td><strong>Hàm mục tiêu</strong></td><td>$\min_{\mathbf{b}} \frac{1}{2n}\|\mathbf{X}\mathbf{b}-\mathbf{y}\|^2$</td><td>$\max_{\mathbf{b}} \mathrm{LL} \iff \min_{\mathbf{b}} \mathrm{NLL}$</td></tr>
                <tr><td><strong>Vai trò của $\sigma^2$</strong></td><td>Không xuất hiện</td><td>Hệ số dương $\frac{1}{2\sigma^2}$, không đổi $\hat{\mathbf{b}}$; ước lượng thêm $\hat{\sigma}^2_{\text{MLE}} = \frac{1}{n}\|\mathbf{y}-\mathbf{X}\hat{\mathbf{b}}\|^2$</td></tr>
                <tr><td><strong>Nghiệm đóng</strong></td><td>$(\mathbf{X}^\top\mathbf{X})^{-1}\mathbf{X}^\top\mathbf{y}$</td><td>$(\mathbf{X}^\top\mathbf{X})^{-1}\mathbf{X}^\top\mathbf{y}$ (y hệt)</td></tr>
              </tbody>
            </table>
            <div class="callout callout-warn">
              <span class="callout-title">3 Bẫy dễ mất điểm khi làm bài</span>
              <ol>
                <li><strong>Kích thước ma trận (Câu 5):</strong> Với $\mathbf{X}\in\mathbb{R}^{n\times d}$, ta phải nghịch đảo $\mathbf{X}^\top\mathbf{X} \in \mathbb{R}^{d\times d}$, tuyệt đối <strong>không</strong> chọn $(\mathbf{X}\mathbf{X}^\top)^{-1}$ hay $\mathbf{X}^\top(\mathbf{X}\mathbf{X}^\top)^{-1}$.</li>
                <li><strong>Ước lượng phương sai:</strong> $\hat{\sigma}^2_{\text{MLE}}$ chia cho $N$ (ước lượng chệch), khác với phương sai mẫu hiệu chỉnh chia $N-1$.</li>
                <li><strong>Đổi phân bố nhiễu:</strong> Chỉ khi nhiễu là <em>Gaussian</em> mới ra MSE ($\ell_2$); nếu nhiễu theo phân bố Laplace $\propto e^{-|\varepsilon|/\beta}$ thì MLE ra mất mát MAE ($\ell_1$).</li>
              </ol>
            </div>
          </div>
        </div>
      `
    }
  ]
});
