window.ML_MODULES.push({
  id: "s15_first_order",
  order: 15,
  code: "MOD 15 · OPTIMIZERS",
  title: "First-Order Optimization: GD, Momentum, NGD, CW-NGD, RMSProp & Adam",
  sourceFile: "First-Order-Methods.pdf",
  examRef: "Câu 24, 25, 26, 27, 28, 29, 30",
  sheets: [
    {
      title: "1. Vấn đề của Gradient Descent, Chuẩn hóa Gradient (NGD / CW-NGD) & Quỹ đạo Hội tụ",
      slideRange: "Slide 1–13, 20",
      html: String.raw`
        <div class="grid-60-40">
          <div style="display:flex; flex-direction:column; gap:5px;">
            <div class="card">
              <h3>1.1. Gradient Descent (GD) &amp; Hai điểm nghẽn khi Huấn luyện (Slide 4–13, 20)</h3>
              <ul>
                <li><strong>Quy tắc GD chuẩn:</strong> Tại bước $t$, tính gradient $\boldsymbol{g}_t = \nabla L(\boldsymbol{w}_t)$ và đi ngược hướng gradient:
                  $$\boldsymbol{w}_{t+1} = \boldsymbol{w}_t - \eta \boldsymbol{g}_t \qquad (\text{Slide: } W_{\{t\}} \leftarrow W_{\{t-1\}} - \gamma \nabla L(W_{\{t-1\}}))$$
                </li>
                <li><strong>Điểm nghẽn 1 — Triệt tiêu đạo hàm (Vanishing Gradient, Slide 4–10):</strong> Dùng hàm kích hoạt Sigmoid có $g'(z)=\sigma(z)(1-\sigma(z)) \approx 0$ khi $|z|$ lớn làm $\boldsymbol{g}_t \approx \mathbf{0}$, tham số hầu như không đổi (trên MNIST, mạng 2 lớp dùng Sigmoid + SGD chỉ đạt $50.04\%$, trong khi đổi sang ReLU đạt $81.03\%$).</li>
                <li><strong>Điểm nghẽn 2 — Đường đi Zig-zag trên thung lũng Elip (Slide 12–13, 20):</strong> Khi mặt mất mát có độ cong lệch nhau mạnh giữa các trục (<em>ill-conditioned</em>: dốc đứng theo trục dọc, thoai thoải theo trục ngang), hướng $-\boldsymbol{g}_t$ vuông góc với đường đồng mức nên GD bật nảy qua lại (<em>Up/Down</em>) và tiến rất chậm dọc thung lũng (<em>Left/Right</em>). Nếu tăng $\eta$ để đi nhanh theo trục ngang thì trục dọc lập tức bị phân kỳ!</li>
              </ul>
            </div>

            <div class="card">
              <h3>1.2. Chuẩn hóa Gradient: NGD vs. Component-wise NGD (CW-NGD / SignGD)</h3>
              <ul>
                <li><strong>Normalized Gradient Descent (NGD):</strong> Chia toàn bộ vector gradient cho chuẩn $\ell_2$ của chính nó ($\|\boldsymbol{g}_t\|_2 = \sqrt{\sum_i g_{t,i}^2}$):
                  $$\boldsymbol{w}_{t+1} = \boldsymbol{w}_t - \eta \frac{\boldsymbol{g}_t}{\|\boldsymbol{g}_t\|_2 + \varepsilon}$$
                  <strong>Lý do dùng NGD:</strong> Độ dài bước cập nhật luôn cố định bằng $\eta$ ($\|\boldsymbol{w}_{t+1}-\boldsymbol{w}_t\|_2 \approx \eta$), khắc phục tình trạng bước quá nhỏ ở vùng phẳng (gradient gần $0$) lẫn vọt lố ở vách dốc (gradient quá lớn), nhưng vẫn giữ nguyên hướng $-\boldsymbol{g}_t$.</li>
                <li><strong>Component-wise NGD (CW-NGD / SignGD):</strong> Chuẩn hóa <em>độc lập trên từng chiều tham số</em> $i$:
                  $$w_{t+1,i} = w_{t,i} - \eta \frac{g_{t,i}}{|g_{t,i}| + \varepsilon} \;\approx\; w_{t,i} - \eta\,\operatorname{sign}(g_{t,i})$$
                  <strong>Bản chất:</strong> Vứt bỏ hoàn toàn độ lớn của từng đạo hàm riêng, chỉ giữ lại <strong>dấu</strong> ($+1$ hoặc $-1$) và dịch chuyển đúng một bước hằng số $\eta$ dọc theo mỗi trục tọa độ một cách độc lập.</li>
              </ul>
            </div>

            <div class="callout callout-intuition">
              <span class="callout-title">💡 Giải thích "Dành cho người học chậm": Khác biệt trực giác giữa GD, NGD và CW-NGD</span>
              Tưởng tượng bạn xuống núi vào ban đêm: <strong>GD</strong> bước sải chân tỷ lệ với độ dốc (đất bằng thì nhích từng milimet, vách đá thì trượt quá đà). <strong>NGD</strong> luôn bước <em>đúng $1\text{ mét}$</em> theo đúng hướng dốc nhất (chia cho $\|\boldsymbol{g}_t\|_2$ để triệt tiêu độ dốc). Trong khi đó, <strong>CW-NGD</strong> giống đi trên bàn cờ ô vuông: dù hướng Bắc dốc gấp $100$ lần hướng Đông, bạn vẫn đi đúng $1\text{ mét}$ về Nam và $1\text{ mét}$ về Tây (chỉ lấy dấu $\operatorname{sign}(g_{t,i})$).
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:5px;">
            <figure class="slide-fig">
              <img src="assets/slides/s15_first_order_p012.png" alt="Slide 12: Đường đi của Gradient Descent trên contour tròn và contour elip" style="max-height:48mm;" />
              <figcaption>Slide 12: Với đường đồng mức tròn (trái), $-\nabla L$ chỉ thẳng vào tâm; với thung lũng elip dẹt (phải), GD đi zig-zag tốn rất nhiều bước.</figcaption>
            </figure>

            <figure class="slide-fig">
              <img src="assets/slides/s15_first_order_p020.png" alt="Slide 20: So sánh quỹ đạo GD thường và GD có Momentum" style="max-height:48mm;" />
              <figcaption>Slide 20: Thực nghiệm 2D — GD thường (trái) rung lắc dữ dội theo trục $y$ và kẹt xa tâm; thêm Momentum (phải) dập tắt dao động và tiến nhanh về $(0,0)$.</figcaption>
            </figure>

            <div class="card" style="flex:1;">
              <h3>1.3. Từ điển Ký hiệu Slide UIT $\leftrightarrow$ Đề thi Mẫu</h3>
              <table class="compact-table" style="font-size:7.8pt;">
                <thead>
                  <tr>
                    <th style="width:36%;">Khái niệm</th>
                    <th style="width:32%;">Ký hiệu Slide</th>
                    <th style="width:32%;">Ký hiệu Đề thi</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Tham số mô hình</td>
                    <td>$W_{\{t\}}$</td>
                    <td>$\boldsymbol{w}_t$</td>
                  </tr>
                  <tr>
                    <td>Gradient tại bước $t$</td>
                    <td>$\boldsymbol{g}_{\{t\}} = \nabla L(W_{\{t-1\}})$</td>
                    <td>$\boldsymbol{g}_t = \nabla L(\boldsymbol{w}_t)$</td>
                  </tr>
                  <tr>
                    <td>Hệ số học (Learning rate)</td>
                    <td>$\gamma$</td>
                    <td>$\eta$</td>
                  </tr>
                  <tr>
                    <td>Mô-men bậc 1 &amp; bậc 2</td>
                    <td>$\boldsymbol{m}_{\{t\}}, \; \boldsymbol{s}_{\{t\}}$ ($\beta_1, \beta_2$)</td>
                    <td>$\boldsymbol{v}_t, \; \boldsymbol{s}_t$ ($\beta$)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "2. EWMA, Momentum, Nesterov (NAG), AdaGrad, RMSProp & Adam (Bias Correction)",
      slideRange: "Slide 14–23",
      html: String.raw`
        <div class="grid-60-40">
          <div style="display:flex; flex-direction:column; gap:5px;">
            <div class="card">
              <h3>2.1. Trung bình Động Lũy thừa (EWMA) &amp; Bias Correction (Slide 14–17)</h3>
              <ul>
                <li><strong>Công thức EWMA:</strong> Thay vì lưu cả lịch sử, chỉ giữ một biến tích lũy cập nhật trượt theo $\beta \in (0,1)$:
                  $$\boldsymbol{m}_t = \beta \boldsymbol{m}_{t-1} + (1-\beta)\boldsymbol{g}_t = (1-\beta)\boldsymbol{g}_t + \beta(1-\beta)\boldsymbol{g}_{t-1} + \beta^2(1-\beta)\boldsymbol{g}_{t-2} + \dots$$
                  Với $\beta=0.9$, $\boldsymbol{m}_t$ xấp xỉ trung bình có trọng số của khoảng $\frac{1}{1-\beta}=10$ bước gần nhất.</li>
                <li><strong>Tại sao phải Hiệu chỉnh Độ chệch (Bias Correction, Slide 16–17)?</strong> Vì khởi tạo $\boldsymbol{m}_0 = \mathbf{0}$, ở những bước đầu ($t=1, 2, 3\dots$), $\boldsymbol{m}_t$ bị kéo lệch về $0$ (đường màu cam tụt thấp trên Slide 16). Chia cho $(1-\beta^t)$ khôi phục giá trị đúng (đường đỏ):
                  $$\hat{\boldsymbol{m}}_t = \boldsymbol{m}_t^{\text{corrected}} = \frac{\boldsymbol{m}_t}{1 - \beta^t} \qquad (\text{khi } t \to \infty \text{ thì } \beta^t \to 0 \Rightarrow \hat{\boldsymbol{m}}_t \approx \boldsymbol{m}_t)$$
                </li>
              </ul>
            </div>

            <div class="card">
              <h3>2.2. GD với Momentum &amp; Nesterov Accelerated Gradient (NAG) (Slide 18)</h3>
              <ul>
                <li><strong>GD với Momentum:</strong> Dùng EWMA của gradient làm vector vận tốc $\boldsymbol{v}_t$ (Slide ký hiệu $\boldsymbol{m}_{\{t\}}$):
                  $$\boldsymbol{v}_t = \beta \boldsymbol{v}_{t-1} + (1-\beta)\boldsymbol{g}_t, \qquad \boldsymbol{w}_{t+1} = \boldsymbol{w}_t - \eta \boldsymbol{v}_t \qquad (\boldsymbol{v}_0=\mathbf{0},\;\beta_1=0.9)$$
                  Dao động trái-chiều theo trục dốc tự triệt tiêu khi cộng dồn, trong khi thành phần dọc thung lũng cộng hưởng tăng tốc.</li>
                <li><strong>Nesterov Momentum (NAG — Nhìn trước rồi mới nhảy):</strong> Thay vì đo gradient tại $\boldsymbol{w}_t$ hiện tại, NAG cộng trước quán tính cũ để nhảy thử tới $\tilde{\boldsymbol{w}}_t = \boldsymbol{w}_t - \eta\beta\boldsymbol{v}_{t-1}$, rồi mới tính gradient sửa sai tại điểm nhìn trước đó:
                  $$\boldsymbol{v}_t = \beta \boldsymbol{v}_{t-1} + (1-\beta)\nabla L(\boldsymbol{w}_t - \eta\beta \boldsymbol{v}_{t-1}), \qquad \boldsymbol{w}_{t+1} = \boldsymbol{w}_t - \eta \boldsymbol{v}_t$$
                  Nếu quán tính đang lao quá đáy cực tiểu, gradient nhìn trước sẽ đổi dấu sớm và <strong>hãm phanh kịp thời</strong>, giảm vọt lố (<em>overshoot</em>).</li>
              </ul>
            </div>

            <div class="card">
              <h3>2.3. Tốc độ học Thích nghi: AdaGrad, RMSProp &amp; Adam (Slide 21–23)</h3>
              <ul>
                <li><strong>AdaGrad:</strong> Cộng dồn toàn bộ bình phương gradient từng phần tử $\boldsymbol{G}_t = \boldsymbol{G}_{t-1} + \boldsymbol{g}_t^2$, cập nhật $\boldsymbol{w}_{t+1} = \boldsymbol{w}_t - \frac{\eta}{\sqrt{\boldsymbol{G}_t + \varepsilon}} \odot \boldsymbol{g}_t$. <em>Nhược điểm:</em> $\boldsymbol{G}_t$ tăng đơn điệu mãi nên bước học tắt dần về $0$ quá sớm.</li>
                <li><strong>RMSProp (Slide 21):</strong> Dùng EWMA thay cho tổng cộng dồn ($\beta_2=0.9,\;\varepsilon=10^{-8}$) để quên bớt gradient quá cũ:
                  $$\boldsymbol{s}_t = \beta_2 \boldsymbol{s}_{t-1} + (1-\beta_2)\boldsymbol{g}_t^2, \qquad \boldsymbol{w}_{t+1} = \boldsymbol{w}_t - \frac{\eta}{\sqrt{\boldsymbol{s}_t + \varepsilon}} \odot \boldsymbol{g}_t$$
                </li>
                <li><strong>Adam (Adaptive Moment Estimation — Kingma &amp; Ba 2015, Slide 22):</strong> Kết hợp <strong>Momentum</strong> ($\boldsymbol{m}_t$, bậc 1) + <strong>RMSProp</strong> ($\boldsymbol{v}_t$ hay $\boldsymbol{s}_t$, bậc 2) + <strong>Bias Correction</strong> ($\beta_1=0.9,\;\beta_2=0.999,\;\varepsilon=10^{-8}$):
                  $$\boldsymbol{m}_t = \beta_1 \boldsymbol{m}_{t-1} + (1-\beta_1)\boldsymbol{g}_t, \qquad \boldsymbol{v}_t = \beta_2 \boldsymbol{v}_{t-1} + (1-\beta_2)\boldsymbol{g}_t^2, \qquad \hat{\boldsymbol{m}}_t = \frac{\boldsymbol{m}_t}{1-\beta_1^t}, \qquad \hat{\boldsymbol{v}}_t = \frac{\boldsymbol{v}_t}{1-\beta_2^t}$$
                  $$\boldsymbol{w}_{t+1} = \boldsymbol{w}_t - \eta \frac{\hat{\boldsymbol{m}}_t}{\sqrt{\hat{\boldsymbol{v}}_t} + \varepsilon} \qquad (\text{MNIST Slide 23: Sigmoid + Adam đạt } 96.33\% \text{ vs } 50.04\% \text{ của SGD})$$
                </li>
              </ul>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:5px;">
            <figure class="slide-fig">
              <img src="assets/slides/s15_first_order_p016.png" alt="Slide 16: Đường cong EWMA không hiệu chỉnh và có hiệu chỉnh độ chệch" style="max-height:48mm;" />
              <figcaption>Slide 16: EWMA với $\beta=0.9$ — khởi tạo $m_0=0$ khiến đường cam bị kéo tụt ở các bước đầu ($t$ nhỏ); chia $1-\beta^t$ giúp đường đỏ bám sát dữ liệu ngay từ bước 1.</figcaption>
            </figure>

            <figure class="slide-fig">
              <img src="assets/slides/s15_first_order_p018.png" alt="Slide 18: Công thức cập nhật và quỹ đạo hội tụ của GD với Momentum" style="max-height:48mm;" />
              <figcaption>Slide 18: GD với Momentum giữ $\boldsymbol{m}_{\{t\}}$ để dập tắt biên độ zig-zag qua mỗi vòng lặp và trượt êm về cực tiểu địa phương.</figcaption>
            </figure>

            <div class="callout callout-intuition" style="flex:1;">
              <span class="callout-title">💡 Giải thích "Dành cho người học chậm": Tại sao Adam lại vượt trội NGD?</span>
              <ul style="padding-left:14px; margin-top:2px;">
                <li><strong>Quả cầu có quán tính + giảm xóc riêng từng trục:</strong> Tử số $\hat{\boldsymbol{m}}_t$ là trung bình hướng đi (nhớ độ lớn và hướng ổn định); mẫu số $\sqrt{\hat{\boldsymbol{v}}_t}$ đo mức độ rung lắc trên từng chiều (chiều nào hay dao động mạnh thì bị chia nhỏ learning rate, chiều nào bằng phẳng thì bước dài hơn).</li>
                <li><strong>Hơn hẳn NGD ở điểm nào?</strong> NGD vứt bỏ độ lớn $\|\boldsymbol{g}_t\|_2$ để mọi bước dài bằng nhau; ngược lại, <strong>Adam giữ lại thông tin độ lớn gradient</strong> (qua tỷ số kỳ vọng trên độ lệch chuẩn $\hat{\boldsymbol{m}}_t/\sqrt{\hat{\boldsymbol{v}}_t}$) và <strong>điều chỉnh tốc độ học thích nghi</strong> cho từng tham số!</li>
              </ul>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "3. Bảng Đối chiếu 1-1 Công thức Cập nhật & Chốt nhanh Đề thi (Câu 24–30)",
      slideRange: "Tổng hợp · Câu 24–30",
      html: String.raw`
        <div style="display:flex; flex-direction:column; gap:5px; height:100%;">
          <div class="card">
            <h3>3.1. Bảng Đối chiếu 1-1 Toàn bộ Các Thuật toán Tối ưu Bậc nhất (First-Order Optimizers)</h3>
            <table class="compact-table" style="font-size:7.6pt;">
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
                  <td>Đơn giản nhất; zig-zag trên thung lũng dẹt, nhạy với $\eta$ (<strong>Câu 24</strong>).</td>
                </tr>
                <tr>
                  <td><strong>2. GD + Momentum</strong></td>
                  <td>$\boldsymbol{v}_t = \beta \boldsymbol{v}_{t-1} + (1-\beta)\boldsymbol{g}_t$</td>
                  <td>$\boldsymbol{w}_t - \eta \boldsymbol{v}_t$</td>
                  <td>EWMA bậc 1 của $\boldsymbol{g}_t$; triệt tiêu dao động ngang, tăng tốc dọc thung lũng (<strong>Câu 25</strong>).</td>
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
                  <td>Giữ hướng $-\boldsymbol{g}_t$, chuẩn hóa độ dài bước luôn $= \eta$ để tránh gradient quá nhỏ/lớn (<strong>Câu 27, 28</strong>).</td>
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
                  <td>Chia theo tổng lịch sử $\boldsymbol{g}_\tau^2$; phù hợp dữ liệu thưa nhưng LR tắt dần về $0$.</td>
                </tr>
                <tr>
                  <td><strong>7. RMSProp</strong></td>
                  <td>$\boldsymbol{s}_t = \beta \boldsymbol{s}_{t-1} + (1-\beta)\boldsymbol{g}_t^2$</td>
                  <td>$\boldsymbol{w}_t - \dfrac{\eta}{\sqrt{\boldsymbol{s}_t + \varepsilon}} \odot \boldsymbol{g}_t$</td>
                  <td>EWMA bậc 2 ($\boldsymbol{g}_t^2$) ở mẫu số + tử số là $\boldsymbol{g}_t$; sửa lỗi tắt LR của AdaGrad (<strong>Câu 26</strong>).</td>
                </tr>
                <tr>
                  <td><strong>8. Adam</strong></td>
                  <td>$\boldsymbol{m}_t, \boldsymbol{v}_t$ (EWMA bậc 1 &amp; 2); $\hat{\boldsymbol{m}}_t = \frac{\boldsymbol{m}_t}{1-\beta_1^t}, \; \hat{\boldsymbol{v}}_t = \frac{\boldsymbol{v}_t}{1-\beta_2^t}$</td>
                  <td>$\boldsymbol{w}_t - \eta \dfrac{\hat{\boldsymbol{m}}_t}{\sqrt{\hat{\boldsymbol{v}}_t} + \varepsilon}$</td>
                  <td>Momentum + RMSProp + Bias Correction; giữ độ lớn gradient &amp; LR thích nghi (<strong>Câu 30</strong>).</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="callout callout-exam" style="flex:1; display:flex; flex-direction:column; gap:3px;">
            <span class="callout-title">🎯 CHỐT NHANH ĐỀ THI CAO HỌC UIT — CÂU 24, 25, 26, 27, 28, 29, 30</span>
            <div class="grid-2" style="gap:8px;">
              <ul style="padding-left:14px; margin:0; display:flex; flex-direction:column; gap:2.5px;">
                <li><strong>Câu 24 (Đáp án A — Gradient Descent):</strong> Công thức $\boldsymbol{w}_{t+1} = \boldsymbol{w}_t - \eta \boldsymbol{g}_t$ chỉ dùng trực tiếp gradient hiện tại $\boldsymbol{g}_t$, không lưu mô-men bậc 1 hay bậc 2 &rarr; <strong>Chọn A</strong>.</li>
                <li><strong>Câu 25 (Đáp án B — GD với Momentum):</strong> Hệ phương trình $\boldsymbol{v}_t = \beta \boldsymbol{v}_{t-1} + (1-\beta)\boldsymbol{g}_t$, $\boldsymbol{w}_{t+1} = \boldsymbol{w}_t - \eta \boldsymbol{v}_t$ chỉ lấy EWMA bậc 1 của $\boldsymbol{g}_t$ (không có bình phương $\boldsymbol{g}_t^2$) &rarr; <strong>Chọn B</strong>.</li>
                <li><strong>Câu 26 (Đáp án C — RMSProp):</strong> Có $\boldsymbol{s}_t = \beta \boldsymbol{s}_{t-1} + (1-\beta)\boldsymbol{g}_t^2$ và chia $\boldsymbol{g}_t$ cho $\sqrt{\boldsymbol{s}_t + \varepsilon}$ (chưa có biến $\boldsymbol{m}_t$ hay bias correction như Adam) &rarr; <strong>Chọn C</strong>.</li>
                <li><strong>Câu 27 (Đáp án B — Cùng độ lớn bước):</strong> NGD chia $\boldsymbol{g}_t$ cho $\|\boldsymbol{g}_t\|_2$ để mọi bước cập nhật luôn có cùng độ lớn $\eta$, tránh gradient quá nhỏ ở vùng phẳng hoặc quá lớn ở vách dốc &rarr; <strong>Chọn B</strong>.</li>
              </ul>
              <ul style="padding-left:14px; margin:0; display:flex; flex-direction:column; gap:2.5px;">
                <li><strong>Câu 28 (Đáp án D — Chuẩn $\ell_2$ toàn vector vs từng chiều):</strong> NGD dùng chuẩn $\ell_2$ của toàn bộ vector $\boldsymbol{g}_t$ để giữ hướng cập nhật; CW-NGD chuẩn hóa riêng từng chiều tham số &rarr; <strong>Chọn D</strong>.</li>
                <li><strong>Câu 29 (Đáp án A — Bước hằng số theo mỗi chiều, giữ dấu):</strong> Do $\frac{g_{t,i}}{|g_{t,i}|} = \operatorname{sign}(g_{t,i}) \in \{-1,+1\}$, CW-NGD tương đương di chuyển với bước hằng số $\pm\eta$ theo từng chiều độc lập, chỉ giữ lại dấu gradient &rarr; <strong>Chọn A</strong>.</li>
                <li><strong>Câu 30 (Đáp án B — Giữ độ lớn gradient &amp; chỉnh LR thích nghi):</strong> So với NGD (ép mọi bước dài bằng nhau), ưu điểm nổi bật của Adam là giữ thông tin độ lớn gradient ($\hat{\boldsymbol{m}}_t, \hat{\boldsymbol{v}}_t$) và điều chỉnh tốc độ học tương ứng cho từng tham số &rarr; <strong>Chọn B</strong>.</li>
              </ul>
            </div>
          </div>

          <div class="callout callout-warn">
            <span class="callout-title">⚠️ 4 Bẫy Đề thi Hay Gặp Khi Nhìn Nhanh Công thức</span>
            <strong>(1)</strong> Thấy $\boldsymbol{g}_t^2$ ở mẫu số mà tử số là $\boldsymbol{g}_t$ &rarr; <strong>RMSProp</strong> (KHÔNG phải Adam); &nbsp;
            <strong>(2)</strong> NGD không làm gradient hội tụ về $0$ nhanh hơn (bẫy Câu 27A), mà chỉ <em>ổn định độ dài bước $\eta$</em>; &nbsp;
            <strong>(3)</strong> Chuẩn hóa <em>toàn vector</em> ($\|\boldsymbol{g}_t\|_2$) là NGD, còn chuẩn hóa <em>từng chiều</em> ($|g_{t,i}|$) là CW-NGD/SignGD; &nbsp;
            <strong>(4)</strong> Thiếu bước chia $(1-\beta_1^t),\,(1-\beta_2^t)$ trong Adam sẽ khiến ước lượng ở các vòng $t$ đầu bị chệch về $0$.
          </div>
        </div>
      `
    }
  ]
});
