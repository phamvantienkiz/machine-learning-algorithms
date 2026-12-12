window.ML_MODULES.push({
  id: "s16_gd_quad",
  order: 16,
  code: "MOD 16 · GD QUADRATIC",
  title: "Gradient Descent dưới góc nhìn Xấp xỉ Bậc hai & Smoothness",
  sourceFile: "Gradient_Descent_As__Quadratic_Approximation.pdf",
  examRef: "Câu 6, 24–30",
  sheets: [
    {
      title: "1. Khai triển Taylor Bậc 1 & Bậc 2, Xấp xỉ Bậc hai & Quy tắc Gradient Descent",
      slideRange: "Slide 1–8 (p.1–46)",
      html: String.raw`
        <div class="grid-60-40">
          <div style="display:flex; flex-direction:column; gap:5px;">
            <div class="card">
              <h3>1.1. Động cơ Tối ưu &amp; Khai triển Taylor Bậc 1, Bậc 2 (Slide 1–3)</h3>
              <ul>
                <li><strong>Bài toán thực nghiệm:</strong> MSE có nghiệm giải tích đóng, nhưng các hàm mất mát phi tuyến như Logistic Regression $\mathscr{L}(w, b) = -\sum_n \log\sigma(y_n(w\cdot x_n + b))$ <em>không giải được bằng công thức đóng</em> $\implies$ phải tối ưu lặp nhờ vector đạo hàm riêng <strong>Gradient</strong> $\nabla f(x) = \left(\frac{\partial f}{\partial x_1}, \dots, \frac{\partial f}{\partial x_D}\right)^\top \in \mathbb{R}^D$.</li>
                <li><strong>Khai triển Taylor Bậc 1 quanh $w_0 \in \mathbb{R}^D$ (xấp xỉ tuyến tính):</strong>
                  $$f(w) \approx f(w_0) + \nabla f(w_0)^\top (w - w_0)$$
                  Mặt phẳng tiếp tuyến không có đáy cực tiểu (đi về phía $-\nabla f$ càng xa càng giảm tới $-\infty$), nên không thể cực tiểu hóa trực tiếp!</li>
                <li><strong>Khai triển Taylor Bậc 2 quanh $w_0$ (xấp xỉ toàn phương đầy đủ — Newton):</strong>
                  $$f(w) \approx f(w_0) + \nabla f(w_0)^\top (w - w_0) + \frac{1}{2}(w - w_0)^\top \nabla^2 f(w_0)(w - w_0)$$
                  trong đó $\nabla^2 f(w_0) \in \mathbb{R}^{D\times D}$ là <strong>ma trận Hessian</strong> chứa đạo hàm bậc 2 (rất đắt để tính và nghịch đảo khi $D$ lớn).</li>
              </ul>
            </div>

            <div class="card">
              <h3>1.2. Gradient Descent dưới góc nhìn Xấp xỉ Bậc hai Đẳng hướng (Slide 4–5)</h3>
              <p>Thay vì dùng ma trận Hessian $\nabla^2 \mathscr{L}(w_0)$ phức tạp, Gradient Descent giữ nguyên phần Taylor bậc 1 và <strong>thay số hạng bậc 2 bằng một parabol đẳng hướng $\frac{1}{2\eta}\|w - w_0\|_2^2$</strong> (ứng với Hessian giả lập $\frac{1}{\eta}I$ không phụ thuộc vào $\mathscr{L}$):</p>
              <div class="formula-box">
                $$\tilde{\mathscr{L}}_{w_0}(w) = \mathscr{L}(w_0) + \nabla \mathscr{L}(w_0)^\top (w - w_0) + \frac{1}{2\eta}\|w - w_0\|_2^2$$
              </div>
              <ul>
                <li>Lấy gradient của hàm xấp xỉ $\tilde{\mathscr{L}}_{w_0}(w)$ theo $w$ và cho bằng $\mathbf{0}$ để tìm đáy parabol:
                  $$\nabla_w \tilde{\mathscr{L}}_{w_0}(w) = \nabla \mathscr{L}(w_0) + \frac{1}{\eta}(w - w_0) = \mathbf{0} \implies \arg\min_w \tilde{\mathscr{L}}_{w_0}(w) = w_0 - \eta \nabla \mathscr{L}(w_0)$$
                </li>
                <li><strong>Quy tắc cập nhật lặp Gradient Descent (Câu 24):</strong> $w_{t+1} = w_t - \eta \nabla \mathscr{L}(w_t)$ — mỗi bước là đi thẳng xuống <em>đáy của parabol xấp xỉ $\tilde{\mathscr{L}}_{w_t}$</em> tại vị trí hiện tại!</li>
              </ul>
            </div>

            <div class="callout callout-intuition">
              <span class="callout-title">💡 Giải thích "Dành cho người học chậm": Mặt phẳng nghiêng &amp; Dây chun Parabol</span>
              Nếu chỉ dùng Taylor bậc 1, hàm $\mathscr{L}$ trông như một <em>tấm ván phẳng nghiêng</em>: thả viên bi là nó lăn tuột ra vô cực vì không biết phía trước đường có cong lên hay không. Cộng thêm số hạng $\frac{1}{2\eta}\|w - w_0\|^2$ giống như buộc viên bi vào $w_0$ bằng <strong>một sợi dây chun</strong> uốn tấm ván thành <strong>chiếc chén parabol</strong> $\tilde{\mathscr{L}}$. Nếu bước học $\eta$ nhỏ $\implies \frac{1}{2\eta}$ lớn (dây chun cứng, chén hẹp, bước nhảy ngắn an toàn); nếu $\eta$ lớn $\implies \frac{1}{2\eta}$ nhỏ (dây chun lỏng, chén rộng, bước nhảy dài dễ vọt lố!).
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:5px;">
            <figure class="slide-fig">
              <img src="assets/slides/s16_gd_quad_p012.png" alt="Slide 6: Xấp xỉ parabol bậc 2 với eta = 0.125 hội tụ mượt" style="max-height:66mm;" />
              <figcaption>Slide 6 ($\eta = 0.125$): Tại $w_1$, tiếp tuyến xám là Taylor bậc 1, parabol đỏ $\tilde{\mathscr{L}}$ ôm khít độ cong thung lũng $\mathscr{L}$ (đen). Đáy $\tilde{\mathscr{L}}$ (vạch đứng trái) kéo $w_1 \to w_2$ hội tụ êm về cực tiểu toàn cục.</figcaption>
            </figure>

            <figure class="slide-fig">
              <img src="assets/slides/s16_gd_quad_p039.png" alt="Slide 8: Xấp xỉ parabol bậc 2 với eta = 0.5 bị vọt lố và dao động" style="max-height:66mm;" />
              <figcaption>Slide 8 ($\eta = 0.5$): Bước học quá lớn làm hệ số $\frac{1}{2\eta}$ nhỏ, parabol đỏ $\tilde{\mathscr{L}}$ mở quá rộng và nông hơn mặt cong thật $\mathscr{L}$. Kết quả là đáy $\tilde{\mathscr{L}}$ vọt lố qua bên kia thung lũng, gây dao động qua lại không dứt!</figcaption>
            </figure>

            <div class="card" style="padding:5px 8px;">
              <h3>1.3. So sánh Taylor Bậc 1, Xấp xỉ Bậc 2 (GD) &amp; Newton</h3>
              <table class="compact-table" style="font-size:7.9pt;">
                <thead>
                  <tr><th style="width:24%;">Phương pháp</th><th style="width:44%;">Độ cong bậc 2 dùng</th><th style="width:32%;">Bước cập nhật</th></tr>
                </thead>
                <tbody>
                  <tr><td><strong>Taylor bậc 1</strong></td><td>Không có ($0$)</td><td>Không có cực tiểu hữu hạn</td></tr>
                  <tr><td><strong>GD (Đẳng hướng)</strong></td><td>$\frac{1}{2\eta}\|w - w_0\|^2 \;\leftrightarrow\; H \approx \frac{1}{\eta}I$</td><td>$w_t - \eta\nabla\mathscr{L}(w_t)$</td></tr>
                  <tr><td><strong>Newton (Taylor bậc 2)</strong></td><td>$\frac{1}{2}(w - w_0)^\top \nabla^2\mathscr{L}(w_0)(w - w_0)$</td><td>$w_t - [\nabla^2\mathscr{L}(w_t)]^{-1}\nabla\mathscr{L}(w_t)$</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "2. L-Smoothness, Điều kiện Hội tụ (η < 2/L, η = 1/L) & Địa hình Loss 2D/3D",
      slideRange: "Slide 7–13 (p.23–61) & Lý thuyết Smoothness",
      html: String.raw`
        <div class="grid-60-40">
          <div style="display:flex; flex-direction:column; gap:5px;">
            <div class="card">
              <h3>2.1. Tính chất $L$-Smoothness &amp; Bổ đề Giảm (Descent Lemma)</h3>
              <ul>
                <li><strong>Định nghĩa $L$-smoothness:</strong> Hàm khả vi $f: \mathbb{R}^D \to \mathbb{R}$ gọi là $L$-smooth ($L &gt; 0$) nếu gradient biến thiên không quá gắt (thỏa Lipschitz):
                  $$\|\nabla f(x) - \nabla f(y)\|_2 \le L\|x - y\|_2 \quad \forall x, y \qquad \Big(\text{với } f \in C^2 \iff \nabla^2 f(w) \preceq L I,\text{ tức } \lambda_{\max}(\nabla^2 f) \le L\Big)$$
                </li>
                <li><strong>Bổ đề Giảm (Upper Quadratic Bound):</strong> Mọi hàm $L$-smooth luôn bị <em>chặn trên</em> bởi một parabol có độ cong $L$:
                  $$f(y) \le f(x) + \nabla f(x)^\top (y - x) + \frac{L}{2}\|y - x\|_2^2$$
                </li>
              </ul>
              <div class="formula-box">
                $$\text{Thay } y = w_{t+1} = w_t - \eta\nabla f(w_t): \qquad f(w_{t+1}) \le f(w_t) - \eta\left(1 - \frac{L\eta}{2}\right)\|\nabla f(w_t)\|_2^2$$
              </div>
              <ul>
                <li><strong>Điều kiện hội tụ đơn điệu:</strong> Cần $\eta\left(1 - \frac{L\eta}{2}\right) &gt; 0 \iff \mathbf{0 &lt; \eta &lt; \frac{2}{L}}$. Nếu $\eta \ge \frac{2}{L}$, hạng tử bậc 2 thắng hạng tử giảm bậc 1 $\implies$ hàm mất mát có thể bật vọt lên cao (dao động / phân kỳ).</li>
                <li><strong>Bước học tối ưu $\eta^* = \frac{1}{L}$:</strong> Cực đại hóa lượng giảm $\eta(1 - \frac{L\eta}{2})$ đạt đỉnh tại $\mathbf{\eta = \frac{1}{L}}$ (đặt chén $\tilde{\mathscr{L}}$ trùng khít chặn trên $L$-smooth!), cho mức giảm đảm bảo $f(w_{t+1}) \le f(w_t) - \frac{1}{2L}\|\nabla f(w_t)\|_2^2$.</li>
              </ul>
            </div>

            <div class="card">
              <h3>2.2. Bảng Phân vùng Hội tụ theo $\eta$ &amp; Ảnh hưởng Điểm khởi tạo $w_0$</h3>
              <table class="compact-table" style="font-size:7.9pt;">
                <thead>
                  <tr><th style="width:24%;">Khoảng $\eta$</th><th style="width:26%;">Hành vi trên mặt $L$-smooth</th><th style="width:50%;">Hệ quả thực tế &amp; Liên hệ Slide 6–13</th></tr>
                </thead>
                <tbody>
                  <tr><td>$0 &lt; \eta \ll \frac{1}{L}$</td><td>Giảm đơn điệu, chậm</td><td>Chén $\tilde{\mathscr{L}}$ quá hẹp, tốn nhiều vòng lặp mới xuống đáy.</td></tr>
                  <tr><td><strong>$\eta = \frac{1}{L}$</strong></td><td><strong>Giảm tốt nhất đảm bảo</strong></td><td><strong>Đáy parabol $\tilde{\mathscr{L}}$ khớp đúng độ cong lớn nhất $L$ (tối ưu lý thuyết).</strong></td></tr>
                  <tr><td>$\frac{1}{L} &lt; \eta &lt; \frac{2}{L}$</td><td>Giảm có dao động tắt dần</td><td>Bắt đầu vọt qua đáy rồi lùi lại; vẫn hội tụ nếu $f$ lồi.</td></tr>
                  <tr><td>$\eta \ge \frac{2}{L}$</td><td>Không hội tụ / Phân kỳ</td><td>Giống $\eta = 0.5$ (Slide 8): parabol quá rộng, văng qua lại hoặc nổ.</td></tr>
                </tbody>
              </table>
              <p style="font-size:8.4pt;"><strong>Thực nghiệm Logistic Regression (Slide 10–13):</strong> Dùng $\frac{\partial\mathscr{L}}{\partial w_d} = -\sum_n x_{n,d} y_n \sigma(-y_n(w\cdot x_n + b))$ với $\eta = 10^{-1}$, loss giảm mượt từ $10^2 \to 10^{-1}$ sau $10^4$ bước và biên phân lớp tiến sát nghiệm LDA.</p>
            </div>

            <div class="callout callout-intuition">
              <span class="callout-title">💡 Trực giác "Dành cho người học chậm": $L$ là giới hạn "độ gắt khúc cua"</span>
              Hãy coi $L$ là <strong>độ gắt lớn nhất của khúc cua</strong> trên toàn bản đồ: $L$ càng lớn tức có chỗ vách núi cong càng gắt. Để chiếc chén parabol $\tilde{\mathscr{L}}$ (có độ cong $\frac{1}{2\eta}$) luôn <em>ôm nằm trên</em> mặt đường thật mà không đâm xuyên qua vách bên kia, độ cong $\frac{1}{\eta}$ không được nhỏ hơn $\frac{L}{2}$ (tức $\eta &lt; \frac{2}{L}$), và lý tưởng nhất là chọn đúng $\eta = \frac{1}{L}$ để chạm đáy nhanh mà tuyệt đối không vọt lố!
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:5px;">
            <figure class="slide-fig">
              <img src="assets/slides/s16_gd_quad_p047.png" alt="Slide 9: Mặt mất mát 3D và đường đồng mức 2D không lồi" style="max-height:66mm;" />
              <figcaption>Slide 9a (3D): Bề mặt mất mát 2D không lồi có một hố sâu (cực tiểu toàn cục) và một hố nông (cực tiểu địa phương), chiếu xuống thành các đường đồng mức (contour) bên dưới.</figcaption>
            </figure>

            <figure class="slide-fig">
              <img src="assets/slides/s16_gd_quad_p050.png" alt="Slide 9: Quỹ đạo Gradient Descent từ nhiều điểm khởi tạo w0" style="max-height:68mm;" />
              <figcaption>Slide 9d (2D Contour): Quỹ đạo GD (chấm đỏ) luôn cắt <strong>vuông góc</strong> đường đồng mức theo hướng $-\nabla\mathscr{L}$. Tùy vào điểm xuất phát $w_0$ (vòng tròn đen), GD có thể về hố sâu, rơi vào hố nông (local min), hoặc đi rất chậm trên vùng cao nguyên phẳng.</figcaption>
            </figure>

            <div class="callout callout-warn" style="padding:5px 8px;">
              <span class="callout-title">⚠️ Hai bẫy lớn trên hàm không lồi (Slide 7 &amp; 9):</span>
              (1) Khởi tạo $w_0$ ở sườn bên phải (Slide 7) khiến GD tụt vào cực tiểu địa phương nông dù $\eta = 0.125$ rất ổn định; (2) Tại vùng phẳng/yên ngựa (gần mép trên/dưới Slide 9d), $\|\nabla\mathscr{L}\| \approx 0$ làm bước đi $-\eta\nabla\mathscr{L}$ gần như đứng yên!
            </div>
          </div>
        </div>
      `
    },
    {
      title: "3. Hessian ∇²f, Condition Number κ = L/μ, Elip dẹt Zig-Zag & Chốt Đề thi (Câu 6, 24–30)",
      slideRange: "Hình học Hessian & Tổng hợp Đề thi Cao học UIT",
      html: String.raw`
        <div class="grid-60-40">
          <div style="display:flex; flex-direction:column; gap:5px;">
            <div class="card">
              <h3>3.1. Ma trận Hessian $\nabla^2 f$, Condition Number $\kappa = L/\mu$ &amp; Elip dẹt</h3>
              <ul>
                <li><strong>Ý nghĩa hình học của Hessian $\nabla^2 f(w)$:</strong> Xét hàm bậc hai quanh cực tiểu $w^*$: $f(w) \approx f(w^*) + \frac{1}{2}(w - w^*)^\top H (w - w^*)$ với $H = \nabla^2 f(w^*)$. Nếu $f$ vừa $\mu$-lồi mạnh vừa $L$-smooth thì mọi trị riêng của $H$ thỏa:
                  $$0 &lt; \mu = \lambda_{\min}(H) \le \lambda_i(H) \le \lambda_{\max}(H) = L \qquad (\mu I \preceq \nabla^2 f(w) \preceq L I)$$
                </li>
                <li><strong>Đường đồng mức Elip &amp; Condition Number $\kappa$:</strong> Đường đồng mức $f(w) = c$ là một siêu elip có độ dài các bán trục tỉ lệ nghịch với $\sqrt{\lambda_i}$. Chỉ số điều kiện (Condition number) đo độ "méo" của thung lũng:
                  $$\kappa = \frac{L}{\mu} = \frac{\lambda_{\max}(H)}{\lambda_{\min}(H)} \ge 1 \implies \frac{\text{Trục dài}}{\text{Trục ngắn}} = \sqrt{\frac{L}{\mu}} = \sqrt{\kappa}$$
                </li>
                <li><strong>Hai thái cực hình học:</strong> $\kappa \approx 1$ (<em>well-conditioned</em>) $\to$ đường đồng mức tròn, $-\nabla f$ chĩa thẳng vào tâm $w^*$; $\kappa \gg 1$ (<em>ill-conditioned</em>) $\to$ elip cực dẹt như hẻm núi dài hẹp (vách theo $\lambda_{\max}=L$ rất dốc, đáy theo $\lambda_{\min}=\mu$ rất thoải).</li>
              </ul>
            </div>

            <div class="card">
              <h3>3.2. Vì sao Gradient Descent dao động Zig-Zag khi $\kappa \gg 1$?</h3>
              <ul>
                <li><strong>Bản chất hình học:</strong> Vector $-\nabla f(w)$ luôn <em>vuông góc với đường tiếp tuyến elip</em>, nên tại hai sườn hẻm dẹt, hướng dốc nhất chĩa ngang qua vách đối diện thay vì chĩa dọc theo thung lũng về $w^*$.</li>
                <li><strong>Bẫy của xấp xỉ đẳng hướng $\frac{1}{2\eta}\|w-w_0\|^2$:</strong> GD ép độ cong mọi chiều đều bằng $\frac{1}{\eta}$. Để không phân kỳ dọc theo vách dốc nhất $L$, ta buộc phải giới hạn $\eta &lt; \frac{2}{L}$ (tối ưu $\eta^* = \frac{2}{L+\mu}$ cho tốc độ co $\frac{\kappa - 1}{\kappa + 1} \approx 1 - \frac{2}{\kappa}$).</li>
                <li>Với $\eta \approx \frac{1}{L}$, mỗi bước đi theo chiều thoải $\mu$ chỉ tiến được $1 - \eta\mu = 1 - \frac{1}{\kappa}$ (cực nhỏ khi $\kappa$ lớn!), trong khi dọc theo chiều $L$ lại bật qua bật lại giữa hai vách $\implies$ <strong>quỹ đạo zig-zag</strong> hội tụ rất chậm!</li>
              </ul>
            </div>

            <div class="callout callout-exam">
              <span class="callout-title">🎯 CHỐT NHANH ĐỀ THI CAO HỌC UIT — CÂU 6 &amp; CÂU 24–30</span>
              <ul style="font-size:8.2pt; gap:1.5px;">
                <li><strong>Câu 6 (Đáp án C):</strong> Với $J(\boldsymbol{\theta}) = \frac{1}{2n}\|X\boldsymbol{\theta} - \boldsymbol{y}\|^2$, gradient là $\frac{1}{n}X^T(X\boldsymbol{\theta}-\boldsymbol{y})$ $\implies$ Hessian là $\nabla^2 J = \frac{1}{n}X^T X$ (hằng số nửa xác định dương; $\kappa(J) = \lambda_{\max}(X^T X)/\lambda_{\min}(X^T X)$).</li>
                <li><strong>Câu 24 (Đáp án A):</strong> $\boldsymbol{w}_{t+1} = \boldsymbol{w}_t - \eta\boldsymbol{g}_t$ là thuật toán <strong>Gradient Descent (GD)</strong> chuẩn.</li>
                <li><strong>Câu 25 (Đáp án B — GD với Momentum):</strong> $\boldsymbol{v}_t = \beta\boldsymbol{v}_{t-1} + (1-\beta)\boldsymbol{g}_t$, $\boldsymbol{w}_{t+1} = \boldsymbol{w}_t - \eta\boldsymbol{v}_t$. <em>Khắc phục zig-zag:</em> thành phần dao động ngang đổi dấu liên tục nên tự triệt tiêu khi lấy trung bình trượt, còn thành phần dọc thung lũng cộng dồn tăng tốc!</li>
                <li><strong>Câu 26 (Đáp án C — RMSProp):</strong> $\boldsymbol{s}_t = \beta\boldsymbol{s}_{t-1} + (1-\beta)\boldsymbol{g}_t^2$, $\boldsymbol{w}_{t+1} = \boldsymbol{w}_t - \frac{\eta}{\sqrt{\boldsymbol{s}_t+\varepsilon}}\odot\boldsymbol{g}_t$. <em>Khắc phục elip dẹt:</em> chia cho $\sqrt{\boldsymbol{s}_t}$ làm giảm bước ở chiều $L$ lớn và tăng bước ở chiều $\mu$ nhỏ $\equiv$ nắn elip dẹt thành tròn!</li>
                <li><strong>Câu 27 (Đáp án B):</strong> <strong>NGD</strong> chuẩn hóa $\frac{\boldsymbol{g}_t}{\|\boldsymbol{g}_t\|_2}$ giúp mọi bước cập nhật có cùng độ lớn, tránh gradient quá nhỏ (vùng phẳng) hoặc quá lớn (vách dốc).</li>
                <li><strong>Câu 28 (Đáp án D) &amp; Câu 29 (Đáp án A):</strong> <strong>NGD</strong> chuẩn hóa bằng chuẩn $\ell_2$ toàn vector; <strong>CW-NGD</strong> chuẩn hóa từng chiều độc lập $\implies$ bước hằng số theo mỗi chiều, chỉ giữ lại dấu gradient (SignGD).</li>
                <li><strong>Câu 30 (Đáp án B):</strong> <strong>Adam</strong> (Momentum + RMSProp) vượt trội NGD vì vừa giữ được thông tin độ lớn gradient vừa điều chỉnh tốc độ học thích nghi theo từng chiều.</li>
              </ul>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:5px;">
            <div class="card" style="padding:6px 8px;">
              <h3>3.3. Hình học Elip dẹt ($\kappa = L/\mu \gg 1$) &amp; Quỹ đạo Zig-Zag</h3>
              <div class="slide-fig" style="padding:3px;">
                <svg viewBox="0 0 340 245" width="100%" style="max-height:76mm; background:#f8fafc; border-radius:4px;">
                  <!-- Chia 2 khung: Trên Well-conditioned, Dưới Ill-conditioned -->
                  <rect x="8" y="6" width="324" height="95" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
                  <text x="16" y="21" font-size="9.5" font-weight="bold" fill="#0f766e">1) Well-conditioned (κ = L/μ ≈ 1): Đường đồng mức tròn</text>
                  <!-- Vòng tròn đồng tâm -->
                  <circle cx="95" cy="58" r="34" fill="none" stroke="#94a3b8" stroke-width="1"/>
                  <circle cx="95" cy="58" r="22" fill="none" stroke="#94a3b8" stroke-width="1"/>
                  <circle cx="95" cy="58" r="10" fill="none" stroke="#94a3b8" stroke-width="1"/>
                  <circle cx="95" cy="58" r="3" fill="#dc2626"/>
                  <text x="101" y="62" font-size="8.5" font-weight="bold" fill="#dc2626">w*</text>
                  <!-- Đường đi thẳng -->
                  <polyline points="56,34 73,44 85,52 95,58" fill="none" stroke="#1d4ed8" stroke-width="2"/>
                  <circle cx="56" cy="34" r="2.8" fill="#1d4ed8"/>
                  <circle cx="73" cy="44" r="2.5" fill="#1d4ed8"/>
                  <circle cx="85" cy="52" r="2.5" fill="#1d4ed8"/>
                  <text x="42" y="30" font-size="8.5" fill="#1d4ed8" font-weight="bold">w₀</text>
                  <text x="155" y="45" font-size="8.5" fill="#334155">• Độ cong các chiều bằng nhau (L ≈ μ)</text>
                  <text x="155" y="59" font-size="8.5" fill="#334155">• Chén đẳng hướng khớp hoàn hảo Hessian</text>
                  <text x="155" y="73" font-size="8.5" fill="#0f766e" font-weight="bold">• -∇f chỉ thẳng vào tâm w* (không zig-zag)</text>

                  <!-- Khung dưới: Ill-conditioned -->
                  <rect x="8" y="108" width="324" height="131" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
                  <text x="16" y="123" font-size="9.5" font-weight="bold" fill="#b91c1c">2) Ill-conditioned (κ = L/μ ≫ 1): Elip dẹt → GD dao động Zig-Zag</text>
                  <!-- Các elip dẹt -->
                  <ellipse cx="170" cy="176" rx="132" ry="38" fill="none" stroke="#94a3b8" stroke-width="1"/>
                  <ellipse cx="170" cy="176" rx="92" ry="25" fill="none" stroke="#94a3b8" stroke-width="1"/>
                  <ellipse cx="170" cy="176" rx="48" ry="12" fill="none" stroke="#94a3b8" stroke-width="1"/>
                  <circle cx="170" cy="176" r="3.2" fill="#dc2626"/>
                  <text x="175" y="180" font-size="8.5" font-weight="bold" fill="#dc2626">w*</text>
                  <!-- Nhãn trục L và mu -->
                  <text x="275" y="150" font-size="8" fill="#475569">Chiều thoải μ = λ_min</text>
                  <text x="255" y="226" font-size="8" fill="#b91c1c">Vách dốc L = λ_max (η &lt; 2/L)</text>
                  <!-- Quỹ đạo zig-zag của GD -->
                  <polyline points="55,152 68,197 86,156 105,192 124,162 142,186 158,170 170,176" fill="none" stroke="#1d4ed8" stroke-width="2"/>
                  <circle cx="55" cy="152" r="2.8" fill="#1d4ed8"/>
                  <circle cx="68" cy="197" r="2.3" fill="#1d4ed8"/>
                  <circle cx="86" cy="156" r="2.3" fill="#1d4ed8"/>
                  <circle cx="105" cy="192" r="2.3" fill="#1d4ed8"/>
                  <circle cx="124" cy="162" r="2.3" fill="#1d4ed8"/>
                  <circle cx="142" cy="186" r="2.3" fill="#1d4ed8"/>
                  <text x="41" y="148" font-size="8.5" fill="#1d4ed8" font-weight="bold">w₀</text>
                  <!-- Quỹ đạo Momentum (xanh ngọc mượt) -->
                  <path d="M 55,152 Q 82,182 170,176" fill="none" stroke="#10b981" stroke-width="2" stroke-dasharray="4,2"/>
                  <text x="16" y="226" font-size="8" fill="#1d4ed8" font-weight="bold">— GD thường: Zig-zag</text>
                  <text x="120" y="226" font-size="8" fill="#0f766e" font-weight="bold">--- Momentum: Triệt tiêu dao động</text>
                </svg>
                <figcaption>Tỉ lệ trục elip $\sqrt{L/\mu} = \sqrt{\kappa}$: khi $\kappa \gg 1$, GD bị kìm $\eta &lt; 2/L$ nên bật qua lại hai vách dốc, tiến cực chậm dọc thung lũng $\mu$.</figcaption>
              </div>
            </div>

            <div class="callout callout-intuition">
              <span class="callout-title">💡 Trực giác "Dành cho người học chậm": Dò đường trong hẻm núi hẹp</span>
              Hãy tưởng tượng một hẻm núi dài và dẹt: thành vách hai bên dựng đứng ($L$ rất lớn), còn lòng suối thoải dần về hồ ($\mu$ rất nhỏ). Vì GD chỉ dùng chiếc chén tròn $\frac{1}{2\eta}\|w-w_0\|^2$ (bước đều mọi hướng), bạn phải bước thật ngắn ($\eta &lt; 2/L$) để khỏi văng lên vách bên kia. Kết quả là mỗi bước bạn chỉ nhảy qua nhảy lại hai bên bờ suối (zig-zag) mà tiến về hồ rất chậm — đó là lý do ra đời <strong>Momentum</strong> và <strong>RMSProp/Adam</strong>!
            </div>
          </div>
        </div>
      `
    }
  ]
});
