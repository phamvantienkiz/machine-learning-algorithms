window.ML_MODULES.push({
  id: "s18_mit_drl",
  order: 18,
  code: "MOD 18 · DEEP RL",
  title: "Deep Reinforcement Learning: DQN, Exploration, REINFORCE, Actor–Critic & PPO",
  sourceFile: "6S191_MIT_DeepLearning_DRL.pdf",
  examRef: "Câu 31–37 (Mở rộng Deep RL)",
  sheets: [
    {
      title: "1. Nền tảng Deep RL, Vòng lặp Agent–Environment & Discounted Return Rt",
      slideRange: "Slide 1–19 · Nền tảng Deep RL",
      html: String.raw`
        <div class="grid-45-55">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>1.1. RL trong Bức tranh Học máy &amp; Vòng lặp Tương tác (Slide 4–13)</h3>
              <ul>
                <li><strong>3 nhánh Học máy (Slide 4–6):</strong> <em>Supervised Learning</em> học ánh xạ $x \to y$ từ nhãn có sẵn; <em>Unsupervised Learning</em> tìm cấu trúc ẩn của $x$ không nhãn; <strong>Reinforcement Learning (RL)</strong> học qua dữ liệu cặp <em>trạng thái–hành động</em> $(s_t, a_t)$ để <strong>tối đa hóa tổng phần thưởng tương lai</strong> qua nhiều bước thời gian.</li>
                <li><strong>Các thành phần cốt lõi trong vòng lặp Agent–Environment (Slide 8–13):</strong>
                  <ul>
                    <li><strong>Agent (Tác nhân):</strong> Chủ thể ra quyết định hành động $a_t \in \mathcal{A}$ (không gian hành động).</li>
                    <li><strong>Environment (Môi trường):</strong> Thế giới nơi Agent tương tác; khi nhận $a_t$, môi trường chuyển sang trạng thái mới $s_{t+1}$ (<em>Observation / State</em>) và trả về tín hiệu phản hồi tức thời <strong>Reward $r_t$</strong>.</li>
                  </ul>
                </li>
              </ul>
            </div>

            <div class="card">
              <h3>1.2. Tổng Phần thưởng Chiết khấu $R_t$ &amp; Hàm $Q(s, a)$ (Slide 14–19)</h3>
              <div class="formula-box">
                $$R_t = \sum_{k=0}^{\infty} \gamma^k r_{t+k} = r_t + \gamma r_{t+1} + \gamma^2 r_{t+2} + \dots \quad (0 &lt; \gamma &lt; 1), \qquad Q(s_t, a_t) = \mathbb{E}[R_t \mid s_t, a_t]$$
              </div>
              <ul>
                <li><strong>Hệ số chiết khấu $\gamma$ (Slide 16–17):</strong> Trọng số suy giảm theo thời gian giúp ưu tiên phần thưởng gần hơn phần thưởng quá xa và đảm bảo tổng vô hạn $R_t$ hội tụ. <em>(Lưu ý ký hiệu Slide 17 viết $R_t = \sum_{i=t}^{\infty} \gamma^i r_i$ biểu diễn cùng quy luật chiết khấu theo lũy thừa bước thời gian).</em></li>
                <li><strong>Từ $Q$-function đến Chính sách tối ưu $\pi^*(s)$ (Slide 18–19):</strong> $Q(s_t, a_t)$ đo <em>tổng phần thưởng kỳ vọng</em> nếu ở $s_t$, thực hiện $a_t$ rồi đi tiếp tối ưu: $\;\pi^*(s) = \arg\max_{a} Q(s, a)$.</li>
              </ul>
            </div>

            <div class="callout callout-exam" style="flex:1;">
              <span class="callout-title">🎯 Cầu nối Đề thi (Câu 31–32, 37): Từ MDP Bảng tra cứu sang Deep RL</span>
              <ul style="padding-left:16px; margin-top:3px; display:flex; flex-direction:column; gap:3px;">
                <li><strong>RL cổ điển (Câu 31–37):</strong> Lưu bảng chính xác $V^\pi(s), Q^\pi(s,a)$ qua phương trình Bellman ($V^*(s)=\max_a Q^*(s,a)$) khi số trạng thái nhỏ (lưới 5 ô A–E).</li>
                <li><strong>Tại sao phải lên Deep RL?</strong> Khi đầu vào là ảnh pixel (Atari) hay bàn cờ vây ($&gt;10^{170}$ thế cờ hợp lệ — Slide 52), bảng tra cứu bị bùng nổ tổ hợp. Ta thay bảng bằng <strong>Mạng Nơ-ron Sâu</strong> xấp xỉ $Q_\theta(s,a)$ hoặc $\pi_\theta(a\mid s)$.</li>
              </ul>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <figure class="slide-fig tall" style="flex:1;">
              <img src="assets/slides/s18_mit_drl_p017.png" alt="Slide 17: Vòng lặp Agent-Environment và Return chiết khấu" />
              <figcaption>Slide 17 (MIT 6.S191): Vòng lặp Agent–Environment — gửi hành động $a_t$, nhận lại trạng thái kế tiếp $s_{t+1}$, phần thưởng $r_t$ và tính Return chiết khấu $R_t$.</figcaption>
            </figure>

            <div class="callout callout-intuition">
              <span class="callout-title">💡 Giải thích "Dành cho người học chậm": Tiền hôm nay vs Tiền tương lai &amp; Điểm chấm $Q(s,a)$</span>
              <p>Hãy hình dung $\gamma = 0.9$ giống như lạm phát/độ bất định: $100$ điểm thưởng nhận ngay bây giờ có giá trị nguyên $100$, nhưng $100$ điểm hứa hẹn sau $10$ bước nữa chỉ còn giá trị quy đổi $0.9^{10} \times 100 \approx 34.9$ điểm. Còn hàm $Q(s,a)$ giống một <strong>bảng chấm điểm tổng lực</strong> cho mọi nước đi tại thế cờ $s$: thay vì chỉ nhìn phần thưởng trước mắt $r_t$ (có thể là bẫy), $Q(s,a)$ cộng gộp cả hậu quả dài hạn phía sau.</p>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "2. Value vs Policy Learning & Cân bằng Exploration vs Exploitation",
      slideRange: "Slide 20–21 · Hai hướng tiếp cận & Chiến lược Khám phá",
      html: String.raw`
        <div class="grid-45-55">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>2.1. Hai nhánh Deep RL: Value Learning vs Policy Learning (Slide 20)</h3>
              <ul>
                <li><strong>Value Learning (Học Giá trị):</strong> Huấn luyện mạng xấp xỉ $Q_\theta(s,a) \approx Q^*(s,a)$, rồi suy ra hành động bằng $a = \arg\max_a Q_\theta(s,a)$. Phù hợp không gian hành động <em>rời rạc, nhỏ</em> (Atari, điều khiển nút bấm), học off-policy hiệu quả dữ liệu.</li>
                <li><strong>Policy Learning (Học Chính sách):</strong> Huấn luyện trực tiếp mạng sinh phân phối hành động $\pi_\theta(a \mid s)$, rồi lấy mẫu $a \sim \pi_\theta(\cdot \mid s)$. Xử lý tự nhiên hành động <em>liên tục</em> và chính sách <em>ngẫu nhiên</em>.</li>
              </ul>
            </div>

            <div class="card">
              <h3>2.2. Bài toán Cân bằng Khám phá (Exploration) vs Khai thác (Exploitation)</h3>
              <ul>
                <li><strong>Xung đột cốt lõi:</strong> <em>Exploitation</em> (Khai thác) chọn hành động hiện có điểm $Q$ cao nhất để ăn chắc phần thưởng đã biết; <em>Exploration</em> (Khám phá) thử hành động mới/ít gặp để tránh bỏ lỡ phần thưởng lớn hơn đang ẩn giấu.</li>
                <li><strong>4 Cơ chế cân bằng kinh điển trong Deep RL:</strong>
                  <ul>
                    <li><strong>$\varepsilon$-greedy + $\varepsilon$-decay (DQN):</strong> Với xác suất $\varepsilon$ chọn ngẫu nhiên $a \in \mathcal{A}$, xác suất $1-\varepsilon$ chọn $\arg\max_a Q(s,a)$; giảm dần $\varepsilon: 1.0 \to 0.05$ theo tiến trình học.</li>
                    <li><strong>Boltzmann / Softmax Exploration:</strong> Lấy mẫu theo phân phối $\pi(a|s) = \frac{\exp(Q(s,a)/\tau)}{\sum_{a'}\exp(Q(s,a')/\tau)}$ (nhiệt độ $\tau$ cao $\to$ khám phá mạnh; $\tau \to 0 \to$ tham lam).</li>
                    <li><strong>Upper Confidence Bound (UCB):</strong> Cộng thêm phần thưởng bất định $\propto \sqrt{\frac{\ln t}{N(s,a)}}$ cho hành động ít được thử.</li>
                    <li><strong>Entropy Regularization (A2C / PPO):</strong> Cộng $+c_2 H(\pi_\theta(\cdot|s))$ vào hàm mục tiêu để giữ độ phân tán xác suất, tránh chính sách sụp đổ sớm về một lựa chọn duy nhất.</li>
                  </ul>
                </li>
              </ul>
            </div>

            <div class="callout callout-intuition" style="flex:1;">
              <span class="callout-title">💡 Trực giác "Dành cho người học chậm": Quán ăn quen vs Quán mới khai trương</span>
              <p>Ăn mãi quán phở quen gần nhà là <strong>Exploitation</strong> (chắc chắn ngon $8/10$, nhưng có thể bỏ lỡ quán $10/10$ ở con hẻm kế bên). Thử quán mới mỗi ngày là <strong>Exploration</strong> (có cơ hội tìm quán $10/10$, nhưng cũng dễ ăn phải quán dở). Chiến lược khôn ngoan ($\varepsilon$-decay) là thời gian đầu thử nhiều quán ($\varepsilon$ lớn), khi đã rành khu vực thì ưu tiên quán ngon nhất ($\varepsilon$ nhỏ)!</p>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <figure class="slide-fig tall" style="flex:1;">
              <img src="assets/slides/s18_mit_drl_p020.png" alt="Slide 20: Value Learning vs Policy Learning" />
              <figcaption>Slide 20 (MIT 6.S191): Hai hướng tiếp cận lớn trong Deep RL — <strong>Value Learning</strong> (tìm $Q(s,a)$ rồi $\arg\max_a$) và <strong>Policy Learning</strong> (tìm trực tiếp $\pi(s)$ rồi lấy mẫu $a \sim \pi(s)$).</figcaption>
            </figure>

            <div class="card">
              <h3>2.3. Tiêu chí Chọn nhanh Thuật toán Deep RL theo Bài toán</h3>
              <table class="compact-table">
                <thead>
                  <tr><th style="width:32%;">Đặc điểm môi trường</th><th style="width:34%;">Nhánh phù hợp</th><th style="width:34%;">Thuật toán tiêu biểu</th></tr>
                </thead>
                <tbody>
                  <tr><td>Hành động rời rạc ít nút, nhiều mẫu cũ</td><td><strong>Value-based (Off-policy)</strong></td><td>DQN, Double DQN, Dueling DQN</td></tr>
                  <tr><td>Hành động liên tục (robot, xe tự hành)</td><td><strong>Policy-based / Actor–Critic</strong></td><td>REINFORCE, A2C/A3C, PPO, DDPG</td></tr>
                  <tr><td>Trò chơi đối kháng cần trộn chiến thuật</td><td><strong>Stochastic Policy</strong></td><td>Policy Gradient, PPO, AlphaGo</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "3. Value-Based Deep RL: Kiến trúc DQN, Q-Loss, Replay Buffer & Target Network",
      slideRange: "Slide 22–34 · Deep Q-Networks (Mnih et al. 2015)",
      html: String.raw`
        <div class="grid-45-55">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>3.1. Hai Kiến trúc Deep Q-Network (DQN — Slide 22–26, 32)</h3>
              <ul>
                <li><strong>Động lực (Atari Breakout):</strong> Mạng Nơ-ron Sâu (CNN trích xuất đặc trưng từ ảnh màn hình thô $s$ + lớp Fully-Connected) học trực tiếp giá trị từng hành động.</li>
                <li><strong>So sánh 2 thiết kế đầu vào–đầu ra (Slide 25–26):</strong>
                  <ul>
                    <li><em>Cách 1 (Chậm):</em> Đầu vào $(s, a) \to \text{Deep NN} \to Q(s, a)$. Để tìm $\arg\max_a Q(s,a)$ phải chạy forward $|\mathcal{A}|$ lần.</li>
                    <li><em>Cách 2 (Chuẩn DQN):</em> Đầu vào chỉ là trạng thái $s \to \text{Deep NN} \to \big[Q(s,a_1), \dots, Q(s,a_n)\big]^\top$. Chỉ cần <strong>1 lượt forward duy nhất</strong> để chấm điểm toàn bộ hành động rời rạc, rồi chọn $\pi(s) = \arg\max_a Q(s,a)$.</li>
                  </ul>
                </li>
              </ul>
            </div>

            <div class="card">
              <h3>3.2. Hàm Mất mát Q-Loss (Bellman TD Error, Slide 27–30)</h3>
              <div class="formula-box">
                $$\mathcal{L}(\theta) = \mathbb{E}_{(s, a, r, s') \sim \mathcal{D}}\!\left[\left(\underbrace{r + \gamma \max_{a'} Q(s', a'; \theta^-)}_{\text{TD Target } y} - \underbrace{Q(s, a; \theta)}_{\text{Network Prediction}}\right)^2\right]$$
              </div>
              <p>Mạng DQN cập nhật trọng số $\theta$ bằng Gradient Descent để kéo dự đoán $Q(s,a;\theta)$ bám sát mục tiêu Bellman $y = r + \gamma\max_{a'} Q(s',a';\theta^-)$.</p>
            </div>

            <div class="card" style="flex:1;">
              <h3>3.3. Hai Trụ cột Ổn định hóa Huấn luyện DQN</h3>
              <table class="compact-table">
                <thead>
                  <tr><th style="width:28%;">Cơ chế</th><th style="width:36%;">Cách hoạt động</th><th style="width:36%;">Vấn đề giải quyết</th></tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Experience Replay ($\mathcal{D}$)</strong></td>
                    <td>Lưu chuyển trạng thái $(s_t, a_t, r_t, s_{t+1})$ vào bộ đệm; lấy mẫu ngẫu nhiên mini-batch khi học.</td>
                    <td>Phá vỡ <strong>tương quan chuỗi thời gian</strong> (giả định i.i.d. của SGD) và tái sử dụng mẫu hiếm.</td>
                  </tr>
                  <tr>
                    <td><strong>Target Network ($\theta^-$)</strong></td>
                    <td>Dùng mạng bản sao đóng băng $\theta^-$ tính TD Target $y$; đồng bộ $\theta^- \leftarrow \theta$ mỗi $C$ bước.</td>
                    <td>Tránh lỗi <strong>"mục tiêu di động"</strong> (moving target): nếu dùng chung $\theta$, nhãn $y$ đổi liên tục gây phân kỳ.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <figure class="slide-fig tall" style="flex:1;">
              <img src="assets/slides/s18_mit_drl_p030.png" alt="Slide 30: Kiến trúc DQN và hàm mất mát Q-Loss" />
              <figcaption>Slide 30 (MIT 6.S191): Đối chiếu hai kiến trúc mạng DQN (trên) và công thức Q-Loss so khớp trực tiếp giữa <em>target</em> và <em>predicted</em> (dưới).</figcaption>
            </figure>

            <div class="callout callout-intuition">
              <span class="callout-title">💡 Trực giác: Target Network ("Bia bắn cố định") &amp; Replay Buffer ("Xáo trộn thẻ bài")</span>
              <p><strong>Target Network:</strong> Khi chỉnh thước ngắm ($\theta$) để bắn trúng đích ($y$), nếu $y$ cũng phụ thuộc $\theta$ thì mỗi phát bắn làm cái bia tự nhảy chỗ khác! Đóng băng $\theta^-$ giữ bia đứng yên $C$ bước. <strong>Replay Buffer:</strong> Khung hình game liên tiếp giống nhau $99\%$; xáo trộn bộ nhớ giúp mạng không bị <em>quên thảm họa</em>.</p>
            </div>

            <div class="callout callout-warn">
              <span class="callout-title">⚠️ Hai Hạn chế Cố hữu của Q-Learning / DQN (Slide 34)</span>
              <ul style="padding-left:16px; margin-top:2px;">
                <li><strong>Không gian hành động:</strong> Phép $\arg\max_a Q(s,a)$ chỉ khả thi khi $\mathcal{A}$ <strong>rời rạc và nhỏ</strong> — <em>không dùng được</em> cho hành động liên tục (góc lái, lực động cơ).</li>
                <li><strong>Tất định (Deterministic):</strong> Chính sách $\arg\max_a$ luôn cố định tại $s$, <strong>không học được chính sách ngẫu nhiên</strong> (stochastic policy).</li>
              </ul>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "4. Policy Gradients (REINFORCE) & Không gian Hành động Liên tục",
      slideRange: "Slide 35–47 · Policy Learning & REINFORCE (Williams 1992)",
      html: String.raw`
        <div class="grid-45-55">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>4.1. Tham số hóa Chính sách $\pi_\theta(a \mid s)$ Rời rạc &amp; Liên tục (Slide 37–40)</h3>
              <ul>
                <li><strong>Ý tưởng cốt lõi (Slide 37):</strong> Thay vì ước lượng gián tiếp $Q(s,a)$, mạng nơ-ron học <strong>trực tiếp phân phối xác suất hành động $\pi_\theta(a \mid s) = P(a \mid s; \theta)$</strong>:</li>
                <li><strong>Hành động rời rạc (Slide 37–38):</strong> Lớp cuối dùng Softmax xuất xác suất từng lựa chọn sao cho $\sum_{a_i \in \mathcal{A}} P(a_i \mid s) = 1$, rồi lấy mẫu $a \sim \pi_\theta(\cdot \mid s)$.</li>
                <li><strong>Hành động liên tục (Slide 39–40):</strong> Mạng xuất trung bình $\mu_\theta(s)$ và phương sai $\sigma_\theta^2(s)$ định nghĩa phân phối chuẩn $P(a \mid s) = \mathcal{N}(\mu, \sigma^2)$ với $\int_{-\infty}^{+\infty} P(a \mid s)\,da = 1$, rồi lấy mẫu $a \sim \mathcal{N}(\mu, \sigma^2)$ (ví dụ tốc độ $-0.8\text{ m/s}$ hay góc lái xe tự hành).</li>
              </ul>
            </div>

            <div class="card">
              <h3>4.2. Thuật toán REINFORCE (Williams 1992 — Slide 41–46)</h3>
              <ul>
                <li><strong>Quy trình 5 bước (Case study Xe tự hành, Slide 41–45):</strong> (1) Khởi tạo trọng số $\theta$; (2) Cho Agent chạy theo $\pi_\theta$ đến hết episode; (3) Ghi lại chuỗi $(s_t, a_t, r_t)$ và tính Return $R_t$; (4) <strong>Giảm xác suất</strong> hành động dẫn tới $R_t$ thấp (đâm lề); (5) <strong>Tăng xác suất</strong> hành động dẫn tới $R_t$ cao.</li>
              </ul>
              <div class="formula-box">
                $$\mathcal{L}_{\text{PG}}(\theta) = -\log P(a_t \mid s_t; \theta)\, R_t \qquad\Longrightarrow\qquad w' = w - \nabla_w \mathcal{L}_{\text{PG}} = w + \nabla_w \log P(a_t \mid s_t; \theta)\, R_t$$
              </div>
            </div>

            <div class="callout callout-intuition" style="flex:1;">
              <span class="callout-title">💡 Giải thích "Dành cho người học chậm": Tại sao Loss có dấu trừ?</span>
              <p>Gradient Descent luôn đi xuống dốc để <em>giảm</em> Loss. Giảm $-\log P(a_t \mid s_t)\,R_t$ tương đương đi lên dốc ($+$) để <strong>tăng</strong> $\log P(a_t \mid s_t)$ khi hành động mang lại $R_t$ lớn (thưởng cao), và <strong>đẩy xác suất xuống</strong> khi $R_t$ âm/thấp (phạt nặng)!</p>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <figure class="slide-fig tall" style="flex:1;">
              <img src="assets/slides/s18_mit_drl_p040.png" alt="Slide 40: Policy Gradient cho không gian hành động liên tục" />
              <figcaption>Slide 40 (MIT 6.S191): Mạng Policy Gradient xuất cặp tham số $(\mu, \sigma^2)$ của phân phối Gaussian $\mathcal{N}(\mu,\sigma^2)$ để lấy mẫu hành động liên tục $a = -0.8\text{ m/s}$.</figcaption>
            </figure>

            <div class="callout callout-warn">
              <span class="callout-title">⚠️ Hai Nhược điểm Lớn của REINFORCE Thuần (Slide 47 $\to$ Động lực Actor–Critic)</span>
              <ul style="padding-left:16px; margin-top:2px;">
                <li><strong>1) Chậm sửa sai (Monte Carlo chờ hết Episode):</strong> Phải chạy xong toàn bộ quỹ đạo mới biết $R_t$ — ngoài đời thật, xe tự hành đâm xuống vực rồi mới cập nhật là quá muộn!</li>
                <li><strong>2) Phương sai (Variance) cực cao:</strong> $R_t$ cộng tổng ngẫu nhiên cả chặng dài dao động mạnh giữa các lần thử, khiến gradient nhiễu và học chậm $\implies$ giải quyết bằng <strong>Actor–Critic / A2C / PPO</strong>!</li>
              </ul>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "5. Actor–Critic, A2C, Trực giác PPO Clipping & Tổng hợp Deep RL",
      slideRange: "Slide 48–58 · Hybrid Actor–Critic, A2C & PPO",
      html: String.raw`
        <div class="grid-50-50 grid-2">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>5.1. Kiến trúc Actor–Critic &amp; Advantage Actor–Critic (A2C)</h3>
              <ul>
                <li><strong>Cơ chế kết hợp 2 mạng:</strong>
                  <ul>
                    <li><strong>Actor ($\pi_\theta(a \mid s)$):</strong> Sinh hành động và cập nhật theo Policy Gradient, thay $R_t$ thô bằng <strong>TD Error / Advantage</strong> $\hat{A}_t = \delta_t = r_t + \gamma V_\phi(s_{t+1}) - V_\phi(s_t)$:
                      $$\theta \leftarrow \theta + \alpha_\theta \nabla_\theta \log \pi_\theta(a_t \mid s_t)\, \hat{A}_t$$
                    </li>
                    <li><strong>Critic ($V_\phi(s)$):</strong> Đánh giá giá trị trạng thái bằng TD-loss $\delta_t^2$, đóng vai trò <em>baseline</em> ($A(s,a)=Q(s,a)-V(s)$) giúp giảm mạnh phương sai và cho phép cập nhật <strong>trực tuyến từng bước</strong>. <em>(Ví dụ AlphaGo, Slide 53–56: Policy Network + Value Network + Self-play).</em></li>
                  </ul>
                </li>
              </ul>
            </div>

            <div class="card">
              <h3>5.2. Trực giác PPO Clipping (Proximal Policy Optimization)</h3>
              <p>Nếu bước cập nhật Policy Gradient quá lớn, chính sách mới $\pi_\theta$ có thể sụp đổ (<em>policy collapse</em>). <strong>PPO</strong> đặt tỉ số xác suất $r_t(\theta) = \frac{\pi_\theta(a_t \mid s_t)}{\pi_{\theta_{\text{old}}}(a_t \mid s_t)}$ và <strong>cắt ngọn (clip)</strong> trong dải an toàn $[1-\epsilon, 1+\epsilon]$ (thường $\epsilon = 0.2$):</p>
              <div class="formula-box">
                $$\mathcal{L}^{\text{CLIP}}(\theta) = \mathbb{E}_t\Big[\min\big(r_t(\theta)\hat{A}_t,\; \operatorname{clip}(r_t(\theta), 1-\epsilon, 1+\epsilon)\hat{A}_t\big)\Big]$$
              </div>
              <p><em>Ý nghĩa:</em> Khi $\hat{A}_t &gt; 0$ (hành động tốt), thưởng thêm nếu tăng $\pi_\theta$, nhưng dừng thưởng khi $r_t &gt; 1+\epsilon$; khi $\hat{A}_t &lt; 0$ (hành động xấu), phạt nếu vẫn giữ cao, nhưng chặn mức thay đổi quá $1-\epsilon$ để giữ ổn định!</p>
            </div>

            <div class="callout callout-intuition" style="flex:1;">
              <span class="callout-title">💡 Trực giác "Dành cho người học chậm": Cầu thủ–HLV &amp; Dây an toàn PPO</span>
              <p><strong>Actor–Critic</strong> giống cầu thủ (Actor chạy trên sân thử đường bóng $\pi_\theta$) và huấn luyện viên (Critic đứng biên chấm điểm ngay pha bóng đó tốt hay dở hơn kỳ vọng $V_\phi$ để sửa sai tức thì). <strong>PPO Clipping</strong> giống <em>dây an toàn</em> $[0.8, 1.2]$: mỗi lần huấn luyện chỉ cho phép đổi chiến thuật tối đa $\pm 20\%$ so với bản cũ để không bị "tẩu hỏa nhập ma"!</p>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>5.3. Sơ đồ Kiến trúc Actor–Critic &amp; Hàm Cắt ngọn PPO Clipping</h3>
              <figure class="slide-fig" style="padding:4px;">
                <svg viewBox="0 0 360 155" width="100%" style="max-height:66mm; background:#f8fafc; border-radius:4px;" aria-label="Sơ đồ Actor-Critic và PPO Clipping">
                  <!-- Trái: Actor-Critic Loop -->
                  <rect x="8" y="8" width="166" height="139" rx="6" fill="#ffffff" stroke="#cbd5e1"/>
                  <text x="91" y="22" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#1d4ed8">Kiến trúc Actor–Critic (A2C)</text>
                  <rect x="56" y="30" width="70" height="22" rx="4" fill="#eff6ff" stroke="#3b82f6"/>
                  <text x="91" y="44" text-anchor="middle" font-size="9" font-weight="bold" fill="#1d4ed8">State s_t</text>
                  <line x1="72" y1="52" x2="48" y2="70" stroke="#475569" stroke-width="1.4"/>
                  <line x1="110" y1="52" x2="134" y2="70" stroke="#475569" stroke-width="1.4"/>
                  <rect x="16" y="70" width="66" height="30" rx="4" fill="#ecfdf5" stroke="#10b981"/>
                  <text x="49" y="83" text-anchor="middle" font-size="9" font-weight="bold" fill="#065f46">Actor π_θ</text>
                  <text x="49" y="94" text-anchor="middle" font-size="8.8" fill="#047857">Chọn a_t</text>
                  <rect x="100" y="70" width="66" height="30" rx="4" fill="#fffbeb" stroke="#f59e0b"/>
                  <text x="133" y="83" text-anchor="middle" font-size="9" font-weight="bold" fill="#92400e">Critic V_φ</text>
                  <text x="133" y="94" text-anchor="middle" font-size="8.8" fill="#b45309">Tính Â_t (δ_t)</text>
                  <line x1="100" y1="85" x2="82" y2="85" stroke="#dc2626" stroke-width="1.6"/>
                  <polygon points="85,82 79,85 85,88" fill="#dc2626"/>
                  <rect x="26" y="112" width="130" height="25" rx="4" fill="#f1f5f9" stroke="#94a3b8"/>
                  <text x="91" y="128" text-anchor="middle" font-size="8.8" font-weight="bold" fill="#334155">Env: (a_t) → r_t, s_{t+1}</text>
                  <line x1="49" y1="100" x2="49" y2="112" stroke="#10b981" stroke-width="1.4"/>
                  <line x1="133" y1="112" x2="133" y2="100" stroke="#f59e0b" stroke-width="1.4"/>

                  <!-- Phải: PPO Clipping Curve -->
                  <rect x="182" y="8" width="170" height="139" rx="6" fill="#ffffff" stroke="#cbd5e1"/>
                  <text x="267" y="22" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#7e22ce">PPO Clipping (Â_t &gt; 0)</text>
                  <!-- Trục -->
                  <line x1="200" y1="118" x2="342" y2="118" stroke="#475569" stroke-width="1.2"/>
                  <line x1="264" y1="34" x2="264" y2="132" stroke="#94a3b8" stroke-dasharray="3,2"/>
                  <!-- Vùng [1-eps, 1+eps] -->
                  <line x1="234" y1="36" x2="234" y2="122" stroke="#cbd5e1" stroke-dasharray="2,2"/>
                  <line x1="294" y1="36" x2="294" y2="122" stroke="#cbd5e1" stroke-dasharray="2,2"/>
                  <text x="234" y="132" text-anchor="middle" font-size="8.8" fill="#475569">1−ε</text>
                  <text x="264" y="132" text-anchor="middle" font-size="8.8" font-weight="bold" fill="#0f172a">1</text>
                  <text x="294" y="132" text-anchor="middle" font-size="8.8" fill="#475569">1+ε</text>
                  <text x="332" y="132" text-anchor="middle" font-size="8.8" fill="#475569">r(θ)</text>
                  <!-- Đường L^CLIP -->
                  <polyline points="204,114 294,54 338,54" fill="none" stroke="#7e22ce" stroke-width="2.4"/>
                  <line x1="294" y1="54" x2="328" y2="32" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3,2"/>
                  <circle cx="264" cy="74" r="3" fill="#dc2626"/>
                  <text x="316" y="48" text-anchor="middle" font-size="8.8" font-weight="bold" fill="#7e22ce">Cắt ngọn!</text>
                  <text x="218" y="46" font-size="8.8" fill="#334155">L^CLIP</text>
                </svg>
              </figure>
            </div>

            <div class="card" style="flex:1;">
              <h3>5.4. Bảng So sánh Toàn diện: DQN vs REINFORCE vs Actor–Critic / PPO</h3>
              <table class="compact-table">
                <thead>
                  <tr>
                    <th style="width:22%;">Tiêu chí</th>
                    <th style="width:26%;">Value-based (DQN)</th>
                    <th style="width:26%;">Policy-based (REINFORCE)</th>
                    <th style="width:26%;">Actor–Critic / PPO</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Hàm học</strong></td>
                    <td>$Q_\theta(s, a)$</td>
                    <td>Trực tiếp $\pi_\theta(a \mid s)$</td>
                    <td>Cả $\pi_\theta$ (Actor) &amp; $V_\phi$ (Critic)</td>
                  </tr>
                  <tr>
                    <td><strong>Hành động liên tục</strong></td>
                    <td>Không (chỉ rời rạc nhỏ)</td>
                    <td>Có (xuất $\mu, \sigma^2$)</td>
                    <td>Có (mượt &amp; ổn định)</td>
                  </tr>
                  <tr>
                    <td><strong>Chính sách ngẫu nhiên</strong></td>
                    <td>Không ($\arg\max$ tất định)</td>
                    <td>Có (lấy mẫu $a \sim \pi$)</td>
                    <td>Có (+ Entropy bonus)</td>
                  </tr>
                  <tr>
                    <td><strong>Bias / Variance</strong></td>
                    <td>Bias cao (TD), Variance thấp</td>
                    <td>Không Bias (MC), Variance cao</td>
                    <td>Cân bằng (Advantage + Clip)</td>
                  </tr>
                  <tr>
                    <td><strong>Cập nhật dữ liệu</strong></td>
                    <td>Off-policy (Replay Buffer)</td>
                    <td>On-policy (hết episode)</td>
                    <td>Trực tuyến từng bước / Mini-batch</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `
    }
  ]
});
