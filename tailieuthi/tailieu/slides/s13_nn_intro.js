window.ML_MODULES.push({
  id: "s13_nn_intro",
  order: 13,
  code: "MOD 13 · NEURAL NETS",
  title: "Neural Networks (Mạng Nơ-ron Nhân tạo & Đếm Tham số)",
  sourceFile: "Neural Networks.pdf",
  examRef: "Câu 23",
  sheets: [
    {
      title: "1. Kiến trúc Mạng Nơ-ron (MLP), Công thức Đếm Tham số & Câu 23",
      slideRange: "Slide 1–7 · Trọng tâm Câu 23",
      html: String.raw`
        <div class="grid-45-55">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>1.1. Từ Logistic Regression đến Mạng MLP (Slide 4–7)</h3>
              <ul>
                <li><strong>Giới hạn tuyến tính (Slide 4):</strong> Hồi quy logistic $a = g(\mathbf{w}^\top\mathbf{x}+b)$ chỉ tạo <strong>biên quyết định thẳng</strong>, không tách được dữ liệu phi tuyến (như bài toán phân lớp 2 vòng tròn đồng tâm).</li>
                <li><strong>Kiến trúc MLP (Slide 5):</strong> Xếp chồng nhiều tầng nơ-ron kết nối đầy đủ (<em>Fully-Connected</em>): lớp đầu vào $\mathbf{a}^{[0]} = \mathbf{x} \in \mathbb{R}^{n_0}$, các lớp ẩn $l=1,\dots,L-1$, và lớp đầu ra $L$. Mỗi kết nối từ tầng $l-1$ ($n_{l-1}$ nút) sang tầng $l$ ($n_l$ nút) có ma trận trọng số $W^{[l]} \in \mathbb{R}^{n_l \times n_{l-1}}$ và vector độ chệch $\mathbf{b}^{[l]} \in \mathbb{R}^{n_l \times 1}$.</li>
                <li><strong>Tại sao hàm kích hoạt phải phi tuyến? (Slide 6–7):</strong> Nếu bỏ hàm kích hoạt ở các lớp ẩn, tích các phép biến đổi tuyến tính vẫn chỉ là một phép biến đổi tuyến tính duy nhất:
                  $$a^{[3]} = g\!\big(W^{[3]}(W^{[2]}(W^{[1]}\mathbf{x}+\mathbf{b}^{[1]})+\mathbf{b}^{[2]})+b^{[3]}\big) = g(\underbrace{W_{\text{gộp}}}_{1\times 2}\mathbf{x} + b_{\text{gộp}})$$
                  Mạng nhiều lớp sẽ <em>sụp đổ</em> thành 1 tầng hồi quy logistic!</li>
              </ul>
            </div>

            <div class="card" style="flex:1;">
              <h3>1.2. Công thức Đếm Tổng số Tham số (Weights + Biases)</h3>
              <div class="formula-box">
                $$P_l = \underbrace{n_{l-1}\times n_l}_{\text{Weights } W^{[l]}} + \underbrace{n_l}_{\text{Biases } \mathbf{b}^{[l]}} = (n_{l-1} + 1)\cdot n_l \qquad\implies\qquad P_{\text{tổng}} = \sum_{l=1}^{L} (n_{l-1} \cdot n_l + n_l)$$
              </div>
              <div class="callout callout-intuition" style="margin-top:4px; flex:1;">
                <span class="callout-title">💡 Giải thích "Dành cho người học chậm": Đếm dây nối + Nút chỉnh ngưỡng</span>
                <p>Giữa lớp trước có $n_{l-1}$ nơ-ron và lớp sau có $n_l$ nơ-ron, mỗi nơ-ron lớp sau kéo đủ $n_{l-1}$ sợi dây từ tất cả nơ-ron lớp trước ($n_{l-1}\times n_l$ trọng số) cộng thêm <strong>1 hệ số bias riêng</strong> để dịch ngưỡng kích hoạt. Nếu đề bài ghi rõ <em>không dùng bias</em>, ta bỏ số hạng $+n_l$.</p>
              </div>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <figure class="slide-fig">
              <img src="assets/slides/s13_nn_intro_p005.png" alt="Slide 5: Kiến trúc mạng MLP và kích thước ma trận trọng số" style="max-height:90mm;" />
              <figcaption>Slide 5: Mạng MLP $2 \to 3 \to 3 \to 1$ — kích thước $W^{[l]}$ là $(n_l \times n_{l-1})$ và $\mathbf{b}^{[l]}$ là $(n_l \times 1)$. Tổng tham số: $(2\cdot 3+3)+(3\cdot 3+3)+(3\cdot 1+1)=25$.</figcaption>
            </figure>

            <div class="callout callout-exam" style="flex:1;">
              <span class="callout-title">🎯 Giải mẫu Đề thi — Câu 23 (Đếm tham số CIFAR-10, đáp án B)</span>
              <p><strong>Đề bài:</strong> Mạng Fully-Connected phân lớp CIFAR-10 (ảnh màu $32\times 32\times 3$, $10$ nhãn đầu ra), có $2$ lớp ẩn gồm $20$ và $10$ nơ-ron. Mỗi nơ-ron tại lớp ẩn và lớp output đều có $1$ bias.</p>
              <ul style="padding-left:16px; margin-top:4px; display:flex; flex-direction:column; gap:3px;">
                <li><strong>Bước 1 — Duỗi ảnh đầu vào:</strong> $n_0 = 32 \times 32 \times 3 = 3072$ đặc trưng. Chuỗi kích thước: $3072 \to 20 \to 10 \to 10$.</li>
                <li><strong>Bước 2 — Tính từng tầng ($W + b$):</strong>
                  Tầng 1 ($3072 \to 20$): $3072 \times 20 + 20 = \mathbf{61\,460}$; &nbsp;
                  Tầng 2 ($20 \to 10$): $20 \times 10 + 10 = \mathbf{210}$; &nbsp;
                  Tầng 3 ($10 \to 10$): $10 \times 10 + 10 = \mathbf{110}$.
                </li>
                <li><strong>Bước 3 — Cộng tổng:</strong> $61\,460 + 210 + 110 = \mathbf{61\,780}$ tham số &rarr; <strong>Chọn B</strong>. <em>(Bẫy A = $61\,740$ là do quên cộng $20+10+10=40$ hệ số bias!)</em></li>
              </ul>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "2. Bảng So sánh Các Hàm Kích hoạt (Sigmoid, Tanh, ReLU, LeakyReLU, GELU, Softmax)",
      slideRange: "Slide 6–8 · Hàm kích hoạt",
      html: String.raw`
        <div style="display:flex; flex-direction:column; gap:6px; height:100%;">
          <div class="card">
            <h3>2.1. Bảng Đối chiếu Đầy đủ Các Hàm Kích hoạt Phổ biến</h3>
            <table class="compact-table">
              <thead>
                <tr>
                  <th style="width:14%;">Hàm</th>
                  <th style="width:27%;">Công thức $g(z)$</th>
                  <th style="width:25%;">Đạo hàm $g'(z)$</th>
                  <th style="width:34%;">Ưu / Nhược điểm &amp; Vị trí sử dụng</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Sigmoid</strong></td>
                  <td>$\sigma(z)=\dfrac{1}{1+e^{-z}} \in (0,1)$</td>
                  <td>$\sigma(z)\big(1-\sigma(z)\big) \le 0.25$</td>
                  <td>Dùng ở <strong>output nhị phân</strong>; dễ <em>vanishing gradient</em> khi $|z|$ lớn, không 0-centered.</td>
                </tr>
                <tr>
                  <td><strong>Tanh</strong></td>
                  <td>$\tanh(z)=\dfrac{e^z-e^{-z}}{e^z+e^{-z}} \in (-1,1)$</td>
                  <td>$1-\tanh^2(z) \le 1$</td>
                  <td><strong>0-centered</strong> nên hội tụ tốt hơn Sigmoid ở lớp ẩn; vẫn bão hòa khi $|z|$ lớn.</td>
                </tr>
                <tr>
                  <td><strong>ReLU</strong></td>
                  <td>$\max(0, z)$</td>
                  <td>$1$ ($z&gt;0$); $0$ ($z&lt;0$)</td>
                  <td><strong>Mặc định cho lớp ẩn CNN/MLP:</strong> tính nhanh, không bão hòa ở $z&gt;0$; dễ bị <em>Dying ReLU</em>.</td>
                </tr>
                <tr>
                  <td><strong>Leaky ReLU</strong></td>
                  <td>$\max(\alpha z, z),\;\alpha \approx 0.01$</td>
                  <td>$1$ ($z&gt;0$); $\alpha$ ($z&lt;0$)</td>
                  <td>Giữ độ dốc nhỏ $\alpha &gt; 0$ ở miền âm, khắc phục triệt để nơ-ron chết (<em>Dying ReLU</em>).</td>
                </tr>
                <tr>
                  <td><strong>GELU</strong></td>
                  <td>$z\,\Phi(z) \approx 0.5z\big(1+\tanh\![\sqrt{\tfrac{2}{\pi}}(z+0.0447z^3)]\big)$</td>
                  <td>$\Phi(z) + z\,\phi(z)$ (trơn khắp $\mathbb{R}$)</td>
                  <td>Trơn mượt tại $0$, cho phép phần âm nhỏ đi qua có xác suất; chuẩn mực trong <strong>Transformer / BERT / GPT</strong>.</td>
                </tr>
                <tr>
                  <td><strong>Softmax</strong></td>
                  <td>$a_j = \dfrac{e^{z_j}}{\sum_{k=1}^C e^{z_k}} \in (0,1)$</td>
                  <td>$\dfrac{\partial L}{\partial z_j} = a_j - y_j$ (với CE)</td>
                  <td>Dùng ở <strong>lớp output đa lớp $C &gt; 2$</strong>: ép đầu ra thành phân phối xác suất $\sum a_j = 1$.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="grid-55-45" style="flex:1; min-height:0;">
            <figure class="slide-fig" style="padding:6px 8px;">
              <svg viewBox="0 0 460 155" width="100%" style="max-height:66mm; background:#ffffff; border-radius:4px;">
                <!-- Panel 1: Sigmoid & Tanh -->
                <text x="110" y="15" text-anchor="middle" font-size="10" font-weight="800" fill="#1e293b">Nhóm Bão hòa: Sigmoid &amp; Tanh</text>
                <line x1="20" y1="84" x2="205" y2="84" stroke="#94a3b8" stroke-width="1"/>
                <line x1="112" y1="24" x2="112" y2="144" stroke="#94a3b8" stroke-width="1"/>
                <line x1="20" y1="36" x2="205" y2="36" stroke="#cbd5e1" stroke-dasharray="3,2" stroke-width="0.8"/>
                <line x1="20" y1="132" x2="205" y2="132" stroke="#cbd5e1" stroke-dasharray="3,2" stroke-width="0.8"/>
                <path d="M26,83.2 C60,82.5 82,78 112,60 C142,42 164,37.5 198,36.8" fill="none" stroke="#1d4ed8" stroke-width="2.2"/>
                <path d="M26,131 C64,130 88,118 112,84 C136,50 160,38 198,37" fill="none" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,2"/>
                <text x="116" y="33" font-size="8.5" fill="#475569">+1</text>
                <text x="116" y="142" font-size="8.5" fill="#475569">-1</text>
                <text x="26" y="34" font-size="9" font-weight="700" fill="#1d4ed8">Sigmoid σ(z)</text>
                <text x="26" y="47" font-size="9" font-weight="700" fill="#dc2626">Tanh(z)</text>

                <!-- Divider -->
                <line x1="226" y1="16" x2="226" y2="146" stroke="#e2e8f0" stroke-width="1.2"/>

                <!-- Panel 2: ReLU, LeakyReLU, GELU -->
                <text x="345" y="15" text-anchor="middle" font-size="10" font-weight="800" fill="#1e293b">Nhóm Hiện đại: ReLU, Leaky &amp; GELU</text>
                <line x1="244" y1="108" x2="444" y2="108" stroke="#94a3b8" stroke-width="1"/>
                <line x1="344" y1="24" x2="344" y2="144" stroke="#94a3b8" stroke-width="1"/>
                <polyline points="252,122 344,108 432,32" fill="none" stroke="#0f766e" stroke-width="2" stroke-dasharray="4,2"/>
                <polyline points="252,108 344,108 432,32" fill="none" stroke="#7c3aed" stroke-width="2.2"/>
                <path d="M252,108.5 C288,109 312,115 330,113 C346,110 364,90 432,32" fill="none" stroke="#d97706" stroke-width="2.1"/>
                <text x="248" y="34" font-size="9" font-weight="700" fill="#7c3aed">ReLU: max(0, z)</text>
                <text x="248" y="47" font-size="9" font-weight="700" fill="#0f766e">Leaky ReLU (αz)</text>
                <text x="248" y="60" font-size="9" font-weight="700" fill="#d97706">GELU: z·Φ(z)</text>
                <text x="348" y="119" font-size="8.5" fill="#475569">0</text>
              </svg>
              <figcaption>Đồ thị so sánh nhóm bão hòa Sigmoid/Tanh (trái) và nhóm không bão hòa miền dương ReLU / Leaky ReLU / GELU (phải).</figcaption>
            </figure>

            <div class="callout callout-intuition" style="display:flex; flex-direction:column; justify-content:center; gap:4px;">
              <span class="callout-title">💡 Hướng dẫn Chọn Hàm Kích hoạt &amp; Khắc phục Bẫy</span>
              <ul style="padding-left:16px;">
                <li><strong>Lớp ẩn:</strong> Dùng <strong>ReLU / Leaky ReLU</strong> cho MLP &amp; CNN (nhanh, tránh vanishing); dùng <strong>GELU</strong> cho Transformer vì đạo hàm trơn tại $z=0$.</li>
                <li><strong>Lớp đầu ra:</strong> Hồi quy $\to$ Tuyến tính; Nhị phân $\to$ <strong>Sigmoid</strong>; Đa lớp $\to$ <strong>Softmax</strong>.</li>
                <li><strong>Hiện tượng Dying ReLU:</strong> Nếu learning rate quá lớn đẩy $z &lt; 0$ với mọi mẫu, gradient $= 0$ khiến nơ-ron "chết" vĩnh viễn $\implies$ hạ LR hoặc đổi sang Leaky ReLU / GELU.</li>
              </ul>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "3. Lan truyền Xuôi & Lan truyền Ngược (Backpropagation Chain Rule)",
      slideRange: "Slide 9–15",
      html: String.raw`
        <div class="grid-50-50 grid-2">
          <div style="display:flex; flex-direction:column; gap:5px;">
            <div class="card">
              <h3>3.1. Lan truyền Xuôi (Forward Propagation) &amp; Hàm Mất mát (Slide 5, 9)</h3>
              <ul>
                <li><strong>Lan truyền xuôi qua từng tầng $l = 1,\dots,L$</strong> (với $\mathbf{a}^{[0]} = \mathbf{x}$):
                  $$\mathbf{z}^{[l]} = W^{[l]}\mathbf{a}^{[l-1]} + \mathbf{b}^{[l]}, \qquad \mathbf{a}^{[l]} = g^{[l]}\big(\mathbf{z}^{[l]}\big)$$
                </li>
                <li><strong>Hàm mất mát phân lớp:</strong>
                  <br/>&bull; <em>Nhị phân (BCE Loss):</em> Trên 1 mẫu $L = -\big(y^{(i)}\log a^{[3](i)} + (1-y^{(i)})\log(1-a^{[3](i)})\big)$; toàn tập $J = -\sum_{i=1}^N \big(y^{(i)}\log a^{[3](i)} + (1-y^{(i)})\log(1-a^{[3](i)})\big)$.
                  <br/>&bull; <em>Đa lớp $C &gt; 2$ (Cross-Entropy + Softmax):</em> $J = -\sum_{i=1}^N \sum_{j=1}^C y_j^{(i)} \log\big(a_j^{[L](i)}\big)$.
                </li>
              </ul>
            </div>

            <div class="card" style="flex:1;">
              <h3>3.2. Lan truyền Ngược (Backpropagation) theo Chain Rule (Slide 10–16)</h3>
              <div class="formula-box">
                $$\frac{\partial L}{\partial W^{[l]}} = \frac{\partial L}{\partial \mathbf{z}^{[l]}}\big(\mathbf{a}^{[l-1]}\big)^\top, \quad \frac{\partial L}{\partial \mathbf{b}^{[l]}} = \frac{\partial L}{\partial \mathbf{z}^{[l]}}, \quad \frac{\partial L}{\partial \mathbf{a}^{[l-1]}} = \big(W^{[l]}\big)^\top \frac{\partial L}{\partial \mathbf{z}^{[l]}}, \quad \frac{\partial L}{\partial \mathbf{z}^{[l-1]}} = \frac{\partial L}{\partial \mathbf{a}^{[l-1]}} \odot g'^{[l-1]}\big(\mathbf{z}^{[l-1]}\big)$$
              </div>
              <table class="compact-table">
                <thead>
                  <tr>
                    <th style="width:17%;">Tầng</th>
                    <th style="width:42%;">Sai số truyền ngược $\frac{\partial L}{\partial \mathbf{a}^{[l]}},\;\frac{\partial L}{\partial \mathbf{z}^{[l]}}$</th>
                    <th style="width:41%;">Gradient $\frac{\partial L}{\partial W^{[l]}},\;\frac{\partial L}{\partial \mathbf{b}^{[l]}}$</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Tầng 3 (Out)</strong></td>
                    <td>$\dfrac{\partial L}{\partial z^{[3]}} = a^{[3]} - y$ (BCE + Sigmoid)</td>
                    <td>$\dfrac{\partial L}{\partial W^{[3]}} = \dfrac{\partial L}{\partial z^{[3]}}(\mathbf{a}^{[2]})^\top,\; \dfrac{\partial L}{\partial b^{[3]}} = \dfrac{\partial L}{\partial z^{[3]}}$</td>
                  </tr>
                  <tr>
                    <td><strong>Tầng 2 (Ẩn)</strong></td>
                    <td>$\dfrac{\partial L}{\partial \mathbf{a}^{[2]}} = (a^{[3]}-y)(W^{[3]})^\top$, nhân $\odot\,\mathbf{a}^{[2]}\odot(1-\mathbf{a}^{[2]})$</td>
                    <td>$\dfrac{\partial L}{\partial W^{[2]}} = \dfrac{\partial L}{\partial \mathbf{z}^{[2]}}(\mathbf{a}^{[1]})^\top,\; \dfrac{\partial L}{\partial \mathbf{b}^{[2]}} = \dfrac{\partial L}{\partial \mathbf{z}^{[2]}}$</td>
                  </tr>
                  <tr>
                    <td><strong>Tầng 1 (Ẩn)</strong></td>
                    <td>$\dfrac{\partial L}{\partial \mathbf{a}^{[1]}} = (W^{[2]})^\top\dfrac{\partial L}{\partial \mathbf{z}^{[2]}}$, nhân $\odot\,\mathbf{a}^{[1]}\odot(1-\mathbf{a}^{[1]})$</td>
                    <td>$\dfrac{\partial L}{\partial W^{[1]}} = \dfrac{\partial L}{\partial \mathbf{z}^{[1]}}\mathbf{x}^\top,\; \dfrac{\partial L}{\partial \mathbf{b}^{[1]}} = \dfrac{\partial L}{\partial \mathbf{z}^{[1]}}$</td>
                  </tr>
                </tbody>
              </table>
              <ul>
                <li><strong>Cập nhật Gradient Descent (Slide 16):</strong> $W^{[l]} \leftarrow W^{[l]} - \frac{\alpha}{N}\sum_{i=1}^N \frac{\partial L^{(i)}}{\partial W^{[l]}}$ và $\mathbf{b}^{[l]} \leftarrow \mathbf{b}^{[l]} - \frac{\alpha}{N}\sum_{i=1}^N \frac{\partial L^{(i)}}{\partial \mathbf{b}^{[l]}}$.</li>
              </ul>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <figure class="slide-fig">
              <img src="assets/slides/s13_nn_intro_p010.png" alt="Slide 10: Luồng Forward và Backpropagation hai chiều" style="max-height:92mm;" />
              <figcaption>Slide 10: Sơ đồ hai chiều Forward (trên) và Backpropagation (dưới) cùng đạo hàm trực tiếp tại tầng đầu ra $W^{[3]}, b^{[3]}$.</figcaption>
            </figure>

            <div class="callout callout-intuition" style="flex:1;">
              <span class="callout-title">💡 Giải thích "Dành cho người học chậm": Bản chất của Backpropagation</span>
              <ul style="padding-left:16px; margin-top:4px; display:flex; flex-direction:column; gap:4px;">
                <li><strong>Cơ chế "Phiếu báo lỗi":</strong> Tưởng tượng dây chuyền 3 khâu tạo ra sai số $a^{[3]}-y$ ở đầu ra. Thay vì chỉnh mù từng trọng số ở tầng 1, quy tắc dây chuyền (<em>Chain Rule</em>) gửi phiếu báo lỗi $\frac{\partial L}{\partial \mathbf{z}^{[l]}}$ đi ngược từ tầng 3 về tầng 1.</li>
                <li><strong>Quy tắc tại mỗi nút (Local $\times$ Upstream):</strong> Mỗi nút tầng trước gom tổng phiếu lỗi từ tầng sau qua ma trận chuyển vị $(W^{[l]})^\top$, rồi nhân với độ nhạy tại chỗ $g'(\mathbf{z}^{[l-1]})$. Nhờ tái sử dụng các phiếu lỗi trung gian này, ta tính được đạo hàm của hàng triệu tham số chỉ trong <strong>1 lượt đi xuôi + 1 lượt đi ngược</strong>!</li>
              </ul>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "4. Định lý Xấp xỉ Phổ quát (UAT), Thực nghiệm Hội tụ & Quá khớp",
      slideRange: "Slide 16–17 · Nền tảng MLP",
      html: String.raw`
        <div class="grid-45-55">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="card">
              <h3>4.1. Định lý Xấp xỉ Phổ quát (Universal Approximation Theorem — UAT)</h3>
              <div class="formula-box">
                $$\textbf{Cybenko (1989) / Hornik (1991):}\quad \forall\, f \in C(K),\; \forall\, \varepsilon &gt; 0,\; \exists\, M \in \mathbb{N}:\;\; \sup_{\mathbf{x}\in K} \left| \sum_{j=1}^{M} \alpha_j\, \sigma(\mathbf{w}_j^\top\mathbf{x} + b_j) - f(\mathbf{x}) \right| &lt; \varepsilon$$
              </div>
              <ul>
                <li><strong>Ý nghĩa chuẩn xác:</strong> Một mạng MLP chỉ cần <strong>1 lớp ẩn</strong> với số lượng nơ-ron hữu hạn $M$ và hàm kích hoạt phi tuyến (không phải đa thức: Sigmoid, Tanh, ReLU) có thể <strong>xấp xỉ mọi hàm liên tục</strong> $f$ trên tập compact $K \subset \mathbb{R}^d$ với sai số nhỏ tùy ý $\varepsilon &gt; 0$.</li>
                <li><strong>3 Giới hạn thực tiễn:</strong> (1) <em>Tồn tại $\neq$ Học được</em> (GD không chắc tìm ra trọng số tối ưu); (2) <em>Bùng nổ $M = \mathcal{O}(\varepsilon^{-d})$</em> ở mạng nông khi số chiều $d$ lớn; (3) Mạng sâu phân cấp đặc trưng và tổng quát hóa tốt hơn mạng nông siêu rộng.</li>
              </ul>
            </div>

            <div class="card" style="flex:1;">
              <h3>4.2. Phân tích Sức mạnh &amp; Rủi ro Quá khớp (Overfitting, Slide 17)</h3>
              <ul>
                <li><strong>Năng lực biểu diễn:</strong> Mạng nơ-ron với đủ <em>độ sâu</em> (số lớp) và <em>độ rộng</em> (số nơ-ron/lớp) có thể bẻ cong không gian để tạo biên quyết định cực kỳ phức tạp, tách được các đa tạp (<em>manifold</em>) lồng nhau.</li>
                <li><strong>Rủi ro Overfitting:</strong> Do có rất nhiều tham số ($P_{\text{tổng}}$ lớn), mạng dễ "học vẹt" nhiễu trong tập huấn luyện (loss train $\approx 0$ nhưng dự đoán kém trên test).</li>
                <li><strong>Cách khắc phục (Slide 17):</strong> Cần có <strong>tập dữ liệu huấn luyện đủ lớn</strong> kết hợp Regularization $L_2$, Dropout, Early Stopping và chọn siêu tham số trên Validation set.</li>
              </ul>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:6px;">
            <figure class="slide-fig">
              <img src="assets/slides/s13_nn_intro_p016.png" alt="Slide 16: Đường cong Loss và biên quyết định phi tuyến" style="max-height:84mm;" />
              <figcaption>Slide 16: Cài đặt NumPy hội tụ $L \to 0$ sau ~3500 vòng lặp ($\alpha=0.4$), tạo <strong>biên quyết định phi tuyến</strong> bao kín vùng đỏ.</figcaption>
            </figure>

            <figure class="slide-fig" style="padding:6px 8px;">
              <svg viewBox="0 0 430 120" width="100%" style="max-height:46mm; background:#ffffff; border-radius:4px;">
                <text x="215" y="15" text-anchor="middle" font-size="10" font-weight="800" fill="#1e293b">Trực giác UAT: Ghép 2 Nơ-ron Sigmoid tạo Xung hộp (Bump Function)</text>
                <!-- Left: Two sigmoids -->
                <line x1="18" y1="95" x2="185" y2="95" stroke="#94a3b8" stroke-width="1"/>
                <line x1="18" y1="30" x2="18" y2="100" stroke="#94a3b8" stroke-width="1"/>
                <path d="M24,94 L60,94 C66,94 68,36 74,36 L175,36" fill="none" stroke="#1d4ed8" stroke-width="2"/>
                <path d="M24,94 L110,94 C116,94 118,36 124,36 L175,36" fill="none" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4,2"/>
                <text x="67" y="108" text-anchor="middle" font-size="8.5" fill="#1d4ed8">a</text>
                <text x="117" y="108" text-anchor="middle" font-size="8.5" fill="#dc2626">b</text>
                <text x="98" y="28" text-anchor="middle" font-size="8.5" fill="#334155">σ(s(x−a)) − σ(s(x−b))</text>

                <!-- Arrow -->
                <line x1="196" y1="66" x2="226" y2="66" stroke="#475569" stroke-width="1.6"/>
                <polygon points="226,66 219,62 219,70" fill="#475569"/>

                <!-- Right: Sum of bumps approximating f(x) -->
                <line x1="242" y1="95" x2="415" y2="95" stroke="#94a3b8" stroke-width="1"/>
                <rect x="258" y="64" width="26" height="31" fill="#dbeafe" stroke="#2563eb" stroke-width="1.1"/>
                <rect x="284" y="42" width="26" height="53" fill="#dbeafe" stroke="#2563eb" stroke-width="1.1"/>
                <rect x="310" y="34" width="26" height="61" fill="#dbeafe" stroke="#2563eb" stroke-width="1.1"/>
                <rect x="336" y="52" width="26" height="43" fill="#dbeafe" stroke="#2563eb" stroke-width="1.1"/>
                <rect x="362" y="70" width="26" height="25" fill="#dbeafe" stroke="#2563eb" stroke-width="1.1"/>
                <path d="M250,76 C272,56 296,30 323,32 C350,34 372,62 398,80" fill="none" stroke="#0f766e" stroke-width="2.2"/>
                <text x="328" y="109" text-anchor="middle" font-size="8.5" font-weight="700" fill="#0f766e">∑ αⱼ hⱼ(x) ≈ f(x) (tương tự tổng Riemann)</text>
              </svg>
              <figcaption>Cặp Sigmoid ngược dấu tạo xung chữ nhật $[a, b]$; nhân trọng số $\alpha_j$ và cộng lại sẽ xấp xỉ mượt mọi hàm liên tục $f(x)$.</figcaption>
            </figure>

            <div class="callout callout-intuition">
              <span class="callout-title">💡 Tóm tắt nhanh: Tại sao Deep tốt hơn Shallow?</span>
              <p>UAT chứng minh 1 lớp ẩn <em>đủ sức về lý thuyết</em>, nhưng mạng nhiều lớp ẩn học đặc trưng phân cấp tự nhiên nên tiết kiệm tham số theo cấp số nhân và tránh học vẹt tốt hơn hẳn.</p>
            </div>
          </div>
        </div>
      `
    }
  ]
});
