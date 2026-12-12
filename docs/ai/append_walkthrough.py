import sys

sys.stdout.reconfigure(encoding='utf-8')

walkthrough_addition = """

---

## 5. Chuyên Đề Phân Tích Chuyên Sâu: Feature Transformer, GLU và Decision Aggregation (`deep-dive-feature-transformer.html`)

### 5.1. Bối Cảnh & Động Lực
Thành viên nhóm được phân công phụ trách thuyết trình và phản biện chuyên sâu phần: **Feature Transformer, GLU và Decision Aggregation**. Giảng viên yêu cầu hiểu sâu sắc từng công thức toán học từ gốc rễ, diễn đạt trơn tru bằng ngôn ngữ tự nhiên và có khả năng trả lời bất kỳ câu hỏi phản biện nào.

### 5.2. Các Trụ Cột Tri Thức & Sáng Tạo Trong Chuyên Đề:
1. **Hệ Thống Đọc Kép (Dual-Reading)**:
   - Trích đoạn nguyên văn bản dịch tiếng Việt của Mục 3 (Feature processing & Decision aggregation), Hình 4(a), (c) và công thức trung tâm $[\\mathbf{d}[i], \\mathbf{a}[i]] = f_i(\\mathbf{M}[i] \\odot \\mathbf{f})$.
   - Người học đọc trọn vẹn văn phong gốc của bài báo trước, sau đó tiếp cận phần giải thích sư phạm đa chiều.

2. **Giải Phẫu Toán Học FC → BN → GLU**:
   - **Fully Connected**: Phép chiếu ma trận tổ hợp tuyến tính và ví dụ số học tính tay với $x = [2, 3]^T, Wx + b = [8, 2]^T$.
   - **Ghost Batch Normalization (GBN - Hoffer et al. 2017)**: Nghịch lý lô lớn trên GPU và cơ chế chia lô ảo $B_V$ với momentum $m_B = 0.02$. Lý giải vì sao tầng đặc trưng thô dùng BN chuẩn, còn các tầng ẩn bên trong dùng Ghost BN.
   - **Gated Linear Unit (GLU - Dauphin et al. 2016)**:
     - Công thức: $\\text{GLU}(z) = z_A \\odot \\sigma(z_B)$.
     - **Chứng minh giải tích đạo hàm không bị triệt tiêu Dying ReLU**: $\\frac{\\partial \\text{GLU}}{\\partial z_A} = \\sigma(z_B) > 0$. Đường truyền gradient tuyến tính luôn mở, khắc phục triệt để nhược điểm của ReLU.
     - Ví dụ tính tay từng bước với $x = [2, 1]^T, Wx = [2, 2, -2, -2]^T \\implies \\sigma(-2) \\approx 0.1192 \\implies \\text{GLU}(z) \\approx [0.2384, 0.2384]$.

3. **Chứng Minh Toán Học Hệ Số Residual $\\sqrt{0.5}$ (Gehring et al. 2017)**:
   - Chứng minh phương sai: $\\text{Var}(c(x + F(x))) = c^2 [\\text{Var}(x) + \\text{Var}(F(x))] = 2c^2$.
   - Điều kiện cân bằng năng lượng sóng: $2c^2 = 1.0 \\iff c = \\frac{1}{\\sqrt{2}} = \\sqrt{0.5} \\approx 0.7071$.
   - So sánh 3 kịch bản: $c=1.0$ (bùng nổ $2^L$), $c=0.5$ (triệt tiêu $(0.5)^L$), và $c=\\sqrt{0.5}$ (bảo toàn 1.0).

4. **Cơ Chế Phân Tầng Shared vs Step-Dependent**:
   - 2 Shared Layers học cấu trúc hình học tổng quát của dữ liệu bảng.
   - 2 Step-Dependent Layers chuyên biệt hóa quy tắc từng bước.
   - Giúp tiết kiệm tới 40% dung lượng bộ nhớ tham số.
   - **Điểm phản biện quan trọng**: Chia sẻ tham số giúp giảm model size nhưng *không giảm FLOPs* vì mỗi step có vector đầu vào $M[i] \\odot f$ khác nhau.

5. **Khối Split & Decision Aggregation**:
   - Tách đôi $[\\mathbf{d}[i], \\mathbf{a}[i]]$ để triệt tiêu xung đột gradient giữa hàm mất mát phân loại và cơ chế định hướng chú ý.
   - Quyết định tổng thể $\\mathbf{d}_{\\text{out}} = \\sum \\text{ReLU}(\\mathbf{d}[i])$ và chiếu qua $\\mathbf{W}_{\\text{final}}$.
   - Lý giải vì sao dùng $\\text{ReLU}$ để lọc bằng chứng tích cực, và vì sao dùng Phép Cộng (Summation) thay vì Nối Chuỗi (Concatenation) để giữ cố định số chiều $N_d$.
   - Ví dụ tính tay từ đầu đến Softmax: $\\mathbf{d}_{\\text{out}} = [3, 5] \\implies \\text{Logits} = [0.5, 3.5] \\implies P(\\text{Lớp 1}) \\approx 4.74\\%, P(\\text{Lớp 2}) \\approx 95.26\\%$.

6. **Hệ Thống 3 Widget Tương Tác**:
   - **Widget 1: Interactive GLU Simulator**: Slider $z_B \\in [-6, 6]$, input $z_A$, vẽ đồ thị hàm Sigmoid động dạng SVG với điểm kích hoạt chuyển động theo thời gian thực.
   - **Widget 2: Interactive Decision Aggregation Simulator**: Checkbox bật/tắt từng step $1, 2, 3$, tự động cập nhật vector tổng $\\mathbf{d}_{\\text{out}}$, logits và phân phối xác suất Softmax.
   - **Widget 3: Parameter Scaling Calculator**: Máy tính co giãn tham số kiến trúc theo số chiều ẩn $H$, số bước $N_{\\text{steps}}$, so sánh trực quan giữa Independent vs Shared vs Hybrid TabNet.

7. **Bộ 7 Câu Hỏi Phản Biện Sâu (FAQ) & Kịch Bản Thuyết Trình 5 Phút**:
   - Accordion 7 câu hỏi phản biện hóc búa của giảng viên với lời giải 3 phần hoàn chỉnh.
   - Kịch bản bài nói mẫu 5 phút tự nhiên, đĩnh đạc, sẵn sàng bảo vệ đề tài trước Hội đồng UIT.
"""

with open('docs/ai/walkthrough.md', 'a', encoding='utf-8') as f:
    f.write(walkthrough_addition)

print("walkthrough.md updated successfully.")
