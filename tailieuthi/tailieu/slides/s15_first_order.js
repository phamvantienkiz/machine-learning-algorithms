window.ML_MODULES.push({
  id: "s15_first_order",
  order: 15,
  code: "MOD 15 · OPTIMIZERS",
  title: "First-Order Optimization: SGD, Momentum, NGD, CW-NGD, RMSProp & Adam",
  sourceFile: "First-Order-Methods.pdf",
  examRef: "Câu 24–30",
  sheets: [
    {
      title: "1. Gradient Descent (Batch / Mini-batch / SGD), Điểm nghẽn & Chuẩn hóa NGD / CW-NGD",
      slideRange: "Slide 1–13, 20",
      html: String.raw`
        <div class="grid-50-50 grid-2">
          <div style="display:flex; flex-direction:column; gap:5px;">
            <div class="card">
              <h3>1.1. Gradient Descent, SGD &amp; Hai điểm nghẽn Huấn luyện (Slide 4–13, 20)</h3>
              <ul>
                <li><strong>Quy tắc GD chuẩn:</strong> Tại bước $t$, tính gradient $\boldsymbol{g}_t = \nabla L(\boldsymbol{w}_t)$ và đi ngược hướng gradient:
                  $$\boldsymbol{w}_{t+1} = \boldsymbol{w}_t - \eta \boldsymbol{g}_t \qquad (\text{Slide: } W_{\{t\}} \leftarrow W_{\{t-1\}} - \gamma \nabla L(W_{\{t-1\}}))$$
                  <em>Biến thể theo kích thước mẫu:</em> <strong>Batch GD</strong> (toàn tập $N$, ổn định nhưng chậm), <strong>SGD</strong> ($1$ mẫu, nhiễu giúp thoát yên ngựa), <strong>Mini-batch SGD</strong> ($B \in \{32,\dots,256\}$, cân bằng tốc độ &amp; vector hóa GPU).
                </li>
                <li><strong>Điểm nghẽn 1 — Vanishing Gradient (Slide 4–10):</strong> Sigmoid có $g'(z)=\sigma(z)(1-\sigma(z)) \approx 0$ khi $|z|$ lớn làm $\boldsymbol{g}_t \approx \mathbf{0}$ (trên MNIST, Sigmoid + SGD chỉ đạt $50.04\%$, đổi sang ReLU đạt $81.03\%$).</li>
                <li><strong>Điểm nghẽn 2 — Đường đi Zig-zag trên thung lũng Elip (Slide 12–13, 20):</strong> Khi mặt mất mát dốc lệch mạnh giữa các trục (<em>ill-conditioned</em>), $-\boldsymbol{g}_t$ bật nảy qua lại (<em>Up/Down</em>) và tiến rất chậm dọc thung lũng (<em>Left/Right</em>). Tăng $\eta$ sẽ làm trục dốc bị phân kỳ ngay!</li>
              </ul>
            </div>

            <div class="card">
              <h3>1.2. Chuẩn hóa Gradient: NGD vs. Component-wise NGD (CW-NGD / SignGD)</h3>
              <ul>
                <li><strong>Normalized Gradient Descent (NGD):</strong> Chia toàn bộ vector gradient cho chuẩn $\ell_2$ của chính nó ($\|\boldsymbol{g}_t\|_2 = \sqrt{\sum_i g_{t,i}^2}$):
                  $$\boldsymbol{w}_{t+1} = \boldsymbol{w}_t - \eta \frac{\boldsymbol{g}_t}{\|\boldsymbol{g}_t\|_2 + \varepsilon}$$
                  Độ dài bước cập nhật luôn cố định bằng $\eta$ ($\|\boldsymbol{w}_{t+1}-\boldsymbol{w}_t\|_2 \approx \eta$), tránh bước quá nhỏ ở vùng phẳng lẫn vọt lố ở vách dốc, nhưng vẫn giữ nguyên hướng $-\boldsymbol{g}_t$.
                </li>
                <li><strong>Component-wise NGD (CW-NGD / SignGD):</strong> Chuẩn hóa độc lập trên <em>từng chiều</em> $i$:
                  $$w_{t+1,i} = w_{t,i} - \eta \frac{g_{t,i}}{|g_{t,i}| + \varepsilon} \;\approx\; w_{t,i} - \eta\,\operatorname{sign}(g_{t,i})$$
                  Vứt bỏ độ lớn đạo hàm riêng, chỉ giữ <strong>dấu</strong> ($\pm 1$) và bước hằng số $\eta$ dọc mỗi trục độc lập.
                </li>
              </ul>
            </div>

            <div class="card" style="flex:1;">
              <h3>1.3. Từ điển Ký hiệu Slide UIT &harr; Đề thi Mẫu</h3>
              <table class="compact-table">
                <thead>
                  <tr><th style="width:36%;">Khái niệm</th><th style="width:32%;">Ký hiệu Slide</th><th style="width:32%;">Ký hiệu Đề thi</th></tr>
                </thead>
                <tbody>
                  <tr><td>Tham số &amp; Gradient</td><td>$W_{\{t\}}$, $\boldsymbol{g}_{\{t\}} = \nabla L(W_{\{t-1\}})$</td><td>$\boldsymbol{w}_t$, $\boldsymbol{g}_t = \nabla L(\boldsymbol{w}_t)$</td></tr>
                  <tr><td>Learning rate &amp; Momentum</td><td>$\gamma$, $\boldsymbol{m}_{\{t\}}, \boldsymbol{s}_{\{t\}}$ ($\beta_1, \beta_2$)</td><td>$\eta$, $\boldsymbol{v}_t, \boldsymbol{s}_t$ ($\beta$)</td></tr>
                </tbody>
              </table>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:5px;">
            <figure class="slide-fig">
              <img src="assets/slides/s15_first_order_p012.png" alt="Slide 12: Đường đi của Gradient Descent trên contour tròn và contour elip" style="max-height:64mm;" />
              <figcaption>Slide 12: Với contour tròn (trái), $-\nabla L$ chỉ thẳng tâm; với thung lũng elip dẹt (phải), GD đi zig-zag tốn rất nhiều bước.</figcaption>
            </figure>

            <figure class="slide-fig">
              <img src="assets/slides/s15_first_order_p020.png" alt="Slide 20: So sánh quỹ đạo GD thường và GD có Momentum" style="max-height:64mm;" />
              <figcaption>Slide 20: Thực nghiệm 2D — GD thường (trái) rung lắc dữ dội theo trục $y$; thêm Momentum (phải) dập dao động và tiến nhanh về $(0,0)$.</figcaption>
            </figure>

            <div class="callout callout-intuition" style="flex:1;">
              <span class="callout-title">💡 Trực giác "Xuống núi ban đêm": GD vs NGD vs CW-NGD</span>
              <p><strong>GD</strong> bước sải chân tỷ lệ độ dốc (đất bằng nhích từng mm, vách đá trượt quá đà). <strong>NGD</strong> luôn bước <em>đúng $1\text{m}$</em> theo đúng hướng dốc nhất (chia $\|\boldsymbol{g}_t\|_2$). <strong>CW-NGD</strong> giống đi trên bàn cờ ô vuông: dù Bắc dốc gấp $100\times$ Đông, vẫn đi đúng $1\text{m}$ Nam và $1\text{m}$ Tây ($\operatorname{sign}(g_{t,i})$).</p>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "2. EWMA, Bias Correction, Momentum & Nesterov Accelerated Gradient (NAG)",
      slideRange: "Slide 14–18",
      html: String.raw`
        <div class="grid-50-50 grid-2">
          <div style="display:flex; flex-direction:column; gap:5px;">
            <div class="card">
              <h3>2.1. Trung bình Động Lũy thừa (EWMA) &amp; Bias Correction (Slide 14–17)</h3>
              <ul>
                <li><strong>Công thức EWMA:</strong> Giữ một biến tích lũy trượt theo hệ số suy giảm $\beta \in (0,1)$:
                  $$\boldsymbol{m}_t = \beta \boldsymbol{m}_{t-1} + (1-\beta)\boldsymbol{g}_t = (1-\beta)\boldsymbol{g}_t + \beta(1-\beta)\boldsymbol{g}_{t-1} + \beta^2(1-\beta)\boldsymbol{g}_{t-2} + \dots$$
                  Với $\beta=0.9$, $\boldsymbol{m}_t$ xấp xỉ trung bình có trọng số của khoảng $\frac{1}{1-\beta}=10$ bước gần nhất.</li>
                <li><strong>Hiệu chỉnh Độ chệch (Bias Correction, Slide 16–17):</strong> Vì khởi tạo $\boldsymbol{m}_0 = \mathbf{0}$, ở các bước đầu ($t$ nhỏ), $\boldsymbol{m}_t$ bị kéo lệch về $0$ (đường màu cam tụt thấp). Chia cho $(1-\beta^t)$ khôi phục giá trị đúng (đường đỏ):
                  $$\hat{\boldsymbol{m}}_t = \boldsymbol{m}_t^{\text{corrected}} = \frac{\boldsymbol{m}_t}{1 - \beta^t} \qquad (\text{khi } t \to \infty \text{ thì } \beta^t \to 0 \Rightarrow \hat{\boldsymbol{m}}_t \approx \boldsymbol{m}_t)$$
                </li>
              </ul>
            </div>

            <div class="card">
              <h3>2.2. GD với Momentum &amp; Nesterov Momentum — NAG (Slide 18)</h3>
              <ul>
                <li><strong>GD với Momentum:</strong> Dùng EWMA của gradient làm vector vận tốc $\boldsymbol{v}_t$ (Slide ký hiệu $\boldsymbol{m}_{\{t\}}$):
                  $$\boldsymbol{v}_t = \beta \boldsymbol{v}_{t-1} + (1-\beta)\boldsymbol{g}_t, \qquad \boldsymbol{w}_{t+1} = \boldsymbol{w}_t - \eta \boldsymbol{v}_t \qquad (\boldsymbol{v}_0=\mathbf{0},\;\beta_1=0.9)$$
                  Dao động trái chiều theo trục dốc tự triệt tiêu khi cộng dồn, trong khi thành phần dọc thung lũng cộng hưởng tăng tốc.</li>
                <li><strong>Nesterov Accelerated Gradient (NAG — Nhìn trước rồi mới nhảy):</strong> Cộng trước quán tính cũ để nhảy thử tới điểm nhìn trước $\tilde{\boldsymbol{w}}_t = \boldsymbol{w}_t - \eta\beta\boldsymbol{v}_{t-1}$, rồi mới tính gradient sửa sai tại đó:
                  $$\boldsymbol{v}_t = \beta \boldsymbol{v}_{t-1} + (1-\beta)\nabla L(\boldsymbol{w}_t - \eta\beta \boldsymbol{v}_{t-1}), \qquad \boldsymbol{w}_{t+1} = \boldsymbol{w}_t - \eta \boldsymbol{v}_t$$
                  Nếu quán tính sắp lao quá đáy cực tiểu, gradient nhìn trước đổi dấu sớm giúp <strong>hãm phanh kịp thời</strong>, giảm vọt lố (<em>overshoot</em>).</li>
              </ul>
            </div>

            <figure class="slide-fig" style="padding:5px 8px; flex:1;">
              <svg viewBox="0 0 430 105" width="100%" style="max-height:40mm; background:#ffffff; border-radius:4px;">
                <text x="215" y="14" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1e293b">So sánh Cơ chế bước nhảy: Momentum chuẩn vs Nesterov (NAG)</text>
                <!-- Momentum -->
                <text x="105" y="30" text-anchor="middle" font-size="8.8" font-weight="700" fill="#1d4ed8">Momentum chuẩn</text>
                <circle cx="42" cy="82" r="4" fill="#0f172a"/>
                <text x="35" y="96" font-size="8" fill="#0f172a">wₜ</text>
                <line x1="42" y1="82" x2="108" y2="52" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="3,2"/>
                <text x="66" y="60" font-size="7.5" fill="#64748b">quán tính</text>
                <line x1="42" y1="82" x2="96" y2="86" stroke="#dc2626" stroke-width="1.8"/>
                <text x="72" y="96" font-size="7.5" fill="#dc2626">-∇L(wₜ)</text>
                <line x1="42" y1="82" x2="162" y2="56" stroke="#1d4ed8" stroke-width="2.2"/>
                <polygon points="162,56 153,55 156,63" fill="#1d4ed8"/>
                <text x="166" y="58" font-size="8" font-weight="700" fill="#1d4ed8">wₜ₊₁</text>
                <!-- Divider -->
                <line x1="215" y1="22" x2="215" y2="98" stroke="#e2e8f0" stroke-width="1.2"/>
                <!-- NAG -->
                <text x="325" y="30" text-anchor="middle" font-size="8.8" font-weight="700" fill="#0f766e">Nesterov (NAG: Nhìn trước)</text>
                <circle cx="242" cy="82" r="4" fill="#0f172a"/>
                <text x="235" y="96" font-size="8" fill="#0f172a">wₜ</text>
                <line x1="242" y1="82" x2="318" y2="48" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="3,2"/>
                <circle cx="318" cy="48" r="3.5" fill="#f59e0b"/>
                <text x="315" y="40" font-size="7.5" font-weight="700" fill="#b45309">w̃ₜ (nhảy thử)</text>
                <line x1="318" y1="48" x2="374" y2="66" stroke="#dc2626" stroke-width="1.8"/>
                <text x="368" y="52" font-size="7.5" fill="#dc2626">-∇L(w̃ₜ)</text>
                <line x1="242" y1="82" x2="374" y2="66" stroke="#0f766e" stroke-width="2.2"/>
                <polygon points="374,66 365,63 367,71" fill="#0f766e"/>
                <text x="380" y="70" font-size="8" font-weight="700" fill="#0f766e">wₜ₊₁</text>
              </svg>
              <figcaption>NAG tính gradient tại vị trí nhìn trước $\tilde{\boldsymbol{w}}_t$ nên bẻ lái sớm trước khi vượt quá đáy cực tiểu.</figcaption>
            </figure>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px; justify-content:space-between;">
            <figure class="slide-fig">
              <img src="assets/slides/s15_first_order_p016.png" alt="Slide 16: Đường cong EWMA không hiệu chỉnh và có hiệu chỉnh độ chệch" style="max-height:77mm;" />
              <figcaption>Slide 16: EWMA với $\beta=0.9$ — khởi tạo $m_0=0$ khiến đường cam bị kéo tụt ở các bước đầu ($t$ nhỏ); chia $1-\beta^t$ giúp đường đỏ bám sát dữ liệu ngay từ bước 1.</figcaption>
            </figure>

            <figure class="slide-fig">
              <img src="assets/slides/s15_first_order_p018.png" alt="Slide 18: Công thức cập nhật và quỹ đạo hội tụ của GD với Momentum" style="max-height:77mm;" />
              <figcaption>Slide 18: GD với Momentum giữ $\boldsymbol{m}_{\{t\}}$ để dập tắt biên độ zig-zag qua mỗi vòng lặp và trượt êm về cực tiểu địa phương.</figcaption>
            </figure>
          </div>
        </div>
      `
    },
    {
      title: "3. Tốc độ học Thích nghi (AdaGrad, RMSProp, Adam, AdamW) & LR Schedules",
      slideRange: "Slide 21–23 · Adaptive Methods & Schedules",
      html: String.raw`
        <div class="grid-50-50 grid-2">
          <div style="display:flex; flex-direction:column; gap:5px;">
            <div class="card">
              <h3>3.1. AdaGrad, RMSProp, Adam &amp; AdamW (Slide 21–23)</h3>
              <ul>
                <li><strong>AdaGrad:</strong> Cộng dồn toàn bộ bình phương gradient từng phần tử $\boldsymbol{G}_t = \boldsymbol{G}_{t-1} + \boldsymbol{g}_t^2$, cập nhật $\boldsymbol{w}_{t+1} = \boldsymbol{w}_t - \frac{\eta}{\sqrt{\boldsymbol{G}_t + \varepsilon}} \odot \boldsymbol{g}_t$. <em>Nhược điểm:</em> $\boldsymbol{G}_t$ tăng đơn điệu mãi nên bước học tắt dần về $0$ quá sớm.</li>
                <li><strong>RMSProp (Slide 21):</strong> Dùng EWMA thay cho tổng cộng dồn ($\beta_2=0.9,\;\varepsilon=10^{-8}$) để quên bớt gradient quá cũ:
                  $$\boldsymbol{s}_t = \beta_2 \boldsymbol{s}_{t-1} + (1-\beta_2)\boldsymbol{g}_t^2, \qquad \boldsymbol{w}_{t+1} = \boldsymbol{w}_t - \frac{\eta}{\sqrt{\boldsymbol{s}_t + \varepsilon}} \odot \boldsymbol{g}_t$$
                </li>
                <li><strong>Adam (Adaptive Moment Estimation — Kingma &amp; Ba 2015, Slide 22):</strong> Kết hợp <strong>Momentum</strong> ($\boldsymbol{m}_t$, bậc 1) + <strong>RMSProp</strong> ($\boldsymbol{v}_t$ hay $\boldsymbol{s}_t$, bậc 2) + <strong>Bias Correction</strong> ($\beta_1=0.9,\;\beta_2=0.999,\;\varepsilon=10^{-8}$):
                  $$\boldsymbol{m}_t = \beta_1 \boldsymbol{m}_{t-1} + (1-\beta_1)\boldsymbol{g}_t, \quad \boldsymbol{v}_t = \beta_2 \boldsymbol{v}_{t-1} + (1-\beta_2)\boldsymbol{g}_t^2, \quad \hat{\boldsymbol{m}}_t = \frac{\boldsymbol{m}_t}{1-\beta_1^t}, \quad \hat{\boldsymbol{v}}_t = \frac{\boldsymbol{v}_t}{1-\beta_2^t}$$
                  $$\boldsymbol{w}_{t+1} = \boldsymbol{w}_t - \eta \frac{\hat{\boldsymbol{m}}_t}{\sqrt{\hat{\boldsymbol{v}}_t} + \varepsilon} \qquad (\text{MNIST Slide 23: Sigmoid + Adam đạt } 96.33\% \text{ vs } 50.04\% \text{ của SGD})$$
                </li>
                <li><strong>AdamW (Decoupled Weight Decay — Loshchilov &amp; Hutter 2019):</strong> Tách suy giảm trọng số $\lambda\boldsymbol{w}_t$ ra khỏi bước chia $\sqrt{\hat{\boldsymbol{v}}_t}$: $\boldsymbol{w}_{t+1} = \boldsymbol{w}_t - \eta\frac{\hat{\boldsymbol{m}}_t}{\sqrt{\hat{\boldsymbol{v}}_t}+\varepsilon} - \eta\lambda\boldsymbol{w}_t$ (chuẩn mặc định cho LLM/Transformer).</li>
              </ul>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:5px;">
            <div class="card">
              <h3>3.2. Lịch trình Hệ số học (Learning Rate Schedules)</h3>
              <ul>
                <li><strong>Step Decay / Exponential Decay:</strong> Giảm $\eta$ theo bậc thang mỗi $K$ epochs ($\eta \leftarrow \gamma\eta$) hoặc theo hàm mũ $\eta_t = \eta_0 e^{-kt}$ để tinh chỉnh mịn gần đáy cực tiểu.</li>
                <li><strong>Linear Warmup + Cosine Annealing:</strong> Tăng tuyến tính $\eta$ từ $0 \to \eta_{\max}$ ở vài bước đầu (tránh phương sai $\hat{\boldsymbol{v}}_t$ của Adam chưa ổn định gây vọt lố), rồi giảm mượt theo đường cong cosin:
                  $$\eta_t = \eta_{\min} + \frac{1}{2}(\eta_{\max} - \eta_{\min})\left(1 + \cos\!\left(\frac{t\pi}{T}\right)\right)$$
                </li>
              </ul>
            </div>

            <figure class="slide-fig" style="padding:5px 8px;">
              <svg viewBox="0 0 430 120" width="100%" style="max-height:46mm; background:#ffffff; border-radius:4px;">
                <text x="215" y="14" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1e293b">Các Lịch trình Learning Rate (LR Schedules) phổ biến</text>
                <line x1="38" y1="98" x2="405" y2="98" stroke="#64748b" stroke-width="1.1"/>
                <line x1="38" y1="22" x2="38" y2="98" stroke="#64748b" stroke-width="1.1"/>
                <text x="220" y="112" text-anchor="middle" font-size="8.5" fill="#475569">Bước huấn luyện t / Epoch</text>
                <text x="20" y="60" text-anchor="middle" font-size="8.5" fill="#475569" transform="rotate(-90 20 60)">η(t)</text>
                <!-- Step decay -->
                <polyline points="44,32 155,32 155,56 270,56 270,78 395,78" fill="none" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4,2"/>
                <text x="335" y="72" font-size="8" font-weight="700" fill="#64748b">Step Decay</text>
                <!-- Warmup + Cosine -->
                <path d="M44,96 L92,30 C165,30 275,92 395,95" fill="none" stroke="#1d4ed8" stroke-width="2.4"/>
                <text x="108" y="27" font-size="8.5" font-weight="700" fill="#1d4ed8">Linear Warmup</text>
                <text x="242" y="48" font-size="8.5" font-weight="700" fill="#1d4ed8">Cosine Decay</text>
                <!-- Warmup zone highlight -->
                <rect x="44" y="22" width="48" height="76" fill="#eff6ff" opacity="0.55"/>
              </svg>
              <figcaption>Warmup bảo vệ các bước đầu của Adam; Cosine Annealing hạ $\eta$ êm ái về cuối để hội tụ sâu hơn.</figcaption>
            </figure>

            <div class="callout callout-intuition" style="flex:1;">
              <span class="callout-title">💡 Giải thích "Dành cho người học chậm": Tại sao Adam vượt trội NGD?</span>
              <p><strong>Quả cầu có quán tính + giảm xóc riêng từng trục:</strong> Tử số $\hat{\boldsymbol{m}}_t$ nhớ hướng đi ổn định; mẫu số $\sqrt{\hat{\boldsymbol{v}}_t}$ đo độ rung lắc trên từng chiều (chiều dao động mạnh bị chia nhỏ $\eta$, chiều phẳng bước dài hơn). Khác NGD (vứt bỏ độ lớn $\|\boldsymbol{g}_t\|_2$ để mọi bước dài bằng nhau), <strong>Adam giữ lại thông tin độ lớn gradient</strong> và <strong>điều chỉnh tốc độ học thích nghi</strong> cho từng tham số!</p>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "4. Bảng Đối chiếu 1-1 Toàn bộ 8 Thuật toán Tối ưu Bậc nhất & 4 Bẫy Công thức",
      slideRange: "Tổng hợp 8 Optimizers · Đề thi Câu 24–30",
      html: String.raw`
        <div style="display:flex; flex-direction:column; gap:6px; height:100%;">
          <div class="card">
            <h3>4.1. Bảng Đối chiếu 1-1 Toàn bộ 8 Thuật toán Tối ưu Bậc nhất (First-Order Optimizers)</h3>
            <table class="compact-table" style="font-size:9pt;">
              <thead>
                <tr>
                  <th style="width:16%;">Thuật toán</th>
                  <th style="width:31%;">Cập nhật Biến trạng thái (State)</th>
                  <th style="width:27%;">Cập nhật Tham số $\boldsymbol{w}_{t+1}$</th>
                  <th style="width:26%;">Đặc điểm &amp; Mẹo nhận diện Đề thi</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>1. GD chuẩn</strong></td>
                  <td>Không có ($\boldsymbol{g}_t = \nabla L(\boldsymbol{w}_t)$)</td>
                  <td>$\boldsymbol{w}_t - \eta \boldsymbol{g}_t$</td>
                  <td>Đơn giản nhất; zig-zag trên thung lũng dẹt, nhạy $\eta$ (<strong>Câu 24</strong>).</td>
                </tr>
                <tr>
                  <td><strong>2. GD + Momentum</strong></td>
                  <td>$\boldsymbol{v}_t = \beta \boldsymbol{v}_{t-1} + (1-\beta)\boldsymbol{g}_t$</td>
                  <td>$\boldsymbol{w}_t - \eta \boldsymbol{v}_t$</td>
                  <td>EWMA bậc 1 của $\boldsymbol{g}_t$; dập dao động ngang, tăng tốc dọc thung lũng (<strong>Câu 25</strong>).</td>
                </tr>
                <tr>
                  <td><strong>3. Nesterov (NAG)</strong></td>
                  <td>$\boldsymbol{v}_t = \beta \boldsymbol{v}_{t-1} + (1-\beta)\nabla L(\boldsymbol{w}_t - \eta\beta\boldsymbol{v}_{t-1})$</td>
                  <td>$\boldsymbol{w}_t - \eta \boldsymbol{v}_t$</td>
                  <td>Tính gradient tại <em>điểm nhìn trước</em> $\boldsymbol{w}_t - \eta\beta\boldsymbol{v}_{t-1}$; hãm phanh giảm overshoot.</td>
                </tr>
                <tr>
                  <td><strong>4. NGD</strong></td>
                  <td>Chuẩn toàn vector: $\|\boldsymbol{g}_t\|_2$</td>
                  <td>$\boldsymbol{w}_t - \eta \dfrac{\boldsymbol{g}_t}{\|\boldsymbol{g}_t\|_2 + \varepsilon}$</td>
                  <td>Giữ hướng $-\boldsymbol{g}_t$, chuẩn hóa độ dài bước luôn $= \eta$ (<strong>Câu 27, 28</strong>).</td>
                </tr>
                <tr>
                  <td><strong>5. CW-NGD (SignGD)</strong></td>
                  <td>Chuẩn từng chiều: $|g_{t,i}|$</td>
                  <td>$w_{t,i} - \eta \dfrac{g_{t,i}}{|g_{t,i}|+\varepsilon} \approx w_{t,i} - \eta\,\operatorname{sign}(g_{t,i})$</td>
                  <td>Chuẩn hóa độc lập từng trục; chỉ giữ dấu $\pm 1$, bước hằng số mỗi chiều (<strong>Câu 28, 29</strong>).</td>
                </tr>
                <tr>
                  <td><strong>6. AdaGrad</strong></td>
                  <td>$\boldsymbol{G}_t = \boldsymbol{G}_{t-1} + \boldsymbol{g}_t^2$ (tổng cộng dồn)</td>
                  <td>$\boldsymbol{w}_t - \dfrac{\eta}{\sqrt{\boldsymbol{G}_t + \varepsilon}} \odot \boldsymbol{g}_t$</td>
                  <td>Chia theo tổng lịch sử $\boldsymbol{g}_\tau^2$; tốt cho dữ liệu thưa nhưng LR tắt về $0$.</td>
                </tr>
                <tr>
                  <td><strong>7. RMSProp</strong></td>
                  <td>$\boldsymbol{s}_t = \beta \boldsymbol{s}_{t-1} + (1-\beta)\boldsymbol{g}_t^2$</td>
                  <td>$\boldsymbol{w}_t - \dfrac{\eta}{\sqrt{\boldsymbol{s}_t + \varepsilon}} \odot \boldsymbol{g}_t$</td>
                  <td>EWMA bậc 2 ($\boldsymbol{g}_t^2$) ở mẫu số + tử số $\boldsymbol{g}_t$; sửa lỗi tắt LR (<strong>Câu 26</strong>).</td>
                </tr>
                <tr>
                  <td><strong>8. Adam</strong></td>
                  <td>$\boldsymbol{m}_t, \boldsymbol{v}_t$ (EWMA bậc 1 &amp; 2); $\hat{\boldsymbol{m}}_t = \frac{\boldsymbol{m}_t}{1-\beta_1^t},\; \hat{\boldsymbol{v}}_t = \frac{\boldsymbol{v}_t}{1-\beta_2^t}$</td>
                  <td>$\boldsymbol{w}_t - \eta \dfrac{\hat{\boldsymbol{m}}_t}{\sqrt{\hat{\boldsymbol{v}}_t} + \varepsilon}$</td>
                  <td>Momentum + RMSProp + Bias Correction; giữ độ lớn gradient &amp; LR thích nghi (<strong>Câu 30</strong>).</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="grid-55-45" style="flex:1; min-height:0;">
            <div class="callout callout-warn" style="display:flex; flex-direction:column; gap:3px;">
              <span class="callout-title">⚠️ 4 Bẫy Đề thi Hay Gặp Khi Nhìn Nhanh Công thức</span>
              <ul style="padding-left:16px; display:flex; flex-direction:column; gap:2px;">
                <li><strong>Bẫy 1 (RMSProp vs Adam):</strong> Thấy $\boldsymbol{g}_t^2$ ở mẫu số ($\boldsymbol{s}_t$) mà tử số vẫn là $\boldsymbol{g}_t$ &rarr; chọn <strong>RMSProp</strong> (KHÔNG phải Adam!).</li>
                <li><strong>Bẫy 2 (Mục tiêu NGD):</strong> NGD <em>không</em> làm gradient hội tụ về $0$ nhanh hơn (bẫy Câu 27A), mà chỉ <em>giữ mọi bước cập nhật cùng độ lớn $\eta$</em>.</li>
                <li><strong>Bẫy 3 (NGD vs CW-NGD):</strong> Chuẩn hóa <em>toàn vector</em> ($\|\boldsymbol{g}_t\|_2$) là <strong>NGD</strong>; chuẩn hóa <em>từng chiều</em> ($|g_{t,i}|$) là <strong>CW-NGD / SignGD</strong>.</li>
                <li><strong>Bẫy 4 (Bias Correction &amp; AdamW):</strong> Thiếu bước chia $(1-\beta_1^t),\,(1-\beta_2^t)$ làm $\boldsymbol{m}_t, \boldsymbol{v}_t$ bị chệch về $0$ ở đầu; <strong>AdamW</strong> tách weight decay $-\eta\lambda\boldsymbol{w}_t$ ra ngoài mẫu số.</li>
              </ul>
            </div>

            <div class="card">
              <h3>4.2. Quy tắc Nhận diện Nhanh &amp; Thực tiễn</h3>
              <ul>
                <li><strong>Nhìn biến trạng thái:</strong> Không có biến $\to$ GD; Chỉ có bậc 1 ($\boldsymbol{v}_t$ hay $\boldsymbol{m}_t$) $\to$ Momentum; Chỉ có bậc 2 ($\boldsymbol{s}_t$ của $\boldsymbol{g}_t^2$) $\to$ RMSProp; Có cả $\boldsymbol{m}_t$ và $\boldsymbol{v}_t$ + chia $(1-\beta^t)$ $\to$ Adam.</li>
                <li><strong>Thực tiễn huấn luyện:</strong> Vision CNN thường dùng <strong>SGD + Momentum + Cosine Decay</strong> để tổng quát hóa tốt; Transformer / NLP / Bài toán tổng quát ưu tiên <strong>Adam / AdamW + Warmup</strong>.</li>
              </ul>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "5. Chốt nhanh Đề thi Cao học UIT — Trọn bộ Câu 24 đến Câu 30",
      slideRange: "Đề thi Mẫu · Câu 24–30",
      html: String.raw`
        <div class="grid-50-50 grid-2">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="callout callout-exam">
              <span class="callout-title">🎯 Câu 24 (Đáp án A — Gradient Descent)</span>
              <p><strong>Quy tắc:</strong> $\boldsymbol{w}_{t+1} = \boldsymbol{w}_t - \eta \boldsymbol{g}_t$ (với $\boldsymbol{g}_t = \nabla L(\boldsymbol{w}_t)$).</p>
              <p><strong>Giải thích:</strong> Chỉ dùng trực tiếp gradient tức thời $\boldsymbol{g}_t$ nhân $\eta$, hoàn toàn không tích lũy mô-men bậc 1 hay bậc 2 &rarr; <strong>Chọn A</strong>.</p>
            </div>

            <div class="callout callout-exam">
              <span class="callout-title">🎯 Câu 25 (Đáp án B — GD với Momentum)</span>
              <p><strong>Quy tắc:</strong> $\boldsymbol{v}_t = \beta \boldsymbol{v}_{t-1} + (1-\beta)\boldsymbol{g}_t$, sau đó $\boldsymbol{w}_{t+1} = \boldsymbol{w}_t - \eta \boldsymbol{v}_t$ ($\beta \in (0,1)$).</p>
              <p><strong>Giải thích:</strong> Dùng EWMA bậc 1 của $\boldsymbol{g}_t$ làm vận tốc quán tính $\boldsymbol{v}_t$, chưa có bình phương $\boldsymbol{g}_t^2$ ở mẫu số &rarr; <strong>Chọn B</strong>.</p>
            </div>

            <div class="callout callout-exam">
              <span class="callout-title">🎯 Câu 26 (Đáp án C — RMSProp)</span>
              <p><strong>Quy tắc:</strong> $\boldsymbol{s}_t = \beta \boldsymbol{s}_{t-1} + (1-\beta)\boldsymbol{g}_t^2$, sau đó $\boldsymbol{w}_{t+1} = \boldsymbol{w}_t - \dfrac{\eta}{\sqrt{\boldsymbol{s}_t + \varepsilon}} \odot \boldsymbol{g}_t$.</p>
              <p><strong>Giải thích:</strong> Tích lũy EWMA bậc 2 ($\boldsymbol{g}_t^2$) để chia điều chỉnh tốc độ học cho $\boldsymbol{g}_t$, chưa có biến mô-men bậc 1 $\boldsymbol{m}_t$ hay bias correction $(1-\beta^t)$ như Adam &rarr; <strong>Chọn C</strong>.</p>
            </div>

            <div class="callout callout-exam" style="flex:1;">
              <span class="callout-title">🎯 Câu 27 (Đáp án B — Cập nhật cùng độ lớn bước)</span>
              <p><strong>Hỏi:</strong> Tại sao muốn chuẩn hóa gradient trong Normalized Gradient Descent (NGD)?</p>
              <p><strong>Giải thích:</strong> NGD chia $\boldsymbol{g}_t$ cho chuẩn $\|\boldsymbol{g}_t\|_2$ để mọi bước cập nhật luôn có cùng độ lớn $\eta$, tránh gradient quá nhỏ ở vùng phẳng hoặc quá lớn ở vách dốc (<em>không phải</em> để gradient hội tụ về $0$ nhanh hơn như bẫy A) &rarr; <strong>Chọn B</strong>.</p>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="callout callout-exam">
              <span class="callout-title">🎯 Câu 28 (Đáp án D — Chuẩn ℓ₂ toàn vector vs từng chiều)</span>
              <p><strong>Hỏi:</strong> Điểm khác biệt chính giữa NGD và Component-wise NGD (CW-NGD)?</p>
              <p><strong>Giải thích:</strong> NGD sử dụng chuẩn $\ell_2$ của <em>toàn bộ vector</em> gradient ($\|\boldsymbol{g}_t\|_2$) để giữ nguyên hướng cập nhật $-\boldsymbol{g}_t$; trong khi CW-NGD chuẩn hóa riêng lẻ trên <em>từng chiều tham số</em> ($|g_{t,i}|$) &rarr; <strong>Chọn D</strong>.</p>
            </div>

            <div class="callout callout-exam">
              <span class="callout-title">🎯 Câu 29 (Đáp án A — Bước hằng số mỗi chiều, giữ dấu)</span>
              <p><strong>Hỏi:</strong> Cập nhật tham số trong CW-NGD tương đương với gì?</p>
              <p><strong>Giải thích:</strong> Do $\frac{g_{t,i}}{|g_{t,i}|} = \operatorname{sign}(g_{t,i}) \in \{-1,+1\}$, CW-NGD tương đương di chuyển với <strong>bước hằng số $\pm\eta$ theo mỗi chiều độc lập</strong>, chỉ giữ lại dấu gradient (SignGD) &rarr; <strong>Chọn A</strong>.</p>
            </div>

            <div class="callout callout-exam">
              <span class="callout-title">🎯 Câu 30 (Đáp án B — Giữ độ lớn gradient &amp; chỉnh LR thích nghi)</span>
              <p><strong>Hỏi:</strong> So với NGD, ưu điểm nổi bật của Adam là gì?</p>
              <p><strong>Giải thích:</strong> NGD ép mọi bước có độ dài bằng nhau và xóa thông tin độ lớn $\|\boldsymbol{g}_t\|_2$; ngược lại, Adam giữ lại thông tin độ lớn gradient (qua $\hat{\boldsymbol{m}}_t, \hat{\boldsymbol{v}}_t$) và điều chỉnh tốc độ học thích nghi tương ứng cho từng tham số &rarr; <strong>Chọn B</strong>.</p>
            </div>

            <div class="card" style="flex:1;">
              <h3>5.1. Tổng kết Tương quan Hình học &amp; Phản ứng Nhanh Phòng thi</h3>
              <ul>
                <li><strong>Câu 24–26 (Nhận diện Công thức):</strong> Nhìn thẳng công thức: chỉ $\boldsymbol{g}_t$ &rarr; <strong>A (GD)</strong>; có $\boldsymbol{v}_t$ bậc 1 &rarr; <strong>B (Momentum)</strong>; có $\boldsymbol{s}_t$ của $\boldsymbol{g}_t^2$ ở mẫu số &rarr; <strong>C (RMSProp)</strong>.</li>
                <li><strong>Câu 27–30 (Lý thuyết NGD, CW-NGD, Adam):</strong> NGD = chuẩn $\ell_2$ toàn vector để <em>bước cùng độ lớn</em>; CW-NGD = chia $|g_{t,i}|$ nên thành <em>bước hằng số giữ dấu</em> từng trục; Adam = <em>giữ độ lớn gradient + LR thích nghi</em>.</li>
              </ul>
            </div>
          </div>
        </div>
      `
    }
  ]
});
