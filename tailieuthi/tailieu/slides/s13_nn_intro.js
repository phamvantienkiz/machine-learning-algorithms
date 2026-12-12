window.ML_MODULES.push({
  id: "s13_nn_intro",
  order: 13,
  code: "MOD 13 · NEURAL NETS",
  title: "Neural Networks (Mạng Nơ-ron Nhân tạo & Đếm Tham số)",
  sourceFile: "Neural Networks.pdf",
  examRef: "Câu 23",
  sheets: [
    {
      title: "1. Kiến trúc Mạng Nơ-ron (MLP), Hàm Kích hoạt & Công thức Đếm Tham số",
      slideRange: "Slide 1–7",
      html: String.raw`
        <div class="grid-60-40">
          <div style="display:flex; flex-direction:column; gap:5px;">
            <div class="card">
              <h3>1.1. Từ Hồi quy Logistic đến Mạng Nơ-ron Nhiều lớp (MLP / Fully-Connected)</h3>
              <ul>
                <li><strong>Giới hạn tuyến tính (Slide 4):</strong> Hồi quy logistic $a = g(\mathbf{w}^\top\mathbf{x}+b)$ chỉ tạo <strong>biên quyết định thẳng</strong>, không tách được dữ liệu phi tuyến (như bài toán phân lớp 2 vòng tròn đồng tâm).</li>
                <li><strong>Kiến trúc MLP (Slide 5):</strong> Xếp chồng nhiều tầng nơ-ron kết nối đầy đủ (<em>Fully-Connected</em>): lớp đầu vào $\mathbf{a}^{[0]} = \mathbf{x} \in \mathbb{R}^{n_0}$, các lớp ẩn $l=1,\dots,L-1$, và lớp đầu ra $L$. Mỗi kết nối từ tầng $l-1$ ($n_{l-1}$ nút) sang tầng $l$ ($n_l$ nút) được tham số hóa bởi ma trận trọng số $W^{[l]} \in \mathbb{R}^{n_l \times n_{l-1}}$ và vector độ chệch (bias) $\mathbf{b}^{[l]} \in \mathbb{R}^{n_l \times 1}$.</li>
                <li><strong>Tại sao hàm kích hoạt phải phi tuyến? (Slide 6–7):</strong> Nếu bỏ hàm kích hoạt ở các lớp ẩn, tích các phép biến đổi tuyến tính vẫn chỉ là một phép biến đổi tuyến tính duy nhất:
                  $$a^{[3]} = g\!\big(W^{[3]}(W^{[2]}(W^{[1]}\mathbf{x}+\mathbf{b}^{[1]})+\mathbf{b}^{[2]})+b^{[3]}\big) = g(\underbrace{W_{\text{gộp}}}_{1\times 2}\mathbf{x} + b_{\text{gộp}})$$
                  Mạng nhiều lớp sẽ <em>sụp đổ</em> thành 1 tầng hồi quy logistic! Do đó, lớp ẩn bắt buộc dùng <strong>hàm kích hoạt phi tuyến</strong>.</li>
              </ul>
            </div>

            <div class="card">
              <h3>1.2. Các Hàm Kích hoạt (Activation Functions) Phổ biến</h3>
              <table class="compact-table" style="font-size:7.9pt;">
                <thead>
                  <tr>
                    <th style="width:17%;">Hàm</th>
                    <th style="width:27%;">Công thức $g(z)$</th>
                    <th style="width:25%;">Đạo hàm $g'(z)$</th>
                    <th style="width:31%;">Đặc điểm &amp; Vai trò</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Sigmoid</strong></td>
                    <td>$\sigma(z)=\dfrac{1}{1+e^{-z}} \in (0,1)$</td>
                    <td>$\sigma(z)\big(1-\sigma(z)\big)$</td>
                    <td>Dùng ở output nhị phân; dễ <em>vanishing gradient</em> ($\sigma' \le 0.25$), không 0-centered.</td>
                  </tr>
                  <tr>
                    <td><strong>Tanh</strong></td>
                    <td>$\tanh(z)=\dfrac{e^z-e^{-z}}{e^z+e^{-z}} \in (-1,1)$</td>
                    <td>$1-\tanh^2(z)$</td>
                    <td>Có tâm tại $0$ (0-centered) tốt hơn Sigmoid ở lớp ẩn; vẫn bão hòa khi $|z|$ lớn.</td>
                  </tr>
                  <tr>
                    <td><strong>ReLU</strong></td>
                    <td>$\max(0, z)$</td>
                    <td>$1$ ($z>0$); $0$ ($z<0$)</td>
                    <td>Mặc định cho lớp ẩn: tính nhanh, tránh triệt tiêu đạo hàm khi $z>0$; dễ bị <em>Dying ReLU</em>.</td>
                  </tr>
                  <tr>
                    <td><strong>Leaky ReLU</strong></td>
                    <td>$\max(\alpha z, z),\;\alpha \approx 0.01$</td>
                    <td>$1$ ($z>0$); $\alpha$ ($z<0$)</td>
                    <td>Giữ độ dốc nhỏ $\alpha > 0$ ở miền âm, khắc phục triệt để nơ-ron chết (<em>Dying ReLU</em>).</td>
                  </tr>
                  <tr>
                    <td><strong>Softmax</strong></td>
                    <td>$a_j = \dfrac{e^{z_j}}{\sum_{k=1}^C e^{z_k}}$</td>
                    <td>$\dfrac{\partial L}{\partial z_j} = a_j - y_j$ (với CE)</td>
                    <td>Dùng ở lớp output phân loại $C > 2$ lớp: ép đầu ra thành phân phối xác suất $\sum a_j = 1$.</td>
                  </tr>
                </tbody>
              </table>

              <div class="slide-fig" style="padding:3px 6px; margin-top:2px;">
                <svg viewBox="0 0 380 86" width="100%" style="max-height:28mm; background:#ffffff; border-radius:4px;">
                  <!-- Panel 1: Sigmoid & Tanh -->
                  <line x1="16" y1="45" x2="174" y2="45" stroke="#94a3b8" stroke-width="0.9"/>
                  <line x1="95" y1="10" x2="95" y2="80" stroke="#94a3b8" stroke-width="0.9"/>
                  <line x1="16" y1="17" x2="174" y2="17" stroke="#cbd5e1" stroke-dasharray="2,2" stroke-width="0.7"/>
                  <line x1="16" y1="73" x2="174" y2="73" stroke="#cbd5e1" stroke-dasharray="2,2" stroke-width="0.7"/>
                  <path d="M23,44.5 C50,44 70,41 95,31 C120,21 140,18 167,17.5" fill="none" stroke="#1d4ed8" stroke-width="2"/>
                  <path d="M23,72.8 C55,72 75,65 95,45 C115,25 135,18 167,17.2" fill="none" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4,2"/>
                  <text x="98" y="15" font-size="7.5" fill="#475569">+1</text>
                  <text x="98" y="79" font-size="7.5" fill="#475569">-1</text>
                  <text x="16" y="14" font-size="8" font-weight="700" fill="#1d4ed8">Sigmoid</text>
                  <text x="16" y="24" font-size="8" font-weight="700" fill="#dc2626">Tanh</text>
                  <!-- Panel 2: ReLU & Leaky ReLU -->
                  <line x1="204" y1="62" x2="364" y2="62" stroke="#94a3b8" stroke-width="0.9"/>
                  <line x1="284" y1="10" x2="284" y2="80" stroke="#94a3b8" stroke-width="0.9"/>
                  <polyline points="212,72 284,62 356,14" fill="none" stroke="#0f766e" stroke-width="1.9" stroke-dasharray="4,2"/>
                  <polyline points="212,62 284,62 356,14" fill="none" stroke="#7c3aed" stroke-width="2"/>
                  <text x="206" y="14" font-size="8" font-weight="700" fill="#7c3aed">ReLU: max(0, z)</text>
                  <text x="206" y="24" font-size="8" font-weight="700" fill="#0f766e">Leaky ReLU: αz (z&lt;0)</text>
                  <text x="287" y="71" font-size="7.5" fill="#475569">0</text>
                </svg>
                <figcaption>Đồ thị so sánh Sigmoid / Tanh (trái, bão hòa 2 đầu) và ReLU / Leaky ReLU (phải, tuyến tính từng đoạn miền dương).</figcaption>
              </div>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:5px;">
            <figure class="slide-fig">
              <img src="assets/slides/s13_nn_intro_p005.png" alt="Slide 5: Kiến trúc mạng MLP và kích thước ma trận trọng số" style="max-height:54mm;" />
              <figcaption>Slide 5: Mạng MLP $2 \to 3 \to 3 \to 1$ — kích thước $W^{[l]}$ là $(n_l \times n_{l-1})$ và $\mathbf{b}^{[l]}$ là $(n_l \times 1)$. Tổng tham số: $(2\cdot 3+3)+(3\cdot 3+3)+(3\cdot 1+1)=25$.</figcaption>
            </figure>

            <div class="card">
              <h3>1.3. Công thức Đếm Tổng số Tham số (Weights + Biases)</h3>
              <div class="formula-box">
                $$P_l = \underbrace{n_{l-1}\times n_l}_{\text{Weights } W^{[l]}} + \underbrace{n_l}_{\text{Biases } \mathbf{b}^{[l]}} = (n_{l-1} + 1)\cdot n_l \qquad\implies\qquad P_{\text{tổng}} = \sum_{l=1}^{L} (n_{l-1} \cdot n_l + n_l)$$
              </div>
              <div class="callout callout-intuition">
                <span class="callout-title">💡 Giải thích "Dành cho người học chậm": Đếm dây nối + Nút chỉnh ngưỡng</span>
                Giữa lớp trước có $n_{l-1}$ nơ-ron và lớp sau có $n_l$ nơ-ron, mỗi nơ-ron lớp sau kéo đủ $n_{l-1}$ sợi dây từ tất cả nơ-ron lớp trước ($n_{l-1}\times n_l$ trọng số) cộng thêm <strong>1 hệ số bias riêng</strong> để dịch ngưỡng kích hoạt. Nếu đề bài ghi rõ <em>không dùng bias</em>, ta bỏ số hạng $+n_l$.
              </div>
            </div>

            <div class="callout callout-exam" style="flex:1;">
              <span class="callout-title">🎯 Giải mẫu Đề thi — Câu 23 (Đếm tham số CIFAR-10, đáp án B)</span>
              <strong>Đề bài:</strong> Mạng Fully-Connected phân lớp CIFAR-10 (ảnh màu $32\times 32\times 3$, $10$ nhãn đầu ra), có $2$ lớp ẩn gồm $20$ và $10$ nơ-ron. Mỗi nơ-ron tại lớp ẩn và lớp output đều có $1$ bias.
              <ul style="padding-left:14px; margin-top:2px;">
                <li><strong>Bước 1 — Duỗi ảnh đầu vào:</strong> $n_0 = 32 \times 32 \times 3 = 3072$ đặc trưng. Chuỗi kích thước: $3072 \to 20 \to 10 \to 10$.</li>
                <li><strong>Bước 2 — Tính từng tầng ($W + b$):</strong>
                  <br/>• Tầng 1 ($3072 \to 20$): $3072 \times 20 + 20 = 61\,440 + 20 = \mathbf{61\,460}$
                  <br/>• Tầng 2 ($20 \to 10$): $20 \times 10 + 10 = 200 + 10 = \mathbf{210}$
                  <br/>• Tầng 3 ($10 \to 10$): $10 \times 10 + 10 = 100 + 10 = \mathbf{110}$
                </li>
                <li><strong>Bước 3 — Cộng tổng:</strong> $61\,460 + 210 + 110 = \mathbf{61\,780}$ tham số &rarr; <strong>Chọn B</strong>. <em>(Bẫy A = $61\,740$ là do quên cộng $20+10+10=40$ hệ số bias!)</em></li>
              </ul>
            </div>
          </div>
        </div>
      `
    },
    {
      title: "2. Lan truyền Xuôi, Lan truyền Ngược (Chain Rule) & Phân tích Quá khớp",
      slideRange: "Slide 9–17",
      html: String.raw`
        <div class="grid-60-40">
          <div style="display:flex; flex-direction:column; gap:5px;">
            <div class="card">
              <h3>2.1. Lan truyền Xuôi (Forward Propagation) &amp; Hàm Mất mát (Slide 5, 9)</h3>
              <ul>
                <li><strong>Lan truyền xuôi qua từng tầng $l = 1,\dots,L$</strong> (với $\mathbf{a}^{[0]} = \mathbf{x}$):
                  $$\mathbf{z}^{[l]} = W^{[l]}\mathbf{a}^{[l-1]} + \mathbf{b}^{[l]}, \qquad \mathbf{a}^{[l]} = g^{[l]}\big(\mathbf{z}^{[l]}\big)$$
                </li>
                <li><strong>Hàm mất mát phân lớp:</strong>
                  <br/>• <em>Nhị phân (BCE Loss):</em> Trên 1 mẫu $L = -\big(y^{(i)}\log a^{[3](i)} + (1-y^{(i)})\log(1-a^{[3](i)})\big)$; toàn tập $J = -\sum_{i=1}^N \big(y^{(i)}\log a^{[3](i)} + (1-y^{(i)})\log(1-a^{[3](i)})\big)$.
                  <br/>• <em>Đa lớp $C > 2$ (Cross-Entropy + Softmax):</em> $J = -\sum_{i=1}^N \sum_{j=1}^C y_j^{(i)} \log\big(a_j^{[L](i)}\big)$.
                </li>
              </ul>
            </div>

            <div class="card">
              <h3>2.2. Lan truyền Ngược (Backpropagation) theo Quy tắc Dây chuyền (Slide 10–15)</h3>
              <ul>
                <li><strong>Quy tắc chung tại tầng $l$</strong> (ký hiệu $\odot$ là nhân từng phần tử / Hadamard):</li>
              </ul>
              <div class="formula-box">
                $$\frac{\partial L}{\partial W^{[l]}} = \frac{\partial L}{\partial \mathbf{z}^{[l]}}\big(\mathbf{a}^{[l-1]}\big)^\top, \quad \frac{\partial L}{\partial \mathbf{b}^{[l]}} = \frac{\partial L}{\partial \mathbf{z}^{[l]}}, \quad \frac{\partial L}{\partial \mathbf{a}^{[l-1]}} = \big(W^{[l]}\big)^\top \frac{\partial L}{\partial \mathbf{z}^{[l]}}, \quad \frac{\partial L}{\partial \mathbf{z}^{[l-1]}} = \frac{\partial L}{\partial \mathbf{a}^{[l-1]}} \odot g'^{[l-1]}\big(\mathbf{z}^{[l-1]}\big)$$
              </div>
              <table class="compact-table" style="font-size:7.9pt;">
                <thead>
                  <tr>
                    <th style="width:16%;">Tầng</th>
                    <th style="width:42%;">Sai số truyền ngược $\frac{\partial L}{\partial \mathbf{a}^{[l]}},\;\frac{\partial L}{\partial \mathbf{z}^{[l]}}$</th>
                    <th style="width:42%;">Gradient cập nhật $\frac{\partial L}{\partial W^{[l]}},\;\frac{\partial L}{\partial \mathbf{b}^{[l]}}$</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Tầng 3 (Out)</strong></td>
                    <td>$\dfrac{\partial L}{\partial z^{[3]}} = a^{[3]} - y$ (BCE + Sigmoid)</td>
                    <td>$\dfrac{\partial L}{\partial W^{[3]}} = \dfrac{\partial L}{\partial z^{[3]}}(\mathbf{a}^{[2]})^\top,\quad \dfrac{\partial L}{\partial b^{[3]}} = \dfrac{\partial L}{\partial z^{[3]}}$</td>
                  </tr>
                  <tr>
                    <td><strong>Tầng 2 (Ẩn)</strong></td>
                    <td>$\dfrac{\partial L}{\partial \mathbf{a}^{[2]}} = (a^{[3]}-y)(W^{[3]})^\top$, rồi $\dfrac{\partial L}{\partial \mathbf{z}^{[2]}} = \dfrac{\partial L}{\partial \mathbf{a}^{[2]}} \odot \mathbf{a}^{[2]} \odot (1-\mathbf{a}^{[2]})$</td>
                    <td>$\dfrac{\partial L}{\partial W^{[2]}} = \dfrac{\partial L}{\partial \mathbf{z}^{[2]}}(\mathbf{a}^{[1]})^\top,\quad \dfrac{\partial L}{\partial \mathbf{b}^{[2]}} = \dfrac{\partial L}{\partial \mathbf{z}^{[2]}}$</td>
                  </tr>
                  <tr>
                    <td><strong>Tầng 1 (Ẩn)</strong></td>
                    <td>$\dfrac{\partial L}{\partial \mathbf{a}^{[1]}} = (W^{[2]})^\top\dfrac{\partial L}{\partial \mathbf{z}^{[2]}}$, rồi $\dfrac{\partial L}{\partial \mathbf{z}^{[1]}} = \dfrac{\partial L}{\partial \mathbf{a}^{[1]}} \odot \mathbf{a}^{[1]} \odot (1-\mathbf{a}^{[1]})$</td>
                    <td>$\dfrac{\partial L}{\partial W^{[1]}} = \dfrac{\partial L}{\partial \mathbf{z}^{[1]}}\mathbf{x}^\top,\quad \dfrac{\partial L}{\partial \mathbf{b}^{[1]}} = \dfrac{\partial L}{\partial \mathbf{z}^{[1]}}$</td>
                  </tr>
                </tbody>
              </table>
              <ul>
                <li><strong>Cập nhật Gradient Descent (Slide 16):</strong> Cộng dồn gradient trên $N$ mẫu rồi cập nhật $W^{[l]} \leftarrow W^{[l]} - \frac{\alpha}{N}\sum_{i=1}^N \frac{\partial L^{(i)}}{\partial W^{[l]}}$ và $\mathbf{b}^{[l]} \leftarrow \mathbf{b}^{[l]} - \frac{\alpha}{N}\sum_{i=1}^N \frac{\partial L^{(i)}}{\partial \mathbf{b}^{[l]}}$.</li>
              </ul>
            </div>

            <div class="callout callout-intuition">
              <span class="callout-title">💡 Giải thích "Dành cho người học chậm": Bản chất của Backpropagation</span>
              Tưởng tượng dây chuyền 3 khâu tạo ra sai số $a^{[3]}-y$ ở đầu ra. Thay vì thử chỉnh mù từng trọng số ở tầng 1, quy tắc dây chuyền (<em>Chain Rule</em>) gửi <strong>phiếu báo lỗi</strong> $\frac{\partial L}{\partial \mathbf{z}^{[l]}}$ đi ngược từ tầng 3 về tầng 1: mỗi nút tầng trước gom tổng phiếu lỗi từ các nút tầng sau qua ma trận chuyển vị $(W^{[l]})^\top$, nhân thêm độ nhạy hàm kích hoạt $g'(\mathbf{z}^{[l-1]})$. Nhờ tái sử dụng các phiếu lỗi trung gian này, ta tính được đạo hàm của hàng triệu tham số chỉ trong <strong>1 lượt đi xuôi + 1 lượt đi ngược</strong>!
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:5px;">
            <figure class="slide-fig">
              <img src="assets/slides/s13_nn_intro_p010.png" alt="Slide 10: Luồng Forward và Backpropagation hai chiều" style="max-height:53mm;" />
              <figcaption>Slide 10: Sơ đồ hai chiều Forward (trên) và Backpropagation (dưới) cùng đạo hàm trực tiếp tại tầng đầu ra $W^{[3]}, b^{[3]}$.</figcaption>
            </figure>

            <figure class="slide-fig">
              <img src="assets/slides/s13_nn_intro_p016.png" alt="Slide 16: Đường cong Loss và biên quyết định phi tuyến" style="max-height:53mm;" />
              <figcaption>Slide 16: Cài đặt NumPy hội tụ $L \to 0$ sau ~3500 vòng lặp ($\alpha=0.4$), tạo <strong>biên quyết định phi tuyến</strong> bao kín vùng đỏ.</figcaption>
            </figure>

            <div class="card" style="flex:1;">
              <h3>2.3. Phân tích Sức mạnh &amp; Rủi ro Quá khớp (Overfitting, Slide 17)</h3>
              <ul>
                <li><strong>Năng lực biểu diễn:</strong> Mạng nơ-ron với đủ <em>độ sâu</em> (số lớp) và <em>độ rộng</em> (số nơ-ron/lớp) có thể bẻ cong không gian để tạo biên quyết định cực kỳ phức tạp, tách được các đa tạp (<em>manifold</em>) lồng nhau.</li>
                <li><strong>Rủi ro Overfitting:</strong> Do có rất nhiều tham số ($P_{\text{tổng}}$ lớn), mạng dễ "học vẹt" cả nhiễu trong tập huấn luyện, khiến loss train $\approx 0$ nhưng dự đoán kém trên dữ liệu mới.</li>
                <li><strong>Cách khắc phục (Slide 17):</strong> Cần có <strong>tập dữ liệu huấn luyện đủ lớn</strong> (kết hợp Regularization $L_2$, Dropout, Early Stopping và đánh giá trên Validation set).</li>
              </ul>
            </div>
          </div>
        </div>
      `
    }
  ]
});
