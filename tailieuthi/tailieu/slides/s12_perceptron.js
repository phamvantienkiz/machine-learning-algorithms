window.ML_MODULES.push({
  id: "s12_perceptron",
  order: 12,
  code: "MOD 12 · PERCEPTRON",
  title: "Perceptron Learning Algorithm (PLA) & Định lý Hội tụ",
  sourceFile: "Perceptron_Learning_Algorithm_and_Convergence.pdf",
  examRef: "Câu 38 (–40)",
  sheets: [
    {
      title: "1. Mô hình Perceptron, Siêu phẳng Pháp tuyến & Thuật toán Học (PLA)",
      slideRange: "Trang 1–3",
      html: String.raw`
        <div class="grid-40-60">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>1.1. Mô hình Perceptron &amp; Ý nghĩa Hình học (Trang 1–2)</h3>
              <ul>
                <li><strong>Định nghĩa (Rosenblatt, 1957):</strong> Với đầu vào $\mathbf{x} \in \mathbb{R}^d$ ($d \ge 1$) và vector trọng số $\mathbf{w} \in \mathbb{R}^d$, Perceptron đặt ngưỡng lên một hàm tuyến tính để cho đầu ra Boolean:</li>
              </ul>
              <div class="formula-box">
                $$\hat{y} = \operatorname{sign}(\mathbf{w}\cdot\mathbf{x}) \;\;\text{hoặc}\;\; \Theta(\mathbf{w}\cdot\mathbf{x} + b), \qquad \operatorname{sign}(\alpha) = \Theta(\alpha) = \begin{cases} 1 & \text{nếu } \alpha \ge 0, \\ 0 & \text{nếu } \alpha < 0. \end{cases}$$
              </div>
              <ul>
                <li><strong>Khử số hạng Bias $b \in \mathbb{R}$ bằng nâng chiều:</strong> Ghép hằng số $1$ vào đầu vào để đưa bài toán về $(d+1)$ chiều không có bias:
                  $$\tilde{\mathbf{x}} = [1,\; x_1, \dots, x_d]^\top \in \mathbb{R}^{d+1}, \qquad \tilde{\mathbf{w}} = [b,\; w_1, \dots, w_d]^\top \in \mathbb{R}^{d+1} \implies \tilde{\mathbf{w}}\cdot\tilde{\mathbf{x}} = \mathbf{w}\cdot\mathbf{x} + b.$$
                </li>
                <li><strong>Siêu phẳng qua gốc tọa độ:</strong> Phương trình $\mathbf{w}\cdot\mathbf{x} = 0$ xác định siêu phẳng chia $\mathbb{R}^d$ làm 2 nửa. Vector $\mathbf{w}$ là <strong>vector pháp tuyến</strong> trỏ về phía nhãn $+$ ($\mathbf{w}\cdot\mathbf{x} \ge 0$); độ dài $\|\mathbf{w}\|$ không đổi ranh giới, chỉ <strong>hướng</strong> của $\mathbf{w}$ quyết định.</li>
              </ul>
            </div>

            <div class="card" style="flex:1;">
              <h3>1.2. Tính Tách Tuyến tính &amp; Thuật toán Học PLA (Trang 2–3)</h3>
              <ul>
                <li><strong>Tách tuyến tính (Linear Separability):</strong> Cho $n \ge 1$ mẫu $(\mathbf{x}^1, y^1), \dots, (\mathbf{x}^n, y^n)$ với $\mathbf{x}^i \in \mathbb{R}^d$ và đổi nhãn sang $y^i \in \{-1, +1\}$. Tập dữ liệu là <em>tách tuyến tính</em> nếu tồn tại siêu phẳng đặt toàn bộ điểm $+1$ về một phía và $-1$ về phía còn lại.</li>
              </ul>
              <div class="formula-box">
                $$\textbf{PLA:}\;\; k \leftarrow 1;\; \mathbf{w}_1 \leftarrow \mathbf{0}.\quad \textbf{While } \exists\, i:\; y^i(\mathbf{w}_k\cdot\mathbf{x}^i) \le 0 \textbf{ do:}$$
                $$\text{Chọn } j \text{ bị sai } \big(y^j(\mathbf{w}_k\cdot\mathbf{x}^j) \le 0\big);\;\; \mathbf{w}_{k+1} \leftarrow \mathbf{w}_k + y^j\mathbf{x}^j;\;\; k \leftarrow k+1.$$
              </div>
              <ul>
                <li><strong>Trực giác xoay siêu phẳng:</strong> Tại điểm sai $\mathbf{x}^j$: nếu $y^j = +1$, cộng $\mathbf{x}^j$ kéo $\mathbf{w}$ xoay về phía $\mathbf{x}^j$; nếu $y^j = -1$, trừ $\mathbf{x}^j$ đẩy $\mathbf{w}$ ra xa $\mathbf{x}^j$. Thật vậy: $y^j(\mathbf{w}_{k+1}\cdot\mathbf{x}^j) = y^j(\mathbf{w}_k\cdot\mathbf{x}^j) + \|\mathbf{x}^j\|^2 &gt; y^j(\mathbf{w}_k\cdot\mathbf{x}^j)$.</li>
              </ul>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <figure class="slide-fig">
              <img src="assets/slides/s12_perceptron_p001.png" alt="Trang 1 PDF: Sơ đồ mô hình Perceptron" style="width:100%; height:64mm; max-height:none; object-fit:cover; object-position:50% 67%;" />
              <figcaption>Hình 1 (Trang 1): Cấu trúc Perceptron $d$ đầu vào $x_1,\dots,x_d$, nhân trọng số $w_1,\dots,w_d$ rồi qua hàm ngưỡng $\operatorname{sign}$.</figcaption>
            </figure>

            <div class="callout callout-intuition">
              <span class="callout-title">💡 Giải thích "Dành cho người học chậm": Chiếc la bàn pháp tuyến &amp; Chiều ảo $x_0 = 1$</span>
              <p>Hãy tưởng tượng $\mathbf{w}$ là <strong>mũi tên chỉ hướng "phía dương"</strong> cắm vuông góc lên tấm ván phân chia đi qua gốc tọa độ. Mọi điểm nằm cùng phía mũi tên ($\mathbf{w}\cdot\mathbf{x} \ge 0$) nhận nhãn $+$, phía lưng tấm ván là $-$. Nếu tấm ván cần dịch ra khỏi gốc (nhờ $b \neq 0$), ta chỉ việc coi $b$ là một trọng số gắn với đầu vào "ảo" luôn bằng $1$!</p>
            </div>

            <div class="card" style="flex:1;">
              <h3>1.3. Từ điển Ký hiệu (Bài giảng PDF &harr; Đề thi UIT)</h3>
              <table class="compact-table">
                <thead>
                  <tr>
                    <th style="width:28%;">Bài giảng PDF</th>
                    <th style="width:28%;">Đề thi UIT (Câu 38)</th>
                    <th style="width:44%;">Ý nghĩa &amp; Quy ước</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>$d$ ; $\mathbf{x} \in \mathbb{R}^d$</td>
                    <td>$n$ ; $x_1,\dots,x_n \in \{0,1\}$</td>
                    <td>Số chiều đầu vào và vector đặc trưng.</td>
                  </tr>
                  <tr>
                    <td>$\operatorname{sign}(\mathbf{w}\cdot\mathbf{x})$</td>
                    <td>$\Theta(\mathbf{w}\cdot\mathbf{x} + b)$</td>
                    <td>Hàm ngưỡng bước: $1$ nếu $\ge 0$; $0$ nếu $&lt; 0$.</td>
                  </tr>
                  <tr>
                    <td>$y^i \in \{-1, +1\}$</td>
                    <td>$y \in \{0, 1\}$</td>
                    <td>PLA dùng $\{-1,+1\}$ để viết gọn $y^i(\mathbf{w}\cdot\mathbf{x}^i) \le 0$.</td>
                  </tr>
                  <tr>
                    <td>Gộp $b$ vào $\mathbf{x} \in \mathbb{R}^{d+1}$</td>
                    <td>$b_o$ (nút đầu ra $o$)</td>
                    <td>Hệ số ngưỡng dịch chuyển siêu phẳng.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "2. Định lý Hội tụ Perceptron (Novikoff), Lề γ & Mở rộng Hiện đại",
      slideRange: "Trang 3–5",
      html: String.raw`
        <div class="grid-55-45">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>2.1. Hai Giả định &amp; Chứng minh Định lý Novikoff (Trang 3–4)</h3>
              <ul>
                <li><strong>Assumption 1 (Tách tuyến tính với lề $\gamma &gt; 0$):</strong> Tồn tại vector đơn vị $\mathbf{w}^\star \in \mathbb{R}^d$ ($\|\mathbf{w}^\star\| = 1$) và hằng số $\gamma &gt; 0$ sao cho mọi điểm $i \in \{1, \dots, n\}$ đều thỏa:
                  $$y^i(\mathbf{w}^\star \cdot \mathbf{x}^i) > \gamma \quad (\text{không điểm nào nằm sát siêu phẳng trong dải } \gamma).$$
                </li>
                <li><strong>Assumption 2 (Tọa độ bị chặn bán kính $R$):</strong> Tồn tại $R \in \mathbb{R}$ sao cho $\|\mathbf{x}^i\| \le R$ với mọi $i \in \{1, \dots, n\}$.</li>
                <li><strong>Định lý 3 (Perceptron Convergence / Novikoff):</strong> Dưới 2 giả định trên, thuật toán PLA thực hiện <strong>tối đa $R^2 / \gamma^2$ lần cập nhật</strong> (sau đó dừng và trả về siêu phẳng tách đúng $100\%$ tập dữ liệu).</li>
              </ul>
              <div class="formula-box">
                $$\textbf{(1) Cận dưới (chiếu lên }\mathbf{w}^\star\textbf{):}\quad \mathbf{w}_{k+1}\cdot\mathbf{w}^\star = \mathbf{w}_k\cdot\mathbf{w}^\star + y^j(\mathbf{x}^j\cdot\mathbf{w}^\star) > \mathbf{w}_k\cdot\mathbf{w}^\star + \gamma \xrightarrow{\mathbf{w}_1=\mathbf{0}} \mathbf{w}_{k+1}\cdot\mathbf{w}^\star > k\gamma$$
                $$\text{Vì }\|\mathbf{w}^\star\|=1\text{ nên theo Cauchy–Schwarz: } \|\mathbf{w}_{k+1}\| = \|\mathbf{w}_{k+1}\|\|\mathbf{w}^\star\| \ge \mathbf{w}_{k+1}\cdot\mathbf{w}^\star > k\gamma \implies \|\mathbf{w}_{k+1}\|^2 > k^2\gamma^2.$$
                $$\textbf{(2) Cận trên (bình phương chuẩn):}\quad \|\mathbf{w}_{k+1}\|^2 = \|\mathbf{w}_k + y^j\mathbf{x}^j\|^2 = \|\mathbf{w}_k\|^2 + \|y^j\mathbf{x}^j\|^2 + \underbrace{2y^j(\mathbf{w}_k\cdot\mathbf{x}^j)}_{\le\, 0\text{ vì bị sai}} \le \|\mathbf{w}_k\|^2 + R^2 \implies \|\mathbf{w}_{k+1}\|^2 \le kR^2.$$
                $$\textbf{(3) Kẹp 2 đầu:}\quad k^2\gamma^2 < \|\mathbf{w}_{k+1}\|^2 \le kR^2 \implies k < \frac{R^2}{\gamma^2}.$$
              </div>
            </div>

            <div class="card" style="flex:1;">
              <h3>2.2. Hạn chế của PLA, Pocket Algorithm &amp; Mở rộng Đa lớp (Trang 4–5)</h3>
              <ul>
                <li><strong>Khi dữ liệu KHÔNG tách tuyến tính:</strong> PLA chuẩn sẽ <strong>lặp vô tận</strong>. Trong thực tế dùng biến thể <em>Pocket Algorithm</em> (lưu giữ cấu hình tốt nhất có ít điểm sai nhất qua các vòng lặp).</li>
                <li><strong>Cải tiến hiện đại &amp; Đa lớp ($L$ lớp):</strong> <strong>SVM</strong> tìm siêu phẳng <em>lề cực đại (maximum margin)</em> thay vì siêu phẳng bất kỳ; <strong>Regularization</strong> tạo trọng số thưa khi $d$ lớn. Với $L$ lớp, huấn luyện $L$ vector $\mathbf{w}(1),\dots,\mathbf{w}(L)$ và dự đoán $\arg\max_{l\in\{1,\dots,L\}} \mathbf{w}(l)\cdot\mathbf{x}$.</li>
              </ul>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <figure class="slide-fig" style="padding:8px;">
              <svg viewBox="0 0 380 235" width="100%" style="max-height:92mm; background:#ffffff; border-radius:4px;">
                <text x="190" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e293b">Hình học Chứng minh Novikoff: Lề γ &amp; Bán kính R</text>
                <!-- Radius circle R -->
                <circle cx="190" cy="130" r="90" fill="#f8fafc" stroke="#cbd5e1" stroke-dasharray="4,3" stroke-width="1.2"/>
                <text x="276" y="72" font-size="9" font-weight="700" fill="#64748b">‖xⁱ‖ ≤ R</text>
                <!-- Margin band -->
                <polygon points="90,192 275,68 292,94 107,218" fill="#fef3c7" opacity="0.55"/>
                <!-- Ideal hyperplane w*·x = 0 -->
                <line x1="98" y1="205" x2="284" y2="81" stroke="#0f766e" stroke-width="2"/>
                <text x="288" y="84" font-size="9" font-weight="700" fill="#0f766e">w⋆·x = 0</text>
                <!-- Margin boundaries -->
                <line x1="82" y1="181" x2="268" y2="57" stroke="#f59e0b" stroke-width="1.2" stroke-dasharray="3,2"/>
                <line x1="114" y1="229" x2="300" y2="105" stroke="#f59e0b" stroke-width="1.2" stroke-dasharray="3,2"/>
                <!-- Normal w* -->
                <line x1="190" y1="130" x2="152" y2="73" stroke="#0f766e" stroke-width="2.2"/>
                <polygon points="152,73 152,82 160,77" fill="#0f766e"/>
                <text x="143" y="68" font-size="10.5" font-weight="800" fill="#0f766e">w⋆ (‖w⋆‖=1)</text>
                <!-- Gamma arrow -->
                <line x1="212" y1="115" x2="196" y2="91" stroke="#d97706" stroke-width="1.6"/>
                <text x="214" y="102" font-size="9.5" font-weight="800" fill="#b45309">lề ≥ γ</text>
                <!-- Positive points (+) -->
                <circle cx="145" cy="60" r="4.5" fill="#10b981"/>
                <text x="133" y="55" font-size="10" font-weight="800" fill="#065f46">+</text>
                <circle cx="122" cy="95" r="4.5" fill="#10b981"/>
                <text x="109" y="92" font-size="10" font-weight="800" fill="#065f46">+</text>
                <circle cx="176" cy="52" r="4.5" fill="#10b981"/>
                <text x="184" y="52" font-size="10" font-weight="800" fill="#065f46">+</text>
                <!-- Negative points (-) -->
                <circle cx="242" cy="170" r="4.5" fill="#ef4444"/>
                <text x="250" y="174" font-size="11" font-weight="800" fill="#991b1b">−</text>
                <circle cx="215" cy="195" r="4.5" fill="#ef4444"/>
                <text x="223" y="199" font-size="11" font-weight="800" fill="#991b1b">−</text>
                <circle cx="265" cy="142" r="4.5" fill="#ef4444"/>
                <text x="273" y="146" font-size="11" font-weight="800" fill="#991b1b">−</text>
                <!-- Current w_k vector -->
                <line x1="190" y1="130" x2="232" y2="88" stroke="#1d4ed8" stroke-width="2" stroke-dasharray="4,2"/>
                <polygon points="232,88 224,90 230,96" fill="#1d4ed8"/>
                <text x="236" y="88" font-size="9.5" font-weight="700" fill="#1d4ed8">wₖ</text>
                <!-- Origin -->
                <circle cx="190" cy="130" r="3" fill="#0f172a"/>
              </svg>
              <figcaption>Minh họa Định lý Novikoff: mọi điểm nằm ngoài dải lề $\gamma$ và nằm trong quả cầu bán kính $R$; góc giữa $\mathbf{w}_k$ và $\mathbf{w}^\star$ thu hẹp dần sau tối đa $R^2/\gamma^2$ bước.</figcaption>
            </figure>

            <div class="callout callout-intuition" style="flex:1;">
              <span class="callout-title">💡 Giải thích "Dành cho người học chậm": Tại sao $k$ bị chặn bởi $R^2/\gamma^2$?</span>
              <p>Mỗi lần sửa sai, độ dài $\|\mathbf{w}_k\|$ tăng chậm (bình phương chỉ nhích thêm tối đa $R^2$), nhưng hình chiếu của nó lên hướng lý tưởng $\mathbf{w}^\star$ lại tăng đều ít nhất $\gamma$ mỗi bước. Hình chiếu không thể vượt quá chính độ dài của vector ($k\gamma &lt; \sqrt{k}R$), nên quá trình sửa sai <strong>bắt buộc phải dừng</strong>! Điều kỳ diệu là cận $R^2/\gamma^2$ <strong>không phụ thuộc số chiều $d$ hay số điểm $n$</strong> — dữ liệu càng có lề rộng ($\gamma$ lớn) thì học càng nhanh.</p>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "3. Giới hạn XOR, Động lực MLP & Giải mẫu Thiết kế Cổng Logic (Câu 38)",
      slideRange: "Trang 2, 4–5 · Trọng tâm Câu 38 (–40)",
      html: String.raw`
        <div class="grid-45-55">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="callout callout-exam">
              <span class="callout-title">🎯 Giải mẫu chi tiết Câu 38 (Đề thi UIT) — Perceptron mô phỏng cổng AND(x₁, x₂)</span>
              <div style="display:flex; gap:10px; align-items:center; margin:4px 0;">
                <div style="flex:1;">
                  <p><strong>Đề bài:</strong> Cho $o = \Theta(w_1 x_1 + w_2 x_2 + b_o)$ với $b_o = -1.5$, $x_1, x_2 \in \{0,1\}$. Chọn $w_1, w_2 \in \{-1.5, -1, -0.5, 0, 0.5, 1, 1.5\}$ để $o = \mathrm{AND}(x_1, x_2)$.</p>
                </div>
                <svg viewBox="0 0 135 66" style="width:38mm; height:19mm; flex-shrink:0; background:#ffffff; border:1px solid #fcd34d; border-radius:6px;">
                  <circle cx="22" cy="17" r="10" fill="#fffbeb" stroke="#92400e" stroke-width="1.2"/>
                  <text x="22" y="20" text-anchor="middle" font-size="9.5" font-weight="700" fill="#78350f">x₁</text>
                  <circle cx="22" cy="49" r="10" fill="#fffbeb" stroke="#92400e" stroke-width="1.2"/>
                  <text x="22" y="52" text-anchor="middle" font-size="9.5" font-weight="700" fill="#78350f">x₂</text>
                  <line x1="32" y1="19" x2="88" y2="31" stroke="#78350f" stroke-width="1.3"/>
                  <polygon points="88,31 82,27 83,33" fill="#78350f"/>
                  <text x="58" y="20" text-anchor="middle" font-size="8.5" font-weight="700" fill="#b45309">w₁</text>
                  <line x1="32" y1="47" x2="88" y2="35" stroke="#78350f" stroke-width="1.3"/>
                  <polygon points="88,35 83,33 82,39" fill="#78350f"/>
                  <text x="58" y="51" text-anchor="middle" font-size="8.5" font-weight="700" fill="#b45309">w₂</text>
                  <circle cx="102" cy="33" r="12" fill="#fef3c7" stroke="#92400e" stroke-width="1.3"/>
                  <text x="102" y="36" text-anchor="middle" font-size="10" font-weight="700" fill="#78350f">o</text>
                  <text x="102" y="57" text-anchor="middle" font-size="7.5" fill="#92400e">b₀ = -1.5</text>
                </svg>
              </div>
              <table class="compact-table" style="margin-top:3px;">
                <thead>
                  <tr><th>$(x_1, x_2)$</th><th>Đích $y$</th><th>Điều kiện lên $z = w_1 x_1 + w_2 x_2 - 1.5$</th><th>Thay $w_1=1, w_2=1$</th></tr>
                </thead>
                <tbody>
                  <tr><td>$(0, 0)$</td><td>$0$</td><td>$z = -1.5 &lt; 0$ (luôn đúng $\forall w_1, w_2$)</td><td>$\Theta(-1.5) = 0$ ✓</td></tr>
                  <tr><td>$(0, 1)$</td><td>$0$</td><td>$w_2 - 1.5 &lt; 0 \iff w_2 &lt; 1.5$</td><td>$\Theta(-0.5) = 0$ ✓</td></tr>
                  <tr><td>$(1, 0)$</td><td>$0$</td><td>$w_1 - 1.5 &lt; 0 \iff w_1 &lt; 1.5$</td><td>$\Theta(-0.5) = 0$ ✓</td></tr>
                  <tr><td>$(1, 1)$</td><td>$1$</td><td>$w_1 + w_2 - 1.5 \ge 0 \iff w_1 + w_2 \ge 1.5$</td><td>$\Theta(+0.5) = 1$ ✓</td></tr>
                </tbody>
              </table>
              <p style="margin-top:4px;"><strong>Đáp án chuẩn điền vào đề:</strong> $w_1 = \mathbf{1},\; w_2 = \mathbf{1}$ (đối xứng, thỏa $w_1, w_2 \le 1 &lt; 1.5$ và $w_1+w_2-1.5 = +0.5 &gt; 0$ cách xa biên $0$; $(1, 0.5)$ hay $(0.5, 1)$ cũng cho $z=0 \implies \Theta(0)=1$ nhưng sát ngưỡng).</p>
            </div>

            <div class="card" style="flex:1;">
              <h3>3.1. Thiết kế nhanh Cổng <code>AND</code>, <code>OR</code>, <code>NOT</code> (Câu 38–40)</h3>
              <table class="compact-table">
                <thead>
                  <tr><th style="width:15%;">Cổng</th><th style="width:45%;">Hệ điều kiện $(z \ge 0 \Leftrightarrow y=1)$</th><th style="width:40%;">Bộ tham số mẫu chuẩn</th></tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong><code>AND</code></strong></td>
                    <td>$b&lt;0;\; w_1+b&lt;0;\; w_2+b&lt;0;\; w_1+w_2+b \ge 0$</td>
                    <td>$w_1 = 1,\; w_2 = 1,\; b = -1.5$</td>
                  </tr>
                  <tr>
                    <td><strong><code>OR</code></strong></td>
                    <td>$b&lt;0;\; w_1+b \ge 0;\; w_2+b \ge 0;\; w_1+w_2+b \ge 0$</td>
                    <td>$w_1 = 1,\; w_2 = 1,\; b = -0.5$</td>
                  </tr>
                  <tr>
                    <td><strong><code>NOT</code></strong></td>
                    <td>$b \ge 0$ (khi $x_1=0$); $\; w_1 + b &lt; 0$ (khi $x_1=1$)</td>
                    <td>$w_1 = -1,\; b = 0.5$ (1 đầu vào)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <figure class="slide-fig">
              <img src="assets/slides/s12_perceptron_p002.png" alt="Trang 2 PDF: Dữ liệu tách tuyến tính và không tách tuyến tính" style="width:100%; height:64mm; max-height:none; object-fit:cover; object-position:50% 14%;" />
              <figcaption>Hình 2 (Trang 2): <strong>Trái:</strong> Tách tuyến tính được bằng 1 đường thẳng; <strong>Phải:</strong> Không tách tuyến tính được (dạng đối xứng 4 góc như <code>XOR</code>).</figcaption>
            </figure>

            <div class="card" style="flex:1;">
              <h3>3.2. Giới hạn <code>XOR</code> &amp; Động lực Chuyển sang Mạng Nhiều tầng (MLP)</h3>
              <div style="display:flex; gap:10px; align-items:center;">
                <div style="flex:1;">
                  <ul>
                    <li><strong>Đại số vô nghiệm:</strong> Để biểu diễn <code>XOR</code> cần $b&lt;0$ và $w_1+w_2+b&lt;0$ (cộng lại: $w_1+w_2+2b &lt; 0$), nhưng lại cần $w_1+b \ge 0$ và $w_2+b \ge 0$ (cộng lại: $w_1+w_2+2b \ge 0$) $\implies$ <strong>Mâu thuẫn!</strong></li>
                    <li><strong>Hình học:</strong> 2 điểm lớp $1$ nằm chéo nhau $(0,1),(1,0)$ xen kẽ 2 điểm lớp $0$ $(0,0),(1,1)$ — không thể cắt bằng <strong>1 đường thẳng</strong>.</li>
                    <li><strong>2 Lối thoát:</strong> (1) <em>Feature Engineering</em>: thêm đặc trưng $x_1 x_2$ vào không gian 3D $(x_1, x_2, x_1 x_2)$; (2) <em>Xếp tầng (MLP 2 lớp)</em>: lớp ẩn học các ranh giới thành phần (<code>OR</code>, <code>NAND</code>) rồi lớp ra ghép lại bằng <code>AND</code>!</li>
                  </ul>
                </div>
                <svg viewBox="0 0 112 84" style="width:36mm; height:27mm; flex-shrink:0; background:#f8fafc; border:1px solid #cbd5e1; border-radius:6px;">
                  <line x1="18" y1="66" x2="96" y2="66" stroke="#94a3b8" stroke-width="1"/>
                  <line x1="18" y1="66" x2="18" y2="10" stroke="#94a3b8" stroke-width="1"/>
                  <rect x="26" y="20" width="46" height="46" fill="none" stroke="#cbd5e1" stroke-dasharray="2,2"/>
                  <circle cx="26" cy="66" r="4.5" fill="#ef4444"/>
                  <text x="20" y="77" font-size="7" fill="#64748b">(0,0)</text>
                  <circle cx="72" cy="20" r="4.5" fill="#ef4444"/>
                  <text x="75" y="18" font-size="7" fill="#64748b">(1,1)</text>
                  <circle cx="26" cy="20" r="4.5" fill="#10b981"/>
                  <text x="20" y="14" font-size="7" fill="#065f46">(0,1)</text>
                  <circle cx="72" cy="66" r="4.5" fill="#10b981"/>
                  <text x="74" y="77" font-size="7" fill="#065f46">(1,0)</text>
                  <line x1="12" y1="30" x2="88" y2="56" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="3,2"/>
                  <text x="89" y="54" font-size="8.5" font-weight="700" fill="#dc2626">?</text>
                </svg>
              </div>
            </div>
          </div>
        </div>
      `
    }
  ]
});
