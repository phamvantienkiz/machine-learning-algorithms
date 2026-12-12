# Kế Hoạch Thiết Kế: Video Monitor 16:9 Animation — Feature Transformer, GLU & Decision Aggregation

## 1. Mục Tiêu & Yêu Cầu Thiết Kế
- **Tỉ lệ khung hình:** Chuẩn 16:9 Cinema/Monitor Canvas (`aspect-ratio: 16 / 9`), responsive, bo góc cao cấp, hỗ trợ Fullscreen, nút Play/Pause, Scrubber (thanh tua thời gian), Speed (1x, 1.5x, 2x), Chapter jump, Subtitle toggle.
- **Phụ đề (Subtitles):** Vùng Subtitle chuyên nghiệp chạy song hành với từng frame/giây, diễn giải chi tiết bản chất thuật toán bằng tiếng Việt chuẩn học thuật UIT (dễ hiểu, chuẩn xác, trực quan).
- **Công nghệ hiển thị:** SVG + Canvas 2D + CSS Animation + Reactive JS State Engine. Đảm bảo chạy mượt mà 60fps, tự động scale theo mọi kích thước màn hình mà không bị vỡ nét (vector-based).
- **Nội dung diễn giải qua các Scenes (Các trường đoạn phim):**
  1. **Scene 1: Tổng quan Luồng Dữ Liệu TabNet Step (00:00 - 00:25)**
     - Tín hiệu $M[i] \odot f$ đi từ Attentive Transformer vào Feature Transformer.
     - Dòng hạt tín hiệu phát sáng (glowing particle flow) truyền vào hệ thống.
  2. **Scene 2: Giải phẫu Kiến trúc 4-layer: 2 Shared + 2 Step-Dependent (00:25 - 00:55)**
     - Cơ cấu 2 khối dùng chung (mã hóa tri thức toàn cục bảng dữ liệu) $\to$ 2 khối chuyên biệt cho từng Step.
     - Trực quan hóa số lượng tham số tiết kiệm được khi chia sẻ trọng số.
  3. **Scene 3: Giải phẫu Vi mô 1 Block: $FC \to GBN \to GLU$ (00:55 - 01:30)**
     - Vector ẩn $H$ nhân trọng số $W_{2H \times H}$, qua Ghost BatchNorm chuẩn hóa mini-batch.
     - Chẻ đôi thành 2 nhánh: Tuyến tính $z_A$ và Nhánh Cổng $z_B$.
     - Van Sigmoid $\sigma(z_B)$ mở ra đóng vào $[0, 1]$, thực hiện phép nhân Hadamard $z_A \otimes \sigma(z_B)$.
     - Giải thích đạo hàm tuyến tính không suy hao: $\frac{\partial GLU}{\partial z_A} = \sigma(z_B)$.
  4. **Scene 4: Bí Mật Chuẩn Hóa Residual với Hệ Số $\sqrt{0.5}$ (01:30 - 02:05)**
     - Hai luồng sóng: Luồng Input gốc và Luồng sau GLU.
     - Chứng minh hình học: Khi cộng 2 tín hiệu độc lập chuẩn tắc $\mathrm{Var}(x) = 1, \mathrm{Var}(y) = 1 \implies \mathrm{Var}(x+y) = 2$.
     - Nếu không nhân $\sqrt{0.5}$, phương sai bùng nổ qua 4 tầng thành $2 \to 4 \to 8 \to 16$ (hiệu ứng nổ tín hiệu).
     - Nhân $\sqrt{0.5} \approx 0.7071$ giúp phương sai co lại đúng chuẩn tắc $\mathrm{Var} = 1.0$, bảo toàn năng lượng qua mạng sâu.
  5. **Scene 5: Khối Split $[d[i], a[i]]$ & Phân Luồng Kép (02:05 - 02:35)**
     - Vector đầu ra được cắt đôi:
       - Phần $a[i]$ (chiều $N_a$): Truyền ngược về Attentive Transformer cho Step $i+1$.
       - Phần $d[i]$ (chiều $N_d$): Đi qua bộ lọc ReLU để loại bỏ các đóng góp âm.
  6. **Scene 6: Decision Aggregation & Phán Quyết Toàn Cục (02:35 - 03:15)**
     - Tích lũy tích cực qua các step: $\mathbf{d}_{\text{out}} = \sum_{i=1}^{N_{\text{steps}}} \mathrm{ReLU}(d[i])$.
     - Mô phỏng cơ chế bỏ phiếu như Gradient Boosted Trees: Mỗi step cộng dồn bằng chứng.
     - Vector tổng $\mathbf{d}_{\text{out}}$ đi qua ma trận tuyến tính cuối cùng $W_{\text{final}} \to$ Logits $\to$ Phân phối Softmax.

## 2. Vị trí chèn trong File
- Chèn trực tiếp ngay trước `<section id="sec-forward-trace">` trong `presentation/view/deep-dive-feature-transformer.html`.
- Cập nhật mục lục Navigation Sidebar: Thêm mục "Rạp Chiếu Mô Phỏng: Video Monitor 16:9" vào ngay trước Section VI.
- Đảm bảo thiết kế đồng bộ với hệ thống theme (Dark / Light mode) và CSS tokens của dự án.
