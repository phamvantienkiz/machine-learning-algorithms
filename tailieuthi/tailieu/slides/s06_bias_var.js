window.ML_MODULES.push({
  id: "s06_bias_var",
  order: 6,
  code: "MOD 06 · BIAS-VARIANCE",
  title: "Bias-Variance Tradeoff (Đánh đổi Độ chệch – Phương sai)",
  sourceFile: "Bias-Variance Tradeoff.pdf",
  examRef: "Câu 10, 11, 12, 13, 14, 15",
  sheets: [
    {
      title: "1. Khung Lý thuyết Học có Giám sát, Ước lượng & Bia bắn cung (Bullseye)",
      slideRange: "Slide 1–32",
      html: String.raw`
        <div class="grid-60-40">
          <div class="card">
            <h3>1.1. Khung Lý thuyết Học có Giám sát &amp; Sai số Ngoài mẫu</h3>
            <ul>
              <li><strong>Mục tiêu tối hậu:</strong> Tồn tại một <strong>hàm đích ẩn (unknown target function)</strong> $f: \mathcal{X} \to \mathcal{Y}$. Khi có nhiễu thực tế, dữ liệu tuân theo phân phối có điều kiện $P(y \mid \mathbf{x})$ với $y = f(\mathbf{x}) + \varepsilon$ ($\varepsilon$ là nhiễu ngẫu nhiên có $\mathbb{E}[\varepsilon] = 0$, $\text{Var}(\varepsilon) = \sigma^2$).</li>
              <li><strong>Bộ học (Learning Model):</strong> Gồm <strong>tập giả thuyết</strong> $\mathcal{H} = \{h_1, \dots, h_m\}$ và <strong>thuật toán học</strong> $\mathcal{A}$. Từ tập dữ liệu huấn luyện $\mathcal{D} = \{(\mathbf{x}_i, y_i)\}_{i=1}^n$ lấy mẫu i.i.d. theo $P(\mathbf{x}, y) = P(\mathbf{x})P(y\mid\mathbf{x})$, $\mathcal{A}$ chọn ra mô hình $\hat{f}$ (ký hiệu $h^{(\mathcal{D})}$) để xấp xỉ $f$.</li>
              <li><strong>Hai loại sai số tổng quát (Cost / Risk):</strong>
                <ul>
                  <li><strong>In-sample Error ($E_{in}$):</strong> Trung bình lỗi trên các điểm đã quan sát $\mathcal{D}_{in}$ (đo khả năng <em>ghi nhớ</em>): $E_{in}(\hat{f}) = \frac{1}{n}\sum_{i=1}^n \text{err}(\hat{f}(\mathbf{x}_i), y_i)$.</li>
                  <li><strong>Out-of-sample Error ($E_{out}$):</strong> Kỳ vọng lỗi lý thuyết trên toàn không gian đầu vào $\mathcal{X}$ (đo khả năng <em>tổng quát hóa</em>): $E_{out}(\hat{f}) = \mathbb{E}_{\mathcal{X}}[\text{err}(\hat{f}(\mathbf{x}), f(\mathbf{x}))]$.</li>
                </ul>
              </li>
              <li><strong>Điều kiện để $\hat{f} \approx f$ ($E_{out} \approx 0$):</strong> Cần đồng thời (1) kết quả thực nghiệm $E_{in}(\hat{f}) \approx 0$ và (2) bảo đảm lý thuyết $E_{out}(\hat{f}) \approx E_{in}(\hat{f})$.</li>
            </ul>

            <h3 style="margin-top: 3px;">1.2. Ước lượng Thống kê &amp; Từ điển Ký hiệu (Slide UIT &harr; Đề thi)</h3>
            <ul>
              <li>Khi rút nhiều mẫu ngẫu nhiên cỡ $m$ từ tổng thể, mỗi mẫu cho một giá trị ước lượng $\hat{\theta}_1, \hat{\theta}_2, \dots, \hat{\theta}_k$. Vì vậy <strong>bộ ước lượng $\hat{\theta}$ (và mô hình $\hat{f}(\boldsymbol{x}; D)$) là một biến ngẫu nhiên</strong> có trung bình $\mu_{\hat{\theta}} = \mathbb{E}(\hat{\theta})$ và phương sai $\text{Var}(\hat{\theta})$.</li>
            </ul>
            <table class="compact-table">
              <thead>
                <tr>
                  <th style="width: 28%;">Slide UIT</th>
                  <th style="width: 30%;">Đề thi UIT (Câu 10–12)</th>
                  <th style="width: 42%;">Ý nghĩa bản chất</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>$h^{(\mathcal{D})}(\mathbf{x}_0)$ (hoặc $\hat{\theta}$)</td>
                  <td>$\hat{f}(\boldsymbol{x}; D)$</td>
                  <td>Mô hình học được từ một tập huấn luyện $D$ cụ thể, dự đoán tại $\boldsymbol{x}$.</td>
                </tr>
                <tr>
                  <td>$\bar{h}(\mathbf{x}_0) = \mathbb{E}_{\mathcal{D}}[h^{(\mathcal{D})}(\mathbf{x}_0)]$</td>
                  <td>$\mathbb{E}_D[\hat{f}(\boldsymbol{x}; D)]$</td>
                  <td><strong>Giả thuyết trung bình</strong> (hoặc $\mu_{\hat{\theta}}$) qua mọi tập $D$ có thể lấy mẫu.</td>
                </tr>
                <tr>
                  <td>$f(\mathbf{x}_0)$ (hoặc $\theta$)</td>
                  <td>$f(\boldsymbol{x})$</td>
                  <td>Giá trị đích thật không nhiễu (ẩn, không bao giờ biết trực tiếp).</td>
                </tr>
                <tr>
                  <td>$y_0 = f(\mathbf{x}_0) + \varepsilon$</td>
                  <td>$y = f(\boldsymbol{x}) + \varepsilon$</td>
                  <td>Nhãn quan sát thực tế chứa nhiễu $\varepsilon \sim \mathcal{N}(0, \sigma^2)$.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="card">
            <h3>1.3. Bia bắn cung (Bullseye): 4 Trường hợp Bias &amp; Variance</h3>
            <figure class="slide-fig compact">
              <img src="assets/slides/s06_bias_var_p031.png" alt="Bia bắn cung 4 trường hợp Bias và Variance" />
              <figcaption>Slide 31: Tâm cam là giá trị thật $\theta$ (hay $f(\boldsymbol{x})$); mỗi chấm xanh là một lần ước lượng $\hat{\theta}_k$ (hay $\hat{f}(\boldsymbol{x}; D_k)$).</figcaption>
            </figure>
            <table class="compact-table">
              <thead>
                <tr>
                  <th style="width: 28%;">Trạng thái</th>
                  <th style="width: 36%;">Low Variance (Tụ khít)</th>
                  <th style="width: 36%;">High Variance (Tản mát)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Low Bias</strong><br/>(Tâm đúng đích)</td>
                  <td><strong>Lý tưởng:</strong> Mũi tên chụm sát ngay hồng tâm $\implies$ Sai số tổng nhỏ nhất.</td>
                  <td><strong>Overfitting:</strong> Trung bình đúng tâm nhưng mỗi tập $D$ bắn lệch một hướng khác nhau.</td>
                </tr>
                <tr>
                  <td><strong>High Bias</strong><br/>(Lệch khỏi đích)</td>
                  <td><strong>Underfitting:</strong> Bắn rất ổn định nhưng lệch hẳn sang một góc do mô hình quá cứng.</td>
                  <td><strong>Tệ nhất:</strong> Vừa lệch khỏi mục tiêu hệ thống vừa dao động hỗn loạn.</td>
                </tr>
              </tbody>
            </table>

            <div class="callout callout-intuition" style="margin-top: 2px;">
              <span class="callout-title">💡 Trực giác "Dành cho người học chậm": Ẩn dụ Ôn thi &amp; Bắn cung (Slide 55)</span>
              Hãy tưởng tượng mỗi bộ dữ liệu $D$ là một buổi thi thử: <strong>Bias cao</strong> giống học sinh có năng lực hạn chế, chỉ học lướt khái niệm nên luôn hiểu lệch trọng tâm đề; <strong>Variance cao</strong> giống học sinh học tủ, học vẹt quá kỹ từng chi tiết đề mẫu nên gặp đề đổi số là điểm nhảy loạn xạ; còn <strong>Nhiễu ($\sigma^2$)</strong> là tiếng ồn phòng thi hay thông báo điện thoại — dù ôn kỹ đến đâu cũng không thể triệt tiêu hoàn toàn!
            </div>
          </div>
        </div>
      `
    },
    {
      title: "2. Chứng minh từng bước Phân rã Bias–Variance–Noise & Ý nghĩa Thành phần",
      slideRange: "Slide 27–46, 51–57",
      html: String.raw`
        <div class="grid-2">
          <div class="card">
            <h3>2.1. Chứng minh Phân rã MSE của Bộ ước lượng Tổng quát $\hat{\theta}$ (Slide 28–30)</h3>
            <p style="font-size: 8.5pt; color: var(--text-sub);">Đặt $\mu_{\hat{\theta}} = \mathbb{E}(\hat{\theta})$. Ta thêm và bớt $\mu_{\hat{\theta}}$ vào sai số bình phương $(\hat{\theta} - \theta)^2$:</p>
            <div class="formula-box">
              $$(\hat{\theta} - \theta)^2 = \big(\underbrace{\hat{\theta} - \mu_{\hat{\theta}}}_{a} + \underbrace{\mu_{\hat{\theta}} - \theta}_{b}\big)^2 = a^2 + b^2 + 2ab$$
            </div>
            <ul>
              <li>Lấy kỳ vọng hai vế: $\text{MSE}(\hat{\theta}) = \mathbb{E}[(\hat{\theta}-\theta)^2] = \mathbb{E}[a^2] + \mathbb{E}[b^2] + 2\mathbb{E}[ab]$.</li>
              <li>Vì $\mu_{\hat{\theta}}$ và $\theta$ đều là hằng số nên $(\mu_{\hat{\theta}} - \theta)$ đưa ra ngoài kỳ vọng:
                $$\mathbb{E}[ab] = (\mu_{\hat{\theta}} - \theta)\,\mathbb{E}[\hat{\theta} - \mu_{\hat{\theta}}] = (\mu_{\hat{\theta}} - \theta)\big[\mathbb{E}(\hat{\theta}) - \mu_{\hat{\theta}}\big] = 0$$
              </li>
              <li>Suy ra: $\text{MSE}(\hat{\theta}) = \mathbb{E}[(\hat{\theta} - \mu_{\hat{\theta}})^2] + (\mu_{\hat{\theta}} - \theta)^2 = \text{Var}(\hat{\theta}) + \text{Bias}^2(\hat{\theta})$.</li>
            </ul>

            <h3 style="margin-top: 3px;">2.2. Chứng minh cho Học có Giám sát (Không nhiễu &amp; Có nhiễu)</h3>
            <ul>
              <li><strong>Bước 1 — Trường hợp không nhiễu ($y_0 = f(\mathbf{x}_0)$, Slide 41–43):</strong> Tại điểm kiểm thử $\mathbf{x}_0$, đặt $\bar{h} = \bar{h}(\mathbf{x}_0) = \mathbb{E}_{\mathcal{D}}[h^{(\mathcal{D})}(\mathbf{x}_0)]$ và viết gọn $h^{(\mathcal{D})} = h^{(\mathcal{D})}(\mathbf{x}_0)$, $f = f(\mathbf{x}_0)$:
                <div class="formula-box">
                  $$\begin{aligned}
                  \mathbb{E}_{\mathcal{D}}\big[(h^{(\mathcal{D})} - f)^2\big] &= \mathbb{E}_{\mathcal{D}}\big[(h^{(\mathcal{D})} - \bar{h} + \bar{h} - f)^2\big] \\
                  &= \underbrace{\mathbb{E}_{\mathcal{D}}\big[(h^{(\mathcal{D})} - \bar{h})^2\big]}_{\text{Variance}} + \underbrace{(\bar{h} - f)^2}_{\text{Bias}^2} + \underbrace{2\mathbb{E}_{\mathcal{D}}\big[(h^{(\mathcal{D})} - \bar{h})(\bar{h} - f)\big]}_{=\,2(\bar{h}-f)(\mathbb{E}_{\mathcal{D}}[h^{(\mathcal{D})}]-\bar{h})\,=\,0}
                  \end{aligned}$$
                </div>
              </li>
              <li><strong>Bước 2 — Trường hợp có nhiễu ($y = f(\boldsymbol{x}) + \varepsilon$, Slide 44, 56):</strong> Với $\mathbb{E}[\varepsilon]=0$, $\text{Var}(\varepsilon)=\sigma^2$, và nhiễu $\varepsilon$ tại điểm kiểm thử độc lập với tập huấn luyện $D$ (tức độc lập với $\hat{f}(\boldsymbol{x}; D)$):
                <div class="formula-box">
                  $$\begin{aligned}
                  \mathbb{E}_{D,\varepsilon}\big[(y - \hat{f}(\boldsymbol{x};D))^2\big] &= \mathbb{E}_{D,\varepsilon}\big[(f(\boldsymbol{x}) - \hat{f}(\boldsymbol{x};D) + \varepsilon)^2\big] \\
                  &= \mathbb{E}_D\big[(f(\boldsymbol{x}) - \hat{f}(\boldsymbol{x};D))^2\big] + 2\,\mathbb{E}_D[f-\hat{f}]\underbrace{\mathbb{E}[\varepsilon]}_{0} + \underbrace{\mathbb{E}[\varepsilon^2]}_{\sigma^2} \\
                  &= \underbrace{\big(\mathbb{E}_D[\hat{f}(\boldsymbol{x};D)] - f(\boldsymbol{x})\big)^2}_{\text{Bias}^2} + \underbrace{\mathbb{E}_D\big[(\mathbb{E}_D[\hat{f}(\boldsymbol{x};D)] - \hat{f}(\boldsymbol{x};D))^2\big]}_{\text{Variance}} + \underbrace{\sigma^2}_{\text{Noise}}
                  \end{aligned}$$
                </div>
              </li>
            </ul>
          </div>

          <div class="card">
            <h3>2.3. Ý nghĩa 3 Thành phần &amp; 3 Loại MSE Lý thuyết (Slide 45–46, 51–57)</h3>
            <table class="compact-table">
              <thead>
                <tr>
                  <th style="width: 24%;">Thành phần</th>
                  <th style="width: 44%;">Định nghĩa chuẩn (Ký hiệu Đề thi)</th>
                  <th style="width: 32%;">Ý nghĩa &amp; Bản chất</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Bias</strong><br/>(Độ chệch)</td>
                  <td>$\text{Bias}_D[\hat{f}(\boldsymbol{x}; D)] = \mathbb{E}_D[\hat{f}(\boldsymbol{x}; D)] - f(\boldsymbol{x})$</td>
                  <td><strong>Sai số hệ thống:</strong> khoảng cách giữa mô hình trung bình và hàm thật $f$ do $\mathcal{H}$ quá đơn giản.</td>
                </tr>
                <tr>
                  <td><strong>Variance</strong><br/>(Phương sai)</td>
                  <td>$\text{Var}_D[\hat{f}(\boldsymbol{x}; D)] = \mathbb{E}_D\big[(\mathbb{E}_D[\hat{f}(\boldsymbol{x}; D)] - \hat{f}(\boldsymbol{x}; D))^2\big]$</td>
                  <td><strong>Độ nhạy dữ liệu:</strong> mức dao động của $\hat{f}$ quanh $\mathbb{E}_D[\hat{f}]$ khi thay đổi tập train $D$.</td>
                </tr>
                <tr>
                  <td><strong>Noise</strong><br/>(Nhiễu $\sigma^2$)</td>
                  <td>$\sigma^2 = \mathbb{E}_y\big[(y - f(\boldsymbol{x}))^2\big] = \mathbb{E}[\varepsilon^2]$</td>
                  <td><strong>Sai số bất khả giảm:</strong> nhiễu ngẫu nhiên vốn có của dữ liệu; mô hình giỏi nhất cũng $\ge \sigma^2$.</td>
                </tr>
              </tbody>
            </table>

            <ul>
              <li><strong>Ba cấp độ MSE lý thuyết (Slide 45–46):</strong>
                (1) Tại một điểm $\mathbf{x}_0$ qua mọi tập $\mathcal{D}$: $\mathbb{E}_{\mathcal{D}}[(h^{(\mathcal{D})}(\mathbf{x}_0) - f(\mathbf{x}_0))^2]$;
                (2) Một mô hình $h$ cố định qua mọi điểm $\mathbf{x}_0$: $\mathbb{E}_{\mathcal{X}}[(h(\mathbf{x}_0) - f(\mathbf{x}_0))^2]$;
                (3) Tổng thể trên cả $\mathcal{X}$ và $\mathcal{D}$: $\mathbb{E}_{\mathcal{X}}\big[\mathbb{E}_{\mathcal{D}}[(h^{(\mathcal{D})}(\mathbf{x}_0) - f(\mathbf{x}_0))^2]\big]$.
              </li>
              <li><strong>Vì sao chỉ là lý thuyết?</strong> Ta không biết $f(\boldsymbol{x})$, không có toàn bộ $\mathcal{X}$, và không có vô hạn tập $D$ để tính $\bar{h}$. Thực tế ta ước lượng bằng tập kiểm thử đại diện $\mathcal{D}_{test} \subset \mathcal{D}_{out}$.</li>
            </ul>

            <div class="callout callout-intuition" style="margin-top: 2px;">
              <span class="callout-title">💡 Mẹo nhớ công thức "Chống bẫy trắc nghiệm" (Câu 10 vs. 11 vs. 12)</span>
              <strong>Bias</strong> là hiệu bậc nhất (<em>không có bình phương</em>: lấy trung bình mô hình trừ hàm thật $f$); khi ghép vào tổng MSE mới bình phương thành $\text{Bias}^2$. <strong>Variance</strong> luôn có kỳ vọng của bình phương độ lệch quanh $\mathbb{E}_D[\hat{f}]$. Còn <strong>$\sigma^2$</strong> chỉ liên quan đến $y$ và $f(\boldsymbol{x})$ (không chứa $\hat{f}$ vì nhiễu có sẵn trước khi học!).
            </div>

            <div class="callout callout-exam" style="margin-top: 2px;">
              <span class="callout-title">🎯 Chốt nhanh Đề thi (Câu 10, Câu 11, Câu 12)</span>
              <ul>
                <li><strong>Câu 10 (Đáp án C):</strong> $\text{Bias}_D[\hat{f}(\boldsymbol{x}; D)] = \mathbb{E}_D[\hat{f}(\boldsymbol{x}; D)] - f(\boldsymbol{x})$.</li>
                <li><strong>Câu 11 (Đáp án A):</strong> $\text{Variance}_D[\hat{f}(\boldsymbol{x}; D)] = \mathbb{E}_D\big[(\mathbb{E}_D[\hat{f}(\boldsymbol{x}; D)] - \hat{f}(\boldsymbol{x}; D))^2\big]$.</li>
                <li><strong>Câu 12 (Đáp án D):</strong> $\sigma^2 = \mathbb{E}_y\big[(y - f(\boldsymbol{x}))^2\big]$.</li>
              </ul>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "3. Minh họa Lấy mẫu nhiều Tập D, Không gian Giả thuyết & Tác động Dữ liệu / Regularization",
      slideRange: "Slide 33–39, 47–54, 70",
      html: String.raw`
        <div class="grid-2">
          <div class="card">
            <h3>3.1. Minh họa Lấy mẫu 500 Tập $D$ ($n=2$) trên $f(x)=\sin(\pi x)$ (Slide 33–39)</h3>
            <figure class="slide-fig compact">
              <img src="assets/slides/s06_bias_var_p036.png" alt="500 tập dữ liệu lấy mẫu cho H0 và H1" />
              <figcaption>Slide 36: Lấy mẫu 500 lần 2 điểm $(x_1, y_1), (x_2, y_2)$ trên $[-1, 1]$. Các đường xám là từng $h^{(\mathcal{D})}$; đường cam là trung bình $\bar{h}_0, \bar{h}_1$; đường xanh là $f(x)=\sin(\pi x)$.</figcaption>
            </figure>
            <ul>
              <li><strong>$\mathcal{H}_0$ (hằng số $h(x) = b = \frac{y_1+y_2}{2}$):</strong> Mọi đường khớp đều nằm ngang (chỉ đổi cao độ). Giả thuyết trung bình $\bar{h}_0(x) = 0$ $\implies$ <strong>Variance thấp</strong> (ít biến động theo mẫu), nhưng <strong>Bias rất cao</strong> (khác xa hình sin).</li>
              <li><strong>$\mathcal{H}_1$ (đường thẳng $h(x) = b_0 + b_1 x$ qua 2 điểm):</strong> Đường trung bình $\bar{h}_1$ bắt được xu hướng tăng quanh $[-0.5, 0.5]$ nên <strong>Bias thấp hơn</strong>, nhưng các đường đơn lẻ xoay đủ góc âm/dương $\implies$ <strong>Variance rất cao</strong>!</li>
            </ul>

            <h3 style="margin-top: 2px;">3.2. Không gian Giả thuyết $\mathcal{H}_1, \mathcal{H}_2, \mathcal{H}_3$ (Slide 47–50)</h3>
            <div class="grid-40-60" style="align-items: center;">
              <figure class="slide-fig compact">
                <img src="assets/slides/s06_bias_var_p050.png" alt="Không gian giả thuyết H1 H2 H3 với nét đứt Variance và nét liền Bias" />
                <figcaption>Slide 50: Nét đứt = Variance; nét liền tới <em>true model</em> = Bias.</figcaption>
              </figure>
              <ul>
                <li>Xét 3 lớp: $\mathcal{H}_1$ (bậc 3, chứa $f$), $\mathcal{H}_2$ (bậc 2), $\mathcal{H}_3$ (bậc 1).</li>
                <li>Chấm rỗng là từng $h^{(\mathcal{D})}$; chấm đặc là tâm trung bình $\bar{h}$.</li>
                <li><strong>Nét đứt</strong> (từ chấm đặc ra chấm rỗng) đo <strong>Variance</strong>; <strong>nét liền</strong> (từ chấm đặc tới $f$) đo <strong>Bias</strong>. $\mathcal{H}_1$ bao phủ $f$ (Bias nhỏ) nhưng quá rộng (Variance lớn).</li>
              </ul>
            </div>
          </div>

          <div class="card">
            <h3>3.3. Tác động của Độ phức tạp, Regularization &amp; Kích thước Dữ liệu</h3>
            <table class="compact-table">
              <thead>
                <tr>
                  <th style="width: 30%;">Tác nhân thay đổi</th>
                  <th style="width: 20%;">Tác động Bias</th>
                  <th style="width: 22%;">Tác động Variance</th>
                  <th style="width: 28%;">Hệ quả &amp; Ghi chú</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Tăng độ phức tạp / Thêm đặc trưng</strong> (Câu 15)</td>
                  <td><strong style="color:#0f766e;">Giảm</strong></td>
                  <td><strong style="color:#b91c1c;">Có thể tăng</strong></td>
                  <td>$E_{in} \to 0$, mô hình linh hoạt hơn nhưng dễ bám nhiễu.</td>
                </tr>
                <tr>
                  <td><strong>L2 Regularization (Ridge)</strong> (Câu 13)</td>
                  <td><strong style="color:#b91c1c;">Tăng</strong></td>
                  <td><strong style="color:#0f766e;">Giảm</strong></td>
                  <td>Phạt $\lambda \|\boldsymbol{w}\|_2^2$ bó chặt trọng số, chống dao động theo mẫu.</td>
                </tr>
                <tr>
                  <td><strong>Tăng kích thước tập train $n$</strong> (Slide 70)</td>
                  <td><strong>Gần như không đổi</strong></td>
                  <td><strong style="color:#0f766e;">Giảm mạnh</strong></td>
                  <td>Giúp mô hình phức tạp ổn định hơn; <em>không cứu được</em> lớp $\mathcal{H}$ quá đơn giản!</td>
                </tr>
                <tr>
                  <td><strong>Giảm chiều (PCA)</strong> (Slide 54)</td>
                  <td><strong>Có thể tăng nhẹ</strong></td>
                  <td><strong style="color:#0f766e;">Giảm</strong></td>
                  <td>Loại bỏ nhiễu chiều dư, giảm tự do của bộ ước lượng.</td>
                </tr>
              </tbody>
            </table>

            <div class="callout callout-intuition" style="margin-top: 3px;">
              <span class="callout-title">💡 Trực giác "Dành cho người học chậm": Tại sao thêm dữ liệu KHÔNG sửa được High Bias?</span>
              Hãy tưởng tượng bạn chỉ có một <strong>cây thước thẳng</strong> ($\mathcal{H}_3$: hồi quy tuyến tính) để đồ lại đường cong $f(x)=\sin(\pi x)$. Dù bạn thu thập $n = 10$ điểm hay $n = 10$ triệu điểm, cây thước thẳng vẫn mãi chỉ vẽ ra một đường thẳng — độ lệch hệ thống (<strong>Bias</strong>) không hề biến mất! Tăng $n$ chỉ giúp bạn đặt cây thước thẳng vững vàng hơn (<strong>giảm Variance</strong>). Muốn giảm Bias, bắt buộc phải đổi sang thước cong linh hoạt hơn (thêm đặc trưng/bậc đa thức), rồi mới dùng thêm dữ liệu hoặc Regularization để kiềm chế Variance.
            </div>

            <div class="callout callout-exam" style="margin-top: 3px;">
              <span class="callout-title">🎯 Chốt nhanh Đề thi (Câu 13, Câu 15)</span>
              <ul>
                <li><strong>Câu 13 (Đáp án C):</strong> Tác động chính của <strong>L2 regularization</strong> đối với sự đánh đổi Bias–Variance là <strong>Tăng bias, giảm variance</strong>.</li>
                <li><strong>Câu 15 (Đáp án C):</strong> Khi <strong>bổ sung thêm nhiều đặc trưng</strong> vào hồi quy tuyến tính: <strong>Độ chệch (bias) giảm, nhưng phương sai (variance) có thể tăng</strong> (do đó test MSE không phải lúc nào cũng giảm!).</li>
              </ul>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "4. Đường cong Bias²–Variance–Error, Thí nghiệm Đa thức & Chiến lược Chọn Mô hình",
      slideRange: "Slide 58–71",
      html: String.raw`
        <div class="grid-60-40">
          <div class="card">
            <h3>4.1. Đường cong Bias² – Variance – Total Error &amp; $E_{in}$ vs. $E_{out}$</h3>
            <div class="grid-2" style="align-items: center;">
              <figure class="slide-fig compact">
                <img src="assets/slides/s06_bias_var_p071.png" alt="Đường cong In-sample vs Out-of-sample và Underfit Okayfit Overfit" />
                <figcaption>Slide 71: $E_{in}$ giảm liên tục, còn $E_{out}$ tạo hình chữ U (Underfit $\to$ Okayfit $\to$ Overfit).</figcaption>
              </figure>
              <figure class="slide-fig compact">
                <svg viewBox="0 0 320 175" width="100%" style="max-height: 55mm; background:#fff; border-radius:4px;" aria-label="Đồ thị phân rã Bias bình phương, Variance và Total Error">
                  <line x1="36" y1="145" x2="305" y2="145" stroke="#334155" stroke-width="1.5" />
                  <line x1="36" y1="145" x2="36" y2="12" stroke="#334155" stroke-width="1.5" />
                  <text x="170" y="166" font-size="10.5" font-weight="700" text-anchor="middle" fill="#0f172a">Độ phức tạp mô hình (Complexity)</text>
                  <text x="14" y="80" font-size="10.5" font-weight="700" text-anchor="middle" fill="#0f172a" transform="rotate(-90 14 80)">Error</text>
                  <line x1="36" y1="128" x2="300" y2="128" stroke="#64748b" stroke-width="1.3" stroke-dasharray="4 3" />
                  <text x="297" y="123" font-size="9" text-anchor="end" fill="#475569">Noise (σ²)</text>
                  <path d="M 44 26 Q 90 112 295 123" fill="none" stroke="#2563eb" stroke-width="2.2" />
                  <text x="72" y="42" font-size="9.5" font-weight="700" fill="#2563eb">Bias²</text>
                  <path d="M 44 126 Q 210 120 292 32" fill="none" stroke="#059669" stroke-width="2.2" />
                  <text x="276" y="48" font-size="9.5" font-weight="700" fill="#059669">Variance</text>
                  <path d="M 44 18 Q 145 138 292 22" fill="none" stroke="#dc2626" stroke-width="2.5" />
                  <text x="166" y="64" font-size="9.5" font-weight="700" fill="#dc2626">Total Error (E_out)</text>
                  <line x1="166" y1="77" x2="166" y2="145" stroke="#d97706" stroke-width="1.4" stroke-dasharray="3 3" />
                  <circle cx="166" cy="77" r="3.5" fill="#d97706" />
                  <text x="166" y="156" font-size="8.5" font-weight="700" text-anchor="middle" fill="#b45309">Điểm tối ưu (Okayfit)</text>
                </svg>
                <figcaption>Tổng hợp phân rã: $\text{Total Error} = \text{Bias}^2 + \text{Variance} + \sigma^2$ đạt cực tiểu tại vùng cân bằng.</figcaption>
              </figure>
            </div>

            <h3 style="margin-top: 3px;">4.2. Thực nghiệm Đa thức Bậc 1–9: $f(x)=\sin(1+x^2)+\varepsilon$, $n=10$ (Slide 58–68)</h3>
            <p style="font-size: 8.4pt; color: var(--text-sub);">Lấy mẫu $n=10$ điểm train và $10$ điểm test với nhiễu $\varepsilon \sim \mathcal{N}(0, 0.03^2)$, khớp đa thức bậc $m = 1 \dots 9$:</p>
            <table class="compact-table">
              <thead>
                <tr>
                  <th>Bậc đa thức</th>
                  <th>$E_{in}$ (Train MSE)</th>
                  <th>$\hat{E}_{out}$ (Test MSE)</th>
                  <th>Chẩn đoán &amp; Hiện tượng (Slide 66–68)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Bậc 1 (Linear)</strong></td>
                  <td><code>0.00147</code></td>
                  <td><code>0.00215</code></td>
                  <td><strong>Underfit:</strong> $E_{in}$ lớn nhất, bỏ lỡ độ cong hình sin (High Bias).</td>
                </tr>
                <tr>
                  <td><strong>Bậc 2 (Quadratic)</strong></td>
                  <td><code>0.00093</code></td>
                  <td><code>0.00137</code></td>
                  <td>Đỡ hơn bậc 1 nhưng vẫn chưa bắt hết hình dạng tín hiệu (vẫn hơi underfit).</td>
                </tr>
                <tr>
                  <td><strong>Bậc 3 (Tối ưu)</strong></td>
                  <td><code>0.00029</code></td>
                  <td><strong style="color:#0f766e;">0.00081</strong></td>
                  <td><strong>Okayfit (Tốt nhất):</strong> $\hat{E}_{out}$ nhỏ nhất, ổn định khi đổi tập $D$ khác nhau.</td>
                </tr>
                <tr>
                  <td><strong>Bậc 4 – 6</strong></td>
                  <td><code>0.00012 → 0.00007</code></td>
                  <td><code>0.00116 → 0.00108</code></td>
                  <td>Okayfit gần vùng đáy, bắt đầu hơi nhạy với nhiễu biên.</td>
                </tr>
                <tr>
                  <td><strong>Bậc 9 (Nonic)</strong></td>
                  <td><strong style="color:#1d4ed8;">0.00000</strong></td>
                  <td><strong style="color:#b91c1c;">0.00231</strong></td>
                  <td><strong>Overfit nặng:</strong> $E_{in}=0$ hoàn hảo nhưng biến động cực mạnh giữa các tập $D$ (High Variance).</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="card">
            <h3>4.3. Nhận diện Nhanh Underfitting vs. Overfitting &amp; Cách Chữa</h3>
            <table class="compact-table">
              <thead>
                <tr>
                  <th style="width: 24%;">Hiện tượng</th>
                  <th style="width: 36%;">Dấu hiệu nhận biết</th>
                  <th style="width: 40%;">Cách khắc phục chuẩn</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Underfitting</strong><br/>(Chưa khớp)</td>
                  <td>$E_{in}$ cao &amp; $E_{out}$ cao ($E_{in} \approx E_{out} \gg 0$); High Bias, Low Variance.</td>
                  <td>Tăng độ phức tạp (thêm đặc trưng, bậc đa thức), giảm $\lambda$, chọn lớp $\mathcal{H}$ mạnh hơn.</td>
                </tr>
                <tr>
                  <td><strong>Overfitting</strong><br/>(Quá khớp)</td>
                  <td>$E_{in}$ rất nhỏ ($\approx 0$) nhưng $E_{out} \gg E_{in}$; Low Bias, High Variance.</td>
                  <td>Tăng kích thước dữ liệu $n$, dùng <strong>Regularization</strong> ($L_2/L_1$), giảm chiều (PCA), giảm bậc.</td>
                </tr>
              </tbody>
            </table>

            <h3 style="margin-top: 3px;">4.4. Quy tắc Chọn Độ phức tạp Khi Không Biết $f(\boldsymbol{x})$</h3>
            <ul>
              <li><strong>Không chọn bừa mô hình đơn giản:</strong> Tránh được overfit nhưng dễ rơi vào High Bias (underfit).</li>
              <li><strong>Tuyệt đối KHÔNG dùng Test set để chọn mô hình:</strong> Test set chỉ dùng để đánh giá cuối cùng; dùng Test set để chọn độ phức tạp sẽ làm rò rỉ dữ liệu và đánh giá sai khả năng tổng quát hóa.</li>
              <li><strong>Quy trình chuẩn:</strong> Dùng mô hình đủ phức tạp kết hợp <strong>Regularization</strong>, đồng thời huấn luyện nhiều mức độ phức tạp khác nhau và chọn mô hình tốt nhất trên <strong>Validation dataset</strong>.</li>
            </ul>

            <div class="callout callout-intuition" style="margin-top: 2px;">
              <span class="callout-title">💡 Trực giác "Dành cho người học chậm": Tại sao không dùng Test set để chọn mô hình?</span>
              <strong>Training set</strong> là sách bài tập; <strong>Validation set</strong> là đề thi thử để bạn chọn cách học và điều chỉnh độ phức tạp; còn <strong>Test set</strong> là đề thi thật cuối kỳ. Nếu bạn xem trước đề thi thật để chọn mô hình, điểm thi thử nghiệm đó chỉ là điểm "lộ đề", không chứng minh bạn làm tốt ngoài thực tế!
            </div>

            <div class="callout callout-exam" style="margin-top: 2px;">
              <span class="callout-title">🎯 Chốt nhanh Đề thi (Câu 14 — Chiến lược chọn độ phức tạp)</span>
              <ul>
                <li><strong>Câu 14 (Đáp án E — B và C đúng):</strong> Khi không biết true model $f(\boldsymbol{x})$:
                  <br/>• <strong>(B)</strong> Có thể dùng mô hình phức tạp nhưng cần áp dụng <strong>Regularization</strong>.
                  <br/>• <strong>(C)</strong> Huấn luyện nhiều mô hình với độ phức tạp khác nhau và đánh giá trên <strong>Validation dataset</strong> để chọn mô hình tốt nhất.
                  <br/><em>(Loại A vì dễ underfit; loại D vì không được dùng Test dataset để chọn mô hình).</em>
                </li>
              </ul>
            </div>
          </div>
        </div>
      `
    }
  ]
});
