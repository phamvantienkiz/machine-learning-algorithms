# Kế Hoạch Tái Thiết Kế: Video Monitor Từng Bước Vi Mô Chuẩn Kỹ Sư Giảng Cho Intern

## 1. Vấn Đề Từ Thiết Kế Trước
- Bản vẽ trước gom 6 khối lớn thành 6 hình tĩnh phức tạp; quá nhiều hộp và dây xuất hiện cùng lúc khiến người xem đọc phụ đề xong không biết hình đang chỉ vào đâu.
- Hiệu ứng màu sắc và hạt bay làm rối mắt, mất đi tính chất sư phạm "kỹ sư thâm niên giảng dạy cho intern".

## 2. Triết Lý Thiết Kế Mới: Whiteboard / Explainer Video Từng Bước Cực Kỳ Tường Minh
- **Phong cách thị giác:** Tối giản, thanh lịch, nền bảng đen kỹ thuật (#0F172A / #0B0F19), các nét vẽ vector màu trắng / xanh ghi / lam nhạt rõ ràng, độ tương phản cao, không màu mè lòe loẹt.
- **Tiêu điểm duy nhất (Single Point of Focus):** Tại mỗi thời điểm, màn hình CHỈ hiển thị hoặc làm nổi bật đúng thành phần đang được giải thích trong phụ đề:
  - Khi nói về Input: Chỉ hiển thị vector số cụ thể và kích thước Tensor.
  - Khi nói về FC Layer: Hiển thị phép nhân ma trận $W \times x$ biến đổi $H \to 2H$.
  - Khi nói về Ghost BN: Hiển thị công thức trừ trung bình chia độ lệch chuẩn của từng chunk.
  - Khi nói về GLU: Zoom cận cảnh, hiển thị 2 số thực tế đi qua 2 nhánh (nhánh tuyến tính và nhánh Sigmoid), van mở/đóng bao nhiêu %, kết quả nhân ra sao, đạo hàm gradient đi ngược như thế nào.
  - Khi nói về Residual & $\sqrt{0.5}$: Hiển thị phép cộng $x + y$, đồng hồ phương sai nhảy từ $1.0 + 1.0 = 2.0$, sau đó nhân $\sqrt{0.5} \approx 0.7071$ thì phương sai tụt về đúng $1.0$.
  - Khi nói về Split $[d[i], a[i]]$: Hiển thị nét cắt kéo đứt đôi vector ra làm 2 phần, nhánh $a$ mũi tên chạy vòng lại, nhánh $d$ chạy tiếp qua ReLU.
  - Khi nói về ReLU: Các giá trị âm bị gạch đỏ chuyển thành 0, giá trị dương giữ nguyên.
  - Khi nói về Aggregation: Hiển thị 3 hàng vector của 3 Step cộng dồn theo cột thành vector $d_{\text{out}}$.
  - Khi nói về Softmax: Nhân $W_{\text{final}}$ ra 2 số Logits, Softmax ra xác suất phần trăm.

## 3. Phân Đoạn 18 Vi Phân Cảnh (Micro-Scenes / Steps)
Thời lượng video: 360 giây (6 phút tường minh, có thể tua hoặc nhảy nhanh từng bước bằng 18 nút micro-step hoặc thanh timeline):

1. **Phase 1: Bức Tranh Tổng Thể (00:00 - 00:20)**
   - Toàn bộ pipeline TabNet thu nhỏ, khoanh vùng hình chữ nhật màu vàng cam: "Feature Transformer nằm ở đâu?".
2. **Phase 2: Input Của Khối Là Gì? (00:20 - 00:40)**
   - Zoom vào đầu vào: Vector đã lọc $M[i] \odot f$ có kích thước $[B, D]$. Hiển thị các ô số thưa.
3. **Phase 3: Khối Con Thứ Nhất — Tầng Fully Connected (00:40 - 01:00)**
   - Ma trận trọng số $W \in \mathbb{R}^{2H \times D}$. Nhân vector mở rộng số chiều lên $2H$. Giải thích tại sao phải là $2H$.
4. **Phase 4: Khối Con Thứ Hai — Ghost Batch Normalization (01:00 - 01:20)**
   - Chia mini-batch thành các sub-batches nhỏ (Ghost). Chuẩn hóa $\frac{x - \mu}{\sqrt{\sigma^2 + \epsilon}}$.
5. **Phase 5: Khối Con Thứ Ba — Trái Tim GLU: Chẻ Đôi Vector (01:20 - 01:40)**
   - Vector $2H$ được cắt đôi: Nửa trái $z_A \in \mathbb{R}^H$, Nửa phải $z_B \in \mathbb{R}^H$.
6. **Phase 6: Nhánh Van Sigmoid $\sigma(z_B)$ Hoạt Động Thế Nào? (01:40 - 02:00)**
   - Cung cấp số cụ thể: $z_B = 2.0 \implies \sigma(2.0) = 0.88$ (van mở 88%). $z_B = -3.0 \implies \sigma(-3.0) = 0.05$ (van gần như đóng chặt).
7. **Phase 7: Phép Nhân Hadamard $z_A \otimes \sigma(z_B)$ (02:00 - 02:20)**
   - Lấy $z_A$ nhân van: Thông tin nào quan trọng thì cho qua, thông tin rác thì dập tắt.
8. **Phase 8: Tại Sao GLU Ăn Đứt ReLU? (Gradient Highway) (02:20 - 02:45)**
   - Đạo hàm $\frac{\partial GLU}{\partial z_A} = \sigma(z_B)$. Đường cao tốc dẫn gradient thẳng về phía trước, không bao giờ chết nơ-ron.
9. **Phase 9: Hoàn Thiện Tầng 1 (Shared Layer 1 Output) (02:45 - 03:05)**
   - Kết quả tầng 1 là vector $h_1 \in \mathbb{R}^H$. Đây là đầu vào của Tầng 2.
10. **Phase 10: Tầng 2 & Khái Niệm Nhánh Tắt Residual (03:05 - 03:25)**
    - Tầng 2 nhận $h_1$, tính ra $\Delta h_2$. Cộng tắt: $h_1 + \Delta h_2$.
11. **Phase 11: Nổ Phương Sai Nếu Không Chuẩn Hóa (03:25 - 03:45)**
    - Chứng minh: $\text{Var}(h_1) = 1$, $\text{Var}(\Delta h_2) = 1 \implies \text{Var}(h_1 + \Delta h_2) = 2$. Qua 4 tầng tăng vọt lên 16!
12. **Phase 12: Phép Màu Hệ Số $\sqrt{0.5}$ (03:45 - 04:10)**
    - Nhân $\sqrt{0.5} \approx 0.7071$. Phương sai: $(\sqrt{0.5})^2 \times 2 = 0.5 \times 2 = 1.00$. Năng lượng mạng ổn định tuyệt đối.
13. **Phase 13: Ghép 2 Tầng Shared + 2 Tầng Step-Dependent (04:10 - 04:35)**
    - Tầng 1 & 2 dùng chung trọng số cho mọi step (tiết kiệm 40% tham số). Tầng 3 & 4 có trọng số riêng cho từng step.
14. **Phase 14: Khối Split — Cây Kéo Cắt Đôi $[d[i], a[i]]$ (04:35 - 05:00)**
    - Vector cuối cùng có độ dài $N_d + N_a$. Dao cắt tách thành vector $d[i]$ và vector $a[i]$.
15. **Phase 15: Đường Đi Của $a[i]$ (Feedback Loop) (05:00 - 05:20)**
    - Vector $a[i]$ uốn ngược trở lại làm la bàn định hướng cho Attentive Transformer ở bước $i+1$.
16. **Phase 16: Đường Đi Của $d[i]$ — Bộ Lọc ReLU (05:20 - 05:40)**
    - Vector $d[i]$ qua $\text{ReLU}$: Các số âm chuyển về 0, chỉ giữ lại bằng chứng khẳng định dương tính.
17. **Phase 17: Decision Aggregation — Cộng Dồn Qua Các Bước (05:40 - 06:05)**
    - Bảng cộng dồn từng bước: $\text{Step 1} + \text{Step 2} + \dots + \text{Step } N \to \mathbf{d}_{\text{out}}$. Tại sao phép cộng ưu việt hơn phép nối chuỗi (Concat).
18. **Phase 18: Tầng Phân Loại Cuối Cùng & Phán Quyết Softmax (06:05 - 06:30)**
    - $\mathbf{d}_{\text{out}}$ nhân ma trận $W_{\text{final}} \to$ Logits $\to$ Softmax ra % xác suất phán quyết.


## 4. Kết Quả Triển Khai Thực Tế
- Đã hoàn tất chuyển đổi toàn bộ engine sang mô hình **Senior ML Engineer Explainer**:
  - 18 vi phân cảnh độc lập (20 giây mỗi cảnh, tổng thời lượng 360 giây / 6 phút).
  - Loại bỏ hoàn toàn hiệu ứng màu mè/CRT scanline, chuyển về phong cách bảng vẽ kỹ thuật (Technical Slate Whiteboard) với các đường nét thanh lịch, độ tương phản cao.
  - Mỗi khung hình chỉ tập trung duy nhất vào 1 thành phần đang được giải thích trong phụ đề:
    * Kích thước Tensor và các giá trị số học cụ thể.
    * Phép nhân ma trận $W \in \mathbb{R}^{2H \times D}$.
    * Cơ chế chia Sub-batch của Ghost BN.
    * Cắt đôi vector $[2H] \to [H, H]$.
    * Hàm Sigmoid nén về $(0, 1)$ với ví dụ mở $92.3\%$ và đóng $95.3\%$.
    * Phép nhân Hadamard với số cụ thể ($4.0 \times 0.92 = 3.68$, $10.0 \times 0.05 = 0.50$).
    * Đạo hàm $\sigma(z_B) > 0$ giữ gradient không bao giờ tắt.
    * Nhánh tắt Residual và bùng nổ phương sai $\mathrm{Var} = 1 + 1 = 2$.
    * Bộ ổn áp $\sqrt{0.5} \approx 0.7071$ kéo phương sai về $1.00$ chuẩn tắc.
    * Cấu trúc ghép 2 Shared (tiết kiệm 40% tham số) + 2 Step-Dependent.
    * Phép cắt đôi Split $[d[i], a[i]]$ phân tách nhiệm vụ kép.
    * Vòng lặp phản hồi $a[i] \to \text{Step } i+1$.
    * Bộ lọc $\mathrm{ReLU}(d[i])$ san bằng số âm về 0.
    * Bảng cộng dồn từng bước theo cột $\mathbf{d}_{\text{out}} = \sum \mathrm{ReLU}(d[i])$.
    * Phép nhân $W_{\text{final}} \to$ Logits $\to$ Xác suất Softmax phán quyết nhãn cuối cùng.
  - Phụ đề thuyết minh chi tiết bằng tiếng Việt với phong thái người hướng dẫn có thâm niên, hỗ trợ KaTeX thời gian thực.
  - 18 nút nhảy nhanh (Pills) cho phép sinh viên / intern click xem ngay bất kỳ bước nào mà không phải chờ đợi.
