window.ML_MODULES.push({
  id: "s07_learning_phases",
  order: 7,
  code: "MOD 07 · LEARNING PHASES",
  title: "Learning Phases — Train / Validation / Test & Model Selection",
  sourceFile: "Learning_Phases.pdf",
  examRef: "Câu 14",
  sheets: [
    {
      title: "1. Khung Lý thuyết Học có Giám sát & Ba Pha Huấn luyện",
      slideRange: "Slide 1–14",
      html: String.raw`
        <div class="grid-2">
          <div class="card">
            <h3>1.1. Khung Lý thuyết Học có Giám sát (Supervised Learning)</h3>
            <ul>
              <li><strong>Hàm mục tiêu chưa biết &amp; nhiễu:</strong> Ta muốn xấp xỉ hàm đích ẩn $f: \mathcal{X} \to \mathcal{Y}$, nhưng dữ liệu thực tế luôn có nhiễu $y = f(\mathbf{x}) + \varepsilon$, được đặc trưng bởi phân phối có điều kiện $P(y \mid \mathbf{x})$ và phân phối đồng thời:
                <div class="formula-box">
                  $$P(\mathbf{x}, y) = P(\mathbf{x})P(y \mid \mathbf{x}), \qquad \mathcal{D} = \{(\mathbf{x}_1, y_1), \dots, (\mathbf{x}_n, y_n)\} \stackrel{\text{i.i.d.}}{\sim} P$$
                </div>
              </li>
              <li><strong>Hàm mất mát điểm $err(\hat{f}(\mathbf{x}_i), y_i)$:</strong> đo sai số trên từng mẫu — Squared error $(\hat{y}_i - y_i)^2$, Absolute error $|\hat{y}_i - y_i|$, hoặc Misclassification error $\mathbf{1}[\hat{y}_i \neq y_i]$.</li>
              <li><strong>Sai số trong mẫu ($E_{in}$) vs. ngoài mẫu ($E_{out}$):</strong>
                <div class="formula-box">
                  $$E_{in}(\hat{f}) = \frac{1}{|\mathcal{D}_{in}|}\sum_{(\mathbf{x}_i, y_i) \in \mathcal{D}_{in}} err(\hat{f}(\mathbf{x}_i), y_i), \qquad E_{out}(\hat{f}) = \mathbb{E}_{(\mathbf{x}, y) \sim P}\big[err(\hat{f}(\mathbf{x}), y)\big]$$
                </div>
              </li>
              <li><strong>Phân rã mục tiêu học máy:</strong> Ta muốn $E_{out}(\hat{f})$ nhỏ, nhưng $P$ ẩn nên ta giải gián tiếp qua hai mục tiêu:
                <div class="formula-box">
                  $$E_{out}(\hat{f}) \text{ nhỏ} \;\Longleftarrow\; \begin{cases} E_{in}(\hat{f}) \text{ nhỏ} &amp; \text{(mục tiêu thực tế — khớp trên } \mathcal{D}_{in}\text{)} \\ E_{out}(\hat{f}) \approx E_{in}(\hat{f}) &amp; \text{(mục tiêu tổng quát hóa — nhờ mẫu i.i.d.)} \end{cases}$$
                </div>
              </li>
            </ul>

            <div class="callout callout-intuition">
              <span class="callout-title">💡 Trực giác "Dành cho người học chậm": Vì sao không tính thẳng $E_{out}$?</span>
              $E_{out}$ là điểm thi trung bình trên <em>tất cả</em> khách hàng/bệnh nhân tương lai trong toàn vũ trụ phân phối $P(\mathbf{x}, y)$ — thứ ta không bao giờ nắm trọn trong tay. Vì vậy, ta buộc phải tách dữ liệu hiện có $\mathcal{D}$ thành nhiều phần đóng vai trò khác nhau: phần để luyện tập ($E_{in}$), phần để thi thử chọn phương pháp, và phần "đề thi kín" cuối cùng để ước lượng trung thực $E_{out}$.
            </div>
          </div>

          <div class="card">
            <h3>1.2. Kiến trúc Ba Pha Học máy (Three Learning Phases)</h3>
            <figure class="slide-fig compact">
              <img src="assets/slides/s07_learning_phases_p014.png" alt="Sơ đồ tổng quan 3 pha huấn luyện, chọn mô hình và đánh giá" />
              <figcaption>Slide 14: Từ $\mathcal{D}$ và các lớp mô hình $\mathcal{H}_1, \dots, \mathcal{H}_M$, thuật toán $\mathcal{A}$ đi qua Training $\to$ Pre-Selection $\to$ Final-Selection $\to$ Assessment.</figcaption>
            </figure>

            <p style="font-size: 8.6pt; color: var(--text-sub);">Khi xét nhiều lớp giả thuyết $\mathcal{H} = \{\mathcal{H}_1, \dots, \mathcal{H}_M\}$ (ví dụ PCR $\mathcal{H}_1$, PLSR $\mathcal{H}_m$, Ridge, LASSO $\mathcal{H}_M$), mỗi lớp lại có <strong>siêu tham số (hyperparameters)</strong> cần tinh chỉnh, quá trình học được chia làm <strong>3 pha</strong>:</p>
            <ol>
              <li><strong>Pha 1 — Model Training (Huấn luyện):</strong> Với mỗi lớp giả thuyết $\mathcal{H}_m$, khớp các mô hình ứng viên $h_{m,1}, \dots, h_{m,Q}$ ứng với các giá trị siêu tham số khác nhau trên dữ liệu huấn luyện.</li>
              <li><strong>Pha 2 — Model Selection (Chọn mô hình — gồm 2 cấp):</strong>
                <ul>
                  <li><strong>Pre-Selection (Tiền chọn / Hyperparameter Tuning):</strong> Chọn ra <em>một</em> mô hình đại diện tốt nhất (<strong>finalist model</strong> $h_m$) trong nội bộ từng lớp $\mathcal{H}_m$ thông qua tinh chỉnh siêu tham số.</li>
                  <li><strong>Final-Selection (Chọn cuối):</strong> So sánh các finalist $\{h_1, \dots, h_M\}$ giữa các lớp mô hình khác nhau để chọn ra mô hình chiến thắng cuối cùng $\hat{f} = h_{m^*}^*$.</li>
                </ul>
              </li>
              <li><strong>Pha 3 — Model Assessment (Đánh giá):</strong> Sau khi đã chốt xong $\hat{f}$, đo lường hiệu năng dự đoán trên dữ liệu hoàn toàn chưa từng thấy để ước lượng $\widehat{E}_{out}(\hat{f}) \approx E_{out}(\hat{f})$.</li>
            </ol>

            <div class="callout callout-warn">
              <span class="callout-title">⚠️ Nguyên tắc vàng (Slide 14)</span>
              <strong>Câu hỏi cốt lõi:</strong> Tập dữ liệu nào được phép dùng cho Training, Pre-Selection, Final-Selection và Assessment? Tuyệt đối không dùng chung một tập dữ liệu cho cả việc <em>ra quyết định chọn mô hình</em> và <em>đánh giá cuối cùng</em>!
            </div>
          </div>
        </div>
      `
    },
    {
      title: "2. Đánh giá Holdout, Chia 3 Tập (Train/Val/Test) & Chống Data Leakage",
      slideRange: "Slide 15–27",
      html: String.raw`
        <div class="grid-2">
          <div class="card">
            <h3>2.1. Holdout Test Set &amp; Tính chất Thống kê của $E_{test}(h^-)$</h3>
            <ul>
              <li><strong>Vì sao không dùng $E_{in}$ ước lượng $E_{out}$?</strong> Mô hình phức tạp có thể đạt $E_{in} \approx 0$ (thuộc vẹt nhiễu) nhưng dự đoán tệ trên dữ liệu mới. Cần tập mẫu độc lập $\mathcal{D}_{proxy}$ cùng phân phối $P$: $\widehat{E}_{out}(h) = E_{proxy}(h)$.</li>
              <li><strong>Holdout Method (Slide 16–18):</strong> Rút ngẫu nhiên không hoàn lại $a$ điểm từ $\mathcal{D}$ lập thành $\mathcal{D}_{test}$ (cỡ $a$), giữ $n - a$ điểm còn lại làm $\mathcal{D}_{train}$. Huấn luyện $h^-$ trên $\mathcal{D}_{train}$ và đánh giá:
                <div class="formula-box">
                  $$E_{test}(h^-) = \frac{1}{a}\sum_{(\mathbf{x}_l, y_l) \in \mathcal{D}_{test}} err\big(h^-(\mathbf{x}_l), y_l\big)$$
                </div>
              </li>
              <li><strong>Tính chất không chệch &amp; Phương sai (Slide 19–21):</strong> Coi $h^-$ cố định và $(\mathbf{x}_l, y_l) \stackrel{\text{i.i.d.}}{\sim} P$ độc lập với quá trình fit $h^-$:
                <div class="formula-box">
                  $$\mathbb{E}\big[E_{test}(h^-)\big] = E_{out}(h^-), \qquad \text{Var}\big[E_{test}(h^-)\big] = \frac{s^2}{a}, \quad s^2 = \text{Var}_{(\mathbf{x},y)\sim P}\big[err(h^-(\mathbf{x}), y)\big]$$
                </div>
                <strong>Đánh đổi kích thước $a$:</strong> Tăng $a$ làm giảm phương sai $s^2/a$ (ước lượng $E_{out}$ tin cậy hơn), nhưng lấy bớt dữ liệu của $\mathcal{D}_{train}$ ($n-a$ nhỏ đi, $h^-$ kém chính xác hơn).
              </li>
              <li><strong>Refitting for Deployment (Slide 22):</strong> Sau khi đánh giá $h^-$, ta có thể fit lại cùng cấu hình mô hình trên <strong>toàn bộ $\mathcal{D}$</strong> để được mô hình triển khai $\hat{h}$ (chú ý: $E_{test}(h^-)$ ước lượng cho $h^-$, không hoàn toàn cho $\hat{h}$).</li>
            </ul>

            <div class="callout callout-warn">
              <span class="callout-title">🚨 Data Leakage (Rò rỉ Dữ liệu) — Bẫy chết người</span>
              <ul>
                <li><strong>Rò rỉ khi chọn mô hình:</strong> Nếu dùng $\mathcal{D}_{test}$ để chọn độ phức tạp, chỉnh siêu tham số, hay so sánh các thuật toán $\implies \mathcal{D}_{test}$ đã tham gia vào quyết định học! Khi đó $E_{test}$ bị <strong>lệch lạc quan (optimistic bias)</strong>, không còn ước lượng trung thực $E_{out}$.</li>
                <li><strong>Rò rỉ ở tiền xử lý (Preprocessing):</strong> Tuyệt đối không chuẩn hóa mean/std, chạy PCA hay chọn đặc trưng trên toàn bộ $\mathcal{D}$ trước khi tách tập. Phải <code>fit</code> bộ biến đổi <em>chỉ trên $\mathcal{D}_{train}$</em> rồi mới <code>transform</code> lên $\mathcal{D}_{val}$ và $\mathcal{D}_{test}$.</li>
              </ul>
            </div>
          </div>

          <div class="card">
            <h3>2.2. Three-Way Holdout (Train / Validation / Test) &amp; Quy trình Chuẩn</h3>
            <div class="grid-2">
              <figure class="slide-fig compact">
                <img src="assets/slides/s07_learning_phases_p023.png" alt="Three-Way Holdout Method: Train, Validation, Test" />
                <figcaption>Slide 23: Chia 3 tập rời nhau: Train (fit), Validation (chọn mô hình), Test (niêm phong đến cuối).</figcaption>
              </figure>
              <figure class="slide-fig compact">
                <img src="assets/slides/s07_learning_phases_p024.png" alt="Quy trình Model Selection và Refit" />
                <figcaption>Slide 24: Đánh giá $E_{val}^m$, chọn $m^*$, refit trên $\mathcal{D}_{train} \cup \mathcal{D}_{val}$ để đo $E_{test}^{m^*}$, cuối cùng refit toàn bộ $\mathcal{D}$.</figcaption>
              </figure>
            </div>

            <ul>
              <li><strong>Quy trình 5 bước chuẩn (Slide 24–27):</strong>
                <ol>
                  <li>Tách $\mathcal{D}$ thành 3 tập rời nhau: $\mathcal{D}_{train}$, $\mathcal{D}_{val}$, $\mathcal{D}_{test}$ ($\mathcal{D}_{test}$ giữ kín tuyệt đối).</li>
                  <li>Huấn luyện finalist $h_m^-$ cho từng lớp $\mathcal{H}_m$ trên $\mathcal{D}_{train}$.</li>
                  <li>Tính lỗi kiểm định $E_{val}^m = E_{val}(h_m^-)$ trên $\mathcal{D}_{val}$, chọn lớp tốt nhất $m^* = \arg\min_m E_{val}^m$.</li>
                  <li>Fit lại mô hình $h_{m^*}^*$ trên $\mathcal{D}_{train} \cup \mathcal{D}_{val}$, rồi đánh giá <strong>đúng một lần</strong> trên $\mathcal{D}_{test}$ để báo cáo $E_{test}^{m^*} = E_{test}(h_{m^*}^*)$.</li>
                  <li>Fit lại mô hình chính thức (official model) $h_{m^*}$ trên toàn bộ $\mathcal{D}$ để triển khai, nhưng vẫn báo cáo $E_{test}^{m^*}$. <em>Lưu ý (Slide 27):</em> $E_{val}^{m^*} = \min_m E_{val}^m$ có xu hướng <strong>lệch lạc quan</strong> vì bước chọn $\arg\min$ trên $\mathcal{D}_{val}$ đã là một quyết định học!</li>
                </ol>
              </li>
            </ul>

            <div class="callout callout-exam">
              <span class="callout-title">🎯 Chốt nhanh Đề thi (Câu 14 — Chọn Mô hình &amp; Chống Overfitting)</span>
              <ul>
                <li><strong>Câu hỏi:</strong> Khi mô hình phức tạp dễ overfit và ta không biết true model $f(\boldsymbol{x})$ để chọn trước độ phức tạp hợp lý, ta giải quyết thế nào?</li>
                <li><strong>Đáp án đúng — E (B và C đúng):</strong> Kết hợp dùng mô hình phức tạp kèm <strong>Regularization</strong> (ý B) và huấn luyện nhiều mô hình ở các mức độ phức tạp khác nhau rồi đánh giá, chọn mô hình tốt nhất trên <strong>Validation dataset</strong> (ý C).</li>
                <li><strong>Tại sao loại A và D?</strong> Ý A (chỉ dùng mô hình đơn giản) gây <em>underfitting</em>. Ý D (dùng <strong>Test dataset</strong> để chọn mô hình) là <strong>SAI nghiêm trọng</strong> vì gây Data Leakage, biến Test set thành tập chọn mô hình và phá hỏng đánh giá $E_{out}$.</li>
              </ul>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "3. Resampling cho Hyperparameter Tuning: Monte Carlo CV, Bootstrap, K-Fold & LOOCV",
      slideRange: "Slide 28–39",
      html: String.raw`
        <div class="grid-2">
          <div class="card">
            <h3>3.1. Vì sao cần Resampling trong Pha Pre-Selection? (Slide 28–31)</h3>
            <ul>
              <li>Trong mỗi lớp $\mathcal{H}_m$, ta có nhiều bộ siêu tham số (ví dụ Ridge với $\lambda_1, \dots, \lambda_L$).</li>
              <li>Nếu chọn $\lambda$ dựa trên lỗi của chính $\mathcal{D}_{train}$ $\implies$ chọn phải $\lambda$ bị overfit trên $\mathcal{D}_{train}$.</li>
              <li>Nếu dùng $\mathcal{D}_{val}$ để tinh chỉnh $\lambda$ $\implies$ $\mathcal{D}_{val}$ <strong>không còn "tươi mới" (fresh)</strong> cho pha Final-Selection (rò rỉ từ Pre-Selection sang Final-Selection).</li>
              <li><strong>Giải pháp — General Sampling Blueprint:</strong> Chỉ tái lấy mẫu nội bộ bên trong $\mathcal{D}_{train}$! Với $b = 1, \dots, B$: tách $\mathcal{D}_{train}$ thành $\mathcal{D}_{train-b}$ (fit $h_b$) và $\mathcal{D}_{eval-b} = \mathcal{D}_{train} \setminus \mathcal{D}_{train-b}$ (tính $E_{eval-b}$), rồi lấy trung bình:
                <div class="formula-box">
                  $$E_{eval} = \frac{1}{B}\sum_{b=1}^B E_{eval-b}, \qquad E_{eval-b} = \frac{1}{|\mathcal{D}_{eval-b}|}\sum_{(\mathbf{x}_i, y_i)\in\mathcal{D}_{eval-b}} err(h_b(\mathbf{x}_i), y_i)$$
                </div>
              </li>
            </ul>

            <h3 style="margin-top: 3px;">3.2. Bảng đối chiếu 4 Phương pháp Resampling (Slide 32–37)</h3>
            <table class="compact-table">
              <thead>
                <tr>
                  <th style="width: 24%;">Phương pháp</th>
                  <th style="width: 44%;">Cơ chế chia tập từ $\mathcal{D}_{train}$ (cỡ $n$)</th>
                  <th style="width: 32%;">Công thức &amp; Đặc điểm</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Monte Carlo CV</strong><br/><em>(Repeated Holdout)</em></td>
                  <td>Lặp $B$ lần ($B=50,100,\dots$): mỗi lần rút ngẫu nhiên <strong>không hoàn lại</strong> $n-r$ mẫu làm $\mathcal{D}_{train-b}$, còn lại $r$ mẫu làm $\mathcal{D}_{eval-b}$.</td>
                  <td>$E_{eval} = \frac{1}{B}\sum_{b=1}^B E_{eval-b}$. Một điểm có thể vào eval nhiều lần hoặc 0 lần.</td>
                </tr>
                <tr>
                  <td><strong>Bootstrap</strong><br/><em>(Out-Of-Bag)</em></td>
                  <td>Lấy mẫu <strong>có hoàn lại</strong> $n$ lần để tạo $\mathcal{D}_{train-b}$ cỡ $n$. Các mẫu không được chọn tạo tập <strong>OOB</strong> $\mathcal{D}_{eval-b}$ (cỡ $r_b$, trung bình $\approx 36.8\%$ vì $(1-\frac{1}{n})^n \to e^{-1}$).</td>
                  <td>$E_{eval}^{bootstrap} = \frac{1}{B}\sum_{b=1}^B E_{eval-b}$ đo trên các điểm OOB chưa từng bị chọn.</td>
                </tr>
                <tr>
                  <td><strong>$K$-Fold CV</strong></td>
                  <td>Chia $\mathcal{D}_{train}$ thành $K$ fold rời nhau xấp xỉ đều. Vòng $b=1,\dots,K$: fold $b$ làm $\mathcal{D}_{eval-b}$, $K-1$ fold còn lại làm $\mathcal{D}_{train-b}$.</td>
                  <td>$E_{cv} = \frac{1}{K}\sum_{b=1}^K E_{eval-b}$. Mọi mẫu được đánh giá đúng 1 lần; chuẩn thực hành.</td>
                </tr>
                <tr>
                  <td><strong>LOOCV</strong><br/><em>(Leave-One-Out)</em></td>
                  <td>Trường hợp đặc biệt của $K$-Fold khi $K = n$: mỗi vòng giữ lại đúng 1 điểm $(\mathbf{x}_i, y_i)$ để test và train trên $n-1$ điểm.</td>
                  <td>$E_{cv} = \frac{1}{n}\sum_{i=1}^n err(h_i^-(\mathbf{x}_i), y_i)$. Độ chệch thấp nhưng tốn $n$ lần fit và phương sai dễ cao.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="card">
            <h3>3.3. Minh họa $K$-Fold Cross-Validation &amp; Tuning $\lambda$ cho Ridge</h3>
            <figure class="slide-fig compact">
              <img src="assets/slides/s07_learning_phases_p036.png" alt="Sơ đồ K-Fold Cross Validation" />
              <figcaption>Slide 36: $\mathcal{D}_{train}$ được chia thành $K$ fold rời nhau; lần lượt giữ mỗi fold làm $\mathcal{D}_{eval-b}$ và huấn luyện $h_b^-$ trên $K-1$ fold còn lại.</figcaption>
            </figure>

            <p style="font-size: 8.6pt; color: var(--text-sub);"><strong>Ví dụ chuẩn — Tinh chỉnh $\lambda \ge 0$ trong Ridge Regression (Slide 38–39):</strong> với công thức nghiệm đóng $\mathbf{w} = (\mathbf{X}^\top\mathbf{X} + \lambda\mathbf{I})^{-1}\mathbf{X}^\top\mathbf{y}$, quy trình tìm finalist cho lớp Ridge gồm 5 bước:</p>
            <ol>
              <li>Chia $\mathcal{D}_{train} = \bigcup_{b=1}^K \mathcal{D}_{fold-b}$ thành $K$ fold rời nhau.</li>
              <li>Với mỗi $b = 1, \dots, K$, đặt $\mathcal{D}_{eval-b} = \mathcal{D}_{fold-b}$ và $\mathcal{D}_{train-b} = \mathcal{D}_{train} \setminus \mathcal{D}_{fold-b}$.</li>
              <li>Với từng ứng viên $\lambda_l$ ($l = 1, \dots, L$): huấn luyện $h_{l,b}$ trên $\mathcal{D}_{train-b}$, đo $E_{eval-b}(h_{l,b})$ trên $\mathcal{D}_{eval-b}$, rồi tính sai số Cross-Validation:
                <div class="formula-box">
                  $$E_{cv-l} = \frac{1}{K}\sum_{b=1}^K E_{eval-b}(h_{l,b})$$
                </div>
              </li>
              <li>Chọn siêu tham số tối ưu: $\lambda^* = \arg\min_{\lambda_l} E_{cv-l}$.</li>
              <li><strong>Refit trên toàn bộ $\mathcal{D}_{train}$</strong> với $\lambda^*$ để thu được mô hình đại diện (finalist): $\mathbf{w}^* = (\mathbf{X}^\top\mathbf{X} + \lambda^*\mathbf{I})^{-1}\mathbf{X}^\top\mathbf{y}$ (sau đó mới đưa sang $\mathcal{D}_{val}$ để đấu với các lớp mô hình khác).</li>
            </ol>

            <div class="callout callout-intuition">
              <span class="callout-title">💡 Trực giác Đường cong Train Error vs. Validation Error (Đọc hình chữ U)</span>
              Khi tăng độ phức tạp mô hình (hoặc giảm $\lambda \to 0$): <strong>Train error</strong> luôn giảm đơn điệu về $0$, nhưng <strong>Validation / CV error</strong> có dạng hình chữ U. Bên trái đáy chữ U là <em>Underfitting</em> (mô hình quá cứng, cả Train và Val đều lỗi cao); ngay tại đáy chữ U là điểm chọn $\lambda^*$ tối ưu; vượt qua đáy về bên phải là <em>Overfitting</em> (Train error vẫn giảm nhưng Val error vọt tăng do bám nhiễu).
            </div>
          </div>
        </div>
      `
    }
  ]
});
