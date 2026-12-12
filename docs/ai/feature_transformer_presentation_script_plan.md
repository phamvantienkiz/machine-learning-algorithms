# Kế Hoạch Triển Khai: Trang Kịch Bản Thuyết Trình Feature Transformer, GLU & Decision Aggregation (CS2229 UIT)

## 1. Mục Tiêu & Yêu Cầu Cốt Lõi
- **Mục tiêu**: Xây dựng một trang HTML kịch bản thuyết trình độc lập (`presentation/view/presentation-script-feature-transformer.html`) đóng vai trò là "kịch bản mỏ neo / bám víu" (Presentation Teleprompter Script) giải thích chi tiết, đầy đủ bằng ngôn ngữ tự nhiên về toàn bộ cơ chế **Feature Transformer, GLU và Decision Aggregation** trong TabNet.
- **Giọng văn**: Hoàn toàn **trung lập**, **không sử dụng bất kỳ đại từ nhân xưng** nào (không dùng "tôi", "em", "chúng tôi", "bạn", "các bạn", "quý vị", "thầy").
- **Tính liền mạch**: Luồng dẫn giải được thiết kế từ khởi nguồn bài toán, động lực thiết kế, giải phẫu vi mô FC + Ghost BN, cơ chế van GLU, chứng minh toán học $\sqrt{0.5}$, phân bổ Shared/Independent, phân tách Split $[d[i], a[i]]$, đến Decision Aggregation $\sum \text{ReLU}$ và ma trận đầu ra cuối cùng.
- **Hình thức trình bày**:
  - Bảng kịch bản phân cảnh đồng bộ (Synchronized Presentation Cue Table): Thời lượng, Khung hình mỏ neo toán/hình, Lời thoại giảng giải tự nhiên, Ghi chú phản biện phòng ngự.
  - Chế độ đọc liền mạch (Continuous Reading / Teleprompter Mode) cho phép người thuyết trình theo dõi liên tục.
  - Công thức toán KaTeX chính xác 100%, sơ đồ luồng tín hiệu CSS/SVG, các card trực quan tương thích thiết kế Soft Clean UIT.
- **Liên kết hai chiều**:
  - Bổ sung nút bấm và liên kết trực tiếp trong `presentation/view/deep-dive-feature-transformer.html` (ở topbar, sidebar, và banner chuyên mục 12) dẫn sang trang kịch bản mới.
  - Trang kịch bản mới có topbar navigation dẫn quay trở lại trang chuyên đề kỹ thuật `deep-dive-feature-transformer.html` và `index.html`.

---

## 2. Danh Mục Các Phân Cảnh Trong Kịch Bản Giảng Giải Tự Nhiên
1. **Màn Mở Đầu (Scene 00 - 02:00)**: Bức Tranh Tổng Thể — Động Lực Khiến Dữ Liệu Bảng Cần Feature Transformer.
2. **Khối Kiến Trúc 4 Tầng (Scene 01 - 03:00)**: Cấu Trúc Hybrid 2 Shared + 2 Step-Dependent & Nghịch Lý Tham Số vs FLOPs.
3. **Giải Phẫu Tầng Nơ-ron Vi Mô (Scene 02 - 03:30)**: Fully Connected & Bí Quyết Ổn Định Dữ Liệu Bảng Của Ghost Batch Normalization.
4. **Trái Tim Phi Tuyến Gated Linear Unit (Scene 03 - 04:30)**: Bản Chất Đóng Mở Van $\sigma(z_B)$, Đạo Hàm Tuyến Tính Không Suy Hao & Giải Phóng Hội Chứng Dying ReLU.
5. **Cân Bằng Năng Lượng & Điểm Tựa $\sqrt{0.5}$ (Scene 04 - 04:00)**: Chứng Minh Toán Học Bảo Toàn Phương Sai $\text{Var}=1.0$, So Sánh 3 Kịch Bản Hệ Số.
6. **Khối Split & Nhiệm Vụ Kép (Scene 05 - 02:30)**: Tách Đôi Vector Thành $d[i]$ (Quyết Định) và $a[i]$ (Dẫn Đường).
7. **Cơ Chế Decision Aggregation (Scene 06 - 03:30)**: Bỏ Phiếu Dương ReLU, Phép Cộng Dồn Tích Lũy vs Nối Chuỗi Concat.
8. **Ánh Xạ Kết Quả Cuối Cùng & Tổng Kết (Scene 07 - 02:30)**: Ma Trận Tuyến Tính $W_{\text{final}}$, Softmax Phân Loại và Cấu Trúc Toàn Diện.
9. **Bộ Hỏi - Đáp Phản Biện Nhanh Trước Hội Đồng (Scene 08 - 05:00)**: 5 Câu Hỏi "Hóc Búa" Thường Gặp Về Feature Transformer Kèm Lời Giải Bằng Ngôn Ngữ Tự Nhiên.

---

## 3. Quy Tắc Kỹ Thuật & Thao Tác File
- Thao tác trực tiếp trên các file HTML/CSS/JS bằng các công cụ `read_file`, `write_file`, `edit_file`. Tuyệt đối không dùng script python bên ngoài để sửa file.
- Mọi tài liệu phụ trợ, kế hoạch, kịch bản được lưu trực tiếp trong thư mục `docs/ai/`.
