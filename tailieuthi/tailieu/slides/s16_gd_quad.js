window.ML_MODULES.push({
  id: "s16_gd_quad",
  order: 16,
  code: "MOD 16 · GD QUADRATIC",
  title: "Gradient Descent dưới góc nhìn Xấp xỉ Bậc hai & Smoothness",
  sourceFile: "Gradient_Descent_As__Quadratic_Approximation.pdf",
  examRef: "Câu 6, 24–30",
  sheets: [
    {
      title: "1. Khai triển Taylor Bậc 1 & 2, Xấp xỉ Bậc hai Đẳng hướng & Quy tắc GD",
      slideRange: "Slide 1–6 (p.1–22)",
      html: String.raw`
        <div class="grid-50-50 grid-2">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>1.1. Động cơ Tối ưu &amp; Khai triển Taylor Bậc 1, Bậc 2 (Slide 1–3)</h3>
              <ul>
                <li><strong>Bài toán thực nghiệm:</strong> MSE có nghiệm giải tích đóng, nhưng hàm mất mát phi tuyến như Logistic Regression $\mathscr{L}(w, b) = -\sum_n \log\sigma(y_n(w\cdot x_n + b))$ <em>không giải được bằng công thức đóng</em> $\implies$ phải tối ưu lặp nhờ <strong>Gradient</strong> $\nabla f(x) = \left(\frac{\partial f}{\partial x_1}, \dots, \frac{\partial f}{\partial x_D}\right)^\top \in \mathbb{R}^D$.</li>
                <li><strong>Khai triển Taylor Bậc 1 quanh $w_0 \in \mathbb{R}^D$ (xấp xỉ tuyến tính):</strong>
                  $$f(w) \approx f(w_0) + \nabla f(w_0)^\top (w - w_0)$$
                  Mặt phẳng tiếp tuyến không có đáy cực tiểu (đi về phía $-\nabla f$ càng xa càng giảm tới $-\infty$), nên không thể cực tiểu hóa trực tiếp.</li>
                <li><strong>Khai triển Taylor Bậc 2 quanh $w_0$ (xấp xỉ toàn phương đầy đủ — Newton):</strong>
                  $$f(w) \approx f(w_0) + \nabla f(w_0)^\top (w - w_0) + \frac{1}{2}(w - w_0)^\top \nabla^2 f(w_0)(w - w_0)$$
                  với $\nabla^2 f(w_0) \in \mathbb{R}^{D\times D}$ là <strong>ma trận Hessian</strong> chứa đạo hàm bậc 2 (tính và nghịch đảo tốn $O(D^3)$ khi $D$ lớn).</li>
              </ul>
            </div>

            <div class="card">
              <h3>1.2. Gradient Descent như Xấp xỉ Bậc hai Đẳng hướng (Slide 4–5)</h3>
              <p>Thay vì dùng ma trận Hessian $\nabla^2 \mathscr{L}(w_0)$ phức tạp, GD giữ nguyên Taylor bậc 1 và <strong>thay số hạng bậc 2 bằng parabol đẳng hướng $\frac{1}{2\eta}\|w - w_0\|_2^2$</strong> (ứng với Hessian giả lập $\frac{1}{\eta}I$):</p>
              <div class="formula-box">
                $$\tilde{\mathscr{L}}_{w_0}(w) = \mathscr{L}(w_0) + \nabla \mathscr{L}(w_0)^\top (w - w_0) + \frac{1}{2\eta}\|w - w_0\|_2^2$$
              </div>
              <ul>
                <li>Lấy gradient $\tilde{\mathscr{L}}_{w_0}(w)$ theo $w$ và cho bằng $\mathbf{0}$ để tìm đáy parabol:
                  $$\nabla_w \tilde{\mathscr{L}}_{w_0}(w) = \nabla \mathscr{L}(w_0) + \frac{1}{\eta}(w - w_0) = \mathbf{0} \implies \arg\min_w \tilde{\mathscr{L}}_{w_0}(w) = w_0 - \eta \nabla \mathscr{L}(w_0)$$
                </li>
                <li><strong>Quy tắc cập nhật lặp GD (Câu 24):</strong> $w_{t+1} = w_t - \eta \nabla \mathscr{L}(w_t)$ — mỗi bước nhảy thẳng xuống <em>đáy của chén parabol xấp xỉ $\tilde{\mathscr{L}}_{w_t}$</em> tại vị trí hiện tại!</li>
              </ul>
            </div>

            <div class="callout callout-intuition" style="flex:1;">
              <span class="callout-title">💡 Giải thích "Dành cho người học chậm": Mặt phẳng nghiêng &amp; Dây chun Parabol</span>
              <p>Nếu chỉ dùng Taylor bậc 1, $\mathscr{L}$ trông như <em>tấm ván phẳng nghiêng</em>: thả viên bi sẽ lăn ra vô cực. Cộng thêm $\frac{1}{2\eta}\|w - w_0\|^2$ giống như buộc viên bi vào $w_0$ bằng <strong>một sợi dây chun</strong> uốn tấm ván thành <strong>chiếc chén parabol</strong> $\tilde{\mathscr{L}}$. Bước học $\eta$ nhỏ $\implies \frac{1}{2\eta}$ lớn (dây chun cứng, chén hẹp, bước an toàn); $\eta$ lớn $\implies \frac{1}{2\eta}$ nhỏ (dây chun lỏng, chén rộng, dễ vọt lố).</p>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <figure class="slide-fig tall" style="flex:1;">
              <img src="assets/slides/s16_gd_quad_p012.png" alt="Slide 6: Xấp xỉ parabol bậc 2 với eta = 0.125 hội tụ mượt" />
              <figcaption>Slide 6 ($\eta = 0.125$): Tại $w_1$, tiếp tuyến xám là Taylor bậc 1, parabol đỏ $\tilde{\mathscr{L}}$ ôm khít độ cong thung lũng $\mathscr{L}$ (đen). Đáy $\tilde{\mathscr{L}}$ (vạch đứng trái) kéo $w_1 \to w_2$ hội tụ êm về cực tiểu toàn cục.</figcaption>
            </figure>

            <div class="card">
              <h3>1.3. So sánh Taylor Bậc 1, Xấp xỉ Bậc 2 (GD) &amp; Newton</h3>
              <table class="compact-table">
                <thead>
                  <tr><th style="width:24%;">Phương pháp</th><th style="width:44%;">Độ cong bậc 2 sử dụng</th><th style="width:32%;">Bước cập nhật</th></tr>
                </thead>
                <tbody>
                  <tr><td><strong>Taylor bậc 1</strong></td><td>Không có ($0$)</td><td>Không có cực tiểu hữu hạn</td></tr>
                  <tr><td><strong>GD (Đẳng hướng)</strong></td><td>$\frac{1}{2\eta}\|w - w_0\|^2 \;\leftrightarrow\; H \approx \frac{1}{\eta}I$</td><td>$w_t - \eta\nabla\mathscr{L}(w_t)$</td></tr>
                  <tr><td><strong>Newton (Bậc 2 đủ)</strong></td><td>$\frac{1}{2}(w - w_0)^\top \nabla^2\mathscr{L}(w_0)(w - w_0)$</td><td>$w_t - [\nabla^2\mathscr{L}(w_t)]^{-1}\nabla\mathscr{L}(w_t)$</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "2. L-Smoothness, Bổ đề Giảm & Điều kiện Bước học Tối ưu (η < 2/λ_max)",
      slideRange: "Slide 7–8 (p.23–46) & Lý thuyết Smoothness",
      html: String.raw`
        <div class="grid-55-45">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>2.1. Tính chất $L$-Smoothness &amp; Bổ đề Giảm (Descent Lemma)</h3>
              <ul>
                <li><strong>Định nghĩa $L$-smoothness:</strong> Hàm khả vi $f: \mathbb{R}^D \to \mathbb{R}$ gọi là $L$-smooth ($L &gt; 0$) nếu gradient thỏa điều kiện Lipschitz:
                  $$\|\nabla f(x) - \nabla f(y)\|_2 \le L\|x - y\|_2 \;\forall x, y \iff \nabla^2 f(w) \preceq L I \iff \lambda_{\max}(\nabla^2 f(w)) \le L$$
                </li>
                <li><strong>Bổ đề Giảm (Upper Quadratic Bound):</strong> Mọi hàm $L$-smooth luôn bị <em>chặn trên</em> tại mọi điểm bởi một parabol đẳng hướng có độ cong $L = \lambda_{\max}$:
                  $$f(y) \le f(x) + \nabla f(x)^\top (y - x) + \frac{L}{2}\|y - x\|_2^2$$
                </li>
              </ul>
            </div>

            <div class="card">
              <h3>2.2. Chứng minh Giới hạn $\eta &lt; \frac{2}{\lambda_{\max}}$ &amp; Bước học Tối ưu $\eta^* = \frac{1}{\lambda_{\max}}$</h3>
              <p>Thay bước đi GD $y = w_{t+1} = w_t - \eta\nabla f(w_t)$ vào bất đẳng thức chặn trên ở trên:</p>
              <div class="formula-box">
                $$f(w_{t+1}) \le f(w_t) - \eta\left(1 - \frac{L\eta}{2}\right)\|\nabla f(w_t)\|_2^2 \qquad \big(L \ge \lambda_{\max}(\nabla^2 f)\big)$$
              </div>
              <ul>
                <li><strong>Điều kiện hội tụ đơn điệu:</strong> Cần $\eta\left(1 - \frac{L\eta}{2}\right) &gt; 0 \iff \mathbf{0 &lt; \eta &lt; \frac{2}{L} \le \frac{2}{\lambda_{\max}}}$. Nếu $\eta \ge \frac{2}{L}$, số hạng bậc 2 thắng số hạng giảm bậc 1 $\implies$ loss có thể bật vọt lên cao (dao động / phân kỳ).</li>
                <li><strong>Bước học tối ưu $\eta^* = \frac{1}{L} = \frac{1}{\lambda_{\max}}$:</strong> Cực đại hóa biểu thức $\eta(1 - \frac{L\eta}{2})$ đạt đỉnh tại $\mathbf{\eta^* = \frac{1}{L}}$ (đặt chén $\tilde{\mathscr{L}}$ trùng khít chặn trên $L$-smooth!), cho mức giảm đảm bảo mỗi bước:
                  $$f(w_{t+1}) \le f(w_t) - \frac{1}{2L}\|\nabla f(w_t)\|_2^2$$
                </li>
              </ul>
            </div>

            <div class="callout callout-intuition" style="flex:1;">
              <span class="callout-title">💡 Trực giác "Dành cho người học chậm": $L = \lambda_{\max}$ là giới hạn "độ gắt khúc cua"</span>
              <p>Hãy coi $L = \lambda_{\max}$ là <strong>độ gắt lớn nhất của khúc cua</strong> trên toàn bản đồ: $L$ càng lớn tức có chỗ vách núi cong càng gắt. Để chiếc chén parabol $\tilde{\mathscr{L}}$ (độ cong $\frac{1}{2\eta}$) luôn <em>nằm phía trên</em> mặt đường thật mà không đâm xuyên qua vách đối diện, độ cong $\frac{1}{\eta}$ không được nhỏ hơn $\frac{L}{2}$ (tức $\eta &lt; \frac{2}{L}$), và lý tưởng nhất là chọn $\eta = \frac{1}{L}$ để chạm đáy nhanh mà tuyệt đối không vọt lố!</p>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <figure class="slide-fig tall" style="flex:1;">
              <img src="assets/slides/s16_gd_quad_p039.png" alt="Slide 8: Xấp xỉ parabol bậc 2 với eta = 0.5 bị vọt lố và dao động" />
              <figcaption>Slide 8 ($\eta = 0.5 \ge 2/L$): Hệ số $\frac{1}{2\eta}$ quá nhỏ làm parabol đỏ $\tilde{\mathscr{L}}$ mở quá rộng và nông hơn mặt cong thật $\mathscr{L}$. Đáy $\tilde{\mathscr{L}}$ xuyên xuống dưới và vọt lố qua bên kia thung lũng, gây dao động qua lại không dứt!</figcaption>
            </figure>

            <div class="card">
              <h3>2.3. Bảng Phân vùng Hội tụ theo Bước học $\eta$</h3>
              <table class="compact-table">
                <thead>
                  <tr><th style="width:26%;">Khoảng $\eta$</th><th style="width:26%;">Hành vi trên mặt $L$-smooth</th><th style="width:48%;">Hệ quả thực tế &amp; Liên hệ Slide 6–8</th></tr>
                </thead>
                <tbody>
                  <tr><td>$0 &lt; \eta \ll \frac{1}{L}$</td><td>Giảm đơn điệu, chậm</td><td>Chén $\tilde{\mathscr{L}}$ quá hẹp, tốn nhiều vòng lặp mới xuống đáy.</td></tr>
                  <tr><td><strong>$\eta = \frac{1}{L}$</strong></td><td><strong>Giảm tốt nhất đảm bảo</strong></td><td><strong>Đáy parabol $\tilde{\mathscr{L}}$ khớp đúng độ cong cực đại $L$.</strong></td></tr>
                  <tr><td>$\frac{1}{L} &lt; \eta &lt; \frac{2}{L}$</td><td>Giảm có dao động tắt dần</td><td>Bắt đầu vọt qua đáy rồi lùi lại; vẫn hội tụ nếu $f$ lồi.</td></tr>
                  <tr><td>$\eta \ge \frac{2}{L}$</td><td>Không hội tụ / Phân kỳ</td><td>Giống $\eta = 0.5$ (Slide 8): parabol quá rộng, văng qua lại hoặc nổ.</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "3. Địa hình Loss Không lồi 2D/3D, Điểm khởi tạo w₀ & Thực nghiệm Logistic Regression",
      slideRange: "Slide 7, 9–13 (p.47–61)",
      html: String.raw`
        <div style="display:flex; flex-direction:column; gap:6px; height:100%;">
          <div class="grid-2" style="gap:8px;">
            <figure class="slide-fig">
              <img src="assets/slides/s16_gd_quad_p047.png" alt="Slide 9: Mặt mất mát 3D và đường đồng mức 2D không lồi" style="max-height:98mm;" />
              <figcaption>Slide 9a (3D): Bề mặt mất mát 2D không lồi có một hố sâu (cực tiểu toàn cục) và một hố nông (cực tiểu địa phương), chiếu xuống thành các đường đồng mức (contour) bên dưới.</figcaption>
            </figure>

            <figure class="slide-fig">
              <img src="assets/slides/s16_gd_quad_p050.png" alt="Slide 9: Quỹ đạo Gradient Descent từ nhiều điểm khởi tạo w0" style="max-height:98mm;" />
              <figcaption>Slide 9d (2D Contour): Quỹ đạo GD (chấm đỏ) luôn cắt <strong>vuông góc</strong> đường đồng mức theo hướng $-\nabla\mathscr{L}$. Tùy điểm xuất phát $w_0$ (vòng tròn đen), GD về hố sâu, kẹt hố nông hoặc bò chậm trên vùng phẳng.</figcaption>
            </figure>
          </div>

          <div class="grid-55-45" style="flex:1; min-height:0;">
            <div class="card">
              <h3>3.1. Tính chất Quỹ đạo &amp; Thực nghiệm Logistic Regression (Slide 10–13)</h3>
              <ul>
                <li><strong>Tính trực giao với đường đồng mức:</strong> Vì $\nabla\mathscr{L}(w)$ luôn vuông góc với mặt mức $\mathscr{L}(w)=c$, mỗi bước GD $-\eta\nabla\mathscr{L}(w)$ tiến thẳng vào hướng giảm cục bộ gắt nhất tại điểm đang đứng (không nhìn xa toàn cục).</li>
                <li><strong>Gradient Logistic Regression (Slide 10–11):</strong> Với $\mathscr{L}(w, b) = -\sum_n \log\sigma(y_n(w\cdot x_n + b))$ và nhãn $y_n \in \{-1, +1\}$:
                  $$\frac{\partial\mathscr{L}}{\partial b} = -\sum_n y_n\sigma(-y_n(w\cdot x_n + b)), \qquad \frac{\partial\mathscr{L}}{\partial w_d} = -\sum_n x_{n,d}\, y_n\sigma(-y_n(w\cdot x_n + b))$$
                </li>
                <li><strong>Hội tụ thực nghiệm (Slide 12–13):</strong> Với $100$ điểm huấn luyện và $\eta = 10^{-1}$, loss giảm mượt từ $10^2 \to 10^{-1}$ sau $10^4$ bước và đường phân tách tiến sát nghiệm phân lớp tuyến tính LDA.</li>
              </ul>
            </div>

            <div class="callout callout-warn" style="display:flex; flex-direction:column; justify-content:center; gap:5px;">
              <span class="callout-title">⚠️ Hai bẫy lớn của Gradient Descent trên Hàm Không lồi (Slide 7 &amp; 9)</span>
              <ul style="padding-left:16px; display:flex; flex-direction:column; gap:4px;">
                <li><strong>Bẫy 1 — Nhạy cảm điểm khởi tạo $w_0$ (Local Minima):</strong> Khởi tạo $w_0$ ở sườn bên phải (Slide 7) hoặc phía trên-phải (Slide 9d) khiến GD tụt vào <em>cực tiểu địa phương nông</em> dù bước học $\eta = 0.125$ rất ổn định.</li>
                <li><strong>Bẫy 2 — Cao nguyên phẳng &amp; Điểm yên ngựa (Saddle / Plateau):</strong> Tại vùng đồng bằng phẳng hoặc gần yên ngựa (mép trên/dưới Slide 9d), $\|\nabla\mathscr{L}\| \approx 0$ khiến bước đi $-\eta\nabla\mathscr{L}$ gần như đóng băng!</li>
                <li><strong>Ghi nhớ quan trọng:</strong> GD tiêu chuẩn chỉ đảm bảo hội tụ tới điểm dừng ($\nabla\mathscr{L} \approx \mathbf{0}$), không phân biệt hố sâu hay hố nông nếu không có khởi tạo tốt hoặc động lượng (Momentum).</li>
              </ul>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "4. Trị riêng Hessian ∇²f, Condition Number κ = λ_max/λ_min & Hình học Zig-Zag",
      slideRange: "Hình học Hessian & Elip dẹt (Lý thuyết Tối ưu)",
      html: String.raw`
        <div class="grid-45-55">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>4.1. Trị riêng Hessian $\nabla^2 f$ &amp; Condition Number $\kappa$</h3>
              <ul>
                <li><strong>Xấp xỉ toàn phương quanh cực tiểu $w^*$:</strong> $f(w) \approx f(w^*) + \frac{1}{2}(w - w^*)^\top H (w - w^*)$ với $H = \nabla^2 f(w^*)$. Khi $f$ vừa $\mu$-lồi mạnh vừa $L$-smooth, mọi trị riêng của $H$ thỏa:
                  $$0 &lt; \mu = \lambda_{\min}(H) \le \lambda_i(H) \le \lambda_{\max}(H) = L \qquad (\mu I \preceq \nabla^2 f(w) \preceq L I)$$
                </li>
                <li><strong>Đường đồng mức Siêu Elip &amp; Condition Number $\kappa$:</strong> Đường đồng mức $f(w)=c$ là siêu elip có độ dài các bán trục tỉ lệ nghịch với $\sqrt{\lambda_i}$. Chỉ số điều kiện đo độ "dẹt" của thung lũng:
                  $$\kappa = \frac{\lambda_{\max}(H)}{\lambda_{\min}(H)} = \frac{L}{\mu} \ge 1 \implies \frac{\text{Trục dài}}{\text{Trục ngắn}} = \sqrt{\frac{\lambda_{\max}}{\lambda_{\min}}} = \sqrt{\kappa}$$
                </li>
              </ul>
            </div>

            <div class="card">
              <h3>4.2. Vì sao GD dao động Zig-Zag khi $\kappa \gg 1$?</h3>
              <ul>
                <li><strong>Bản chất hình học:</strong> $-\nabla f(w)$ vuông góc với tiếp tuyến elip, nên trên sườn hẻm núi dẹt, hướng dốc nhất chĩa ngang qua vách đối diện thay vì chĩa dọc thung lũng về $w^*$.</li>
                <li><strong>Nghịch lý bước học đẳng hướng:</strong> Để không phân kỳ dọc vách dốc nhất $\lambda_{\max}=L$, bắt buộc giữ $\eta &lt; \frac{2}{\lambda_{\max}}$. Trên hàm bậc hai, bước học tối ưu của GD thuần là $\eta^*_{\text{GD}} = \frac{2}{L + \mu}$, cho tỉ lệ co mỗi bước:
                  $$\|w_t - w^*\| \le \left(\frac{\kappa - 1}{\kappa + 1}\right)^t \|w_0 - w^*\| \approx \left(1 - \frac{2}{\kappa}\right)^t \|w_0 - w^*\|$$
                </li>
                <li>Với $\eta \approx \frac{1}{L}$, chiều thoải $\lambda_{\min}=\mu$ chỉ tiến được $\eta\mu = \frac{1}{\kappa}$ (cực nhỏ khi $\kappa$ lớn!), còn chiều $L$ bật qua bật lại $\implies$ <strong>zig-zag</strong> cần $O(\kappa \log(1/\varepsilon))$ bước!</li>
              </ul>
            </div>

            <div class="callout callout-intuition" style="flex:1;">
              <span class="callout-title">💡 Trực giác "Dành cho người học chậm": Dò đường trong hẻm núi hẹp</span>
              <p>Hãy tưởng tượng một hẻm núi dài và dẹt: thành vách hai bên dựng đứng ($\lambda_{\max}=L$ rất lớn), lòng suối thoải dần về hồ ($\lambda_{\min}=\mu$ rất nhỏ). Vì GD dùng chiếc chén tròn $\frac{1}{2\eta}\|w-w_0\|^2$ (bước đều mọi hướng), bạn buộc phải bước ngắn ($\eta &lt; 2/\lambda_{\max}$) để khỏi văng lên vách bên kia. Kết quả là mỗi bước chỉ nhảy qua nhảy lại hai bên bờ suối mà tiến về hồ rất chậm!</p>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card" style="flex:1; justify-content:space-between;">
              <h3>4.3. Sơ đồ Hình học Elip dẹt ($\kappa = \lambda_{\max}/\lambda_{\min} \gg 1$) &amp; Quỹ đạo Zig-Zag</h3>
              <figure class="slide-fig" style="flex:1; padding:4px;">
                <svg viewBox="0 0 360 250" width="100%" style="max-height:132mm; background:#f8fafc; border-radius:4px;" aria-label="Hình học Well-conditioned vs Ill-conditioned và quỹ đạo Zig-Zag">
                  <!-- Khung trên: Well-conditioned -->
                  <rect x="8" y="6" width="344" height="96" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
                  <text x="16" y="21" font-size="9.5" font-weight="bold" fill="#0f766e">1) Well-conditioned (κ = λ_max / λ_min ≈ 1): Đường đồng mức tròn</text>
                  <circle cx="96" cy="59" r="34" fill="none" stroke="#94a3b8" stroke-width="1.1"/>
                  <circle cx="96" cy="59" r="22" fill="none" stroke="#94a3b8" stroke-width="1.1"/>
                  <circle cx="96" cy="59" r="10" fill="none" stroke="#94a3b8" stroke-width="1.1"/>
                  <circle cx="96" cy="59" r="3.2" fill="#dc2626"/>
                  <text x="102" y="63" font-size="9" font-weight="bold" fill="#dc2626">w*</text>
                  <polyline points="56,34 73,45 85,52 96,59" fill="none" stroke="#1d4ed8" stroke-width="2.2"/>
                  <circle cx="56" cy="34" r="3" fill="#1d4ed8"/>
                  <circle cx="73" cy="45" r="2.6" fill="#1d4ed8"/>
                  <circle cx="85" cy="52" r="2.6" fill="#1d4ed8"/>
                  <text x="41" y="30" font-size="9" fill="#1d4ed8" font-weight="bold">w₀</text>
                  <text x="156" y="44" font-size="9" fill="#334155">• Độ cong các chiều xấp xỉ nhau (λ_max ≈ λ_min)</text>
                  <text x="156" y="60" font-size="9" fill="#334155">• Chén đẳng hướng (1/2η)||w−w₀||² khớp Hessian</text>
                  <text x="156" y="76" font-size="9" fill="#0f766e" font-weight="bold">• −∇f chỉ thẳng tâm w* → hội tụ thẳng, không zig-zag</text>

                  <!-- Khung dưới: Ill-conditioned -->
                  <rect x="8" y="109" width="344" height="135" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
                  <text x="16" y="125" font-size="9.5" font-weight="bold" fill="#b91c1c">2) Ill-conditioned (κ = λ_max / λ_min ≫ 1): Elip dẹt → GD dao động Zig-Zag</text>
                  <ellipse cx="180" cy="176" rx="142" ry="38" fill="none" stroke="#94a3b8" stroke-width="1.1"/>
                  <ellipse cx="180" cy="176" rx="98" ry="25" fill="none" stroke="#94a3b8" stroke-width="1.1"/>
                  <ellipse cx="180" cy="176" rx="50" ry="12" fill="none" stroke="#94a3b8" stroke-width="1.1"/>
                  <circle cx="180" cy="176" r="3.4" fill="#dc2626"/>
                  <text x="186" y="180" font-size="9" font-weight="bold" fill="#dc2626">w*</text>
                  <text x="242" y="148" font-size="8.8" fill="#475569">Trục thoải: μ = λ_min</text>
                  <text x="230" y="234" font-size="8.8" fill="#b91c1c">Vách dốc: L = λ_max (η &lt; 2/L)</text>
                  <polyline points="55,152 69,198 88,156 108,193 128,162 147,187 165,170 180,176" fill="none" stroke="#1d4ed8" stroke-width="2.2"/>
                  <circle cx="55" cy="152" r="3" fill="#1d4ed8"/>
                  <circle cx="69" cy="198" r="2.5" fill="#1d4ed8"/>
                  <circle cx="88" cy="156" r="2.5" fill="#1d4ed8"/>
                  <circle cx="108" cy="193" r="2.5" fill="#1d4ed8"/>
                  <circle cx="128" cy="162" r="2.5" fill="#1d4ed8"/>
                  <circle cx="147" cy="187" r="2.5" fill="#1d4ed8"/>
                  <text x="39" y="148" font-size="9" fill="#1d4ed8" font-weight="bold">w₀</text>
                  <path d="M 55,152 Q 86,184 180,176" fill="none" stroke="#10b981" stroke-width="2.4" stroke-dasharray="5,3"/>
                  <text x="16" y="234" font-size="8.8" fill="#1d4ed8" font-weight="bold">— GD thường: Zig-zag</text>
                  <text x="115" y="234" font-size="8.8" fill="#0f766e" font-weight="bold">--- Momentum: Mượt</text>
                </svg>
                <figcaption>Tỉ lệ bán trục elip $\sqrt{\lambda_{\max}/\lambda_{\min}} = \sqrt{\kappa}$: khi $\kappa \gg 1$, GD bị khóa $\eta &lt; 2/\lambda_{\max}$ nên bật qua lại hai vách dốc, tiến cực chậm dọc thung lũng $\lambda_{\min}$.</figcaption>
              </figure>
            </div>

            <div class="card">
              <h3>4.4. Tóm tắt Tác động của Condition Number $\kappa$ lên Tốc độ Hội tụ</h3>
              <table class="compact-table">
                <thead>
                  <tr><th style="width:24%;">Chế độ</th><th style="width:36%;">Bước học GD tối ưu</th><th style="width:40%;">Hệ số co &amp; Độ phức tạp lặp</th></tr>
                </thead>
                <tbody>
                  <tr><td><strong>$\kappa \approx 1$</strong></td><td>$\eta^* = \frac{2}{L+\mu} \approx \frac{1}{L}$</td><td>$\frac{\kappa - 1}{\kappa + 1} \approx 0 \implies$ hội tụ sau vài bước</td></tr>
                  <tr><td><strong>$\kappa \gg 1$</strong></td><td>$\eta^* = \frac{2}{L+\mu} &lt; \frac{2}{\lambda_{\max}}$</td><td>$1 - \frac{2}{\kappa} \implies$ tốn $O(\kappa \log\frac{1}{\varepsilon})$ bước zig-zag</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "5. Momentum Optimal Damping, Khắc phục Elip dẹt & Chốt Đề thi UIT (Câu 6, 24–30)",
      slideRange: "Momentum Damping, Adaptive Methods & Đề thi UIT",
      html: String.raw`
        <div class="grid-45-55">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>5.1. Momentum &amp; Tắt dần Tối ưu (Optimal Damping — Polyak Heavy-Ball)</h3>
              <p>Thêm vận tốc tích lũy $\boldsymbol{v}_t$ giúp <strong>triệt tiêu dao động ngang</strong> đổi dấu liên tục dọc vách $\lambda_{\max}=L$ và <strong>cộng dồn gia tốc</strong> dọc đáy thung lũng $\lambda_{\min}=\mu$:</p>
              <div class="formula-box">
                $$\boldsymbol{v}_t = \beta\boldsymbol{v}_{t-1} + (1-\beta)\boldsymbol{g}_t \quad (\text{hoặc } \beta\boldsymbol{v}_{t-1} + \boldsymbol{g}_t), \qquad \boldsymbol{w}_{t+1} = \boldsymbol{w}_t - \eta\boldsymbol{v}_t$$
              </div>
              <ul>
                <li><strong>Tham số Tắt dần Tối ưu (Optimal Damping trên hàm toàn phương $\mu I \preceq H \preceq L I$):</strong>
                  $$\eta_{\text{opt}} = \left(\frac{2}{\sqrt{L} + \sqrt{\mu}}\right)^2, \qquad \beta_{\text{opt}} = \left(\frac{\sqrt{\kappa} - 1}{\sqrt{\kappa} + 1}\right)^2 \quad \text{với } \kappa = \frac{L}{\mu}$$
                </li>
                <li><strong>Cú nhảy tốc độ $O(\kappa) \to O(\sqrt{\kappa})$:</strong> Hệ số co giảm từ $\frac{\kappa-1}{\kappa+1}$ xuống $\frac{\sqrt{\kappa}-1}{\sqrt{\kappa}+1} \approx 1 - \frac{2}{\sqrt{\kappa}}$. Ví dụ $\kappa = 100$: GD mất $\sim 100$ bước/chu kỳ giảm $e$, còn Momentum tắt dần tối ưu chỉ mất $\sim 10$ bước!</li>
              </ul>
            </div>

            <div class="card">
              <h3>5.2. Cơ chế Nắn Elip dẹt Thành Tròn (RMSProp, NGD, CW-NGD, Adam)</h3>
              <table class="compact-table">
                <thead>
                  <tr><th style="width:24%;">Thuật toán</th><th style="width:76%;">Cách xử lý độ cong không đều ($\kappa \gg 1$)</th></tr>
                </thead>
                <tbody>
                  <tr><td><strong>Momentum</strong></td><td>Trung bình trượt $\boldsymbol{v}_t$: triệt tiêu thành phần zig-zag ngược dấu, tăng tốc chiều nhất quán.</td></tr>
                  <tr><td><strong>RMSProp</strong></td><td>Chia theo từng chiều cho $\sqrt{\boldsymbol{s}_t + \varepsilon}$: chiều dốc $L$ bị hãm lại, chiều thoải $\mu$ được phóng to $\equiv$ <em>nắn elip dẹt thành tròn</em>!</td></tr>
                  <tr><td><strong>NGD / CW-NGD</strong></td><td>NGD chuẩn hóa $\boldsymbol{g}_t/\|\boldsymbol{g}_t\|_2$ (cùng độ lớn bước $\eta$); CW-NGD chuẩn hóa từng chiều ($\operatorname{sign}$).</td></tr>
                  <tr><td><strong>Adam</strong></td><td>Kết hợp Momentum ($\boldsymbol{m}_t$) + RMSProp ($\boldsymbol{v}_t$) + hiệu chỉnh độ lệch: giữ độ lớn gradient &amp; bước học thích nghi.</td></tr>
                </tbody>
              </table>
            </div>

            <div class="callout callout-intuition" style="flex:1;">
              <span class="callout-title">💡 Trực giác "Dành cho người học chậm": Con lắc có giảm chấn (Optimal Damping)</span>
              <p>Nếu $\beta$ quá nhỏ, viên bi mất quán tính và vẫn zig-zag; nếu $\beta$ quá gần $1$, viên bi nặng quán tính quá mức sẽ lắc vòng quanh đáy mãi không dừng (under-damped). Giá trị $\beta_{\text{opt}} = \left(\frac{\sqrt{\kappa}-1}{\sqrt{\kappa}+1}\right)^2$ là điểm <em>giảm chấn tới hạn (critically damped)</em>: dập tắt dao động nhanh nhất ngay khi vừa chạm đáy!</p>
            </div>
          </div>

          <div class="callout callout-exam" style="display:flex; flex-direction:column; justify-content:space-between; gap:6px; padding:10px 12px;">
            <div>
              <span class="callout-title" style="font-size:10.4pt; margin-bottom:4px;">🎯 CHỐT NHANH ĐỀ THI CAO HỌC UIT — CÂU 6 &amp; CÂU 24–30</span>
              <ul style="padding-left:16px; display:flex; flex-direction:column; gap:6px; font-size:9.3pt; line-height:1.38;">
                <li><strong>Câu 6 (Đáp án C):</strong> Với $J(\boldsymbol{\theta}) = \frac{1}{2n}\|X\boldsymbol{\theta} - \boldsymbol{y}\|^2$, gradient là $\frac{1}{n}X^T(X\boldsymbol{\theta}-\boldsymbol{y})$ $\implies$ Hessian là $\nabla^2 J = \frac{1}{n}X^T X$ (hằng số nửa xác định dương; $\kappa(J) = \lambda_{\max}(X^T X)/\lambda_{\min}(X^T X)$).</li>
                <li><strong>Câu 24 (Đáp án A):</strong> $\boldsymbol{w}_{t+1} = \boldsymbol{w}_t - \eta\boldsymbol{g}_t$ là thuật toán <strong>Gradient Descent (GD)</strong> chuẩn.</li>
                <li><strong>Câu 25 (Đáp án B — GD với Momentum):</strong> $\boldsymbol{v}_t = \beta\boldsymbol{v}_{t-1} + (1-\beta)\boldsymbol{g}_t$, $\boldsymbol{w}_{t+1} = \boldsymbol{w}_t - \eta\boldsymbol{v}_t$. <em>Khắc phục zig-zag:</em> thành phần dao động ngang đổi dấu liên tục nên tự triệt tiêu khi lấy trung bình trượt, còn thành phần dọc thung lũng cộng dồn tăng tốc.</li>
                <li><strong>Câu 26 (Đáp án C — RMSProp):</strong> $\boldsymbol{s}_t = \beta\boldsymbol{s}_{t-1} + (1-\beta)\boldsymbol{g}_t^2$, $\boldsymbol{w}_{t+1} = \boldsymbol{w}_t - \frac{\eta}{\sqrt{\boldsymbol{s}_t+\varepsilon}}\odot\boldsymbol{g}_t$. <em>Khắc phục elip dẹt:</em> chia cho $\sqrt{\boldsymbol{s}_t}$ giảm bước ở chiều $L$ lớn và tăng bước ở chiều $\mu$ nhỏ.</li>
                <li><strong>Câu 27 (Đáp án B):</strong> <strong>NGD</strong> chuẩn hóa $\frac{\boldsymbol{g}_t}{\|\boldsymbol{g}_t\|_2}$ giúp mọi bước cập nhật có cùng độ lớn, tránh gradient quá nhỏ (vùng phẳng) hoặc quá lớn (vách dốc).</li>
                <li><strong>Câu 28 (Đáp án D):</strong> Khác biệt cốt lõi: <strong>NGD</strong> chuẩn hóa bằng chuẩn $\ell_2$ toàn vector; <strong>CW-NGD</strong> chuẩn hóa từng chiều tham số độc lập.</li>
                <li><strong>Câu 29 (Đáp án A):</strong> Bản chất <strong>CW-NGD</strong> tạo bước cập nhật hằng số theo từng chiều độc lập, chỉ giữ lại dấu của gradient (tương đương SignGD).</li>
                <li><strong>Câu 30 (Đáp án B):</strong> <strong>Adam</strong> vượt trội NGD vì vừa giữ được thông tin độ lớn gradient vừa điều chỉnh tốc độ học thích nghi theo từng chiều.</li>
              </ul>
            </div>

            <div class="formula-box" style="margin-top:4px; background:#ffffff; border-color:#f59e0b; border-left-color:#d97706;">
              <p style="font-size:9.1pt; color:#78350f;"><strong>Mẹo nhớ nhanh công thức 3 bước:</strong> <strong>GD</strong> dùng $\boldsymbol{g}_t$; <strong>Momentum</strong> dùng $\boldsymbol{v}_t$ (bậc 1 của $\boldsymbol{g}_t$); <strong>RMSProp</strong> chia cho $\sqrt{\boldsymbol{s}_t+\varepsilon}$ (bậc 2 của $\boldsymbol{g}_t^2$); <strong>Adam</strong> ghép cả hai!</p>
            </div>
          </div>
        </div>
      `
    }
  ]
});
