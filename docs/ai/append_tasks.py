import sys

sys.stdout.reconfigure(encoding='utf-8')

addition = """

---

## 6. Xây Dựng Trang Chuyên Đề Sâu Riêng Biệt: "Feature Transformer, GLU và Decision Aggregation"

### Mục Tiêu & Bối Cảnh Yêu Cầu
- Thành viên nhóm phụ trách thuyết trình chuyên sâu phần: **Feature Transformer, Gated Linear Unit (GLU) và Decision Aggregation**.
- Giảng viên yêu cầu hiểu sâu sắc từng công thức toán học: nguồn gốc ra đời, cấu tạo thành phần, biến đổi toán học/chứng minh từ công thức gốc, diễn đạt bằng ngôn ngữ tự nhiên trơn tru và ví dụ tính tay cụ thể.
- Tích hợp tài liệu tham khảo nhóm đã chuẩn bị (`presentation/report/refer_to_the_explanation.md` và 26 ảnh chụp màn hình trong `presentation/report/images/`).
- Tuân thủ nghiêm ngặt phong cách **Đọc Kép (Dual-Reading)**: đưa trích đoạn bản dịch paper Mục 3 vào trước, sau đó là hệ thống diễn giải sư phạm, ví dụ số học, bộ mô phỏng tương tác và câu hỏi phản biện.

### Các Hạng Mục Đã Hoàn Thành:
1. **Trang Chuyên Đề Chính (`presentation/view/deep-dive-feature-transformer.html`):**
   - **Phần I: Đọc Song Hành Paper**: Nguyên văn trích đoạn Mục 3 (Feature processing & Decision aggregation), Hình 4(a), (c) và công thức trung tâm $[\\mathbf{d}[i], \\mathbf{a}[i]] = f_i(\\mathbf{M}[i] \\odot \\mathbf{f})$.
   - **Phần II: Bức Tranh Tổng Thể**: 3 câu hỏi chiến lược, Từ điển ký hiệu toán học 4 cột, và Sơ đồ luồng xử lý cấp hệ thống.
   - **Phần III: Động Lực Kỹ Thuật**: Vì sao chọn đặc trưng xong vẫn cần mạng nơ-ron sâu? Rào cản của ánh xạ tuyến tính và bài toán tương tác đặc trưng chéo (Học vấn vs Nghề nghiệp).
   - **Phần IV: Giải Phẫu Toán Học FC → BN → GLU**: Phép chiếu ma trận tổ hợp tuyến tính, hiện tượng Internal Covariate Shift và cơ chế **Ghost Batch Normalization** (Hoffer et al. 2017) với virtual batch size $B_V$ và momentum $m_B$.
   - **Phần V: Gated Linear Unit (GLU)**: Công thức gốc Dauphin et al. 2016, cơ chế van điều áp thông tin, **chứng minh giải tích đạo hàm không bị triệt tiêu Dying ReLU** ($\\frac{\\partial GLU}{\\partial z_A} = \\sigma(z_B) > 0$), và ví dụ tính tay số học từng bước.
   - **Phần VI: Residual Connection & Hệ Số $\\sqrt{0.5}$**: Công thức Gehring et al. 2017, **chứng minh toán học bảo toàn phương sai tín hiệu bằng 1.0** qua $L$ tầng sâu ($\\text{Var}(y) = 2c^2 = 1 \\iff c = \\sqrt{0.5}$), bảng so sánh 3 kịch bản hệ số (1.0 vs 0.5 vs $\\sqrt{0.5}$), và ví dụ số học.
   - **Phần VII: Cơ Chế Phân Tầng Shared vs Step-Dependent**: Mô hình hàm ghép $f_i(x) = F_{\\text{ind}, i}(F_{\\text{shared}}(x))$, phân tích tiết kiệm 40% tham số bộ nhớ, và nghịch lý FLOPs vs Model Size khi trả lời giảng viên.
   - **Phần VIII: Khối Split $[\\mathbf{d}[i], \\mathbf{a}[i]]$**: Phân tách trách nhiệm (Decoupled representation learning) để triệt tiêu xung đột gradient giữa hàm mất mát phân loại và cơ chế định hướng chú ý.
   - **Phần IX: Decision Aggregation & Ánh Xạ Đầu Ra**: Công thức $\\mathbf{d}_{\\text{out}} = \\sum \\text{ReLU}(\\mathbf{d}[i])$, lý do áp dụng ReLU để lọc bằng chứng dương, so sánh Phép Cộng (Summation) vs Nối Chuỗi (Concatenation), và ví dụ tính tay từ đầu đến Softmax (Lớp 1: 4.74%, Lớp 2: 95.26%).
   - **Phần X: Trace Forward Pass & Pseudocode**: Mã giả chi tiết từng dòng phản ánh chính xác cấu trúc thực thi của TabNet Encoder.
   - **Phần XI: Bộ 7 Câu Hỏi Phản Biện Sâu**: Tích hợp toàn bộ 7 câu hỏi phản biện hóc búa nhất của giảng viên dạng Accordion mở rộng với câu trả lời 3 phần (Bản chất, Toán học, Lời khuyên thuyết trình).
   - **Phần XII: Bảng Kiểm Chứng Luận Điểm**: Phân định rạch ròi giữa khẳng định của paper vs nhận định diễn giải vs câu hỏi mở.
   - **Phần XIII: Kịch Bản Thuyết Trình 5 Phút**: Bài nói mẫu tự nhiên, chuyên nghiệp để sinh viên trình bày tự tin trước Hội đồng UIT.

2. **Mã Nguồn JavaScript Chuyên Dụng (`presentation/view/js/feature-transformer.js`):**
   - **Widget 1: Interactive GLU Gating Simulator**: Thanh trượt $z_B \\in [-6, 6]$, input $z_A$, vẽ đồ thị hàm Sigmoid động dạng SVG với điểm trượt chuyển động thời gian thực.
   - **Widget 2: Interactive Decision Step Aggregation**: Checkbox bật/tắt từng step $1, 2, 3$, tự động cập nhật vector tổng $\\mathbf{d}_{\\text{out}}$, tính logits qua $\\mathbf{W}_{\\text{final}}$ và vẽ thanh xác suất Softmax thích ứng.
   - **Widget 3: Parameter Scaling Calculator**: Máy tính co giãn tham số so sánh số lượng trọng số giữa Independent 100%, Fully Shared, và TabNet Hybrid theo các kích thước $H$ và $N_{\\text{steps}}$.
   - **Bộ điều khiển Accordion & Nút Expand/Collapse All**: Cho phép mở/đóng 7 câu hỏi phản biện dễ dàng.
   - **Tích hợp KaTeX an toàn**: Tự động render toán học công thức block và inline.

3. **Liên Kết Hệ Thống & Kiểm Tra Cú Pháp:**
   - Cập nhật banner điều hướng và link trong Sidebar của `index.html`.
   - Cập nhật nút điều hướng trên Topbar của `foundations-deep-blocks.html`.
   - Kiểm tra toàn diện bằng `uv run python docs/ai/verify_html.py`: Toàn bộ 6 file HTML đạt chuẩn HTML5 100%, không có bất kỳ thẻ lỗi.
"""

with open('docs/ai/tasks.md', 'a', encoding='utf-8') as f:
    f.write(addition)

print("tasks.md updated successfully.")
