window.ML_MODULES.push({
  id: "s09_discriminant",
  order: 9,
  code: "MOD 09 · DISCRIMINANT",
  title: "Phân tích Biệt thức: QDA, LDA, Gaussian Naive Bayes & CDA",
  sourceFile: "CS2229_Discriminant_Analysis.pdf",
  examRef: "Câu 16, 17, 18, 19, 20",
  sheets: [
    {
      title: "1. Phân rã Độ phân tán (TSS = BSS + WSS), Tỷ số η² & Hình học Đám mây điểm",
      slideRange: "Slide 1–25",
      html: String.raw`
        <div class="grid-50-50" style="display:grid; grid-template-columns:1fr 1fr; gap:6px; align-items:stretch;">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>1.1. Bài toán Phân biệt Lớp &amp; Phân rã Tổng Bình phương 1D (Slide 2–12)</h3>
              <ul>
                <li><strong>Động lực (bộ dữ liệu Iris: $n=150$, $K=3$ lớp, $p=4$ đặc trưng):</strong> Biến <em>Petal.Length</em> và <em>Petal.Width</em> tách 3 loài rõ rệt hơn <em>Sepal.Length</em> hay <em>Sepal.Width</em>. Câu hỏi đặt ra: <em>Biến nào phân biệt các lớp tốt nhất?</em></li>
                <li>Với 1 biến $X$ và $K$ lớp $C_1,\dots,C_K$ (cỡ mẫu $n_k$, tổng $n = \sum_{k=1}^K n_k$), gọi trung bình toàn cục $\bar{x} = \frac{1}{n}\sum_{i=1}^n x_i$ và trung bình lớp $k$ là $\bar{x}_k = \frac{1}{n_k}\sum_{i=1}^{n_k} x_{ik}$. Phân rã sai lệch $(x_{ik} - \bar{x}) = (\bar{x}_k - \bar{x}) + (x_{ik} - \bar{x}_k)$:</li>
              </ul>
              <div class="formula-box">
                $$\underbrace{\sum_{k=1}^K\sum_{i=1}^{n_k}(x_{ik}-\bar{x})^2}_{\mathrm{tss}\text{ (Tổng phân tán)}} = \underbrace{\sum_{k=1}^K n_k(\bar{x}_k-\bar{x})^2}_{\mathrm{bss}\text{ (Giữa các lớp)}} + \underbrace{\sum_{k=1}^K\sum_{i=1}^{n_k}(x_{ik}-\bar{x}_k)^2}_{\mathrm{wss} = \sum_{k=1}^K \mathrm{ss}_k\text{ (Trong từng lớp)}}$$
              </div>
              <ul>
                <li><strong>Tỷ số tương quan bình phương (Pearson):</strong> $\eta^2(X,Y) = \frac{\mathrm{bss}}{\mathrm{tss}} \in [0, 1]$. <strong>Tỷ số $F$ (Fisher):</strong> $F = \frac{\mathrm{bss}/(K-1)}{\mathrm{wss}/(n-K)}$. Cả $\eta^2$ và $F$ càng lớn thì các lớp tách biệt càng rõ.</li>
              </ul>
            </div>

            <div class="card" style="flex:1;">
              <h3>1.2. Góc nhìn Hình học trong $\mathbb{R}^p$ &amp; Phân rã Hiệp phương sai (Slide 13–25)</h3>
              <ul>
                <li>Mỗi mẫu $\mathbf{x}_i \in \mathbb{R}^p$ có <strong>trọng tâm toàn cục</strong> $\mathbf{g} = \sum_{k=1}^K \frac{n_k}{n}\mathbf{g}_k$ (mean-centered $\implies \mathbf{g}=\mathbf{0}$) và <strong>trọng tâm lớp $k$</strong> là $\mathbf{g}_k$. Gọi $\mathbf{X} \in \mathbb{R}^{n\times p}$ quy tâm quanh $\mathbf{g}$, $\mathbf{X}_k \in \mathbb{R}^{n_k\times p}$ quy tâm quanh $\mathbf{g}_k$, và $\mathbf{Y} \in \{0,1\}^{n\times K}$ là ma trận chỉ thị lớp:</li>
              </ul>
              <table class="compact-table">
                <thead>
                  <tr>
                    <th style="width:20%;">Loại phân tán</th>
                    <th style="width:42%;">Ma trận Tổng Bình phương (SS)</th>
                    <th style="width:38%;">Ma trận Hiệp phương sai ($\div (n-1)$)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Toàn phần</strong></td>
                    <td>$\mathrm{TSS} = \mathbf{X}^\top\mathbf{X}$</td>
                    <td>$\mathbf{V} = \frac{1}{n-1}\mathbf{X}^\top\mathbf{X}$</td>
                  </tr>
                  <tr>
                    <td><strong>Trong lớp</strong></td>
                    <td>$\mathrm{WSS} = \sum_{k=1}^K \mathbf{X}_k^\top\mathbf{X}_k = \mathbf{X}^\top(\mathbf{I}-\mathbf{P}_Y)\mathbf{X}$</td>
                    <td>$\mathbf{W} = \sum_{k=1}^K \frac{n_k-1}{n-1}\mathbf{W}_k$, $\mathbf{W}_k = \frac{1}{n_k-1}\mathbf{X}_k^\top\mathbf{X}_k$</td>
                  </tr>
                  <tr>
                    <td><strong>Giữa lớp</strong></td>
                    <td>$\mathrm{BSS} = \sum_{k=1}^K n_k(\mathbf{g}_k-\mathbf{g})(\mathbf{g}_k-\mathbf{g})^\top = \mathbf{X}^\top\mathbf{P}_Y\mathbf{X}$</td>
                    <td>$\mathbf{B} = \sum_{k=1}^K \frac{n_k}{n-1}(\mathbf{g}_k-\mathbf{g})(\mathbf{g}_k-\mathbf{g})^\top$</td>
                  </tr>
                </tbody>
              </table>
              <div class="formula-box">
                $$\text{Với }\mathbf{P}_Y = \mathbf{Y}(\mathbf{Y}^\top\mathbf{Y})^{-1}\mathbf{Y}^\top: \qquad \mathrm{TSS} = \mathrm{BSS} + \mathrm{WSS} \qquad \text{và} \qquad \mathbf{V} = \mathbf{B} + \mathbf{W}$$
              </div>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <figure class="slide-fig">
              <img src="assets/slides/s09_discriminant_p025.png" alt="Slide 25: Phân rã tổng phân tán thành giữa các lớp và trong từng lớp" style="max-height:370px;" />
              <figcaption>Slide 25: Minh họa $\mathbf{V} = \mathbf{B} + \mathbf{W}$ — Toàn bộ đám mây quanh $\mathbf{g}$ tách thành khoảng cách các tâm $\mathbf{g}_k$ tới $\mathbf{g}$ (Between) và độ xòe bên trong từng cụm $C_k$ (Within).</figcaption>
            </figure>

            <div class="callout callout-intuition">
              <span class="callout-title">💡 Giải thích "Dành cho người học chậm": Tại sao phải tách $\mathbf{V} = \mathbf{B} + \mathbf{W}$?</span>
              <p>Hãy tưởng tượng 3 lớp học sinh đứng trên sân trường. Muốn phân biệt 3 lớp dễ nhất, ta cần hai yếu tố đồng thời: (1) <strong>Trưởng nhóm của 3 lớp đứng cách xa nhau</strong> ($\mathbf{B}$ lớn — Between-class), và (2) <strong>Thành viên mỗi lớp tụm sát quanh trưởng nhóm của mình</strong> ($\mathbf{W}$ nhỏ — Within-class). Nếu chỉ nhìn độ tản mác chung $\mathbf{V}$, ta không biết đó là do các lớp tách xa nhau hay do nội bộ từng lớp bị loãng!</p>
            </div>

            <div class="card" style="flex:1;">
              <h3>1.3. Từ điển Ký hiệu (Slide UIT &harr; Đề thi)</h3>
              <table class="compact-table">
                <thead>
                  <tr><th style="width:26%;">Ký hiệu Slide</th><th style="width:28%;">Ký hiệu Đề thi / Bayes</th><th style="width:46%;">Ý nghĩa</th></tr>
                </thead>
                <tbody>
                  <tr><td>$n,\; p,\; K$</td><td>$N,\; d,\; K$</td><td>Số mẫu, số chiều đặc trưng, số lớp phân loại.</td></tr>
                  <tr><td>$\mathbf{g}_k,\; \mathbf{W}_k$</td><td>$\hat{\boldsymbol{\mu}}_k,\; \hat{\boldsymbol{\Sigma}}_k$</td><td>Vector trung bình (centroid) và ma trận hiệp phương sai lớp $k$.</td></tr>
                  <tr><td>$\mathbf{W}$</td><td>$\hat{\boldsymbol{\Sigma}}$ (hoặc $\frac{n-K}{n-1}\hat{\boldsymbol{\Sigma}}$)</td><td>Ma trận hiệp phương sai gộp chung trong lớp (pooled covariance).</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "2. CDA Khám phá (Exploratory): Tìm Trục Chiếu Biệt thức Tối ưu & Phép chiếu Xiên",
      slideRange: "Slide 26–40",
      html: String.raw`
        <div style="display:flex; flex-direction:column; gap:6px; flex:1;">
          <div class="card">
            <h3>2.1. Tìm Trục Chiếu Biệt thức $\Delta_{\mathbf{u}}$ &amp; Khác biệt với PCA Trực giao (Slide 26–40)</h3>
            <div class="grid-55-45" style="gap:8px; align-items:center;">
              <ul>
                <li><strong>Vấn đề với từng trục gốc:</strong> Chiếu lên $X_1$ tách được lớp 1 nhưng lớp 2 và 3 chồng lấn; chiếu lên $X_2$ tách lớp 3 nhưng lớp 1 và 2 chồng lấn. Ta cần tìm trục $\Delta_{\mathbf{u}}$ theo phương $\mathbf{u}$ sao cho tổ hợp tuyến tính $\mathbf{z} = \mathbf{X}\mathbf{u}$ tách cả $K$ lớp tốt nhất.</li>
                <li><strong>Xung đột hai mục tiêu:</strong> Ta vừa muốn $\max\{\mathbf{u}^\top \mathbf{B} \mathbf{u}\}$ (phương $\mathbf{u}_a$ nối các tâm $\mathbf{g}_1, \mathbf{g}_2$), vừa muốn $\min\{\mathbf{u}^\top \mathbf{W} \mathbf{u}\}$ (phương $\mathbf{u}_b$ vuông góc trục chính elip). Tổng quát $\mathbf{u}_a \neq \mathbf{u}_b$, nên không thể tối ưu độc lập cả hai!</li>
                <li><strong>Kết quả:</strong> Cả hai tiêu chuẩn tỷ số ($\eta^2$ và Fisher $F$) cho <strong>cùng hướng biệt thức tối ưu $\mathbf{u}$</strong> với $\rho = \frac{\lambda}{1-\lambda}$. Khác PCA thông thường, CDA dùng metric $\mathbf{V}^{-1}$ hoặc $\mathbf{W}^{-1}$ nên tạo phép chiếu <strong>xiên (oblique)</strong> để tránh chồng lấn các cụm elip.</li>
              </ul>
              <div class="formula-box" style="margin:0;">
                $$\text{Từ }\mathbf{u}^\top\mathbf{V}\mathbf{u} = \mathbf{u}^\top\mathbf{W}\mathbf{u} + \mathbf{u}^\top\mathbf{B}\mathbf{u}:$$
                $$\max_{\mathbf{u}}\frac{\mathbf{u}^\top\mathbf{B}\mathbf{u}}{\mathbf{u}^\top\mathbf{V}\mathbf{u}}\;(\eta^2)\iff \mathbf{V}^{-1}\mathbf{B}\mathbf{u} = \lambda\mathbf{u}$$
                $$\max_{\mathbf{u}}\frac{\mathbf{u}^\top\mathbf{B}\mathbf{u}}{\mathbf{u}^\top\mathbf{W}\mathbf{u}}\;(F)\iff \mathbf{W}^{-1}\mathbf{B}\mathbf{u} = \rho\mathbf{u}$$
              </div>
            </div>
          </div>

          <div class="grid-2" style="flex:1;">
            <figure class="slide-fig tall">
              <img src="assets/slides/s09_discriminant_p031.png" alt="Slide 31: Trục biệt thức Z tách 3 lớp" />
              <figcaption>Slide 31: Trục biệt thức $Z$ ($\Delta_{\mathbf{u}}$) tìm được hướng kết hợp tối ưu tách đồng thời cả 3 cụm tốt hơn chiếu lên $X_1$ hay $X_2$.</figcaption>
            </figure>

            <figure class="slide-fig tall">
              <img src="assets/slides/s09_discriminant_p040.png" alt="Slide 40: Chiếu xiên CDA vs chiếu trực giao PCA" />
              <figcaption>Slide 40: Phép chiếu xiên (oblique) theo metric $\mathbf{W}^{-1}$ (hình trên) tách rời hai cụm elip tốt hơn hẳn phép chiếu trực giao thông thường (hình dưới).</figcaption>
            </figure>
          </div>
        </div>
      `
    },
    {
      title: "3. CDA Dự đoán (Predictive): Khoảng cách Mahalanobis & Phân lớp Điểm mới",
      slideRange: "Slide 41–46",
      html: String.raw`
        <div style="display:flex; flex-direction:column; gap:6px; flex:1;">
          <div class="grid-55-45">
            <div class="card">
              <h3>3.1. Khoảng cách Mahalanobis &amp; Quy tắc Phân lớp CDA (Slide 41–46)</h3>
              <ul>
                <li><strong>Khoảng cách tổng quát với Metric $\mathbf{M} \succ 0$:</strong> $d_{\mathbf{M}}^2(\mathbf{x}_i, \mathbf{x}_l) = (\mathbf{x}_i - \mathbf{x}_l)^\top\mathbf{M}(\mathbf{x}_i - \mathbf{x}_l)$. CDA chọn $\mathbf{M} = \mathbf{W}^{-1}$ tạo ra <strong>khoảng cách Mahalanobis</strong>, gán $\mathbf{x}_i$ vào lớp $C_k$ có $d^2(\mathbf{x}_i, \mathbf{g}_k)$ nhỏ nhất:</li>
              </ul>
              <div class="formula-box">
                $$\begin{aligned} d^2(\mathbf{x}_i, \mathbf{g}_k) &= (\mathbf{x}_i - \mathbf{g}_k)^\top \mathbf{W}^{-1}(\mathbf{x}_i - \mathbf{g}_k) = \mathbf{x}_i^\top\mathbf{W}^{-1}\mathbf{x}_i - 2\mathbf{g}_k^\top\mathbf{W}^{-1}\mathbf{x}_i + \mathbf{g}_k^\top\mathbf{W}^{-1}\mathbf{g}_k \\ &\implies \hat{y}(\mathbf{x}_i) = \arg\max_k \left\{ 2\mathbf{g}_k^\top\mathbf{W}^{-1}\mathbf{x}_i - \mathbf{g}_k^\top\mathbf{W}^{-1}\mathbf{g}_k \right\} \end{aligned}$$
              </div>
              <p><em>Nhận xét:</em> Vì $\mathbf{x}_i^\top\mathbf{W}^{-1}\mathbf{x}_i$ không phụ thuộc vào chỉ số lớp $k$, quy tắc tối thiểu khoảng cách Mahalanobis quy về hàm phân lớp <strong>tuyến tính</strong> theo $\mathbf{x}_i$.</p>
            </div>

            <div class="callout callout-intuition" style="display:flex; flex-direction:column; justify-content:center;">
              <span class="callout-title">💡 Trực giác Mahalanobis: "Thước đo co giãn theo dáng elip"</span>
              <p>Khoảng cách Euclidean coi mọi hướng đều bình đẳng (đồng mức là đường tròn). Nhưng nếu đám mây dữ liệu dẹt ngang (phương sai ngang lớn, dọc nhỏ), việc lệch $2$ đơn vị theo chiều ngang vẫn nằm sâu trong đám mây, còn lệch $2$ đơn vị theo chiều dọc đã bay hẳn ra ngoài rìa!</p>
              <p style="margin-top:4px;">Phép nhân nghịch đảo $\mathbf{W}^{-1}$ tự động <strong>chia nhỏ</strong> độ lệch theo phương xòe rộng và <strong>phạt nặng</strong> độ lệch theo phương hẹp — tương đương biến đổi hình elip thành đường tròn chuẩn trước khi đo khoảng cách!</p>
            </div>
          </div>

          <div class="grid-2" style="flex:1;">
            <figure class="slide-fig tall">
              <img src="assets/slides/s09_discriminant_p044.png" alt="Slide 44: Euclidean vs Mahalanobis" />
              <figcaption>Slide 44: Hai điểm $\mathbf{x}_i, \mathbf{x}_l$ nằm trên cùng đường đồng mức elip nên có <strong>cùng khoảng cách Mahalanobis</strong> tới tâm $\mathbf{g}_k$, dù khoảng cách Euclidean rất khác nhau.</figcaption>
            </figure>

            <figure class="slide-fig tall">
              <img src="assets/slides/s09_discriminant_p046.png" alt="Slide 46: Phân lớp 3 điểm A, B, C theo CDA" />
              <figcaption>Slide 46: Ví dụ gán nhãn 3 điểm mới $A, B, C$ bằng cách tính khoảng cách Mahalanobis $d^2(\cdot, \mathbf{g}_k)$ tới 3 tâm cụm: $A \to C_2,\; B \to C_1,\; C \to C_3$.</figcaption>
            </figure>
          </div>
        </div>
      `
    },
    {
      title: "4. Giới hạn CDA Hình học & Nền tảng Phân tích Biệt thức Xác suất (GDA)",
      slideRange: "Slide 47–53",
      html: String.raw`
        <div class="grid-50-50" style="display:grid; grid-template-columns:1.1fr 1fr; gap:6px; align-items:stretch;">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <figure class="slide-fig tall" style="flex:1;">
              <img src="assets/slides/s09_discriminant_p047.png" alt="Slide 47: Giới hạn của CDA khi hiệp phương sai khác nhau" />
              <figcaption>Slide 47: Khi lớp 1 (hẹp, tròn/nhỏ) và lớp 2 (rộng, xoay lệch trục) có ma trận hiệp phương sai $\boldsymbol{\Sigma}_k$ hoặc xác suất tiên nghiệm $\pi_k$ khác nhau, CDA dùng một ma trận chung $\mathbf{W}^{-1}$ trở nên kém tối ưu.</figcaption>
            </figure>

            <div class="card">
              <h3>4.1. Hạn chế Cốt lõi của CDA Hình học (Slide 47)</h3>
              <ul>
                <li>CDA gộp chung toàn bộ lớp thành một ma trận hiệp phương sai $\mathbf{W}$ và ngầm coi các lớp xuất hiện đồng đều ($\pi_k = 1/K$).</li>
                <li>Khi một lớp rất nhỏ/tụ đặc và lớp kia xòe rộng hoặc lệch tỷ lệ mẫu ($\pi_1 \neq \pi_2$), đường biên trung trực Mahalanobis sẽ cắt sai vào cụm có phương sai nhỏ &rarr; cần chuyển sang khung <strong>Xác suất Bayes (Generative Gaussian)</strong>!</li>
              </ul>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>4.2. Bayes Classifier &amp; Phân bố Chuẩn Nhiều chiều (Slide 48–52)</h3>
              <ul>
                <li><strong>Quy tắc Bayes tối ưu (tối thiểu lỗi 0–1):</strong> Gán $\mathbf{x}$ vào lớp $k$ có hậu nghiệm $P(y=k \mid X=\mathbf{x}) = \frac{f_k(\mathbf{x})\pi_k}{\sum_{j=1}^K f_j(\mathbf{x})\pi_j}$ lớn nhất, với $\pi_k = P(y=k)$ là xác suất tiên nghiệm và $f_k(\mathbf{x})$ là mật độ có điều kiện lớp.</li>
                <li><strong>Giả định Gaussian nhiều chiều ($\mathbf{x} \mid C_k \sim \mathcal{N}(\boldsymbol{\mu}_k, \boldsymbol{\Sigma}_k)$):</strong></li>
              </ul>
              <div class="formula-box">
                $$f_k(\mathbf{x}) = \frac{1}{(2\pi)^{p/2}|\boldsymbol{\Sigma}_k|^{1/2}}\exp\!\left\{-\frac{1}{2}(\mathbf{x}-\boldsymbol{\mu}_k)^\top \boldsymbol{\Sigma}_k^{-1}(\mathbf{x}-\boldsymbol{\mu}_k)\right\}$$
              </div>
              <p><strong>Ước lượng tham số từ dữ liệu huấn luyện (cỡ $n_k$ ở lớp $k$):</strong></p>
              <div class="formula-box">
                $$\hat{\pi}_k = \frac{n_k}{n}, \qquad \hat{\boldsymbol{\mu}}_k = \mathbf{g}_k = \frac{1}{n_k}\sum_{i\in C_k}\mathbf{x}_i, \qquad \hat{\boldsymbol{\Sigma}}_k = \frac{1}{n_k-1}\mathbf{X}_k^\top\mathbf{X}_k$$
              </div>
            </div>

            <div class="card" style="flex:1;">
              <h3>4.3. Rút ra Hàm Biệt thức Tổng quát $\delta_k(\mathbf{x})$ (Slide 53)</h3>
              <p>Vì hàm $\ln(\cdot)$ đồng biến, tối đa hóa $\hat{\pi}_k \hat{f}_k(\mathbf{x})$ tương đương tối đa hóa $\ln\hat{\pi}_k + \ln\hat{f}_k(\mathbf{x})$. Bỏ hằng số $-\frac{p}{2}\ln(2\pi)$ không phụ thuộc $k$, ta thu được <strong>hàm biệt thức tổng quát</strong>:</p>
              <div class="formula-box">
                $$\begin{aligned}
                \delta_k(\mathbf{x}) &= \ln\hat{\pi}_k - \frac{1}{2}\ln|\hat{\boldsymbol{\Sigma}}_k| - \frac{1}{2}(\mathbf{x}-\hat{\boldsymbol{\mu}}_k)^\top \hat{\boldsymbol{\Sigma}}_k^{-1}(\mathbf{x}-\hat{\boldsymbol{\mu}}_k) \\
                &= \ln\hat{\pi}_k - \frac{1}{2}\ln|\hat{\boldsymbol{\Sigma}}_k| - \frac{1}{2}\Big[\underbrace{\mathbf{x}^\top\hat{\boldsymbol{\Sigma}}_k^{-1}\mathbf{x}}_{\text{bậc 2 theo }\mathbf{x}} - \underbrace{2\mathbf{x}^\top\hat{\boldsymbol{\Sigma}}_k^{-1}\hat{\boldsymbol{\mu}}_k}_{\text{bậc 1 (tuyến tính)}} + \underbrace{\hat{\boldsymbol{\mu}}_k^\top\hat{\boldsymbol{\Sigma}}_k^{-1}\hat{\boldsymbol{\mu}}_k}_{\text{hằng theo }\mathbf{x}}\Big]
                \end{aligned}$$
              </div>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "5. Từ δ_k(x) Suy ra 4 Mô hình: QDA, LDA, CDA & Gaussian Naive Bayes",
      slideRange: "Slide 54–57 · Câu 16–19",
      html: String.raw`
        <div class="grid-2">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>5.1. QDA (Quadratic Discriminant Analysis — $\hat{\boldsymbol{\Sigma}}_k$ riêng)</h3>
              <ul>
                <li><strong>Giả định:</strong> Mỗi lớp $k$ giữ nguyên ma trận hiệp phương sai riêng $\hat{\boldsymbol{\Sigma}}_k$ đầy đủ (có thể kích thước, độ dẹt và góc xoay khác nhau).</li>
                <li><strong>Hàm biệt thức:</strong> Giữ nguyên toàn bộ biểu thức $\delta_k(\mathbf{x})$ tổng quát:
                  <div class="formula-box">
                    $$\delta_k(\mathbf{x}) = -\frac{1}{2}\mathbf{x}^\top\hat{\boldsymbol{\Sigma}}_k^{-1}\mathbf{x} + \mathbf{x}^\top\hat{\boldsymbol{\Sigma}}_k^{-1}\hat{\boldsymbol{\mu}}_k - \frac{1}{2}\hat{\boldsymbol{\mu}}_k^\top\hat{\boldsymbol{\Sigma}}_k^{-1}\hat{\boldsymbol{\mu}}_k - \frac{1}{2}\ln|\hat{\boldsymbol{\Sigma}}_k| + \ln\hat{\pi}_k$$
                  </div>
                </li>
                <li><strong>Biên quyết định ($\delta_k(\mathbf{x}) = \delta_l(\mathbf{x})$):</strong> Vì $\hat{\boldsymbol{\Sigma}}_k \neq \hat{\boldsymbol{\Sigma}}_l$, hạng tử bậc hai $-\frac{1}{2}\mathbf{x}^\top(\hat{\boldsymbol{\Sigma}}_k^{-1}-\hat{\boldsymbol{\Sigma}}_l^{-1})\mathbf{x}$ <em>không triệt tiêu</em> &rarr; đường biên là <strong>mặt bậc hai (parabol, hyperbol, elip)</strong>.</li>
              </ul>
            </div>

            <div class="card" style="flex:1;">
              <h3>5.2. LDA (Linear Discriminant Analysis — $\hat{\boldsymbol{\Sigma}}$ dùng chung)</h3>
              <ul>
                <li><strong>Giả định:</strong> Mọi lớp dùng chung một ma trận hiệp phương sai $\hat{\boldsymbol{\Sigma}}_1 = \dots = \hat{\boldsymbol{\Sigma}}_K = \hat{\boldsymbol{\Sigma}}$ (ước lượng gộp pooled từ $N$ mẫu).</li>
                <li><strong>Triệt tiêu bậc hai:</strong> Cả $-\frac{1}{2}\ln|\hat{\boldsymbol{\Sigma}}|$ lẫn số hạng bậc hai $-\frac{1}{2}\mathbf{x}^\top\hat{\boldsymbol{\Sigma}}^{-1}\mathbf{x}$ đều giống nhau ở mọi lớp $k$ nên bỏ được khi lấy $\arg\max_k$! Chỉ còn lại hàm <strong>tuyến tính</strong>:
                  <div class="formula-box">
                    $$\delta_k(\mathbf{x}) = \mathbf{x}^\top\hat{\boldsymbol{\Sigma}}^{-1}\hat{\boldsymbol{\mu}}_k - \frac{1}{2}\hat{\boldsymbol{\mu}}_k^\top\hat{\boldsymbol{\Sigma}}^{-1}\hat{\boldsymbol{\mu}}_k + \ln\hat{\pi}_k$$
                  </div>
                </li>
                <li><strong>Trường hợp Đẳng hướng (Isotropic $\hat{\boldsymbol{\Sigma}} = \sigma^2\mathbf{I}$):</strong> Contour là các <strong>đường tròn đồng tâm</strong>, biên vẫn là các tia đường thẳng (xuất hiện ở <strong>Câu 17</strong>!).</li>
              </ul>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>5.3. CDA Classifier (Shared $\hat{\boldsymbol{\Sigma}}$ &amp; Equal Priors $\hat{\pi}_k = 1/K$)</h3>
              <ul>
                <li><strong>Giả định bổ sung:</strong> Ngoài dùng chung $\hat{\boldsymbol{\Sigma}}$, giả định mọi lớp có xác suất tiên nghiệm bằng nhau $\hat{\pi}_1 = \dots = \hat{\pi}_K = 1/K$.</li>
                <li><strong>Hàm biệt thức:</strong> Số hạng $\ln\hat{\pi}_k$ cũng triệt tiêu, còn lại đúng hàm tuyến tính của khoảng cách Mahalanobis tối thiểu ở Mục 3.1 (vì $\hat{\boldsymbol{\Sigma}} \propto \mathbf{W}$):
                  <div class="formula-box">
                    $$\delta_k(\mathbf{x}) = \mathbf{x}^\top\hat{\boldsymbol{\Sigma}}^{-1}\hat{\boldsymbol{\mu}}_k - \frac{1}{2}\hat{\boldsymbol{\mu}}_k^\top\hat{\boldsymbol{\Sigma}}^{-1}\hat{\boldsymbol{\mu}}_k$$
                  </div>
                </li>
              </ul>
            </div>

            <div class="card">
              <h3>5.4. Gaussian Naive Bayes (Diagonal $\hat{\boldsymbol{\Sigma}}_k$)</h3>
              <ul>
                <li><strong>Giả định "Ngây thơ":</strong> Các đặc trưng $x_1,\dots,x_p$ <em>độc lập có điều kiện</em> trong mỗi lớp $C_k$ &rarr; mọi hiệp phương sai chéo bằng $0$: $\hat{\boldsymbol{\Sigma}}_k = \mathrm{diag}(\hat{\sigma}_{1k}^2,\dots,\hat{\sigma}_{pk}^2)$.</li>
                <li><strong>Hình dạng &amp; biên:</strong> Contour là elip có <strong>trục thẳng đứng / nằm ngang</strong> (không xoay chéo). Vì phương sai $\hat{\sigma}_{jk}^2$ vẫn có thể khác nhau giữa các lớp nên biên tổng quát là <strong>bậc hai cong nhẹ</strong>:
                  <div class="formula-box">
                    $$\delta_k(\mathbf{x}) = -\frac{1}{2}\sum_{j=1}^p\left[\ln\hat{\sigma}_{jk}^2 + \frac{(x_j-\hat{\mu}_{jk})^2}{\hat{\sigma}_{jk}^2}\right] + \ln\hat{\pi}_k$$
                  </div>
                </li>
              </ul>
            </div>

            <div class="callout callout-intuition" style="flex:1;">
              <span class="callout-title">💡 Trực giác Hệ thống: Cả 4 mô hình chỉ khác nhau ở cấu trúc $\boldsymbol{\Sigma}_k$ và $\pi_k$</span>
              <p>Tất cả đều xuất phát từ đúng 1 quy tắc Bayes Gaussian! Nếu giữ $\boldsymbol{\Sigma}_k$ đầy đủ riêng $\to$ <strong>QDA</strong>; ép $\boldsymbol{\Sigma}_k = \boldsymbol{\Sigma}$ chung $\to$ <strong>LDA</strong>; thêm $\pi_k$ bằng nhau $\to$ <strong>CDA</strong>; ép $\boldsymbol{\Sigma}_k$ thành đường chéo $\to$ <strong>Gaussian Naive Bayes</strong>.</p>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "6. Đồ thị Contour & Đường biên Quyết định 3 Lớp (Chuẩn Đề thi Câu 16–18)",
      slideRange: "Nhận diện Hình vẽ Đề thi · Câu 16, 17, 18",
      html: String.raw`
        <div style="display:flex; flex-direction:column; gap:6px; flex:1;">
          <div class="callout callout-warn">
            <span class="callout-title">⚡ Mẹo nhìn hình nhận diện trong 3 giây (Tránh bẫy Câu 16–18!)</span>
            <ul>
              <li><strong>Bước 1 — Nhìn đường biên phân lớp:</strong> 3 tia <strong>thẳng tắp</strong> $\implies$ chắc chắn là <strong>LDA</strong> (hoặc CDA); đường biên <strong>cong</strong> $\implies$ loại LDA, chỉ còn GNB hoặc QDA.</li>
              <li><strong>Bước 2 — Nhìn trục các elip contour:</strong> Các elip <strong>thẳng đứng / nằm ngang</strong> (song song trục tọa độ, không xoay chéo) $\implies$ <strong>Gaussian Naive Bayes (Câu 16)</strong>; các elip <strong>xoay nghiêng chéo</strong> với độ dẹt khác nhau theo từng cụm $\implies$ <strong>QDA (Câu 18)</strong>!</li>
            </ul>
          </div>

          <div class="grid-2" style="flex:1; gap:8px;">
            <figure class="slide-fig">
              <svg viewBox="0 0 260 135" width="100%" style="max-height:245px; background:#f8fafc; border-radius:4px;" aria-label="Đồ thị contour Gaussian Naive Bayes">
                <path d="M0,0 L135,0 Q125,39 116,61 L0,117 Z" fill="#e2e8f0"/>
                <path d="M135,0 L260,0 L260,135 L220,135 Q163,95 116,61 Q125,39 135,0 Z" fill="#cbd5e1"/>
                <path d="M0,117 L116,61 Q163,95 220,135 L0,135 Z" fill="#94a3b8"/>
                <g fill="none" stroke="#1e293b" stroke-width="1.2">
                  <ellipse cx="73" cy="45" rx="26" ry="30"/>
                  <ellipse cx="73" cy="45" rx="14" ry="17"/>
                  <ellipse cx="187" cy="45" rx="32" ry="19"/>
                  <ellipse cx="187" cy="45" rx="18" ry="10"/>
                  <ellipse cx="118" cy="100" rx="27" ry="26"/>
                  <ellipse cx="118" cy="100" rx="14" ry="14"/>
                </g>
                <path d="M135,0 Q125,39 116,61 M116,61 L0,117 M116,61 Q163,95 220,135" fill="none" stroke="#0f172a" stroke-width="2.2"/>
                <circle cx="73" cy="45" r="3.2" fill="#0f172a"/>
                <rect x="184" y="42" width="6" height="6" fill="#0f172a"/>
                <path d="M114,96 L122,104 M122,96 L114,104" stroke="#0f172a" stroke-width="2.1"/>
                <text x="10" y="16" font-size="10.5" font-weight="800" fill="#1d4ed8">GNB (Câu 16 · Đáp án A)</text>
              </svg>
              <figcaption><strong>Gaussian Naive Bayes (Câu 16):</strong> Elip trục <strong>thẳng đứng / ngang</strong> ($\hat{\boldsymbol{\Sigma}}_k$ đường chéo, không xoay) + biên <strong>cong nhẹ</strong>.</figcaption>
            </figure>

            <figure class="slide-fig">
              <svg viewBox="0 0 260 135" width="100%" style="max-height:245px; background:#f8fafc; border-radius:4px;" aria-label="Đồ thị contour Linear Discriminant Analysis">
                <path d="M0,0 L147,0 L123,54 L0,123 Z" fill="#e2e8f0"/>
                <path d="M147,0 L260,0 L260,135 L194,135 L123,54 Z" fill="#cbd5e1"/>
                <path d="M0,123 L123,54 L194,135 L0,135 Z" fill="#94a3b8"/>
                <g fill="none" stroke="#1e293b" stroke-width="1.2">
                  <circle cx="73" cy="45" r="15"/><circle cx="73" cy="45" r="28"/><circle cx="73" cy="45" r="40"/>
                  <circle cx="187" cy="45" r="15"/><circle cx="187" cy="45" r="28"/>
                  <circle cx="118" cy="100" r="15"/><circle cx="118" cy="100" r="28"/>
                </g>
                <path d="M147,0 L123,54 L0,123 M123,54 L194,135" fill="none" stroke="#0f172a" stroke-width="2.2"/>
                <circle cx="73" cy="45" r="3.2" fill="#0f172a"/>
                <rect x="184" y="42" width="6" height="6" fill="#0f172a"/>
                <path d="M114,96 L122,104 M122,96 L114,104" stroke="#0f172a" stroke-width="2.1"/>
                <text x="10" y="16" font-size="10.5" font-weight="800" fill="#0f766e">LDA (Câu 17 · Đáp án C)</text>
              </svg>
              <figcaption><strong>LDA (Câu 17):</strong> Contour đồng nhất (tròn đồng tâm $\sigma^2\mathbf{I}$ hoặc elip song song) + biên là <strong>3 tia đường thẳng</strong>.</figcaption>
            </figure>

            <figure class="slide-fig">
              <svg viewBox="0 0 260 135" width="100%" style="max-height:245px; background:#f8fafc; border-radius:4px;" aria-label="Đồ thị contour Quadratic Discriminant Analysis">
                <path d="M0,0 L175,0 Q149,32 135,51 Q102,67 73,135 L0,135 Z" fill="#e2e8f0"/>
                <path d="M175,0 L260,0 L260,82 Q180,78 135,51 Q149,32 175,0 Z" fill="#cbd5e1"/>
                <path d="M73,135 Q102,67 135,51 Q180,78 260,82 L260,135 Z" fill="#94a3b8"/>
                <path d="M0,0 L40,0 Q26,20 0,32 Z" fill="#94a3b8"/>
                <g fill="none" stroke="#1e293b" stroke-width="1.2">
                  <ellipse cx="73" cy="45" rx="18" ry="32" transform="rotate(14 73 45)"/>
                  <ellipse cx="73" cy="45" rx="10" ry="17" transform="rotate(14 73 45)"/>
                  <ellipse cx="187" cy="45" rx="36" ry="12" transform="rotate(-30 187 45)"/>
                  <ellipse cx="187" cy="45" rx="20" ry="7" transform="rotate(-30 187 45)"/>
                  <ellipse cx="118" cy="100" rx="18" ry="27" transform="rotate(-14 118 100)"/>
                  <ellipse cx="118" cy="100" rx="10" ry="14" transform="rotate(-14 118 100)"/>
                </g>
                <path d="M175,0 Q149,32 135,51 Q102,67 73,135 M135,51 Q180,78 260,82 M40,0 Q26,20 0,32" fill="none" stroke="#0f172a" stroke-width="2.2"/>
                <circle cx="73" cy="45" r="3.2" fill="#0f172a"/>
                <rect x="184" y="42" width="6" height="6" fill="#0f172a"/>
                <path d="M114,96 L122,104 M122,96 L114,104" stroke="#0f172a" stroke-width="2.1"/>
                <text x="10" y="16" font-size="10.5" font-weight="800" fill="#b91c1c">QDA (Câu 18 · Đáp án B)</text>
              </svg>
              <figcaption><strong>QDA (Câu 18):</strong> Elip <strong>xoay nghiêng &amp; độ dẹt riêng</strong> từng lớp ($\hat{\boldsymbol{\Sigma}}_k$) + biên <strong>cong bậc hai rõ rệt</strong> (có nhánh phụ).</figcaption>
            </figure>

            <figure class="slide-fig">
              <svg viewBox="0 0 260 135" width="100%" style="max-height:245px; background:#f8fafc; border-radius:4px;" aria-label="Đồ thị contour CDA / LDA tổng quát">
                <path d="M0,0 L156,0 L125,58 L0,110 Z" fill="#e2e8f0"/>
                <path d="M156,0 L260,0 L260,135 L210,135 L125,58 Z" fill="#cbd5e1"/>
                <path d="M0,110 L125,58 L210,135 L0,135 Z" fill="#94a3b8"/>
                <g fill="none" stroke="#1e293b" stroke-width="1.2">
                  <ellipse cx="73" cy="45" rx="30" ry="15" transform="rotate(-22 73 45)"/>
                  <ellipse cx="73" cy="45" rx="16" ry="8" transform="rotate(-22 73 45)"/>
                  <ellipse cx="187" cy="45" rx="30" ry="15" transform="rotate(-22 187 45)"/>
                  <ellipse cx="187" cy="45" rx="16" ry="8" transform="rotate(-22 187 45)"/>
                  <ellipse cx="118" cy="100" rx="30" ry="15" transform="rotate(-22 118 100)"/>
                  <ellipse cx="118" cy="100" rx="16" ry="8" transform="rotate(-22 118 100)"/>
                </g>
                <path d="M156,0 L125,58 L0,110 M125,58 L210,135" fill="none" stroke="#0f172a" stroke-width="2.2"/>
                <circle cx="73" cy="45" r="3.2" fill="#0f172a"/>
                <rect x="184" y="42" width="6" height="6" fill="#0f172a"/>
                <path d="M114,96 L122,104 M122,96 L114,104" stroke="#0f172a" stroke-width="2.1"/>
                <text x="10" y="16" font-size="10.5" font-weight="800" fill="#475569">CDA / LDA tổng quát</text>
              </svg>
              <figcaption><strong>CDA / LDA tổng quát:</strong> Elip xoay <strong>cùng hướng &amp; cùng kích thước</strong> ($\hat{\boldsymbol{\Sigma}}$ chung) + đường biên <strong>thẳng</strong>.</figcaption>
            </figure>
          </div>
        </div>
      `
    },
    {
      title: "7. Bảng So sánh Toàn diện, Đếm Tham số (N nhỏ vs. d) & Chốt nhanh Câu 16–20",
      slideRange: "Slide 58 & Tổng kết Đề thi",
      html: String.raw`
        <div style="display:flex; flex-direction:column; gap:6px; flex:1;">
          <div class="card">
            <h3>7.1. Bảng So sánh Toàn diện: QDA vs. LDA vs. Gaussian Naive Bayes vs. CDA</h3>
            <table class="compact-table">
              <thead>
                <tr>
                  <th style="width:16%;">Tiêu chí so sánh</th>
                  <th style="width:22%;">QDA (Quadratic DA)</th>
                  <th style="width:21%;">LDA (Linear DA)</th>
                  <th style="width:22%;">Gaussian Naive Bayes (GNB)</th>
                  <th style="width:19%;">CDA (Classifier)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Giả định $\boldsymbol{\Sigma}_k$</strong></td>
                  <td><strong>Riêng từng lớp</strong> ($\hat{\boldsymbol{\Sigma}}_k$ đầy đủ, xoay nghiêng khác nhau).</td>
                  <td><strong>Dùng chung</strong> ($\hat{\boldsymbol{\Sigma}}_1 = \dots = \hat{\boldsymbol{\Sigma}}_K = \hat{\boldsymbol{\Sigma}}$; riêng: $\sigma^2\mathbf{I}$).</td>
                  <td><strong>Riêng từng lớp nhưng đường chéo</strong> ($\mathrm{diag}(\hat{\sigma}_{1k}^2,\dots,\hat{\sigma}_{pk}^2)$).</td>
                  <td><strong>Dùng chung</strong> ($\hat{\boldsymbol{\Sigma}} \propto \mathbf{W}$).</td>
                </tr>
                <tr>
                  <td><strong>Tiên nghiệm $\pi_k$</strong></td>
                  <td>Tùy ý ($\hat{\pi}_k = n_k / n$).</td>
                  <td>Tùy ý ($\hat{\pi}_k = n_k / n$).</td>
                  <td>Tùy ý ($\hat{\pi}_k = n_k / n$).</td>
                  <td><strong>Bằng nhau</strong> ($\hat{\pi}_k = 1/K$).</td>
                </tr>
                <tr>
                  <td><strong>Contour đồng mức</strong></td>
                  <td>Elip có <strong>hướng xoay &amp; độ dẹt khác nhau</strong>.</td>
                  <td>Elip <strong>cùng hướng &amp; cỡ</strong> (hoặc tròn đồng tâm $\sigma^2\mathbf{I}$).</td>
                  <td>Elip <strong>trục song song trục tọa độ</strong> (không xoay).</td>
                  <td>Elip <strong>cùng hướng &amp; cỡ</strong>.</td>
                </tr>
                <tr>
                  <td><strong>Đường biên quyết định</strong></td>
                  <td><strong>Bậc hai (Quadratic)</strong> — cong mạnh (parabol, hyperbol).</td>
                  <td><strong>Tuyến tính (Linear)</strong> — siêu phẳng / tia thẳng.</td>
                  <td><strong>Bậc hai cong nhẹ</strong> (do $\hat{\sigma}_{jk}^2$ khác nhau giữa các lớp).</td>
                  <td><strong>Tuyến tính (Linear)</strong> — trung trực Mahalanobis.</td>
                </tr>
                <tr>
                  <td><strong>Số tham số ($K$ lớp, $p$ chiều)</strong></td>
                  <td>$K\frac{p(p+1)}{2} + Kp + (K-1)$<br/><em>(Bậc $O(Kp^2)$ — lớn nhất)</em></td>
                  <td>$\frac{p(p+1)}{2} + Kp + (K-1)$<br/><em>(Bậc $O(p^2 + Kp)$ — trung bình)</em></td>
                  <td>$2Kp + (K - 1)$<br/><em>(Bậc $O(Kp)$ — ít nhất khi $p$ lớn)</em></td>
                  <td>$\frac{p(p+1)}{2} + Kp$<br/><em>(Bậc $O(p^2 + Kp)$ — như LDA)</em></td>
                </tr>
                <tr>
                  <td><strong>Overfitting khi $N$ nhỏ vs. $p$ ($d$)</strong></td>
                  <td><strong style="color:#b91c1c;">Rất cao (Dễ overfit nhất!)</strong> — $\hat{\boldsymbol{\Sigma}}_k$ suy biến nếu $n_k \le p$.</td>
                  <td><strong>Trung bình / Thấp hơn QDA</strong> — gộp $N$ mẫu ước lượng 1 $\hat{\boldsymbol{\Sigma}}$.</td>
                  <td><strong style="color:#0f766e;">Thấp nhất (Ổn định nhất)</strong> — chỉ ước lượng $p$ phương sai riêng lẻ.</td>
                  <td><strong>Trung bình / Thấp</strong> — tương tự LDA.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="grid-40-60" style="flex:1;">
            <div class="card">
              <h3>7.2. Vì sao $N$ nhỏ so với $d$ ($p$) thì QDA dễ Overfit nhất?</h3>
              <ul>
                <li><strong>Đếm số tham số (ví dụ $K=3$ lớp, $p=20$ đặc trưng):</strong> Mỗi ma trận đối xứng $p\times p$ có $\frac{p(p+1)}{2} = 210$ phần tử tự do.
                  <br/>&bull; <strong>QDA:</strong> $3 \times 210 + 3 \times 20 + 2 = \mathbf{692}$ tham số! Nếu mỗi lớp chỉ có $n_k = 15 &lt; 20$ mẫu, $\hat{\boldsymbol{\Sigma}}_k$ bị <em>suy biến</em> ($\mathrm{rank} \le n_k-1 &lt; p$, không khả nghịch!).
                  <br/>&bull; <strong>LDA / CDA:</strong> $210 + 60 (+2) \approx \mathbf{272}$ tham số (ước lượng trên cả $N=45$ mẫu).
                  <br/>&bull; <strong>Gaussian Naive Bayes:</strong> $2\times 3\times 20 + 2 = \mathbf{122}$ tham số!
                </li>
                <li><strong>Thứ tự độ phức tạp &amp; nguy cơ overfitting ($N$ nhỏ):</strong> $\mathbf{QDA} \gg \mathbf{LDA} \approx \mathbf{CDA} &gt; \mathbf{GNB}$.</li>
                <li><strong>Bias–Variance:</strong> QDA có <em>Bias thấp</em> (biên cong linh hoạt) nhưng <em>Variance rất cao</em> khi ít dữ liệu; LDA và GNB chấp nhận <em>Bias cao hơn</em> để giảm mạnh Variance.</li>
              </ul>
            </div>

            <div class="callout callout-exam" style="display:flex; flex-direction:column; justify-content:space-between;">
              <div>
                <span class="callout-title">🎯 CHỐT NHANH ĐỀ THI CAO HỌC UIT — CÂU 16, 17, 18, 19, 20</span>
                <table class="compact-table" style="margin-top:4px;">
                  <thead>
                    <tr>
                      <th style="width:14%;">Câu</th>
                      <th style="width:12%;">Đáp án</th>
                      <th style="width:74%;">Dấu hiệu nhận diện &amp; Lý giải cốt lõi</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Câu 16</strong></td>
                      <td><strong>A</strong></td>
                      <td><strong>Gaussian Naive Bayes classifier:</strong> Contour elip trục <em>thẳng đứng / nằm ngang</em> (không xoay chéo do $\hat{\boldsymbol{\Sigma}}_k$ đường chéo), đường biên <em>hơi cong nhẹ</em>.</td>
                    </tr>
                    <tr>
                      <td><strong>Câu 17</strong></td>
                      <td><strong>C</strong></td>
                      <td><strong>Linear Discriminant Analysis classifier:</strong> Đường biên gồm <em>3 tia đoạn thẳng cắt nhau</em> (tuyến tính) và contour đồng nhất (tròn đồng tâm $\sigma^2\mathbf{I}$ — trường hợp riêng của shared $\boldsymbol{\Sigma}$).</td>
                    </tr>
                    <tr>
                      <td><strong>Câu 18</strong></td>
                      <td><strong>B</strong></td>
                      <td><strong>Quadratic Discriminant Analysis classifier:</strong> Contour elip <em>xoay nghiêng &amp; độ dẹt khác nhau</em> theo từng lớp ($\boldsymbol{\Sigma}_k$ riêng), biên <em>cong bậc hai rõ rệt</em> (có nhánh phụ góc trên trái).</td>
                    </tr>
                    <tr>
                      <td><strong>Câu 19</strong></td>
                      <td><strong>C</strong></td>
                      <td><strong>Ưu điểm QDA so với LDA:</strong> Mô hình hóa được <em>ranh giới quyết định phi tuyến</em> (bậc hai) nhờ mỗi lớp có ma trận hiệp phương sai riêng $\boldsymbol{\Sigma}_k$.</td>
                    </tr>
                    <tr>
                      <td><strong>Câu 20</strong></td>
                      <td><strong>A</strong></td>
                      <td><strong>Dễ bị overfitting nhất khi $N$ nhỏ so với $d$:</strong> <strong>Quadratic Discriminant Analysis (QDA)</strong> vì ước lượng riêng $K$ ma trận $\boldsymbol{\Sigma}_k$ ($O(Kd^2)$ tham số).</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p style="margin-top:4px; color:#78350f; border-top:1px dashed #f59e0b; padding-top:4px;">
                <strong>Quy tắc chọn nhanh:</strong> $N$ nhỏ $\to$ tránh QDA; Đặc trưng tương quan &amp; biên thẳng $\to$ LDA/CDA; Chiều $p$ rất lớn &amp; ít mẫu $\to$ GNB; Nhiều dữ liệu &amp; cụm xoay khác hướng $\to$ QDA.
              </p>
            </div>
          </div>
        </div>
      `
    }
  ]
});
