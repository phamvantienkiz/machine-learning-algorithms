window.ML_MODULES.push({
  id: "s02_pca",
  order: 2,
  code: "MOD 02 · PCA",
  title: "Principal Component Analysis (Phân tích thành phần chính)",
  sourceFile: "Principal Component Analysis.pdf",
  examRef: "Câu 1, 2, 3, 4",
  sheets: [
    {
      title: "Bản chất PCA, Từ điển Ký hiệu & Phép chiếu Trực giao 1D",
      slideRange: "Slide 1–11",
      html: String.raw`
        <div class="grid-60-40">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>1. Mục tiêu của PCA &amp; Trực giác "Chụp ảnh chiếc cốc"</h3>
              <ul>
                <li><strong>Bài toán đặt ra:</strong> Ta có $n$ mẫu dữ liệu (individuals) tạo thành một đám mây điểm trong không gian $p$ chiều (cũng ký hiệu là $d$ chiều trong đề thi), hoặc tương đương $p$ biến (variables) dạng vector trong không gian $n$ chiều.</li>
                <li><strong>Mục tiêu cốt lõi:</strong> Tìm phép chiếu tuyến tính sang không gian con $\mathbb{H}$ có <strong>số chiều thấp hơn</strong> ($k \ll p$) nhưng vẫn <strong>giữ lại thông tin quan trọng nhất</strong> (tối thiểu hóa lượng thông tin bị mất khi giảm chiều).</li>
              </ul>
              <div class="callout callout-intuition" style="margin-top:3px;">
                <span class="callout-title">💡 Giải thích "Dành cho người học chậm": Chụp ảnh chiếc cốc 3D</span>
                Tưởng tượng đám mây điểm là một <strong>chiếc cốc 3D</strong>, và bạn chỉ được chụp một <strong>bức ảnh 2D</strong> ($\mathbb{H}_A$, $\mathbb{H}_B$ hay $\mathbb{H}_C$). Chụp từ trên xuống ($\mathbb{H}_B$) chỉ thấy hình tròn, mất dáng thân cốc; chụp nghiêng từ mặt bên có quai ($\mathbb{H}_C$) giúp nhận ra chiếc cốc rõ nhất. <strong>Góc chụp tốt nhất</strong> chính là mặt phẳng mà hình chiếu giữ được <strong>độ phân tán / khoảng cách giữa các điểm</strong> gần với vật thể thật nhất!
              </div>
            </div>

            <div class="card">
              <h3>2. Từ điển Ký hiệu chuẩn (Slide UIT &harr; Đề thi)</h3>
              <table class="compact-table">
                <thead>
                  <tr>
                    <th style="width:18%;">Ký hiệu</th>
                    <th style="width:44%;">Ý nghĩa &amp; Kích thước</th>
                    <th style="width:38%;">Ghi chú phân biệt</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>$n$ ; $p$ (hoặc $d$)</td>
                    <td>Số mẫu dữ liệu ($n$) và số biến/chiều gốc ($p$ hay $d$).</td>
                    <td>Slide dùng $p$; đề thi dùng $n \times d$.</td>
                  </tr>
                  <tr>
                    <td>$\mathbf{X} \in \mathbb{R}^{n \times p}$</td>
                    <td>Ma trận dữ liệu đã <strong>quy tâm</strong> (mean-centered).</td>
                    <td>Hàng $\mathbf{x}_i^\top$: mẫu $i$; Cột $\mathbf{x}_j$: biến $j$.</td>
                  </tr>
                  <tr>
                    <td>$\mathbf{g} \in \mathbb{R}^p$</td>
                    <td>Trọng tâm (centroid) của đám mây điểm.</td>
                    <td>Sau khi quy tâm: $\mathbf{g} = \frac{1}{n}\sum_{i=1}^n \mathbf{x}_i = \mathbf{0}$.</td>
                  </tr>
                  <tr>
                    <td>$\mathbf{v}_k \in \mathbb{R}^p$</td>
                    <td>Vector đơn vị chỉ phương trục chính thứ $k$ (loading).</td>
                    <td>Ràng buộc chuẩn hóa: $\mathbf{v}_k^\top \mathbf{v}_k = \|\mathbf{v}_k\|^2 = 1$.</td>
                  </tr>
                  <tr>
                    <td>$z_{ik}$, $\mathbf{z}_k$, $\mathbf{Z}$</td>
                    <td>Tọa độ chiếu vô hướng (PC scores): $\mathbf{Z} = \mathbf{X}\mathbf{V} \in \mathbb{R}^{n \times k}$.</td>
                    <td>$\mathbf{z}_k = \mathbf{X}\mathbf{v}_k$ là thành phần chính thứ $k$.</td>
                  </tr>
                  <tr>
                    <td>$\mathbf{S}$, $\lambda_k$, $\mathbf{\Lambda}$</td>
                    <td>$\mathbf{S} = \frac{1}{n}\mathbf{X}^\top\mathbf{X} \in \mathbb{R}^{p \times p}$; $\mathbf{\Lambda} = \mathrm{diag}(\lambda_1,\dots,\lambda_p)$.</td>
                    <td>$\lambda_k$ là trị riêng của $\mathbf{S}$ và $\lambda_k = \mathrm{Var}(\mathbf{z}_k)$.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <figure class="slide-fig compact">
              <img src="assets/slides/s02_pca_p005.png" alt="Slide 5: Minh họa ba góc chiếu chiếc cốc" />
              <figcaption>Slide 5: Trong 3 phép chiếu $\mathbb{H}_A, \mathbb{H}_B, \mathbb{H}_C$, mặt phẳng $\mathbb{H}_C$ bảo toàn cấu trúc chiếc cốc tốt nhất — giảm thiểu mất mát thông tin.</figcaption>
            </figure>

            <div class="card">
              <h3>3. Phép chiếu Trực giao lên Trục 1D ($\mathrm{dim}_{\mathbf{v}}$)</h3>
              <ul>
                <li><strong>Chọn gốc tọa độ tại trọng tâm $\mathbf{g}$:</strong> Trục 1D cần tìm ($\mathrm{dim}_{\mathbf{v}}$) đi qua $\mathbf{g} = \mathbf{0}$ và có vector chỉ phương $\mathbf{v}$.</li>
                <li><strong>Chiếu vuông góc điểm $\mathbf{x}_i$ lên $\mathbf{v}$:</strong></li>
              </ul>
              <div class="formula-box">
                $$\hat{\mathbf{x}}_i = \frac{\mathbf{v}^\top \mathbf{x}_i}{\mathbf{v}^\top \mathbf{v}}\mathbf{v} = \frac{\mathbf{v}^\top \mathbf{x}_i}{\|\mathbf{v}\|}\,\frac{\mathbf{v}}{\|\mathbf{v}\|}, \qquad z_{ik} = \frac{\mathbf{v}^\top \mathbf{x}_i}{\|\mathbf{v}\|}$$
              </div>
              <ul>
                <li><strong>Khi chọn $\|\mathbf{v}\| = 1$:</strong> $\hat{\mathbf{x}}_i$ là <em>vector projection</em>, còn tọa độ vô hướng (<em>scalar projection</em>) rút gọn thành $z_i = \mathbf{v}^\top \mathbf{x}_i = \mathbf{x}_i^\top \mathbf{v}$.</li>
              </ul>
              <figure class="slide-fig compact" style="margin-top:2px;">
                <img src="assets/slides/s02_pca_p011.png" alt="Slide 11: Vector projection và Scalar projection" />
                <figcaption>Slide 11: Hình chiếu vector $\hat{\mathbf{v}}$ ($\hat{\mathbf{x}}_i$) và tọa độ vô hướng $z_{ik}$ của điểm $\mathbf{x}_i$ lên trục $\mathrm{dim}_{\mathbf{v}}$.</figcaption>
              </figure>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "Quán tính Chiếu (Projected Inertia), Nhân tử Lagrange & Trị riêng",
      slideRange: "Slide 12–19",
      html: String.raw`
        <div class="grid-2">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>4. Từ Bảo toàn Khoảng cách đến Tối đa hóa Quán tính Chiếu</h3>
              <ul>
                <li><strong>Tiêu chuẩn góc chiếu đẹp:</strong> Khoảng cách giữa mọi cặp điểm sau khi chiếu lên $\mathbb{H}$ phải xấp xỉ khoảng cách trong không gian gốc:
                  $$\sum_{i=1}^n \sum_{l=1}^n d^2(i, l) \approx \sum_{i=1}^n \sum_{l=1}^n d_{\mathbb{H}}^2(i, l)$$
                </li>
                <li><strong>Liên hệ với Quán tính (Inertia):</strong> Tổng bình phương khoảng cách từng cặp điểm tỷ lệ thuận với độ phân tán quanh trọng tâm $\mathbf{g}$:</li>
              </ul>
              <div class="formula-box">
                $$\sum_{i=1}^n \sum_{l=1}^n d^2(i, l) = 2n \sum_{i=1}^n d^2(i, \mathbf{g}) = 2n^2 \left(\frac{1}{n}\sum_{i=1}^n d^2(i, \mathbf{g})\right) = 2n^2\,\mathrm{Inertia}$$
              </div>
              <ul>
                <li><strong>Tối đa hóa Quán tính Chiếu:</strong> Do định lý Pythagoras ($d^2 = d_{\mathbb{H}}^2 + d_{\perp}^2$), cực tiểu hóa sai số chiếu $\sum d_{\perp}^2$ tương đương <strong>cực đại hóa quán tính chiếu</strong>:
                  $$\max_{\mathbb{H}} \left\{ \frac{1}{n}\sum_{i=1}^n d_{\mathbb{H}}^2(i, \mathbf{g}) \right\}$$
                </li>
                <li>Với không gian con 1D $\mathbb{H} = \mathrm{span}(\mathbf{v})$ và $\mathbf{g} = \mathbf{0}$, ta có $d_{\mathbb{H}}(i, \mathbf{0}) = |\mathbf{x}_i^\top \mathbf{v}| = |z_i|$, nên:</li>
              </ul>
              <div class="formula-box">
                $$I_{\mathbb{H}} = \frac{1}{n}\sum_{i=1}^n (\mathbf{x}_i^\top \mathbf{v})^2 = \frac{1}{n}\sum_{i=1}^n z_i^2 = \frac{1}{n}\mathbf{z}^\top\mathbf{z} = \frac{1}{n}\mathbf{v}^\top\mathbf{X}^\top\mathbf{X}\mathbf{v} = \mathbf{v}^\top\mathbf{S}\mathbf{v}$$
              </div>
              <div class="callout callout-warn">
                <span class="callout-title">⚠ Tại sao bắt buộc điều kiện $\mathbf{v}^\top\mathbf{v} = 1$?</span>
                Nếu không ràng buộc $\|\mathbf{v}\| = 1$, chỉ cần phóng đại $\|\mathbf{v}\| \to \infty$ thì $\mathbf{v}^\top\mathbf{S}\mathbf{v} \to +\infty$ (bài toán không có cận trên).
              </div>
            </div>

            <figure class="slide-fig compact">
              <img src="assets/slides/s02_pca_p012.png" alt="Slide 12: Khoảng cách ở không gian gốc và mặt phẳng chiếu" />
              <figcaption>Slide 12: Không gian gốc $(X_1, \dots, X_p)$ vs Mặt phẳng chiếu $(Z_1, Z_2)$ — giữ $d_Z(i, l) \approx d_X(i, l)$.</figcaption>
            </figure>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>5. Giải bài toán Tối ưu bằng Nhân tử Lagrange</h3>
              <ul>
                <li><strong>Bài toán tìm trục chính thứ nhất (PC1):</strong>
                  $$\max_{\mathbf{v}} \left\{ \frac{1}{n}\mathbf{v}^\top\mathbf{X}^\top\mathbf{X}\mathbf{v} \right\} \quad \text{s.t.} \quad \mathbf{v}^\top\mathbf{v} = 1$$
                </li>
                <li><strong>Hàm Lagrange &amp; điều kiện dừng (đạo hàm theo $\mathbf{v}$ bằng $\mathbf{0}$):</strong></li>
              </ul>
              <div class="formula-box">
                $$\mathcal{L}(\mathbf{v}, \lambda) = \frac{1}{n}\mathbf{v}^\top\mathbf{X}^\top\mathbf{X}\mathbf{v} - \lambda(\mathbf{v}^\top\mathbf{v} - 1)$$
                $$\frac{\partial \mathcal{L}}{\partial \mathbf{v}} = \frac{2}{n}\mathbf{X}^\top\mathbf{X}\mathbf{v} - 2\lambda\mathbf{v} = \mathbf{0} \implies \underbrace{\left(\frac{1}{n}\mathbf{X}^\top\mathbf{X}\right)}_{\mathbf{S} \in \mathbb{R}^{p \times p}}\mathbf{v} = \lambda\mathbf{v} \iff \mathbf{S}\mathbf{v} = \lambda\mathbf{v}$$
              </div>
              <ul>
                <li><strong>Kết luận then chốt:</strong> Vector hướng $\mathbf{v}$ bắt buộc là <strong>vector riêng (eigenvector)</strong> của ma trận $\mathbf{S}$, ứng với trị riêng $\lambda$.</li>
                <li>Thay $\mathbf{S}\mathbf{v} = \lambda\mathbf{v}$ vào mục tiêu: $I_{\mathbb{H}} = \mathbf{v}^\top\mathbf{S}\mathbf{v} = \lambda(\mathbf{v}^\top\mathbf{v}) = \lambda$. Vậy muốn quán tính chiếu (phương sai) lớn nhất, phải chọn <strong>trị riêng lớn nhất $\lambda_1$</strong>!</li>
              </ul>
            </div>

            <div class="card">
              <h3>6. Ý nghĩa Thống kê của Trị riêng &amp; Ma trận $\mathbf{S}$</h3>
              <ul>
                <li>Vì $\mathbf{X}$ đã quy tâm ($\frac{1}{n}\sum_{i=1}^n \mathbf{x}_i = \mathbf{0}$), trung bình của mỗi vector điểm chiếu $\mathbf{z}_k = \mathbf{X}\mathbf{v}_k$ cũng bằng $0$. Do đó <strong>phương sai</strong> của $\mathbf{z}_k$ là:</li>
              </ul>
              <div class="formula-box">
                $$\mathrm{Var}(\mathbf{z}_k) = \frac{1}{n}\mathbf{z}_k^\top\mathbf{z}_k = \frac{1}{n}\mathbf{v}_k^\top\mathbf{X}^\top\mathbf{X}\mathbf{v}_k = \mathbf{v}_k^\top\mathbf{S}\mathbf{v}_k = \lambda_k(\mathbf{v}_k^\top\mathbf{v}_k) = \lambda_k$$
              </div>
              <ul>
                <li><strong>Bảo toàn tổng biến thiên (Total Inertia):</strong>
                  $$\mathrm{Inertia} = \frac{1}{n}\sum_{i=1}^n d^2(i, \mathbf{g}) = \sum_{k=1}^p \lambda_k = \mathrm{tr}\left(\frac{1}{n}\mathbf{X}^\top\mathbf{X}\right)$$
                  Tổng các trị riêng bằng tổng phương sai toàn bộ dữ liệu; thành phần thứ $k$ giải thích tỷ lệ $\lambda_k / \sum_{j=1}^p \lambda_j$.
                </li>
                <li><strong>Phân biệt 2 trường hợp của $\mathbf{S}$:</strong>
                  (1) Nếu $\mathbf{X}$ chỉ quy tâm (trừ trung bình): $\mathbf{S} = \frac{1}{n}\mathbf{X}^\top\mathbf{X}$ là <strong>ma trận hiệp phương sai (covariance matrix)</strong>;
                  (2) Nếu mỗi cột chia thêm cho độ lệch chuẩn (chuẩn $1/n$): $\mathbf{S}$ là <strong>ma trận tương quan (correlation matrix)</strong>.
                </li>
              </ul>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "Tìm các PC tiếp theo, Chéo hóa Ma trận S & Chốt nhanh Đề thi",
      slideRange: "Slide 20–26",
      html: String.raw`
        <div class="grid-60-40">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>7. PCA dưới dạng Tổ hợp Tuyến tính &amp; Tìm các PC tiếp theo</h3>
              <ul>
                <li>Mỗi thành phần chính $\mathbf{z}_k$ là một <strong>tổ hợp tuyến tính</strong> của $p$ biến gốc $\mathbf{x}_1, \dots, \mathbf{x}_p$ (các cột của $\mathbf{X}$):
                  $$\mathbf{z}_k = \mathbf{X}\mathbf{v}_k = v_{1k}\mathbf{x}_1 + v_{2k}\mathbf{x}_2 + \dots + v_{pk}\mathbf{x}_p \quad \Longrightarrow \quad \mathbf{Z} = \mathbf{X}\mathbf{V}$$
                  trong đó $\mathbf{Z} \in \mathbb{R}^{n \times k}$ là ma trận điểm chiếu (PC scores) và $\mathbf{V} \in \mathbb{R}^{p \times k}$ là ma trận trọng số hướng trục chính.
                </li>
                <li><strong>Tìm thành phần chính thứ $h$ ($h \ge 2$):</strong> Tối đa hóa phương sai với điều kiện trực giao với tất cả các trục trước đó:</li>
              </ul>
              <div class="formula-box">
                $$\max_{\mathbf{v}_h} \mathbf{v}_h^\top\mathbf{S}\mathbf{v}_h \quad \text{s.t.} \quad \begin{cases} \mathbf{v}_h^\top\mathbf{v}_h = 1, \\ \mathbf{v}_h^\top\mathbf{v}_l = 0, \quad \forall l < h. \end{cases}$$
              </div>
              <ul>
                <li><strong>Hệ quả quan trọng:</strong> Các vector điểm chiếu $\mathbf{z}_h$ và $\mathbf{z}_l$ <strong>không tương quan (uncorrelated)</strong> với nhau: $\mathbf{z}_h^\top\mathbf{z}_l = 0$ ($\forall h \neq l$).</li>
              </ul>
            </div>

            <div class="card">
              <h3>8. Chéo hóa $\mathbf{S}$, Giới hạn số PC &amp; Khôi phục Dữ liệu gốc</h3>
              <ul>
                <li><strong>Phân rã phổ (Diagonalization):</strong> Vì $\mathbf{S} = \frac{1}{n}\mathbf{X}^\top\mathbf{X}$ là ma trận đối xứng nửa xác định dương, tồn tại cơ sở vector riêng trực chuẩn ($\mathbf{V}^\top\mathbf{V} = \mathbf{I}$) sao cho:
                  $$\mathbf{S} = \mathbf{V}\mathbf{\Lambda}\mathbf{V}^\top \implies \frac{1}{n}\mathbf{Z}^\top\mathbf{Z} = \mathbf{V}^\top\mathbf{S}\mathbf{V} = \mathbf{\Lambda}$$
                  Ma trận hiệp phương sai của $\mathbf{Z}$ là ma trận đường chéo $\mathbf{\Lambda}$ (các PC độc lập tuyến tính / không tương quan, phương sai giảm dần $\lambda_1 \ge \lambda_2 \ge \dots \ge 0$).
                </li>
                <li><strong>Số lượng PC tối đa:</strong> Với dữ liệu $\mathbf{X} \in \mathbb{R}^{n \times d}$, hạng ma trận thỏa $\mathrm{rank}(\mathbf{X}) \le \min(n, d)$, nên số thành phần chính tối đa trích xuất được là $\mathbf{\min(n, d)}$.</li>
                <li><strong>Khôi phục dữ liệu khi giữ toàn bộ PC:</strong> Khi giữ đủ $d$ thành phần, $\mathbf{V} \in \mathbb{R}^{d \times d}$ là ma trận trực giao khả nghịch ($\mathbf{V}^{-1} = \mathbf{V}^\top$, $\mathbf{V}\mathbf{V}^\top = \mathbf{I}$). Từ $\mathbf{Z} = \mathbf{X}\mathbf{V}$ ta khôi phục chính xác $\mathbf{X} = \mathbf{Z}\mathbf{V}^\top$ (cộng lại trung bình $\boldsymbol{\mu}$ nếu đã quy tâm), <strong>không mất bất kỳ thông tin nào</strong>.</li>
              </ul>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <figure class="slide-fig compact">
              <img src="assets/slides/s02_pca_p023.png" alt="Slide 23: Tổ hợp tuyến tính từ biến gốc sang PCs" />
              <figcaption>Slide 23: Mỗi thành phần chính $\mathbf{z}_1, \mathbf{z}_2, \dots, \mathbf{z}_r$ là tổ hợp tuyến tính của $p$ biến gốc với bộ trọng số $v_{jr}$.</figcaption>
            </figure>

            <div class="callout callout-exam" style="flex:1; display:flex; flex-direction:column; justify-content:space-between;">
              <div>
                <span class="callout-title">🎯 CHỐT NHANH ĐỀ THI — CÂU 1, 2, 3, 4 (MỤC TIÊU &amp; TÍNH CHẤT PCA)</span>
                <table class="compact-table" style="margin-top:4px; font-size:8.1pt;">
                  <thead>
                    <tr>
                      <th style="width:16%;">Câu</th>
                      <th style="width:20%;">Đáp án</th>
                      <th style="width:64%;">Chốt ý đúng &amp; Cảnh báo bẫy đề thi</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Câu 1</strong></td>
                      <td><strong>B</strong></td>
                      <td>Mục tiêu PCA: <strong>Biểu diễn dữ liệu trong không gian chiều thấp hơn mà vẫn giữ được thông tin quan trọng nhất</strong> (không dùng để phân loại hay biến phi tuyến thành tuyến tính).</td>
                    </tr>
                    <tr>
                      <td><strong>Câu 2</strong></td>
                      <td><strong>E</strong></td>
                      <td><strong>PC1</strong> là <strong>vector hướng theo phương có phương sai lớn nhất</strong> của dữ liệu ($\mathbf{v}_1$ ứng với $\lambda_1$ max). <em>Cảnh báo:</em> đề in có câu D gài lỗi chữ <em>"lớn nhỏ"</em> — đọc kỹ chọn <strong>E</strong>!</td>
                    </tr>
                    <tr>
                      <td><strong>Câu 3</strong></td>
                      <td><strong>D</strong></td>
                      <td>Dữ liệu kích thước $n \times d$ cho tối đa $\mathbf{\min(n, d)}$ thành phần chính (do $\mathrm{rank}(\mathbf{X}) \le \min(n, d)$). Không phải $n$, $d$ hay $\max(n, d)$.</td>
                    </tr>
                    <tr>
                      <td><strong>Câu 4</strong></td>
                      <td><strong>D</strong></td>
                      <td>Giữ lại <strong>tất cả</strong> các PC thì <strong>giữ nguyên hoàn toàn thông tin và khôi phục được dữ liệu ban đầu</strong> ($\mathbf{X} = \mathbf{Z}\mathbf{V}^\top$ do $\mathbf{V}$ trực giao).</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div style="margin-top:5px; font-size:8pt; color:#78350f; border-top:1px dashed #f59e0b; padding-top:4px;">
                <strong>Ghi nhớ 3 từ khóa vàng:</strong> (1) <em>Trực giao</em> ($\mathbf{V}^\top\mathbf{V} = \mathbf{I}$); (2) <em>Tối đa hóa phương sai chiếu</em> ($\mathbf{S}\mathbf{v} = \lambda\mathbf{v}$); (3) <em>Không tương quan</em> ($\frac{1}{n}\mathbf{Z}^\top\mathbf{Z} = \mathbf{\Lambda}$).
              </div>
            </div>
          </div>
        </div>
      `
    }
  ]
});
