# Báo Cáo Cải Tiến: Video Engine 16:9 Phong Cách 3Blue1Brown Cho Chuyên Đề Feature Transformer

## 1. Mục Tiêu Nâng Cấp
Dựa trên phản hồi sư phạm chuyên sâu của người dùng, hệ thống video đã được chuyển đổi hoàn toàn từ các slide tĩnh sang **Animated Whiteboard Explainer Engine** (lấy cảm hứng từ 3Blue1Brown - Grant Sanderson), giải thích tận tường gốc rễ từng khái niệm nơ-ron, xóa bỏ mọi sự đứt gãy và mơ hồ.

## 2. Các Nút Thắt Đã Được Tháo Gỡ Triệt Để

1. **Giải phẫu Tầng Fully Connected, H, D, 2H và Ma trận Trọng số W (Bước 03):**
   - Không còn dùng 3 khối vuông trừu tượng.
   - Vẽ cụ thể mạng nơ-ron thực thụ:
     * Cột đầu vào có $D$ nơ-ron (ứng với $D$ thuộc tính của bảng).
     * Cột đầu ra có $2H$ nơ-ron.
     * Mạng lưới dây nối (synapses) chằng chịt giữa $D$ nơ-ron đầu vào và $2H$ nơ-ron đầu ra.
   - Giải thích tường minh: $H$ là Hidden Dimension (siêu tham số do kỹ sư chọn, ví dụ $H=8 \implies 2H=16$). Ma trận $W \in \mathbb{R}^{2H \times D}$ chính là bảng gom tất cả trọng số $w_{ij}$ của các dây nối. Giá trị nơ-ron đầu ra là $z_i = \sum_{j=1}^D w_{ij} x_j + b_i$.
   - Chiếu lên $2H$ để chuẩn bị cho nhát cắt chẻ đôi ở GLU.

2. **Trực quan hóa cắt đôi mảng số học trong GLU (Bước 05):**
   - Đưa ra mảng cụ thể 8 ô số: $[+2.1, -0.5, +3.4, +1.2 \mid +0.8, -2.1, +1.5, -0.4]$.
   - Hiệu ứng hoạt họa nhát kéo cắt đôi mảng trượt tách ra thành 2 vector con 4 ô: $z_A \in \mathbb{R}^4$ (nội dung) và $z_B \in \mathbb{R}^4$ (cổng van).

3. **Toán học chuẩn chỉnh: Phân số & Hệ phương trình ReLU vs GLU (Bước 08):**
   - Trình bày công thức phân nhánh toán học chuẩn mực:
     $$\text{ReLU}(x) = \begin{cases} x & x > 0 \\ 0 & x \le 0 \end{cases}, \quad \frac{d\text{ReLU}}{dx} = \begin{cases} 1 & x > 0 \\ 0 & x < 0 \end{cases}$$
     $$\text{GLU}(z_A, z_B) = z_A \cdot \frac{1}{1 + e^{-z_B}}, \quad \frac{\partial \text{GLU}}{\partial z_A} = \frac{1}{1 + e^{-z_B}} > 0 \quad \forall z_B$$
   - Ví dụ thử nghiệm: Khi $x = -2.5$, ReLU cho đạo hàm bằng $0$ (chết nơ-ron). Còn GLU với $z_A = -2.5, z_B = 1.0$ cho đạo hàm $0.731 > 0$, dòng gradient sống sót để lan truyền ngược.

4. **Bảng đối chiếu 3 kiến trúc: TabNet vs MLP vs CNN (Bước 13):**
   - MLP: Trọng số độc lập hoàn toàn giữa các tầng.
   - CNN: Chia sẻ trọng số qua không gian ảnh 2D (Spatial Receptive Fields).
   - TabNet: 2 tầng Shared chia sẻ trọng số qua các Decision Steps (tiết kiệm 40% tham số), kết hợp 2 tầng Indep học quy tắc cục bộ.

5. **Nguồn gốc $d[i]$ và $a[i]$ trong Khối Split (Bước 14):**
   - Làm rõ: Vector $h$ chính là output sau khi đi hết Tầng 4 của Feature Transformer.
   - Thiết kế siêu tham số $H = N_d + N_a$ (ví dụ $H=8 \implies N_d=4, N_a=4$).
   - Khối Split lấy chính vector $h$ 8 ô này cắt đôi: 4 ô đầu là $d[i]$ (Decision), 4 ô sau là $a[i]$ (Attention), không có vector thần bí nào cắt nó cả!

6. **Làm rõ nguồn gốc 3 Step trong "Cộng dồn $d_{\text{out}}$" (Bước 17):**
   - Giải thích bản chất tuần tự đa bước của TabNet:
     * Vòng 1 tạo ra $d[1]$ và $a[1]$ ($a[1]$ gửi sang Vòng 2).
     * Vòng 2 tạo ra $d[2]$ và $a[2]$ ($a[2]$ gửi sang Vòng 3).
     * Vòng 3 tạo ra $d[3]$.
   - Bộ Decision Aggregation gom cả 3 vector $\{d[1], d[2], d[3]\}$ thu thập qua 3 vòng, lọc qua ReLU rồi cộng lại theo cột: $\mathbf{d}_{\text{out}} = \sum_{i=1}^3 \text{ReLU}(d[i])$.
   - Chứng minh tại sao dùng phép cộng (Sum) giữ nguyên kích thước $N_d$ ưu việt hơn phép nối chuỗi (Concat).

7. **Công thức & Tính toán cụ thể Tầng Softmax (Bước 18):**
   - Nhân ma trận cụ thể: $W_{\text{final}} \times \mathbf{d}_{\text{out}} \to$ Logits $[0.50, 3.50]$.
   - Tính tay hàm Softmax: $P_1 = \frac{e^{0.5}}{e^{0.5} + e^{3.5}} = 4.74\%$, $P_2 = \frac{e^{3.5}}{e^{0.5} + e^{3.5}} = 95.26\% \implies$ Dự đoán Lớp 2!

8. **Khắc phục triệt để lỗi hiển thị LaTeX & Tràn chữ:**
   - Dùng tỷ lệ co giãn SVG vector chuẩn và các thẻ hiển thị phân số tự nhiên không bị phụ thuộc vào thời gian render của trình duyệt.
   - Hộp phụ đề sử dụng `word-break: break-word`, `overflow-wrap: break-word`, `font-size: clamp(...)` và căn lề trái tự nhiên giúp văn bản luôn nằm gọn gàng trong khung chứa.
