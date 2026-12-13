window.ML_MODULES.push({
  id: "s19_concept_reviews",
  order: 19,
  code: "MOD 19 · REVIEW",
  title: "Concept Reviews & Bảng Tra Cứu Nhanh Toàn Môn (Cheat Sheet)",
  sourceFile: "Concept_Reviews.pdf",
  examRef: "Tổng ôn Câu 1–40",
  sheets: [
    {
      title: "1. Tổng ôn Đối ngẫu Ma trận Dữ liệu (Duality): Đám mây Cá thể ℝᵖ vs Biến số ℝⁿ",
      slideRange: "Slide 1–24 · Hình học Học Thống kê",
      html: String.raw`
        <div style="display:flex; flex-direction:column; gap:6px; height:100%;">
          <div class="grid-2" style="gap:8px;">
            <figure class="slide-fig">
              <img src="assets/slides/s19_concept_reviews_p010.png" alt="Slide 10: Cloud of Individuals - Centered Data" style="max-height:103mm;" />
              <figcaption>Slide 10: <strong>Đám mây Cá thể ($\mathbb{R}^p$)</strong> — Mỗi hàng $\mathbf{x}_i \in \mathbb{R}^p$ là 1 điểm; phép quy tâm $\mathbf{x}_i - \mathbf{g}$ dời gốc tọa độ về trọng tâm $\mathbf{g} = \bar{\mathbf{x}}$.</figcaption>
            </figure>

            <figure class="slide-fig">
              <img src="assets/slides/s19_concept_reviews_p020.png" alt="Slide 20: Cloud of Variables - Orthogonal Projections" style="max-height:103mm;" />
              <figcaption>Slide 20: <strong>Đám mây Biến số ($\mathbb{R}^n$)</strong> — Mỗi cột $\mathbf{x}, \mathbf{y} \in \mathbb{R}^n$ là 1 vector; xấp xỉ $\hat{\mathbf{y}}=b\mathbf{x}$ bằng phép chiếu trực giao tối thiểu hóa $\|\mathbf{y}-b\mathbf{x}\|^2$.</figcaption>
            </figure>
          </div>

          <div class="grid-55-45" style="flex:1; min-height:0;">
            <div class="card">
              <h3>1.1. Tính Đối ngẫu của Ma trận Dữ liệu $\mathbf{X} \in \mathbb{R}^{n \times p}$</h3>
              <p style="font-size:8.9pt; color:#475569; border-bottom:1px dashed #cbd5e1; padding-bottom:3px;"><strong>Nguồn tham chiếu:</strong> Gaston Sanchez &amp; Ethan Marzban — <em>"All Models Are Wrong: Concepts of Statistical Learning (Duality)"</em> (Slide 2–24).</p>
              <ul>
                <li><strong>Đám mây Cá thể trong $\mathbb{R}^p$ (Hàng của $\mathbf{X}$, Slide 7–13):</strong> Phép quy tâm $\mathbf{x}_i - \mathbf{g}$ bảo toàn hình dạng đám mây và khoảng cách Euclid; tổng phương sai (Inertia) là $\frac{1}{n}\sum_{i=1}^n \|\mathbf{x}_i - \mathbf{g}\|^2$. Đây là nền tảng hình học của <strong>PCA</strong>, <strong>LDA / QDA / CDA</strong>.</li>
                <li><strong>Đám mây Biến số trong $\mathbb{R}^n$ (Cột của $\mathbf{X}$, Slide 14–24):</strong> Chiếu trực giao $\mathbf{y}$ lên $\operatorname{span}(\mathbf{X})$ cho $\hat{\mathbf{y}} = \mathbf{x}(\mathbf{x}^\top\mathbf{x})^{-1}\mathbf{x}^\top\mathbf{y}$ — gốc rễ của <strong>Hồi quy Tuyến tính &amp; Normal Equation</strong>.</li>
                <li><strong>Cầu nối đại số:</strong> Khi $\mathbf{X}$ đã quy tâm, $\mathbf{X}^\top\mathbf{X} \in \mathbb{R}^{p\times p}$ (hiệp phương sai biến) và $\mathbf{X}\mathbf{X}^\top \in \mathbb{R}^{n\times n}$ (tương đồng cá thể) có cùng các trị riêng dương $\implies$ số chiều PCA bị chặn bởi $\min(n, p)$.</li>
              </ul>
            </div>

            <div style="display:flex; flex-direction:column; gap:6px;">
              <div class="callout callout-intuition" style="flex:1; display:flex; flex-direction:column; justify-content:center; gap:4px;">
                <span class="callout-title">💡 Trực giác "Dành cho người học chậm": Nhìn bảng Excel theo Hàng vs theo Cột</span>
                <p>Một bảng dữ liệu $n$ sinh viên $\times$ $p$ môn học luôn có 2 cách đọc: <strong>nhìn theo hàng</strong> là so xem 2 sinh viên đứng gần hay xa nhau (PCA, Phân cụm, LDA/QDA trong $\mathbb{R}^p$); <strong>nhìn theo cột</strong> là chiếu cột điểm <em>Đầu ra</em> $\mathbf{y}$ lên mặt phẳng tạo bởi các cột <em>Đặc trưng</em> để dự đoán điểm với sai số vuông góc ngắn nhất (Hồi quy $\min \|\mathbf{y} - \mathbf{X}\boldsymbol{\theta}\|^2$ trong $\mathbb{R}^n$).</p>
              </div>

              <div class="card">
                <h3>1.2. Hình học Tương quan &amp; Kỳ vọng (Slide 19, 22–24)</h3>
                <p>Với các vector biến đã quy tâm: $\;\operatorname{cor}(\mathbf{x}, \mathbf{y}) = \cos(\theta_{\mathbf{x},\mathbf{y}}) = \frac{\mathbf{x}^\top\mathbf{y}}{\|\mathbf{x}\|\|\mathbf{y}\|}$. Trung bình mẫu $\bar{x} = \frac{\mathbf{x}^\top \mathbf{1}}{\|\mathbf{1}\|^2}$ chính là hệ số chiếu trực giao của $\mathbf{x}$ lên vector đơn vị $\mathbf{1} \in \mathbb{R}^n$!</p>
              </div>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "2. BẢNG TRA CỨU NHANH ĐỀ THI — PHẦN 1: CÂU 1 – CÂU 20",
      slideRange: "Cheat Sheet Phần 1 (PCA, Regression, Bias–Variance & Discriminant)",
      html: String.raw`
        <div style="display:flex; flex-direction:column; gap:6px; height:100%;">
          <table class="compact-table" style="flex:1;">
            <thead>
              <tr>
                <th style="width:6%;">Câu</th>
                <th style="width:23%;">Chủ đề / Từ khóa</th>
                <th style="width:55%;">Công thức / Mấu chốt Tra cứu Nhanh</th>
                <th style="width:9%;">Module</th>
                <th style="width:7%; text-align:center;">Đ/A</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>C1</strong></td>
                <td>Mục tiêu chính PCA</td>
                <td>Giảm chiều dữ liệu, giữ lại thông tin quan trọng nhất.</td>
                <td>Mod 02</td>
                <td style="text-align:center;"><strong>B</strong></td>
              </tr>
              <tr>
                <td><strong>C2</strong></td>
                <td>Thành phần chính PC1</td>
                <td>Vector hướng theo phương có <strong>phương sai lớn nhất</strong>.</td>
                <td>Mod 02</td>
                <td style="text-align:center;"><strong>E</strong></td>
              </tr>
              <tr>
                <td><strong>C3</strong></td>
                <td>Số PC tối đa ($n\times d$)</td>
                <td>$\min(n, d)$ (bị chặn bởi hạng tối đa của ma trận $X$).</td>
                <td>Mod 02</td>
                <td style="text-align:center;"><strong>D</strong></td>
              </tr>
              <tr>
                <td><strong>C4</strong></td>
                <td>Giữ lại tất cả PC</td>
                <td>Giữ nguyên hoàn toàn thông tin, khôi phục được dữ liệu gốc.</td>
                <td>Mod 02</td>
                <td style="text-align:center;"><strong>D</strong></td>
              </tr>
              <tr>
                <td><strong>C5</strong></td>
                <td>Normal Equation</td>
                <td>$\min\frac{1}{2n}\|X\boldsymbol{\theta}-\boldsymbol{y}\|^2 \Rightarrow \boldsymbol{\theta}^*=(X^\top X)^{-1}X^\top\boldsymbol{y}$.</td>
                <td>Mod 03–04</td>
                <td style="text-align:center;"><strong>A</strong></td>
              </tr>
              <tr>
                <td><strong>C6</strong></td>
                <td>Hessian Linear Reg</td>
                <td>$\nabla^2 J(\boldsymbol{\theta}) = \frac{1}{n}X^\top X$ (ma trận $d\times d$ nửa xác định dương).</td>
                <td>Mod 03, 16</td>
                <td style="text-align:center;"><strong>C</strong></td>
              </tr>
              <tr>
                <td><strong>C7</strong></td>
                <td>Trị Underfitting</td>
                <td>Thêm đặc trưng đa thức ($x^2, x^3\dots$) dùng Polynomial Regression.</td>
                <td>Mod 05–06</td>
                <td style="text-align:center;"><strong>B</strong></td>
              </tr>
              <tr>
                <td><strong>C8</strong></td>
                <td>Linear vs Poly Reg</td>
                <td><strong>Phi tuyến</strong> theo đầu vào $x$, nhưng <strong>tuyến tính</strong> theo tham số $\boldsymbol{\theta}$.</td>
                <td>Mod 05</td>
                <td style="text-align:center;"><strong>D</strong></td>
              </tr>
              <tr>
                <td><strong>C9</strong></td>
                <td>Gradient Poly Reg</td>
                <td>$\nabla_{\boldsymbol{\theta}} J = \boldsymbol{\Phi}^\top(\boldsymbol{\Phi}\boldsymbol{\theta}-\boldsymbol{y})$ (theo design matrix đa thức $\boldsymbol{\Phi}$).</td>
                <td>Mod 05</td>
                <td style="text-align:center;"><strong>B</strong></td>
              </tr>
              <tr>
                <td><strong>C10</strong></td>
                <td>Định nghĩa $Bias_D$</td>
                <td>$\mathbb{E}_D[\hat{f}(\boldsymbol{x};D)] - f(\boldsymbol{x})$ (chênh lệch kỳ vọng, không có bình phương).</td>
                <td>Mod 06</td>
                <td style="text-align:center;"><strong>C</strong></td>
              </tr>
              <tr>
                <td><strong>C11</strong></td>
                <td>Định nghĩa $Variance_D$</td>
                <td>$\mathbb{E}_D\big[(\mathbb{E}_D[\hat{f}(\boldsymbol{x};D)] - \hat{f}(\boldsymbol{x};D))^2\big]$.</td>
                <td>Mod 06</td>
                <td style="text-align:center;"><strong>A</strong></td>
              </tr>
              <tr>
                <td><strong>C12</strong></td>
                <td>Nhiễu bất khả giảm $\sigma^2$</td>
                <td>$\mathbb{E}_y[(y - f(\boldsymbol{x}))^2]$ (phương sai nhiễu $\varepsilon$ của dữ liệu).</td>
                <td>Mod 06</td>
                <td style="text-align:center;"><strong>D</strong></td>
              </tr>
              <tr>
                <td><strong>C13</strong></td>
                <td>Tác động $L_2$ Reg</td>
                <td>Thu nhỏ trọng số $\Rightarrow$ <strong>Tăng Bias, Giảm Variance</strong> (chống overfit).</td>
                <td>Mod 05–06</td>
                <td style="text-align:center;"><strong>C</strong></td>
              </tr>
              <tr>
                <td><strong>C14</strong></td>
                <td>Chọn độ phức tạp mô hình</td>
                <td>Dùng Regularization (B) + chọn trên tập <strong>Validation</strong> (C) — <em>cấm dùng Test</em>!</td>
                <td>Mod 06–07</td>
                <td style="text-align:center;"><strong>E</strong></td>
              </tr>
              <tr>
                <td><strong>C15</strong></td>
                <td>Thêm nhiều đặc trưng</td>
                <td>Bias giảm, nhưng Variance có thể tăng (dễ overfit).</td>
                <td>Mod 05–06</td>
                <td style="text-align:center;"><strong>C</strong></td>
              </tr>
              <tr>
                <td><strong>C16</strong></td>
                <td>Hình contour 1 (C16)</td>
                <td>Elip trục <strong>đứng/ngang</strong> ($\boldsymbol{\Sigma}_k$ đường chéo), biên cong nhẹ $\to$ <strong>GNB</strong>.</td>
                <td>Mod 08–09</td>
                <td style="text-align:center;"><strong>A</strong></td>
              </tr>
              <tr>
                <td><strong>C17</strong></td>
                <td>Hình contour 2 (C17)</td>
                <td>Đường tròn đồng tâm, biên phân lớp là <strong>3 tia thẳng</strong> $\to$ <strong>LDA</strong>.</td>
                <td>Mod 08–09</td>
                <td style="text-align:center;"><strong>C</strong></td>
              </tr>
              <tr>
                <td><strong>C18</strong></td>
                <td>Hình contour 3 (C18)</td>
                <td>Elip <strong>xoay nghiêng</strong> khác nhau, biên bậc 2 cong rõ rệt $\to$ <strong>QDA</strong>.</td>
                <td>Mod 08–09</td>
                <td style="text-align:center;"><strong>B</strong></td>
              </tr>
              <tr>
                <td><strong>C19</strong></td>
                <td>Ưu điểm QDA vs LDA</td>
                <td>Biên phân lớp phi tuyến (bậc 2) nhờ mỗi lớp có ma trận $\boldsymbol{\Sigma}_k$ riêng.</td>
                <td>Mod 09</td>
                <td style="text-align:center;"><strong>C</strong></td>
              </tr>
              <tr>
                <td><strong>C20</strong></td>
                <td>Overfit nhất ($N$ nhỏ)</td>
                <td><strong>QDA</strong> vì ước lượng nhiều tham số nhất ($O(Kd^2)$ cho $K$ ma trận $\boldsymbol{\Sigma}_k$).</td>
                <td>Mod 09</td>
                <td style="text-align:center;"><strong>A</strong></td>
              </tr>
            </tbody>
          </table>

          <div class="callout callout-exam">
            <span class="callout-title">⚠️ Cảnh báo Bẫy Đáp án Bút chì trên Đề cũ (Phần C1–C20):</span>
            <p>Bản đề scan cũ có dấu bút chì khoanh nhầm ở <strong>C14</strong> (khoanh C nên thiếu ý B $\to$ đáp án đúng phải là <strong>E</strong>: cả B và C) và đảo thứ tự bộ 3 đồ thị contour <strong>C16–C18</strong> (đáp án đúng chuẩn theo hình học $\boldsymbol{\Sigma}_k$ là <strong>C16: A [GNB] — C17: C [LDA] — C18: B [QDA]</strong>).</p>
          </div>
        </div>
      `
    },
    {
      title: "3. BẢNG TRA CỨU NHANH ĐỀ THI — PHẦN 2: CÂU 21 – CÂU 40",
      slideRange: "Cheat Sheet Phần 2 (Logistic/Softmax, MLP, Optimizers, RL & Perceptron)",
      html: String.raw`
        <div style="display:flex; flex-direction:column; gap:6px; height:100%;">
          <table class="compact-table" style="flex:1;">
            <thead>
              <tr>
                <th style="width:6%;">Câu</th>
                <th style="width:23%;">Chủ đề / Từ khóa</th>
                <th style="width:52%;">Công thức / Mấu chốt Tra cứu Nhanh</th>
                <th style="width:9%;">Module</th>
                <th style="width:10%; text-align:center;">Đ/A</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>C21</strong></td>
                <td>Loss Logistic Reg</td>
                <td>$-\log\prod a_i^{y_i}(1-a_i)^{1-y_i}$ (C) &amp; $-\sum[y_i\log a_i + (1-y_i)\log(1-a_i)]$ (D).</td>
                <td>Mod 10</td>
                <td style="text-align:center;"><strong>G</strong></td>
              </tr>
              <tr>
                <td><strong>C22</strong></td>
                <td>Loss Softmax Reg</td>
                <td>$L = -\sum_{i=1}^N\sum_{k=1}^C y_k^{(i)}\log(a_k^{(i)})$ (Categorical Cross-Entropy, one-hot).</td>
                <td>Mod 11</td>
                <td style="text-align:center;"><strong>A</strong></td>
              </tr>
              <tr>
                <td><strong>C23</strong></td>
                <td>Số tham số CIFAR-10</td>
                <td>$(3072+1)\cdot 20 + (20+1)\cdot 10 + (10+1)\cdot 10 = 61460 + 210 + 110 = \mathbf{61780}$.</td>
                <td>Mod 13–14</td>
                <td style="text-align:center;"><strong>B</strong></td>
              </tr>
              <tr>
                <td><strong>C24</strong></td>
                <td>Công thức GD chuẩn</td>
                <td>$\boldsymbol{w}_{t+1} = \boldsymbol{w}_t - \eta\boldsymbol{g}_t$.</td>
                <td>Mod 15–16</td>
                <td style="text-align:center;"><strong>A</strong></td>
              </tr>
              <tr>
                <td><strong>C25</strong></td>
                <td>GD + Momentum</td>
                <td>$\boldsymbol{v}_t=\beta\boldsymbol{v}_{t-1}+(1-\beta)\boldsymbol{g}_t,\;\boldsymbol{w}_{t+1}=\boldsymbol{w}_t-\eta\boldsymbol{v}_t$.</td>
                <td>Mod 15–16</td>
                <td style="text-align:center;"><strong>B</strong></td>
              </tr>
              <tr>
                <td><strong>C26</strong></td>
                <td>Công thức RMSProp</td>
                <td>$\boldsymbol{s}_t=\beta\boldsymbol{s}_{t-1}+(1-\beta)\boldsymbol{g}_t^2,\;\boldsymbol{w}_{t+1}=\boldsymbol{w}_t-\frac{\eta}{\sqrt{\boldsymbol{s}_t+\varepsilon}}\odot\boldsymbol{g}_t$.</td>
                <td>Mod 15–16</td>
                <td style="text-align:center;"><strong>C</strong></td>
              </tr>
              <tr>
                <td><strong>C27</strong></td>
                <td>Lý do dùng NGD</td>
                <td>Bước cập nhật cùng độ lớn ($\eta$), tránh gradient quá nhỏ hoặc quá lớn.</td>
                <td>Mod 15–16</td>
                <td style="text-align:center;"><strong>B</strong></td>
              </tr>
              <tr>
                <td><strong>C28</strong></td>
                <td>NGD vs CW-NGD</td>
                <td>NGD chia chuẩn $\ell_2$ toàn vector; CW-NGD chuẩn hóa từng chiều tham số.</td>
                <td>Mod 15–16</td>
                <td style="text-align:center;"><strong>D</strong></td>
              </tr>
              <tr>
                <td><strong>C29</strong></td>
                <td>Bản chất CW-NGD</td>
                <td>Bước hằng số theo từng chiều độc lập, chỉ giữ dấu ($\operatorname{sign}$ / SignGD).</td>
                <td>Mod 15–16</td>
                <td style="text-align:center;"><strong>A</strong></td>
              </tr>
              <tr>
                <td><strong>C30</strong></td>
                <td>Ưu điểm Adam vs NGD</td>
                <td>Giữ thông tin độ lớn gradient và điều chỉnh learning rate thích nghi.</td>
                <td>Mod 15–16</td>
                <td style="text-align:center;"><strong>B</strong></td>
              </tr>
              <tr>
                <td><strong>C31</strong></td>
                <td>Bellman $V^\pi(s)$</td>
                <td>$\sum_{s'}P(s'|s,\pi(s))[R(s,\pi(s),s')+\gamma V^\pi(s')]$.</td>
                <td>Mod 17</td>
                <td style="text-align:center;"><strong>A</strong></td>
              </tr>
              <tr>
                <td><strong>C32</strong></td>
                <td>Bellman $Q^\pi(s,a)$</td>
                <td>$\sum_{s'}P(s'|s,a)[R(s,a,s')+\gamma V^\pi(s')]$ (chuẩn hơn A thiếu $a'=\pi(s')$).</td>
                <td>Mod 17</td>
                <td style="text-align:center;"><strong>C</strong></td>
              </tr>
              <tr>
                <td><strong>C33</strong></td>
                <td>Value Iteration</td>
                <td>$V_{t+1}(s)\leftarrow\max_a\sum_{s'}P(s'|s,a)[R+\gamma V_t(s')]$ (dùng $V_t$, không $V^*$).</td>
                <td>Mod 17</td>
                <td style="text-align:center;"><strong>D</strong></td>
              </tr>
              <tr>
                <td><strong>C34</strong></td>
                <td>Policy Improvement</td>
                <td>$\pi_{k+1}(s)\leftarrow\operatorname{argmax}_a\sum_{s'}P(s'|s,a)[R+\gamma V^{\pi_k}(s')]$ (đề in nhầm $s$).</td>
                <td>Mod 17</td>
                <td style="text-align:center;"><strong>A</strong></td>
              </tr>
              <tr>
                <td><strong>C35</strong></td>
                <td>Monte Carlo ($\gamma=1$)</td>
                <td>Ep1,2: B=2,C=5,A=8; Ep3: E=-18,C=-15,D=-12; Ep4: E=2,C=5,A=8.</td>
                <td>Mod 17</td>
                <td style="text-align:center;"><strong>8,2,0,-12,-8</strong></td>
              </tr>
              <tr>
                <td><strong>C36</strong></td>
                <td>TD ($\gamma=0.9,\alpha=0.2$)</td>
                <td>B1: $0+0.2(-3+0.9\cdot 4-0)=0.12$; B2: $4+0.2(-3+0.9(-2)-4)=2.24$.</td>
                <td>Mod 17</td>
                <td style="text-align:center;"><strong>0.12; 2.24</strong></td>
              </tr>
              <tr>
                <td><strong>C37</strong></td>
                <td>Bellman Optimality</td>
                <td>$V^*=\max_a Q^*$ (A), $Q^*=\mathbb{E}[R+\gamma V^*]$ (B), $Q^*=\mathbb{E}[R+\gamma\max Q^*]$ (C).</td>
                <td>Mod 17</td>
                <td style="text-align:center;"><strong>F</strong></td>
              </tr>
              <tr>
                <td><strong>C38</strong></td>
                <td>Perceptron <code>AND</code> ($b_o=-1.5$)</td>
                <td>$w_1&lt;1.5,\; w_2&lt;1.5,\; w_1+w_2\ge 1.5 \Rightarrow w_1=1,\; w_2=1$.</td>
                <td>Mod 12, 14</td>
                <td style="text-align:center;"><strong>1; 1</strong></td>
              </tr>
              <tr>
                <td><strong>C39–40</strong></td>
                <td><em>Dự kiến (Thiếu tr.12):</em> <code>OR/NOT/XOR</code></td>
                <td><code>OR</code>: $w_1=1,w_2=1,b=-0.5$; <code>NOT</code>: $w=-1,b=0.5$; <code>XOR</code>: <strong>1 Perceptron không tách được</strong> $\to$ cần MLP 2 lớp ẩn!</td>
                <td>Mod 12, 14</td>
                <td style="text-align:center;"><strong>MLP 2 lớp</strong></td>
              </tr>
            </tbody>
          </table>

          <div class="callout callout-exam">
            <span class="callout-title">⚠️ Cảnh báo Bẫy Đề cũ &amp; Lưu ý Tính tay (Phần C21–C40):</span>
            <p><strong>1) C33:</strong> Bản bút chì khoanh nhầm B (vế phải chứa $V^*$ chưa biết) $\to$ đúng là <strong>D</strong> (dùng $V_t$). <strong>2) C34:</strong> Đề in thiếu dấu phẩy <code>'</code> trong $V^{\pi_k}(s)$ $\to$ đúng vẫn là <strong>A</strong> ($\operatorname{argmax}_a$). <strong>3) C23:</strong> Nhớ cộng $+1$ bias ở <em>mỗi lớp đầu vào</em>! <strong>4) C35–C36:</strong> MC tính ngược từ <code>exit</code>; TD chỉ cập nhật $V(s)$, không sửa $V(s')$.</p>
          </div>
        </div>
      `
    },
    {
      title: "4. Từ điển Ký hiệu – Công thức Xương sống, Chiến lược Phòng thi & Sơ đồ 8 Mảng",
      slideRange: "Master Reference · Chiến lược Thi & Concept Map Toàn môn",
      html: String.raw`
        <div style="display:flex; flex-direction:column; gap:6px; height:100%;">
          <div class="grid-55-45">
            <div class="card">
              <h3>4.1. Từ điển Ký hiệu &amp; Công thức Xương sống Toàn môn</h3>
              <table class="compact-table">
                <thead>
                  <tr><th style="width:24%;">Ký hiệu / Chủ đề</th><th style="width:76%;">Ý nghĩa &amp; Công thức Gốc</th></tr>
                </thead>
                <tbody>
                  <tr><td><strong>$\mathbf{X} \in \mathbb{R}^{n\times p}$, $\mathbf{g}$</strong></td><td>Ma trận dữ liệu ($n$ mẫu $\times$ $p$ biến); trọng tâm $\mathbf{g}=\bar{\mathbf{x}}$; hạng tối đa $\le\min(n,p)$ (C3).</td></tr>
                  <tr><td><strong>$\boldsymbol{\theta}^*, \nabla^2 J$</strong></td><td>Normal Eq $\boldsymbol{\theta}^*=(\boldsymbol{\Phi}^\top\boldsymbol{\Phi})^{-1}\boldsymbol{\Phi}^\top\boldsymbol{y}$ (C5,C9); Hessian $\frac{1}{n}X^\top X$ (C6); $\kappa=\frac{\lambda_{\max}}{\lambda_{\min}}$.</td></tr>
                  <tr><td><strong>$\text{MSE}, \text{Bias}^2, \text{Var}$</strong></td><td>$\text{MSE} = \text{Bias}_D^2 + \text{Variance}_D + \sigma^2$ (C10–12); $L_2$ tăng Bias, giảm Variance (C13).</td></tr>
                  <tr><td><strong>$\boldsymbol{\Sigma}_k$ (GNB/LDA/QDA)</strong></td><td>Đường chéo $\to$ GNB (C16); chung $\boldsymbol{\Sigma}$ $\to$ LDA tuyến tính (C17); riêng $\boldsymbol{\Sigma}_k$ $\to$ QDA cong/overfit (C18–20).</td></tr>
                  <tr><td><strong>$\sigma(z)$, Softmax, $\boldsymbol{v}_t, \boldsymbol{s}_t$</strong></td><td>BCE/CE loss (C21–22); Momentum $\boldsymbol{v}_t$ (C25); RMSProp $\boldsymbol{s}_t$ (C26); Adam (C30).</td></tr>
                  <tr><td><strong>$V^\pi, Q^\pi, V^*, Q^*, \delta_t$</strong></td><td>Bellman $V^*(s)=\max_a Q^*(s,a)$ (C31–34,37); MC $G_t$ (C35); TD $\delta_t=r+\gamma V(s')-V(s)$ (C36).</td></tr>
                </tbody>
              </table>
            </div>

            <div class="card">
              <h3>4.2. Ma trận Chiến lược Phòng thi (Phân bổ Thời gian 40 Câu)</h3>
              <table class="compact-table">
                <thead>
                  <tr><th style="width:28%;">Nhóm Câu hỏi</th><th style="width:42%;">Các câu thuộc nhóm</th><th style="width:30%;">Chiến thuật xử lý</th></tr>
                </thead>
                <tbody>
                  <tr><td><strong>① Lý thuyết Nhanh</strong><br/><em>(~30 giây/câu)</em></td><td>C1–4, C7–8, C13–15, C19–20, C27–30</td><td>Đọc từ khóa (Val vs Test, QDA overfit, NGD vs CW-NGD), chốt trong 10–15 phút đầu.</td></tr>
                  <tr><td><strong>② Công thức &amp; Hình</strong><br/><em>(~1 phút/câu)</em></td><td>C5–6, C9–12, C16–18, C21–22, C24–26, C31–34, C37</td><td>Soi kỹ dấu trừ, chuyển vị $X^\top$, $\max_a$ vs $\operatorname{argmax}_a$, $V_t$ vs $V^*$, trục elip $\boldsymbol{\Sigma}_k$.</td></tr>
                  <tr><td><strong>③ Tính tay &amp; Bẫy</strong><br/><em>(~3 phút/câu)</em></td><td>C23 (61,780), C35 (MC), C36 (TD), C38–40 (<code>AND/OR/XOR</code>)</td><td>Đếm $+1$ bias từng lớp; MC tính ngược từ <code>exit</code>; TD chỉ sửa $V(s)$, kiểm tra phép nhân $\gamma$ 2 lần!</td></tr>
                </tbody>
              </table>
            </div>
          </div>

          <div class="card" style="flex:1; justify-content:space-between;">
            <h3>4.3. Sơ đồ Kết nối Toàn bộ 8 Mảng Kiến thức Cốt lõi (Mod 01–19 $\leftrightarrow$ Câu 1–40)</h3>
            <div style="display:grid; grid-template-columns:repeat(4, 1fr); gap:6px;">
              <div style="background:#eff6ff; border:1px solid #93c5fd; border-radius:7px; padding:5px 7px;">
                <p style="font-weight:800; color:#1d4ed8; font-size:9pt;">① Nền tảng &amp; Đối ngẫu Dữ liệu</p>
                <p style="color:#334155; font-size:8.8pt;"><strong>Mod 01, 19:</strong> Ma trận $\mathbf{X}\in\mathbb{R}^{n\times p}$, quy tâm $\mathbf{x}_i-\mathbf{g}$, chiếu trực giao $\mathbb{R}^n$ &amp; khung Supervised/RL.</p>
              </div>
              <div style="background:#ecfeff; border:1px solid #67e8f9; border-radius:7px; padding:5px 7px;">
                <p style="font-weight:800; color:#0e7490; font-size:9pt;">② Giảm chiều PCA (Câu 1–4)</p>
                <p style="color:#334155; font-size:8.8pt;"><strong>Mod 02:</strong> Tối đa phương sai $\text{PC1}$, số chiều $\le \min(n,d)$, giữ đủ PC khôi phục $100\%$ dữ liệu gốc.</p>
              </div>
              <div style="background:#f0fdf4; border:1px solid #86efac; border-radius:7px; padding:5px 7px;">
                <p style="font-weight:800; color:#15803d; font-size:9pt;">③ Hồi quy &amp; MLE (Câu 5–9)</p>
                <p style="color:#334155; font-size:8.8pt;"><strong>Mod 03–05:</strong> Normal Eq $(X^\top X)^{-1}X^\top\boldsymbol{y}$, Hessian $\frac{1}{n}X^\top X$, thêm đa thức $\boldsymbol{\Phi}$ trị underfit.</p>
              </div>
              <div style="background:#fffbeb; border:1px solid #fcd34d; border-radius:7px; padding:5px 7px;">
                <p style="font-weight:800; color:#b45309; font-size:9pt;">④ Tổng quát hóa &amp; Val (C10–15)</p>
                <p style="color:#334155; font-size:8.8pt;"><strong>Mod 06–07:</strong> $\text{MSE}=\text{Bias}^2+\text{Var}+\sigma^2$; $L_2$ tăng Bias giảm Var; chọn mô hình trên <strong>Validation</strong>.</p>
              </div>
              <div style="background:#faf5ff; border:1px solid #d8b4fe; border-radius:7px; padding:5px 7px;">
                <p style="font-weight:800; color:#7e22ce; font-size:9pt;">⑤ Phân lớp Biệt thức (C16–20)</p>
                <p style="color:#334155; font-size:8.8pt;"><strong>Mod 08–09:</strong> GNB (elip thẳng), LDA (biên thẳng, chung $\boldsymbol{\Sigma}$), QDA (biên cong, $\boldsymbol{\Sigma}_k$ riêng).</p>
              </div>
              <div style="background:#fdf2f8; border:1px solid #f9a8d4; border-radius:7px; padding:5px 7px;">
                <p style="font-weight:800; color:#be185d; font-size:9pt;">⑥ Logistic, Softmax &amp; NN (C21–23,38)</p>
                <p style="color:#334155; font-size:8.8pt;"><strong>Mod 10–14:</strong> BCE / Categorical CE, đếm tham số MLP (cộng $+1$ bias), Perceptron cổng Boolean.</p>
              </div>
              <div style="background:#fff7ed; border:1px solid #fdba74; border-radius:7px; padding:5px 7px;">
                <p style="font-weight:800; color:#c2410c; font-size:9pt;">⑦ Tối ưu Bậc nhất (C24–30)</p>
                <p style="color:#334155; font-size:8.8pt;"><strong>Mod 15–16:</strong> GD ($\eta&lt;2/L$) $\to$ Momentum ($\boldsymbol{v}_t$) $\to$ NGD vs CW-NGD $\to$ RMSProp ($\boldsymbol{s}_t$) $\to$ Adam.</p>
              </div>
              <div style="background:#fef2f2; border:1px solid #fca5a5; border-radius:7px; padding:5px 7px;">
                <p style="font-weight:800; color:#b91c1c; font-size:9pt;">⑧ Học tăng cường RL (C31–37)</p>
                <p style="color:#334155; font-size:8.8pt;"><strong>Mod 17–18:</strong> Bellman $V^\pi, Q^\pi, V^*, Q^*$; VI/PI; tính tay MC &amp; TD; DQN, REINFORCE, Actor–Critic.</p>
              </div>
            </div>
            <div style="font-size:8.9pt; color:#334155; text-align:center; background:#f1f5f9; border-radius:5px; padding:4px 8px;">
              <strong>Mạch suy luận xuyên suốt:</strong> ① Biểu diễn $\mathbf{X}$ ($\mathbb{R}^p$ / $\mathbb{R}^n$) $\longrightarrow$ ② Nén chiều (PCA) &amp; ③ Khớp hàm (Regression) $\longrightarrow$ ④ Kiểm soát $\text{Bias}^2+\text{Var}$ qua Validation &amp; Regularization $\longrightarrow$ ⑤⑥ Phân lớp Sinh/Phân biệt &amp; Mạng Nơ-ron $\longrightarrow$ ⑦ Giải tối ưu bằng GD/Momentum/Adam $\longrightarrow$ ⑧ Ra quyết định tuần tự (RL &amp; Deep RL).
            </div>
          </div>
        </div>
      `
    },
    {
      title: "5. Cẩm nang Dùng Tài liệu Khi Đề Đổi Số — Đánh Tab, Quy trình & Khuôn Tính tay",
      slideRange: "Hướng dẫn Phòng thi · Phần 1 (Chuẩn bị 8 Tab & 5 Khuôn Giải Nhanh)",
      html: String.raw`
        <div style="display:flex; flex-direction:column; gap:6px; height:100%;">
          <div class="grid-55-45">
            <div class="card">
              <h3>5.1. Chuẩn bị Xấp Giấy &amp; Dán 8 Tab Màu Trước Khi Thi</h3>
              <ul>
                <li><strong>Tách 3 tờ cuối Mod 19 lên đầu làm Mục lục chỉ đường:</strong> Dùng 2 bảng tra cứu C1–20, C21–40 và tờ Từ điển &amp; Sơ đồ 8 mảng để định vị ngay từ khóa đang nằm ở <code>Mod XX</code>.</li>
                <li><strong>Dán 8 thẻ màu (sticky tab) ở mép phải để lật dưới 5 giây:</strong></li>
              </ul>
              <div style="display:grid; grid-template-columns:repeat(4, 1fr); gap:4px; margin-top:2px;">
                <div style="background:#ecfeff; border:1px solid #67e8f9; border-radius:5px; padding:3px 5px; font-size:8.6pt;"><strong>T1 · Mod 02</strong><br/>PCA</div>
                <div style="background:#f0fdf4; border:1px solid #86efac; border-radius:5px; padding:3px 5px; font-size:8.6pt;"><strong>T2 · Mod 03–05</strong><br/>Reg / MLE</div>
                <div style="background:#fffbeb; border:1px solid #fcd34d; border-radius:5px; padding:3px 5px; font-size:8.6pt;"><strong>T3 · Mod 06–07</strong><br/>Bias–Var / Val</div>
                <div style="background:#faf5ff; border:1px solid #d8b4fe; border-radius:5px; padding:3px 5px; font-size:8.6pt;"><strong>T4 · Mod 08–09</strong><br/>GNB/LDA/QDA</div>
                <div style="background:#fdf2f8; border:1px solid #f9a8d4; border-radius:5px; padding:3px 5px; font-size:8.6pt;"><strong>T5 · Mod 10–14</strong><br/>Log/Soft/MLP</div>
                <div style="background:#fff7ed; border:1px solid #fdba74; border-radius:5px; padding:3px 5px; font-size:8.6pt;"><strong>T6 · Mod 15–16</strong><br/>Optimizers / GD</div>
                <div style="background:#fef2f2; border:1px solid #fca5a5; border-radius:5px; padding:3px 5px; font-size:8.6pt;"><strong>T7 · Mod 17–18</strong><br/>RL / Deep RL</div>
                <div style="background:#eff6ff; border:1px solid #93c5fd; border-radius:5px; padding:3px 5px; font-size:8.6pt;"><strong>T8 · Mod 19</strong><br/>Cheat Sheet</div>
              </div>
            </div>

            <div class="card">
              <h3>5.2. Quy trình 3 Bước &amp; Chiến thuật 2 Lượt</h3>
              <ul>
                <li><strong>B1 — Định vị bằng Từ khóa:</strong> Tuyệt đối <strong>bỏ qua chữ cái đáp án cũ (A/B/C/D)</strong> ở Mod 19 vì đề thi sẽ đảo phương án; chỉ đọc từ khóa $\to$ tra xem thuộc Module nào.</li>
                <li><strong>B2 — Phân loại biến tấu:</strong> Xếp câu hỏi vào 1 trong 4 kiểu: <strong>Đổi số</strong> (Kiểu A), <strong>Đổi hình</strong> (Kiểu B), <strong>Bẫy ký hiệu</strong> (Kiểu C), <strong>Hỏi ngược lý thuyết</strong> (Kiểu D).</li>
                <li><strong>B3 — Thay số &amp; Chia 2 Lượt làm bài:</strong> <em>Lượt 1 (15–20 phút đầu)</em> chốt toàn bộ câu lý thuyết, nhận diện hình và công thức, khoanh bỏ qua câu tính dài. <em>Lượt 2</em> lật sâu Module gốc thay số vào khuôn, kiểm tra dấu trừ, $+1$ bias và $\gamma$.</li>
              </ul>
            </div>
          </div>

          <div class="card" style="flex:1; justify-content:space-between;">
            <h3>5.3. Kiểu A — Khuôn Mẫu Giải 5 Dạng Tính Tay Khi Đề Đổi Số</h3>
            <table class="compact-table" style="flex:1;">
              <thead>
                <tr>
                  <th style="width:18%;">Dạng bài &amp; Module</th>
                  <th style="width:26%;">Đề thường đổi gì?</th>
                  <th style="width:31%;">Khuôn công thức tổng quát</th>
                  <th style="width:25%;">Điểm chết hay sai khi thay số</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>1. Đếm tham số MLP</strong><br/><code>Mod 13–14</code> (C23)</td>
                  <td>Đổi kích thước ảnh (vd <code>28×28×1</code>, <code>64×64×3</code>), số lớp ẩn / số neuron, hoặc ghi <em>"no bias"</em>.</td>
                  <td>$$\sum (d_{\text{in}} + 1)\cdot d_{\text{out}}$$ (bỏ $+1$ nếu đề nói rõ không dùng bias).</td>
                  <td>Quên cộng $+1$ bias ở <strong>mỗi lớp đầu vào</strong>, hoặc vẫn cộng $+1$ khi đề ghi <em>no bias</em>.</td>
                </tr>
                <tr>
                  <td><strong>2. Monte Carlo (MC)</strong><br/><code>Mod 17</code> (C35)</td>
                  <td>Đổi danh sách episode, đổi reward từng bước, đổi $\gamma \ne 1$ (vd $0.5, 0.9$), hỏi <em>First-visit</em> vs <em>Every-visit</em>.</td>
                  <td>Tính <strong>ngược từ <code>exit</code></strong> về đầu mỗi episode:<br/>$G_t = R_{t+1} + \gamma G_{t+1}$, rồi chia trung bình theo số lần thăm.</td>
                  <td>Tính xuôi dễ quên lũy thừa $\gamma^k$; đếm sai mẫu số khi 1 trạng thái lặp lại trong cùng episode.</td>
                </tr>
                <tr>
                  <td><strong>3. Temporal Difference</strong><br/><code>Mod 17</code> (C36)</td>
                  <td>Đổi $\alpha, \gamma$, $V(s)$ ban đầu, reward $r$, hoặc cho chuỗi nhiều bước chuyển liên tiếp.</td>
                  <td>$$V(s) \leftarrow V(s) + \alpha\,[r + \gamma V(s') - V(s)]$$</td>
                  <td>Chỉ cập nhật $V(s)$, <strong>không sửa $V(s')$</strong>; bước sau gặp lại trạng thái vừa sửa phải lấy giá trị mới.</td>
                </tr>
                <tr>
                  <td><strong>4. Perceptron Logic</strong><br/><code>Mod 12, 14</code> (C38–40)</td>
                  <td>Đổi bias $b$ (vd $-2.5, 0.5$) hoặc đổi sang cổng <code>OR</code>, <code>NAND</code>, <code>NOR</code>, <code>NOT</code>, <code>XOR</code>.</td>
                  <td>Viết bảng chân trị 4 dòng $(x_1, x_2)\in\{0,1\}^2$, giải $w_1 x_1 + w_2 x_2 + b \ge 0$ ($y=1$) và $&lt;0$ ($y=0$).</td>
                  <td>Gặp <code>XOR</code> / <code>XNOR</code>: 1 Perceptron vô nghiệm $\Rightarrow$ chọn ngay <strong>MLP 2 lớp</strong>!</td>
                </tr>
                <tr>
                  <td><strong>5. PCA &amp; GD Bậc 2</strong><br/><code>Mod 02, 16</code></td>
                  <td>Đổi kích thước ma trận $n \times d$, đổi trị riêng $\lambda_{\max}, \lambda_{\min}$ của Hessian.</td>
                  <td>Số PC $\le \min(n,d)$ ($\min(n-1,d)$ sau quy tâm); hội tụ $\eta &lt; \frac{2}{\lambda_{\max}}$, $\eta^* = \frac{2}{\lambda_{\max}+\lambda_{\min}}$, $\kappa = \frac{\lambda_{\max}}{\lambda_{\min}}$.</td>
                  <td>Nhầm $\lambda_{\max}$ với $\lambda_{\min}$ trong điều kiện hội tụ $\eta &lt; 2/\lambda_{\max}$ và số điều kiện $\kappa$.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      `
    },
    {
      title: "6. Đối phó Đề Đổi Hình Vẽ, Bẫy Ký hiệu Công thức & Hỏi Ngược Lý thuyết",
      slideRange: "Hướng dẫn Phòng thi · Phần 2 (Kiểu B, C, D & Mẹo Luyện Trước Thi)",
      html: String.raw`
        <div style="display:flex; flex-direction:column; gap:6px; height:100%;">
          <div class="grid-2">
            <div class="card">
              <h3>6.1. Kiểu B — Đổi Hình Vẽ / Tráo Đồ thị (<code>Mod 06–07, 09</code>)</h3>
              <ul>
                <li><strong>Contour GNB / LDA / QDA (<code>Mod 09</code>, C16–18):</strong> Không học vẹt số thứ tự hình; lật tờ 4-panel contour ở <code>Mod 09</code> và soi 2 dấu hiệu bất biến dù xoay hay đổi màu:
                  <br/>— Elip song song trục tọa độ (không xoay nghiêng) $\Rightarrow$ <strong>GNB</strong> ($\boldsymbol{\Sigma}_k$ đường chéo).
                  <br/>— Các lớp cùng hướng/cỡ elip (hoặc đồng tâm tròn) + <strong>biên là tia/đoạn thẳng</strong> $\Rightarrow$ <strong>LDA</strong> (chung $\boldsymbol{\Sigma}$).
                  <br/>— Elip xoay nghiêng khác nhau + <strong>biên cong bậc 2 rõ rệt</strong> $\Rightarrow$ <strong>QDA</strong> (riêng $\boldsymbol{\Sigma}_k$).</li>
                <li><strong>Bias–Variance &amp; Train/Val (<code>Mod 06–07</code>):</strong> Luôn soi kỹ <strong>trục hoành</strong>! Tăng bậc đa thức $M$ / tăng đặc trưng = tăng độ phức tạp ($\text{Bias}\downarrow, \text{Var}\uparrow$); tăng $\lambda$ ($L_2$) = giảm độ phức tạp ($\text{Bias}\uparrow, \text{Var}\downarrow$). Cảnh giác đề đảo chiều trục $\lambda$.</li>
              </ul>
            </div>

            <div class="card">
              <h3>6.2. Kiểu D — Hỏi Ngược Lý thuyết &amp; So sánh Bản chất</h3>
              <p>Khi đề đảo câu hỏi cũ (vd hỏi <em>"Bỏ $L_2$ / giảm $\lambda$ gây ra gì?"</em> hoặc <em>"Khi $N$ nhỏ mô hình nào dễ overfit nhất?"</em>), lật đọc các hộp <strong>💡 Trực giác</strong> và bảng so sánh gốc:</p>
              <ul>
                <li><strong><code>Mod 06–07</code> (Tổng quát hóa):</strong> Thêm dữ liệu giảm Variance; chọn siêu tham số <strong>chỉ trên tập Validation</strong>, tuyệt đối cấm dùng tập Test để chọn mô hình.</li>
                <li><strong><code>Mod 09</code> (Biệt thức):</strong> Số tham số ước lượng tăng dần $\text{GNB } O(Kd) &lt; \text{LDA } O(d^2) &lt; \text{QDA } O(Kd^2) \Rightarrow$ $N$ nhỏ thì QDA dễ overfit nhất.</li>
                <li><strong><code>Mod 15</code> (8 Optimizer):</strong> Momentum giảm dao động; NGD chuẩn hóa độ lớn bước về $\eta$; CW-NGD chỉ giữ dấu từng chiều; RMSProp &amp; Adam tự điều chỉnh learning rate theo từng chiều.</li>
                <li><strong><code>Mod 17–18</code> (RL):</strong> Model-based (VI/PI cần biết $P, R$) vs Model-free (MC đợi hết episode; TD cập nhật online từng bước bằng bootstrapping).</li>
              </ul>
            </div>
          </div>

          <div class="card" style="flex:1; justify-content:space-between;">
            <h3>6.3. Kiểu C — Checklist 5 Điểm &ldquo;Soi Kính Lúp&rdquo; Bẫy Ký hiệu Công thức Trắc Nghiệm</h3>
            <table class="compact-table" style="flex:1;">
              <thead>
                <tr>
                  <th style="width:22%;">Điểm hay bị sửa bẫy</th>
                  <th style="width:13%;">Module gốc</th>
                  <th style="width:65%;">Cách soi chính xác giữa 4 đáp án na ná nhau</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>1. Dấu trừ (<code>-</code>)</strong></td>
                  <td><code>Mod 10–11, 15</code></td>
                  <td>Loss Logistic / Softmax <strong>bắt buộc có dấu <code>-</code></strong> ở đầu (vì $\log p \le 0$); bước cập nhật GD / Momentum / RMSProp phải là <strong>dấu <code>-</code></strong> ($\boldsymbol{w}_t - \eta\dots$).</td>
                </tr>
                <tr>
                  <td><strong>2. Chuyển vị &amp; Chiều ma trận</strong></td>
                  <td><code>Mod 03–05</code></td>
                  <td>Normal Equation là $(X^\top X)^{-1}X^\top\boldsymbol{y}$ (không phải $XX^\top$); Hessian $\frac{1}{n}X^\top X$ có cỡ $d\times d$; Poly Reg thay $X$ bằng design matrix đa thức $\boldsymbol{\Phi}$.</td>
                </tr>
                <tr>
                  <td><strong>3. Bình phương &amp; Kỳ vọng</strong></td>
                  <td><code>Mod 06</code></td>
                  <td>$\text{Bias}_D = \mathbb{E}_D[\hat{f}(\boldsymbol{x};D)] - f(\boldsymbol{x})$ (<strong>không có bình phương</strong>); chỉ $\text{Bias}_D^2$, $\text{Variance}_D$ và nhiễu $\sigma^2$ mới có bình phương bên trong $\mathbb{E}[\cdot]$.</td>
                </tr>
                <tr>
                  <td><strong>4. Toán tử RL ($\max$, $\operatorname{argmax}$)</strong></td>
                  <td><code>Mod 17</code></td>
                  <td>Value Iteration dùng $\max_a$ và vế phải dùng <strong>$V_t(s')$</strong> (chưa phải $V^*$); Policy Improvement dùng $\operatorname{argmax}_a$; luôn kiểm tra đủ $\sum_{s'} P(s'|s,a)$.</td>
                </tr>
                <tr>
                  <td><strong>5. Phân biệt 5 Optimizer</strong></td>
                  <td><code>Mod 15–16</code></td>
                  <td>Momentum: $\boldsymbol{v}_t$ (trung bình $\boldsymbol{g}_t$); RMSProp: $\boldsymbol{s}_t$ ($\boldsymbol{g}_t^2$) ở mẫu $\sqrt{\boldsymbol{s}_t+\varepsilon}$; NGD: chia $\|\boldsymbol{g}_t\|_2$; CW-NGD: $\operatorname{sign}(\boldsymbol{g}_t)$; Adam: kết hợp $\hat{\boldsymbol{v}}_t$ &amp; $\hat{\boldsymbol{s}}_t$.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="callout callout-intuition">
            <span class="callout-title">💡 Mẹo Luyện Tay 30 Phút Trước Ngày Thi (Sau khi in &amp; dán 8 Tab)</span>
            <p>Lấy đúng xấp tài liệu vừa in và <strong>tự bịa số mới</strong> cho 4 dạng tính tay: (1) 1 bài đếm tham số MLP đổi kích thước ảnh + thử bỏ bias; (2) 1 bài Monte Carlo với $\gamma = 0.5$; (3) 1 bài TD 2 bước liên tiếp có lặp trạng thái; (4) 1 bài Perceptron cổng <code>OR</code> / <code>NAND</code> — tự lật tab giải 1 vòng để vào phòng thi tra cứu dưới 10 giây/câu.</p>
          </div>
        </div>
      `
    }
  ]
});
