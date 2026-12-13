window.ML_MODULES.push({
  id: "s06_bias_var",
  order: 6,
  code: "MOD 06 · BIAS-VARIANCE",
  title: "Bias-Variance Tradeoff (Đánh đổi Độ chệch – Phương sai)",
  sourceFile: "Bias-Variance Tradeoff.pdf",
  examRef: "Câu 10, 11, 12, 13, 14, 15",
  sheets: [
    {
      title: "1. Khung Lý thuyết Học có Giám sát, Sai số E_in / E_out & Từ điển Ký hiệu",
      slideRange: "Slide 1–26",
      html: String.raw`
        <div class="grid-2">
          <div style="display:flex; flex-direction:column; gap:6px;">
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
            </div>

            <div class="card" style="flex:1;">
              <h3>1.2. Ước lượng Thống kê &amp; Bản chất Biến Ngẫu nhiên của Mô hình</h3>
              <ul>
                <li>Khi rút nhiều mẫu ngẫu nhiên cỡ $m$ từ tổng thể, mỗi mẫu cho một giá trị ước lượng $\hat{\theta}_1, \hat{\theta}_2, \dots, \hat{\theta}_k$.</li>
                <li>Vì tập huấn luyện $D$ được lấy mẫu ngẫu nhiên nên <strong>bộ ước lượng $\hat{\theta}$ (và hàm học được $\hat{f}(\boldsymbol{x}; D)$) bản chất là một biến ngẫu nhiên</strong> có trung bình $\mu_{\hat{\theta}} = \mathbb{E}(\hat{\theta})$ và phương sai $\text{Var}(\hat{\theta})$.</li>
                <li>Do đó, độ lỗi bình phương kỳ vọng tại một điểm $\boldsymbol{x}$ phải lấy kỳ vọng trên <em>cả phân phối tập dữ liệu $D$ lẫn nhiễu $\varepsilon$</em>.</li>
              </ul>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>1.3. Từ điển Ký hiệu Chuẩn (Slide UIT &harr; Đề thi Câu 10–12)</h3>
              <table class="compact-table">
                <thead>
                  <tr>
                    <th style="width: 28%;">Slide UIT</th>
                    <th style="width: 28%;">Đề thi UIT (Câu 10–12)</th>
                    <th style="width: 44%;">Ý nghĩa bản chất</th>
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

            <figure class="slide-fig" style="flex:1;">
              <svg viewBox="0 0 540 245" width="100%" style="max-height: 70mm; background:#f8fafc; border-radius:4px;" aria-label="Sơ đồ khung học có giám sát và biến ngẫu nhiên mô hình">
                <defs>
                  <marker id="s06-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
                  </marker>
                </defs>
                <rect x="14" y="20" width="140" height="58" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>
                <text x="84" y="42" font-size="11" font-weight="700" text-anchor="middle" fill="#1e3a8a">Hàm đích ẩn f(x)</text>
                <text x="84" y="60" font-size="10" text-anchor="middle" fill="#1e40af">+ Nhiễu ε ~ N(0, σ²)</text>

                <line x1="154" y1="49" x2="196" y2="49" stroke="#334155" stroke-width="1.5" marker-end="url(#s06-arr)"/>

                <rect x="200" y="14" width="150" height="72" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="1.5"/>
                <text x="275" y="34" font-size="10.5" font-weight="700" text-anchor="middle" fill="#854d0e">Nhiều tập mẫu i.i.d.</text>
                <text x="275" y="51" font-size="10" text-anchor="middle" fill="#713f12">D₁, D₂, ..., D_K</text>
                <text x="275" y="69" font-size="9.5" text-anchor="middle" fill="#92400e">P(x,y) = P(x)P(y|x)</text>

                <line x1="350" y1="49" x2="388" y2="49" stroke="#334155" stroke-width="1.5" marker-end="url(#s06-arr)"/>

                <rect x="392" y="14" width="134" height="72" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.6"/>
                <text x="459" y="34" font-size="10.5" font-weight="700" text-anchor="middle" fill="#065f46">Thuật toán A + lớp H</text>
                <text x="459" y="52" font-size="10" text-anchor="middle" fill="#047857">→ h^(D₁), h^(D₂), ...</text>
                <text x="459" y="70" font-size="10" font-weight="700" text-anchor="middle" fill="#064e3b">Trung bình: h̄ = E_D[f̂]</text>

                <rect x="30" y="122" width="225" height="96" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.4"/>
                <text x="142" y="142" font-size="10.5" font-weight="700" text-anchor="middle" fill="#0f172a">In-sample Error (E_in)</text>
                <text x="142" y="162" font-size="10" text-anchor="middle" fill="#334155">Đo trên n điểm đã học D_in</text>
                <text x="142" y="182" font-size="10" text-anchor="middle" fill="#1d4ed8">E_in nhỏ ⇒ Khớp tốt tập train</text>
                <text x="142" y="202" font-size="9.5" text-anchor="middle" fill="#b91c1c">Cẩn thận: E_in ≈ 0 có thể là Overfit!</text>

                <rect x="285" y="122" width="225" height="96" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.4"/>
                <text x="397" y="142" font-size="10.5" font-weight="700" text-anchor="middle" fill="#0f172a">Out-of-sample Error (E_out)</text>
                <text x="397" y="162" font-size="10" text-anchor="middle" fill="#334155">Kỳ vọng lỗi trên toàn không gian X</text>
                <text x="397" y="182" font-size="10" text-anchor="middle" fill="#0f766e">E[E_out] = Bias² + Variance + σ²</text>
                <text x="397" y="202" font-size="9.5" text-anchor="middle" fill="#475569">Mục tiêu tối hậu của Tổng quát hóa</text>

                <line x1="275" y1="86" x2="142" y2="120" stroke="#64748b" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#s06-arr)"/>
                <line x1="459" y1="86" x2="397" y2="120" stroke="#64748b" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#s06-arr)"/>
              </svg>
              <figcaption>Mỗi tập huấn luyện $D_k$ sinh ra một mô hình $\hat{f}(\boldsymbol{x}; D_k)$ khác nhau; kỳ vọng sai số ngoài mẫu phân rã thành Bias², Variance và Noise $\sigma^2$.</figcaption>
            </figure>

            <div class="callout callout-intuition">
              <span class="callout-title">💡 Trực giác "Dành cho người học chậm": Tại sao đánh giá qua nhiều tập D?</span>
              <p>Một mô hình cụ thể có thể ăn may hoặc xui trên một tập dữ liệu $D$ duy nhất. Để đánh giá bản chất của <strong>thuật toán + lớp giả thuyết $\mathcal{H}$</strong>, lý thuyết thống kê xét xem nếu lặp lại việc lấy mẫu tập train $D$ vô số lần thì kết quả trung bình có lệch khỏi sự thật không (<strong>Bias</strong>) và các lần đoán có nhảy loạn xạ theo mẫu không (<strong>Variance</strong>).</p>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "2. Biểu đồ Bia bắn cung (Bullseye): 4 Trường hợp Bias & Variance",
      slideRange: "Slide 31, 55",
      html: String.raw`
        <div class="grid-55-45">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <figure class="slide-fig tall" style="flex:1;">
              <img src="assets/slides/s06_bias_var_p031.png" alt="Bia bắn cung 4 trường hợp Bias và Variance" />
              <figcaption>Slide 31: Tâm cam là giá trị thật $\theta$ (hay $f(\boldsymbol{x})$); mỗi chấm xanh là một lần ước lượng $\hat{\theta}_k$ (hay $\hat{f}(\boldsymbol{x}; D_k)$) trên một tập dữ liệu lấy mẫu khác nhau.</figcaption>
            </figure>

            <div class="callout callout-intuition">
              <span class="callout-title">💡 Trực giác "Dành cho người học chậm": Ẩn dụ Ôn thi &amp; Bắn cung (Slide 55)</span>
              <p>Hãy tưởng tượng mỗi bộ dữ liệu $D$ là một buổi thi thử: <strong>Bias cao</strong> giống học sinh có năng lực hạn chế, chỉ học lướt khái niệm nên luôn hiểu lệch trọng tâm đề; <strong>Variance cao</strong> giống học sinh học tủ, học vẹt quá kỹ từng chi tiết đề mẫu nên gặp đề đổi số là điểm nhảy loạn xạ; còn <strong>Nhiễu ($\sigma^2$)</strong> là tiếng ồn phòng thi hay thông báo điện thoại — dù ôn kỹ đến đâu cũng không thể triệt tiêu hoàn toàn!</p>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>2.1. Phân tích 4 Trạng thái trên Bia bắn cung (Bullseye)</h3>
              <table class="compact-table">
                <thead>
                  <tr>
                    <th style="width: 24%;">Trạng thái</th>
                    <th style="width: 38%;">Low Variance (Mũi tên tụ khít)</th>
                    <th style="width: 38%;">High Variance (Mũi tên tản mát)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Low Bias</strong><br/>(Tâm chụm đúng hồng tâm)</td>
                    <td><strong>Lý tưởng (Okayfit):</strong> Các phát bắn vừa đúng tâm vừa chụm sát nhau $\implies$ Sai số tổng $\text{MSE}$ nhỏ nhất.</td>
                    <td><strong>Overfitting:</strong> Trung bình nhiều lần bắn vẫn ở tâm $\theta$, nhưng mỗi tập $D$ riêng lẻ lại bắn lệch một hướng khác nhau.</td>
                  </tr>
                  <tr>
                    <td><strong>High Bias</strong><br/>(Tâm lệch khỏi hồng tâm)</td>
                    <td><strong>Underfitting:</strong> Bắn rất ổn định qua các tập $D$, nhưng tất cả đều lệch hẳn sang một góc do mô hình quá cứng.</td>
                    <td><strong>Tệ nhất:</strong> Vừa lệch hệ thống khỏi mục tiêu thật vừa dao động hỗn loạn — sai số tổng cực lớn.</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div class="card" style="flex:1;">
              <h3>2.2. Liên hệ Hình học Bia bắn cung với Sai số Học máy</h3>
              <ul>
                <li><strong>Hồng tâm màu cam:</strong> Giá trị đích thật $f(\boldsymbol{x})$ (hoặc tham số tổng thể $\theta$).</li>
                <li><strong>Mỗi chấm xanh:</strong> Một dự đoán $\hat{f}(\boldsymbol{x}; D_k)$ sinh ra khi huấn luyện cùng thuật toán trên tập dữ liệu $D_k$ thứ $k$.</li>
                <li><strong>Tâm đám mây chấm xanh:</strong> Giá trị kỳ vọng $\bar{h}(\boldsymbol{x}) = \mathbb{E}_D[\hat{f}(\boldsymbol{x}; D)]$. Khoảng cách từ tâm đám mây chấm xanh về hồng tâm cam chính là $|\text{Bias}|$.</li>
                <li><strong>Độ rộng / bán kính phân tán của đám mây chấm xanh:</strong> Chính là <strong>Variance</strong> — mức độ nhạy cảm của mô hình trước biến động ngẫu nhiên của tập dữ liệu huấn luyện $D$.</li>
                <li><strong>Hạn chế thực tế:</strong> Ta chỉ có <em>một</em> tập dữ liệu $D$ nên chỉ thấy đúng <em>một</em> chấm xanh, không thể tự biết chấm đó lệch do Bias hay do Variance nếu không đánh giá trên tập Validation hoặc Resampling!</li>
              </ul>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "3. Chứng minh Từng bước Phân rã Bias–Variance–Noise",
      slideRange: "Slide 27–30, 41–44, 56",
      html: String.raw`
        <div class="grid-2">
          <div class="card">
            <h3>3.1. Chứng minh Phân rã MSE của Bộ ước lượng Tổng quát $\hat{\theta}$ (Slide 28–30)</h3>
            <p>Đặt $\mu_{\hat{\theta}} = \mathbb{E}(\hat{\theta})$ là kỳ vọng của bộ ước lượng $\hat{\theta}$ qua mọi mẫu ngẫu nhiên có thể rút từ tổng thể. Để tách sai số thành hai phần, ta thêm và bớt $\mu_{\hat{\theta}}$ vào hiệu $(\hat{\theta} - \theta)^2$:</p>
            <div class="formula-box">
              $$(\hat{\theta} - \theta)^2 = \big(\underbrace{\hat{\theta} - \mu_{\hat{\theta}}}_{a} + \underbrace{\mu_{\hat{\theta}} - \theta}_{b}\big)^2 = a^2 + b^2 + 2ab$$
            </div>
            <ul>
              <li>Lấy kỳ vọng hai vế:
                $$\text{MSE}(\hat{\theta}) = \mathbb{E}\big[(\hat{\theta}-\theta)^2\big] = \mathbb{E}[a^2] + \mathbb{E}[b^2] + 2\mathbb{E}[ab]$$
              </li>
              <li><strong>Xử lý số hạng giao $2\mathbb{E}[ab]$:</strong> Vì $\mu_{\hat{\theta}}$ và tham số thật $\theta$ đều là hằng số (không phụ thuộc mẫu cụ thể), ta đưa $(\mu_{\hat{\theta}} - \theta)$ ra ngoài dấu kỳ vọng:
                $$\mathbb{E}[ab] = (\mu_{\hat{\theta}} - \theta)\,\mathbb{E}[\hat{\theta} - \mu_{\hat{\theta}}] = (\mu_{\hat{\theta}} - \theta)\big[\mathbb{E}(\hat{\theta}) - \mu_{\hat{\theta}}\big] = 0$$
              </li>
              <li><strong>Kết luận cho bộ ước lượng $\hat{\theta}$:</strong>
                <div class="formula-box">
                  $$\text{MSE}(\hat{\theta}) = \underbrace{\mathbb{E}\big[(\hat{\theta} - \mu_{\hat{\theta}})^2\big]}_{\text{Var}(\hat{\theta})} + \underbrace{(\mu_{\hat{\theta}} - \theta)^2}_{\text{Bias}^2(\hat{\theta})}$$
                </div>
              </li>
            </ul>
            <div class="callout callout-intuition" style="margin-top:auto;">
              <span class="callout-title">💡 Điểm mấu chốt của phép thêm-bớt $\mu_{\hat{\theta}}$</span>
              <p>Hạng tử chéo luôn triệt tiêu bằng $0$ vì độ lệch trung bình quanh kỳ vọng $\mathbb{E}[\hat{\theta} - \mathbb{E}(\hat{\theta})] = 0$. Nhờ đó sai số bình phương tách trực giao thành tổng của phương sai và bình phương độ chệch!</p>
            </div>
          </div>

          <div class="card">
            <h3>3.2. Chứng minh cho Học có Giám sát (Không nhiễu &amp; Có nhiễu $\sigma^2$)</h3>
            <ul>
              <li><strong>Bước 1 — Trường hợp không nhiễu ($y_0 = f(\mathbf{x}_0)$, Slide 41–43):</strong> Tại điểm kiểm thử $\mathbf{x}_0$, đặt $\bar{h} = \bar{h}(\mathbf{x}_0) = \mathbb{E}_{\mathcal{D}}[h^{(\mathcal{D})}(\mathbf{x}_0)]$ và viết gọn $h^{(\mathcal{D})} = h^{(\mathcal{D})}(\mathbf{x}_0)$, $f = f(\mathbf{x}_0)$:
                <div class="formula-box">
                  $$\begin{aligned}
                  \mathbb{E}_{\mathcal{D}}\big[(h^{(\mathcal{D})} - f)^2\big] &= \mathbb{E}_{\mathcal{D}}\big[(h^{(\mathcal{D})} - \bar{h} + \bar{h} - f)^2\big] \\
                  &= \underbrace{\mathbb{E}_{\mathcal{D}}\big[(h^{(\mathcal{D})} - \bar{h})^2\big]}_{\text{Variance}} + \underbrace{(\bar{h} - f)^2}_{\text{Bias}^2} + \underbrace{2\mathbb{E}_{\mathcal{D}}\big[(h^{(\mathcal{D})} - \bar{h})(\bar{h} - f)\big]}_{=\,2(\bar{h}-f)(\mathbb{E}_{\mathcal{D}}[h^{(\mathcal{D})}]-\bar{h})\,=\,0}
                  \end{aligned}$$
                </div>
              </li>
              <li><strong>Bước 2 — Trường hợp có nhiễu ($y = f(\boldsymbol{x}) + \varepsilon$, Slide 44, 56):</strong> Với $\mathbb{E}[\varepsilon]=0$, $\text{Var}(\varepsilon)=\sigma^2$, và nhiễu $\varepsilon$ tại điểm kiểm thử <em>độc lập</em> với tập huấn luyện $D$ (tức độc lập với $\hat{f}(\boldsymbol{x}; D)$):
                <div class="formula-box">
                  $$\begin{aligned}
                  \mathbb{E}_{D,\varepsilon}\big[(y - \hat{f}(\boldsymbol{x};D))^2\big] &= \mathbb{E}_{D,\varepsilon}\big[(f(\boldsymbol{x}) - \hat{f}(\boldsymbol{x};D) + \varepsilon)^2\big] \\
                  &= \mathbb{E}_D\big[(f(\boldsymbol{x}) - \hat{f}(\boldsymbol{x};D))^2\big] + 2\,\mathbb{E}_D[f-\hat{f}]\underbrace{\mathbb{E}[\varepsilon]}_{0} + \underbrace{\mathbb{E}[\varepsilon^2]}_{\sigma^2} \\
                  &= \underbrace{\big(\mathbb{E}_D[\hat{f}(\boldsymbol{x};D)] - f(\boldsymbol{x})\big)^2}_{\text{Bias}^2} + \underbrace{\mathbb{E}_D\big[(\mathbb{E}_D[\hat{f}(\boldsymbol{x};D)] - \hat{f}(\boldsymbol{x};D))^2\big]}_{\text{Variance}} + \underbrace{\sigma^2}_{\text{Noise}}
                  \end{aligned}$$
                </div>
              </li>
            </ul>
            <div class="callout callout-warn" style="margin-top:auto;">
              <span class="callout-title">⚠️ Vì sao $\mathbb{E}[(f-\hat{f})\varepsilon] = \mathbb{E}[f-\hat{f}]\mathbb{E}[\varepsilon] = 0$?</span>
              <p>Nhiễu $\varepsilon$ sinh ra trên <em>điểm kiểm thử mới</em> hoàn toàn độc lập thống kê với dữ liệu huấn luyện $D$ đã dùng để tạo ra $\hat{f}(\boldsymbol{x}; D)$, nên kỳ vọng của tích tách thành tích hai kỳ vọng và triệt tiêu vì $\mathbb{E}[\varepsilon] = 0$.</p>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "4. Ý nghĩa 3 Thành phần, 3 Cấp độ MSE & Chốt nhanh Đề thi (Câu 10, 11, 12)",
      slideRange: "Slide 45–46, 51–57",
      html: String.raw`
        <div class="grid-55-45">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>4.1. Định nghĩa Chuẩn &amp; Ý nghĩa 3 Thành phần (Slide 51–57)</h3>
              <table class="compact-table">
                <thead>
                  <tr>
                    <th style="width: 22%;">Thành phần</th>
                    <th style="width: 45%;">Định nghĩa chuẩn (Ký hiệu Đề thi)</th>
                    <th style="width: 33%;">Ý nghĩa &amp; Bản chất</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Bias</strong><br/>(Độ chệch)</td>
                    <td>$\text{Bias}_D[\hat{f}(\boldsymbol{x}; D)] = \mathbb{E}_D[\hat{f}(\boldsymbol{x}; D)] - f(\boldsymbol{x})$</td>
                    <td><strong>Sai số hệ thống:</strong> khoảng cách giữa mô hình trung bình và hàm thật $f$ do lớp $\mathcal{H}$ quá đơn giản.</td>
                  </tr>
                  <tr>
                    <td><strong>Variance</strong><br/>(Phương sai)</td>
                    <td>$\text{Var}_D[\hat{f}(\boldsymbol{x}; D)] = \mathbb{E}_D\big[(\mathbb{E}_D[\hat{f}(\boldsymbol{x}; D)] - \hat{f}(\boldsymbol{x}; D))^2\big]$</td>
                    <td><strong>Độ nhạy dữ liệu:</strong> mức dao động của $\hat{f}$ quanh $\mathbb{E}_D[\hat{f}]$ khi thay đổi tập train $D$.</td>
                  </tr>
                  <tr>
                    <td><strong>Noise</strong><br/>(Nhiễu $\sigma^2$)</td>
                    <td>$\sigma^2 = \mathbb{E}_y\big[(y - f(\boldsymbol{x}))^2\big] = \mathbb{E}[\varepsilon^2]$</td>
                    <td><strong>Sai số bất khả giảm:</strong> nhiễu ngẫu nhiên vốn có của dữ liệu; mô hình giỏi nhất cũng có lỗi $\ge \sigma^2$.</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div class="card" style="flex:1;">
              <h3>4.2. Ba Cấp độ MSE Lý thuyết &amp; Khoảng cách với Thực tế (Slide 45–46)</h3>
              <ul>
                <li><strong>Cấp độ 1 — Tại một điểm $\mathbf{x}_0$ qua mọi tập $\mathcal{D}$:</strong>
                  $\mathbb{E}_{\mathcal{D}}\big[(h^{(\mathcal{D})}(\mathbf{x}_0) - f(\mathbf{x}_0))^2\big] = \text{Bias}^2(\mathbf{x}_0) + \text{Var}(\mathbf{x}_0)$.
                </li>
                <li><strong>Cấp độ 2 — Một mô hình $h$ cố định qua mọi điểm $\mathbf{x}_0 \in \mathcal{X}$:</strong>
                  $E_{out}(h) = \mathbb{E}_{\mathcal{X}}\big[(h(\mathbf{x}_0) - f(\mathbf{x}_0))^2\big]$.
                </li>
                <li><strong>Cấp độ 3 — Tổng thể trên cả $\mathcal{X}$ và $\mathcal{D}$:</strong>
                  $\mathbb{E}_{\mathcal{X}}\Big[\mathbb{E}_{\mathcal{D}}\big[(h^{(\mathcal{D})}(\mathbf{x}_0) - f(\mathbf{x}_0))^2\big]\Big] = \mathbb{E}_{\mathcal{X}}[\text{Bias}^2(\mathbf{x}_0)] + \mathbb{E}_{\mathcal{X}}[\text{Var}(\mathbf{x}_0)] \; (+ \sigma^2 \text{ nếu có nhiễu})$.
                </li>
                <li><strong>Vì sao chỉ là khung lý thuyết?</strong> Thực tế ta không biết hàm ẩn $f(\boldsymbol{x})$, không có toàn bộ $\mathcal{X}$, và chỉ có <em>một</em> tập $D$ chứ không có vô hạn tập để tính $\bar{h}$. Do đó ta ước lượng $E_{out}$ bằng tập kiểm thử đại diện $\mathcal{D}_{test} \subset \mathcal{D}_{out}$.</li>
              </ul>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <figure class="slide-fig">
              <svg viewBox="0 0 420 205" width="100%" style="max-height: 58mm; background:#f8fafc; border-radius:4px;" aria-label="Sơ đồ hình học 3 thành phần Bias, Variance và Noise">
                <line x1="28" y1="168" x2="395" y2="168" stroke="#475569" stroke-width="1.3"/>
                <circle cx="95" cy="100" r="6" fill="#0f766e"/>
                <text x="95" y="122" font-size="10.5" font-weight="700" text-anchor="middle" fill="#0f766e">f(x) (Đích thật)</text>

                <circle cx="95" cy="40" r="5" fill="#dc2626"/>
                <line x1="95" y1="94" x2="95" y2="46" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="3 2"/>
                <text x="155" y="44" font-size="10" font-weight="700" fill="#dc2626">y = f(x) + ε (Nhiễu σ²)</text>

                <ellipse cx="285" cy="100" rx="68" ry="44" fill="#dbeafe" fill-opacity="0.55" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="5 3"/>
                <circle cx="285" cy="100" r="5.5" fill="#1d4ed8"/>
                <text x="285" y="120" font-size="10.5" font-weight="700" text-anchor="middle" fill="#1e3a8a">E_D[f̂(x; D)]</text>

                <circle cx="326" cy="76" r="4.5" fill="#0284c7"/>
                <circle cx="255" cy="82" r="4.5" fill="#0284c7"/>
                <circle cx="310" cy="128" r="4.5" fill="#0284c7"/>
                <text x="334" y="68" font-size="9.5" font-weight="700" fill="#0369a1">f̂(x; D_k)</text>

                <line x1="102" y1="100" x2="278" y2="100" stroke="#7c3aed" stroke-width="2.2"/>
                <text x="190" y="93" font-size="10.5" font-weight="700" text-anchor="middle" fill="#6d28d9">Bias = E_D[f̂] - f(x)</text>

                <line x1="285" y1="100" x2="324" y2="78" stroke="#0284c7" stroke-width="1.8"/>
                <text x="285" y="156" font-size="10" font-weight="700" text-anchor="middle" fill="#1d4ed8">Variance = Độ xòe quanh E_D[f̂]</text>
              </svg>
              <figcaption>Trực quan hình học 3 thành phần: Bias đo độ lệch hệ thống giữa $\mathbb{E}_D[\hat{f}]$ và $f$; Variance đo độ tản mát quanh $\mathbb{E}_D[\hat{f}]$; $\sigma^2$ là nhiễu nội tại quanh $f$.</figcaption>
            </figure>

            <div class="callout callout-intuition">
              <span class="callout-title">💡 Mẹo nhớ công thức "Chống bẫy trắc nghiệm" (Câu 10 vs. 11 vs. 12)</span>
              <p><strong>Bias</strong> là hiệu bậc nhất (<em>không có bình phương</em>: lấy trung bình mô hình $\mathbb{E}_D[\hat{f}]$ trừ hàm thật $f$); khi ghép vào tổng MSE mới bình phương thành $\text{Bias}^2$. <strong>Variance</strong> luôn có kỳ vọng của bình phương độ lệch quanh $\mathbb{E}_D[\hat{f}]$. Còn <strong>$\sigma^2$</strong> chỉ liên quan đến $y$ và $f(\boldsymbol{x})$ (<em>không chứa $\hat{f}$</em> vì nhiễu có sẵn trước khi học!).</p>
            </div>

            <div class="callout callout-exam" style="flex:1;">
              <span class="callout-title">🎯 Chốt nhanh Đề thi Cao học UIT (Câu 10, Câu 11, Câu 12)</span>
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
      title: "5. Minh họa Lấy mẫu 500 Tập D trên f(x)=sin(πx): H₀ vs. H₁",
      slideRange: "Slide 33–39, 70",
      html: String.raw`
        <div class="grid-60-40">
          <figure class="slide-fig tall">
            <img src="assets/slides/s06_bias_var_p036.png" alt="500 tập dữ liệu lấy mẫu cho H0 và H1" />
            <figcaption>Slide 36: Lấy mẫu 500 lần chỉ $n=2$ điểm $(x_1, y_1), (x_2, y_2)$ trên $[-1, 1]$. Các đường xám là từng $h^{(\mathcal{D})}$; đường cam là trung bình $\bar{h}_0, \bar{h}_1$; đường xanh là $f(x)=\sin(\pi x)$.</figcaption>
          </figure>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>5.1. So sánh Thực nghiệm $\mathcal{H}_0$ vs. $\mathcal{H}_1$ (Slide 33–39)</h3>
              <ul>
                <li><strong>Bối cảnh thí nghiệm:</strong> Hàm thật $f(x) = \sin(\pi x)$ trên $[-1, 1]$, mỗi lần chỉ được quan sát $n=2$ điểm dữ liệu để chọn giả thuyết tối ưu trong lớp $\mathcal{H}$.</li>
                <li><strong>Lớp $\mathcal{H}_0$ (hàm hằng $h(x) = b = \frac{y_1+y_2}{2}$):</strong>
                  Mọi đường khớp đều nằm ngang (chỉ thay đổi cao độ). Giả thuyết trung bình $\bar{h}_0(x) = 0$ $\implies$ <strong>Variance thấp</strong> (ít biến động giữa các tập mẫu), nhưng <strong>Bias rất cao</strong> (khác xa hình sin). Tổng $E_{out}$ chủ yếu đến từ Bias².
                </li>
                <li><strong>Lớp $\mathcal{H}_1$ (đường thẳng $h(x) = b_0 + b_1 x$ đi qua 2 điểm):</strong>
                  Đường trung bình $\bar{h}_1$ bắt được xu hướng tăng quanh $[-0.5, 0.5]$ nên <strong>Bias thấp hơn $\mathcal{H}_0$</strong>, nhưng các đường đơn lẻ xoay đủ góc âm/dương tùy 2 điểm ngẫu nhiên $\implies$ <strong>Variance rất cao</strong>! Tổng $E_{out}$ vì thế lại tệ hơn $\mathcal{H}_0$ khi $n=2$.
                </li>
              </ul>
            </div>

            <div class="callout callout-intuition" style="flex:1;">
              <span class="callout-title">💡 Trực giác "Dành cho người học chậm": Tại sao thêm dữ liệu KHÔNG sửa được High Bias?</span>
              <p>Hãy tưởng tượng bạn chỉ có một <strong>cây thước thẳng</strong> ($\mathcal{H}_1$: hồi quy tuyến tính) để đồ lại đường cong $f(x)=\sin(\pi x)$. Dù bạn thu thập $n = 10$ điểm hay $n = 10$ triệu điểm, cây thước thẳng vẫn mãi chỉ vẽ ra một đường thẳng — độ lệch hệ thống (<strong>Bias</strong>) không hề biến mất!</p>
              <p style="margin-top:4px;">Tăng kích thước dữ liệu $n$ chỉ giúp bạn đặt cây thước thẳng vững vàng hơn (<strong>giảm Variance</strong>). Muốn giảm Bias, bắt buộc phải đổi sang thước cong linh hoạt hơn (thêm đặc trưng/bậc đa thức), rồi mới dùng thêm dữ liệu hoặc Regularization để kiềm chế Variance.</p>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "6. Không gian Giả thuyết H₁, H₂, H₃ & Tác động Dữ liệu / Regularization",
      slideRange: "Slide 47–54, 70 · Câu 13, 15",
      html: String.raw`
        <div class="grid-2">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <figure class="slide-fig">
              <img src="assets/slides/s06_bias_var_p050.png" alt="Không gian giả thuyết H1 H2 H3 với nét đứt Variance và nét liền Bias" />
              <figcaption>Slide 50: Nét đứt (chấm đặc $\to$ chấm rỗng) = Variance; nét liền (chấm đặc $\to$ <em>true model</em> $f$) = Bias.</figcaption>
            </figure>

            <div class="card" style="flex:1;">
              <h3>6.1. Không gian Giả thuyết $\mathcal{H}_1, \mathcal{H}_2, \mathcal{H}_3$ (Slide 47–50)</h3>
              <ul>
                <li>Xét 3 lớp lồng nhau: $\mathcal{H}_1$ (bậc 3, chứa $f$), $\mathcal{H}_2$ (bậc 2), $\mathcal{H}_3$ (bậc 1). Chấm rỗng là từng $h^{(\mathcal{D})}$; chấm đặc là tâm trung bình $\bar{h}$.</li>
                <li><strong>Nét đứt</strong> (từ $\bar{h}$ ra $h^{(\mathcal{D})}$) đo <strong>Variance</strong>; <strong>nét liền</strong> (từ $\bar{h}$ tới $f$) đo <strong>Bias</strong>.</li>
                <li>$\mathcal{H}_1$ bao phủ được $f$ (Bias rất nhỏ), nhưng tập $\mathcal{H}_1$ quá rộng nên các $h^{(\mathcal{D})}$ tản ra xa $\bar{h}$ (Variance lớn).</li>
              </ul>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>6.2. Tác động của Độ phức tạp, Regularization &amp; Kích thước Dữ liệu</h3>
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
                    <td>Loại bỏ nhiễu chiều dư, giảm bậc tự do của bộ ước lượng.</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div class="callout callout-exam">
              <span class="callout-title">🎯 Chốt nhanh Đề thi Cao học UIT (Câu 13, Câu 15)</span>
              <ul>
                <li><strong>Câu 13 (Đáp án C):</strong> Tác động chính của <strong>L2 regularization</strong> đối với sự đánh đổi Bias–Variance là <strong>Tăng bias, giảm variance</strong>.</li>
                <li><strong>Câu 15 (Đáp án C):</strong> Khi <strong>bổ sung thêm nhiều đặc trưng</strong> vào hồi quy tuyến tính: <strong>Độ chệch (bias) giảm, nhưng phương sai (variance) có thể tăng</strong> (do đó test MSE không phải lúc nào cũng giảm!).</li>
              </ul>
            </div>

            <div class="callout callout-warn" style="flex:1;">
              <span class="callout-title">⚠️ Bẫy trắc nghiệm thường gặp ở Câu 13 &amp; 15</span>
              <p>Nhiều bạn nghĩ "thêm nhiều đặc trưng $\implies$ thông tin nhiều hơn $\implies$ test MSE luôn giảm" (sai ở Câu 15D!). Thực tế, thêm đặc trưng chỉ đảm bảo <em>train MSE ($E_{in}$)</em> giảm hoặc không tăng; còn trên tập test, nếu đặc trưng dư thừa/nhiễu làm Variance vọt tăng mạnh hơn mức giảm của $\text{Bias}^2$, thì <strong>test MSE sẽ tăng (overfitting)</strong>!</p>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "7. Thực nghiệm Đa thức Bậc 1–9 & Chẩn đoán Underfit / Overfit",
      slideRange: "Slide 58–71 · Câu 14",
      html: String.raw`
        <div class="grid-50-50">
          <div style="display:flex; flex-direction:column; gap:8px;">
            <div class="card">
              <h3>7.1. Thực nghiệm Đa thức Bậc 1–9: $f(x)=\sin(1+x^2)+\varepsilon$, $n=10$ (Slide 58–68)</h3>
              <p>Lấy mẫu $n=10$ điểm train và $10$ điểm test với nhiễu $\varepsilon \sim \mathcal{N}(0, 0.03^2)$, khớp đa thức bậc $m = 1 \dots 9$:</p>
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
                    <td>Đỡ hơn bậc 1 nhưng vẫn chưa bắt hết hình dạng tín hiệu (hơi underfit).</td>
                  </tr>
                  <tr>
                    <td><strong>Bậc 3 (Tối ưu)</strong></td>
                    <td><code>0.00029</code></td>
                    <td><strong style="color:#0f766e;">0.00081</strong></td>
                    <td><strong>Okayfit (Tốt nhất):</strong> $\hat{E}_{out}$ nhỏ nhất, ổn định qua nhiều tập $D$.</td>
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
                    <td><strong>Overfit nặng:</strong> $E_{in}=0$ hoàn hảo nhưng dao động cực mạnh (High Variance).</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div class="card" style="flex:1;">
              <h3>7.2. Nhận diện Nhanh Underfitting vs. Overfitting &amp; Cách Chữa</h3>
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
                    <td>Tăng dữ liệu $n$, dùng <strong>Regularization</strong> ($L_2/L_1$), giảm chiều (PCA), giảm bậc.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:8px; justify-content:center;">
            <figure class="slide-fig tall" style="flex:1; justify-content:center;">
              <img src="assets/slides/s06_bias_var_p071.png" alt="Đường cong In-sample vs Out-of-sample và Underfit Okayfit Overfit" style="max-height:132mm;" />
              <figcaption>Slide 71: $E_{in}$ giảm đơn điệu về $0$, còn $E_{out}$ tạo đường cong chữ U qua 3 vùng: Underfit $\to$ Okayfit $\to$ Overfit.</figcaption>
            </figure>
          </div>
        </div>
      `
    },
    {
      title: "8. Đường cong Bias²–Variance–Error & Chiến lược Chọn Mô hình (Câu 14)",
      slideRange: "Slide 58–71 · Câu 14",
      html: String.raw`
        <div class="grid-45-55">
          <div style="display:flex; flex-direction:column; gap:8px;">
            <div class="card">
              <h3>8.1. Quy tắc Chọn Độ phức tạp Khi Không Biết $f(\boldsymbol{x})$</h3>
              <ul>
                <li><strong>Không chọn bừa mô hình đơn giản:</strong> Tránh được overfit nhưng dễ rơi vào High Bias (underfit).</li>
                <li><strong>Tuyệt đối KHÔNG dùng Test set để chọn mô hình:</strong> <em>Training</em> là sách bài tập; <em>Validation</em> là đề thi thử để chọn mô hình; còn <em>Test</em> là đề thi thật — dùng Test để chọn sẽ làm rò rỉ dữ liệu ("lộ đề").</li>
                <li><strong>Quy trình chuẩn:</strong> Dùng mô hình đủ phức tạp kèm <strong>Regularization</strong>, huấn luyện nhiều mức độ phức tạp và chọn trên <strong>Validation dataset</strong>.</li>
              </ul>
            </div>

            <div class="callout callout-exam">
              <span class="callout-title">🎯 Chốt nhanh Đề thi (Câu 14 — Chiến lược chọn độ phức tạp)</span>
              <ul>
                <li><strong>Câu 14 (Đáp án E — B và C đúng):</strong> Khi không biết true model $f(\boldsymbol{x})$: <strong>(B)</strong> Dùng mô hình phức tạp kèm <strong>Regularization</strong>, và <strong>(C)</strong> Huấn luyện nhiều mức độ phức tạp rồi chọn trên <strong>Validation dataset</strong>. <em>(Loại A vì dễ underfit; loại D vì cấm dùng Test dataset để chọn mô hình).</em></li>
              </ul>
            </div>

            <div class="callout callout-intuition" style="flex:1;">
              <span class="callout-title">💡 Tóm tắt Vàng toàn Module 06 (Câu 10–15)</span>
              <p><strong>Công thức gốc:</strong> $\mathbb{E}_{\mathcal{D}}[(y - \hat{f}(\mathbf{x}; \mathcal{D}))^2] = \text{Bias}^2 + \text{Variance} + \sigma^2$. Khi tăng độ phức tạp hoặc bỏ bớt Regularization, đường $\text{Bias}^2$ tụt xuống còn đường $\text{Variance}$ leo dốc; điểm tối ưu <strong>Okayfit</strong> nằm đúng đáy chữ U của $E_{out}$, nơi tốc độ giảm của $\text{Bias}^2$ cân bằng vừa khít với tốc độ tăng của $\text{Variance}$.</p>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:8px; justify-content:center;">
            <figure class="slide-fig tall" style="flex:1; justify-content:center; padding:10px;">
              <svg viewBox="0 0 440 230" width="100%" style="max-height:118mm; background:#fff; border-radius:4px;" aria-label="Đồ thị phân rã Bias bình phương, Variance và Total Error">
                <line x1="48" y1="185" x2="418" y2="185" stroke="#334155" stroke-width="1.8" />
                <line x1="48" y1="185" x2="48" y2="16" stroke="#334155" stroke-width="1.8" />
                <text x="233" y="216" font-size="12" font-weight="700" text-anchor="middle" fill="#0f172a">Độ phức tạp mô hình (Model Complexity)</text>
                <text x="16" y="102" font-size="12" font-weight="700" text-anchor="middle" fill="#0f172a" transform="rotate(-90 16 102)">Error</text>
                <line x1="48" y1="160" x2="408" y2="160" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 3" />
                <text x="404" y="153" font-size="11" text-anchor="end" fill="#475569">Noise (σ²)</text>
                <path d="M 60 28 Q 130 144 400 155" fill="none" stroke="#2563eb" stroke-width="2.8" />
                <text x="96" y="46" font-size="12" font-weight="700" fill="#2563eb">Bias²</text>
                <path d="M 60 158 Q 285 152 396 32" fill="none" stroke="#059669" stroke-width="2.8" />
                <text x="368" y="48" font-size="12" font-weight="700" fill="#059669">Variance</text>
                <path d="M 60 20 Q 220 170 396 22" fill="none" stroke="#dc2626" stroke-width="3.1" />
                <text x="228" y="74" font-size="12" font-weight="700" fill="#dc2626">Total Error (E_out)</text>
                <line x1="228" y1="94" x2="228" y2="185" stroke="#d97706" stroke-width="1.8" stroke-dasharray="3 3" />
                <circle cx="228" cy="94" r="4.5" fill="#d97706" />
                <text x="228" y="200" font-size="11" font-weight="700" text-anchor="middle" fill="#b45309">Điểm tối ưu (Okayfit)</text>
              </svg>
              <figcaption>Tổng hợp phân rã: $\text{Total Error} = \text{Bias}^2 + \text{Variance} + \sigma^2$ đạt cực tiểu tại vùng cân bằng Okayfit.</figcaption>
            </figure>
          </div>
        </div>
      `
    }
  ]
});
