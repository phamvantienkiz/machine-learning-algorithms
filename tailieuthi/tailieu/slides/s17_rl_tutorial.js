window.ML_MODULES.push({
  id: "s17_rl_tutorial",
  order: 17,
  code: "MOD 17 · RL & BELLMAN",
  title: "Reinforcement Learning: MDP, Bellman, VI/PI, MC, TD, SARSA/Q-Learning & PG",
  sourceFile: "deep_rl_tutorial.pdf",
  examRef: "Câu 31, 32, 33, 34, 35, 36, 37",
  sheets: [
    {
      title: "1. Quy trình Quyết định Markov — MDP (S, A, P, R, γ), Policy π & Return Gt",
      slideRange: "Slide 12–26 · Nền tảng MDP & Tương tác Agent–Environment",
      html: String.raw`
        <div style="display:flex; flex-direction:column; gap:6px; height:100%;">
          <div class="grid-2" style="gap:8px;">
            <figure class="slide-fig">
              <img src="assets/slides/s17_rl_tutorial_p015.png" alt="Slide 15: Định nghĩa State từ chuỗi kinh nghiệm" style="max-height:96mm;" />
              <figcaption>Slide 15 (State): Trạng thái $s_t = f(o_1, r_1, \dots, o_t, r_t)$ tóm tắt toàn bộ lịch sử trải nghiệm; với môi trường quan sát đầy đủ (MDP) thì $s_t = f(o_t)$.</figcaption>
            </figure>

            <figure class="slide-fig">
              <img src="assets/slides/s17_rl_tutorial_p025.png" alt="Slide 25: Mô hình tương tác Agent và Environment" style="max-height:96mm;" />
              <figcaption>Slide 25 (Model): Vòng lặp Agent–Environment — Agent thực thi hành động $a_t$, môi trường trả về quan sát $o_t$ và phần thưởng $r_t$ theo $P$ và $R$.</figcaption>
            </figure>
          </div>

          <div class="grid-55-45" style="flex:1; min-height:0;">
            <div class="card">
              <h3>1.1. Bộ 5 thành phần MDP $(S, A, P, R, \gamma)$, Policy $\pi$ &amp; Return $G_t$</h3>
              <ul>
                <li><strong>Bộ 5 thành phần MDP:</strong>
                  <strong>$S$</strong> (tập trạng thái thỏa tính chất Markov: tương lai chỉ phụ thuộc hiện tại $s_t$);
                  <strong>$A$</strong> (tập hành động);
                  <strong>$P(s'|s,a) = \mathbb{P}(S_{t+1}=s' \mid S_t=s, A_t=a)$</strong> (xác suất chuyển trạng thái);
                  <strong>$R(s,a,s')$</strong> (phần thưởng tức thời khi chuyển $s \xrightarrow{a} s'$);
                  <strong>$\gamma \in [0, 1]$</strong> (hệ số chiết khấu).</li>
                <li><strong>Chiến lược (Policy $\pi$):</strong> Hành vi của Agent ánh xạ từ trạng thái sang hành động: <em>tất định</em> $a = \pi(s)$ hoặc <em>ngẫu nhiên</em> $\pi(a \mid s) = \mathbb{P}(A_t = a \mid S_t = s)$.</li>
                <li><strong>Tổng phần thưởng chiết khấu (Discounted Return) từ thời điểm $t$:</strong>
                  $$G_t = \sum_{k=0}^{\infty} \gamma^k r_{t+k+1} = r_{t+1} + \gamma r_{t+2} + \gamma^2 r_{t+3} + \dots = r_{t+1} + \gamma G_{t+1}$$
                </li>
              </ul>
            </div>

            <div class="callout callout-intuition" style="display:flex; flex-direction:column; justify-content:center; gap:5px;">
              <span class="callout-title">💡 Trực giác "Dành cho người học chậm": Tính chất Markov &amp; Vai trò của $\gamma$</span>
              <p><strong>Tính chất Markov</strong> giống như chơi cờ vua: chỉ cần nhìn bàn cờ hiện tại ($s_t$) là đủ để quyết định nước đi tốt nhất, không cần nhớ lại 30 nước trước đó đã đi thế nào.</p>
              <p><strong>Hệ số chiết khấu $\gamma \in [0, 1]$</strong> vừa phản ánh "tiền hôm nay giá trị hơn tiền tương lai" ($\gamma=0$: chỉ lo thưởng trước mắt; $\gamma \to 1$: nhìn xa toàn ván), vừa giúp tổng chuỗi vô hạn $G_t$ hội tụ hữu hạn khi phần thưởng bị chặn.</p>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "2. Phương trình Bellman Kỳ vọng (V^π, Q^π) & Bellman Tối ưu (V*, Q*) — Câu 31, 32, 37",
      slideRange: "Slide 17–23 · Hệ phương trình Bellman",
      html: String.raw`
        <div class="grid-50-50 grid-2">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>2.1. Phương trình Bellman Kỳ vọng cho Policy $\pi$ ($V^\pi$ &amp; $Q^\pi$ — Câu 31, 32)</h3>
              <ul>
                <li><strong>Định nghĩa:</strong> $V^\pi(s) = \mathbb{E}_\pi[G_t \mid S_t = s]$ là giá trị trạng thái $s$ khi tuân theo $\pi$; còn $Q^\pi(s,a) = \mathbb{E}_\pi[G_t \mid S_t = s, A_t = a]$ là giá trị khi ở $s$, <em>thử hành động $a$</em> rồi sau đó đi theo $\pi$.</li>
              </ul>
              <div class="formula-box">
                $$V^\pi(s) = \sum_{s'} P(s' \mid s, \pi(s))\Big[R(s, \pi(s), s') + \gamma V^\pi(s')\Big]$$
                $$\begin{aligned}
                Q^\pi(s, a) &= \sum_{s'} P(s' \mid s, a)\Big[R(s, a, s') + \gamma V^\pi(s')\Big] \\
                            &= \sum_{s'} P(s' \mid s, a)\Big[R(s, a, s') + \gamma Q^\pi\big(s', \pi(s')\big)\Big]
                \end{aligned}$$
              </div>
              <p><em>Mở rộng với policy ngẫu nhiên $\pi(a|s)$:</em> $V^\pi(s) = \sum_a \pi(a \mid s) Q^\pi(s,a)$ và $Q^\pi(s,a) = \sum_{s'} P(s'|s,a)\big[R(s,a,s') + \gamma \sum_{a'} \pi(a'|s') Q^\pi(s',a')\big]$.</p>
            </div>

            <div class="card" style="flex:1;">
              <h3>2.2. Cây Sao lưu (Backup Diagram): Phân biệt $V^\pi, Q^\pi, V^*, Q^*$</h3>
              <figure class="slide-fig" style="flex:1; padding:4px;">
                <svg viewBox="0 0 460 132" width="100%" style="max-height:54mm; background:#f8fafc; border-radius:4px;" aria-label="Backup Diagram cho Bellman V^pi, Q^pi, V*, Q*">
                  <!-- V^pi -->
                  <text x="56" y="15" text-anchor="middle" font-size="10" font-weight="bold" fill="#1d4ed8">V^π(s): theo π</text>
                  <circle cx="56" cy="34" r="7" fill="#ffffff" stroke="#1d4ed8" stroke-width="2"/>
                  <text x="56" y="37" text-anchor="middle" font-size="9" font-weight="bold" fill="#1d4ed8">s</text>
                  <line x1="56" y1="41" x2="34" y2="66" stroke="#64748b" stroke-width="1.5"/>
                  <line x1="56" y1="41" x2="78" y2="66" stroke="#64748b" stroke-width="1.5"/>
                  <circle cx="34" cy="68" r="4.5" fill="#1e293b"/>
                  <circle cx="78" cy="68" r="4.5" fill="#1e293b"/>
                  <line x1="34" y1="72" x2="22" y2="98" stroke="#94a3b8" stroke-width="1.2"/>
                  <line x1="34" y1="72" x2="46" y2="98" stroke="#94a3b8" stroke-width="1.2"/>
                  <line x1="78" y1="72" x2="66" y2="98" stroke="#94a3b8" stroke-width="1.2"/>
                  <line x1="78" y1="72" x2="90" y2="98" stroke="#94a3b8" stroke-width="1.2"/>
                  <text x="56" y="118" text-anchor="middle" font-size="9" fill="#334155">Σ_a π(a|s) Σ_s' P</text>

                  <!-- Q^pi -->
                  <text x="170" y="15" text-anchor="middle" font-size="10" font-weight="bold" fill="#0f766e">Q^π(s,a): thử a</text>
                  <circle cx="170" cy="34" r="5" fill="#1e293b"/>
                  <text x="184" y="37" font-size="9" font-weight="bold" fill="#0f766e">(s,a)</text>
                  <line x1="170" y1="39" x2="146" y2="68" stroke="#64748b" stroke-width="1.5"/>
                  <line x1="170" y1="39" x2="194" y2="68" stroke="#64748b" stroke-width="1.5"/>
                  <circle cx="146" cy="70" r="6.5" fill="#ffffff" stroke="#0f766e" stroke-width="1.8"/>
                  <circle cx="194" cy="70" r="6.5" fill="#ffffff" stroke="#0f766e" stroke-width="1.8"/>
                  <text x="146" y="73" text-anchor="middle" font-size="9" fill="#0f766e">s'</text>
                  <text x="194" y="73" text-anchor="middle" font-size="9" fill="#0f766e">s'</text>
                  <text x="170" y="118" text-anchor="middle" font-size="9" fill="#334155">Σ_s' P [R + γV^π(s')]</text>

                  <!-- V* -->
                  <text x="286" y="15" text-anchor="middle" font-size="10" font-weight="bold" fill="#b91c1c">V*(s): max_a</text>
                  <circle cx="286" cy="34" r="7" fill="#ffffff" stroke="#b91c1c" stroke-width="2"/>
                  <text x="286" y="37" text-anchor="middle" font-size="9" font-weight="bold" fill="#b91c1c">s</text>
                  <path d="M 274,48 Q 286,54 298,48" fill="none" stroke="#b91c1c" stroke-width="1.6"/>
                  <line x1="286" y1="41" x2="262" y2="68" stroke="#b91c1c" stroke-width="1.5"/>
                  <line x1="286" y1="41" x2="310" y2="68" stroke="#b91c1c" stroke-width="1.5"/>
                  <circle cx="262" cy="70" r="4.5" fill="#1e293b"/>
                  <circle cx="310" cy="70" r="4.5" fill="#1e293b"/>
                  <text x="286" y="118" text-anchor="middle" font-size="9" fill="#b91c1c">max_a Σ_s' P [R+γV*]</text>

                  <!-- Q* -->
                  <text x="402" y="15" text-anchor="middle" font-size="10" font-weight="bold" fill="#7e22ce">Q*(s,a): max_a'</text>
                  <circle cx="402" cy="34" r="5" fill="#1e293b"/>
                  <text x="416" y="37" font-size="9" font-weight="bold" fill="#7e22ce">(s,a)</text>
                  <line x1="402" y1="39" x2="378" y2="68" stroke="#64748b" stroke-width="1.5"/>
                  <line x1="402" y1="39" x2="426" y2="68" stroke="#64748b" stroke-width="1.5"/>
                  <circle cx="378" cy="70" r="6.5" fill="#ffffff" stroke="#7e22ce" stroke-width="1.8"/>
                  <circle cx="426" cy="70" r="6.5" fill="#ffffff" stroke="#7e22ce" stroke-width="1.8"/>
                  <line x1="378" y1="77" x2="366" y2="100" stroke="#7e22ce" stroke-width="1.4"/>
                  <line x1="378" y1="77" x2="390" y2="100" stroke="#7e22ce" stroke-width="1.4"/>
                  <text x="402" y="118" text-anchor="middle" font-size="9" fill="#7e22ce">Σ_s' P [R+γ max Q*]</text>
                </svg>
              </figure>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>2.3. Phương trình Bellman Tối ưu ($V^*$ &amp; $Q^*$ — Câu 37)</h3>
              <p>Hàm giá trị tối ưu $V^*(s) = \max_\pi V^\pi(s)$ và $Q^*(s,a) = \max_\pi Q^\pi(s,a)$ liên hệ chặt chẽ qua 3 đẳng thức cốt lõi (chọn $\max$ thay vì lấy trung bình theo $\pi$):</p>
              <div class="formula-box">
                $$V^*(s) = \max_a Q^*(s, a) = \max_a \sum_{s'} P(s' \mid s, a)\Big[R(s, a, s') + \gamma V^*(s')\Big]$$
                $$\begin{aligned}
                Q^*(s, a) &= \sum_{s'} P(s' \mid s, a)\Big[R(s, a, s') + \gamma V^*(s')\Big] \\
                          &= \sum_{s'} P(s' \mid s, a)\Big[R(s, a, s') + \gamma \max_{a'} Q^*(s', a')\Big]
                \end{aligned}$$
              </div>
              <p>Khi có được $Q^*(s,a)$, chính sách tối ưu suy ra ngay bằng $\pi^*(s) = \arg\max_a Q^*(s,a)$.</p>
            </div>

            <div class="callout callout-intuition">
              <span class="callout-title">💡 Trực giác "Dành cho người học chậm": $V(s)$ vs $Q(s,a)$</span>
              <p>Hãy coi $V^\pi(s)$ là <strong>điểm dự báo trung bình nếu đứng tại ô $s$ và làm đúng theo chỉ dẫn $\pi$</strong>. Còn $Q^\pi(s,a)$ là <strong>chấm điểm riêng nước đi thử $a$ tại ô $s$</strong>: ta tự chọn bước đầu tiên là $a$, hưởng thưởng $R(s,a,s')$, rồi từ ô kế tiếp $s'$ trở đi mới giao lại cho $\pi$ (giá trị $\gamma V^\pi(s')$).</p>
            </div>

            <div class="callout callout-exam" style="flex:1;">
              <span class="callout-title">🎯 Chốt Đề thi UIT — Câu 31, Câu 32 &amp; Câu 37</span>
              <ul style="padding-left:16px; margin-top:3px; display:flex; flex-direction:column; gap:4px;">
                <li><strong>Câu 31 → Đáp án A:</strong> $V^\pi(s) = \sum_{s'} P(s'|s, \pi(s))[R(s,\pi(s),s') + \gamma V^\pi(s')]$. <em>(Loại B vì biến $a$ tự do chưa gán bằng $\pi(s)$; loại C vì có $\max_{a'}$ của hàm tối ưu).</em></li>
                <li><strong>Câu 32 → Đáp án C (hoặc A nếu ngầm hiểu $a' = \pi(s')$):</strong> Đáp án <strong>C</strong> viết theo $V^\pi(s')$ là chuẩn mực và không mơ hồ ký hiệu $a'$; đáp án <strong>A</strong> đúng khi giảng viên ngầm quy ước $a'=\pi(s')$. Loại B vì chứa $\max_{a'}$.</li>
                <li><strong>Câu 37 → Đáp án F:</strong> Cả A ($V^*=\max_a Q^*$), B ($Q^*$ qua $V^*$) và C ($Q^*$ qua $\max_{a'} Q^*$) đều đúng hoàn toàn!</li>
              </ul>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "3. Quy hoạch động (Model-Based): Value Iteration (Câu 33) & Policy Iteration (Câu 34)",
      slideRange: "Slide 27–34 · Dynamic Programming (VI & PI)",
      html: String.raw`
        <div class="grid-55-45">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>3.1. Bối cảnh Model-Based Planning &amp; Value Iteration (Câu 33)</h3>
              <p>Khi biết đầy đủ mô hình $P(s'|s,a)$ và $R(s,a,s')$, ta giải tìm $\pi^*$ bằng <strong>Quy hoạch động</strong> không cần thử–sai.</p>
              <ul>
                <li><strong>Value Iteration (Lặp Giá trị):</strong> Khởi tạo $V_0(s)=0\;\forall s \in S$. Mỗi vòng $t \to t+1$, áp dụng trực tiếp <strong>Bellman Optimality Backup</strong> cho mọi trạng thái:</li>
              </ul>
              <div class="formula-box">
                $$V_{t+1}(s) \leftarrow \max_a \sum_{s'} P(s' \mid s, a)\Big[R(s, a, s') + \gamma V_t(s')\Big] \quad \forall s \in S$$
              </div>
              <ul>
                <li><strong>Policy Extraction (chỉ làm 1 lần ở cuối khi hội tụ $|V_{t+1}-V_t| &lt; \varepsilon$):</strong>
                  $$\pi^*(s) = \underset{a}{\operatorname{argmax}} \sum_{s'} P(s' \mid s, a)\Big[R(s, a, s') + \gamma V^*(s')\Big]$$
                </li>
              </ul>
            </div>

            <div class="card">
              <h3>3.2. Policy Iteration — Lặp Chính sách (Câu 34)</h3>
              <p>Khởi tạo $\pi_0$ bất kỳ, lặp xen kẽ <strong>2 bước</strong> đến khi $\pi_{k+1} = \pi_k$:</p>
              <div class="formula-box">
                $$\textbf{Bước 1 (Policy Evaluation): } V_{t+1}^{\pi_k}(s) \leftarrow \sum_{s'} P\big(s' \mid s, \pi_k(s)\big)\Big[R\big(s, \pi_k(s), s'\big) + \gamma V_t^{\pi_k}(s')\Big]$$
                $$\textbf{Bước 2 (Policy Improvement — Câu 34): } \pi_{k+1}(s) \leftarrow \underset{a}{\operatorname{argmax}} \sum_{s'} P(s' \mid s, a)\Big[R(s, a, s') + \gamma V^{\pi_k}(s')\Big]$$
              </div>
              <p><em>Lưu ý:</em> Bước 1 giữ cố định $\pi_k$ (<strong>không</strong> có $\max_a$); Bước 2 dùng $\operatorname{argmax}_a$ chọn hành động tốt nhất dựa trên $V^{\pi_k}$.</p>
            </div>

            <div class="card" style="flex:1;">
              <h3>3.3. So sánh Value Iteration vs Policy Iteration</h3>
              <table class="compact-table">
                <thead>
                  <tr><th style="width:24%;">Tiêu chí</th><th style="width:38%;">Value Iteration (VI)</th><th style="width:38%;">Policy Iteration (PI)</th></tr>
                </thead>
                <tbody>
                  <tr><td><strong>Biến theo dõi</strong></td><td>Cập nhật $V_t(s)$, ẩn $\pi$ tới cuối</td><td>Cặp $(V^{\pi_k}, \pi_k)$ xen kẽ</td></tr>
                  <tr><td><strong>Toán tử</strong></td><td>$\max_a$ trực tiếp mỗi vòng</td><td>Eval (không max) + Improve ($\operatorname{argmax}_a$)</td></tr>
                  <tr><td><strong>Chi phí / vòng</strong></td><td>$O(|S|^2 |A|)$ mỗi lượt quét</td><td>Eval: $O(|S|^2)$ mỗi lượt + Improve $O(|S|^2 |A|)$</td></tr>
                  <tr><td><strong>Hội tụ</strong></td><td>Nhiều vòng $V_t$, mỗi vòng gọn</td><td>Hội tụ rất nhanh theo số vòng $k$ của $\pi_k$</td></tr>
                </tbody>
              </table>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <figure class="slide-fig tall" style="flex:1;">
              <img src="assets/slides/s17_rl_tutorial_p005.png" alt="Slide 5: RL định nghĩa mục tiêu, DL cung cấp cơ chế" />
              <figcaption>Slide 5 (AI = RL + DL): Reinforcement Learning định nghĩa mục tiêu tối ưu tổng phần thưởng dài hạn; khi không gian trạng thái lớn không thể dùng bảng DP thì kết hợp Deep Learning.</figcaption>
            </figure>

            <div class="callout callout-exam" style="padding:8px 10px;">
              <span class="callout-title">🎯 Chốt Đề thi UIT — Câu 33 &amp; Câu 34</span>
              <ul style="padding-left:16px; margin-top:4px; display:flex; flex-direction:column; gap:5px;">
                <li><strong>Câu 33 (Value Iteration) → Đáp án D:</strong> $V_{t+1}(s) \leftarrow \max_a \sum_{s'} P(s'|s,a)[R(s,a,s') + \gamma V_t(s')]$. <em>(Loại A vì thiếu $\max_a$; loại B vì vế phải ghi $V^*(s')$ chưa biết; loại C vì trộn $Q_t$).</em></li>
                <li><strong>Câu 34 (Policy Improvement) → Đáp án A:</strong> $\pi_{k+1}(s) \leftarrow \underset{a}{\operatorname{argmax}} \sum_{s'} P(s'|s,a)[R(s,a,s') + \gamma V^{\pi_k}(s)]$. <em>Lưu ý lỗi in ấn đề gốc: in thiếu dấu phẩy <code>'</code> trên $s'$ (chuẩn toán học là $V^{\pi_k}(s')$). Loại B, D vì tính $V$; loại C vì dùng $\max_a$ (ra số thực) thay vì $\operatorname{argmax}_a$ (ra hành động).</em></li>
              </ul>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "4. Model-Free Evaluation: Monte Carlo Direct Evaluation & Giải mẫu Câu 35",
      slideRange: "Slide 46–56 · Monte Carlo Direct Evaluation",
      html: String.raw`
        <div class="grid-40-60" style="font-size:9.3pt; line-height:1.42;">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>4.1. Monte Carlo Direct Evaluation (Model-Free)</h3>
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
              <h3>4.2. Sơ đồ Lưới 5 trạng thái A–E (Đề Câu 35, $\gamma = 1$)</h3>
              <div style="display:flex; align-items:center; gap:10px;">
                <svg viewBox="0 0 186 186" style="width:52mm; height:52mm; flex-shrink:0;" aria-label="Sơ đồ lưới Câu 35">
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
                <div style="font-size:8.9pt; line-height:1.42;">
                  <p><strong>Trạng thái kết thúc (viền đôi):</strong> <code>A</code> và <code>D</code> (hành động <code>exit</code> sang trạng thái ảo <code>x</code>).</p>
                  <p style="margin-top:3px;"><strong>Policy $\pi$:</strong> $\pi(B)=\text{right}$, $\pi(C)=\text{up}$, $\pi(E)=\text{up}$.</p>
                  <p style="margin-top:3px;"><strong>Hệ số chiết khấu:</strong> $\gamma = 1$ (không giảm phần thưởng theo thời gian).</p>
                  <p style="margin-top:3px; color:#b91c1c;"><em>Lưu ý Ep 3:</em> Ở <code>C</code> chọn <code>up</code> nhưng môi trường ngẫu nhiên đẩy trượt sang <code>D</code>!</p>
                </div>
              </div>
            </div>

            <div class="callout callout-intuition" style="flex:1; font-size:9.1pt;">
              <span class="callout-title" style="font-size:9.3pt;">💡 Mẹo bấm máy &amp; Nhược điểm của Direct Evaluation</span>
              <ul style="padding-left:14px; margin-top:2px; font-size:9.1pt;">
                <li><strong>Quy tắc tính ngược (không bao giờ nhầm):</strong> Đi từ dòng cuối (<code>exit</code>) ngược lên dòng đầu: mỗi bước lên trên cộng thêm reward của dòng đó (với $\gamma=1$).</li>
                <li><strong>Nhược điểm lớn:</strong> Lãng phí thông tin cấu trúc cây! Trong dữ liệu mẫu, <code>B</code> và <code>E</code> đều đi vào <code>C</code> nhưng ta lại tính riêng rẽ nên $V(B)=+2$ trong khi $V(E)=-8$ (cần rất nhiều episodes mới hội tụ).</li>
              </ul>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>4.3. GIẢI MẪU TỪNG BƯỚC CÂU 35 — Tính Return $G_t$ cho 4 Episodes ($\gamma = 1$)</h3>
              <table class="compact-table" style="font-size:9.2pt; line-height:1.38;">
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
              <h3>4.4. Tổng hợp Trung bình Cộng &amp; Chốt Đáp án Điền Giấy (Câu 35)</h3>
              <table class="compact-table" style="font-size:9.3pt; line-height:1.4;">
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
              <div class="callout callout-exam" style="margin-top:5px; padding:5px 8px; font-size:9.3pt;">
                <span class="callout-title" style="font-size:9.4pt;">✅ Đáp án chuẩn Câu 35: $V(A)=+8,\quad V(B)=+2,\quad V(C)=0,\quad V(D)=-12,\quad V(E)=-8$</span>
              </div>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "5. Temporal Difference (TD) Learning, Giải mẫu Câu 36 & Q-Learning vs SARSA",
      slideRange: "Slide 29–34, 57–66 · TD(0), Off-Policy & On-Policy Control",
      html: String.raw`
        <div class="grid-55-45">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>5.1. Temporal Difference Learning — TD(0) &amp; Bootstrapping</h3>
              <p>Không cần đợi hết episode như Monte Carlo! Ngay khi quan sát <strong>1 bước chuyển</strong> $(s, a, r, s')$, TD cập nhật ngay $V(s)$ bằng ước lượng hiện tại $V(s')$ (<em>bootstrapping</em>):</p>
              <div class="formula-box">
                $$\text{TD Target: } \hat{G}_t = r + \gamma V(s'), \qquad V(s) \leftarrow (1 - \alpha) V(s) + \alpha\big[r + \gamma V(s')\big] = V(s) + \alpha\Big(\underbrace{r + \gamma V(s') - V(s)}_{\text{TD Error } \delta_t}\Big)$$
              </div>
              <p><strong>Hệ số học $\alpha \in (0, 1]$:</strong> Trung bình động theo hàm mũ — giữ $(1-\alpha)$ giá trị cũ và kéo về phía mẫu mới $r + \gamma V(s')$ với trọng số $\alpha$.</p>
            </div>

            <div class="card" style="flex:1;">
              <h3>5.2. GIẢI MẪU TỪNG BƯỚC CÂU 36 ($\gamma = 0.9,\; \alpha = 1/5 = 0.2 \implies 1-\alpha = 0.8$)</h3>
              <div style="display:flex; align-items:center; justify-content:center; margin:2px 0;">
                <svg viewBox="0 0 430 112" style="width:100%; max-height:46mm;" aria-label="3 lưới cập nhật TD Learning Câu 36">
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

                  <line x1="103" y1="61" x2="159" y2="61" stroke="#1d4ed8" stroke-width="2"/>
                  <polygon points="157,57 165,61 157,65" fill="#1d4ed8"/>
                  <text x="134" y="53" text-anchor="middle" font-size="8.8" font-weight="700" fill="#1d4ed8">B, right, C, -3</text>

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

                  <line x1="269" y1="61" x2="325" y2="61" stroke="#1d4ed8" stroke-width="2"/>
                  <polygon points="323,57 331,61 323,65" fill="#1d4ed8"/>
                  <text x="300" y="53" text-anchor="middle" font-size="8.8" font-weight="700" fill="#1d4ed8">C, right, D, -3</text>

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
              <ul>
                <li><strong>Khởi tạo:</strong> $V(A) = V(B) = V(E) = 0,\; V(C) = 4,\; V(D) = -2$.</li>
                <li><strong>Bước 1 — <code>(B, right, C, -3)</code>:</strong> $V(B) \leftarrow 0.8\cdot 0 + 0.2\big[-3 + 0.9 \times 4\big] = 0.2 \times 0.6 = \mathbf{0.12}$.</li>
                <li><strong>Bước 2 — <code>(C, right, D, -3)</code>:</strong> $V(C) \leftarrow 0.8 \times 4 + 0.2\big[-3 + 0.9 \times (-2)\big] = 3.2 - 0.96 = \mathbf{2.24}$.</li>
              </ul>
              <div class="callout callout-exam" style="margin-top:2px; padding:5px 8px;">
                <span class="callout-title">✅ Đáp án chuẩn Câu 36: $V(B) = 0.12, \qquad V(C) = 2.24$</span>
              </div>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>5.3. TD Control: SARSA (On-Policy) vs Q-Learning (Off-Policy)</h3>
              <ul>
                <li><strong>SARSA (On-Policy — dùng bộ 5 $(s, a, r, s', a')$):</strong> Cập nhật theo <em>chính hành động thực tế $a' \sim \pi(\cdot|s')$</em> mà chính sách đang chạy (như $\varepsilon$-greedy) chọn ở bước kế:
                  $$Q(s,a) \leftarrow Q(s,a) + \alpha\big[r + \gamma Q(s', a') - Q(s,a)\big]$$
                  <em>Hệ quả (Cliff Walking):</em> Vì biết mình đôi khi khám phá ngẫu nhiên $\varepsilon$, SARSA chọn đường <strong>an toàn</strong> vòng xa mép vực.</li>
                <li><strong>Q-Learning (Off-Policy):</strong> Cập nhật bằng hành động <em>tham lam tối đa $\max_{a'} Q(s',a')$</em> độc lập với hành động khám phá đang thực thi:
                  $$Q(s,a) \leftarrow Q(s,a) + \alpha\big[r + \gamma \max_{a'} Q(s', a') - Q(s,a)\big]$$
                  <em>Hệ quả:</em> Học trực tiếp $Q^*$ tối ưu (đường đi ngắn nhất sát mép vực), tương thích Replay Buffer trong DQN!</li>
              </ul>
            </div>

            <div class="callout callout-intuition">
              <span class="callout-title">💡 Trực giác "Dành cho người học chậm": Thi Cuối kỳ (MC) vs Kiểm tra 15 phút (TD)</span>
              <p><strong>Monte Carlo</strong> giống như đợi đến cuối kỳ biết điểm tổng kết mới đánh giá lại cách học (0 bias, phương sai cao). <strong>TD Learning</strong> giống như sau mỗi bài 15 phút cập nhật ngay đánh giá năng lực từ điểm vừa nhận ($r$) cộng kỳ vọng ở chương sau ($\gamma V(s')$).</p>
            </div>

            <div class="callout callout-warn" style="flex:1;">
              <span class="callout-title">⚠️ 3 Bẫy Kinh điển Khi Làm Bài Tập TD Learning (Câu 36)</span>
              <ul style="padding-left:16px; margin-top:3px; display:flex; flex-direction:column; gap:3px;">
                <li><strong>Bẫy 1:</strong> Transition <code>(s, a, r, s')</code> <strong>chỉ cập nhật $V(s)$</strong> (ô xuất phát), tuyệt đối không sửa $V(s')$!</li>
                <li><strong>Bẫy 2:</strong> Nhầm $\alpha$ với $1-\alpha$: với $\alpha = 1/5 = 0.2$, hệ số của $V(s)$ cũ là $0.8$, của $r + \gamma V(s')$ là $0.2$.</li>
                <li><strong>Bẫy 3:</strong> Ở bước 2 <code>(C, right, D, -3)</code>, $D$ có $V(D) = -2$ $\implies$ nhớ nhân $-2$ với $\gamma = 0.9$ thành $-1.8$, không bỏ qua!</li>
              </ul>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "6. Tổng hợp MC vs TD(0) vs SARSA vs Q-Learning & Mở rộng Policy Gradient (REINFORCE)",
      slideRange: "Slide 35–54 · So sánh Model-Free RL & Policy-Based Deep RL",
      html: String.raw`
        <div class="grid-55-45">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>6.1. Bảng So sánh Toàn diện: MC vs TD(0) vs SARSA vs Q-Learning</h3>
              <table class="compact-table">
                <thead>
                  <tr>
                    <th style="width:18%;">Tiêu chí</th>
                    <th style="width:20%;">Monte Carlo</th>
                    <th style="width:20%;">TD(0)</th>
                    <th style="width:21%;">SARSA</th>
                    <th style="width:21%;">Q-Learning</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Mục tiêu</strong></td>
                    <td>Đánh giá $V^\pi$</td>
                    <td>Đánh giá $V^\pi$</td>
                    <td>Tìm $\pi$ ($\varepsilon$-greedy)</td>
                    <td>Tìm tối ưu $Q^* \to \pi^*$</td>
                  </tr>
                  <tr>
                    <td><strong>Chính sách</strong></td>
                    <td>On-policy Eval</td>
                    <td>On-policy Eval</td>
                    <td><strong>On-policy Control</strong></td>
                    <td><strong>Off-policy Control</strong></td>
                  </tr>
                  <tr>
                    <td><strong>Cập nhật</strong></td>
                    <td>Cuối episode</td>
                    <td>Sau mỗi bước</td>
                    <td>Sau mỗi bước</td>
                    <td>Sau mỗi bước</td>
                  </tr>
                  <tr>
                    <td><strong>Target</strong></td>
                    <td>$G_t$ thực tế</td>
                    <td>$r + \gamma V(s')$</td>
                    <td>$r + \gamma Q(s',a')$</td>
                    <td>$r + \gamma\max_{a'} Q(s',a')$</td>
                  </tr>
                  <tr>
                    <td><strong>Bootstrap</strong></td>
                    <td>Không</td>
                    <td>Có ($V(s')$)</td>
                    <td>Có ($Q(s',a')$)</td>
                    <td>Có ($\max_{a'} Q$)</td>
                  </tr>
                  <tr>
                    <td><strong>Bias / Var</strong></td>
                    <td>0 Bias, Var cao</td>
                    <td>Bias, Var thấp</td>
                    <td>Bias, an toàn hơn</td>
                    <td>Max-bias, tối ưu $Q^*$</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div class="card" style="flex:1;">
              <h3>6.2. Policy Gradient &amp; Thuật toán REINFORCE (David Silver Slide 45–52)</h3>
              <ul>
                <li><strong>Động lực sang Policy-Based Deep RL:</strong> Khi không gian hành động lớn hoặc liên tục, hàm giá trị $\arg\max_a Q(s,a)$ khó tối ưu và không học được chính sách ngẫu nhiên. Ta tham số hóa trực tiếp $\pi_u(a \mid s)$ với trọng số $u$ và tối đa hóa $J(u) = \mathbb{E}_{\pi_u}[G_t]$.</li>
                <li><strong>Định lý Policy Gradient &amp; REINFORCE:</strong> Dùng log-derivative trick để ước lượng gradient không cần biết mô hình chuyển trạng thái $P(s'|s,a)$:
                  $$\nabla_u J(u) = \mathbb{E}_{\pi_u}\!\left[\nabla_u \log \pi_u(a_t \mid s_t)\cdot G_t\right] \implies u \leftarrow u + \alpha\, \nabla_u \log \pi_u(a_t \mid s_t)\, G_t$$
                </li>
                <li><strong>Giảm phương sai bằng Actor–Critic / A3C (Slide 49–52):</strong> Thay $G_t$ thô (phương sai cao) bằng hàm lợi thế <em>Advantage</em> $A(s_t, a_t) = r_{t+1} + \gamma V_v(s_{t+1}) - V_v(s_t)$ ước lượng từ Critic $V_v(s)$, kết hợp chạy song song nhiều luồng CPU bất đồng bộ (A3C).</li>
              </ul>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <figure class="slide-fig tall" style="flex:1;">
              <img src="assets/slides/s17_rl_tutorial_p035.png" alt="Slide 35: Deep Reinforcement Learning trong game Atari" />
              <figcaption>Slide 35 (Atari RL): Khi $P, R$ ẩn và đầu vào là chuỗi 4 khung hình pixel thô, ta rời Quy hoạch động sang Model-Free Deep RL (DQN và Actor–Critic) học trực tiếp từ trải nghiệm tương tác.</figcaption>
            </figure>

            <div class="callout callout-intuition">
              <span class="callout-title">💡 Bức tranh Toàn cảnh RL (Module 17 $\to$ Module 18)</span>
              <p><strong>Biết $P, R$ (Model-Based):</strong> Dùng Value Iteration / Policy Iteration. <strong>Không biết $P, R$ (Model-Free):</strong> Đánh giá $\pi$ dùng Monte Carlo ($G_t$) hoặc TD(0) ($r+\gamma V(s')$); tìm $\pi^*$ dùng SARSA (on-policy) hoặc Q-Learning (off-policy); khi trạng thái/hành động khổng lồ chuyển sang <strong>Deep RL</strong> (DQN, REINFORCE, Actor–Critic ở Module 18).</p>
            </div>
          </div>
        </div>
      `
    }
  ]
});
