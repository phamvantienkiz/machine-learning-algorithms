window.ML_MODULES.push({
  id: "s07_learning_phases",
  order: 7,
  code: "MOD 07 · LEARNING PHASES",
  title: "Learning Phases — Train / Validation / Test & Model Selection",
  sourceFile: "Learning_Phases.pdf",
  examRef: "Câu 14",
  sheets: [
    {
      title: "1. Khung Lý thuyết Học có Giám sát & Kiến trúc Ba Pha Huấn luyện",
      slideRange: "Slide 1–14",
      html: String.raw`
        <div class="grid-2">
          <div style="display:flex; flex-direction:column; gap:6px;">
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
                <li><strong>Phân rã mục tiêu học máy:</strong> Ta muốn $E_{out}(\hat{f})$ nhỏ, nhưng phân phối $P$ ẩn nên ta giải gián tiếp qua hai mục tiêu:
                  <div class="formula-box">
                    $$E_{out}(\hat{f}) \text{ nhỏ} \;\Longleftarrow\; \begin{cases} E_{in}(\hat{f}) \text{ nhỏ} &amp; \text{(mục tiêu thực tế — khớp trên } \mathcal{D}_{in}\text{)} \\ E_{out}(\hat{f}) \approx E_{in}(\hat{f}) &amp; \text{(mục tiêu tổng quát hóa — nhờ mẫu i.i.d.)} \end{cases}$$
                  </div>
                </li>
              </ul>
            </div>

            <div class="card" style="flex:1;">
              <h3>1.2. Kiến trúc Ba Pha Học máy (Three Learning Phases)</h3>
              <p>Khi xét nhiều lớp giả thuyết $\mathcal{H} = \{\mathcal{H}_1, \dots, \mathcal{H}_M\}$ (ví dụ PCR $\mathcal{H}_1$, PLSR $\mathcal{H}_m$, Ridge, LASSO $\mathcal{H}_M$), mỗi lớp lại có <strong>siêu tham số (hyperparameters)</strong> cần tinh chỉnh, quá trình học gồm <strong>3 pha</strong>:</p>
              <ol>
                <li><strong>Pha 1 — Model Training:</strong> Với mỗi lớp $\mathcal{H}_m$, khớp các mô hình ứng viên $h_{m,1}, \dots, h_{m,Q}$ ứng với các siêu tham số khác nhau trên dữ liệu huấn luyện.</li>
                <li><strong>Pha 2 — Model Selection (2 cấp):</strong>
                  <ul>
                    <li><strong>Pre-Selection (Tuning):</strong> Chọn <em>một</em> mô hình đại diện tốt nhất (<strong>finalist model</strong> $h_m$) trong nội bộ từng lớp $\mathcal{H}_m$.</li>
                    <li><strong>Final-Selection:</strong> So sánh các finalist $\{h_1, \dots, h_M\}$ giữa các lớp để chọn mô hình chiến thắng cuối cùng $\hat{f} = h_{m^*}^*$.</li>
                  </ul>
                </li>
                <li><strong>Pha 3 — Model Assessment:</strong> Sau khi đã chốt xong $\hat{f}$, đo hiệu năng dự đoán trên dữ liệu hoàn toàn chưa từng thấy để ước lượng $\widehat{E}_{out}(\hat{f}) \approx E_{out}(\hat{f})$.</li>
              </ol>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <figure class="slide-fig tall" style="flex:1;">
              <img src="assets/slides/s07_learning_phases_p014.png" alt="Sơ đồ tổng quan 3 pha huấn luyện, chọn mô hình và đánh giá" />
              <figcaption>Slide 14: Từ tập $\mathcal{D}$ và các lớp mô hình $\mathcal{H}_1, \dots, \mathcal{H}_M$, thuật toán $\mathcal{A}$ đi qua Training $\to$ Pre-Selection $\to$ Final-Selection $\to$ Assessment.</figcaption>
            </figure>

            <div class="callout callout-intuition">
              <span class="callout-title">💡 Trực giác "Dành cho người học chậm": Vì sao không tính thẳng $E_{out}$?</span>
              <p>$E_{out}$ là điểm thi trung bình trên <em>tất cả</em> khách hàng hay bệnh nhân tương lai trong toàn vũ trụ phân phối $P(\mathbf{x}, y)$ — thứ ta không bao giờ nắm trọn trong tay. Vì vậy, ta buộc phải tách dữ liệu hiện có $\mathcal{D}$ thành nhiều phần độc lập đóng vai trò khác nhau: phần để luyện tập ($E_{in}$), phần để thi thử chọn phương pháp, và phần "đề thi kín" cuối cùng để ước lượng trung thực $E_{out}$.</p>
            </div>

            <div class="callout callout-warn">
              <span class="callout-title">⚠️ Nguyên tắc vàng (Slide 14)</span>
              <p><strong>Câu hỏi cốt lõi:</strong> Tập dữ liệu nào được phép dùng cho Training, Pre-Selection, Final-Selection và Assessment? Tuyệt đối không dùng chung một tập dữ liệu cho cả việc <em>ra quyết định chọn mô hình</em> và <em>đánh giá cuối cùng</em>!</p>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "2. Phương pháp Holdout, Chia 3 Tập (Train / Val / Test) & Đánh đổi Kích thước a",
      slideRange: "Slide 15–23",
      html: String.raw`
        <div class="grid-45-55">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>2.1. Holdout Test Set &amp; Tính chất Thống kê của $E_{test}(h^-)$ (Slide 15–22)</h3>
              <ul>
                <li><strong>Vì sao không dùng $E_{in}$ để ước lượng $E_{out}$?</strong> Mô hình phức tạp có thể đạt $E_{in} \approx 0$ (thuộc vẹt nhiễu) nhưng dự đoán tệ trên dữ liệu mới. Cần tập mẫu độc lập $\mathcal{D}_{proxy}$ cùng phân phối $P$: $\widehat{E}_{out}(h) = E_{proxy}(h)$.</li>
                <li><strong>Holdout Method (Slide 16–18):</strong> Rút ngẫu nhiên không hoàn lại $a$ điểm từ $\mathcal{D}$ lập thành $\mathcal{D}_{test}$ (cỡ $a$), giữ $n - a$ điểm còn lại làm $\mathcal{D}_{train}$. Huấn luyện $h^-$ trên $\mathcal{D}_{train}$ và đánh giá:
                  <div class="formula-box">
                    $$E_{test}(h^-) = \frac{1}{a}\sum_{(\mathbf{x}_l, y_l) \in \mathcal{D}_{test}} err\big(h^-(\mathbf{x}_l), y_l\big)$$
                  </div>
                </li>
                <li><strong>Tính chất không chệch &amp; Phương sai (Slide 19–21):</strong> Coi $h^-$ cố định và $(\mathbf{x}_l, y_l) \stackrel{\text{i.i.d.}}{\sim} P$ độc lập với quá trình fit $h^-$:
                  <div class="formula-box">
                    $$\mathbb{E}\big[E_{test}(h^-)\big] = E_{out}(h^-), \qquad \text{Var}\big[E_{test}(h^-)\big] = \frac{s^2}{a}$$
                  </div>
                  với $s^2 = \text{Var}_{(\mathbf{x},y)\sim P}\big[err(h^-(\mathbf{x}), y)\big]$.
                </li>
                <li><strong>Đánh đổi kích thước $a$:</strong> Tăng $a$ làm giảm phương sai $s^2/a$ (ước lượng $E_{out}$ tin cậy hơn), nhưng lấy bớt dữ liệu khỏi $\mathcal{D}_{train}$ ($n-a$ nhỏ đi, khiến mô hình $h^-$ kém chính xác hơn).</li>
                <li><strong>Refitting for Deployment (Slide 22):</strong> Sau khi đánh giá $h^-$, ta có thể fit lại cùng cấu hình mô hình trên <strong>toàn bộ $\mathcal{D}$</strong> để thu được mô hình triển khai $\hat{h}$ (chú ý: $E_{test}(h^-)$ ước lượng cho $h^-$, hơi bảo thủ nhẹ so với $\hat{h}$ có thêm dữ liệu).</li>
              </ul>
            </div>

            <div class="callout callout-intuition" style="flex:1;">
              <span class="callout-title">💡 Trực giác "Dành cho người học chậm": Vai trò 3 tập dữ liệu</span>
              <p>Hãy hình dung kỳ thi Đại học: <strong>$\mathcal{D}_{train}$</strong> là sách bài tập để bạn giải đi giải lại và học công thức (cập nhật trọng số $\mathbf{w}$); <strong>$\mathcal{D}_{val}$</strong> là bộ đề thi thử giúp bạn chọn chiến thuật ôn tập hay độ khó phù hợp (chọn mô hình/siêu tham số); còn <strong>$\mathcal{D}_{test}$</strong> là đề thi thật được niêm phong trong phòng thi — chỉ mở <strong>đúng một lần</strong> ở phút chót để chấm điểm năng lực thật!</p>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <figure class="slide-fig tall" style="flex:1;">
              <img src="assets/slides/s07_learning_phases_p023.png" alt="Three-Way Holdout Method: Train, Validation, Test" />
              <figcaption>Slide 23: Chia dữ liệu gốc $\mathcal{D}$ thành 3 tập rời nhau hoàn toàn: Train (fit tham số), Validation (chọn mô hình), Test (niêm phong đến pha Assessment cuối cùng).</figcaption>
            </figure>

            <div class="card">
              <h3>2.2. Quy ước Tỷ lệ &amp; Tính Độc lập giữa 3 Tập</h3>
              <table class="compact-table">
                <thead>
                  <tr>
                    <th style="width: 22%;">Tập dữ liệu</th>
                    <th style="width: 22%;">Tỷ lệ phổ biến</th>
                    <th style="width: 56%;">Nhiệm vụ duy nhất được phép</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Training ($\mathcal{D}_{train}$)</strong></td>
                    <td>$60\% - 80\%$</td>
                    <td>Học tham số $\mathbf{w}, b$ (và chạy Resampling nội bộ để tuning siêu tham số).</td>
                  </tr>
                  <tr>
                    <td><strong>Validation ($\mathcal{D}_{val}$)</strong></td>
                    <td>$10\% - 20\%$</td>
                    <td>So sánh các finalist, chọn độ phức tạp/mô hình tối ưu $m^*$ và quyết định Early Stopping.</td>
                  </tr>
                  <tr>
                    <td><strong>Test ($\mathcal{D}_{test}$)</strong></td>
                    <td>$10\% - 20\%$</td>
                    <td>Đánh giá không chệch $\widehat{E}_{out}$ <strong>chỉ một lần duy nhất</strong> sau khi mọi lựa chọn đã chốt.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "3. Quy trình Three-Way Holdout 5 Bước, Cạm bẫy Model Selection & Chốt Câu 14",
      slideRange: "Slide 24–27 · Câu 14",
      html: String.raw`
        <div class="grid-55-45">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <figure class="slide-fig">
              <img src="assets/slides/s07_learning_phases_p024.png" alt="Quy trình Model Selection và Refit" style="max-height:405px;" />
              <figcaption>Slide 24: Đánh giá $E_{val}^m$ trên tập Validation, chọn $m^*$, refit trên $\mathcal{D}_{train} \cup \mathcal{D}_{val}$ để đo $E_{test}^{m^*}$, cuối cùng refit trên toàn bộ $\mathcal{D}$.</figcaption>
            </figure>

            <div class="card" style="flex:1;">
              <h3>3.1. Quy trình Three-Way Holdout 5 Bước Chuẩn (Slide 24–27)</h3>
              <ol>
                <li>Tách $\mathcal{D}$ thành 3 tập rời nhau: $\mathcal{D}_{train}$, $\mathcal{D}_{val}$, $\mathcal{D}_{test}$ ($\mathcal{D}_{test}$ giữ kín tuyệt đối).</li>
                <li>Huấn luyện finalist $h_m^-$ cho từng lớp $\mathcal{H}_m$ trên $\mathcal{D}_{train}$.</li>
                <li>Tính lỗi kiểm định $E_{val}^m = E_{val}(h_m^-)$ trên $\mathcal{D}_{val}$, chọn lớp tốt nhất $m^* = \arg\min_m E_{val}^m$.</li>
                <li>Fit lại mô hình $h_{m^*}^*$ trên $\mathcal{D}_{train} \cup \mathcal{D}_{val}$, rồi đánh giá <strong>đúng một lần</strong> trên $\mathcal{D}_{test}$ để báo cáo $E_{test}^{m^*} = E_{test}(h_{m^*}^*)$.</li>
                <li>Fit lại mô hình chính thức (official model) $h_{m^*}$ trên toàn bộ $\mathcal{D}$ để triển khai thực tế, nhưng vẫn báo cáo sai số $E_{test}^{m^*}$.</li>
              </ol>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="callout callout-warn">
              <span class="callout-title">🚨 Các Cạm bẫy Chết người trong Model Selection (Pitfalls)</span>
              <ul>
                <li><strong>1) Rò rỉ từ Test set (Test Leakage):</strong> Nếu dùng $\mathcal{D}_{test}$ để chọn độ phức tạp, chỉnh siêu tham số, hay chọn thuật toán $\implies \mathcal{D}_{test}$ đã tham gia vào quyết định học! Khi đó $E_{test}$ bị <strong>lệch lạc quan (optimistic bias)</strong>, không còn ước lượng trung thực $E_{out}$.</li>
                <li><strong>2) Rò rỉ ở Tiền xử lý (Preprocessing Leakage):</strong> Tuyệt đối không tính mean/std, chạy PCA, hay chọn đặc trưng trên toàn bộ $\mathcal{D}$ trước khi tách tập. Bắt buộc phải <code>fit</code> bộ biến đổi <em>chỉ trên $\mathcal{D}_{train}$</em> rồi mới <code>transform</code> lên $\mathcal{D}_{val}$ và $\mathcal{D}_{test}$.</li>
                <li><strong>3) Lệch lạc quan trên chính $\mathcal{D}_{val}$ (Slide 27):</strong> Bước chọn $m^* = \arg\min_m E_{val}^m$ bản thân nó là một quyết định học (lựa chọn cái may mắn nhất trong $M$ ứng viên). Do đó $E_{val}^{m^*} = \min_m E_{val}^m$ luôn có xu hướng <strong>thấp hơn $E_{out}$ thực tế</strong> — càng thử nhiều mô hình trên $\mathcal{D}_{val}$, độ lệch lạc quan càng lớn!</li>
                <li><strong>4) Làm "ô nhiễm" $\mathcal{D}_{val}$:</strong> Nếu dùng $\mathcal{D}_{val}$ cho cả Pre-Selection (chỉnh $\lambda$) lẫn Final-Selection, $\mathcal{D}_{val}$ không còn "tươi mới" (fresh). Phải dùng Resampling bên trong $\mathcal{D}_{train}$ cho Pre-Selection!</li>
              </ul>
            </div>

            <div class="callout callout-exam" style="flex:1;">
              <span class="callout-title">🎯 Chốt nhanh Đề thi Cao học UIT (Câu 14 — Chọn Mô hình &amp; Chống Overfitting)</span>
              <ul>
                <li><strong>Câu hỏi:</strong> Khi mô hình phức tạp dễ overfit và ta không biết true model $f(\boldsymbol{x})$ để chọn trước độ phức tạp hợp lý, ta giải quyết thế nào?</li>
                <li><strong>Đáp án đúng — E (B và C đúng):</strong> Kết hợp dùng mô hình đủ phức tạp kèm <strong>Regularization</strong> (ý B) và huấn luyện nhiều mô hình ở các mức độ phức tạp khác nhau rồi đánh giá, chọn mô hình tốt nhất trên <strong>Validation dataset</strong> (ý C).</li>
                <li><strong>Tại sao loại A và D?</strong> Ý A (chỉ dùng mô hình đơn giản) gây <em>underfitting</em> (High Bias). Ý D (dùng <strong>Test dataset</strong> để chọn mô hình) là <strong>SAI nghiêm trọng</strong> vì gây Data Leakage, biến Test set thành tập chọn mô hình và phá hỏng đánh giá $E_{out}$.</li>
              </ul>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "4. Resampling cho Pre-Selection: Monte Carlo CV, Bootstrap, K-Fold & LOOCV",
      slideRange: "Slide 28–39",
      html: String.raw`
        <div class="grid-2">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>4.1. Vì sao cần Resampling trong Pha Pre-Selection? (Slide 28–31)</h3>
              <ul>
                <li>Trong mỗi lớp $\mathcal{H}_m$, ta có nhiều bộ siêu tham số (ví dụ Ridge với $\lambda_1, \dots, \lambda_L$).</li>
                <li>Nếu chọn $\lambda$ dựa trên lỗi của chính $\mathcal{D}_{train}$ $\implies$ chọn phải $\lambda$ bị overfit trên $\mathcal{D}_{train}$ ($\lambda = 0$).</li>
                <li>Nếu dùng $\mathcal{D}_{val}$ để tinh chỉnh $\lambda$ $\implies$ $\mathcal{D}_{val}$ <strong>không còn "tươi mới" (fresh)</strong> cho pha Final-Selection (rò rỉ thông tin giữa hai cấp chọn).</li>
                <li><strong>Giải pháp — General Sampling Blueprint:</strong> Chỉ tái lấy mẫu nội bộ bên trong $\mathcal{D}_{train}$! Với $b = 1, \dots, B$: tách $\mathcal{D}_{train}$ thành $\mathcal{D}_{train-b}$ (fit $h_b$) và $\mathcal{D}_{eval-b} = \mathcal{D}_{train} \setminus \mathcal{D}_{train-b}$ (tính $E_{eval-b}$), rồi lấy trung bình:
                  <div class="formula-box">
                    $$E_{eval} = \frac{1}{B}\sum_{b=1}^B E_{eval-b}, \qquad E_{eval-b} = \frac{1}{|\mathcal{D}_{eval-b}|}\sum_{(\mathbf{x}_i, y_i)\in\mathcal{D}_{eval-b}} err(h_b(\mathbf{x}_i), y_i)$$
                  </div>
                </li>
              </ul>
            </div>

            <div class="card" style="flex:1;">
              <h3>4.2. Bảng Đối chiếu 4 Phương pháp Resampling (Slide 32–37)</h3>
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
                    <td>$E_{eval} = \frac{1}{B}\sum_{b=1}^B E_{eval-b}$. Một điểm có thể vào eval nhiều lần hoặc $0$ lần.</td>
                  </tr>
                  <tr>
                    <td><strong>Bootstrap</strong><br/><em>(Out-Of-Bag)</em></td>
                    <td>Lấy mẫu <strong>có hoàn lại</strong> $n$ lần để tạo $\mathcal{D}_{train-b}$ cỡ $n$. Các mẫu không được chọn tạo tập <strong>OOB</strong> $\mathcal{D}_{eval-b}$ (trung bình $\approx 36.8\%$ vì $(1-\frac{1}{n})^n \to e^{-1}$).</td>
                    <td>$E_{eval}^{bootstrap} = \frac{1}{B}\sum_{b=1}^B E_{eval-b}$ đo trên các điểm OOB chưa từng bị chọn.</td>
                  </tr>
                  <tr>
                    <td><strong>$K$-Fold CV</strong></td>
                    <td>Chia $\mathcal{D}_{train}$ thành $K$ fold rời nhau xấp xỉ đều ($K=5, 10$). Vòng $b=1,\dots,K$: fold $b$ làm $\mathcal{D}_{eval-b}$, $K-1$ fold còn lại làm $\mathcal{D}_{train-b}$.</td>
                    <td>$E_{cv} = \frac{1}{K}\sum_{b=1}^K E_{eval-b}$. Mọi mẫu được đánh giá đúng $1$ lần; chuẩn thực hành.</td>
                  </tr>
                  <tr>
                    <td><strong>LOOCV</strong><br/><em>(Leave-One-Out)</em></td>
                    <td>Trường hợp đặc biệt của $K$-Fold khi $K = n$: mỗi vòng giữ lại đúng $1$ điểm $(\mathbf{x}_i, y_i)$ để test và train trên $n-1$ điểm.</td>
                    <td>$E_{cv} = \frac{1}{n}\sum_{i=1}^n err(h_i^-(\mathbf{x}_i), y_i)$. Độ chệch thấp nhưng tốn $n$ lần fit và phương sai dễ cao.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <figure class="slide-fig">
              <img src="assets/slides/s07_learning_phases_p036.png" alt="Sơ đồ K-Fold Cross Validation" style="max-height:380px;" />
              <figcaption>Slide 36: $\mathcal{D}_{train}$ được chia thành $K$ fold rời nhau; lần lượt giữ mỗi fold làm $\mathcal{D}_{eval-b}$ và huấn luyện $h_b^-$ trên $K-1$ fold còn lại.</figcaption>
            </figure>

            <div class="card" style="flex:1;">
              <h3>4.3. Ví dụ chuẩn: $K$-Fold CV Tinh chỉnh $\lambda$ cho Ridge Regression (Slide 38–39)</h3>
              <p>Với công thức nghiệm đóng $\mathbf{w} = (\mathbf{X}^\top\mathbf{X} + \lambda\mathbf{I})^{-1}\mathbf{X}^\top\mathbf{y}$ ($\lambda \ge 0$), quy trình tìm finalist cho lớp Ridge gồm 5 bước:</p>
              <ol>
                <li>Chia $\mathcal{D}_{train} = \bigcup_{b=1}^K \mathcal{D}_{fold-b}$ thành $K$ fold rời nhau.</li>
                <li>Với mỗi $b = 1, \dots, K$, đặt $\mathcal{D}_{eval-b} = \mathcal{D}_{fold-b}$ và $\mathcal{D}_{train-b} = \mathcal{D}_{train} \setminus \mathcal{D}_{fold-b}$.</li>
                <li>Với từng ứng viên $\lambda_l$ ($l = 1, \dots, L$): huấn luyện $h_{l,b}$ trên $\mathcal{D}_{train-b}$, đo $E_{eval-b}(h_{l,b})$ trên $\mathcal{D}_{eval-b}$, rồi tính sai số Cross-Validation:
                  <div class="formula-box">
                    $$E_{cv-l} = \frac{1}{K}\sum_{b=1}^K E_{eval-b}(h_{l,b})$$
                  </div>
                </li>
                <li>Chọn siêu tham số tối ưu: $\lambda^* = \arg\min_{\lambda_l} E_{cv-l}$.</li>
                <li><strong>Refit trên toàn bộ $\mathcal{D}_{train}$</strong> với $\lambda^*$ để thu được mô hình đại diện (finalist): $\mathbf{w}^* = (\mathbf{X}^\top\mathbf{X} + \lambda^*\mathbf{I})^{-1}\mathbf{X}^\top\mathbf{y}$, sau đó mới đưa sang $\mathcal{D}_{val}$ đấu với các lớp mô hình khác!</li>
              </ol>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "5. Đường cong Học tập (High Bias vs. High Variance), Validation Curve & Early Stopping",
      slideRange: "Chẩn đoán Quá trình Học & Ngăn Overfitting",
      html: String.raw`
        <div style="display:flex; flex-direction:column; gap:6px; flex:1;">
          <div class="grid-2">
            <figure class="slide-fig">
              <svg viewBox="0 0 460 225" width="100%" style="max-height:265px; background:#fff; border-radius:4px;" aria-label="Learning Curves: High Bias vs High Variance">
                <!-- Panel A: High Bias -->
                <rect x="8" y="8" width="214" height="208" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
                <text x="115" y="25" font-size="11" font-weight="800" text-anchor="middle" fill="#b45309">High Bias (Underfitting)</text>
                <line x1="34" y1="186" x2="208" y2="186" stroke="#334155" stroke-width="1.4"/>
                <line x1="34" y1="186" x2="34" y2="38" stroke="#334155" stroke-width="1.4"/>
                <text x="121" y="203" font-size="9.5" font-weight="700" text-anchor="middle" fill="#334155">Số mẫu huấn luyện (n)</text>
                <text x="18" y="112" font-size="9.5" font-weight="700" text-anchor="middle" fill="#334155" transform="rotate(-90 18 112)">Error</text>
                <path d="M 40 164 Q 82 104 204 92" fill="none" stroke="#2563eb" stroke-width="2.4"/>
                <path d="M 40 52 Q 86 78 204 82" fill="none" stroke="#dc2626" stroke-width="2.4"/>
                <line x1="36" y1="87" x2="204" y2="87" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3"/>
                <text x="148" y="75" font-size="9.5" font-weight="700" fill="#dc2626">E_val (Cao)</text>
                <text x="148" y="106" font-size="9.5" font-weight="700" fill="#2563eb">E_train (Cao)</text>
                <text x="120" y="138" font-size="9" font-weight="700" text-anchor="middle" fill="#92400e">Khoảng cách hẹp (Gap nhỏ)</text>
                <text x="120" y="152" font-size="8.8" text-anchor="middle" fill="#78350f">Thêm dữ liệu n KHÔNG giúp!</text>

                <!-- Panel B: High Variance -->
                <rect x="238" y="8" width="214" height="208" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
                <text x="345" y="25" font-size="11" font-weight="800" text-anchor="middle" fill="#1d4ed8">High Variance (Overfitting)</text>
                <line x1="264" y1="186" x2="438" y2="186" stroke="#334155" stroke-width="1.4"/>
                <line x1="264" y1="186" x2="264" y2="38" stroke="#334155" stroke-width="1.4"/>
                <text x="351" y="203" font-size="9.5" font-weight="700" text-anchor="middle" fill="#334155">Số mẫu huấn luyện (n)</text>
                <text x="248" y="112" font-size="9.5" font-weight="700" text-anchor="middle" fill="#334155" transform="rotate(-90 248 112)">Error</text>
                <path d="M 270 176 Q 320 160 434 146" fill="none" stroke="#2563eb" stroke-width="2.4"/>
                <path d="M 270 46 Q 325 76 434 102" fill="none" stroke="#dc2626" stroke-width="2.4"/>
                <line x1="382" y1="100" x2="382" y2="152" stroke="#059669" stroke-width="1.8" stroke-dasharray="3 2"/>
                <text x="366" y="72" font-size="9.5" font-weight="700" fill="#dc2626">E_val</text>
                <text x="366" y="168" font-size="9.5" font-weight="700" fill="#2563eb">E_train (Rất thấp)</text>
                <text x="385" y="128" font-size="8.8" font-weight="700" fill="#047857">Gap lớn</text>
                <text x="350" y="42" font-size="8.8" text-anchor="middle" fill="#065f46">Thêm n giúp thu hẹp Gap!</text>
              </svg>
              <figcaption><strong>Learning Curves theo kích thước $n$:</strong> High Bias hội tụ ở mức lỗi cao với khoảng cách nhỏ; High Variance có $E_{train}$ rất thấp nhưng $E_{val}$ cách xa.</figcaption>
            </figure>

            <figure class="slide-fig">
              <svg viewBox="0 0 460 225" width="100%" style="max-height:265px; background:#fff; border-radius:4px;" aria-label="Validation Curve và Early Stopping Curve">
                <!-- Panel A: Validation Curve vs Complexity / lambda -->
                <rect x="8" y="8" width="214" height="208" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
                <text x="115" y="25" font-size="11" font-weight="800" text-anchor="middle" fill="#0f766e">Validation Curve (Độ phức tạp / λ)</text>
                <line x1="34" y1="186" x2="208" y2="186" stroke="#334155" stroke-width="1.4"/>
                <line x1="34" y1="186" x2="34" y2="38" stroke="#334155" stroke-width="1.4"/>
                <text x="121" y="203" font-size="9.5" font-weight="700" text-anchor="middle" fill="#334155">Độ phức tạp tăng (hoặc λ giảm → 0)</text>
                <path d="M 42 58 Q 108 134 202 174" fill="none" stroke="#2563eb" stroke-width="2.4"/>
                <path d="M 42 46 Q 116 154 202 48" fill="none" stroke="#dc2626" stroke-width="2.4"/>
                <line x1="120" y1="100" x2="120" y2="186" stroke="#d97706" stroke-width="1.5" stroke-dasharray="3 3"/>
                <circle cx="120" cy="100" r="3.8" fill="#d97706"/>
                <text x="120" y="178" font-size="9" font-weight="700" text-anchor="middle" fill="#b45309">λ* tối ưu</text>
                <text x="64" y="114" font-size="8.5" font-weight="700" fill="#64748b">Underfit</text>
                <text x="176" y="114" font-size="8.5" font-weight="700" fill="#b91c1c">Overfit</text>
                <text x="172" y="170" font-size="9" font-weight="700" fill="#2563eb">E_train</text>
                <text x="172" y="56" font-size="9" font-weight="700" fill="#dc2626">E_val</text>

                <!-- Panel B: Early Stopping -->
                <rect x="238" y="8" width="214" height="208" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
                <text x="345" y="25" font-size="11" font-weight="800" text-anchor="middle" fill="#7c3aed">Early Stopping theo Epoch (t)</text>
                <line x1="264" y1="186" x2="438" y2="186" stroke="#334155" stroke-width="1.4"/>
                <line x1="264" y1="186" x2="264" y2="38" stroke="#334155" stroke-width="1.4"/>
                <text x="351" y="203" font-size="9.5" font-weight="700" text-anchor="middle" fill="#334155">Số vòng lặp / Epoch (t)</text>
                <path d="M 272 52 Q 332 138 432 174" fill="none" stroke="#2563eb" stroke-width="2.4"/>
                <path d="M 272 46 Q 340 132 432 74" fill="none" stroke="#dc2626" stroke-width="2.4"/>
                <line x1="346" y1="98" x2="346" y2="186" stroke="#059669" stroke-width="1.8" stroke-dasharray="4 3"/>
                <circle cx="346" cy="98" r="4" fill="#059669"/>
                <text x="346" y="178" font-size="9" font-weight="700" text-anchor="middle" fill="#047857">Dừng tại t* (Min E_val)</text>
                <text x="404" y="64" font-size="8.8" font-weight="700" fill="#dc2626">E_val tăng lại</text>
                <text x="404" y="156" font-size="8.8" font-weight="700" fill="#2563eb">E_train giảm</text>
              </svg>
              <figcaption><strong>Validation Curve &amp; Early Stopping:</strong> Đọc đáy chữ U để chọn $\lambda^*$ tối ưu hoặc dừng huấn luyện tại epoch $t^*$ trước khi mô hình bắt đầu học vẹt nhiễu.</figcaption>
            </figure>
          </div>

          <div class="grid-55-45" style="flex:1;">
            <div class="card">
              <h3>5.1. Chẩn đoán qua Learning Curves (Theo Kích thước $n$)</h3>
              <table class="compact-table">
                <thead>
                  <tr>
                    <th style="width: 24%;">Dấu hiệu trên Đồ thị</th>
                    <th style="width: 38%;">High Bias (Underfitting)</th>
                    <th style="width: 38%;">High Variance (Overfitting)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Mức lỗi hội tụ</strong></td>
                    <td>Cả $E_{train}$ và $E_{val}$ đều <strong>cao</strong> hơn ngưỡng mong muốn.</td>
                    <td>$E_{train}$ <strong>rất thấp</strong>, nhưng $E_{val}$ <strong>cao</strong> rõ rệt.</td>
                  </tr>
                  <tr>
                    <td><strong>Khoảng cách (Gap)</strong></td>
                    <td><strong>Nhỏ</strong> — hai đường sát nhau và sớm đi ngang.</td>
                    <td><strong>Lớn</strong> — khoảng trống rộng giữa $E_{train}$ và $E_{val}$.</td>
                  </tr>
                  <tr>
                    <td><strong>Tăng dữ liệu $n$?</strong></td>
                    <td><strong>Không hiệu quả</strong> (chỉ khiến $E_{train}$ tiến sát $E_{val}$ ở mức cao).</td>
                    <td><strong>Hiệu quả</strong> (kéo $E_{val}$ giảm dần về phía $E_{train}$).</td>
                  </tr>
                  <tr>
                    <td><strong>Cách khắc phục</strong></td>
                    <td>Thêm đặc trưng, tăng bậc mô hình, giảm regularization $\lambda$, chọn lớp $\mathcal{H}$ mạnh hơn.</td>
                    <td>Thu thập thêm mẫu $n$, tăng $\lambda$ ($L_2/L_1$), giảm chiều (PCA), dùng Early Stopping.</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div style="display:flex; flex-direction:column; gap:6px;">
              <div class="card">
                <h3>5.2. Cơ chế Early Stopping (Dừng sớm) — Regularization Ngầm</h3>
                <ul>
                  <li><strong>Nguyên lý:</strong> Khi tối ưu bằng Gradient Descent (mạng neural, boosting, hồi quy lặp), ở các epoch đầu mô hình học cấu trúc tổng quát ($E_{train}$ và $E_{val}$ cùng giảm); về sau mô hình bắt đầu khớp nhiễu riêng của $\mathcal{D}_{train}$ làm $E_{val}$ bật tăng lại.</li>
                  <li><strong>Quy tắc:</strong> Lưu checkpoint trọng số tốt nhất tại epoch $t^* = \arg\min_t E_{val}(t)$ (hoặc dùng ngưỡng kiên nhẫn <code>patience</code>). Về mặt giải tích, giới hạn số bước $t$ giữ chuẩn $\|\mathbf{w}_t - \mathbf{w}_0\|_2$ nhỏ — tương đương hiệu ứng <strong>$L_2$ Regularization ngầm</strong>!</li>
                </ul>
              </div>

              <div class="callout callout-intuition" style="flex:1;">
                <span class="callout-title">💡 Trực giác Đọc hình chữ U (Train Error vs. Validation Error)</span>
                <p>Khi tăng độ phức tạp (hoặc giảm $\lambda \to 0$): <strong>Train error</strong> luôn giảm đơn điệu về $0$, nhưng <strong>Validation / CV error</strong> tạo hình chữ U. Bên trái đáy chữ U là <em>Underfitting</em>; ngay tại đáy chữ U là điểm chọn $\lambda^*$ tối ưu; vượt qua đáy sang phải là <em>Overfitting</em>.</p>
              </div>
            </div>
          </div>
        </div>
      `
    }
  ]
});
