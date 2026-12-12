window.ML_MODULES.push({
  id: "s14_nn_rep",
  order: 14,
  code: "MOD 14 · NN REP",
  title: "Neural Network Representation (Biểu diễn Hàm Boolean & Universal Approximation)",
  sourceFile: "Neural Network Representation.pdf",
  examRef: "Câu 23, 38 (–40)",
  sheets: [
    {
      title: "1. Perceptron Cổng Logic & Xây dựng Mạng 2 Lớp cho XOR / XNOR",
      slideRange: "Slide 1–35 · Trọng tâm Câu 38–40",
      html: String.raw`
        <div class="grid-60-40">
          <div style="display:flex; flex-direction:column; gap:5px;">
            <div class="card">
              <h3>1.1. Threshold Unit (Perceptron) &amp; Xây dựng các Cổng Logic Cơ bản (Slide 10–24)</h3>
              <ul>
                <li><strong>Mô hình nơ-ron ngưỡng (Threshold Unit):</strong> Tính tổng có trọng số cộng độ chệch (bias) $z = \sum_{i=1}^N w_i x_i + b = \mathbf{w}^\top \mathbf{x} + b$, rồi cho qua hàm bước:
                  $$y = \Theta(z) = \begin{cases} 1 & \text{nếu } z \ge 0 \;\;(\iff \sum_i w_i x_i \ge T), \\ 0 & \text{nếu } z < 0 \;\;(\iff \sum_i w_i x_i < T), \end{cases} \qquad\text{với } b = -T.$$
                </li>
                <li><strong>Mẹo nhớ nhanh để đặt trọng số cho $x_i \in \{0,1\}$:</strong> Muốn kích hoạt ($y=1$) khi đủ $k$ đầu vào bật, đặt trọng số dương $w_i = +1$ (hoặc âm $w_i = -1$ nếu muốn ép đầu vào phải bằng $0$), rồi đặt ngưỡng $T$ nằm lọt giữa giá trị đạt và không đạt (thường chọn số bán nguyên $\pm 0.5, \pm 1.5$).</li>
              </ul>
              <table class="compact-table" style="font-size:7.8pt; margin-top:1px;">
                <thead>
                  <tr>
                    <th style="width:15%;">Cổng</th>
                    <th style="width:27%;">Bảng chân trị ($y=1$ khi)</th>
                    <th style="width:28%;">Trọng số &amp; Bias mẫu</th>
                    <th style="width:30%;">Điều kiện kiểm tra $z \ge 0$</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong><code>NOT</code></strong></td>
                    <td>$x_1 = 0$</td>
                    <td>$w_1 = -1,\; b = +0.5$</td>
                    <td>$-x_1 + 0.5 \ge 0 \iff x_1 = 0$</td>
                  </tr>
                  <tr>
                    <td><strong><code>AND</code></strong></td>
                    <td>$(1, 1)$</td>
                    <td>$w_1 = 1,\; w_2 = 1,\; b = -1.5$</td>
                    <td>$x_1 + x_2 - 1.5 \ge 0 \iff x_1 + x_2 \ge 1.5$</td>
                  </tr>
                  <tr>
                    <td><strong><code>OR</code></strong></td>
                    <td>$(0,1),(1,0),(1,1)$</td>
                    <td>$w_1 = 1,\; w_2 = 1,\; b = -0.5$</td>
                    <td>$x_1 + x_2 - 0.5 \ge 0 \iff x_1 + x_2 \ge 0.5$</td>
                  </tr>
                  <tr>
                    <td><strong><code>NAND</code></strong></td>
                    <td>$(0,0),(0,1),(1,0)$</td>
                    <td>$w_1 = -1,\; w_2 = -1,\; b = +1.5$</td>
                    <td>$-x_1 - x_2 + 1.5 \ge 0 \iff x_1 + x_2 \le 1.5$</td>
                  </tr>
                  <tr>
                    <td><strong><code>NOR</code></strong></td>
                    <td>$(0, 0)$</td>
                    <td>$w_1 = -1,\; w_2 = -1,\; b = +0.5$</td>
                    <td>$-x_1 - x_2 + 0.5 \ge 0 \iff x_1 + x_2 \le 0.5$</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div class="card" style="flex:1;">
              <h3>1.2. Giải chi tiết Mạng MLP 2 Lớp cho <code>XOR</code> và <code>XNOR</code> (Slide 25–35)</h3>
              <ul>
                <li><strong>Bất lực của 1 tầng:</strong> Vì $(0,1),(1,0)$ và $(0,0),(1,1)$ nằm chéo nhau, không có đường thẳng đơn nào tách được. Ta dùng <strong>mạng 2 lớp ($2 \to 2 \to 1$)</strong> bằng cách phân rã biểu thức logic:
                  $$\mathrm{XOR}(x_1,x_2) = (x_1 \lor x_2) \land \neg(x_1 \land x_2) = \mathrm{AND}\big(\underbrace{\mathrm{OR}(x_1,x_2)}_{h_1},\; \underbrace{\mathrm{NAND}(x_1,x_2)}_{h_2}\big)$$
                </li>
                <li><strong>Xây dựng tường minh từng nơ-ron cho <code>XOR</code>:</strong>
                  <br/>• Nơ-ron ẩn $h_1$: $h_1 = \Theta(x_1 + x_2 - 0.5)$ &nbsp;|&nbsp; Nơ-ron ẩn $h_2$: $h_2 = \Theta(-x_1 - x_2 + 1.5)$
                  <br/>• Nơ-ron đầu ra $y$: $y = \Theta(h_1 + h_2 - 1.5)$
                </li>
              </ul>
              <table class="compact-table" style="font-size:7.7pt;">
                <thead>
                  <tr>
                    <th>$(x_1, x_2)$</th>
                    <th>$h_1 = \mathrm{OR}(x_1,x_2)$</th>
                    <th>$h_2 = \mathrm{NAND}(x_1,x_2)$</th>
                    <th>$z_{\text{out}} = h_1 + h_2 - 1.5$</th>
                    <th><code>XOR</code> ($y$)</th>
                    <th><code>XNOR</code> ($\bar{y}$)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>$(0, 0)$</td>
                    <td>$\Theta(-0.5) = 0$</td>
                    <td>$\Theta(+1.5) = 1$</td>
                    <td>$0 + 1 - 1.5 = -0.5 &lt; 0$</td>
                    <td><strong>$0$</strong></td>
                    <td><strong>$1$</strong></td>
                  </tr>
                  <tr>
                    <td>$(0, 1)$</td>
                    <td>$\Theta(+0.5) = 1$</td>
                    <td>$\Theta(+0.5) = 1$</td>
                    <td>$1 + 1 - 1.5 = +0.5 \ge 0$</td>
                    <td><strong>$1$</strong></td>
                    <td><strong>$0$</strong></td>
                  </tr>
                  <tr>
                    <td>$(1, 0)$</td>
                    <td>$\Theta(+0.5) = 1$</td>
                    <td>$\Theta(+0.5) = 1$</td>
                    <td>$1 + 1 - 1.5 = +0.5 \ge 0$</td>
                    <td><strong>$1$</strong></td>
                    <td><strong>$0$</strong></td>
                  </tr>
                  <tr>
                    <td>$(1, 1)$</td>
                    <td>$\Theta(+1.5) = 1$</td>
                    <td>$\Theta(-0.5) = 0$</td>
                    <td>$1 + 0 - 1.5 = -0.5 &lt; 0$</td>
                    <td><strong>$0$</strong></td>
                    <td><strong>$1$</strong></td>
                  </tr>
                </tbody>
              </table>
              <ul>
                <li><strong>Cách dựng nhanh <code>XNOR</code> (bằng nhau = 1):</strong> (1) Giữ nguyên $h_1, h_2$ trên và đổi tầng ra thành <code>NAND</code>: $y_{\text{XNOR}} = \Theta(-h_1 - h_2 + 1.5)$; hoặc (2) Dùng dạng DNF: $h_1 = \mathrm{AND}(x_1,x_2),\; h_2 = \mathrm{NOR}(x_1,x_2),\; y = \mathrm{OR}(h_1,h_2) = \Theta(h_1+h_2-0.5)$.</li>
              </ul>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:5px;">
            <figure class="slide-fig">
              <img src="assets/slides/s14_nn_rep_p010.png" alt="Slide 10: Mô hình Threshold Unit và liên hệ giữa bias b và ngưỡng T" style="max-height:46mm;" />
              <figcaption>Slide 10: Mô hình Threshold Unit — đầu ra $y = 1$ khi hàm affine $z = \sum_i w_i x_i + b \ge 0$, với độ chệch $b = -T$ (âm của ngưỡng $T$).</figcaption>
            </figure>

            <div class="slide-fig" style="padding:4px 6px;">
              <svg viewBox="0 0 360 124" width="100%" style="max-height:38mm; background:#ffffff; border-radius:4px;">
                <!-- Left: 2-2-1 XOR MLP -->
                <text x="92" y="12" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1e293b">Kiến trúc Mạng XOR (2 → 2 → 1)</text>
                <!-- Inputs -->
                <circle cx="26" cy="40" r="11" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.3"/>
                <text x="26" y="43" text-anchor="middle" font-size="9" font-weight="700" fill="#1e3a8a">x₁</text>
                <circle cx="26" cy="94" r="11" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.3"/>
                <text x="26" y="97" text-anchor="middle" font-size="9" font-weight="700" fill="#1e3a8a">x₂</text>
                <!-- Hidden -->
                <circle cx="102" cy="40" r="12" fill="#ecfdf5" stroke="#0f766e" stroke-width="1.4"/>
                <text x="102" y="39" text-anchor="middle" font-size="8" font-weight="700" fill="#065f46">h₁</text>
                <text x="102" y="48" text-anchor="middle" font-size="6.5" fill="#0f766e">OR</text>
                <text x="102" y="24" text-anchor="middle" font-size="7" font-weight="700" fill="#0f766e">b = -0.5</text>

                <circle cx="102" cy="94" r="12" fill="#ecfdf5" stroke="#0f766e" stroke-width="1.4"/>
                <text x="102" y="93" text-anchor="middle" font-size="8" font-weight="700" fill="#065f46">h₂</text>
                <text x="102" y="102" text-anchor="middle" font-size="6.5" fill="#0f766e">NAND</text>
                <text x="102" y="116" text-anchor="middle" font-size="7" font-weight="700" fill="#0f766e">b = +1.5</text>

                <!-- Output -->
                <circle cx="174" cy="67" r="12" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
                <text x="174" y="66" text-anchor="middle" font-size="8.5" font-weight="700" fill="#92400e">y</text>
                <text x="174" y="75" text-anchor="middle" font-size="6.5" fill="#b45309">AND</text>
                <text x="174" y="90" text-anchor="middle" font-size="7" font-weight="700" fill="#b45309">b = -1.5</text>

                <!-- Edges Input -> Hidden -->
                <line x1="37" y1="40" x2="90" y2="40" stroke="#475569" stroke-width="1.1"/>
                <text x="61" y="36" text-anchor="middle" font-size="7" fill="#1d4ed8">+1</text>
                <line x1="36" y1="46" x2="91" y2="88" stroke="#94a3b8" stroke-width="1.1" stroke-dasharray="3,2"/>
                <text x="51" y="76" text-anchor="middle" font-size="7" fill="#dc2626">-1</text>
                <line x1="36" y1="88" x2="91" y2="46" stroke="#475569" stroke-width="1.1"/>
                <text x="51" y="60" text-anchor="middle" font-size="7" fill="#1d4ed8">+1</text>
                <line x1="37" y1="94" x2="90" y2="94" stroke="#94a3b8" stroke-width="1.1" stroke-dasharray="3,2"/>
                <text x="61" y="103" text-anchor="middle" font-size="7" fill="#dc2626">-1</text>

                <!-- Edges Hidden -> Output -->
                <line x1="114" y1="43" x2="162" y2="63" stroke="#d97706" stroke-width="1.2"/>
                <text x="142" y="49" text-anchor="middle" font-size="7" font-weight="700" fill="#b45309">+1</text>
                <line x1="114" y1="91" x2="162" y2="71" stroke="#d97706" stroke-width="1.2"/>
                <text x="142" y="88" text-anchor="middle" font-size="7" font-weight="700" fill="#b45309">+1</text>

                <!-- Divider -->
                <line x1="205" y1="10" x2="205" y2="116" stroke="#e2e8f0" stroke-width="1.2"/>

                <!-- Right: Hidden Feature Space (h1, h2) -->
                <text x="282" y="12" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1e293b">Không gian ẩn (h₁, h₂)</text>
                <line x1="232" y1="98" x2="338" y2="98" stroke="#64748b" stroke-width="1.1"/>
                <line x1="232" y1="98" x2="232" y2="22" stroke="#64748b" stroke-width="1.1"/>
                <text x="344" y="101" font-size="8" font-weight="700" fill="#334155">h₁</text>
                <text x="228" y="20" font-size="8" font-weight="700" fill="#334155">h₂</text>
                <!-- Grid box -->
                <rect x="232" y="36" width="66" height="62" fill="none" stroke="#cbd5e1" stroke-dasharray="2,2"/>
                <!-- Separating line h1 + h2 = 1.5 -->
                <line x1="255" y1="24" x2="322" y2="85" stroke="#d97706" stroke-width="1.6"/>
                <text x="319" y="47" font-size="7" font-weight="700" fill="#b45309">h₁+h₂=1.5</text>
                <!-- Points -->
                <circle cx="232" cy="36" r="4.5" fill="#ef4444"/>
                <text x="218" y="34" font-size="6.8" fill="#991b1b">(0,0)→(0,1)</text>
                <circle cx="298" cy="98" r="4.5" fill="#ef4444"/>
                <text x="292" y="111" font-size="6.8" fill="#991b1b">(1,1)→(1,0)</text>
                <circle cx="298" cy="36" r="5" fill="#10b981"/>
                <text x="303" y="31" font-size="6.8" font-weight="700" fill="#065f46">(0,1),(1,0)→(1,1)</text>
              </svg>
              <figcaption>Sơ đồ mạng <code>XOR</code> 2 lớp và phép "gập không gian": lớp ẩn biến 2 điểm $(0,1),(1,0)$ chập vào cùng góc $(1,1)$ để lớp ra cắt bằng 1 đường thẳng.</figcaption>
            </div>

            <div class="callout callout-intuition" style="flex:1;">
              <span class="callout-title">💡 Giải thích "Dành cho người học chậm": Bản chất Lớp ẩn = Tạo Đặc trưng Mới</span>
              Hãy tưởng tượng bạn vẽ 2 đường thẳng song song lên tờ giấy $(x_1, x_2)$: đường $h_1$ giữ lại mọi thứ phía trên $(0,0)$, đường $h_2$ giữ lại mọi thứ phía dưới $(1,1)$. Đầu ra <code>AND</code> chỉ việc lấy <strong>phần kẹp giữa 2 đường thẳng</strong> đó — chính là vùng chứa $(0,1)$ và $(1,0)$! Nhờ vậy, chỉ cần 1 lớp ẩn, mạng biến bài toán <em>phi tuyến</em> thành <em>tách tuyến tính</em>.
            </div>
          </div>
        </div>
      `
    },
    {
      title: "2. Biểu diễn Hàm Boolean Tổng quát (DNF), Giới hạn 2^(N-1) & Đếm Tham số FC",
      slideRange: "Slide 36–75 · Trọng tâm Câu 23, 38–40",
      html: String.raw`
        <div class="grid-60-40">
          <div style="display:flex; flex-direction:column; gap:5px;">
            <div class="card">
              <h3>2.1. Định lý Hàm Boolean Phổ quát (1-Hidden-Layer MLP &amp; Dạng Chuẩn Tuyển DNF — Slide 45)</h3>
              <ul>
                <li><strong>Mọi bảng chân trị đều viết được thành DNF (Disjunctive Normal Form):</strong> Chọn toàn bộ các dòng có đầu ra $Y = 1$. Mỗi dòng tạo thành một <em>tích sơ cấp (minterm — cổng <code>AND</code>)</em>, rồi nối tất cả bằng phép <em>tổng (cổng <code>OR</code>)</em>:
                  $$Y = \bigvee_{m:\, Y(m)=1} \left(\bigwedge_{i=1}^{N} \tilde{X}_i^{(m)}\right), \qquad \text{với } \tilde{X}_i^{(m)} = \begin{cases} X_i & \text{nếu bit } i = 1, \\ \bar{X}_i & \text{nếu bit } i = 0. \end{cases}$$
                </li>
                <li><strong>Công thức dựng mạng 1 lớp ẩn tổng quát cho mọi hàm Boolean $N$ biến:</strong>
                  <br/>• <strong>Lớp ẩn (các nơ-ron <code>AND</code>):</strong> Với mỗi dòng $m$ có $Y=1$ (giả sử có $k_m$ bit bằng $1$ và $N-k_m$ bit bằng $0$), tạo 1 nơ-ron ẩn với trọng số $w_i = +1$ nếu bit $i=1$, $w_i = -1$ nếu bit $i=0$, và bias:
                    $$b_m = -\big(k_m - 0.5\big) = -k_m + 0.5.$$
                    Khi đó chỉ duy nhất vector đầu vào khớp đúng $N$ bit của dòng $m$ mới cho tổng $z_m = k_m - (k_m - 0.5) = +0.5 \ge 0 \implies h_m = 1$; sai dù chỉ 1 bit sẽ bị tụt tổng đi ít nhất $1$ đơn vị ($z_m \le -0.5 &lt; 0 \implies h_m = 0$).
                  <br/>• <strong>Lớp đầu ra (1 nơ-ron <code>OR</code>):</strong> Nối tất cả $M$ nơ-ron ẩn với $w_j = +1$ và $b_{\text{out}} = -0.5$. Chỉ cần có đúng 1 minterm bật là $Y = 1$.
                </li>
                <li><strong>Kết luận:</strong> <em>Mạng MLP có đúng 1 lớp ẩn (2 lớp trọng số) là một Bộ biểu diễn Hàm Boolean Phổ quát (Universal Boolean Function)!</em></li>
              </ul>
            </div>

            <div class="card">
              <h3>2.2. Số Nơ-ron Ẩn Tối đa ($2^{N-1}$) &amp; Đánh đổi Chiều sâu vs Chiều rộng (Depth vs Width)</h3>
              <ul>
                <li><strong>Cận trên cho mạng 1 lớp ẩn:</strong> Bảng chân trị $N$ biến có $2^N$ dòng. Nếu số dòng $Y=1$ nhiều hơn $2^{N-1}$ (tức số dòng $Y=0$ ít hơn $2^{N-1}$), ta chỉ cần dựng minterm cho các dòng $Y=0$ rồi đổi tầng ra thành cổng <code>NOR</code> ($w_j = -1,\; b_{\text{out}} = +0.5$). Vậy trường hợp xấu nhất (như hàm <strong>Parity / XOR $N$ biến</strong> có đúng $2^{N-1}$ dòng $Y=1$ không rút gọn được) cần tối đa <strong>$2^{N-1}$ nơ-ron ẩn</strong> — bùng nổ hàm mũ $\mathcal{O}(2^N)$!</li>
                <li><strong>Sức mạnh của Mạng Sâu (Deep vs Shallow):</strong> Cũng hàm Parity $N$ biến đó, nếu chia thành cây nhị phân gồm $N-1$ cổng <code>XOR</code> 2 đầu vào (mỗi cổng tốn 3 nơ-ron, sâu $\mathcal{O}(\log N)$ lớp), ta chỉ cần <strong>$\mathcal{O}(N)$ nơ-ron</strong> thay vì $\mathcal{O}(2^N)$! Chiều sâu giúp <em>tái sử dụng</em> các biểu diễn trung gian.</li>
              </ul>
            </div>

            <div class="card" style="flex:1;">
              <h3>2.3. Công thức Đếm Tham số Mạng Fully-Connected (FC / MLP)</h3>
              <div class="formula-box">
                $$\text{Chuỗi kích thước } n_0 \to n_1 \to \dots \to n_L:\qquad P_{\text{tổng}} = \sum_{l=1}^{L} \big(\underbrace{n_{l-1} \times n_l}_{\text{Weights } W^{[l]}} + \underbrace{n_l}_{\text{Biases } \mathbf{b}^{[l]}}\big) = \sum_{l=1}^{L} (n_{l-1} + 1)\cdot n_l$$
              </div>
              <ul>
                <li><strong>Mẹo tránh bẫy đề thi:</strong> (1) Đầu vào ảnh $H\times W\times C$ phải duỗi thành $n_0 = H\cdot W\cdot C$; (2) Lớp đầu vào $n_0$ <em>không có bias</em>; (3) Đọc kỹ xem đề có câu "không dùng bias" hay không trước khi cộng $+n_l$.</li>
              </ul>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:5px;">
            <figure class="slide-fig">
              <img src="assets/slides/s14_nn_rep_p045.png" alt="Slide 45: Chuyển bảng chân trị 5 biến thành biểu thức DNF và mạng MLP 1 lớp ẩn" style="max-height:54mm;" />
              <figcaption>Slide 45: Bảng chân trị 5 biến $X_1\dots X_5$ có 6 dòng $Y=1$ &rarr; viết thành DNF 6 minterm &rarr; dựng mạng 1 lớp ẩn gồm 6 nơ-ron <code>AND</code> và 1 nơ-ron ra <code>OR</code>.</figcaption>
            </figure>

            <div class="callout callout-intuition">
              <span class="callout-title">💡 Giải thích "Dành cho người học chậm": Công thức nhớ nhanh $b_m = -k_m + 0.5$</span>
              Ví dụ cần nhận diện đúng mẫu bit $10110$ (trong slide 45 là $X_1 \bar{X}_2 X_3 X_4 \bar{X}_5$). Bạn thưởng $+1$ cho những bit muốn bằng $1$ (ở đây là $X_1, X_3, X_4$, có $k_m=3$ bit) và phạt $-1$ cho những bit muốn bằng $0$ ($X_2, X_5$). Điểm tối đa chỉ đạt $+3$ khi cả 3 bit dương đều là $1$ VÀ 2 bit âm đều là $0$. Chỉ cần trừ đi $2.5$ ($b = -3 + 0.5 = -2.5$) là lọc trúng phóc duy nhất 1 dòng đó!
            </div>

            <div class="callout callout-exam" style="flex:1;">
              <span class="callout-title">🎯 Giải mẫu Đề thi — Đếm tham số (Câu 23) &amp; Thiết kế Minterm</span>
              <ul style="padding-left:14px; font-size:8.1pt; line-height:1.38;">
                <li><strong>Bài mẫu 1 (Câu 23 — CIFAR-10):</strong> Ảnh $32\times 32\times 3$, 2 lớp ẩn $20, 10$, đầu ra $10$ lớp (có bias):
                  <br/>• $n_0 = 32\times 32\times 3 = 3072$. Chuỗi: $3072 \to 20 \to 10 \to 10$.
                  <br/>• $P_1 = (3072+1)\cdot 20 = 61\,460$;&nbsp; $P_2 = (20+1)\cdot 10 = 210$;&nbsp; $P_3 = (10+1)\cdot 10 = 110$.
                  <br/>• <strong>Tổng = $61\,460 + 210 + 110 = \mathbf{61\,780}$</strong> (bẫy quên bias ra $61\,740$).</li>
                <li><strong>Bài mẫu 2 (Dựng nơ-ron cho $\bar{X}_1 X_2 \bar{X}_3 X_4$):</strong> Đặt $\mathbf{w} = [-1, +1, -1, +1]^\top$. Số biến khẳng định $k_m = 2$ ($X_2, X_4$) $\implies b = -2 + 0.5 = \mathbf{-1.5}$. Thay $(0,1,0,1)$ được $z = +0.5 \ge 0$ (bật $1$).</li>
              </ul>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "3. Hình học Vùng Quyết định (Đa giác Lồi/Không Lồi) & Định lý Xấp xỉ Phổ quát (UAT)",
      slideRange: "Slide 76–163",
      html: String.raw`
        <div class="grid-60-40">
          <div style="display:flex; flex-direction:column; gap:5px;">
            <div class="card">
              <h3>3.1. Phân tích Hình học Vùng Quyết định qua Số Tầng Mạng (Slide 80–145)</h3>
              <table class="compact-table" style="font-size:7.8pt;">
                <thead>
                  <tr>
                    <th style="width:19%;">Số tầng trọng số</th>
                    <th style="width:36%;">Hình dạng Vùng quyết định</th>
                    <th style="width:45%;">Cơ chế Toán học &amp; Vai trò từng lớp</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>1 tầng</strong><br/>(0 lớp ẩn)</td>
                    <td><strong>Nửa không gian</strong> (1 siêu phẳng)</td>
                    <td>1 nơ-ron $\Theta(\mathbf{w}^\top\mathbf{x}+b)$ cắt $\mathbb{R}^d$ làm 2 nửa lồi bởi 1 siêu phẳng.</td>
                  </tr>
                  <tr>
                    <td><strong>2 tầng</strong><br/>(1 lớp ẩn)</td>
                    <td><strong>Đa giác / Khối lồi</strong> $K$ cạnh<br/>(Lục giác Slide 95)</td>
                    <td>Lớp ẩn gồm $K$ nơ-ron định nghĩa $K$ nửa mặt phẳng hướng vào trong; lớp ra làm cổng <code>AND</code> ngưỡng $\sum_{i=1}^K y_i \ge K \iff b = -(K-0.5)$.</td>
                  </tr>
                  <tr>
                    <td><strong>3 tầng</strong><br/>(2 lớp ẩn)</td>
                    <td><strong>Hình Không lồi / Nhiều đảo rời rạc / Có lỗ thủng</strong></td>
                    <td><strong>Lớp 1:</strong> tạo các đường biên thẳng; <strong>Lớp 2:</strong> dùng <code>AND</code> khép từng đa giác lồi con; <strong>Lớp ra:</strong> dùng <code>OR</code> hợp nhiều đa giác lồi thành hình tùy ý!</td>
                  </tr>
                </tbody>
              </table>
              <ul>
                <li><strong>Điều kiện Đủ Kiến trúc (Sufficiency — Slide 140):</strong> Mỗi nơ-ron ngưỡng ở lớp ẩn 1 chỉ vẽ được tối đa <strong>1 đường biên thẳng</strong>. Do đó, muốn tái tạo chính xác một hoa văn hay vùng quyết định có $B$ đoạn biên tuyến tính độc lập (như lưới caro chéo $16$ đường biên ở Slide 140), lớp ẩn 1 bắt buộc phải có <strong>ít nhất $B$ nơ-ron</strong> (thiếu dù 1 nơ-ron sẽ không cắt đủ đường biên).</li>
              </ul>
            </div>

            <div class="card" style="flex:1;">
              <h3>3.2. Định lý Xấp xỉ Phổ quát (Universal Approximation Theorem — UAT)</h3>
              <div class="formula-box">
                $$\textbf{Cybenko (1989) / Hornik (1991):}\quad \forall\, f \in C(K),\; \forall\, \varepsilon > 0,\; \exists\, M \in \mathbb{N},\; \mathbf{w}_j, b_j, \alpha_j:\;\; \sup_{\mathbf{x}\in K} \left| \sum_{j=1}^{M} \alpha_j\, \sigma(\mathbf{w}_j^\top\mathbf{x} + b_j) - f(\mathbf{x}) \right| < \varepsilon$$
              </div>
              <ul>
                <li><strong>Ý nghĩa chuẩn xác:</strong> Một mạng MLP chỉ cần <strong>1 lớp ẩn</strong> với số lượng nơ-ron hữu hạn $M$ và hàm kích hoạt phi tuyến (không phải đa thức, như Sigmoid, Tanh, ReLU) có thể <strong>xấp xỉ mọi hàm liên tục</strong> $f$ trên tập đóng bị chặn (compact) $K \subset \mathbb{R}^d$ với độ chính xác tùy ý $\varepsilon &gt; 0$.</li>
                <li><strong>Cơ chế trực quan — Dựng cột xung hộp (Bump Function):</strong> Trong 1D, ghép 2 nơ-ron Sigmoid ngược dấu dịch sát nhau tại $[a, b]$: $h(x) = \sigma(s(x-a)) - \sigma(s(x-b))$ với độ dốc $s$ rất lớn sẽ tạo ra <strong>1 xung chữ nhật cao $1$ trên $[a,b]$</strong>. Nhân hệ số $\alpha_j$ và cộng nhiều xung hộp kề nhau sẽ xấp xỉ mượt mọi đường cong liên tục (tương tự tổng diện tích Riemann!). Với ReLU, 1 xung tam giác/hình thang cũng tạo từ tổ hợp tuyến tính của 3–4 nơ-ron ReLU.</li>
                <li><strong>3 Giới hạn Thực tiễn (Tại sao thực tế vẫn dùng Deep Learning thay vì mạng 1 lớp ẩn?):</strong>
                  <br/>1. <em>Tồn tại $\neq$ Học được:</em> UAT khẳng định bộ trọng số có tồn tại, nhưng không đảm bảo Gradient Descent sẽ tìm thấy tối ưu toàn cục.
                  <br/>2. <em>Bùng nổ tham số (Curse of Dimensionality):</em> Để xấp xỉ sai số $\varepsilon$ trong không gian $d$ chiều, mạng nông 1 lớp có thể đòi hỏi $M = \mathcal{O}(\varepsilon^{-d})$ nơ-ron!
                  <br/>3. <em>Khả năng tổng quát hóa:</em> Mạng sâu (nhiều lớp ẩn hẹp) phân cấp đặc trưng tự nhiên, cần ít tham số hơn theo cấp số nhân và tránh học vẹt tốt hơn mạng nông siêu rộng.</li>
              </ul>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:5px;">
            <figure class="slide-fig">
              <img src="assets/slides/s14_nn_rep_p095.png" alt="Slide 95: Ghép lục giác lồi từ 6 nơ-ron ngưỡng và đồ thị 3D" style="max-height:42mm;" />
              <figcaption>Slide 95: 6 nơ-ron lớp ẩn tạo 6 nửa mặt phẳng; nơ-ron ra tính $\sum_{i=1}^6 y_i \ge 6$ để cắt đúng phần giao (lục giác lồi mức 6 màu đỏ).</figcaption>
            </figure>

            <figure class="slide-fig">
              <img src="assets/slides/s14_nn_rep_p140.png" alt="Slide 140: Điều kiện đủ số lượng nơ-ron lớp đầu tiên (16 vs 8 nơ-ron)" style="max-height:42mm;" />
              <figcaption>Slide 140: Hoa văn caro chéo có 16 đường biên &rarr; cần $\ge 16$ nơ-ron lớp 1 để biểu diễn chính xác; mạng chỉ có 8 nơ-ron chỉ vẽ được 8 đường.</figcaption>
            </figure>

            <div class="callout callout-intuition" style="flex:1;">
              <span class="callout-title">💡 Tóm tắt Sư phạm "Dành cho người học chậm": Nhớ 3 Hình ảnh Cốt lõi</span>
              <ul style="padding-left:14px; font-size:8pt; line-height:1.35;">
                <li><strong>Mạng 3 tầng là "Bộ Xếp Hình":</strong> Tầng 1 = <em>dao cắt thẳng</em> (vạch biên); Tầng 2 = <em>khuôn ép lồi</em> (<code>AND</code> ghép biên thành đa giác lồi); Tầng 3 = <em>keo dán</em> (<code>OR</code> ghép nhiều mảnh lồi thành mọi hình thù kỳ dị).</li>
                <li><strong>UAT là "Xếp Gạch Chữ Nhật":</strong> Chỉ 1 lớp ẩn ghép các viên gạch xung hộp lại vẫn mô phỏng được mọi ngọn núi liên tục, nhưng nếu ngọn núi nằm trong không gian nhiều chiều thì số viên gạch tăng khủng khiếp — nên mới cần mạng Sâu!</li>
              </ul>
            </div>
          </div>
        </div>
      `
    }
  ]
});
