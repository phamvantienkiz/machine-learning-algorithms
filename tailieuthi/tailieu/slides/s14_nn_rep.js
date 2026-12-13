window.ML_MODULES.push({
  id: "s14_nn_rep",
  order: 14,
  code: "MOD 14 · NN REP",
  title: "Neural Network Representation (Biểu diễn Hàm Boolean, UAT & Mạng Sâu)",
  sourceFile: "Neural Network Representation.pdf",
  examRef: "Câu 23, 38 (–40)",
  sheets: [
    {
      title: "1. Threshold Unit, Cổng Logic Cơ bản & Mạng MLP 2 Lớp cho XOR / XNOR",
      slideRange: "Slide 1–35 · Trọng tâm Câu 38–40",
      html: String.raw`
        <div class="grid-55-45">
          <div style="display:flex; flex-direction:column; gap:5px;">
            <div class="card">
              <h3>1.1. Threshold Unit &amp; 5 Cổng Logic Cơ bản (Slide 10–24)</h3>
              <ul>
                <li><strong>Nơ-ron ngưỡng (Threshold Unit):</strong> Tính $z = \sum_{i=1}^N w_i x_i + b = \mathbf{w}^\top \mathbf{x} + b$, rồi qua hàm bước:
                  $$y = \Theta(z) = \begin{cases} 1 & \text{nếu } z \ge 0 \;\;(\iff \sum_i w_i x_i \ge T), \\ 0 & \text{nếu } z &lt; 0 \;\;(\iff \sum_i w_i x_i &lt; T), \end{cases} \qquad\text{với } b = -T.$$
                </li>
                <li><strong>Mẹo nhớ nhanh ($x_i \in \{0,1\}$):</strong> Đặt $w_i = +1$ cho bit muốn bật, $w_i = -1$ cho bit muốn tắt, rồi chọn $T$ là số bán nguyên ($\pm 0.5, \pm 1.5$) lọt giữa mức đạt và không đạt.</li>
              </ul>
              <table class="compact-table">
                <thead>
                  <tr>
                    <th style="width:14%;">Cổng</th>
                    <th style="width:27%;">Bảng chân trị ($y=1$ khi)</th>
                    <th style="width:29%;">Trọng số &amp; Bias mẫu</th>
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
                    <td>$x_1 + x_2 - 1.5 \ge 0$</td>
                  </tr>
                  <tr>
                    <td><strong><code>OR</code></strong></td>
                    <td>$(0,1),(1,0),(1,1)$</td>
                    <td>$w_1 = 1,\; w_2 = 1,\; b = -0.5$</td>
                    <td>$x_1 + x_2 - 0.5 \ge 0$</td>
                  </tr>
                  <tr>
                    <td><strong><code>NAND</code></strong></td>
                    <td>$(0,0),(0,1),(1,0)$</td>
                    <td>$w_1 = -1,\; w_2 = -1,\; b = +1.5$</td>
                    <td>$-x_1 - x_2 + 1.5 \ge 0$</td>
                  </tr>
                  <tr>
                    <td><strong><code>NOR</code></strong></td>
                    <td>$(0, 0)$</td>
                    <td>$w_1 = -1,\; w_2 = -1,\; b = +0.5$</td>
                    <td>$-x_1 - x_2 + 0.5 \ge 0$</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div class="card" style="flex:1;">
              <h3>1.2. Mạng MLP 2 Lớp cho <code>XOR</code> và <code>XNOR</code> (Slide 25–35)</h3>
              <p>$\mathrm{XOR}(x_1,x_2) = (x_1 \lor x_2) \land \neg(x_1 \land x_2) = \mathrm{AND}\big(\underbrace{\mathrm{OR}(x_1,x_2)}_{h_1},\; \underbrace{\mathrm{NAND}(x_1,x_2)}_{h_2}\big)$, với $h_1 = \Theta(x_1 + x_2 - 0.5)$, $h_2 = \Theta(-x_1 - x_2 + 1.5)$, $y = \Theta(h_1 + h_2 - 1.5)$.</p>
              <table class="compact-table">
                <thead>
                  <tr>
                    <th>$(x_1, x_2)$</th>
                    <th>$h_1 = \mathrm{OR}$</th>
                    <th>$h_2 = \mathrm{NAND}$</th>
                    <th>$z_{\text{out}} = h_1 + h_2 - 1.5$</th>
                    <th><code>XOR</code></th>
                    <th><code>XNOR</code></th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>$(0, 0)$</td><td>$\Theta(-0.5) = 0$</td><td>$\Theta(+1.5) = 1$</td><td>$-0.5 &lt; 0$</td><td><strong>$0$</strong></td><td><strong>$1$</strong></td></tr>
                  <tr><td>$(0, 1)$</td><td>$\Theta(+0.5) = 1$</td><td>$\Theta(+0.5) = 1$</td><td>$+0.5 \ge 0$</td><td><strong>$1$</strong></td><td><strong>$0$</strong></td></tr>
                  <tr><td>$(1, 0)$</td><td>$\Theta(+0.5) = 1$</td><td>$\Theta(+0.5) = 1$</td><td>$+0.5 \ge 0$</td><td><strong>$1$</strong></td><td><strong>$0$</strong></td></tr>
                  <tr><td>$(1, 1)$</td><td>$\Theta(+1.5) = 1$</td><td>$\Theta(-0.5) = 0$</td><td>$-0.5 &lt; 0$</td><td><strong>$0$</strong></td><td><strong>$1$</strong></td></tr>
                </tbody>
              </table>
              <p><strong>Dựng nhanh <code>XNOR</code>:</strong> Đổi tầng ra thành <code>NAND</code>: $y_{\text{XNOR}} = \Theta(-h_1 - h_2 + 1.5)$; hoặc DNF: $h_1 = \mathrm{AND},\; h_2 = \mathrm{NOR},\; y = \mathrm{OR}(h_1,h_2)$.</p>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:5px;">
            <figure class="slide-fig">
              <img src="assets/slides/s14_nn_rep_p010.png" alt="Slide 10: Mô hình Threshold Unit và liên hệ giữa bias b và ngưỡng T" style="max-height:78mm;" />
              <figcaption>Slide 10: Mô hình Threshold Unit — đầu ra $y = 1$ khi $z = \sum_i w_i x_i + b \ge 0$, với $b = -T$.</figcaption>
            </figure>

            <figure class="slide-fig" style="padding:4px 6px;">
              <svg viewBox="0 0 360 124" width="100%" style="max-height:44mm; background:#ffffff; border-radius:4px;">
                <text x="92" y="12" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1e293b">Kiến trúc Mạng XOR (2 → 2 → 1)</text>
                <circle cx="26" cy="40" r="11" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.3"/>
                <text x="26" y="43" text-anchor="middle" font-size="9" font-weight="700" fill="#1e3a8a">x₁</text>
                <circle cx="26" cy="94" r="11" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.3"/>
                <text x="26" y="97" text-anchor="middle" font-size="9" font-weight="700" fill="#1e3a8a">x₂</text>
                <circle cx="102" cy="40" r="12" fill="#ecfdf5" stroke="#0f766e" stroke-width="1.4"/>
                <text x="102" y="39" text-anchor="middle" font-size="8" font-weight="700" fill="#065f46">h₁</text>
                <text x="102" y="48" text-anchor="middle" font-size="6.5" fill="#0f766e">OR</text>
                <text x="102" y="24" text-anchor="middle" font-size="7" font-weight="700" fill="#0f766e">b = -0.5</text>
                <circle cx="102" cy="94" r="12" fill="#ecfdf5" stroke="#0f766e" stroke-width="1.4"/>
                <text x="102" y="93" text-anchor="middle" font-size="8" font-weight="700" fill="#065f46">h₂</text>
                <text x="102" y="102" text-anchor="middle" font-size="6.5" fill="#0f766e">NAND</text>
                <text x="102" y="116" text-anchor="middle" font-size="7" font-weight="700" fill="#0f766e">b = +1.5</text>
                <circle cx="174" cy="67" r="12" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
                <text x="174" y="66" text-anchor="middle" font-size="8.5" font-weight="700" fill="#92400e">y</text>
                <text x="174" y="75" text-anchor="middle" font-size="6.5" fill="#b45309">AND</text>
                <text x="174" y="90" text-anchor="middle" font-size="7" font-weight="700" fill="#b45309">b = -1.5</text>
                <line x1="37" y1="40" x2="90" y2="40" stroke="#475569" stroke-width="1.1"/>
                <text x="61" y="36" text-anchor="middle" font-size="7" fill="#1d4ed8">+1</text>
                <line x1="36" y1="46" x2="91" y2="88" stroke="#94a3b8" stroke-width="1.1" stroke-dasharray="3,2"/>
                <text x="51" y="76" text-anchor="middle" font-size="7" fill="#dc2626">-1</text>
                <line x1="36" y1="88" x2="91" y2="46" stroke="#475569" stroke-width="1.1"/>
                <text x="51" y="60" text-anchor="middle" font-size="7" fill="#1d4ed8">+1</text>
                <line x1="37" y1="94" x2="90" y2="94" stroke="#94a3b8" stroke-width="1.1" stroke-dasharray="3,2"/>
                <text x="61" y="103" text-anchor="middle" font-size="7" fill="#dc2626">-1</text>
                <line x1="114" y1="43" x2="162" y2="63" stroke="#d97706" stroke-width="1.2"/>
                <text x="142" y="49" text-anchor="middle" font-size="7" font-weight="700" fill="#b45309">+1</text>
                <line x1="114" y1="91" x2="162" y2="71" stroke="#d97706" stroke-width="1.2"/>
                <text x="142" y="88" text-anchor="middle" font-size="7" font-weight="700" fill="#b45309">+1</text>
                <line x1="205" y1="10" x2="205" y2="116" stroke="#e2e8f0" stroke-width="1.2"/>
                <text x="282" y="12" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1e293b">Không gian ẩn (h₁, h₂)</text>
                <line x1="232" y1="98" x2="338" y2="98" stroke="#64748b" stroke-width="1.1"/>
                <line x1="232" y1="98" x2="232" y2="22" stroke="#64748b" stroke-width="1.1"/>
                <text x="344" y="101" font-size="8" font-weight="700" fill="#334155">h₁</text>
                <text x="228" y="20" font-size="8" font-weight="700" fill="#334155">h₂</text>
                <rect x="232" y="36" width="66" height="62" fill="none" stroke="#cbd5e1" stroke-dasharray="2,2"/>
                <line x1="255" y1="24" x2="322" y2="85" stroke="#d97706" stroke-width="1.6"/>
                <text x="319" y="47" font-size="7" font-weight="700" fill="#b45309">h₁+h₂=1.5</text>
                <circle cx="232" cy="36" r="4.5" fill="#ef4444"/>
                <text x="218" y="34" font-size="6.8" fill="#991b1b">(0,0)→(0,1)</text>
                <circle cx="298" cy="98" r="4.5" fill="#ef4444"/>
                <text x="292" y="111" font-size="6.8" fill="#991b1b">(1,1)→(1,0)</text>
                <circle cx="298" cy="36" r="5" fill="#10b981"/>
                <text x="303" y="31" font-size="6.8" font-weight="700" fill="#065f46">(0,1),(1,0)→(1,1)</text>
              </svg>
              <figcaption>Sơ đồ mạng <code>XOR</code> 2 lớp và phép "gập không gian": lớp ẩn chập $(0,1),(1,0)$ vào $(1,1)$ để lớp ra cắt bằng 1 đường thẳng.</figcaption>
            </figure>

            <div class="callout callout-intuition" style="flex:1;">
              <span class="callout-title">💡 Giải thích "Dành cho người học chậm": Lớp ẩn = Tạo Đặc trưng Mới</span>
              <p>Vẽ 2 đường thẳng song song lên tờ giấy $(x_1, x_2)$: $h_1$ giữ phía trên $(0,0)$, $h_2$ giữ phía dưới $(1,1)$. Đầu ra <code>AND</code> chỉ việc lấy <strong>phần kẹp giữa 2 đường</strong> — chính là vùng chứa $(0,1)$ và $(1,0)$! Nhờ 1 lớp ẩn, bài toán phi tuyến trở thành tách tuyến tính.</p>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "2. Biểu diễn Hàm Boolean Phổ quát (DNF) & Đếm Tham số FC (Câu 23)",
      slideRange: "Slide 36–52 · Trọng tâm Câu 23, 38–40",
      html: String.raw`
        <div class="grid-50-50 grid-2">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>2.1. Định lý Hàm Boolean Phổ quát (1-Hidden-Layer MLP &amp; DNF — Slide 45)</h3>
              <ul>
                <li><strong>Dạng chuẩn tuyển DNF (Disjunctive Normal Form):</strong> Chọn mọi dòng bảng chân trị có $Y = 1$; mỗi dòng tạo thành một <em>minterm (<code>AND</code>)</em> rồi nối tất cả bằng <code>OR</code>:
                  $$Y = \bigvee_{m:\, Y(m)=1} \left(\bigwedge_{i=1}^{N} \tilde{X}_i^{(m)}\right), \qquad \tilde{X}_i^{(m)} = \begin{cases} X_i & \text{bit } i = 1, \\ \bar{X}_i & \text{bit } i = 0. \end{cases}$$
                </li>
                <li><strong>Dựng mạng 1 lớp ẩn tổng quát cho mọi hàm Boolean $N$ biến:</strong>
                  <br/>&bull; <strong>Lớp ẩn (<code>AND</code>):</strong> Với dòng $m$ có $k_m$ bit bằng $1$ và $N-k_m$ bit bằng $0$, đặt $w_i = +1$ nếu bit $i=1$, $w_i = -1$ nếu bit $i=0$, và bias:
                  $$b_m = -\big(k_m - 0.5\big) = -k_m + 0.5.$$
                  Chỉ đúng tổ hợp bit của dòng $m$ mới đạt $z_m = +0.5 \ge 0 \implies h_m = 1$; sai dù 1 bit sẽ tụt xuống $z_m \le -0.5 &lt; 0$.
                  <br/>&bull; <strong>Lớp ra (<code>OR</code>):</strong> Nối tất cả $M$ nơ-ron ẩn với $w_j = +1$ và $b_{\text{out}} = -0.5$.
                </li>
                <li><strong>Kết luận:</strong> <em>Mạng MLP có 1 lớp ẩn (2 tầng trọng số) là Bộ biểu diễn Hàm Boolean Phổ quát!</em></li>
              </ul>
            </div>

            <div class="card" style="flex:1;">
              <h3>2.2. Công thức Đếm Tham số Mạng Fully-Connected (FC / MLP)</h3>
              <div class="formula-box">
                $$\text{Chuỗi } n_0 \to n_1 \to \dots \to n_L:\qquad P_{\text{tổng}} = \sum_{l=1}^{L} \big(\underbrace{n_{l-1} \times n_l}_{\text{Weights } W^{[l]}} + \underbrace{n_l}_{\text{Biases } \mathbf{b}^{[l]}}\big) = \sum_{l=1}^{L} (n_{l-1} + 1)\cdot n_l$$
              </div>
              <ul>
                <li><strong>3 Bẫy đề thi:</strong> (1) Duỗi ảnh $H\times W\times C$ thành $n_0 = H\cdot W\cdot C$; (2) Lớp đầu vào $n_0$ <em>không có bias</em>; (3) Kiểm tra kỹ xem đề có câu "không dùng bias" hay không trước khi cộng $+n_l$.</li>
              </ul>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <figure class="slide-fig">
              <img src="assets/slides/s14_nn_rep_p045.png" alt="Slide 45: Chuyển bảng chân trị 5 biến thành biểu thức DNF và mạng MLP 1 lớp ẩn" style="max-height:94mm;" />
              <figcaption>Slide 45: Bảng chân trị 5 biến $X_1\dots X_5$ có 6 dòng $Y=1$ &rarr; DNF 6 minterm &rarr; 1 lớp ẩn gồm 6 nơ-ron <code>AND</code> và 1 nơ-ron ra <code>OR</code>.</figcaption>
            </figure>

            <div class="callout callout-intuition">
              <span class="callout-title">💡 Nhớ nhanh công thức $b_m = -k_m + 0.5$</span>
              <p>Cần bắt trúng mẫu bit $10110$ ($X_1 \bar{X}_2 X_3 X_4 \bar{X}_5$): thưởng $+1$ cho $k_m=3$ bit muốn bật ($X_1, X_3, X_4$), phạt $-1$ cho bit muốn tắt ($X_2, X_5$). Tổng tối đa là $+3$, chỉ cần trừ $2.5$ ($b = -3 + 0.5 = -2.5$) là lọc trúng duy nhất 1 dòng đó!</p>
            </div>

            <div class="callout callout-exam" style="flex:1;">
              <span class="callout-title">🎯 Giải mẫu Đề thi — Đếm tham số (Câu 23) &amp; Thiết kế Minterm</span>
              <ul style="padding-left:16px; display:flex; flex-direction:column; gap:3px;">
                <li><strong>Bài mẫu 1 (Câu 23 — CIFAR-10):</strong> Ảnh $32\times 32\times 3$, 2 lớp ẩn $20, 10$, đầu ra $10$ lớp (có bias): $n_0 = 3072 \implies 3072 \to 20 \to 10 \to 10$. Tổng $P = (3072+1)\cdot 20 + (20+1)\cdot 10 + (10+1)\cdot 10 = 61\,460 + 210 + 110 = \mathbf{61\,780}$ (chọn B; bẫy quên bias ra $61\,740$).</li>
                <li><strong>Bài mẫu 2 (Dựng nơ-ron cho $\bar{X}_1 X_2 \bar{X}_3 X_4$):</strong> $\mathbf{w} = [-1, +1, -1, +1]^\top$, $k_m = 2$ $\implies b = -2 + 0.5 = \mathbf{-1.5}$.</li>
              </ul>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "3. Sức mạnh Biểu diễn: Độ rộng vs Độ sâu (Width vs Depth) & Hình học Vùng Quyết định",
      slideRange: "Slide 53–107",
      html: String.raw`
        <div class="grid-55-45">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>3.1. Đánh đổi Độ rộng vs Độ sâu (Width vs Depth — Slide 53–74)</h3>
              <ul>
                <li><strong>Cận trên $2^{N-1}$ của mạng 1 lớp ẩn:</strong> Bảng chân trị $N$ biến có $2^N$ dòng. Nếu số dòng $Y=1$ vượt quá $2^{N-1}$ (tức dòng $Y=0$ ít hơn $2^{N-1}$), ta dựng minterm cho các dòng $Y=0$ rồi đổi tầng ra thành <code>NOR</code> ($w_j = -1, b_{\text{out}} = +0.5$). Trường hợp xấu nhất (hàm <strong>Parity / XOR $N$ biến</strong> có đúng $2^{N-1}$ dòng $Y=1$ bất khả giản) đòi hỏi <strong>$2^{N-1}$ nơ-ron ẩn</strong> — bùng nổ hàm mũ $\mathcal{O}(2^N)$!</li>
                <li><strong>Sức mạnh Biểu diễn Sâu (Deep vs Shallow):</strong> Cũng hàm Parity $N$ biến đó, nếu ghép thành cây nhị phân gồm $N-1$ cổng <code>XOR</code> 2 đầu vào (mỗi cổng 3 nơ-ron, sâu $\mathcal{O}(\log N)$ lớp), mạng chỉ cần <strong>$\mathcal{O}(N)$ nơ-ron</strong> thay vì $\mathcal{O}(2^N)$! Chiều sâu cho phép <em>tái sử dụng phân cấp</em> các đặc trưng trung gian.</li>
              </ul>
            </div>

            <div class="card" style="flex:1;">
              <h3>3.2. Phân tích Hình học Vùng Quyết định qua Số Tầng (Slide 80–106)</h3>
              <table class="compact-table">
                <thead>
                  <tr>
                    <th style="width:18%;">Số tầng</th>
                    <th style="width:34%;">Hình dạng Vùng quyết định</th>
                    <th style="width:48%;">Cơ chế Toán học &amp; Vai trò từng lớp</th>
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
                    <td><strong>Đa giác / Khối lồi</strong> $K$ cạnh (Lục giác Slide 95)</td>
                    <td>Lớp ẩn gồm $K$ nơ-ron tạo $K$ nửa mặt phẳng hướng vào trong; lớp ra làm cổng <code>AND</code> ngưỡng $\sum_{i=1}^K y_i \ge K \iff b = -(K-0.5)$.</td>
                  </tr>
                  <tr>
                    <td><strong>3 tầng</strong><br/>(2 lớp ẩn)</td>
                    <td><strong>Hình Không lồi / Nhiều đảo rời / Có lỗ</strong></td>
                    <td><strong>Lớp 1:</strong> đường biên thẳng; <strong>Lớp 2:</strong> <code>AND</code> khép từng đa giác lồi con; <strong>Lớp ra:</strong> <code>OR</code> hợp nhiều mảnh lồi thành hình tùy ý!</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <figure class="slide-fig">
              <img src="assets/slides/s14_nn_rep_p095.png" alt="Slide 95: Ghép lục giác lồi từ 6 nơ-ron ngưỡng và đồ thị 3D" style="max-height:92mm;" />
              <figcaption>Slide 95: 6 nơ-ron lớp ẩn tạo 6 nửa mặt phẳng; nơ-ron ra tính $\sum_{i=1}^6 y_i \ge 6$ để cắt đúng phần giao (lục giác lồi mức 6 màu đỏ).</figcaption>
            </figure>

            <div class="callout callout-intuition" style="flex:1;">
              <span class="callout-title">💡 Tóm tắt Sư phạm: Mạng 3 tầng là "Bộ Xếp Hình"</span>
              <ul style="padding-left:16px; margin-top:3px; display:flex; flex-direction:column; gap:3px;">
                <li><strong>Tầng 1 = Dao cắt thẳng:</strong> vạch các đường biên tuyến tính chia cắt không gian đầu vào.</li>
                <li><strong>Tầng 2 = Khuôn ép lồi (<code>AND</code>):</strong> giao các nửa mặt phẳng lại thành từng đa giác lồi khép kín (tam giác, lục giác, hình tròn khi $K \to \infty$).</li>
                <li><strong>Tầng 3 = Keo dán (<code>OR</code>):</strong> ghép nhiều mảnh đa giác lồi rời rạc lại để tạo nên mọi hình thù không lồi, nhiều hòn đảo hay có lỗ thủng!</li>
              </ul>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "4. Điều kiện Đủ Kiến trúc (Sufficiency) & Định lý Xấp xỉ Phổ quát (UAT)",
      slideRange: "Slide 108–163",
      html: String.raw`
        <div class="grid-55-45">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>4.1. Điều kiện Đủ Kiến trúc (Sufficiency of Architecture — Slide 138–153)</h3>
              <ul>
                <li><strong>Giới hạn số lượng đường biên tại lớp ẩn 1:</strong> Mỗi nơ-ron ngưỡng ở lớp ẩn 1 chỉ vẽ được tối đa <strong>1 siêu phẳng (đường thẳng)</strong>. Để tái tạo chính xác một hoa văn hay vùng quyết định có $B$ đoạn biên tuyến tính độc lập (như lưới caro chéo $16$ đường biên ở Slide 140), lớp ẩn 1 bắt buộc phải có <strong>ít nhất $B$ nơ-ron</strong> (mạng 8 nơ-ron thiếu bậc tự do nên bất lực dù tối ưu cỡ nào!).</li>
                <li><strong>Dung lượng (Capacity) &amp; Đánh đổi Width–Depth:</strong> Tăng độ rộng giúp cắt mịn biên trong không gian cục bộ; tăng độ sâu giúp tái sử dụng các mẫu biên thành cấu trúc phức tạp với ít tham số hơn theo cấp số nhân.</li>
              </ul>
            </div>

            <div class="card" style="flex:1;">
              <h3>4.2. Định lý Xấp xỉ Phổ quát (UAT — Cybenko 1989 / Hornik 1991)</h3>
              <div class="formula-box">
                $$\forall\, f \in C(K),\; \forall\, \varepsilon &gt; 0,\; \exists\, M \in \mathbb{N},\; \mathbf{w}_j, b_j, \alpha_j:\;\; \sup_{\mathbf{x}\in K} \left| \sum_{j=1}^{M} \alpha_j\, \sigma(\mathbf{w}_j^\top\mathbf{x} + b_j) - f(\mathbf{x}) \right| &lt; \varepsilon$$
              </div>
              <ul>
                <li><strong>Cơ chế Xung hộp (Bump Function):</strong> Trong 1D, ghép 2 nơ-ron Sigmoid ngược dấu dịch sát nhau tại $[a, b]$: $h(x) = \sigma(s(x-a)) - \sigma(s(x-b))$ với độ dốc $s$ lớn tạo ra <strong>1 xung chữ nhật cao $1$</strong> trên $[a,b]$. Cộng nhiều xung có trọng số $\alpha_j$ xấp xỉ mượt mọi hàm liên tục trên tập compact $K \subset \mathbb{R}^d$.</li>
                <li><strong>3 Giới hạn thực tiễn:</strong> (1) <em>Tồn tại $\neq$ Học được</em> bằng GD; (2) <em>Lời nguyền số chiều:</em> mạng nông 1 lớp có thể cần $M = \mathcal{O}(\varepsilon^{-d})$ nơ-ron; (3) Mạng sâu tổng quát hóa tốt hơn nhờ biểu diễn phân cấp.</li>
              </ul>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <figure class="slide-fig">
              <img src="assets/slides/s14_nn_rep_p140.png" alt="Slide 140: Điều kiện đủ số lượng nơ-ron lớp đầu tiên (16 vs 8 nơ-ron)" style="max-height:98mm;" />
              <figcaption>Slide 140: Hoa văn caro chéo có 16 đường biên &rarr; cần $\ge 16$ nơ-ron lớp 1 để biểu diễn chính xác; mạng chỉ có 8 nơ-ron chỉ vẽ được 8 đường.</figcaption>
            </figure>

            <div class="callout callout-intuition" style="flex:1;">
              <span class="callout-title">💡 Tóm tắt Sư phạm: UAT giống "Xếp Gạch Chữ Nhật"</span>
              <p>Chỉ 1 lớp ẩn ghép các viên gạch xung hộp lại vẫn mô phỏng được mọi ngọn núi liên tục (tương tự tổng Riemann), nhưng nếu ngọn núi nằm trong không gian $d$ chiều (như ảnh $3072$ chiều) thì số viên gạch tăng theo $\varepsilon^{-d}$ không tưởng — đó là lý do thực tế luôn dùng <strong>Deep Representations (Mạng Sâu)</strong> thay vì mạng 1 lớp siêu rộng!</p>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "5. Biểu diễn Sâu: Vanishing / Exploding Gradients & Khởi tạo Trọng số (Xavier vs He)",
      slideRange: "Deep Representations · Khởi tạo & Ổn định Gradient",
      html: String.raw`
        <div class="grid-50-50 grid-2">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>5.1. Triệt tiêu &amp; Bùng nổ Gradient trong Mạng Sâu $L$ Tầng</h3>
              <ul>
                <li><strong>Tích dây chuyền (Chain Rule Product) qua $L$ tầng:</strong> Gradient tại tầng đầu tiên tỷ lệ với tích của $L-1$ ma trận Jacobian:
                  $$\frac{\partial L}{\partial \mathbf{z}^{[1]}} = \left(\prod_{l=2}^{L} \operatorname{diag}\!\big(g'^{[l-1]}(\mathbf{z}^{[l-1]})\big)\,(W^{[l]})^\top\right) \frac{\partial L}{\partial \mathbf{z}^{[L]}}$$
                </li>
                <li><strong>Vanishing Gradient (Triệt tiêu):</strong> Khi $g'(z)\cdot\|W\| &lt; 1$ (đặc biệt với Sigmoid có $\sigma'(z) \le 0.25$), tích qua $L$ tầng giảm theo cấp số nhân $(0.25)^L \to 0$. Trọng số các tầng đầu gần như <em>đóng băng</em>, không thể học biểu diễn.</li>
                <li><strong>Exploding Gradient (Bùng nổ):</strong> Ngược lại, nếu trị riêng lớn nhất $\lambda_{\max}(W^{[l]}) &gt; 1$, tích tăng mũ $\to \infty$ gây tràn số <code>NaN</code>. Khắc phục nhanh bằng <strong>Gradient Clipping</strong> ($\boldsymbol{g} \leftarrow \frac{\tau}{\|\boldsymbol{g}\|}\boldsymbol{g}$ khi $\|\boldsymbol{g}\| &gt; \tau$).</li>
              </ul>
            </div>

            <div class="card" style="flex:1;">
              <h3>5.2. Khởi tạo Trọng số Bảo toàn Phương sai: Xavier (Glorot) vs He (Kaiming)</h3>
              <p>Với $z_j^{[l]} = \sum_{i=1}^{n_{\text{in}}} w_{ji} a_i^{[l-1]}$, nếu trọng số $w_{ji}$ độc lập kỳ vọng $0$ thì $\operatorname{Var}(z^{[l]}) = n_{\text{in}}\operatorname{Var}(W)\operatorname{Var}(a^{[l-1]})$. Để tín hiệu xuôi và gradient ngược không bị co rút hay phình to qua nhiều tầng:</p>
              <div class="formula-box">
                $$\textbf{Xavier / Glorot (Sigmoid, Tanh):}\quad \operatorname{Var}(W) = \frac{1}{n_{\text{in}}} \;\;\text{hoặc}\;\; \frac{2}{n_{\text{in}} + n_{\text{out}}}$$
                $$\textbf{He / Kaiming (ReLU, Leaky ReLU):}\quad \operatorname{Var}(W) = \frac{2}{n_{\text{in}}} \quad\big(\text{bù hệ số } \tfrac{1}{2} \text{ do ReLU cắt miền âm}\big)$$
              </div>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>5.3. Bảng Đối chiếu Các Chiến lược Khởi tạo Trọng số</h3>
              <table class="compact-table">
                <thead>
                  <tr>
                    <th style="width:22%;">Phương pháp</th>
                    <th style="width:32%;">Phân phối khởi tạo</th>
                    <th style="width:46%;">Hệ quả &amp; Khuyến nghị sử dụng</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Zero Init ($W=0$)</strong></td>
                    <td>$w_{ji} = 0$ mọi nơi</td>
                    <td><strong>Thất bại (Symmetry Problem):</strong> mọi nơ-ron cùng tầng có gradient y hệt nhau, không bao giờ phân hóa!</td>
                  </tr>
                  <tr>
                    <td><strong>Small Random</strong></td>
                    <td>$\mathcal{N}(0, 0.01^2)$ cố định</td>
                    <td>Ổn cho mạng 2–3 tầng, nhưng tắt dần về $0$ khi mạng sâu ($n_{\text{in}}$ lớn làm phương sai lệch).</td>
                  </tr>
                  <tr>
                    <td><strong>Xavier (Glorot)</strong></td>
                    <td>$\mathcal{N}\!\left(0, \frac{2}{n_{\text{in}}+n_{\text{out}}}\right)$</td>
                    <td>Giữ phương sai xuôi/ngược cân bằng cho hàm kích hoạt tuyến tính quanh $0$ (<strong>Tanh, Sigmoid</strong>).</td>
                  </tr>
                  <tr>
                    <td><strong>He (Kaiming)</strong></td>
                    <td>$\mathcal{N}\!\left(0, \frac{2}{n_{\text{in}}}\right)$</td>
                    <td>Chuẩn mực cho mạng sâu dùng <strong>ReLU / Leaky ReLU</strong> (tương thích CNN / ResNet / MLP sâu).</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <figure class="slide-fig" style="padding:6px 8px;">
              <svg viewBox="0 0 430 148" width="100%" style="max-height:56mm; background:#ffffff; border-radius:4px;">
                <text x="215" y="16" text-anchor="middle" font-size="10" font-weight="800" fill="#1e293b">Độ lớn Độ lệch chuẩn Tín hiệu qua 10 Tầng Ẩn (ReLU)</text>
                <line x1="42" y1="120" x2="405" y2="120" stroke="#64748b" stroke-width="1.1"/>
                <line x1="42" y1="26" x2="42" y2="120" stroke="#64748b" stroke-width="1.1"/>
                <text x="225" y="138" text-anchor="middle" font-size="9" fill="#475569">Chỉ số tầng l = 1 → 10</text>
                <text x="22" y="75" text-anchor="middle" font-size="9" fill="#475569" transform="rotate(-90 22 75)">Std(a[l])</text>
                <!-- Exploding -->
                <path d="M52,74 Q115,65 160,28" fill="none" stroke="#dc2626" stroke-width="2.2"/>
                <text x="170" y="34" font-size="8.8" font-weight="700" fill="#dc2626">Khởi tạo quá lớn → Exploding (NaN)</text>
                <!-- He Init (constant ~1) -->
                <line x1="52" y1="74" x2="392" y2="74" stroke="#0f766e" stroke-width="2.4"/>
                <text x="285" y="66" font-size="9" font-weight="700" fill="#0f766e">He Init: Var(W)=2/n_in (Ổn định = 1)</text>
                <!-- Vanishing -->
                <path d="M52,74 Q120,112 392,118" fill="none" stroke="#2563eb" stroke-width="2.1" stroke-dasharray="5,2"/>
                <text x="255" y="108" font-size="8.8" font-weight="700" fill="#1d4ed8">Khởi tạo nhỏ / Sigmoid → Vanishing → 0</text>
              </svg>
              <figcaption>He Initialization giữ độ lệch chuẩn kích hoạt và gradient ổn định xuyên suốt các tầng sâu.</figcaption>
            </figure>

            <div class="callout callout-intuition" style="flex:1;">
              <span class="callout-title">💡 Trực giác "Trò chơi truyền tin qua 20 người"</span>
              <p>Nếu mỗi người nói nhỏ đi còn $0.5\times$ thì đến người cuối cùng tiếng mất hẳn (<strong>Vanishing</strong>); nếu mỗi người hét lớn gấp $2\times$ thì vỡ loa (<strong>Exploding</strong>). <strong>Xavier / He</strong> là quy tắc giữ nguyên âm lượng $1.0\times$ qua từng tầng truyền!</p>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "6. Chuẩn hóa Tầng (BatchNorm vs LayerNorm) & Kết nối Nhảy (Residual Skip Connections)",
      slideRange: "Deep Representations · BatchNorm, LayerNorm & ResNet",
      html: String.raw`
        <div class="grid-50-50 grid-2">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>6.1. Chuẩn hóa Kích hoạt: BatchNorm vs LayerNorm</h3>
              <p>Phép chuẩn hóa chung đưa kích hoạt về trung bình $0$, phương sai $1$, rồi khôi phục độ co giãn qua cặp tham số học được $(\gamma, \beta)$:</p>
              <div class="formula-box">
                $$\hat{x} = \frac{x - \mu}{\sqrt{\sigma^2 + \varepsilon}}, \qquad y = \gamma \hat{x} + \beta \quad (\text{scale } \gamma,\; \text{shift } \beta)$$
              </div>
              <table class="compact-table" style="margin-top:3px;">
                <thead>
                  <tr>
                    <th style="width:20%;">Tiêu chí</th>
                    <th style="width:40%;">BatchNorm (Ioffe &amp; Szegedy, 2015)</th>
                    <th style="width:40%;">LayerNorm (Ba et al., 2016)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Trục tính $\mu, \sigma^2$</strong></td>
                    <td>Tính <strong>dọc theo Mini-batch ($N$)</strong> (và $H, W$ với CNN) riêng cho từng kênh/đặc trưng.</td>
                    <td>Tính <strong>dọc theo các Đặc trưng ($d$)</strong> độc lập trên từng mẫu dữ liệu.</td>
                  </tr>
                  <tr>
                    <td><strong>Lúc Suy luận (Test)</strong></td>
                    <td>Dùng <em>running mean/var</em> ước lượng lúc train (khác nhau giữa train &amp; eval).</td>
                    <td>Tính trực tiếp trên từng mẫu &rarr; <strong>giống hệt</strong> khi train và test.</td>
                  </tr>
                  <tr>
                    <td><strong>Phụ thuộc Batch Size</strong></td>
                    <td>Mạnh (nhiễu nếu batch nhỏ $&lt; 8$).</td>
                    <td><strong>Hoàn toàn độc lập</strong> kích thước batch (dùng tốt với batch $= 1$).</td>
                  </tr>
                  <tr>
                    <td><strong>Miền ứng dụng chính</strong></td>
                    <td><strong>CNN / Thị giác máy tính</strong> (ResNet, ConvNeXt cổ điển).</td>
                    <td><strong>Transformer / LLM / RNN</strong> (BERT, GPT, ViT).</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div class="callout callout-intuition" style="flex:1;">
              <span class="callout-title">💡 Phân biệt nhanh BatchNorm vs LayerNorm</span>
              <p>Với bảng điểm gồm $N$ sinh viên (hàng) và $d$ môn học (cột): <strong>BatchNorm</strong> chuẩn hóa <em>theo từng cột môn học</em> (so sánh các sinh viên trong cùng lớp); <strong>LayerNorm</strong> chuẩn hóa <em>theo từng hàng sinh viên</em> (cân bằng điểm các môn của riêng 1 người nên không phụ thuộc sĩ số lớp!).</p>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>6.2. Kết nối Nhảy (Residual / Skip Connections — ResNet, He et al. 2016)</h3>
              <ul>
                <li><strong>Vấn đề suy thoái (Degradation):</strong> Mạng quá sâu ($56$ tầng) có train loss cao hơn mạng nông ($20$ tầng) không phải do overfitting mà do khó tối ưu ánh xạ đồng nhất $\mathcal{H}(\mathbf{x}) = \mathbf{x}$.</li>
                <li><strong>Học phần dư (Residual Mapping):</strong> Cho nhánh tắt cộng thẳng đầu vào $\mathbf{x}$ vào đầu ra khối tích chập/MLP:
                  $$\mathbf{y} = \mathcal{F}(\mathbf{x}, \{W_i\}) + \mathbf{x} \qquad \big(\text{mạng chỉ cần học phần dư } \mathcal{F}(\mathbf{x}) = \mathcal{H}(\mathbf{x}) - \mathbf{x}\big)$$
                </li>
                <li><strong>Đường cao tốc Gradient (Gradient Highway):</strong> Khi lan truyền ngược qua khối dư:
                  $$\frac{\partial L}{\partial \mathbf{x}} = \frac{\partial L}{\partial \mathbf{y}}\left(\mathbf{I} + \frac{\partial \mathcal{F}(\mathbf{x})}{\partial \mathbf{x}}\right) = \underbrace{\frac{\partial L}{\partial \mathbf{y}}}_{\text{truyền thẳng nguyên vẹn!}} + \frac{\partial L}{\partial \mathbf{y}}\frac{\partial \mathcal{F}}{\partial \mathbf{x}}$$
                  Nhờ số hạng đơn vị $\mathbf{I}$, gradient chạy thẳng từ tầng cuối về tầng đầu mà không bị triệt tiêu!
                </li>
              </ul>
            </div>

            <figure class="slide-fig" style="padding:6px 8px;">
              <svg viewBox="0 0 430 140" width="100%" style="max-height:54mm; background:#ffffff; border-radius:4px;">
                <!-- Left: BN vs LN tensor slice -->
                <text x="98" y="14" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1e293b">BatchNorm vs LayerNorm (Ma trận N × d)</text>
                <!-- BN box -->
                <text x="54" y="30" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1d4ed8">BatchNorm (cột d)</text>
                <rect x="20" y="36" width="68" height="68" fill="#f8fafc" stroke="#94a3b8" stroke-width="1"/>
                <rect x="46" y="36" width="16" height="68" fill="#bfdbfe" stroke="#2563eb" stroke-width="1.2"/>
                <text x="12" y="72" text-anchor="middle" font-size="8" fill="#475569" transform="rotate(-90 12 72)">Batch N</text>
                <text x="54" y="117" text-anchor="middle" font-size="8" fill="#475569">Feature d</text>

                <!-- LN box -->
                <text x="148" y="30" text-anchor="middle" font-size="8.5" font-weight="700" fill="#0f766e">LayerNorm (hàng N)</text>
                <rect x="114" y="36" width="68" height="68" fill="#f8fafc" stroke="#94a3b8" stroke-width="1"/>
                <rect x="114" y="56" width="68" height="16" fill="#a7f3d0" stroke="#059669" stroke-width="1.2"/>
                <text x="148" y="117" text-anchor="middle" font-size="8" fill="#475569">Feature d</text>

                <!-- Divider -->
                <line x1="200" y1="10" x2="200" y2="128" stroke="#e2e8f0" stroke-width="1.2"/>

                <!-- Right: Residual Block -->
                <text x="315" y="14" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1e293b">Khối Residual (Skip Connection)</text>
                <circle cx="232" cy="70" r="11" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.3"/>
                <text x="232" y="73" text-anchor="middle" font-size="9" font-weight="700" fill="#1e3a8a">x</text>
                <line x1="243" y1="70" x2="262" y2="70" stroke="#334155" stroke-width="1.3"/>
                <rect x="262" y="50" width="76" height="40" rx="5" fill="#fffbeb" stroke="#d97706" stroke-width="1.3"/>
                <text x="300" y="67" text-anchor="middle" font-size="8.5" font-weight="700" fill="#92400e">Weight Layers</text>
                <text x="300" y="81" text-anchor="middle" font-size="8.5" fill="#b45309">F(x)</text>
                <line x1="338" y1="70" x2="360" y2="70" stroke="#334155" stroke-width="1.3"/>
                <circle cx="372" cy="70" r="11" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/>
                <text x="372" y="74" text-anchor="middle" font-size="12" font-weight="800" fill="#065f46">+</text>
                <line x1="383" y1="70" x2="404" y2="70" stroke="#059669" stroke-width="1.5"/>
                <polygon points="404,70 397,66 397,74" fill="#059669"/>
                <text x="415" y="73" text-anchor="middle" font-size="9" font-weight="700" fill="#065f46">y</text>
                <!-- Skip arc -->
                <path d="M232,59 L232,32 L372,32 L372,56" fill="none" stroke="#059669" stroke-width="2"/>
                <polygon points="372,59 368,52 376,52" fill="#059669"/>
                <text x="302" y="27" text-anchor="middle" font-size="8.5" font-weight="700" fill="#059669">Identity x (Đường cao tốc Gradient +1)</text>
                <text x="315" y="114" text-anchor="middle" font-size="8.5" fill="#475569">y = ReLU(F(x) + x) → Huấn luyện được &gt; 100 tầng</text>
              </svg>
              <figcaption>Trái: Trục chuẩn hóa của BatchNorm vs LayerNorm. Phải: Khối Residual giúp giữ nguyên dòng chảy tín hiệu và gradient $+1$.</figcaption>
            </figure>

            <div class="callout callout-intuition" style="flex:1;">
              <span class="callout-title">💡 Tóm tắt Sư phạm: 3 Trụ cột Huấn luyện Mạng Sâu</span>
              <p><strong>He Init</strong> giữ tín hiệu cân bằng ngay từ bước 0; <strong>BatchNorm / LayerNorm</strong> giữ phân phối ổn định giữa các tầng trong suốt quá trình học; <strong>Residual Skip Connection</strong> mở "đường cao tốc" giúp gradient vượt qua hàng trăm tầng mà không bị triệt tiêu.</p>
            </div>
          </div>
        </div>
      `
    }
  ]
});
