window.ML_MODULES.push({
  id: "s19_concept_reviews",
  order: 19,
  code: "MOD 19 · REVIEW",
  title: "Concept Reviews & Bảng Tra Cứu Nhanh Toàn Môn (Cheat Sheet)",
  sourceFile: "Concept_Reviews.pdf",
  examRef: "Tổng ôn Câu 1–40",
  sheets: [
    {
      title: "1. Tổng ôn Đối ngẫu Dữ liệu (Concept Reviews) & Sơ đồ Kết nối 8 Mảng Kiến thức Toàn Môn",
      slideRange: "Slide 1–24 · Bức tranh tổng thể Mod 01–18",
      html: String.raw`
        <div style="display:flex; flex-direction:column; gap:5px; height:100%;">
          <div class="grid-60-40" style="flex:1;">
            <div style="display:flex; flex-direction:column; gap:5px;">
              <div class="card">
                <h3>1.1. Tính Đối ngẫu của Ma trận Dữ liệu $\mathbf{X} \in \mathbb{R}^{n \times p}$ (Slide 1–24)</h3>
                <ul>
                  <li><strong>Hai góc nhìn song song trên cùng một bảng dữ liệu $\mathbf{X}$ ($n$ mẫu $\times$ $p$ đặc trưng):</strong>
                    <br/>• <strong>Đám mây Cá thể — Cloud of Individuals trong $\mathbb{R}^p$ (Slide 10):</strong> Mỗi <em>hàng</em> $\mathbf{x}_i \in \mathbb{R}^p$ là một điểm dữ liệu. Phép <strong>quy tâm (Centering)</strong> dịch gốc tọa độ về trọng tâm $\mathbf{g} = \bar{\mathbf{x}}$ qua biến đổi $\mathbf{x}_i - \mathbf{g}$ (chỉ dời trục, bảo toàn hình dạng đám mây). Đây là nền tảng hình học của <strong>PCA</strong>, <strong>LDA / QDA / CDA</strong> và khoảng cách Mahalanobis.
                    <br/>• <strong>Đám mây Biến số — Cloud of Variables trong $\mathbb{R}^n$ (Slide 20):</strong> Mỗi <em>cột</em> biến $\mathbf{x}, \mathbf{y} \in \mathbb{R}^n$ là một vector trong không gian mẫu $n$ chiều. Xấp xỉ $\mathbf{y}$ bằng $\hat{\mathbf{y}} = b\mathbf{x}$ (hay $\mathbf{X}\boldsymbol{\theta}$) chính là <strong>phép chiếu trực giao</strong> $\mathbf{y}$ lên không gian con $\operatorname{span}(\mathbf{X})$ sao cho $\min_b \|\mathbf{y} - b\mathbf{x}\|^2$ đạt cực tiểu. Đây là gốc rễ của <strong>Hồi quy Tuyến tính &amp; Normal Equation</strong>.</li>
                  <li><strong>Cầu nối đại số:</strong> Khi $\mathbf{X}$ đã quy tâm, $\mathbf{X}^\top\mathbf{X}$ (trong $\mathbb{R}^{p\times p}$) cho hiệp phương sai biến (PCA/Regression), còn $\mathbf{X}\mathbf{X}^\top$ (trong $\mathbb{R}^{n\times n}$) cho tương đồng giữa các cá thể — giải thích vì sao số chiều trích xuất tối đa của PCA bị chặn bởi $\min(n, p)$.</li>
                </ul>
              </div>

              <div class="callout callout-intuition" style="flex:1;">
                <span class="callout-title">💡 Trực giác "Dành cho người học chậm": Nhìn bảng Excel theo Hàng vs. theo Cột</span>
                Một bảng dữ liệu $n$ sinh viên $\times$ $p$ môn học luôn có 2 cách đọc: <strong>nhìn theo hàng</strong> là so xem 2 sinh viên đứng gần hay xa nhau (PCA, Phân cụm, LDA/QDA trong $\mathbb{R}^p$); <strong>nhìn theo cột</strong> là chiếu cột điểm <em>Đầu ra</em> $\mathbf{y}$ lên mặt phẳng tạo bởi các cột <em>Đặc trưng</em> để dự đoán điểm số với sai số vuông góc ngắn nhất (Hồi quy $\min \|\mathbf{y} - \mathbf{X}\boldsymbol{\theta}\|^2$ trong $\mathbb{R}^n$).
              </div>
            </div>

            <div style="display:flex; flex-direction:column; gap:4px;">
              <figure class="slide-fig" style="padding:3px;">
                <img src="assets/slides/s19_concept_reviews_p002.png" alt="Slide 2: Nguồn tài liệu Concept Reviews - Duality" style="max-height:24mm;" />
                <figcaption>Slide 2: Tài liệu tham chiếu <em>All Models Are Wrong: Concepts of Statistical Learning (Duality)</em>.</figcaption>
              </figure>
              <div class="grid-2" style="gap:5px; flex:1;">
                <figure class="slide-fig" style="padding:3px; justify-content:space-between;">
                  <img src="assets/slides/s19_concept_reviews_p010.png" alt="Slide 10: Cloud of Individuals - Centered Data" style="max-height:46mm;" />
                  <figcaption>Slide 10: <strong>Đám mây Cá thể ($\mathbb{R}^p$)</strong> — Dời gốc về trọng tâm $\mathbf{g}$: $\mathbf{x}_i - \mathbf{g}$.</figcaption>
                </figure>
                <figure class="slide-fig" style="padding:3px; justify-content:space-between;">
                  <img src="assets/slides/s19_concept_reviews_p020.png" alt="Slide 20: Cloud of Variables - Orthogonal Projections" style="max-height:46mm;" />
                  <figcaption>Slide 20: <strong>Đám mây Biến số ($\mathbb{R}^n$)</strong> — Chiếu trực giao $\hat{\mathbf{y}}=b\mathbf{x}$ tối thiểu $\|\mathbf{y}-b\mathbf{x}\|^2$.</figcaption>
                </figure>
              </div>
            </div>
          </div>

          <div class="card" style="padding:6px 8px;">
            <h3>1.2. Sơ đồ Kết nối Toàn bộ 8 Mảng Kiến thức Cốt lõi của Môn học (Mod 01–19 $\leftrightarrow$ Câu 1–40)</h3>
            <div style="display:grid; grid-template-columns:repeat(4, 1fr); gap:5px; font-size:7.6pt;">
              <div style="background:#eff6ff; border:1px solid #93c5fd; border-radius:7px; padding:4px 6px;">
                <div style="font-weight:800; color:#1d4ed8;">① Nền tảng &amp; Đối ngẫu Dữ liệu</div>
                <div style="color:#334155;"><strong>Mod 01, 19:</strong> Ma trận $\mathbf{X}\in\mathbb{R}^{n\times p}$, quy tâm $\mathbf{x}_i-\mathbf{g}$, chiếu trực giao $\mathbb{R}^n$ &amp; khung Supervised/Unsupervised/RL.</div>
              </div>
              <div style="background:#ecfeff; border:1px solid #67e8f9; border-radius:7px; padding:4px 6px;">
                <div style="font-weight:800; color:#0e7490;">② Giảm chiều PCA (Câu 1–4)</div>
                <div style="color:#334155;"><strong>Mod 02:</strong> Tối đa phương sai $\text{PC1}$, số chiều $\le \min(n,d)$, giữ đủ PC khôi phục $100\%$ dữ liệu gốc.</div>
              </div>
              <div style="background:#f0fdf4; border:1px solid #86efac; border-radius:7px; padding:4px 6px;">
                <div style="font-weight:800; color:#15803d;">③ Hồi quy &amp; MLE (Câu 5–9)</div>
                <div style="color:#334155;"><strong>Mod 03–05:</strong> Normal Eq $(X^\top X)^{-1}X^\top\boldsymbol{y}$, Hessian $\frac{1}{n}X^\top X$, thêm đặc trưng đa thức $\boldsymbol{\Phi}$ trị underfitting.</div>
              </div>
              <div style="background:#fffbeb; border:1px solid #fcd34d; border-radius:7px; padding:4px 6px;">
                <div style="font-weight:800; color:#b45309;">④ Tổng quát hóa &amp; Val (Câu 10–15)</div>
                <div style="color:#334155;"><strong>Mod 06–07:</strong> $\text{MSE}=\text{Bias}^2+\text{Var}+\sigma^2$; $L_2$ tăng Bias giảm Var; chọn mô hình trên <strong>Validation</strong> (cấm Test).</div>
              </div>
              <div style="background:#faf5ff; border:1px solid #d8b4fe; border-radius:7px; padding:4px 6px;">
                <div style="font-weight:800; color:#7e22ce;">⑤ Phân lớp Biệt thức (Câu 16–20)</div>
                <div style="color:#334155;"><strong>Mod 08–09:</strong> GNB (elip thẳng), LDA (biên thẳng, chung $\boldsymbol{\Sigma}$), QDA (biên cong, $\boldsymbol{\Sigma}_k$ riêng, dễ overfit nhất).</div>
              </div>
              <div style="background:#fdf2f8; border:1px solid #f9a8d4; border-radius:7px; padding:4px 6px;">
                <div style="font-weight:800; color:#be185d;">⑥ Logistic, Softmax &amp; NN (Câu 21–23, 38)</div>
                <div style="color:#334155;"><strong>Mod 10–14:</strong> BCE / Categorical CE, đếm tham số MLP (cộng $+1$ bias), Perceptron cổng Boolean (<code>AND</code>).</div>
              </div>
              <div style="background:#fff7ed; border:1px solid #fdba74; border-radius:7px; padding:4px 6px;">
                <div style="font-weight:800; color:#c2410c;">⑦ Tối ưu Bậc nhất (Câu 24–30)</div>
                <div style="color:#334155;"><strong>Mod 15–16:</strong> GD $\to$ Momentum ($\boldsymbol{v}_t$) $\to$ NGD ($\ell_2$) vs CW-NGD ($\operatorname{sign}$) $\to$ RMSProp ($\boldsymbol{s}_t$) $\to$ Adam (giữ độ lớn + thích nghi).</div>
              </div>
              <div style="background:#fef2f2; border:1px solid #fca5a5; border-radius:7px; padding:4px 6px;">
                <div style="font-weight:800; color:#b91c1c;">⑧ Học tăng cường RL (Câu 31–37)</div>
                <div style="color:#334155;"><strong>Mod 17–18:</strong> Bellman $V^\pi, Q^\pi, V^*, Q^*$; Value/Policy Iteration; tính tay MC &amp; TD; mở rộng DQN, Actor–Critic.</div>
              </div>
            </div>
            <div style="margin-top:4px; font-size:7.6pt; color:#475569; text-align:center; background:#f1f5f9; border-radius:5px; padding:2.5px 6px;">
              <strong>Mạch suy luận xuyên suốt:</strong> ① Biểu diễn $\mathbf{X}$ ($\mathbb{R}^p$ / $\mathbb{R}^n$) $\longrightarrow$ ② Nén chiều (PCA) &amp; ③ Khớp hàm (Regression) $\longrightarrow$ ④ Kiểm soát $\text{Bias}^2+\text{Var}$ qua Validation &amp; Regularization $\longrightarrow$ ⑤⑥ Phân lớp Sinh/Phân biệt &amp; Mạng Nơ-ron $\longrightarrow$ ⑦ Giải tối ưu bằng GD/Momentum/Adam $\longrightarrow$ ⑧ Ra quyết định tuần tự (RL).
            </div>
          </div>
        </div>
      `
    },
    {
      title: "2. BẢNG TRA CỨU NHANH ĐỀ THI & CÔNG THỨC PHÒNG THI (CÂU 1–38 & DỰ KIẾN 39–40)",
      slideRange: "Cheat Sheet Toàn môn · Lật trang cuối tra ngay",
      html: String.raw`
        <div style="display:flex; flex-direction:column; gap:4px; height:100%;">
          <div class="grid-2" style="gap:6px; flex:1;">
            <table class="compact-table" style="font-size:7.1pt; line-height:1.22;">
              <thead>
                <tr>
                  <th style="width:9%;">Câu</th>
                  <th style="width:27%;">Chủ đề / Từ khóa</th>
                  <th style="width:54%;">Công thức / Mấu chốt Tra cứu Nhanh</th>
                  <th style="width:10%; text-align:center;">Đ/A</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>C1</strong></td>
                  <td>Mục tiêu chính PCA</td>
                  <td>Giảm chiều dữ liệu, giữ lại thông tin quan trọng nhất.</td>
                  <td style="text-align:center;"><strong>B</strong></td>
                </tr>
                <tr>
                  <td><strong>C2</strong></td>
                  <td>Thành phần chính PC1</td>
                  <td>Vector hướng theo phương có <strong>phương sai lớn nhất</strong>.</td>
                  <td style="text-align:center;"><strong>E</strong></td>
                </tr>
                <tr>
                  <td><strong>C3</strong></td>
                  <td>Số PC tối đa ($n\times d$)</td>
                  <td>$\min(n, d)$ (bị chặn bởi hạng tối đa của ma trận $X$).</td>
                  <td style="text-align:center;"><strong>D</strong></td>
                </tr>
                <tr>
                  <td><strong>C4</strong></td>
                  <td>Giữ lại tất cả PC</td>
                  <td>Giữ nguyên hoàn toàn thông tin, khôi phục được dữ liệu gốc.</td>
                  <td style="text-align:center;"><strong>D</strong></td>
                </tr>
                <tr>
                  <td><strong>C5</strong></td>
                  <td>Normal Equation</td>
                  <td>$\min\frac{1}{2n}\|X\boldsymbol{\theta}-\boldsymbol{y}\|^2 \Rightarrow \boldsymbol{\theta}^*=(X^\top X)^{-1}X^\top\boldsymbol{y}$.</td>
                  <td style="text-align:center;"><strong>A</strong></td>
                </tr>
                <tr>
                  <td><strong>C6</strong></td>
                  <td>Hessian Linear Reg</td>
                  <td>$\nabla^2 J(\boldsymbol{\theta}) = \frac{1}{n}X^\top X$ (ma trận $d\times d$ nửa xác định dương).</td>
                  <td style="text-align:center;"><strong>C</strong></td>
                </tr>
                <tr>
                  <td><strong>C7</strong></td>
                  <td>Trị Underfitting</td>
                  <td>Thêm đặc trưng đa thức ($x^2, x^3\dots$) dùng Polynomial Reg.</td>
                  <td style="text-align:center;"><strong>B</strong></td>
                </tr>
                <tr>
                  <td><strong>C8</strong></td>
                  <td>Linear vs Poly Reg</td>
                  <td><strong>Phi tuyến</strong> theo đầu vào $x$, nhưng <strong>tuyến tính</strong> theo $\boldsymbol{\theta}$.</td>
                  <td style="text-align:center;"><strong>D</strong></td>
                </tr>
                <tr>
                  <td><strong>C9</strong></td>
                  <td>Gradient Poly Reg</td>
                  <td>$\nabla_{\boldsymbol{\theta}} J = \boldsymbol{\Phi}^\top(\boldsymbol{\Phi}\boldsymbol{\theta}-\boldsymbol{y})$ (design matrix $\boldsymbol{\Phi}$).</td>
                  <td style="text-align:center;"><strong>B</strong></td>
                </tr>
                <tr>
                  <td><strong>C10</strong></td>
                  <td>Định nghĩa $Bias_D$</td>
                  <td>$\mathbb{E}_D[\hat{f}(\boldsymbol{x};D)] - f(\boldsymbol{x})$ (không có bình phương).</td>
                  <td style="text-align:center;"><strong>C</strong></td>
                </tr>
                <tr>
                  <td><strong>C11</strong></td>
                  <td>Định nghĩa $Variance_D$</td>
                  <td>$\mathbb{E}_D\big[(\mathbb{E}_D[\hat{f}(\boldsymbol{x};D)] - \hat{f}(\boldsymbol{x};D))^2\big]$.</td>
                  <td style="text-align:center;"><strong>A</strong></td>
                </tr>
                <tr>
                  <td><strong>C12</strong></td>
                  <td>Nhiễu bất khả giảm $\sigma^2$</td>
                  <td>$\mathbb{E}_y[(y - f(\boldsymbol{x}))^2]$ (phương sai nhiễu $\varepsilon$).</td>
                  <td style="text-align:center;"><strong>D</strong></td>
                </tr>
                <tr>
                  <td><strong>C13</strong></td>
                  <td>Tác động $L_2$ Reg</td>
                  <td>Thu nhỏ trọng số $\Rightarrow$ <strong>Tăng Bias, Giảm Variance</strong>.</td>
                  <td style="text-align:center;"><strong>C</strong></td>
                </tr>
                <tr>
                  <td><strong>C14</strong></td>
                  <td>Chọn độ phức tạp</td>
                  <td>Dùng Regularization (B) + chọn trên <strong>Validation</strong> (C) — <em>cấm Test</em>!</td>
                  <td style="text-align:center;"><strong>E</strong></td>
                </tr>
                <tr>
                  <td><strong>C15</strong></td>
                  <td>Thêm nhiều đặc trưng</td>
                  <td>Bias giảm, nhưng Variance có thể tăng (dễ overfit).</td>
                  <td style="text-align:center;"><strong>C</strong></td>
                </tr>
                <tr>
                  <td><strong>C16</strong></td>
                  <td>Hình contour 1 (C16)</td>
                  <td>Elip trục <strong>đứng/ngang</strong> ($\boldsymbol{\Sigma}_k$ chéo), biên cong nhẹ $\to$ <strong>GNB</strong>.</td>
                  <td style="text-align:center;"><strong>A</strong></td>
                </tr>
                <tr>
                  <td><strong>C17</strong></td>
                  <td>Hình contour 2 (C17)</td>
                  <td>Đường tròn đồng tâm, biên <strong>3 tia thẳng</strong> $\to$ <strong>LDA</strong>.</td>
                  <td style="text-align:center;"><strong>C</strong></td>
                </tr>
                <tr>
                  <td><strong>C18</strong></td>
                  <td>Hình contour 3 (C18)</td>
                  <td>Elip <strong>xoay nghiêng</strong> khác nhau, biên bậc 2 cong rõ $\to$ <strong>QDA</strong>.</td>
                  <td style="text-align:center;"><strong>B</strong></td>
                </tr>
                <tr>
                  <td><strong>C19</strong></td>
                  <td>Ưu điểm QDA vs LDA</td>
                  <td>Biên phi tuyến nhờ mỗi lớp có ma trận $\boldsymbol{\Sigma}_k$ riêng.</td>
                  <td style="text-align:center;"><strong>C</strong></td>
                </tr>
              </tbody>
            </table>

            <table class="compact-table" style="font-size:7.1pt; line-height:1.22;">
              <thead>
                <tr>
                  <th style="width:9%;">Câu</th>
                  <th style="width:27%;">Chủ đề / Từ khóa</th>
                  <th style="width:54%;">Công thức / Mấu chốt Tra cứu Nhanh</th>
                  <th style="width:10%; text-align:center;">Đ/A</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>C20</strong></td>
                  <td>Overfit nhất ($N$ nhỏ)</td>
                  <td><strong>QDA</strong> vì ước lượng nhiều tham số nhất ($O(Kd^2)$ cho $K$ ma trận $\boldsymbol{\Sigma}_k$).</td>
                  <td style="text-align:center;"><strong>A</strong></td>
                </tr>
                <tr>
                  <td><strong>C21</strong></td>
                  <td>Loss Logistic Reg</td>
                  <td>$-\log\prod a_i^{y_i}(1-a_i)^{1-y_i}$ (C) &amp; $-\sum[y_i\log a_i + (1-y_i)\log(1-a_i)]$ (D).</td>
                  <td style="text-align:center;"><strong>G</strong></td>
                </tr>
                <tr>
                  <td><strong>C22</strong></td>
                  <td>Loss Softmax Reg</td>
                  <td>$L = -\sum_{i=1}^N\sum_{k=1}^C y_k^{(i)}\log(a_k^{(i)})$ (nhãn one-hot).</td>
                  <td style="text-align:center;"><strong>A</strong></td>
                </tr>
                <tr>
                  <td><strong>C23</strong></td>
                  <td>Số tham số CIFAR-10</td>
                  <td>$(3072+1)\cdot 20 + (20+1)\cdot 10 + (10+1)\cdot 10 = \mathbf{61780}$.</td>
                  <td style="text-align:center;"><strong>B</strong></td>
                </tr>
                <tr>
                  <td><strong>C24</strong></td>
                  <td>Công thức GD chuẩn</td>
                  <td>$\boldsymbol{w}_{t+1} = \boldsymbol{w}_t - \eta\boldsymbol{g}_t$.</td>
                  <td style="text-align:center;"><strong>A</strong></td>
                </tr>
                <tr>
                  <td><strong>C25</strong></td>
                  <td>GD + Momentum</td>
                  <td>$\boldsymbol{v}_t=\beta\boldsymbol{v}_{t-1}+(1-\beta)\boldsymbol{g}_t,\;\boldsymbol{w}_{t+1}=\boldsymbol{w}_t-\eta\boldsymbol{v}_t$.</td>
                  <td style="text-align:center;"><strong>B</strong></td>
                </tr>
                <tr>
                  <td><strong>C26</strong></td>
                  <td>Công thức RMSProp</td>
                  <td>$\boldsymbol{s}_t=\beta\boldsymbol{s}_{t-1}+(1-\beta)\boldsymbol{g}_t^2,\;\boldsymbol{w}_{t+1}=\boldsymbol{w}_t-\frac{\eta}{\sqrt{\boldsymbol{s}_t+\varepsilon}}\odot\boldsymbol{g}_t$.</td>
                  <td style="text-align:center;"><strong>C</strong></td>
                </tr>
                <tr>
                  <td><strong>C27</strong></td>
                  <td>Lý do dùng NGD</td>
                  <td>Bước cập nhật cùng độ lớn ($\eta$), tránh gradient quá nhỏ/lớn.</td>
                  <td style="text-align:center;"><strong>B</strong></td>
                </tr>
                <tr>
                  <td><strong>C28</strong></td>
                  <td>NGD vs CW-NGD</td>
                  <td>NGD chia chuẩn $\ell_2$ toàn vector; CW-NGD chuẩn hóa từng chiều.</td>
                  <td style="text-align:center;"><strong>D</strong></td>
                </tr>
                <tr>
                  <td><strong>C29</strong></td>
                  <td>Bản chất CW-NGD</td>
                  <td>Bước hằng số theo từng chiều độc lập, chỉ giữ dấu ($\operatorname{sign}$).</td>
                  <td style="text-align:center;"><strong>A</strong></td>
                </tr>
                <tr>
                  <td><strong>C30</strong></td>
                  <td>Ưu điểm Adam vs NGD</td>
                  <td>Giữ thông tin độ lớn gradient và chỉnh learning rate thích nghi.</td>
                  <td style="text-align:center;"><strong>B</strong></td>
                </tr>
                <tr>
                  <td><strong>C31</strong></td>
                  <td>Bellman $V^\pi(s)$</td>
                  <td>$\sum_{s'}P(s'|s,\pi(s))[R(s,\pi(s),s')+\gamma V^\pi(s')]$.</td>
                  <td style="text-align:center;"><strong>A</strong></td>
                </tr>
                <tr>
                  <td><strong>C32</strong></td>
                  <td>Bellman $Q^\pi(s,a)$</td>
                  <td>$\sum_{s'}P(s'|s,a)[R(s,a,s')+\gamma V^\pi(s')]$ (chuẩn hơn A thiếu $a'=\pi(s')$).</td>
                  <td style="text-align:center;"><strong>C</strong></td>
                </tr>
                <tr>
                  <td><strong>C33</strong></td>
                  <td>Value Iteration</td>
                  <td>$V_{t+1}(s)\leftarrow\max_a\sum_{s'}P(s'|s,a)[R+\gamma V_t(s')]$ (dùng $V_t$, không $V^*$).</td>
                  <td style="text-align:center;"><strong>D</strong></td>
                </tr>
                <tr>
                  <td><strong>C34</strong></td>
                  <td>Policy Improvement</td>
                  <td>$\pi_{k+1}(s)\leftarrow\operatorname{argmax}_a\sum_{s'}P(s'|s,a)[R+\gamma V^{\pi_k}(s')]$ (đề in nhầm $s$).</td>
                  <td style="text-align:center;"><strong>A</strong></td>
                </tr>
                <tr>
                  <td><strong>C35</strong></td>
                  <td>Monte Carlo ($\gamma=1$)</td>
                  <td>Ep1,2: B=2,C=5,A=8; Ep3: E=-18,C=-15,D=-12; Ep4: E=2,C=5,A=8.</td>
                  <td style="text-align:center;"><strong>8,2,0,-12,-8</strong></td>
                </tr>
                <tr>
                  <td><strong>C36</strong></td>
                  <td>TD ($\gamma=0.9,\alpha=0.2$)</td>
                  <td>B1: $0+0.2(-3+0.9\cdot 4-0)=0.12$; B2: $4+0.2(-3+0.9(-2)-4)=2.24$.</td>
                  <td style="text-align:center;"><strong>0.12; 2.24</strong></td>
                </tr>
                <tr>
                  <td><strong>C37</strong></td>
                  <td>Bellman Optimality</td>
                  <td>$V^*=\max_a Q^*$ (A), $Q^*=\mathbb{E}[R+\gamma V^*]$ (B), $Q^*=\mathbb{E}[R+\gamma\max Q^*]$ (C).</td>
                  <td style="text-align:center;"><strong>F</strong></td>
                </tr>
                <tr>
                  <td><strong>C38</strong></td>
                  <td>Perceptron <code>AND</code> ($b_o=-1.5$)</td>
                  <td>$w_1<1.5,\; w_2<1.5,\; w_1+w_2\ge 1.5 \Rightarrow w_1=1,\; w_2=1$.</td>
                  <td style="text-align:center;"><strong>1; 1</strong></td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="callout callout-exam" style="padding:4px 8px; font-size:7.6pt; display:flex; justify-content:space-between; align-items:center; gap:10px;">
            <div>
              <strong>⚠️ Cảnh báo Bẫy Đáp án Bút chì trên Đề cũ:</strong> Bản đề gốc có đáp án viết tay nhầm ở <strong>C14</strong> (chọn C thiếu B $\to$ đúng <strong>E</strong>), <strong>C16–C18</strong> (đảo GNB/LDA/QDA $\to$ đúng <strong>A–C–B</strong>), <strong>C33</strong> (chọn $V^*$ ở B $\to$ đúng <strong>D</strong> dùng $V_t$).
            </div>
            <div style="white-space:nowrap; border-left:1px dashed #d97706; padding-left:8px;">
              <strong>Dự kiến C39–40 (Thiếu trang 12):</strong> Cổng <code>OR</code> ($w=1, b=-0.5$), <code>NOT</code> ($w=-1, b=0.5$), <code>XOR</code> (cần mạng 2 lớp ẩn, 1 Perceptron không tách được!).
            </div>
          </div>
        </div>
      `
    }
  ]
});
