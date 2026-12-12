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
        <div class="grid-60-40">
          <div style="display:flex; flex-direction:column; gap:5px;">
            <div class="card">
              <h3>1.1. Bài toán Phân biệt Lớp &amp; Phân rã Tổng Bình phương 1D (Slide 2–12)</h3>
              <ul>
                <li><strong>Động lực (bộ dữ liệu Iris: $n=150$, $K=3$ lớp, $p=4$ đặc trưng):</strong> Biến <em>Petal.Length</em> và <em>Petal.Width</em> tách 3 loài rõ rệt hơn <em>Sepal.Length</em> hay <em>Sepal.Width</em>. Câu hỏi đặt ra: <em>Biến nào phân biệt các lớp tốt nhất?</em></li>
                <li>Với 1 biến $X$ và $K$ lớp $C_1,\dots,C_K$ (cỡ mẫu $n_k$, tổng $n = \sum_{k=1}^K n_k$), gọi trung bình toàn cục $\bar{x} = \frac{1}{n}\sum_{i=1}^n x_i$ và trung bình lớp $k$ là $\bar{x}_k = \frac{1}{n_k}\sum_{i=1}^{n_k} x_{ik}$. Ta phân rã sai lệch $(x_{ik} - \bar{x}) = (\bar{x}_k - \bar{x}) + (x_{ik} - \bar{x}_k)$:</li>
              </ul>
              <div class="formula-box">
                $$\underbrace{\sum_{k=1}^K\sum_{i=1}^{n_k}(x_{ik}-\bar{x})^2}_{\mathrm{tss}\text{ (Tổng phân tán)}} = \underbrace{\sum_{k=1}^K n_k(\bar{x}_k-\bar{x})^2}_{\mathrm{bss}\text{ (Giữa các lớp)}} + \underbrace{\sum_{k=1}^K\sum_{i=1}^{n_k}(x_{ik}-\bar{x}_k)^2}_{\mathrm{wss} = \sum_{k=1}^K \mathrm{ss}_k\text{ (Trong từng lớp)}}$$
              </div>
              <ul>
                <li><strong>Tỷ số tương quan bình phương (Karl Pearson):</strong> $\eta^2(X,Y) = \frac{\mathrm{bss}}{\mathrm{tss}} \in [0, 1]$ ($\eta^2=0$ khi mọi $\bar{x}_k$ bằng nhau; $\eta^2=1$ khi không có phân tán trong từng lớp).</li>
                <li><strong>Tỷ số $F$ (R.A. Fisher):</strong> $F = \frac{\mathrm{bss}/(K-1)}{\mathrm{wss}/(n-K)}$. Cả $\eta^2$ và $F$ càng lớn thì các lớp tách biệt càng rõ (phân tán <em>giữa</em> các nhóm lớn hơn nhiều so với <em>bên trong</em> mỗi nhóm).</li>
              </ul>
            </div>

            <div class="card">
              <h3>1.2. Góc nhìn Hình học trong $\mathbb{R}^p$ &amp; Phân rã Ma trận Hiệp phương sai (Slide 13–25)</h3>
              <ul>
                <li>Mỗi quan sát $\mathbf{x}_i \in \mathbb{R}^p$ là một điểm trong không gian $p$ chiều. <strong>Trọng tâm toàn cục (global centroid)</strong> là $\mathbf{g} = [\bar{x}_1,\dots,\bar{x}_p]^\top$ (nếu đã quy tâm mean-centered thì $\mathbf{g} = \mathbf{0}$), còn <strong>trọng tâm lớp $k$</strong> là $\mathbf{g}_k = [\bar{x}_{1k},\dots,\bar{x}_{pk}]^\top$, thỏa $\mathbf{g} = \sum_{k=1}^K \frac{n_k}{n}\mathbf{g}_k$.</li>
                <li>Gọi $\mathbf{X} \in \mathbb{R}^{n\times p}$ là ma trận dữ liệu quy tâm quanh $\mathbf{g}$, $\mathbf{X}_k \in \mathbb{R}^{n_k\times p}$ quy tâm quanh $\mathbf{g}_k$, và $\mathbf{Y} \in \{0,1\}^{n\times K}$ là ma trận chỉ thị lớp ($Y_{ik}=1$ nếu mẫu $i \in C_k$):</li>
              </ul>
              <table class="compact-table">
                <thead>
                  <tr>
                    <th style="width:22%;">Loại phân tán</th>
                    <th style="width:41%;">Ma trận Tổng Bình phương (SS)</th>
                    <th style="width:37%;">Ma trận Hiệp phương sai ($\div (n-1)$)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Toàn phần (Total)</strong></td>
                    <td>$\mathrm{TSS} = \mathbf{X}^\top\mathbf{X}$</td>
                    <td>$\mathbf{V} = \frac{1}{n-1}\mathbf{X}^\top\mathbf{X}$</td>
                  </tr>
                  <tr>
                    <td><strong>Trong lớp (Within)</strong></td>
                    <td>$\mathrm{WSS} = \sum_{k=1}^K \mathbf{X}_k^\top\mathbf{X}_k = \mathbf{X}^\top\big(\mathbf{I}-\mathbf{Y}(\mathbf{Y}^\top\mathbf{Y})^{-1}\mathbf{Y}^\top\big)\mathbf{X}$</td>
                    <td>$\mathbf{W} = \sum_{k=1}^K \frac{n_k-1}{n-1}\mathbf{W}_k$, với $\mathbf{W}_k = \frac{1}{n_k-1}\mathbf{X}_k^\top\mathbf{X}_k$</td>
                  </tr>
                  <tr>
                    <td><strong>Giữa lớp (Between)</strong></td>
                    <td>$\mathrm{BSS} = \sum_{k=1}^K n_k(\mathbf{g}_k-\mathbf{g})(\mathbf{g}_k-\mathbf{g})^\top = \mathbf{X}^\top\mathbf{Y}(\mathbf{Y}^\top\mathbf{Y})^{-1}\mathbf{Y}^\top\mathbf{X}$</td>
                    <td>$\mathbf{B} = \sum_{k=1}^K \frac{n_k}{n-1}(\mathbf{g}_k-\mathbf{g})(\mathbf{g}_k-\mathbf{g})^\top$</td>
                  </tr>
                </tbody>
              </table>
              <div class="formula-box" style="margin-top:2px;">
                $$\text{Định lý Phân rã Ma trận: } \quad \mathrm{TSS} = \mathrm{BSS} + \mathrm{WSS} \qquad \text{và} \qquad \mathbf{V} = \mathbf{B} + \mathbf{W}$$
              </div>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:5px;">
            <figure class="slide-fig">
              <img src="assets/slides/s09_discriminant_p025.png" alt="Slide 25: Phân rã tổng phân tán thành giữa các lớp và trong từng lớp" style="max-height:70mm;" />
              <figcaption>Slide 25: Minh họa $\mathbf{V} = \mathbf{B} + \mathbf{W}$ — Toàn bộ đám mây quanh $\mathbf{g}$ tách thành khoảng cách các tâm $\mathbf{g}_k$ tới $\mathbf{g}$ (Between) và độ xòe bên trong từng cụm $C_k$ (Within).</figcaption>
            </figure>

            <div class="callout callout-intuition">
              <span class="callout-title">💡 Giải thích "Dành cho người học chậm": Tại sao phải tách $\mathbf{V} = \mathbf{B} + \mathbf{W}$?</span>
              Hãy tưởng tượng 3 lớp học sinh đứng trên sân trường. Muốn phân biệt 3 lớp dễ nhất, ta cần hai yếu tố xảy ra đồng thời: (1) <strong>Trưởng nhóm của 3 lớp đứng cách xa nhau</strong> ($\mathbf{B}$ lớn — Between-class dispersion), và (2) <strong>Thành viên mỗi lớp đứng tụm sát quanh trưởng nhóm của mình</strong> ($\mathbf{W}$ nhỏ — Within-class dispersion). Nếu chỉ xét độ tản mác chung $\mathbf{V}$, ta không biết đó là do các lớp tách xa nhau hay do nội bộ từng lớp bị loãng!
            </div>

            <div class="card">
              <h3>1.3. Từ điển Ký hiệu (Slide UIT &harr; Đề thi)</h3>
              <table class="compact-table">
                <thead>
                  <tr><th style="width:26%;">Ký hiệu Slide</th><th style="width:26%;">Ký hiệu Đề thi / Bayes</th><th style="width:48%;">Ý nghĩa</th></tr>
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
      title: "2. Phân tích Biệt thức Chính tắc (CDA): Trục Chiếu Tối ưu & Khoảng cách Mahalanobis",
      slideRange: "Slide 26–47",
      html: String.raw`
        <div class="grid-60-40">
          <div style="display:flex; flex-direction:column; gap:5px;">
            <div class="card">
              <h3>2.1. CDA Khám phá (Exploratory): Tìm Trục Chiếu Phân tách Tốt nhất (Slide 26–40)</h3>
              <ul>
                <li><strong>Vấn đề với từng trục gốc:</strong> Chiếu lên $X_1$ tách được lớp 1 nhưng lớp 2 và 3 chồng lấn; chiếu lên $X_2$ tách lớp 3 nhưng lớp 1 và 2 chồng lấn. Ta cần tìm trục $\Delta_{\mathbf{u}}$ theo phương $\mathbf{u}$ sao cho tổ hợp tuyến tính $\mathbf{z} = \mathbf{X}\mathbf{u}$ tách cả $K$ lớp tốt nhất.</li>
                <li><strong>Xung đột hai mục tiêu:</strong> Ta vừa muốn $\max\{\mathbf{u}^\top \mathbf{B} \mathbf{u}\}$ (cho phương $\mathbf{u}_a$ nối các tâm lớp $\mathbf{g}_1, \mathbf{g}_2$), vừa muốn $\min\{\mathbf{u}^\top \mathbf{W} \mathbf{u}\}$ (cho phương $\mathbf{u}_b$ vuông góc trục chính elip). Tổng quát $\mathbf{u}_a \neq \mathbf{u}_b$, nên không thể tối ưu đồng thời cả hai!</li>
                <li><strong>Tiêu chuẩn dung hòa (từ $\mathbf{u}^\top\mathbf{V}\mathbf{u} = \mathbf{u}^\top\mathbf{W}\mathbf{u} + \mathbf{u}^\top\mathbf{B}\mathbf{u}$):</strong> Dùng nhân tử Lagrange với ràng buộc chuẩn hóa:</li>
              </ul>
              <div class="formula-box">
                $$\max_{\mathbf{u}}\frac{\mathbf{u}^\top\mathbf{B}\mathbf{u}}{\mathbf{u}^\top\mathbf{V}\mathbf{u}}\;(\text{tỷ số }\eta^2)\iff \mathbf{V}^{-1}\mathbf{B}\mathbf{u} = \lambda\mathbf{u} \qquad\Big|\qquad \max_{\mathbf{u}}\frac{\mathbf{u}^\top\mathbf{B}\mathbf{u}}{\mathbf{u}^\top\mathbf{W}\mathbf{u}}\;(\text{tỷ số }F)\iff \mathbf{W}^{-1}\mathbf{B}\mathbf{u} = \rho\mathbf{u}$$
              </div>
              <ul>
                <li>Cả hai bài toán cho <strong>cùng hướng biệt thức tối ưu $\mathbf{u}$</strong> (vector riêng ứng với trị riêng lớn nhất), liên hệ qua $\rho = \frac{\lambda}{1-\lambda}$. Khác với PCA thông thường trên các tâm (chiếu trực giao), CDA là <em>PCA đặc biệt</em> dùng metric $\mathbf{V}^{-1}$ hoặc $\mathbf{W}^{-1}$ nên tạo phép chiếu <strong>xiên (oblique)</strong> trong không gian gốc để giảm chồng lấn.</li>
              </ul>
            </div>

            <div class="card">
              <h3>2.2. CDA Dự đoán (Predictive): Quy tắc Phân lớp Mahalanobis &amp; Giới hạn (Slide 41–47)</h3>
              <ul>
                <li><strong>Khoảng cách tổng quát (Metric Matrix $\mathbf{M} \succ 0$):</strong> Thay $\mathbf{I}_p$ trong tích vô hướng Euclidean bằng $\mathbf{M}$: $d_{\mathbf{M}}^2(\mathbf{x}_i, \mathbf{x}_l) = (\mathbf{x}_i - \mathbf{x}_l)^\top\mathbf{M}(\mathbf{x}_i - \mathbf{x}_l)$. CDA chọn $\mathbf{M} = \mathbf{W}^{-1}$ để thu được <strong>khoảng cách Mahalanobis</strong>, gán điểm $\mathbf{x}_i$ vào lớp $C_k$ có $d^2(\mathbf{x}_i, \mathbf{g}_k)$ nhỏ nhất:</li>
              </ul>
              <div class="formula-box">
                $$d^2(\mathbf{x}_i, \mathbf{g}_k) = (\mathbf{x}_i - \mathbf{g}_k)^\top \mathbf{W}^{-1}(\mathbf{x}_i - \mathbf{g}_k) = \underbrace{\mathbf{x}_i^\top\mathbf{W}^{-1}\mathbf{x}_i}_{\text{hằng theo }k} - 2\mathbf{g}_k^\top\mathbf{W}^{-1}\mathbf{x}_i + \mathbf{g}_k^\top\mathbf{W}^{-1}\mathbf{g}_k \implies \arg\max_k \left\{ 2\mathbf{g}_k^\top\mathbf{W}^{-1}\mathbf{x}_i - \mathbf{g}_k^\top\mathbf{W}^{-1}\mathbf{g}_k \right\}$$
              </div>
              <ul>
                <li><strong>Hạn chế cốt lõi của CDA hình học (Slide 47):</strong> Quy tắc dựa trên một ma trận chung $\mathbf{W}^{-1}$ sẽ <strong>không còn phù hợp</strong> khi các lớp có <em>xác suất tiên nghiệm $\pi_k$ khác nhau</em> hoặc có <em>ma trận hiệp phương sai $\boldsymbol{\Sigma}_k$ khác nhau</em> &rarr; Cần chuyển sang khung <strong>Xác suất Bayes</strong>!</li>
              </ul>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:5px;">
            <div class="grid-2" style="gap:5px;">
              <figure class="slide-fig compact">
                <img src="assets/slides/s09_discriminant_p031.png" alt="Slide 31: Trục biệt thức Z tách 3 lớp" style="max-height:43mm;" />
                <figcaption>Slide 31: Trục biệt thức $Z$ ($\Delta_{\mathbf{u}}$) tách đồng thời cả 3 cụm tốt hơn chiếu lên $X_1$ hay $X_2$.</figcaption>
              </figure>
              <figure class="slide-fig compact">
                <img src="assets/slides/s09_discriminant_p040.png" alt="Slide 40: Chiếu xiên CDA vs chiếu trực giao PCA" style="max-height:43mm;" />
                <figcaption>Slide 40: Chiếu xiên theo $\mathbf{W}^{-1}$ (trên) tách cụm tốt hơn chiếu trực giao (dưới).</figcaption>
              </figure>
              <figure class="slide-fig compact">
                <img src="assets/slides/s09_discriminant_p044.png" alt="Slide 44: Euclidean vs Mahalanobis" style="max-height:43mm;" />
                <figcaption>Slide 44: Hai điểm $\mathbf{x}_i, \mathbf{x}_l$ trên cùng elip có cùng khoảng cách Mahalanobis tới $\mathbf{g}_k$.</figcaption>
              </figure>
              <figure class="slide-fig compact">
                <img src="assets/slides/s09_discriminant_p046.png" alt="Slide 46: Phân lớp 3 điểm A, B, C theo CDA" style="max-height:43mm;" />
                <figcaption>Slide 46: Tính $d^2(\mathbf{x}_A, \mathbf{g}_k)$ tới 3 tâm và gán $A \to C_2, B \to C_1, C \to C_3$.</figcaption>
              </figure>
            </div>

            <figure class="slide-fig compact">
              <img src="assets/slides/s09_discriminant_p047.png" alt="Slide 47: Giới hạn của CDA khi hiệp phương sai khác nhau" style="max-height:43mm;" />
              <figcaption>Slide 47: Khi lớp 1 (hẹp) và lớp 2 (rộng, lệch trục) khác $\boldsymbol{\Sigma}_k$ hoặc $\pi_k$, CDA dùng chung $\mathbf{W}^{-1}$ sẽ phân lớp kém tối ưu.</figcaption>
            </figure>

            <div class="callout callout-intuition" style="padding:5px 8px;">
              <span class="callout-title">💡 Trực giác Mahalanobis: "Thước đo co giãn theo dáng elip"</span>
              Nếu một cụm dữ liệu dẹt ngang (phương sai theo trục ngang lớn, trục dọc nhỏ), đi lệch 2 đơn vị theo chiều ngang vẫn còn nằm trong đám mây, nhưng lệch 2 đơn vị theo chiều dọc đã bay ra ngoài. Phép nhân $\mathbf{W}^{-1}$ tự động <strong>chia nhỏ</strong> độ lệch theo phương xòe rộng và <strong>phạt nặng</strong> độ lệch theo phương hẹp — tương đương biến elip thành đường tròn chuẩn trước khi đo khoảng cách!
            </div>
          </div>
        </div>
      `
    },
    {
      title: "3. Phân tích Biệt thức Xác suất: Gaussian Nhiều chiều, Hàm δ_k(x) & 4 Mô hình Biên Quyết định",
      slideRange: "Slide 48–57 · Nhận diện Câu 16–18",
      html: String.raw`
        <div class="grid-60-40">
          <div style="display:flex; flex-direction:column; gap:5px;">
            <div class="card">
              <h3>3.1. Bayes Classifier, Phân bố Chuẩn Nhiều chiều &amp; Hàm Biệt thức $\delta_k(\mathbf{x})$ (Slide 48–53)</h3>
              <ul>
                <li><strong>Quy tắc Bayes tối ưu (tối thiểu lỗi kỳ vọng 0–1):</strong> Gán $\mathbf{x}$ vào lớp $k$ có hậu nghiệm $P(y=k \mid X=\mathbf{x}) = \frac{f_k(\mathbf{x})\pi_k}{\sum_{j=1}^K f_j(\mathbf{x})\pi_j}$ lớn nhất, với $\pi_k = P(y=k)$ là xác suất tiên nghiệm và $f_k(\mathbf{x})$ là mật độ có điều kiện lớp.</li>
                <li><strong>Giả định Gaussian nhiều chiều ($\mathbf{x} \mid C_k \sim \mathcal{N}(\boldsymbol{\mu}_k, \boldsymbol{\Sigma}_k)$):</strong></li>
              </ul>
              <div class="formula-box">
                $$f_k(\mathbf{x}) = \frac{1}{(2\pi)^{p/2}|\boldsymbol{\Sigma}_k|^{1/2}}\exp\!\left\{-\frac{1}{2}(\mathbf{x}-\boldsymbol{\mu}_k)^\top \boldsymbol{\Sigma}_k^{-1}(\mathbf{x}-\boldsymbol{\mu}_k)\right\} \quad\text{với}\quad \hat{\pi}_k = \frac{n_k}{n},\;\; \hat{\boldsymbol{\mu}}_k = \mathbf{g}_k,\;\; \hat{\boldsymbol{\Sigma}}_k = \frac{1}{n_k-1}\mathbf{X}_k^\top\mathbf{X}_k$$
              </div>
              <ul>
                <li>Lấy $\arg\max_k \big[\ln\hat{\pi}_k + \ln\hat{f}_k(\mathbf{x})\big]$ và bỏ các hằng số không phụ thuộc $k$, ta thu được <strong>hàm biệt thức tổng quát</strong>:</li>
              </ul>
              <div class="formula-box">
                $$\delta_k(\mathbf{x}) = \ln\hat{\pi}_k - \frac{1}{2}\ln|\hat{\boldsymbol{\Sigma}}_k| - \frac{1}{2}\Big[\underbrace{\mathbf{x}^\top\hat{\boldsymbol{\Sigma}}_k^{-1}\mathbf{x}}_{\text{bậc 2 theo }\mathbf{x}} - \underbrace{2\mathbf{x}^\top\hat{\boldsymbol{\Sigma}}_k^{-1}\hat{\boldsymbol{\mu}}_k}_{\text{bậc 1 (tuyến tính)}} + \underbrace{\hat{\boldsymbol{\mu}}_k^\top\hat{\boldsymbol{\Sigma}}_k^{-1}\hat{\boldsymbol{\mu}}_k}_{\text{hằng theo }\mathbf{x}}\Big]$$
              </div>
            </div>

            <div class="card">
              <h3>3.2. Từ $\delta_k(\mathbf{x})$ Suy ra 4 Mô hình theo Giả định Ma trận Hiệp phương sai (Slide 54–57)</h3>
              <ul>
                <li><strong>1) QDA (Full, Class-specific $\hat{\boldsymbol{\Sigma}}_k$):</strong> Mỗi lớp giữ ma trận hiệp phương sai riêng $\hat{\boldsymbol{\Sigma}}_k$ đầy đủ. Số hạng bậc hai $-\frac{1}{2}\mathbf{x}^\top\hat{\boldsymbol{\Sigma}}_k^{-1}\mathbf{x}$ <em>không triệt tiêu</em> khi giải $\delta_k(\mathbf{x})=\delta_l(\mathbf{x})$ &rarr; đường biên là <strong>mặt bậc hai (parabol, hyperbol, elip)</strong>.</li>
                <li><strong>2) LDA (Shared covariance $\hat{\boldsymbol{\Sigma}}_1=\dots=\hat{\boldsymbol{\Sigma}}_K=\hat{\boldsymbol{\Sigma}}$):</strong> Mọi lớp dùng chung $\hat{\boldsymbol{\Sigma}}$. Cả $-\frac{1}{2}\ln|\hat{\boldsymbol{\Sigma}}|$ lẫn số hạng bậc hai $-\frac{1}{2}\mathbf{x}^\top\hat{\boldsymbol{\Sigma}}^{-1}\mathbf{x}$ đều không phụ thuộc $k$ nên triệt tiêu! Còn lại hàm <strong>tuyến tính</strong> (đường biên là siêu phẳng / 3 tia thẳng):
                  $$\delta_k(\mathbf{x}) = \mathbf{x}^\top\hat{\boldsymbol{\Sigma}}^{-1}\hat{\boldsymbol{\mu}}_k - \frac{1}{2}\hat{\boldsymbol{\mu}}_k^\top\hat{\boldsymbol{\Sigma}}^{-1}\hat{\boldsymbol{\mu}}_k + \ln\hat{\pi}_k$$
                  <em>Trường hợp đặc biệt Đẳng hướng (Isotropic $\hat{\boldsymbol{\Sigma}} = \sigma^2\mathbf{I}$):</em> Contour là các <strong>đường tròn đồng tâm</strong>, biên vẫn là các đường thẳng (gặp ở <strong>Câu 17</strong>!).</li>
                <li><strong>3) CDA classifier (Shared $\hat{\boldsymbol{\Sigma}}$ &amp; Equal priors $\hat{\pi}_k = \hat{\pi}$):</strong> $\ln\hat{\pi}$ cũng triệt tiêu, còn $\delta_k(\mathbf{x}) = \mathbf{x}^\top\hat{\boldsymbol{\Sigma}}^{-1}\hat{\boldsymbol{\mu}}_k - \frac{1}{2}\hat{\boldsymbol{\mu}}_k^\top\hat{\boldsymbol{\Sigma}}^{-1}\hat{\boldsymbol{\mu}}_k$ &mdash; trùng khớp hoàn toàn quy tắc khoảng cách Mahalanobis tối thiểu ở Mục 2.2!</li>
                <li><strong>4) Gaussian Naive Bayes (Class-specific Diagonal $\hat{\boldsymbol{\Sigma}}_k$):</strong> Giả sử các đặc trưng <em>độc lập có điều kiện</em> theo lớp &rarr; $\hat{\boldsymbol{\Sigma}}_k = \mathrm{diag}(\hat{\sigma}_{1k}^2,\dots,\hat{\sigma}_{pk}^2)$ (elip trục thẳng đứng/ngang, không xoay chéo). Khác LDA, phương sai $\hat{\sigma}_{jk}^2$ vẫn khác nhau giữa các lớp nên đường biên nói chung là <strong>bậc hai cong nhẹ</strong>:
                  $$\delta_k(\mathbf{x}) = -\frac{1}{2}\sum_{j=1}^p\left[\ln\hat{\sigma}_{jk}^2 + \frac{(x_j-\hat{\mu}_{jk})^2}{\hat{\sigma}_{jk}^2}\right] + \ln\hat{\pi}_k$$</li>
              </ul>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:5px;">
            <div class="card" style="padding:6px 8px;">
              <h3>3.3. Đồ thị 3 Lớp: Contour &amp; Đường biên Quyết định (Chuẩn Đề thi Câu 16–18)</h3>
              <div class="grid-2" style="gap:5px;">
                <div class="slide-fig" style="padding:3px;">
                  <svg viewBox="0 0 180 145" width="100%" style="max-height:46mm; background:#f8fafc; border-radius:4px;">
                    <path d="M0,0 L94,0 Q88,42 82,66 L0,126 Z" fill="#e2e8f0"/>
                    <path d="M94,0 L180,0 L180,145 L154,145 Q116,102 82,66 Q88,42 94,0 Z" fill="#cbd5e1"/>
                    <path d="M0,126 L82,66 Q116,102 154,145 L0,145 Z" fill="#94a3b8"/>
                    <g fill="none" stroke="#1e293b" stroke-width="0.9">
                      <ellipse cx="52" cy="48" rx="18" ry="29"/>
                      <ellipse cx="52" cy="48" rx="10" ry="17"/>
                      <ellipse cx="128" cy="48" rx="22" ry="18"/>
                      <ellipse cx="128" cy="48" rx="12" ry="10"/>
                      <ellipse cx="82" cy="108" rx="19" ry="26"/>
                      <ellipse cx="82" cy="108" rx="10" ry="14"/>
                    </g>
                    <path d="M94,0 Q88,42 82,66 M82,66 L0,126 M82,66 Q116,102 154,145" fill="none" stroke="#0f172a" stroke-width="1.8"/>
                    <circle cx="52" cy="48" r="2.6" fill="#0f172a"/>
                    <rect x="125" y="45" width="5" height="5" fill="#0f172a"/>
                    <path d="M79,105 L85,111 M85,105 L79,111" stroke="#0f172a" stroke-width="1.6"/>
                  </svg>
                  <figcaption><strong>GNB (Câu 16):</strong> Elip trục <strong>thẳng đứng/ngang</strong> ($\Sigma_k$ đường chéo, không xoay) + biên <strong>cong nhẹ</strong>.</figcaption>
                </div>

                <div class="slide-fig" style="padding:3px;">
                  <svg viewBox="0 0 180 145" width="100%" style="max-height:46mm; background:#f8fafc; border-radius:4px;">
                    <path d="M0,0 L102,0 L86,58 L0,132 Z" fill="#e2e8f0"/>
                    <path d="M102,0 L180,0 L180,145 L136,145 L86,58 Z" fill="#cbd5e1"/>
                    <path d="M0,132 L86,58 L136,145 L0,145 Z" fill="#94a3b8"/>
                    <g fill="none" stroke="#1e293b" stroke-width="0.9">
                      <circle cx="52" cy="48" r="14"/><circle cx="52" cy="48" r="26"/><circle cx="52" cy="48" r="38"/>
                      <circle cx="128" cy="48" r="14"/><circle cx="128" cy="48" r="26"/>
                      <circle cx="82" cy="108" r="14"/><circle cx="82" cy="108" r="26"/>
                    </g>
                    <path d="M102,0 L86,58 L0,132 M86,58 L136,145" fill="none" stroke="#0f172a" stroke-width="1.8"/>
                    <circle cx="52" cy="48" r="2.6" fill="#0f172a"/>
                    <rect x="125" y="45" width="5" height="5" fill="#0f172a"/>
                    <path d="M79,105 L85,111 M85,105 L79,111" stroke="#0f172a" stroke-width="1.6"/>
                  </svg>
                  <figcaption><strong>LDA (Câu 17):</strong> Contour đồng nhất (tròn $\sigma^2\mathbf{I}$ hoặc elip song song) + biên <strong>3 tia thẳng</strong>.</figcaption>
                </div>

                <div class="slide-fig" style="padding:3px;">
                  <svg viewBox="0 0 180 145" width="100%" style="max-height:46mm; background:#f8fafc; border-radius:4px;">
                    <path d="M0,0 L124,0 Q105,34 95,55 Q72,72 52,145 L0,145 Z" fill="#e2e8f0"/>
                    <path d="M124,0 L180,0 L180,88 Q125,84 95,55 Q105,34 124,0 Z" fill="#cbd5e1"/>
                    <path d="M52,145 Q72,72 95,55 Q125,84 180,88 L180,145 Z" fill="#94a3b8"/>
                    <path d="M0,0 L28,0 Q18,22 0,34 Z" fill="#94a3b8"/>
                    <g fill="none" stroke="#1e293b" stroke-width="0.9">
                      <ellipse cx="52" cy="48" rx="15" ry="30" transform="rotate(14 52 48)"/>
                      <ellipse cx="52" cy="48" rx="8" ry="17" transform="rotate(14 52 48)"/>
                      <ellipse cx="128" cy="48" rx="28" ry="11" transform="rotate(-32 128 48)"/>
                      <ellipse cx="128" cy="48" rx="16" ry="6" transform="rotate(-32 128 48)"/>
                      <ellipse cx="82" cy="108" rx="15" ry="26" transform="rotate(-14 82 108)"/>
                      <ellipse cx="82" cy="108" rx="8" ry="14" transform="rotate(-14 82 108)"/>
                    </g>
                    <path d="M124,0 Q105,34 95,55 Q72,72 52,145 M95,55 Q125,84 180,88 M28,0 Q18,22 0,34" fill="none" stroke="#0f172a" stroke-width="1.8"/>
                    <circle cx="52" cy="48" r="2.6" fill="#0f172a"/>
                    <rect x="125" y="45" width="5" height="5" fill="#0f172a"/>
                    <path d="M79,105 L85,111 M85,105 L79,111" stroke="#0f172a" stroke-width="1.6"/>
                  </svg>
                  <figcaption><strong>QDA (Câu 18):</strong> Elip <strong>xoay nghiêng riêng</strong> từng lớp + biên <strong>cong bậc hai rõ rệt</strong>.</figcaption>
                </div>

                <div class="slide-fig" style="padding:3px;">
                  <svg viewBox="0 0 180 145" width="100%" style="max-height:46mm; background:#f8fafc; border-radius:4px;">
                    <path d="M0,0 L108,0 L86,62 L0,118 Z" fill="#e2e8f0"/>
                    <path d="M108,0 L180,0 L180,145 L146,145 L86,62 Z" fill="#cbd5e1"/>
                    <path d="M0,118 L86,62 L146,145 L0,145 Z" fill="#94a3b8"/>
                    <g fill="none" stroke="#1e293b" stroke-width="0.9">
                      <ellipse cx="52" cy="48" rx="22" ry="14" transform="rotate(-24 52 48)"/>
                      <ellipse cx="52" cy="48" rx="12" ry="7" transform="rotate(-24 52 48)"/>
                      <ellipse cx="128" cy="48" rx="22" ry="14" transform="rotate(-24 128 48)"/>
                      <ellipse cx="128" cy="48" rx="12" ry="7" transform="rotate(-24 128 48)"/>
                      <ellipse cx="82" cy="108" rx="22" ry="14" transform="rotate(-24 82 108)"/>
                      <ellipse cx="82" cy="108" rx="12" ry="7" transform="rotate(-24 82 108)"/>
                    </g>
                    <path d="M108,0 L86,62 L0,118 M86,62 L146,145" fill="none" stroke="#0f172a" stroke-width="1.8"/>
                    <circle cx="52" cy="48" r="2.6" fill="#0f172a"/>
                    <rect x="125" y="45" width="5" height="5" fill="#0f172a"/>
                    <path d="M79,105 L85,111 M85,105 L79,111" stroke="#0f172a" stroke-width="1.6"/>
                  </svg>
                  <figcaption><strong>CDA / LDA tổng quát:</strong> Elip <strong>cùng hướng &amp; cỡ</strong> ($\Sigma$ chung) + biên <strong>thẳng</strong>.</figcaption>
                </div>
              </div>
            </div>

            <div class="callout callout-warn">
              <span class="callout-title">⚡ Mẹo nhìn hình nhận diện trong 3 giây (Tránh bẫy Câu 16–18!)</span>
              <ul style="padding-left:15px; display:flex; flex-direction:column; gap:2px;">
                <li><strong>Bước 1 — Nhìn đường biên:</strong> 3 tia <strong>thẳng tắp</strong> &rarr; chắc chắn là <strong>LDA</strong> (hoặc CDA); đường biên <strong>cong</strong> &rarr; loại LDA, còn GNB hoặc QDA.</li>
                <li><strong>Bước 2 — Nhìn trục các elip contour:</strong> Các elip <strong>thẳng đứng / nằm ngang</strong> (song song trục tọa độ) &rarr; <strong>Gaussian Naive Bayes</strong>; các elip <strong>xoay nghiêng chéo</strong> theo từng cụm &rarr; <strong>QDA</strong>!</li>
              </ul>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "4. Bảng So sánh 4 Mô hình, Số lượng Tham số, Overfitting & Chốt nhanh Câu 16–20",
      slideRange: "Slide 58 & Tổng kết Đề thi",
      html: String.raw`
        <div style="display:flex; flex-direction:column; gap:6px;">
          <div class="card">
            <h3>4.1. Bảng So sánh Toàn diện: QDA vs LDA vs Gaussian Naive Bayes vs CDA</h3>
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
                  <td><strong>Giả định ma trận $\boldsymbol{\Sigma}_k$</strong></td>
                  <td><strong>Riêng cho từng lớp</strong> ($\hat{\boldsymbol{\Sigma}}_k$ đầy đủ, có thể xoay nghiêng khác nhau).</td>
                  <td><strong>Dùng chung cho mọi lớp</strong> ($\hat{\boldsymbol{\Sigma}}_1 = \dots = \hat{\boldsymbol{\Sigma}}_K = \hat{\boldsymbol{\Sigma}}$ đầy đủ; đặc biệt: $\sigma^2\mathbf{I}$).</td>
                  <td><strong>Riêng từng lớp nhưng đường chéo</strong> ($\hat{\boldsymbol{\Sigma}}_k = \mathrm{diag}(\hat{\sigma}_{1k}^2,\dots,\hat{\sigma}_{pk}^2)$, giả sử đặc trưng độc lập có điều kiện).</td>
                  <td><strong>Dùng chung cho mọi lớp</strong> ($\hat{\boldsymbol{\Sigma}}_1 = \dots = \hat{\boldsymbol{\Sigma}}_K = \hat{\boldsymbol{\Sigma}} \propto \mathbf{W}$).</td>
                </tr>
                <tr>
                  <td><strong>Giả định tiên nghiệm $\pi_k$</strong></td>
                  <td>Tùy ý ($\hat{\pi}_k = n_k / n$).</td>
                  <td>Tùy ý ($\hat{\pi}_k = n_k / n$).</td>
                  <td>Tùy ý ($\hat{\pi}_k = n_k / n$).</td>
                  <td><strong>Bằng nhau</strong> ($\hat{\pi}_1 = \dots = \hat{\pi}_K = 1/K$).</td>
                </tr>
                <tr>
                  <td><strong>Hình dạng đường đồng mức (Contour)</strong></td>
                  <td>Elip có <strong>hướng xoay và độ dẹt khác nhau</strong> giữa các lớp.</td>
                  <td>Elip <strong>cùng hướng và kích thước</strong> (hoặc đường tròn đồng tâm nếu $\sigma^2\mathbf{I}$).</td>
                  <td>Elip có các <strong>trục song song trục tọa độ</strong> (thẳng đứng / nằm ngang, không xoay).</td>
                  <td>Elip <strong>cùng hướng và kích thước</strong> (đối xứng qua tâm $\mathbf{g}_k$).</td>
                </tr>
                <tr>
                  <td><strong>Dạng đường biên quyết định</strong></td>
                  <td><strong>Bậc hai (Quadratic)</strong> — cong mạnh (parabol, hyperbol, có thể tách vùng).</td>
                  <td><strong>Tuyến tính (Linear)</strong> — siêu phẳng / các tia đoạn thẳng.</td>
                  <td><strong>Nói chung là bậc hai</strong> (cong nhẹ do $\hat{\sigma}_{jk}^2$ khác nhau giữa các lớp).</td>
                  <td><strong>Tuyến tính (Linear)</strong> — trung trực Mahalanobis giữa các tâm.</td>
                </tr>
                <tr>
                  <td><strong>Số tham số cần ước lượng ($K$ lớp, $p$ chiều)</strong></td>
                  <td>$K\frac{p(p+1)}{2} + Kp + (K-1)$<br/><em>(Bậc $O(Kp^2)$ — lớn nhất)</em></td>
                  <td>$\frac{p(p+1)}{2} + Kp + (K-1)$<br/><em>(Bậc $O(p^2 + Kp)$ — trung bình)</em></td>
                  <td>$Kp + Kp + (K-1) = 2Kp + K - 1$<br/><em>(Bậc $O(Kp)$ — ít nhất khi $p$ lớn)</em></td>
                  <td>$\frac{p(p+1)}{2} + Kp$<br/><em>(Bậc $O(p^2 + Kp)$ — như LDA)</em></td>
                </tr>
                <tr>
                  <td><strong>Nguy cơ Overfitting khi $N$ nhỏ so với $p$ ($d$)</strong></td>
                  <td><strong style="color:#b91c1c;">Rất cao (Dễ overfit nhất!)</strong> — ước lượng $\hat{\boldsymbol{\Sigma}}_k$ dễ suy biến khi $n_k \le p$.</td>
                  <td><strong>Trung bình / Thấp hơn QDA</strong> — gộp toàn bộ $N$ mẫu ước lượng 1 ma trận $\hat{\boldsymbol{\Sigma}}$.</td>
                  <td><strong style="color:#0f766e;">Thấp nhất (Ổn định nhất)</strong> — chỉ ước lượng $p$ phương sai riêng lẻ mỗi lớp.</td>
                  <td><strong>Trung bình / Thấp</strong> — tương tự LDA (còn ít hơn $K-1$ tham số prior).</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="grid-2">
            <div class="card">
              <h3>4.2. Vì sao $N$ nhỏ so với $d$ ($p$) thì QDA dễ Overfit nhất? (Bias–Variance)</h3>
              <ul>
                <li><strong>Đếm số tham số thực tế (ví dụ $K=3$ lớp, $p=20$ đặc trưng):</strong> Mỗi ma trận đối xứng $p\times p$ có $\frac{p(p+1)}{2} = 210$ phần tử tự do.
                  <br/>&bull; <strong>QDA</strong> cần $3 \times 210 + 3 \times 20 + 2 = \mathbf{692}$ tham số! Nếu mỗi lớp chỉ có $n_k = 15 &lt; 20$ mẫu, ma trận $\hat{\boldsymbol{\Sigma}}_k$ bị <em>suy biến</em> ($\mathrm{rank} \le n_k-1 &lt; p$, không khả nghịch!).
                  <br/>&bull; <strong>LDA / CDA</strong> dùng chung 1 ma trận nên chỉ cần $210 + 60 (+2) \approx \mathbf{272}$ tham số (ước lượng trên cả $N=45$ mẫu).
                  <br/>&bull; <strong>Gaussian Naive Bayes</strong> bỏ qua toàn bộ hiệp phương sai chéo ($p(p-1)/2$), chỉ cần $2\times 3\times 20 + 2 = \mathbf{122}$ tham số!</li>
                <li><strong>Thứ tự độ phức tạp &amp; nguy cơ overfitting ($N$ nhỏ):</strong> $\mathbf{QDA} \gg \mathbf{LDA} \approx \mathbf{CDA} &gt; \mathbf{GNB}$.</li>
                <li><strong>Đánh đổi Bias–Variance:</strong> QDA có <em>Bias thấp</em> (bắt được biên cong linh hoạt) nhưng <em>Variance rất cao</em> khi ít dữ liệu; ngược lại, LDA và GNB chấp nhận <em>Bias cao hơn</em> (giả định tuyến tính hoặc độc lập) để giảm mạnh Variance.</li>
              </ul>
            </div>

            <div class="callout callout-exam" style="display:flex; flex-direction:column; justify-content:space-between;">
              <div>
                <span class="callout-title">🎯 CHỐT NHANH ĐỀ THI CAO HỌC UIT — CÂU 16, 17, 18, 19, 20</span>
                <table class="compact-table" style="margin-top:4px; font-size:8.2pt;">
                  <thead>
                    <tr>
                      <th style="width:14%;">Câu</th>
                      <th style="width:13%;">Đáp án</th>
                      <th style="width:73%;">Dấu hiệu nhận diện &amp; Lý giải cốt lõi</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Câu 16</strong></td>
                      <td><strong>A</strong></td>
                      <td><strong>Gaussian Naive Bayes classifier:</strong> Các contour elip có trục <em>thẳng đứng / nằm ngang</em> (không xoay chéo do $\hat{\boldsymbol{\Sigma}}_k$ đường chéo), đường biên phân lớp <em>hơi cong nhẹ</em>.</td>
                    </tr>
                    <tr>
                      <td><strong>Câu 17</strong></td>
                      <td><strong>C</strong></td>
                      <td><strong>Linear Discriminant Analysis classifier:</strong> Đường biên phân lớp gồm <em>3 tia đoạn thẳng cắt nhau</em> (tuyến tính) và các contour đồng nhất (hình tròn đồng tâm $\sigma^2\mathbf{I}$ — trường hợp riêng của shared $\boldsymbol{\Sigma}$).</td>
                    </tr>
                    <tr>
                      <td><strong>Câu 18</strong></td>
                      <td><strong>B</strong></td>
                      <td><strong>Quadratic Discriminant Analysis classifier:</strong> Contour là các elip <em>xoay nghiêng &amp; độ dẹt khác nhau</em> theo từng lớp ($\boldsymbol{\Sigma}_k$ riêng), đường biên <em>cong bậc hai rõ rệt</em> (kèm nhánh phụ ở góc trên trái).</td>
                    </tr>
                    <tr>
                      <td><strong>Câu 19</strong></td>
                      <td><strong>C</strong></td>
                      <td><strong>Ưu điểm QDA so với LDA:</strong> Có khả năng mô hình hóa <em>ranh giới quyết định phi tuyến</em> (bậc hai) nhờ cho phép mỗi lớp có ma trận hiệp phương sai riêng $\boldsymbol{\Sigma}_k$. (Loại A vì giảm chiều là CDA/LDA; loại B vì QDA vẫn giả định Gaussian; loại D vì QDA nhiều tham số hơn).</td>
                    </tr>
                    <tr>
                      <td><strong>Câu 20</strong></td>
                      <td><strong>A</strong></td>
                      <td><strong>Dễ bị overfitting nhất khi $N$ nhỏ so với $d$:</strong> <strong>Quadratic Discriminant Analysis (QDA)</strong> vì phải ước lượng riêng $K$ ma trận $\boldsymbol{\Sigma}_k$ ($O(Kd^2)$ tham số), nhiều hơn hẳn LDA, CDA và Naive Bayes.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div style="margin-top:4px; font-size:7.9pt; color:#78350f; border-top:1px dashed #f59e0b; padding-top:3px;">
                <strong>Ghi nhớ nhanh:</strong> $N$ nhỏ $\to$ tránh QDA; Đặc trưng tương quan mạnh &amp; biên thẳng $\to$ LDA/CDA; Chiều $p$ rất lớn &amp; ít mẫu $\to$ GNB; Nhiều dữ liệu &amp; cụm xoay khác hướng $\to$ QDA.
              </div>
            </div>
          </div>
        </div>
      `
    }
  ]
});
