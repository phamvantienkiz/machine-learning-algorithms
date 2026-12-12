window.ML_MODULES.push({
  id: "s18_mit_drl",
  order: 18,
  code: "MOD 18 · DEEP RL",
  title: "Deep Reinforcement Learning: DQN, Policy Gradients & Actor-Critic",
  sourceFile: "6S191_MIT_DeepLearning_DRL.pdf",
  examRef: "Câu 31–37 (Mở rộng Deep RL)",
  sheets: [
    {
      title: "1. Nền tảng Deep RL, Vòng lặp Agent–Environment & Value vs Policy Learning",
      slideRange: "Slide 1–20 · Nền tảng & Phân nhánh",
      html: String.raw`
        <div class="grid-60-40">
          <div style="display:flex; flex-direction:column; gap:5px;">
            <div class="card">
              <h3>1.1. Học tăng cường (RL) trong Bức tranh Học máy &amp; Vòng lặp Tương tác (Slide 4–13)</h3>
              <ul>
                <li><strong>3 nhánh Học máy (Slide 4–6):</strong> <em>Supervised Learning</em> học ánh xạ $x \to y$ từ nhãn có sẵn; <em>Unsupervised Learning</em> tìm cấu trúc ẩn của $x$ không nhãn; <strong>Reinforcement Learning (RL)</strong> học qua dữ liệu cặp <em>trạng thái–hành động</em> $(s_t, a_t)$ để <strong>tối đa hóa tổng phần thưởng tương lai</strong> qua nhiều bước thời gian.</li>
                <li><strong>5 thành phần cốt lõi trong vòng lặp Agent–Environment (Slide 8–13):</strong>
                  <br/>• <strong>Agent (Tác nhân):</strong> Chủ thể ra quyết định hành động $a_t \in \mathcal{A}$ (không gian hành động).
                  <br/>• <strong>Environment (Môi trường):</strong> Thế giới nơi Agent tồn tại và tương tác; khi nhận $a_t$, môi trường chuyển sang trạng thái mới $s_{t+1}$ (<em>Observation / State</em>) và trả về tín hiệu phản hồi tức thời <strong>Reward $r_t$</strong>.</li>
              </ul>
            </div>

            <div class="card">
              <h3>1.2. Tổng Phần thưởng Chiết khấu (Discounted Return) &amp; Hàm $Q(s, a)$ (Slide 14–19)</h3>
              <div class="formula-box">
                $$R_t = \sum_{k=0}^{\infty} \gamma^k r_{t+k} = r_t + \gamma r_{t+1} + \gamma^2 r_{t+2} + \dots \quad (0 < \gamma < 1), \qquad Q(s_t, a_t) = \mathbb{E}[R_t \mid s_t, a_t]$$
              </div>
              <ul>
                <li><strong>Hệ số chiết khấu $\gamma$ (Discount Factor, Slide 16–17):</strong> Trọng số suy giảm theo thời gian giúp ưu tiên phần thưởng gần hơn phần thưởng quá xa và đảm bảo tổng vô hạn $R_t$ hội tụ. <em>(Lưu ý ký hiệu Slide 17 viết $R_t = \sum_{i=t}^{\infty} \gamma^i r_i$ biểu diễn cùng quy luật chiết khấu theo lũy thừa bước thời gian).</em></li>
                <li><strong>Từ $Q$-function đến Chính sách tối ưu $\pi^*(s)$ (Slide 18–19):</strong> $Q(s_t, a_t)$ đo <em>tổng phần thưởng kỳ vọng</em> nếu đang ở trạng thái $s_t$, thực hiện hành động $a_t$ rồi đi tiếp tối ưu. Do đó, chiến lược tối ưu chọn hành động có điểm $Q$ cao nhất:
                  $$\pi^*(s) = \arg\max_{a} Q(s, a)$$
                </li>
              </ul>
            </div>

            <div class="callout callout-intuition" style="flex:1;">
              <span class="callout-title">💡 Giải thích "Dành cho người học chậm": Tiền hôm nay vs Tiền tương lai &amp; Điểm chấm $Q(s,a)$</span>
              Hãy hình dung $\gamma = 0.9$ giống như lạm phát/độ bất định: $100$ điểm thưởng nhận ngay bây giờ có giá trị nguyên $100$, nhưng $100$ điểm hứa hẹn sau $10$ bước nữa chỉ còn giá trị quy đổi $0.9^{10} \times 100 \approx 34.9$ điểm. Còn hàm $Q(s,a)$ giống một <strong>bảng chấm điểm tổng lực</strong> cho mọi nước đi tại thế cờ $s$: thay vì chỉ nhìn phần thưởng trước mắt $r_t$ (có thể là bẫy), $Q(s,a)$ cộng gộp cả hậu quả dài hạn phía sau để Agent chọn nước đi khôn ngoan nhất.
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:5px;">
            <figure class="slide-fig">
              <img src="assets/slides/s18_mit_drl_p017.png" alt="Slide 17: Vòng lặp Agent-Environment và Return chiết khấu" style="max-height:48mm;" />
              <figcaption>Slide 17: Vòng lặp Agent–Environment: gửi hành động $a_t$, nhận lại trạng thái kế tiếp $s_{t+1}$, phần thưởng $r_t$ và tính Return chiết khấu $R_t$.</figcaption>
            </figure>

            <figure class="slide-fig">
              <img src="assets/slides/s18_mit_drl_p020.png" alt="Slide 20: Value Learning vs Policy Learning" style="max-height:44mm;" />
              <figcaption>Slide 20: Hai hướng tiếp cận lớn trong Deep RL — <strong>Value Learning</strong> (tìm $Q(s,a)$ rồi $\arg\max$) và <strong>Policy Learning</strong> (tìm trực tiếp $\pi(s)$ rồi lấy mẫu).</figcaption>
            </figure>

            <div class="callout callout-exam" style="flex:1;">
              <span class="callout-title">🎯 Cầu nối Đề thi (Câu 31–32, 37): Từ MDP Bảng tra cứu sang Deep RL</span>
              <ul style="padding-left:14px; margin-top:2px;">
                <li><strong>RL cổ điển (Câu 31–37):</strong> Dùng bảng lưu chính xác $V^\pi(s)$ và $Q^\pi(s,a)$ qua phương trình Bellman ($V^*(s)=\max_a Q^*(s,a)$) khi số trạng thái nhỏ (lưới 5 ô A–E).</li>
                <li><strong>Tại sao phải lên Deep RL?</strong> Khi đầu vào là ảnh pixel (Atari) hay bàn cờ vây ($>10^{170}$ thế cờ hợp lệ — Slide 52), bảng tra cứu bị bùng nổ tổ hợp. Ta thay bảng bằng <strong>Mạng Nơ-ron Sâu</strong> để xấp xỉ $Q_\theta(s,a)$ (<em>Value-based</em>) hoặc trực tiếp $\pi_\theta(a\mid s)$ (<em>Policy-based</em>).</li>
              </ul>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "2. Value-Based Deep RL: Kiến trúc DQN, Q-Loss & 3 Cơ chế Ổn định hóa",
      slideRange: "Slide 22–34 · Deep Q-Networks",
      html: String.raw`
        <div class="grid-60-40">
          <div style="display:flex; flex-direction:column; gap:5px;">
            <div class="card">
              <h3>2.1. Kiến trúc Deep Q-Network (DQN — Mnih et al. 2015, Slide 22–26, 32)</h3>
              <ul>
                <li><strong>Động lực (Slide 22–24):</strong> Trong game Atari Breakout, con người khó ước lượng chính xác cặp $(s, a)$ nào (hứng bóng giữa sân vs dạt biên) mang lại tổng điểm tương lai cao hơn. Mạng Nơ-ron Sâu (CNN + Fully-Connected, Slide 32) học trực tiếp từ ảnh màn hình thô $s$.</li>
                <li><strong>Hai cách thiết kế đầu vào–đầu ra của DQN (Slide 25–26):</strong>
                  <br/>• <em>Cách 1 (Chậm):</em> Đầu vào $(s, a) \to \text{Deep NN} \to Q(s, a)$. Để tìm $\arg\max_a Q(s,a)$ phải chạy forward $|\mathcal{A}|$ lần.
                  <br/>• <em>Cách 2 (Chuẩn DQN):</em> Đầu vào chỉ là trạng thái $s \to \text{Deep NN} \to \big[Q(s,a_1),\, Q(s,a_2),\, \dots,\, Q(s,a_n)\big]^\top$. Chỉ cần <strong>1 lượt forward duy nhất</strong> để chấm điểm toàn bộ hành động rời rạc, rồi chọn $\pi(s) = \arg\max_a Q(s,a)$ (Slide 31).</li>
              </ul>
            </div>

            <div class="card">
              <h3>2.2. Hàm Mất mát Q-Loss (Bellman TD Error, Slide 27–30)</h3>
              <div class="formula-box">
                $$\mathcal{L}(\theta) = \mathbb{E}_{(s, a, r, s') \sim \mathcal{D}}\!\left[\left(\underbrace{r + \gamma \max_{a'} Q(s', a'; \theta^-)}_{\text{TD Target } y} - \underbrace{Q(s, a; \theta)}_{\text{Network Prediction}}\right)^2\right]$$
              </div>
              <ul>
                <li><strong>Nguyên lý huấn luyện (Slide 28–30):</strong> Nếu từ trạng thái kế tiếp $s'$ ta luôn chọn hành động tốt nhất $\max_{a'} Q(s', a')$, thì tổng phần thưởng kỳ vọng mục tiêu (<em>TD Target</em>) là $r + \gamma \max_{a'} Q(s', a'; \theta^-)$. Mạng DQN cập nhật trọng số $\theta$ để kéo dự đoán $Q(s,a;\theta)$ khớp với $y$ bằng MSE Loss.</li>
              </ul>
            </div>

            <div class="card" style="flex:1;">
              <h3>2.3. Ba Cơ chế Cốt lõi Giúp DQN Hội tụ Ổn định (Mnih et al. 2015)</h3>
              <table class="compact-table" style="font-size:7.9pt;">
                <thead>
                  <tr>
                    <th style="width:24%;">Cơ chế</th>
                    <th style="width:36%;">Cách hoạt động</th>
                    <th style="width:40%;">Vấn đề được giải quyết</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Experience Replay ($\mathcal{D}$)</strong></td>
                    <td>Lưu các mẫu chuyển $(s_t, a_t, r_t, s_{t+1})$ vào bộ đệm; lấy mẫu ngẫu nhiên mini-batch khi học.</td>
                    <td>Phá vỡ <strong>tương quan chuỗi thời gian</strong> (giả định i.i.d. của SGD) và tái sử dụng mẫu hiếm nhiều lần.</td>
                  </tr>
                  <tr>
                    <td><strong>Target Network ($\theta^-$)</strong></td>
                    <td>Dùng mạng bản sao đóng băng $\theta^-$ để tính TD Target $y$; chỉ đồng bộ $\theta^- \leftarrow \theta$ mỗi $C$ bước.</td>
                    <td>Tránh lỗi <strong>"mục tiêu di động"</strong> (moving target): nếu dùng chung $\theta$, nhãn $y$ đổi liên tục gây dao động/phân kỳ.</td>
                  </tr>
                  <tr>
                    <td><strong>$\varepsilon$-greedy Policy</strong></td>
                    <td>Xác suất $\varepsilon$ chọn ngẫu nhiên $a \in \mathcal{A}$; xác suất $1-\varepsilon$ chọn $\arg\max_a Q(s,a;\theta)$ (giảm dần $\varepsilon$).</td>
                    <td>Cân bằng <strong>Khám phá (Exploration)</strong> trạng thái mới và <strong>Khai thác (Exploitation)</strong> đường đi đã biết tốt.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:5px;">
            <figure class="slide-fig">
              <img src="assets/slides/s18_mit_drl_p030.png" alt="Slide 30: Kiến trúc DQN và hàm mất mát Q-Loss" style="max-height:53mm;" />
              <figcaption>Slide 30: So sánh hai kiến trúc DQN (trên) và công thức Q-Loss đối chiếu trực tiếp giữa <em>target</em> và <em>predicted</em> (dưới).</figcaption>
            </figure>

            <div class="callout callout-intuition">
              <span class="callout-title">💡 Giải thích "Dành cho người học chậm": Tại sao phải đóng băng Target Network &amp; xáo trộn Replay Buffer?</span>
              <ul style="padding-left:14px; margin-top:2px;">
                <li><strong>Target Network như "bia bắn cố định":</strong> Khi bạn tự chỉnh thước ngắm ($\theta$) để bắn trúng đích ($y$), nếu đích $y$ cũng phụ thuộc vào chính $\theta$ thì mỗi phát bắn làm cái bia tự nhảy sang chỗ khác! Đóng băng $\theta^-$ giữ bia đứng yên trong $C$ bước để mạng kịp hội tụ.</li>
                <li><strong>Experience Replay như "xáo trộn thẻ bài":</strong> Các khung hình game liên tiếp giống nhau $99\%$; học tuần tự sẽ khiến mạng chỉ nhớ cảnh vừa qua và quên sạch cảnh cũ (<em>catastrophic forgetting</em>).</li>
              </ul>
            </div>

            <div class="callout callout-warn" style="flex:1;">
              <span class="callout-title">⚠️ Hai Hạn chế Cố hữu của Q-Learning / DQN (Slide 34)</span>
              <ul style="padding-left:14px; margin-top:2px;">
                <li><strong>Độ phức tạp không gian hành động:</strong> Phép $\arg\max_a Q(s,a)$ chỉ khả thi khi $\mathcal{A}$ <strong>rời rạc và nhỏ</strong> (ví dụ $4$–$18$ nút bấm). DQN <em>không thể</em> áp dụng trực tiếp cho không gian hành động liên tục (vô số giá trị góc lái hay lực động cơ).</li>
                <li><strong>Thiếu linh hoạt (Deterministic):</strong> Chính sách suy từ $\arg\max_a$ luôn tất định tại mỗi $s$, <strong>không học được chính sách ngẫu nhiên</strong> (stochastic policy — cần thiết khi đối thủ có thể đoán bài).</li>
              </ul>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "3. Policy Gradients (REINFORCE), Hành động Liên tục, Actor–Critic & Tổng hợp",
      slideRange: "Slide 35–57 · Policy Learning & Hybrid",
      html: String.raw`
        <div class="grid-60-40">
          <div style="display:flex; flex-direction:column; gap:5px;">
            <div class="card">
              <h3>3.1. Policy Gradients (PG) &amp; Không gian Hành động Liên tục (Slide 37–40)</h3>
              <ul>
                <li><strong>Ý tưởng cốt lõi (Slide 37):</strong> Thay vì ước lượng gián tiếp $Q(s,a)$, mạng nơ-ron tối ưu <strong>trực tiếp chính sách $\pi_\theta(a \mid s) = P(a \mid s; \theta)$</strong>:
                  <br/>• <em>Hành động rời rạc (Slide 37–38):</em> Lớp cuối dùng Softmax xuất xác suất từng lựa chọn sao cho $\sum_{a_i \in \mathcal{A}} P(a_i \mid s) = 1$, rồi lấy mẫu $a \sim \pi_\theta(\cdot \mid s)$.
                  <br/>• <em>Hành động liên tục (Slide 39–40):</em> Mạng xuất trung bình $\mu_\theta(s)$ và phương sai $\sigma_\theta^2(s)$ định nghĩa phân phối chuẩn $P(a \mid s) = \mathcal{N}(\mu, \sigma^2)$ với $\int_{-\infty}^{+\infty} P(a \mid s)\,da = 1$, rồi lấy mẫu $a \sim \mathcal{N}(\mu, \sigma^2)$ (ví dụ tốc độ $-0.8\text{ m/s}$ hay góc lái xe tự hành).</li>
              </ul>
            </div>

            <div class="card">
              <h3>3.2. Thuật toán REINFORCE (Williams 1992 — Slide 42–46)</h3>
              <ul>
                <li><strong>Quy trình 5 bước (Case study Xe tự hành, Slide 41–45):</strong> (1) Khởi tạo trọng số $\theta$; (2) Cho Agent chạy theo $\pi_\theta$ đến khi kết thúc episode; (3) Ghi lại chuỗi $(s_t, a_t, r_t)$ và tính Return $R_t$; (4) <strong>Giảm xác suất</strong> các hành động dẫn tới $R_t$ thấp (đâm lề); (5) <strong>Tăng xác suất</strong> các hành động dẫn tới $R_t$ cao.</li>
              </ul>
              <div class="formula-box">
                $$\mathcal{L}_{\text{PG}}(\theta) = -\log P(a_t \mid s_t; \theta)\, R_t \qquad\Longrightarrow\qquad w' = w - \nabla_w \mathcal{L}_{\text{PG}} = w + \nabla_w \log P(a_t \mid s_t; \theta)\, R_t$$
              </div>
            </div>

            <div class="card" style="flex:1;">
              <h3>3.3. Kiến trúc Actor–Critic: Kết hợp Value Learning &amp; Policy Learning</h3>
              <ul>
                <li><strong>Nhược điểm của REINFORCE:</strong> Phải chờ hết cả episode mới tính được $R_t$ (Slide 47: ngoài đời thật xe đâm vực rồi mới sửa là quá muộn!) và Return Monte Carlo có <strong>phương sai (variance) rất cao</strong>.</li>
                <li><strong>Giải pháp Actor–Critic:</strong> Chia làm 2 bộ phận phối hợp theo từng bước thời gian:
                  <br/>• <strong>Actor ($\pi_\theta(a \mid s)$):</strong> Sinh hành động và cập nhật theo Policy Gradient, nhưng thay $R_t$ thô bằng <strong>TD Error / Advantage</strong> $\delta_t = r_t + \gamma V_\phi(s_{t+1}) - V_\phi(s_t)$: $\;\theta \leftarrow \theta + \alpha_\theta \nabla_\theta \log \pi_\theta(a_t \mid s_t)\,\delta_t$.
                  <br/>• <strong>Critic ($V_\phi(s)$ hoặc $Q_\phi(s,a)$):</strong> Đánh giá trạng thái bằng TD-loss $\delta_t^2$, đóng vai trò <em>baseline</em> giúp giảm mạnh phương sai và cho phép cập nhật <strong>trực tuyến từng bước</strong>. <em>(Ví dụ AlphaGo, Slide 53–56: kết hợp Policy Network + Value Network + Self-play).</em></li>
              </ul>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:5px;">
            <figure class="slide-fig">
              <img src="assets/slides/s18_mit_drl_p040.png" alt="Slide 40: Policy Gradient cho không gian hành động liên tục" style="max-height:46mm;" />
              <figcaption>Slide 40: Mạng PG xuất tham số $(\mu, \sigma^2)$ của phân phối Gaussian $\mathcal{N}(\mu,\sigma^2)$ để lấy mẫu hành động liên tục $a = -0.8\text{ m/s}$.</figcaption>
            </figure>

            <div class="card">
              <h3>3.4. So sánh Value Learning vs Policy Learning vs Actor–Critic</h3>
              <table class="compact-table" style="font-size:7.6pt;">
                <thead>
                  <tr>
                    <th style="width:22%;">Tiêu chí</th>
                    <th style="width:26%;">Value-based (DQN)</th>
                    <th style="width:26%;">Policy-based (REINFORCE)</th>
                    <th style="width:26%;">Actor–Critic</th>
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
                    <td>Có</td>
                  </tr>
                  <tr>
                    <td><strong>Chính sách ngẫu nhiên</strong></td>
                    <td>Không ($\arg\max$ tất định)</td>
                    <td>Có (lấy mẫu $a \sim \pi$)</td>
                    <td>Có</td>
                  </tr>
                  <tr>
                    <td><strong>Bias / Variance</strong></td>
                    <td>Bias cao (TD), Variance thấp</td>
                    <td>Không Bias (MC), Variance cao</td>
                    <td>Cân bằng (Variance thấp)</td>
                  </tr>
                  <tr>
                    <td><strong>Cập nhật dữ liệu</strong></td>
                    <td>Off-policy (Replay Buffer)</td>
                    <td>On-policy (hết episode)</td>
                    <td>Trực tuyến từng bước (TD)</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div class="callout callout-intuition" style="flex:1;">
              <span class="callout-title">💡 Giải thích "Dành cho người học chậm": Dấu cộng Policy Gradient &amp; Cặp đôi Actor–Critic</span>
              <ul style="padding-left:14px; margin-top:2px;">
                <li><strong>Tại sao Loss có dấu trừ?</strong> Gradient Descent luôn đi xuống dốc để <em>giảm</em> Loss. Giảm $-\log P(a_t \mid s_t)\,R_t$ tương đương đi lên dốc ($+$) để <em>tăng</em> $\log P(a_t \mid s_t)$ khi $R_t$ lớn, và đẩy xác suất xuống khi $R_t$ âm/thấp!</li>
                <li><strong>Actor–Critic là cầu thủ &amp; huấn luyện viên:</strong> <em>Actor</em> trực tiếp chạy trên sân thử các đường bóng ($\pi_\theta$); <em>Critic</em> đứng ngoài đường biên chấm điểm ngay pha bóng đó ($+$/$-$ so với kỳ vọng $V_\phi$) giúp Actor sửa sai tức thì.</li>
              </ul>
            </div>
          </div>
        </div>
      `
    }
  ]
});
