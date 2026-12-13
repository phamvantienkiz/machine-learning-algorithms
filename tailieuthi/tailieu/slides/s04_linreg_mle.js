window.ML_MODULES.push({
  id: "s04_linreg_mle",
  order: 4,
  code: "MOD 04 · MLE",
  title: "Linear Regression dưới góc nhìn Maximum Likelihood (MLE)",
  sourceFile: "LinearRegression-with-MLE.pdf",
  examRef: "Câu 5, 6, 12",
  sheets: [
    {
      title: "1. Tư duy Maximum Likelihood (MLE), NLL & Phân bố Bernoulli",
      slideRange: "Slide 1–11",
      html: String.raw`
        <div class="grid-50-50">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>1.1. Tư duy Ước lượng Hợp lý Tối đa (MLE) &amp; Mô hình Hóa</h3>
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
            </div>

            <div class="callout callout-intuition" style="flex:1;">
              <span class="callout-title">💡 Trực giác: Vì sao chuyển sang Negative Log-Likelihood (NLL)?</span>
              <p>Hàm $\log$ đồng biến chặt nên không làm đổi nghiệm cực đại, lại biến <strong>tích các xác suất nhỏ</strong> (dễ tràn số dưới / underflow) thành <strong>tổng dễ lấy đạo hàm</strong>. Đổi dấu trừ thành $\operatorname{argmin}_{\mathbf{b}} \mathrm{NLL}(\mathbf{b})$ để khớp chuẩn cực tiểu hóa hàm mất mát.</p>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>1.2. MLE cho Phân bố Bernoulli (Ví dụ tung xu, Slide 10–11)</h3>
              <ul>
                <li>Gọi $Y=1$ (ngửa, xác suất $b$), $Y=0$ (sấp, $1-b$). Với $N_1 = \sum \mathbb{I}(y_i=1)$ lần ngửa, $N_0 = \sum \mathbb{I}(y_i=0)$ lần sấp và tổng $N = N_0 + N_1$:</li>
              </ul>
              <div class="formula-box">
                $$p(\mathcal{D}\mid b) = b^{N_1}(1-b)^{N_0} \implies \mathrm{NLL}(b) = -\big[N_1\log b + N_0\log(1-b)\big]$$
                $$\frac{d}{db}\mathrm{NLL}(b) = -\frac{N_1}{b} + \frac{N_0}{1-b} = 0 \;\Longrightarrow\; \hat{b}_{\text{mle}} = \frac{N_1}{N_0+N_1}$$
              </div>
              <p><em>Ý nghĩa:</em> Nghiệm MLE của phân bố Bernoulli chính là <strong>tần suất thực nghiệm</strong> xuất hiện mặt ngửa trong mẫu quan sát.</p>
            </div>

            <div class="card-white" style="flex:1; justify-content:center; align-items:center;">
              <svg viewBox="0 0 500 205" style="width:100%; max-width:485px; max-height:195px; height:auto;">
                <rect x="12" y="6" width="476" height="78" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.4"/>
                <text x="250" y="24" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">Quy trình 4 bước giải bài toán MLE chuẩn</text>
                <text x="26" y="42" font-size="10.5" fill="#0f172a">1. Viết Likelihood (i.i.d.): L(b) = ∏ p(yᵢ | xᵢ, b) → 2. Lấy log: LL(b) = ∑ log p(yᵢ | xᵢ, b)</text>
                <text x="26" y="60" font-size="10.5" fill="#0f172a">3. Đổi dấu: NLL(b) = -LL(b) → 4. Giải ∂NLL/∂b = 0 tìm nghiệm b̂_mle</text>
                <text x="26" y="76" font-size="10" fill="#1d4ed8" font-weight="600">Chú ý: log đồng biến chặt nên argmax L(b) ≡ argmax LL(b) ≡ argmin NLL(b)</text>

                <line x1="45" y1="182" x2="235" y2="182" stroke="#94a3b8" stroke-width="1.2"/>
                <line x1="45" y1="182" x2="45" y2="96" stroke="#94a3b8" stroke-width="1.2"/>
                <path d="M 55 178 Q 145 95 225 178" fill="none" stroke="#10b981" stroke-width="2.2"/>
                <line x1="142" y1="136" x2="142" y2="182" stroke="#059669" stroke-width="1.4" stroke-dasharray="3,2"/>
                <circle cx="142" cy="136" r="4" fill="#059669"/>
                <text x="142" y="198" text-anchor="middle" font-size="10.2" font-weight="700" fill="#065f46">argmax L(b) = b̂</text>
                <text x="142" y="108" text-anchor="middle" font-size="10.2" font-weight="700" fill="#065f46">Likelihood p(D|b)</text>

                <line x1="275" y1="182" x2="465" y2="182" stroke="#94a3b8" stroke-width="1.2"/>
                <line x1="275" y1="182" x2="275" y2="96" stroke="#94a3b8" stroke-width="1.2"/>
                <path d="M 285 102 Q 372 195 455 102" fill="none" stroke="#1d4ed8" stroke-width="2.2"/>
                <line x1="370" y1="148" x2="370" y2="182" stroke="#1d4ed8" stroke-width="1.4" stroke-dasharray="3,2"/>
                <circle cx="370" cy="148" r="4" fill="#1d4ed8"/>
                <text x="370" y="198" text-anchor="middle" font-size="10.2" font-weight="700" fill="#1e3a8a">argmin NLL(b) = b̂</text>
                <text x="370" y="108" text-anchor="middle" font-size="10.2" font-weight="700" fill="#1e3a8a">NLL(b) = -log L(b)</text>
              </svg>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "2. Phân bố Chuẩn Gaussian, Biến đổi Tuyến tính & MLE đơn biến",
      slideRange: "Slide 12–17",
      html: String.raw`
        <div class="grid-2">
          <div class="card">
            <h3>2.1. Phân bố Chuẩn Gaussian $\mathcal{N}(\mu,\sigma^2)$ (Slide 12–14)</h3>
            <ul>
              <li>Xuất phát từ tích phân $\int_{-\infty}^{\infty} e^{-x^2/2}dx = \sqrt{2\pi}$, hàm mật độ xác suất (PDF) có dạng:
                $$f_X(x) = \frac{1}{\sigma\sqrt{2\pi}}\exp\!\left(-\frac{(x-\mu)^2}{2\sigma^2}\right), \quad \mathbb{E}[X]=\mu,\;\mathrm{Var}(X)=\sigma^2$$
              </li>
              <li><strong>Tính chất biến đổi tuyến tính:</strong> Nếu $X \sim \mathcal{N}(\mu,\sigma^2)$ và $Y = aX+b$ thì $Y \sim \mathcal{N}(a\mu+b,\;a^2\sigma^2)$.</li>
            </ul>
          </div>

          <div class="card">
            <h3>2.2. MLE cho Gaussian đơn biến (Slide 15–17)</h3>
            <ul>
              <li>Với mẫu i.i.d. $\mathcal{D}=\{y_1,\dots,y_N\}$, hàm mất mát Negative Log-Likelihood là:
                $$\mathrm{NLL}(\mu,\sigma^2) = \frac{1}{2\sigma^2}\sum_{n=1}^N (y_n-\mu)^2 + \frac{N}{2}\log(2\pi\sigma^2)$$
              </li>
              <li>Giải $\frac{\partial \mathrm{NLL}}{\partial \mu}=0$ và $\frac{\partial \mathrm{NLL}}{\partial \sigma^2}=0$ thu được nghiệm:
                $$\hat{\mu}_{\text{mle}} = \frac{1}{N}\sum_{n=1}^N y_n = \bar{y}, \qquad \hat{\sigma}^2_{\text{mle}} = \frac{1}{N}\sum_{n=1}^N (y_n-\hat{\mu}_{\text{mle}})^2 = s^2 - \bar{y}^2$$
              </li>
            </ul>
          </div>
        </div>

        <div class="grid-2" style="flex:1; min-height:0;">
          <figure class="slide-fig">
            <img src="assets/slides/s04_linreg_mle_p013.png" alt="Cấu trúc hàm mật độ Gaussian N(mu, sigma^2)" style="max-height:375px;" />
            <figcaption>Slide 13: Biểu thức bậc hai $(x-\mu)^2/(2\sigma^2)$ đặt trong $\exp(-(\cdot))$ tạo thành hình chuông chuẩn đối xứng qua $\mu$.</figcaption>
          </figure>
          <figure class="slide-fig">
            <img src="assets/slides/s04_linreg_mle_p014.png" alt="Ảnh hưởng của độ lệch chuẩn sigma lên độ rộng hình chuông Gaussian" style="max-height:375px;" />
            <figcaption>Slide 14: Phương sai $\sigma^2$ nhỏ làm phân bố hẹp và cao hơn ($\sigma=0.5$ so với $\sigma=3$); biến đổi $Y=aX+b$ giữ dạng chuẩn.</figcaption>
          </figure>
        </div>
      `
    },
    {
      title: "3. Mô hình Hồi quy Tuyến tính & Giả định Nhiễu Gaussian",
      slideRange: "Slide 18–20",
      html: String.raw`
        <div class="grid-45-55">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>3.1. Mô hình Hồi quy Tuyến tính &amp; Giả định Nhiễu Gaussian</h3>
              <ul>
                <li><strong>Từ Kỳ vọng có Điều kiện đến Hồi quy (Slide 18–19):</strong> Ý tưởng cốt lõi là ước lượng kỳ vọng có điều kiện $\hat{y}_0 = \mathrm{avg}(y_i \mid \mathbf{x}_i=\mathbf{x}_0) = \mathbb{E}(y_i \mid x_{i1}^*,\dots,x_{ip}^*)$. Khi không có điểm dữ liệu khớp đúng $\mathbf{x}_0$, ta giả định quan hệ tuyến tính cộng nhiễu:
                  $$y_i = b_0 x_{i0} + b_1 x_{i1} + \dots + b_p x_{ip} + \varepsilon_i = \mathbf{b}^\top \mathbf{x}_i + \varepsilon_i \quad (x_{i0}=1)$$
                </li>
                <li><strong>Giả định phân bố chuẩn của nhiễu (Slide 20):</strong> Các nhiễu $\varepsilon_i$ độc lập, có trung bình $0$ và phương sai hằng $\sigma^2$:
                  $$\varepsilon_i \stackrel{\text{i.i.d.}}{\sim} \mathcal{N}(0, \sigma^2) \;\Longrightarrow\; y_i \mid \mathbf{x}_i \sim \mathcal{N}(\mathbf{b}^\top \mathbf{x}_i,\; \sigma^2)$$
                  <em>(Do biết $\mathbf{x}_i$, đại lượng $\mathbf{b}^\top\mathbf{x}_i$ đóng vai trò hằng số dịch chuyển tâm của $\varepsilon_i$ từ $0$ sang $\mathbf{b}^\top\mathbf{x}_i$).</em>
                </li>
              </ul>
            </div>

            <div class="callout callout-intuition" style="flex:1;">
              <span class="callout-title">💡 Trực giác: Vì sao nhiễu Gaussian $\varepsilon \sim \mathcal{N}(0,\sigma^2)$ dẫn tới hàm mất mát MSE?</span>
              <p>Trong mật độ chuẩn $p(y_i\mid\mathbf{x}_i,\mathbf{b}) \propto \exp\!\big(-\frac{1}{2\sigma^2}(y_i-\mathbf{b}^\top\mathbf{x}_i)^2\big)$, phần dư $(y_i-\mathbf{b}^\top\mathbf{x}_i)$ nằm ở dạng <strong>bình phương trên số mũ</strong>.</p>
              <p style="margin-top:4px;">Khi lấy $-\log$, hàm $\log$ triệt tiêu $\exp$ và biến tích xác suất thành <strong>tổng bình phương sai số</strong> $\frac{1}{2\sigma^2}\sum (y_i-\mathbf{b}^\top\mathbf{x}_i)^2$. Hình chuông Gaussian phạt rất nặng các điểm lệch xa (đuôi giảm theo $e^{-z^2}$), nên tối đa hóa xác suất quan sát dữ liệu đồng nghĩa với kéo đường hồi quy sao cho tổng bình phương khoảng cách dọc nhỏ nhất!</p>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <figure class="slide-fig tall" style="flex:1;">
              <img src="assets/slides/s04_linreg_mle_p018.png" alt="Ví dụ dự đoán lương NBA theo kỳ vọng có điều kiện" style="max-height:490px;" />
              <figcaption>Slide 18: Dự đoán lương cầu thủ NBA bằng giá trị trung bình có điều kiện $\hat{y}_0 = \mathrm{avg}(y_i \mid \mathbf{x}_i = \mathbf{x}_0)$.</figcaption>
            </figure>

            <div class="card">
              <h3>3.2. Cầu nối từ Xác suất sang Hình học Đường hồi quy</h3>
              <p>Với mỗi $\mathbf{x}_i$, giá trị thật $y_i$ dao động theo phân phối chuẩn quanh đường trung bình $\mathbb{E}[y_i\mid \mathbf{x}_i] = \mathbf{b}^\top\mathbf{x}_i$ với độ rộng cố định $\sigma$ (giả định <em>homoscedasticity</em> — phương sai nhiễu không đổi theo $\mathbf{x}$).</p>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "4. Chứng minh MLE ≡ MSE/OLS, Đối chiếu 1-1 & Cạm bẫy Đề thi",
      slideRange: "Slide 21–22 · Câu 5, 6, 12",
      html: String.raw`
        <div class="grid-50-50">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>4.1. Chứng minh Từng bước: $\text{MLE} \equiv \text{MSE / Least Squares}$ (Slide 21–22)</h3>
              <div class="formula-box">
                $$\text{1. Likelihood: } P(\mathbf{y}\mid\mathbf{X},\mathbf{b},\sigma^2) = \prod_{i=1}^n \frac{1}{\sqrt{2\pi\sigma^2}}\exp\!\left\{-\frac{(y_i-\mathbf{b}^\top\mathbf{x}_i)^2}{2\sigma^2}\right\} = (2\pi\sigma^2)^{-\frac{n}{2}}\exp\!\left\{-\frac{1}{2\sigma^2}\sum_{i=1}^n(y_i-\mathbf{b}^\top\mathbf{x}_i)^2\right\}$$
                $$\text{2. Log-Likelihood: } \mathrm{LL}(\mathbf{b},\sigma^2) = -\frac{n}{2}\log(2\pi\sigma^2) - \frac{1}{2\sigma^2}\sum_{i=1}^n(y_i-\mathbf{b}^\top\mathbf{x}_i)^2 = c - \frac{1}{2\sigma^2}(\mathbf{y}-\mathbf{X}\mathbf{b})^\top(\mathbf{y}-\mathbf{X}\mathbf{b})$$
                $$\text{3. Khai triển \&amp; Đạo hàm: } \mathrm{LL} = c - \frac{1}{2\sigma^2}\big(\mathbf{b}^\top\mathbf{X}^\top\mathbf{X}\mathbf{b} - 2\mathbf{b}^\top\mathbf{X}^\top\mathbf{y} + \mathbf{y}^\top\mathbf{y}\big)$$
                $$\frac{\partial \mathrm{LL}}{\partial \mathbf{b}} = -\frac{1}{2\sigma^2}\big(2\mathbf{X}^\top\mathbf{X}\mathbf{b} - 2\mathbf{X}^\top\mathbf{y}\big) = \mathbf{0} \;\Longrightarrow\; \mathbf{X}^\top\mathbf{X}\mathbf{b} = \mathbf{X}^\top\mathbf{y} \;\Longrightarrow\; \hat{\mathbf{b}}_{\text{MLE}} = (\mathbf{X}^\top\mathbf{X})^{-1}\mathbf{X}^\top\mathbf{y}$$
              </div>
              <ul>
                <li><strong>Kết luận:</strong> Vì $c = -\frac{n}{2}\log(2\pi\sigma^2)$ và $\frac{1}{2\sigma^2} &gt; 0$ không đổi theo $\mathbf{b}$, cực đại hóa $\mathrm{LL}$ tương đương cực tiểu hóa $\|\mathbf{y}-\mathbf{X}\mathbf{b}\|_2^2$ (OLS/MSE). Nếu $\mathbf{X}^\top\mathbf{X}$ khả nghịch, $\hat{\mathbf{b}}_{\text{MLE}} \equiv \hat{\mathbf{b}}_{\text{OLS}}$.</li>
              </ul>
            </div>

            <div class="callout callout-exam" style="flex:1;">
              <span class="callout-title">🎯 Góc ôn thi — Liên hệ Câu 5, Câu 6 &amp; Câu 12 (Đề UIT)</span>
              <ul>
                <li><strong>Câu 5:</strong> Cực tiểu hóa $J(\boldsymbol{\theta}) = \frac{1}{2n}\|X\boldsymbol{\theta}-\mathbf{y}\|^2$ cho $\boldsymbol{\theta}^* = (X^\top X)^{-1}X^\top\mathbf{y}$ — trùng khớp tuyệt đối với $\hat{\mathbf{b}}_{\text{MLE}}$.</li>
                <li><strong>Câu 6:</strong> Ma trận Hessian $\nabla^2 J(\boldsymbol{\theta}) = \frac{1}{n}X^\top X \succeq 0$ (hàm lồi $\implies$ nghiệm phương trình chuẩn là cực tiểu toàn cục).</li>
                <li><strong>Câu 12:</strong> Với $y = f(\mathbf{x})+\varepsilon$, $\varepsilon\sim\mathcal{N}(0,\sigma^2)$, lỗi không thể giảm (irreducible error) là $\sigma^2 = \mathbb{E}_y[(y-f(\mathbf{x}))^2]$.</li>
              </ul>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>4.2. Đối chiếu 1-1: Least Squares (OLS) vs. MLE</h3>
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
            </div>

            <div class="callout callout-warn" style="flex:1;">
              <span class="callout-title">⚠ 3 Bẫy dễ mất điểm khi làm bài MLE &amp; Hồi quy</span>
              <ol>
                <li><strong>Kích thước ma trận (Câu 5):</strong> Với $\mathbf{X}\in\mathbb{R}^{n\times d}$, ta phải nghịch đảo $\mathbf{X}^\top\mathbf{X} \in \mathbb{R}^{d\times d}$, tuyệt đối <strong>không</strong> chọn $(\mathbf{X}\mathbf{X}^\top)^{-1}$ hay $\mathbf{X}^\top(\mathbf{X}\mathbf{X}^\top)^{-1}$.</li>
                <li><strong>Ước lượng phương sai:</strong> $\hat{\sigma}^2_{\text{MLE}}$ chia cho $N$ (ước lượng chệch — biased estimator), khác với phương sai mẫu hiệu chỉnh chia $N-1$.</li>
                <li><strong>Đổi phân bố nhiễu:</strong> Chỉ khi nhiễu là <em>Gaussian</em> mới ra mất mát bình phương MSE ($\ell_2$); nếu nhiễu tuân theo phân bố Laplace $\propto e^{-|\varepsilon|/\beta}$ thì MLE dẫn tới mất mát trị tuyệt đối MAE ($\ell_1$).</li>
              </ol>
            </div>
          </div>
        </div>
      `
    }
  ]
});
