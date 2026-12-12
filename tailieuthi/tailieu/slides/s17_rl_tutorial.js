window.ML_MODULES.push({
  id: "s17_rl_tutorial",
  order: 17,
  code: "MOD 17 · RL & BELLMAN",
  title: "Reinforcement Learning: MDP, Bellman, VI/PI, Monte Carlo & TD Learning",
  sourceFile: "deep_rl_tutorial.pdf",
  examRef: "Câu 31, 32, 33, 34, 35, 36, 37",
  sheets: [
    {
      title: "1. MDP (S, A, P, R, γ), Policy π, Return Gt & Hệ phương trình Bellman",
      slideRange: "Slide 1–30 · Nền tảng MDP & Phương trình Bellman",
      html: String.raw`
        <div class="grid-60-40">
          <div style="display:flex; flex-direction:column; gap:5px;">
            <div class="card">
              <h3>1.1. Quy trình Quyết định Markov — MDP $(S, A, P, R, \gamma)$, Policy $\pi$ &amp; Return $G_t$</h3>
              <ul>
                <li><strong>Bộ 5 thành phần MDP:</strong>
                  <strong>$S$</strong> (tập trạng thái — tóm tắt lịch sử $s_t = f(o_t)$ khi quan sát đầy đủ);
                  <strong>$A$</strong> (tập hành động);
                  <strong>$P(s'|s,a) = \mathbb{P}(S_{t+1}=s' \mid S_t=s, A_t=a)$</strong> (mô hình chuyển trạng thái thỏa tính chất Markov: tương lai chỉ phụ thuộc hiện tại);
                  <strong>$R(s,a,s')$</strong> (phần thưởng tức thời khi chuyển $s \xrightarrow{a} s'$);
                  <strong>$\gamma \in [0, 1]$</strong> (hệ số chiết khấu).</li>
                <li><strong>Chiến lược (Policy $\pi$):</strong> Ánh xạ chọn hành động tại mỗi trạng thái: <em>tất định</em> $a = \pi(s)$ hoặc <em>ngẫu nhiên</em> $\pi(a \mid s) = \mathbb{P}(A_t = a \mid S_t = s)$.</li>
                <li><strong>Tổng phần thưởng chiết khấu (Discounted Return) từ thời điểm $t$:</strong>
                  $$G_t = \sum_{k=0}^{\infty} \gamma^k r_{t+k+1} = r_{t+1} + \gamma r_{t+2} + \gamma^2 r_{t+3} + \dots = r_{t+1} + \gamma G_{t+1}$$
                </li>
              </ul>
            </div>

            <div class="card">
              <h3>1.2. Phương trình Bellman Kỳ vọng cho Policy $\pi$ ($V^\pi$ &amp; $Q^\pi$ — Câu 31, 32)</h3>
              <ul>
                <li><strong>Định nghĩa:</strong> $V^\pi(s) = \mathbb{E}_\pi[G_t \mid S_t = s]$ là giá trị trạng thái $s$ khi tuân theo $\pi$; còn $Q^\pi(s,a) = \mathbb{E}_\pi[G_t \mid S_t = s, A_t = a]$ là giá trị khi ở $s$, <em>thử hành động $a$</em> rồi sau đó đi theo $\pi$.</li>
              </ul>
              <div class="formula-box">
                $$V^\pi(s) = \sum_{s'} P(s' \mid s, \pi(s))\Big[R(s, \pi(s), s') + \gamma V^\pi(s')\Big]$$
                $$Q^\pi(s, a) = \sum_{s'} P(s' \mid s, a)\Big[R(s, a, s') + \gamma V^\pi(s')\Big] = \sum_{s'} P(s' \mid s, a)\Big[R(s, a, s') + \gamma Q^\pi\big(s', \pi(s')\big)\Big]$$
              </div>
              <p style="font-size:8.3pt; color:var(--text-sub);"><em>Mở rộng với policy ngẫu nhiên $\pi(a|s)$:</em> $V^\pi(s) = \sum_a \pi(a \mid s) Q^\pi(s,a)$ và $Q^\pi(s,a) = \sum_{s'} P(s'|s,a)\big[R(s,a,s') + \gamma \sum_{a'} \pi(a'|s') Q^\pi(s',a')\big]$.</p>
            </div>

            <div class="card" style="flex:1;">
              <h3>1.3. Phương trình Bellman Tối ưu ($V^*$ &amp; $Q^*$ — Câu 37)</h3>
              <p style="font-size:8.5pt;">Hàm giá trị tối ưu $V^*(s) = \max_\pi V^\pi(s)$ và $Q^*(s,a) = \max_\pi Q^\pi(s,a)$ liên hệ qua 3 đẳng thức cốt lõi:</p>
              <div class="formula-box">
                $$V^*(s) = \max_a Q^*(s, a) = \max_a \sum_{s'} P(s' \mid s, a)\Big[R(s, a, s') + \gamma V^*(s')\Big]$$
                $$Q^*(s, a) = \sum_{s'} P(s' \mid s, a)\Big[R(s, a, s') + \gamma V^*(s')\Big] = \sum_{s'} P(s' \mid s, a)\Big[R(s, a, s') + \gamma \max_{a'} Q^*(s', a')\Big]$$
              </div>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:5px;">
            <figure class="slide-fig">
              <img src="assets/slides/s17_rl_tutorial_p025.png" alt="Slide 25: Mô hình tương tác Agent và Environment" style="max-height:46mm;" />
              <figcaption>Slide 25 (Model): Vòng lặp Agent–Environment — Agent phát hành động $a_t$, môi trường trả về quan sát $o_t$ và phần thưởng $r_t$.</figcaption>
            </figure>

            <figure class="slide-fig">
              <img src="assets/slides/s17_rl_tutorial_p015.png" alt="Slide 15: Định nghĩa State từ chuỗi kinh nghiệm" style="max-height:44mm;" />
              <figcaption>Slide 15 (State): Trạng thái $s_t = f(o_1, r_1, \dots, o_t, r_t)$ tóm tắt trải nghiệm; với môi trường quan sát đầy đủ thì $s_t = f(o_t)$.</figcaption>
            </figure>

            <div class="callout callout-intuition">
              <span class="callout-title">💡 Trực giác "Dành cho người học chậm": $V(s)$ vs $Q(s,a)$</span>
              Hãy coi $V^\pi(s)$ là <strong>điểm dự báo trung bình nếu đứng tại ô $s$ và làm đúng theo chỉ dẫn $\pi$</strong>. Còn $Q^\pi(s,a)$ là <strong>chấm điểm riêng nước đi thử $a$ tại ô $s$</strong>: ta tự chọn bước đầu tiên là $a$, hưởng thưởng $R(s,a,s')$, rồi từ ô kế tiếp $s'$ trở đi mới giao lại cho $\pi$ (giá trị $\gamma V^\pi(s')$).
            </div>

            <div class="callout callout-exam" style="flex:1;">
              <span class="callout-title">🎯 Chốt Đề thi UIT — Câu 31, 32 &amp; 37</span>
              <ul style="padding-left:14px; margin-top:2px; font-size:8.3pt;">
                <li><strong>Câu 31 → A:</strong> $V^\pi(s) = \sum_{s'} P(s'|s, \pi(s))[R(s,\pi(s),s') + \gamma V^\pi(s')]$. <em>(Loại B vì biến $a$ chưa gán bằng $\pi(s)$; loại C vì có $\max_{a'}$).</em></li>
                <li><strong>Câu 32 → C (hoặc A nếu ngầm hiểu $a' = \pi(s')$):</strong> Đáp án <strong>C</strong> viết theo $V^\pi(s')$ là chuẩn mực và không mơ hồ ký hiệu $a'$; đáp án <strong>A</strong> đúng khi giảng viên ngầm quy ước $a'=\pi(s')$. Loại B vì chứa $\max_{a'}$.</li>
                <li><strong>Câu 37 → F:</strong> Cả A ($V^*=\max_a Q^*$), B ($Q^*$ qua $V^*$) và C ($Q^*$ qua $\max_{a'} Q^*$) đều đúng!</li>
              </ul>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "2. Quy hoạch động (Model-Based): Value Iteration (Câu 33) & Policy Iteration (Câu 34)",
      slideRange: "Slide 31–45 · Dynamic Programming (VI & PI)",
      html: String.raw`
        <div class="grid-60-40">
          <div style="display:flex; flex-direction:column; gap:5px;">
            <div class="card">
              <h3>2.1. Bối cảnh Model-Based Planning (Khi đã biết $P$ và $R$)</h3>
              <ul>
                <li>Khi đề bài cung cấp đầy đủ mô hình môi trường — xác suất chuyển $P(s' \mid s, a)$ và hàm thưởng $R(s, a, s')$ — bài toán tìm $\pi^*$ giải bằng <strong>Quy hoạch động (Dynamic Programming)</strong> mà không cần tương tác thử–sai. Hai thuật toán trọng tâm là <strong>Value Iteration</strong> và <strong>Policy Iteration</strong>.</li>
              </ul>
            </div>

            <div class="card">
              <h3>2.2. Value Iteration — Lặp Giá trị (Câu 33)</h3>
              <ul>
                <li><strong>Nguyên lý:</strong> Khởi tạo $V_0(s) = 0\;\forall s \in S$. Ở mỗi bước lặp $t \to t+1$, áp dụng trực tiếp toán tử <strong>Bellman Optimality Backup</strong> cho mọi trạng thái $s$:</li>
              </ul>
              <div class="formula-box">
                $$V_{t+1}(s) \leftarrow \max_a \sum_{s'} P(s' \mid s, a)\Big[R(s, a, s') + \gamma V_t(s')\Big] \quad \forall s \in S$$
              </div>
              <ul>
                <li><strong>Trích xuất chính sách tối ưu (Policy Extraction):</strong> Lặp đến khi $\max_s |V_{t+1}(s) - V_t(s)| &lt; \varepsilon$, sau đó tính $\pi^*(s)$ <strong>một lần duy nhất</strong> ở cuối:
                  $$\pi^*(s) = \underset{a}{\operatorname{argmax}} \sum_{s'} P(s' \mid s, a)\Big[R(s, a, s') + \gamma V^*(s')\Big]$$
                </li>
              </ul>
            </div>

            <div class="card" style="flex:1;">
              <h3>2.3. Policy Iteration — Lặp Chính sách (Câu 34)</h3>
              <p style="font-size:8.5pt;">Khởi tạo một policy $\pi_0$ bất kỳ, lặp xen kẽ <strong>2 bước</strong> cho đến khi chính sách không còn thay đổi ($\pi_{k+1} = \pi_k$):</p>
              <div class="formula-box">
                $$\textbf{Bước 1 (Policy Evaluation): } V_{t+1}^{\pi_k}(s) \leftarrow \sum_{s'} P\big(s' \mid s, \pi_k(s)\big)\Big[R\big(s, \pi_k(s), s'\big) + \gamma V_t^{\pi_k}(s')\Big]$$
                $$\textbf{Bước 2 (Policy Improvement — Câu 34): } \pi_{k+1}(s) \leftarrow \underset{a}{\operatorname{argmax}} \sum_{s'} P(s' \mid s, a)\Big[R(s, a, s') + \gamma V^{\pi_k}(s')\Big]$$
              </div>
              <ul>
                <li><strong>Bản chất:</strong> Bước 1 giữ cố định $\pi_k$ (<strong>không</strong> có $\max_a$) để tính đúng $V^{\pi_k}$; Bước 2 dùng $\operatorname{argmax}_a$ chọn hành động tốt nhất theo bảng điểm $V^{\pi_k}$ vừa tính được.</li>
              </ul>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:5px;">
            <figure class="slide-fig">
              <img src="assets/slides/s17_rl_tutorial_p005.png" alt="Slide 5: RL định nghĩa mục tiêu, DL cung cấp cơ chế" style="max-height:42mm;" />
              <figcaption>Slide 5 (AI = RL + DL): RL định nghĩa bài toán tối ưu tổng phần thưởng dài hạn; khi quy mô lớn cần kết hợp Deep Learning.</figcaption>
            </figure>

            <figure class="slide-fig">
              <img src="assets/slides/s17_rl_tutorial_p035.png" alt="Slide 35: Deep Reinforcement Learning trong game Atari" style="max-height:42mm;" />
              <figcaption>Slide 35 (Atari RL): Khi $P, R$ ẩn và không gian trạng thái pixel quá lớn, ta rời DP sang Model-Free RL và Deep Q-Network.</figcaption>
            </figure>

            <div class="card" style="padding:5px 8px;">
              <h3>2.4. So sánh Value Iteration vs Policy Iteration</h3>
              <table class="compact-table" style="font-size:7.8pt;">
                <thead>
                  <tr><th style="width:24%;">Tiêu chí</th><th style="width:38%;">Value Iteration (VI)</th><th style="width:38%;">Policy Iteration (PI)</th></tr>
                </thead>
                <tbody>
                  <tr><td><strong>Biến theo dõi</strong></td><td>Cập nhật $V_t(s)$, ẩn $\pi$ tới cuối</td><td>Cặp $(V^{\pi_k}, \pi_k)$ xen kẽ</td></tr>
                  <tr><td><strong>Toán tử</strong></td><td>$\max_a$ trực tiếp mỗi vòng</td><td>Eval (không max) + Improve ($\operatorname{argmax}_a$)</td></tr>
                  <tr><td><strong>Chi phí / vòng</strong></td><td>$O(|S|^2 |A|)$ mỗi lượt quét</td><td>Eval: $O(|S|^2)$ mỗi lượt + Improve $O(|S|^2 |A|)$</td></tr>
                  <tr><td><strong>Hội tụ</strong></td><td>Thường cần nhiều vòng lặp $V_t$</td><td>Hội tụ rất nhanh theo số vòng $k$ của $\pi_k$</td></tr>
                </tbody>
              </table>
            </div>

            <div class="callout callout-exam" style="flex:1;">
              <span class="callout-title">🎯 Chốt Đề thi UIT — Câu 33 &amp; Câu 34</span>
              <ul style="padding-left:14px; margin-top:2px; font-size:8.2pt;">
                <li><strong>Câu 33 (Value Iteration) → D:</strong> $V_{t+1}(s) \leftarrow \max_a \sum_{s'} P(s'|s,a)[R(s,a,s') + \gamma V_t(s')]$. <em>(Loại A vì thiếu $\max_a$; loại B vì vế phải ghi $V^*(s')$ chưa biết; loại C vì trộn $Q_t$).</em></li>
                <li><strong>Câu 34 (Policy Improvement) → A:</strong> $\pi_{k+1}(s) \leftarrow \underset{a}{\operatorname{argmax}} \sum_{s'} P(s'|s,a)[R(s,a,s') + \gamma V^{\pi_k}(s)]$. <em>Lưu ý lỗi in ấn đề gốc: in thiếu dấu phẩy <code>'</code> trên $s'$ (chuẩn toán học là $V^{\pi_k}(s')$). Loại B, D vì tính $V$; loại C vì dùng $\max_a$ (ra số thực) thay vì $\operatorname{argmax}_a$ (ra hành động).</em></li>
              </ul>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "3. Model-Free Policy Evaluation: Monte Carlo Direct Evaluation & Giải mẫu Câu 35",
      slideRange: "Slide 46–56 · Monte Carlo Direct Evaluation",
      html: String.raw`
        <div class="grid-40-60">
          <div style="display:flex; flex-direction:column; gap:5px;">
            <div class="card">
              <h3>3.1. Monte Carlo Direct Evaluation (Model-Free)</h3>
              <ul>
                <li><strong>Khi nào dùng?</strong> Không biết $P(s'|s,a)$ và $R$! Agent chỉ chạy thực tế theo policy $\pi$ cố định để thu thập các <strong>Episodes</strong> (từ trạng thái đầu đến trạng thái kết thúc).</li>
                <li><strong>Nguyên lý tính $V^\pi(s)$:</strong> Tại mỗi lần đi qua trạng thái $s$ ở bước $t$, tính tổng phần thưởng chiết khấu thu được từ bước đó đến hết episode:
                  $$G_t = r_{t+1} + \gamma r_{t+2} + \gamma^2 r_{t+3} + \dots + \gamma^{T-t-1} r_T$$
                </li>
                <li>Sau khi chạy nhiều episodes, lấy <strong>trung bình cộng</strong> tất cả các giá trị $G_t$ quan sát được tại mỗi trạng thái $s$:
                  $$V^\pi(s) \approx \frac{1}{N(s)} \sum_{i=1}^{N(s)} G^{(i)}(s)$$
                </li>
              </ul>
            </div>

            <div class="card">
              <h3>3.2. Sơ đồ Lưới 5 trạng thái A–E (Đề Câu 35, $\gamma = 1$)</h3>
              <div style="display:flex; align-items:center; gap:10px;">
                <svg viewBox="0 0 186 186" style="width:39mm; height:39mm; flex-shrink:0;" aria-label="Sơ đồ lưới Câu 35">
                  <rect x="3" y="3" width="60" height="60" fill="#1e293b" stroke="#0f172a" stroke-width="2"/>
                  <rect x="63" y="3" width="60" height="60" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
                  <rect x="68" y="8" width="50" height="50" fill="none" stroke="#1d4ed8" stroke-width="1.6"/>
                  <text x="93" y="38" text-anchor="middle" font-size="18" font-weight="800" fill="#0f172a">A</text>
                  <rect x="123" y="3" width="60" height="60" fill="#1e293b" stroke="#0f172a" stroke-width="2"/>

                  <rect x="3" y="63" width="60" height="60" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
                  <text x="26" y="99" text-anchor="middle" font-size="18" font-weight="800" fill="#0f172a">B</text>
                  <polygon points="44,86 44,100 56,93" fill="none" stroke="#1d4ed8" stroke-width="2"/>

                  <rect x="63" y="63" width="60" height="60" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
                  <text x="93" y="106" text-anchor="middle" font-size="18" font-weight="800" fill="#0f172a">C</text>
                  <polygon points="86,82 100,82 93,70" fill="none" stroke="#1d4ed8" stroke-width="2"/>

                  <rect x="123" y="63" width="60" height="60" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
                  <rect x="128" y="68" width="50" height="50" fill="none" stroke="#dc2626" stroke-width="1.6"/>
                  <text x="153" y="99" text-anchor="middle" font-size="18" font-weight="800" fill="#0f172a">D</text>

                  <rect x="3" y="123" width="60" height="60" fill="#1e293b" stroke="#0f172a" stroke-width="2"/>
                  <rect x="63" y="123" width="60" height="60" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
                  <text x="93" y="166" text-anchor="middle" font-size="18" font-weight="800" fill="#0f172a">E</text>
                  <polygon points="86,142 100,142 93,130" fill="none" stroke="#1d4ed8" stroke-width="2"/>
                  <rect x="123" y="123" width="60" height="60" fill="#1e293b" stroke="#0f172a" stroke-width="2"/>
                </svg>
                <div style="font-size:8.2pt; line-height:1.4;">
                  <p><strong>Trạng thái kết thúc (viền đôi):</strong> <code>A</code> và <code>D</code> (hành động <code>exit</code> sang trạng thái ảo <code>x</code>).</p>
                  <p style="margin-top:3px;"><strong>Policy $\pi$:</strong> $\pi(B)=\text{right}$, $\pi(C)=\text{up}$, $\pi(E)=\text{up}$.</p>
                  <p style="margin-top:3px;"><strong>Hệ số chiết khấu:</strong> $\gamma = 1$ (không giảm phần thưởng theo thời gian).</p>
                  <p style="margin-top:3px; color:#b91c1c;"><em>Lưu ý Ep 3:</em> Ở <code>C</code> chọn <code>up</code> nhưng môi trường ngẫu nhiên đẩy trượt sang <code>D</code>!</p>
                </div>
              </div>
            </div>

            <div class="callout callout-intuition" style="flex:1;">
              <span class="callout-title">💡 Mẹo bấm máy &amp; Nhược điểm của Direct Evaluation</span>
              <ul style="padding-left:14px; margin-top:2px; font-size:8.2pt;">
                <li><strong>Quy tắc tính ngược (không bao giờ nhầm):</strong> Đi từ dòng cuối (<code>exit</code>) ngược lên dòng đầu: mỗi bước lên trên cộng thêm reward của dòng đó (với $\gamma=1$).</li>
                <li><strong>Nhược điểm lớn:</strong> Lãng phí thông tin cấu trúc cây! Trong dữ liệu mẫu, <code>B</code> và <code>E</code> đều đi vào <code>C</code> nhưng ta lại tính riêng rẽ nên $V(B)=+2$ trong khi $V(E)=-8$ (cần rất nhiều episodes mới hội tụ).</li>
              </ul>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:5px;">
            <div class="card">
              <h3>3.3. GIẢI MẪU TỪNG BƯỚC CÂU 35 — Tính Return $G_t$ cho 4 Episodes ($\gamma = 1$)</h3>
              <table class="compact-table" style="font-size:8.1pt;">
                <thead>
                  <tr>
                    <th style="width:15%;">Episode</th>
                    <th style="width:43%;">Chuỗi chuyển quan sát <code>(s, a, s', r)</code></th>
                    <th style="width:42%;">Tính ngược $G_t$ từ cuối ($\gamma = 1$)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Episode 1</strong></td>
                    <td><code>B, right, C, -3</code><br/><code>C, up, A, -3</code><br/><code>A, exit, x, +8</code></td>
                    <td>• $G(A) = +8$<br/>• $G(C) = -3 + 1 \cdot (+8) = \mathbf{+5}$<br/>• $G(B) = -3 + 1 \cdot (-3) + 1^2 \cdot (+8) = \mathbf{+2}$</td>
                  </tr>
                  <tr>
                    <td><strong>Episode 2</strong></td>
                    <td><code>B, right, C, -3</code><br/><code>C, up, A, -3</code><br/><code>A, exit, x, +8</code></td>
                    <td>• $G(A) = +8$<br/>• $G(C) = -3 + (+8) = \mathbf{+5}$<br/>• $G(B) = -3 + (-3) + (+8) = \mathbf{+2}$</td>
                  </tr>
                  <tr>
                    <td><strong>Episode 3</strong></td>
                    <td><code>E, up, C, -3</code><br/><code>C, up, D, -3</code><br/><code>D, exit, x, -12</code></td>
                    <td>• $G(D) = -12$<br/>• $G(C) = -3 + (-12) = \mathbf{-15}$<br/>• $G(E) = -3 + (-3) + (-12) = \mathbf{-18}$</td>
                  </tr>
                  <tr>
                    <td><strong>Episode 4</strong></td>
                    <td><code>E, up, C, -3</code><br/><code>C, up, A, -3</code><br/><code>A, exit, x, +8</code></td>
                    <td>• $G(A) = +8$<br/>• $G(C) = -3 + (+8) = \mathbf{+5}$<br/>• $G(E) = -3 + (-3) + (+8) = \mathbf{+2}$</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div class="card" style="flex:1;">
              <h3>3.4. Tổng hợp Trung bình Cộng &amp; Chốt Đáp án Điền Giấy (Câu 35)</h3>
              <table class="compact-table" style="font-size:8.3pt;">
                <thead>
                  <tr>
                    <th style="width:14%;">Trạng thái</th>
                    <th style="width:40%;">Các Return $G_t$ thu được</th>
                    <th style="width:26%;">Phép chia trung bình</th>
                    <th style="width:20%;">Đáp án $V(s)$</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>A</strong></td>
                    <td>Ep 1: $+8$, Ep 2: $+8$, Ep 4: $+8$ (3 lần)</td>
                    <td>$\dfrac{8 + 8 + 8}{3} = \dfrac{24}{3}$</td>
                    <td><strong>$V(A) = +8$</strong></td>
                  </tr>
                  <tr>
                    <td><strong>B</strong></td>
                    <td>Ep 1: $+2$, Ep 2: $+2$ (2 lần)</td>
                    <td>$\dfrac{2 + 2}{2} = \dfrac{4}{2}$</td>
                    <td><strong>$V(B) = +2$</strong></td>
                  </tr>
                  <tr>
                    <td><strong>C</strong></td>
                    <td>Ep 1: $+5$, Ep 2: $+5$, Ep 3: $-15$, Ep 4: $+5$ (4 lần)</td>
                    <td>$\dfrac{5 + 5 + (-15) + 5}{4} = \dfrac{0}{4}$</td>
                    <td><strong>$V(C) = 0$</strong></td>
                  </tr>
                  <tr>
                    <td><strong>D</strong></td>
                    <td>Ep 3: $-12$ (1 lần)</td>
                    <td>$\dfrac{-12}{1}$</td>
                    <td><strong>$V(D) = -12$</strong></td>
                  </tr>
                  <tr>
                    <td><strong>E</strong></td>
                    <td>Ep 3: $-18$, Ep 4: $+2$ (2 lần)</td>
                    <td>$\dfrac{-18 + 2}{2} = \dfrac{-16}{2}$</td>
                    <td><strong>$V(E) = -8$</strong></td>
                  </tr>
                </tbody>
              </table>
              <div class="callout callout-exam" style="margin-top:4px; padding:4px 8px;">
                <span class="callout-title">✅ Đáp án chuẩn Câu 35: $V(A)=+8,\quad V(B)=+2,\quad V(C)=0,\quad V(D)=-12,\quad V(E)=-8$</span>
              </div>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "4. Temporal Difference (TD) Learning, Giải mẫu Câu 36 & So sánh MC vs TD vs Q-Learning",
      slideRange: "Slide 57–66 · TD Learning & Q-Learning",
      html: String.raw`
        <div class="grid-60-40">
          <div style="display:flex; flex-direction:column; gap:5px;">
            <div class="card">
              <h3>4.1. Temporal Difference Learning — TD(0) &amp; Bootstrapping</h3>
              <ul>
                <li><strong>Ý tưởng cốt lõi:</strong> Không cần đợi hết episode như Monte Carlo! Ngay khi quan sát <strong>1 bước chuyển</strong> $(s, a, r, s')$, TD cập nhật ngay $V(s)$ bằng cách dùng ước lượng hiện tại $V(s')$ làm phần thưởng tương lai (<em>bootstrapping</em>):</li>
              </ul>
              <div class="formula-box">
                $$\text{TD Target (Sample): } \hat{G}_t = r + \gamma V(s')$$
                $$V(s) \leftarrow (1 - \alpha) V(s) + \alpha\big[r + \gamma V(s')\big] \iff V(s) \leftarrow V(s) + \alpha\Big(\underbrace{r + \gamma V(s') - V(s)}_{\text{TD Error } \delta_t}\Big)$$
              </div>
              <ul>
                <li><strong>Hệ số học $\alpha \in (0, 1]$:</strong> Trung bình động theo hàm mũ — giữ $(1-\alpha)$ giá trị cũ và kéo về phía mẫu mới $r + \gamma V(s')$ với trọng số $\alpha$.</li>
              </ul>
            </div>

            <div class="card" style="flex:1;">
              <h3>4.2. GIẢI MẪU TỪNG BƯỚC CÂU 36 ($\gamma = 0.9,\; \alpha = 1/5 = 0.2 \implies 1-\alpha = 0.8$)</h3>
              <div style="display:flex; align-items:center; justify-content:space-between; gap:4px; margin:2px 0;">
                <svg viewBox="0 0 430 112" style="width:100%; max-height:29mm;" aria-label="3 lưới cập nhật TD Learning Câu 36">
                  <!-- Lưới 1: Khởi tạo -->
                  <text x="51" y="11" text-anchor="middle" font-size="9.5" font-weight="700" fill="#334155">Khởi tạo (Tại B)</text>
                  <rect x="6" y="16" width="30" height="30" fill="#1e293b" stroke="#0f172a"/>
                  <rect x="36" y="16" width="30" height="30" fill="#ffffff" stroke="#0f172a"/>
                  <rect x="39" y="19" width="24" height="24" fill="none" stroke="#64748b"/>
                  <text x="51" y="35" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">0</text>
                  <rect x="66" y="16" width="30" height="30" fill="#1e293b" stroke="#0f172a"/>

                  <rect x="6" y="46" width="30" height="30" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.5"/>
                  <text x="21" y="64" text-anchor="middle" font-size="11" font-weight="800" fill="#1d4ed8">0</text>
                  <circle cx="12" cy="70" r="3.5" fill="#0f172a"/>
                  <rect x="36" y="46" width="30" height="30" fill="#ffffff" stroke="#0f172a"/>
                  <text x="51" y="65" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">4</text>
                  <rect x="66" y="46" width="30" height="30" fill="#ffffff" stroke="#0f172a"/>
                  <rect x="69" y="49" width="24" height="24" fill="none" stroke="#64748b"/>
                  <text x="81" y="65" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">-2</text>

                  <rect x="6" y="76" width="30" height="30" fill="#1e293b" stroke="#0f172a"/>
                  <rect x="36" y="76" width="30" height="30" fill="#ffffff" stroke="#0f172a"/>
                  <text x="51" y="95" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">0</text>
                  <rect x="66" y="76" width="30" height="30" fill="#1e293b" stroke="#0f172a"/>

                  <!-- Mũi tên 1 -->
                  <line x1="103" y1="61" x2="159" y2="61" stroke="#1d4ed8" stroke-width="2"/>
                  <polygon points="157,57 165,61 157,65" fill="#1d4ed8"/>
                  <text x="134" y="53" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1d4ed8">B, right, C, -3</text>

                  <!-- Lưới 2: Sau bước 1 -->
                  <text x="217" y="11" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1d4ed8">Sau bước 1 (Tại C)</text>
                  <rect x="172" y="16" width="30" height="30" fill="#1e293b" stroke="#0f172a"/>
                  <rect x="202" y="16" width="30" height="30" fill="#ffffff" stroke="#0f172a"/>
                  <rect x="205" y="19" width="24" height="24" fill="none" stroke="#64748b"/>
                  <text x="217" y="35" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">0</text>
                  <rect x="232" y="16" width="30" height="30" fill="#1e293b" stroke="#0f172a"/>

                  <rect x="172" y="46" width="30" height="30" fill="#dcfce7" stroke="#15803d" stroke-width="1.5"/>
                  <text x="187" y="65" text-anchor="middle" font-size="10.5" font-weight="800" fill="#15803d">0.12</text>
                  <rect x="202" y="46" width="30" height="30" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.5"/>
                  <text x="217" y="64" text-anchor="middle" font-size="11" font-weight="800" fill="#1d4ed8">4</text>
                  <circle cx="208" cy="70" r="3.5" fill="#0f172a"/>
                  <rect x="232" y="46" width="30" height="30" fill="#ffffff" stroke="#0f172a"/>
                  <rect x="235" y="49" width="24" height="24" fill="none" stroke="#64748b"/>
                  <text x="247" y="65" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">-2</text>

                  <rect x="172" y="76" width="30" height="30" fill="#1e293b" stroke="#0f172a"/>
                  <rect x="202" y="76" width="30" height="30" fill="#ffffff" stroke="#0f172a"/>
                  <text x="217" y="95" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">0</text>
                  <rect x="232" y="76" width="30" height="30" fill="#1e293b" stroke="#0f172a"/>

                  <!-- Mũi tên 2 -->
                  <line x1="269" y1="61" x2="325" y2="61" stroke="#1d4ed8" stroke-width="2"/>
                  <polygon points="323,57 331,61 323,65" fill="#1d4ed8"/>
                  <text x="300" y="53" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1d4ed8">C, right, D, -3</text>

                  <!-- Lưới 3: Sau bước 2 -->
                  <text x="383" y="11" text-anchor="middle" font-size="9.5" font-weight="700" fill="#15803d">Sau bước 2 (Tại D)</text>
                  <rect x="338" y="16" width="30" height="30" fill="#1e293b" stroke="#0f172a"/>
                  <rect x="368" y="16" width="30" height="30" fill="#ffffff" stroke="#0f172a"/>
                  <rect x="371" y="19" width="24" height="24" fill="none" stroke="#64748b"/>
                  <text x="383" y="35" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">0</text>
                  <rect x="398" y="16" width="30" height="30" fill="#1e293b" stroke="#0f172a"/>

                  <rect x="338" y="46" width="30" height="30" fill="#dcfce7" stroke="#15803d" stroke-width="1.5"/>
                  <text x="353" y="65" text-anchor="middle" font-size="10.5" font-weight="800" fill="#15803d">0.12</text>
                  <rect x="368" y="46" width="30" height="30" fill="#dcfce7" stroke="#15803d" stroke-width="1.5"/>
                  <text x="383" y="65" text-anchor="middle" font-size="10.5" font-weight="800" fill="#15803d">2.24</text>
                  <rect x="398" y="46" width="30" height="30" fill="#ffffff" stroke="#0f172a"/>
                  <rect x="401" y="49" width="24" height="24" fill="none" stroke="#64748b"/>
                  <text x="413" y="65" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">-2</text>
                  <circle cx="404" cy="70" r="3.5" fill="#0f172a"/>

                  <rect x="338" y="76" width="30" height="30" fill="#1e293b" stroke="#0f172a"/>
                  <rect x="368" y="76" width="30" height="30" fill="#ffffff" stroke="#0f172a"/>
                  <text x="383" y="95" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">0</text>
                  <rect x="398" y="76" width="30" height="30" fill="#1e293b" stroke="#0f172a"/>
                </svg>
              </div>
              <ul style="font-size:8.4pt;">
                <li><strong>Khởi tạo:</strong> $V(A) = V(B) = V(E) = 0,\; V(C) = 4,\; V(D) = -2$.</li>
                <li><strong>Bước chuyển 1 — <code>(B, right, C, -3)</code>:</strong> ($s = B,\, r = -3,\, s' = C$, dùng $V(B)=0, V(C)=4$)
                  $$V(B) \leftarrow (1 - 0.2)\cdot 0 + 0.2\cdot\big[-3 + 0.9 \times 4\big] = 0 + 0.2\cdot(-3 + 3.6) = 0.2 \times 0.6 = \mathbf{0.12}$$
                </li>
                <li><strong>Bước chuyển 2 — <code>(C, right, D, -3)</code>:</strong> ($s = C,\, r = -3,\, s' = D$, dùng $V(C)=4, V(D)=-2$)
                  $$V(C) \leftarrow 0.8 \times 4 + 0.2\cdot\big[-3 + 0.9 \times (-2)\big] = 3.2 + 0.2\cdot(-4.8) = 3.2 - 0.96 = \mathbf{2.24}$$
                </li>
              </ul>
              <div class="callout callout-exam" style="margin-top:2px; padding:4px 8px;">
                <span class="callout-title">✅ Đáp án chuẩn Câu 36: $V(B) = 0.12, \qquad V(C) = 2.24$</span>
              </div>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:5px;">
            <div class="card">
              <h3>4.3. Bảng So sánh: Monte Carlo vs TD(0) vs Q-Learning</h3>
              <table class="compact-table" style="font-size:7.8pt;">
                <thead>
                  <tr>
                    <th style="width:20%;">Tiêu chí</th>
                    <th style="width:26%;">Monte Carlo (Direct)</th>
                    <th style="width:27%;">TD(0) Learning</th>
                    <th style="width:27%;">Q-Learning</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Mục tiêu</strong></td>
                    <td>Đánh giá $V^\pi(s)$</td>
                    <td>Đánh giá $V^\pi(s)$</td>
                    <td>Tìm tối ưu $Q^*(s,a) \to \pi^*$</td>
                  </tr>
                  <tr>
                    <td><strong>Phân loại</strong></td>
                    <td>On-policy Evaluation</td>
                    <td>On-policy Evaluation</td>
                    <td><strong>Off-policy Control</strong></td>
                  </tr>
                  <tr>
                    <td><strong>Thời điểm cập nhật</strong></td>
                    <td>Chờ <strong>kết thúc</strong> cả episode</td>
                    <td>Ngay sau <strong>mỗi bước</strong> $(s,a,r,s')$</td>
                    <td>Ngay sau <strong>mỗi bước</strong> $(s,a,r,s')$</td>
                  </tr>
                  <tr>
                    <td><strong>Công thức cập nhật</strong></td>
                    <td>$V(s) \leftarrow \frac{1}{N(s)}\sum G_t$</td>
                    <td>$V(s) \leftarrow (1-\alpha)V(s) + \alpha[r + \gamma V(s')]$</td>
                    <td>$Q(s,a) \leftarrow (1-\alpha)Q(s,a) + \alpha[r + \gamma \max_{a'} Q(s',a')]$</td>
                  </tr>
                  <tr>
                    <td><strong>Bootstrap?</strong></td>
                    <td>Không (dùng $G_t$ thực)</td>
                    <td>Có (dùng $V(s')$)</td>
                    <td>Có (dùng $\max_{a'} Q(s',a')$)</td>
                  </tr>
                  <tr>
                    <td><strong>Bias / Variance</strong></td>
                    <td>0 Bias, Phương sai cao</td>
                    <td>Có Bias ban đầu, Phương sai thấp</td>
                    <td>Có Bias (max-bias), Phương sai thấp</td>
                  </tr>
                  <tr>
                    <td><strong>Model $P, R$</strong></td>
                    <td>Model-Free</td>
                    <td>Model-Free</td>
                    <td>Model-Free</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div class="callout callout-intuition">
              <span class="callout-title">💡 Trực giác "Dành cho người học chậm": Thi Cuối kỳ (MC) vs Kiểm tra 15 phút (TD)</span>
              <strong>Monte Carlo</strong> giống như đợi đến tận cuối học kỳ biết điểm tổng kết mới đánh giá lại phương pháp học (chính xác nhưng chậm, mỗi kỳ chỉ rút kinh nghiệm 1 lần). <strong>TD Learning</strong> giống như sau mỗi bài kiểm tra 15 phút, bạn cập nhật ngay đánh giá năng lực bản thân dựa trên điểm vừa nhận ($r$) cộng với kỳ vọng hiện có ở chương sau ($\gamma V(s')$).
            </div>

            <div class="callout callout-warn" style="flex:1;">
              <span class="callout-title">⚠️ 3 Bẫy Kinh điển Khi Làm Bài Tập TD Learning (Câu 36)</span>
              <ul style="padding-left:14px; margin-top:2px; font-size:8.2pt;">
                <li><strong>Bẫy 1:</strong> Transition <code>(s, a, r, s')</code> <strong>chỉ cập nhật $V(s)$</strong> (ô xuất phát), tuyệt đối không sửa $V(s')$!</li>
                <li><strong>Bẫy 2:</strong> Nhầm $\alpha$ với $1-\alpha$: với $\alpha = 1/5 = 0.2$, hệ số của $V(s)$ cũ là $0.8$, của $r + \gamma V(s')$ là $0.2$.</li>
                <li><strong>Bẫy 3:</strong> Ở bước 2 <code>(C, right, D, -3)</code>, $D$ có giá trị khởi tạo $V(D) = -2$ trong lưới 1 $\implies$ nhớ nhân $-2$ với $\gamma = 0.9$ thành $-1.8$, không phải cộng thẳng $-2$ hay bỏ qua!</li>
              </ul>
            </div>
          </div>
        </div>
      `
    }
  ]
});
