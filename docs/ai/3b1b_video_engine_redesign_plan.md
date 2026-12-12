# Kế Hoạch Tái Thiết Kế: Video Engine 16:9 Phong Cách 3Blue1Brown (Grant Sanderson Style)

## 1. Phân Tích Phản Hồi Từ Người Dùng
1. **Khái niệm Nơ-ron, H, D, 2H và Ma trận Trọng số trong FC Layer:**
   - Người dùng chưa hình dung được mạng Fully Connected thực sự gồm các node và dây nối như thế nào.
   - Cần vẽ rõ: Cột $D$ nơ-ron đầu vào (Input layer) $\to$ Cột $2H$ nơ-ron đầu ra (Output layer).
   - Vẽ các đường liên kết (synapses) giữa các nơ-ron với trọng số $w_{ij}$.
   - Giải thích: $D$ là số thuộc tính bảng đầu vào. $H$ là số chiều tiềm ẩn (Hidden Dimension, một siêu tham số do ta chọn, ví dụ $H=8$). $2H = 16$. Ma trận $W$ kích thước $[2H \times D]$ chính là bảng gom tất cả trọng số của các dây nối giữa 2 tầng nơ-ron.
   - Minh họa công thức nơ-ron: $z_i = \sum_{j=1}^D w_{ij} x_j + b_i$.

2. **Cắt Đôi Vector trong GLU:**
   - Phải có mảng các ô số cụ thể dài 8 ô (ví dụ: $[2.1, -0.5, 3.4, 1.2 \mid 0.8, -2.1, 1.5, -0.4]$).
   - Hoạt ảnh (animation) tách đôi vật lý: mảng 8 ô trượt tách ra thành 2 mảng 4 ô ($z_A$ và $z_B$).
   - Mảng $z_B$ chạy qua hàm Sigmoid từng ô một để sinh ra mảng van mở $[0.69, 0.11, 0.82, 0.40]$.
   - Mảng $z_A$ nhân tương ứng từng ô (Hadamard).

3. **Toán Học Chuẩn Chỉnh: Phân Số Cho ReLU và GLU:**
   - Trình bày công thức dạng ngoặc nhọn hệ phương trình phân nhánh:
     $$\text{ReLU}(x) = \begin{cases} x & \text{khi } x > 0 \\ 0 & \text{khi } x \le 0 \end{cases}, \quad \frac{d\text{ReLU}}{dx} = \begin{cases} 1 & \text{khi } x > 0 \\ 0 & \text{khi } x < 0 \end{cases}$$
     $$\text{GLU}(z_A, z_B) = z_A \cdot \sigma(z_B) = \frac{z_A}{1 + e^{-z_B}}, \quad \frac{\partial \text{GLU}}{\partial z_A} = \sigma(z_B) = \frac{1}{1 + e^{-z_B}} > 0$$
   - Thử nghiệm số cụ thể chạy song song: khi số âm $x = -2.5$ đi qua ReLU thì bị triệt tiêu đạo hàm về $0$ (chết nơ-ron), trong khi qua GLU thì đạo hàm là số dương $\approx 0.73$ (gradient sống sót).

4. **So Sánh Kiến Trúc Với MLP & CNN:**
   - Bảng đối chiếu trực quan 3 cơ chế:
     * MLP truyền thống: Mỗi tầng có trọng số riêng biệt, không chia sẻ.
     * CNN: Chia sẻ trọng số qua không gian (Receptive field quét trên ảnh 2D).
     * TabNet: 2 tầng Shared chia sẻ trọng số qua các Decision Steps (tương tự lướt qua thời gian), 2 tầng Indep giữ tham số riêng.

5. **Giải Thích Nguồn Gốc $d[i]$ và $a[i]$ Trong Khối Split:**
   - Vector $h$ từ đâu ra? Nó chính là vector 16 chiều sau khi đi hết Tầng 4 của Feature Transformer.
   - TabNet cấu hình số chiều $H = N_d + N_a$ (ví dụ $H=16$, $N_d=8$, $N_a=8$).
   - Khối Split lấy chính vector $h$ này chia đôi: 8 ô đầu tiên đặt tên là $d[i]$, 8 ô sau đặt tên là $a[i]$!

6. **Giải Thích Nguồn Gốc 3 Step Trong "Cộng Dồn $d_{\text{out}}$":**
   - Làm rõ vòng lặp TabNet:
     * Vòng 1 (Step 1): Chạy Feature Transformer $\to$ sinh ra $d[1]$ và $a[1]$. Vector $d[1]$ đưa vào bộ nhớ đệm, $a[1]$ gửi về Attentive Transformer cho Step 2.
     * Vòng 2 (Step 2): Nhận $a[1]$, chọn đặc trưng mới $\to$ sinh ra $d[2]$ và $a[2]$. Vector $d[2]$ đưa vào bộ nhớ đệm, $a[2]$ gửi cho Step 3.
     * Vòng 3 (Step 3): Chạy $\to$ sinh ra $d[3]$ và $a[3]$.
   - Bộ tích lũy Decision Aggregation gom cả 3 vector $\{d[1], d[2], d[3]\}$ đã thu thập qua 3 vòng, lọc qua ReLU rồi cộng lại theo cột $\mathbf{d}_{\text{out}} = \sum \text{ReLU}(d[i])$.

7. **Công Thức & Tính Toán Chi Tiết Lớp Softmax Cuối Cùng:**
   - Tính toán ma trận cụ thể: $W_{\text{final}} \times \mathbf{d}_{\text{out}} + b \to$ Logits $[0.50, 3.50] \to$ Softmax:
     $$P(\text{Class 1}) = \frac{e^{0.5}}{e^{0.5} + e^{3.5}} = 4.74\%, \quad P(\text{Class 2}) = \frac{e^{3.5}}{e^{0.5} + e^{3.5}} = 95.26\%$$

8. **Tính Liên Tục (Continuity & Fluid Transitions) Phong Cách 3Blue1Brown:**
   - Không chuyển cảnh "bụp một cái" như slide rời rạc.
   - Toàn bộ video là một không gian camera liên tục (Smooth Camera Pan / Zoom in / Zoom out) bằng cách nội suy `viewBox` của SVG theo thời gian thực ($t$).
   - Các hạt tín hiệu và con số di chuyển mượt mà từ cổng vào, chảy qua các nơ-ron, chẻ đôi, rồi bay về thùng tích lũy.
   - Sửa triệt để các lỗi tràn chữ (text-overflow) bằng cách căn chỉnh tọa độ SVG, tự động xuống dòng và dùng tỷ lệ co giãn vector chuẩn mực.
