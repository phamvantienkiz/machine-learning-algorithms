window.ML_MODULES.push({
  id: "s02_pca",
  order: 2,
  code: "MOD 02 · PCA",
  title: "Principal Component Analysis (Phân tích thành phần chính)",
  sourceFile: "Principal Component Analysis.pdf",
  examRef: "Câu 1, 2, 3, 4",
  sheets: [
    {
      title: "1. Bản chất PCA, Trực giác \"Chiếc cốc 3D\" & Từ điển Ký hiệu chuẩn",
      slideRange: "Slide 1–7",
      html: String.raw`
        <div class="grid-45-55">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>1.1. Mục tiêu của PCA &amp; Quy ước Tiền xử lý</h3>
              <ul>
                <li><strong>Bài toán đặt ra:</strong> Ta có $n$ mẫu dữ liệu (individuals) tạo thành một đám mây điểm trong không gian $p$ chiều (cũng ký hiệu là $d$ chiều trong đề thi), hoặc tương đương $p$ biến (variables) dạng vector trong không gian $n$ chiều.</li>
                <li><strong>Mục tiêu cốt lõi:</strong> Tìm phép chiếu tuyến tính sang không gian con $\mathbb{H}$ có <strong>số chiều thấp hơn</strong> ($k \ll p$) nhưng vẫn <strong>giữ lại thông tin quan trọng nhất</strong> (tối thiểu hóa lượng thông tin bị mất khi giảm chiều).</li>
                <li><strong>Bắt buộc quy tâm (Centering):</strong> Trừ trung bình mỗi cột để đưa trọng tâm về $\mathbf{g} = \mathbf{0}$. Nếu các biến khác đơn vị đo, chia thêm cho độ lệch chuẩn (Scaling) để tránh biến biên độ lớn áp đảo PC1.</li>
              </ul>
            </div>

            <div class="card" style="flex:1;">
              <h3>1.2. Từ điển Ký hiệu chuẩn (Slide UIT &harr; Đề thi)</h3>
              <table class="compact-table">
                <thead>
                  <tr>
                    <th style="width:20%;">Ký hiệu</th>
                    <th style="width:43%;">Ý nghĩa &amp; Kích thước</th>
                    <th style="width:37%;">Ghi chú phân biệt</th>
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
                    <td>Sau quy tâm: $\mathbf{g} = \frac{1}{n}\sum_{i=1}^n \mathbf{x}_i = \mathbf{0}$.</td>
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
            <figure class="slide-fig tall" style="flex:1;">
              <img src="assets/slides/s02_pca_p005.png" alt="Slide 5: Minh họa ba góc chiếu chiếc cốc" style="max-height:420px;" />
              <figcaption>Slide 5: Trong 3 phép chiếu $\mathbb{H}_A, \mathbb{H}_B, \mathbb{H}_C$, mặt phẳng $\mathbb{H}_C$ bảo toàn cấu trúc chiếc cốc tốt nhất — giảm thiểu mất mát thông tin.</figcaption>
            </figure>

            <div class="callout callout-intuition">
              <span class="callout-title">💡 Giải thích "Dành cho người học chậm": Chụp ảnh chiếc cốc 3D</span>
              <p>Tưởng tượng đám mây điểm là một <strong>chiếc cốc 3D</strong>, và bạn chỉ được chụp một <strong>bức ảnh 2D</strong> ($\mathbb{H}_A$, $\mathbb{H}_B$ hay $\mathbb{H}_C$). Chụp từ trên xuống ($\mathbb{H}_B$) chỉ thấy hình tròn, mất dáng thân cốc; chụp nghiêng từ mặt bên có quai ($\mathbb{H}_C$) giúp nhận ra chiếc cốc rõ nhất. <strong>Góc chụp tốt nhất</strong> chính là mặt phẳng giữ được <strong>độ phân tán / khoảng cách giữa các điểm</strong> gần vật thể thật nhất!</p>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "2. Phép chiếu Trực giao lên Trục 1D & Bảo toàn Khoảng cách",
      slideRange: "Slide 8–12",
      html: String.raw`
        <div class="grid-45-55">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>2.1. Phép chiếu Trực giao lên Trục 1D ($\mathrm{dim}_{\mathbf{v}}$)</h3>
              <ul>
                <li><strong>Chọn gốc tọa độ tại trọng tâm $\mathbf{g}$:</strong> Trục 1D cần tìm ($\mathrm{dim}_{\mathbf{v}}$) đi qua $\mathbf{g} = \mathbf{0}$ và có vector chỉ phương $\mathbf{v}$.</li>
                <li><strong>Chiếu vuông góc điểm $\mathbf{x}_i$ lên $\mathbf{v}$:</strong></li>
              </ul>
              <div class="formula-box">
                $$\hat{\mathbf{x}}_i = \frac{\mathbf{v}^\top \mathbf{x}_i}{\mathbf{v}^\top \mathbf{v}}\mathbf{v} = \frac{\mathbf{v}^\top \mathbf{x}_i}{\|\mathbf{v}\|}\,\frac{\mathbf{v}}{\|\mathbf{v}\|}, \qquad z_{ik} = \frac{\mathbf{v}^\top \mathbf{x}_i}{\|\mathbf{v}\|}$$
              </div>
              <ul>
                <li><strong>Khi chọn vector đơn vị $\|\mathbf{v}\| = 1$:</strong> $\hat{\mathbf{x}}_i$ là <em>vector projection</em> (vector nằm trong không gian gốc $\mathbb{R}^p$), còn tọa độ vô hướng (<em>scalar projection</em>) rút gọn thành $z_i = \mathbf{v}^\top \mathbf{x}_i = \mathbf{x}_i^\top \mathbf{v}$.</li>
              </ul>
            </div>

            <div class="card" style="flex:1;">
              <h3>2.2. Từ Bảo toàn Khoảng cách đến Quán tính (Inertia)</h3>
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
                <li><strong>Định lý Pythagoras:</strong> $d^2(i,\mathbf{g}) = d_{\mathbb{H}}^2(i,\mathbf{g}) + d_{\perp}^2(i,\mathbb{H})$. Do tổng $d^2(i,\mathbf{g})$ là hằng số, <strong>cực tiểu hóa sai số chiếu $\sum d_{\perp}^2$</strong> tương đương hoàn toàn với <strong>cực đại hóa quán tính chiếu $\sum d_{\mathbb{H}}^2$</strong>!</li>
              </ul>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <figure class="slide-fig tall" style="flex:1;">
              <img src="assets/slides/s02_pca_p011.png" alt="Slide 11: Vector projection và Scalar projection" style="max-height:500px;" />
              <figcaption>Slide 11: Hình chiếu vector $\hat{\mathbf{v}}$ ($\hat{\mathbf{x}}_i$) và tọa độ vô hướng $z_{ik}$ của điểm $\mathbf{x}_i$ lên trục $\mathrm{dim}_{\mathbf{v}}$.</figcaption>
            </figure>

            <div class="callout callout-intuition">
              <span class="callout-title">💡 Phân biệt Vector Projection vs. Scalar Projection</span>
              <p><strong>Vector projection ($\hat{\mathbf{x}}_i \in \mathbb{R}^p$):</strong> là tọa độ điểm hình chiếu đặt lại trong không gian $p$ chiều gốc. <strong>Scalar projection ($z_{ik} \in \mathbb{R}$):</strong> chỉ là 1 con số duy nhất đo khoảng cách có dấu từ gốc $\mathbf{g}$ dọc theo trục $\mathbf{v}$ — đây chính là đặc trưng mới sau khi giảm chiều!</p>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "3. Quán tính Chiếu, Nhân tử Lagrange & Phương trình Trị riêng",
      slideRange: "Slide 12–17",
      html: String.raw`
        <div class="grid-45-55">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>3.1. Biểu thức Ma trận của Quán tính Chiếu $I_{\mathbb{H}}$</h3>
              <p>Với không gian con 1D $\mathbb{H} = \mathrm{span}(\mathbf{v})$, $\|\mathbf{v}\|=1$ và $\mathbf{g} = \mathbf{0}$, ta có $d_{\mathbb{H}}(i, \mathbf{0}) = |\mathbf{x}_i^\top \mathbf{v}| = |z_i|$, nên:</p>
              <div class="formula-box">
                $$I_{\mathbb{H}} = \frac{1}{n}\sum_{i=1}^n (\mathbf{x}_i^\top \mathbf{v})^2 = \frac{1}{n}\mathbf{z}^\top\mathbf{z} = \frac{1}{n}\mathbf{v}^\top\mathbf{X}^\top\mathbf{X}\mathbf{v} = \mathbf{v}^\top\mathbf{S}\mathbf{v}$$
              </div>
            </div>

            <div class="card" style="flex:1;">
              <h3>3.2. Giải bài toán Tối ưu bằng Nhân tử Lagrange</h3>
              <ul>
                <li><strong>Bài toán tìm trục chính thứ nhất (PC1):</strong>
                  $$\max_{\mathbf{v}} \left\{ \frac{1}{n}\mathbf{v}^\top\mathbf{X}^\top\mathbf{X}\mathbf{v} \right\} \quad \text{s.t.} \quad \mathbf{v}^\top\mathbf{v} = 1$$
                </li>
                <li><strong>Hàm Lagrange &amp; điều kiện dừng (đạo hàm theo $\mathbf{v}$ bằng $\mathbf{0}$):</strong></li>
              </ul>
              <div class="formula-box">
                $$\mathcal{L}(\mathbf{v}, \lambda) = \frac{1}{n}\mathbf{v}^\top\mathbf{X}^\top\mathbf{X}\mathbf{v} - \lambda(\mathbf{v}^\top\mathbf{v} - 1)$$
                $$\frac{\partial \mathcal{L}}{\partial \mathbf{v}} = \frac{2}{n}\mathbf{X}^\top\mathbf{X}\mathbf{v} - 2\lambda\mathbf{v} = \mathbf{0} \implies \underbrace{\left(\frac{1}{n}\mathbf{X}^\top\mathbf{X}\right)}_{\mathbf{S} \in \mathbb{R}^{p \times p}}\mathbf{v} = \lambda\mathbf{v}$$
              </div>
              <ul>
                <li><strong>Kết luận then chốt:</strong> Vector $\mathbf{v}$ bắt buộc là <strong>eigenvector</strong> của $\mathbf{S}$. Thay $\mathbf{S}\mathbf{v} = \lambda\mathbf{v}$ vào mục tiêu: $I_{\mathbb{H}} = \mathbf{v}^\top\mathbf{S}\mathbf{v} = \lambda(\mathbf{v}^\top\mathbf{v}) = \lambda$. Vậy muốn quán tính chiếu lớn nhất, chọn <strong>trị riêng lớn nhất $\lambda_1$</strong>!</li>
              </ul>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <figure class="slide-fig tall" style="flex:1;">
              <img src="assets/slides/s02_pca_p012.png" alt="Slide 12: Khoảng cách ở không gian gốc và mặt phẳng chiếu" style="max-height:460px;" />
              <figcaption>Slide 12: Không gian gốc $(X_1, \dots, X_p)$ vs Mặt phẳng chiếu $(Z_1, Z_2)$ — giữ $d_Z(i, l) \approx d_X(i, l)$.</figcaption>
            </figure>

            <div class="callout callout-warn">
              <span class="callout-title">⚠ Tại sao bắt buộc điều kiện $\mathbf{v}^\top\mathbf{v} = 1$?</span>
              <p>Nếu không ràng buộc $\|\mathbf{v}\| = 1$, chỉ cần phóng đại $\|\mathbf{v}\| \to \infty$ thì $\mathbf{v}^\top\mathbf{S}\mathbf{v} \to +\infty$ (bài toán cực đại không có cận trên).</p>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "4. Ý nghĩa Thống kê của Trị riêng, Tổ hợp Tuyến tính & Các PC tiếp theo",
      slideRange: "Slide 18–22",
      html: String.raw`
        <div class="grid-50-50">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>4.1. Ý nghĩa Thống kê của Trị riêng &amp; Ma trận $\mathbf{S}$</h3>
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
              </ul>
            </div>

            <div class="card" style="flex:1;">
              <h3>4.2. Phân biệt 2 Trường hợp của Ma trận $\mathbf{S}$</h3>
              <table class="compact-table">
                <thead>
                  <tr>
                    <th style="width:28%;">Tiền xử lý $\mathbf{X}$</th>
                    <th style="width:32%;">Dạng ma trận $\mathbf{S}$</th>
                    <th style="width:40%;">Khi nào sử dụng?</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Chỉ quy tâm</strong> (trừ trung bình cột)</td>
                    <td><strong>Covariance matrix</strong><br/>$\mathbf{S} = \frac{1}{n}\mathbf{X}^\top\mathbf{X}$</td>
                    <td>Khi các biến gốc có <strong>cùng đơn vị đo</strong> và thang đo tương đương nhau.</td>
                  </tr>
                  <tr>
                    <td><strong>Quy tâm + chia độ lệch chuẩn</strong> ($\sqrt{\text{Var}} = 1$)</td>
                    <td><strong>Correlation matrix</strong><br/>(chuẩn $1/n$)</td>
                    <td>Khi các biến có <strong>đơn vị khác nhau</strong> (vd mét vs kg vs VNĐ), tránh biến thang lớn áp đảo.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>4.3. PCA dưới dạng Tổ hợp Tuyến tính &amp; Tìm các PC tiếp theo</h3>
              <ul>
                <li>Mỗi thành phần chính $\mathbf{z}_k$ là một <strong>tổ hợp tuyến tính</strong> của $p$ biến gốc $\mathbf{x}_1, \dots, \mathbf{x}_p$ (các cột của $\mathbf{X}$):
                  $$\mathbf{z}_k = \mathbf{X}\mathbf{v}_k = v_{1k}\mathbf{x}_1 + v_{2k}\mathbf{x}_2 + \dots + v_{pk}\mathbf{x}_p \quad \Longrightarrow \quad \mathbf{Z} = \mathbf{X}\mathbf{V}$$
                  trong đó $\mathbf{Z} \in \mathbb{R}^{n \times k}$ là ma trận điểm chiếu (PC scores) và $\mathbf{V} \in \mathbb{R}^{p \times k}$ là ma trận trọng số hướng trục chính.
                </li>
                <li><strong>Tìm thành phần chính thứ $h$ ($h \ge 2$):</strong> Tối đa hóa phương sai với điều kiện trực giao với tất cả các trục trước đó:</li>
              </ul>
              <div class="formula-box">
                $$\max_{\mathbf{v}_h} \mathbf{v}_h^\top\mathbf{S}\mathbf{v}_h \quad \text{s.t.} \quad \begin{cases} \mathbf{v}_h^\top\mathbf{v}_h = 1, \\ \mathbf{v}_h^\top\mathbf{v}_l = 0, \quad \forall l &lt; h. \end{cases}$$
              </div>
              <ul>
                <li><strong>Hệ quả quan trọng:</strong> Các vector điểm chiếu $\mathbf{z}_h$ và $\mathbf{z}_l$ <strong>không tương quan (uncorrelated)</strong> với nhau:
                  $$\mathbf{z}_h^\top\mathbf{z}_l = \mathbf{v}_h^\top\mathbf{X}^\top\mathbf{X}\mathbf{v}_l = n\,\mathbf{v}_h^\top\mathbf{S}\mathbf{v}_l = n\lambda_l(\mathbf{v}_h^\top\mathbf{v}_l) = 0 \quad (\forall h \neq l)$$
                </li>
              </ul>
            </div>

            <div class="callout callout-intuition" style="flex:1;">
              <span class="callout-title">💡 Trực giác: Trục chính mới vuông góc và triệt tiêu dư thừa thông tin</span>
              <p>Nếu PC1 nắm bắt hướng biến thiên mạnh nhất, thì PC2 buộc phải vuông góc với PC1 ($\mathbf{v}_2^\top \mathbf{v}_1 = 0$) để chỉ thu thập phần thông tin "mới" còn sót lại. Nhờ vậy các biến mới $\mathbf{z}_1, \mathbf{z}_2, \dots$ hoàn toàn không tương quan ($\mathrm{Cov}(\mathbf{z}_h, \mathbf{z}_l) = 0$) và xếp theo thứ tự phương sai giảm dần $\lambda_1 \ge \lambda_2 \ge \dots \ge 0$.</p>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "5. Chéo hóa Ma trận S, Giới hạn số PC, Khôi phục Dữ liệu & Chốt Đề thi",
      slideRange: "Slide 23–26 · Câu 1, 2, 3, 4",
      html: String.raw`
        <div class="grid-45-55">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>5.1. Chéo hóa $\mathbf{S}$, Giới hạn số PC &amp; Khôi phục Dữ liệu</h3>
              <ul>
                <li><strong>Phân rã phổ (Diagonalization):</strong> Vì $\mathbf{S} = \frac{1}{n}\mathbf{X}^\top\mathbf{X}$ là ma trận đối xứng nửa xác định dương, tồn tại cơ sở vector riêng trực chuẩn ($\mathbf{V}^\top\mathbf{V} = \mathbf{I}$) sao cho:
                  $$\mathbf{S} = \mathbf{V}\mathbf{\Lambda}\mathbf{V}^\top \implies \frac{1}{n}\mathbf{Z}^\top\mathbf{Z} = \mathbf{V}^\top\mathbf{S}\mathbf{V} = \mathbf{\Lambda}$$
                  Ma trận hiệp phương sai của $\mathbf{Z}$ là ma trận đường chéo $\mathbf{\Lambda}$ ($\lambda_1 \ge \lambda_2 \ge \dots \ge 0$).
                </li>
                <li><strong>Số lượng PC tối đa:</strong> Với dữ liệu $\mathbf{X} \in \mathbb{R}^{n \times d}$, hạng ma trận thỏa $\mathrm{rank}(\mathbf{X}) \le \min(n, d)$, nên số thành phần chính tối đa trích xuất được là $\mathbf{\min(n, d)}$.</li>
                <li><strong>Khôi phục dữ liệu khi giữ toàn bộ PC:</strong> Khi giữ đủ $d$ thành phần, $\mathbf{V} \in \mathbb{R}^{d \times d}$ là ma trận trực giao khả nghịch ($\mathbf{V}^{-1} = \mathbf{V}^\top$, $\mathbf{V}\mathbf{V}^\top = \mathbf{I}$). Từ $\mathbf{Z} = \mathbf{X}\mathbf{V}$ ta khôi phục chính xác $\mathbf{X} = \mathbf{Z}\mathbf{V}^\top$ (cộng lại trung bình $\boldsymbol{\mu}$ nếu đã quy tâm), <strong>không mất bất kỳ thông tin nào</strong>.</li>
              </ul>
            </div>

            <div class="callout callout-exam" style="flex:1;">
              <span class="callout-title">🎯 CHỐT NHANH ĐỀ THI — CÂU 1, 2, 3, 4 (MỤC TIÊU &amp; TÍNH CHẤT PCA)</span>
              <table class="compact-table" style="margin-top:4px;">
                <thead>
                  <tr>
                    <th style="width:15%;">Câu</th>
                    <th style="width:16%;">Đáp án</th>
                    <th style="width:69%;">Chốt ý đúng &amp; Cảnh báo bẫy đề thi</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Câu 1</strong></td>
                    <td><strong>B</strong></td>
                    <td>Mục tiêu PCA: <strong>Biểu diễn dữ liệu trong không gian chiều thấp hơn mà vẫn giữ thông tin quan trọng nhất</strong> (không dùng phân loại hay biến phi tuyến thành tuyến tính).</td>
                  </tr>
                  <tr>
                    <td><strong>Câu 2</strong></td>
                    <td><strong>E</strong></td>
                    <td><strong>PC1</strong> là <strong>vector hướng theo phương có phương sai lớn nhất</strong> ($\mathbf{v}_1$ ứng $\lambda_1$ max). <em>Cảnh báo:</em> đề in có câu D gài lỗi chữ <em>"lớn nhỏ"</em> — đọc kỹ chọn <strong>E</strong>!</td>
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
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <figure class="slide-fig tall" style="flex:1;">
              <img src="assets/slides/s02_pca_p023.png" alt="Slide 23: Tổ hợp tuyến tính từ biến gốc sang PCs" style="max-height:480px;" />
              <figcaption>Slide 23: Mỗi thành phần chính $\mathbf{z}_1, \mathbf{z}_2, \dots, \mathbf{z}_r$ là tổ hợp tuyến tính của $p$ biến gốc với bộ trọng số $v_{jr}$.</figcaption>
            </figure>

            <div class="callout callout-intuition">
              <span class="callout-title">🔑 Ghi nhớ 3 Từ khóa vàng của PCA</span>
              <p><strong>(1) Trực giao:</strong> $\mathbf{V}^\top\mathbf{V} = \mathbf{I}$ (các trục PC vuông góc và chuẩn hóa đơn vị).</p>
              <p><strong>(2) Tối đa hóa phương sai chiếu:</strong> $\mathbf{S}\mathbf{v}_k = \lambda_k\mathbf{v}_k$ với $\lambda_1 \ge \lambda_2 \ge \dots \ge 0$.</p>
              <p><strong>(3) Không tương quan:</strong> $\frac{1}{n}\mathbf{Z}^\top\mathbf{Z} = \mathbf{\Lambda}$ (ma trận hiệp phương sai của $\mathbf{Z}$ là đường chéo).</p>
            </div>
          </div>
        </div>
      `
    }
  ]
});
