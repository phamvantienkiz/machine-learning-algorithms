# Hướng dẫn chèn ảnh minh họa (`img01` – `img09`) vào Slide `main (1).pdf`

Tài liệu này hướng dẫn vị trí và cách đặt 9 cặp hình minh họa (`img01`–`img09`, gồm cả bản `.png` và `.svg` trong `presentation/image/`) vào bộ slide `presentation/slide/main (1).pdf` (42 trang) sao cho đúng mạch kiến thức, không bị lặp ý và giữ bố cục thoáng của slide.

---

## 1. Lưu ý chọn định dạng `.svg` hay `.png`

Mỗi hình trong `presentation/image/` đều có 2 định dạng có nội dung giống nhau:
- **File `.svg` (Vector — Khuyên dùng nếu phần mềm hỗ trợ):**
  - **LaTeX Beamer:** Nếu slide `main (1).pdf` được biên dịch từ LaTeX, có thể dùng gói `\usepackage{svg}` (`\includesvg[width=\textwidth]{...}`) hoặc chuyển `.svg` sang `.pdf` vector để giữ nét tuyệt đối khi chiếu màn hình lớn.
  - **PowerPoint / Canva / Figma:** Kéo thả trực tiếp `.svg` vào slide, phóng to không bị vỡ chữ.
- **File `.png` (Raster — Độ phân giải cao):**
  - Dùng khi phần mềm trình chiếu hoặc trình biên dịch không hỗ trợ `.svg` (ví dụ `\includegraphics` mặc định của `pdflatex`), hoặc cần chèn nhanh mà không cài thêm Inkscape.

> **Mẹo bố cục:** Bộ slide `main (1).pdf` đang có phong cách rất thoáng (nhiều khoảng trắng, mỗi slide tập trung 1 ý). Vì các ảnh `img01`–`img09` đều có tỉ lệ ngang rộng (~16:9) và chứa khá nhiều thông tin, **nên tạo slide mới cho đa số ảnh** (trừ `img09` có thể thay trực tiếp hình trên Slide 34) thay vì cố nhồi vào slide đã có nhiều chữ.

---

## 2. Bảng tổng hợp vị trí đặt nhanh

| STT | Tên file (`presentation/image/`) | Nội dung chính | Vị trí đề xuất trong `main (1).pdf` | Cách đặt |
| :-: | --- | --- | --- | --- |
| 1 | `img01_decision_tree_example.svg` / `.png` | Ví dụ cây quyết định & vùng chia cứng (không khả vi) | **Sau Slide 4** (hoặc **sau Slide 5**) | Tạo 1 slide mới |
| 2 | `img02_tabnet_tree_analogy_flow.svg` / `.png` | Luồng TabNet tương tự từng tầng cây quyết định | **Sau Slide 11** (hoặc **sau Slide 6**) | Tạo 1 slide mới |
| 3 | `img03_tree_vs_tabnet_mapping.svg` / `.png` | Bảng đối chiếu 1–1: Decision Tree vs TabNet | **Sau Slide 6** (hoặc **sau Slide 22**) | Tạo 1 slide mới |
| 4 | `img04_concrete_sample_step1_step2.svg` / `.png` | Tính tay từng bước trên mẫu Adult Census (`age=39`, `67h`) | **Sau Slide 24** | Tạo 1 slide mới |
| 5 | `img05_softmax_vs_sparsemax.svg` / `.png` | So sánh Softmax (lọt nhiễu) vs Sparsemax (ép về `0.00`) | **Sau Slide 18** | Tạo 1 slide mới |
| 6 | `img06_prior_scales_mechanism.svg` / `.png` | Cơ chế phạt lặp `P[i]` qua các bước (`γ = 1.5`) | **Sau Slide 19** | Tạo 1 slide mới |
| 7 | `img07_glu_gate_mechanism.svg` / `.png` | Cơ chế cổng `GLU = A ⊙ σ(B)` trong Feature Transformer | **Sau Slide 14** | Tạo 1 slide mới |
| 8 | `img08_local_heatmap_samples.svg` / `.png` | Heatmap giải thích cục bộ trên 2 mẫu (Chuyên gia vs Nhà đầu tư) | **Sau Slide 25** | Tạo 1 slide mới |
| 9 | `img09_self_supervised_pipeline.svg` / `.png` | Pipeline 2 giai đoạn: Tự giám sát (che ô) → Tinh chỉnh (ít nhãn) | **Trên Slide 34** (thay hình cũ) | Thay hình trên slide |

---

## 3. Hướng dẫn chi tiết từng hình

### 1. `img01_decision_tree_example` (`.svg` / `.png`)
- **Vị trí đặt:** **Chèn 1 slide mới ngay sau Slide 4** (*"Vì sao nghiên cứu học sâu cho dữ liệu bảng?"*) — hoặc ngay sau Slide 5 (*"Khoảng trống nghiên cứu"*).
- **Tiêu đề slide gợi ý:** *"Cây quyết định: Chọn đặc trưng tốt nhưng không khả vi"*
- **Vì sao đặt ở đây:**
  - Slide 4 vừa nêu *"Trên dữ liệu bảng: Mô hình cây vẫn chiếm ưu thế"*, và Slide 5 nêu *"Học dựa trên cây -> tốt, nhưng cây không khả vi"*.
  - `img01` minh họa trực quan đúng 2 vế đó: bên trái là cây chia cột rõ ràng (`education`, `hours.per.week`, `capital.gain`), bên phải là đồ thị chia vùng cứng (hàm bậc thang → không có đạo hàm liên tục để chạy Gradient Descent).
- **Lời dẫn gợi ý:** *"Để thấy rõ vì sao cây mạnh nhưng lại không khả vi, ta xem một ví dụ cây quyết định dự đoán thu nhập > $50k: mỗi nút chỉ rẽ nhánh cứng If–Else nên tạo ra hàm bậc thang, không thể tối ưu đầu cuối bằng Gradient Descent."*

---

### 2. `img02_tabnet_tree_analogy_flow` (`.svg` / `.png`)
- **Vị trí đặt:** **Chèn 1 slide mới ngay sau Slide 11** (*"Encoder cho dự đoán có giám sát"*).
  *(Phương án phụ: đặt sau Slide 6 nếu muốn giới thiệu tổng quan sớm, nhưng đặt sau Slide 11 hợp hơn vì người nghe vừa thấy các khối `Attentive transformer`, `Feature transformer`, `Mask`, `Split`, `ReLU` trên sơ đồ gốc).*
- **Tiêu đề slide gợi ý:** *"TabNet mô phỏng cây quyết định bằng mạng khả vi"*
- **Vì sao đặt ở đây:**
  - Sơ đồ trên Slide 11 là hình gốc từ bài báo, khá dày ký hiệu. `img02` "dịch" lại chính sơ đồ đó thành 2 hộp rõ ràng: **Bước 1 ≈ Tầng cây 1** và **Bước 2 ≈ Tầng cây 2**, chỉ rõ `a[1] + P[1]` truyền sang bước sau và `d_out = Σ ReLU(d[i])` đóng vai trò tổng hợp các lá cây.
- **Lời dẫn gợi ý:** *"Nhìn sơ đồ gốc ở slide trước dưới góc độ cây quyết định: mỗi Step trong TabNet tương ứng với một tầng cây, nhưng việc chọn cột và kiểm tra ngưỡng đều được làm mềm để giữ tính khả vi."*

---

### 3. `img03_tree_vs_tabnet_mapping` (`.svg` / `.png`)
- **Vị trí đặt:** **Chèn 1 slide mới ngay sau Slide 6** (*"Cách TabNet chọn đặc trưng"*) — **hoặc sau Slide 22** (*"Gộp nhánh dự đoán"*) nếu muốn dùng để tổng kết toàn bộ phần Encoder.
  - Nếu đặt **sau Slide 6**: giúp người nghe nắm bức tranh đối chiếu 1–1 trước khi đi vào công thức toán ở Phần 2.
  - Nếu đặt **sau Slide 22**: lúc này người nghe đã học đủ `Feature Transformer` (Slide 14), `Attentive Transformer` (Slide 17–19) và `d_out` (Slide 21–22), bảng 4 dòng của `img03` sẽ đóng vai trò chốt lại kiến trúc Encoder cực kỳ gọn.
- **Tiêu đề slide gợi ý:** *"Đối chiếu 1–1: Decision Tree truyền thống và TabNet"*
- **Lời dẫn gợi ý:** *"Bảng này tóm tắt 4 thành phần tương ứng giữa cây quyết định và TabNet: từ chọn cột chia nhánh, hàm ngưỡng, độ sâu tuần tự cho đến cách cộng giá trị lá."*

---

### 4. `img07_glu_gate_mechanism` (`.svg` / `.png`)
*(Lưu ý thứ tự theo mạch slide: `img07` nằm ở Slide 14, trước `img05` và `img06`)*
- **Vị trí đặt:** **Chèn 1 slide mới ngay sau Slide 14** (*"Feature Transformer"*).
- **Tiêu đề slide gợi ý:** *"Bên trong khối GLU: Cơ chế cổng chọn lọc thông tin"*
- **Vì sao đặt ở đây:**
  - Slide 14 chỉ vẽ hộp `FC → BN → GLU` trong sơ đồ tổng thể `Feature Transformer`, chưa giải thích bên trong `GLU` làm gì.
  - `img07` cho thấy đầu ra `FC + BN` (chiều `2 × N_dim`) tách thành nhánh giá trị `A` và nhánh cổng `σ(B)`, rồi nhân từng phần tử `A ⊙ σ(B)` để khóa các chiều không cần thiết (ví dụ chiều thứ 2 bị nhân với `0.04` nên giảm xuống `≈ 0`).
- **Lời dẫn gợi ý:** *"Trong Feature Transformer, khối GLU giúp học các ngưỡng mềm khả vi bằng cách tách vector làm đôi: một nửa giữ giá trị, nửa còn lại qua hàm sigmoid làm cổng đóng/mở."*

---

### 5. `img05_softmax_vs_sparsemax` (`.svg` / `.png`)
- **Vị trí đặt:** **Chèn 1 slide mới ngay sau Slide 18** (*"Mask ở bước hiện tại được tính thế nào?"*).
- **Tiêu đề slide gợi ý:** *"Vì sao dùng Sparsemax thay vì Softmax?"*
- **Vì sao đặt ở đây:**
  - Slide 18 có công thức `M[i] = sparsemax(P[i - 1] ⊙ h_i(a[i - 1]))` và dòng giải thích ngắn *"Có thể gán trọng số 0..."*.
  - `img05` chứng minh trực quan bằng một vector điểm thô `z` cụ thể: Softmax luôn chia trọng số `> 0` cho cả `X3, X4, X5` (lọt nhiễu), trong khi Sparsemax cắt bỏ sạch về đúng `0.00`.
- **Lời dẫn gợi ý:** *"Khác với Softmax vốn luôn chia một phần trọng số nhỏ cho mọi cột nhiễu, Sparsemax chiếu vector điểm lên simplex xác suất nên ép được các cột yếu về đúng 0.00."*

---

### 6. `img06_prior_scales_mechanism` (`.svg` / `.png`)
- **Vị trí đặt:** **Chèn 1 slide mới ngay sau Slide 19** (*"Cập nhật Prior scales"*).
- **Tiêu đề slide gợi ý:** *"Ví dụ minh họa cơ chế phạt lặp Prior scales (`γ = 1.5`)"*
- **Vì sao đặt ở đây:**
  - Slide 19 vừa đưa ra công thức `P[i] = ∏ (γ - M[k])` khá trừu tượng.
  - `img06` chạy tay công thức đó qua 2 bước: Bước 1 dùng mạnh `X1 (0.75)` → `P[1]` giảm điểm `X1` xuống `0.75` trong khi giữ nguyên `X3, X4, X5` ở `1.50` → Bước 2 tự động chuyển sang chọn `X3 (0.60)` và `X4 (0.40)`.
- **Lời dẫn gợi ý:** *"Ví dụ với `γ = 1.5`: cột `X1` đã dùng nhiều ở Bước 1 sẽ bị giảm hệ số Prior xuống `0.75`, nhờ vậy sang Bước 2 mô hình ưu tiên chuyển sang khai thác các cột chưa dùng là `X3` và `X4`."*

---

### 7. `img04_concrete_sample_step1_step2` (`.svg` / `.png`)
- **Vị trí đặt:** **Chèn 1 slide mới ngay sau Slide 24** (*"Gộp mask để giải thích"*).
- **Tiêu đề slide gợi ý:** *"Minh họa toàn bộ quy trình trên một mẫu cụ thể"*
- **Vì sao đặt ở đây:**
  - Đây là hình **kết nối trực tiếp với mẫu dữ liệu ở Slide 6** (`age=39`, `Prof-school`, `Prof-specialty`, `67h/tuần`, `capital.gain=0`, `capital.loss=2415`).
  - Tại Slide 24, người nghe vừa học xong công thức `M_agg,b,j` và trọng số đóng góp `η_b[i]`. Đặt `img04` ngay sau Slide 24 giúp ghép nối toàn bộ các mảnh ghép (Bước 1 `M[1]` → Prior `P[1]` → Bước 2 `M[2]` → `η[1], η[2]` → dự đoán `> $50k (92.4%)` và bảng giải thích `M_agg`) trên đúng ví dụ đã mở đầu ở Phần 1.
- **Lời dẫn gợi ý:** *"Quay lại đúng ví dụ đầu bài: ở Bước 1 mô hình tập trung vào học vấn và nghề nghiệp (`η[1] = 1.85`), sau khi trừ Prior thì Bước 2 chuyển sang `capital.loss` (`η[2] = 0.95`), và cuối cùng tổng hợp thành độ quan trọng `M_agg` cho từng cột."*

---

### 8. `img08_local_heatmap_samples` (`.svg` / `.png`)
- **Vị trí đặt:** **Chèn 1 slide mới ngay sau Slide 25** (*"Mask cho thấy mô hình dùng cột nào"*).
- **Tiêu đề slide gợi ý:** *"Giải thích cục bộ: Mỗi mẫu chọn một tập đặc trưng khác nhau"*
- **Vì sao đặt ở đây:**
  - Slide 25 hiện dùng ảnh heatmap đen–trắng trên tập `Syn4` từ bài báo gốc, khá khó quan sát nhanh khi thuyết trình.
  - `img08` đặt ngay sau đó sẽ minh họa cực rõ tính chất **instance-wise** (chọn đặc trưng theo từng mẫu): Mẫu A (Chuyên gia làm 67h/tuần) được giải thích bởi `Học vấn, Giờ làm, Nghề nghiệp`, còn Mẫu B (Nhà đầu tư tài chính) lại tự động chuyển hoàn toàn sang `Cap.gain` và `Cap.loss`.
- **Lời dẫn gợi ý:** *"Khác với Feature Importance truyền thống vốn dùng chung một bảng cho cả tập dữ liệu, TabNet tạo mask riêng cho từng mẫu — người làm chuyên môn được đánh giá theo học vấn và giờ làm, còn nhà đầu tư được đánh giá theo vốn lời/lỗ."*

---

### 9. `img09_self_supervised_pipeline` (`.svg` / `.png`)
- **Vị trí đặt:** **Thay thế trực tiếp hình minh họa trên Slide 34** (*"Tiền huấn luyện rồi tinh chỉnh Encoder"*).
  *(Nếu muốn giữ hình gốc của bài báo trên Slide 34 thì chèn `img09` thành 1 slide mới ngay trước hoặc ngay sau Slide 34).*
- **Vì sao đặt ở đây:**
  - Hình hiện tại trên Slide 34 là ảnh chụp nguyên bản tiếng Anh từ bài báo (`Unsupervised pre-training` / `Supervised fine-tuning`), chữ nhỏ và chưa giải thích rõ phần tính mất mát.
  - `img09` là bản Việt hóa đồng bộ màu sắc với slide, thể hiện rõ ô bị che `? (Che)`, phần `(bỏ qua)` khi tính `L_recon`, mũi tên **Chuyển trọng số** sang `Pre-trained TabNet Encoder` và **Lớp FC đầu ra** ở Giai đoạn 2 — đồng thời tạo bước đệm tự nhiên cho công thức `L_recon` ở Slide 39.
- **Lời dẫn gợi ý:** *"Ở giai đoạn tự giám sát, ta che ngẫu nhiên một số ô và chỉ tính lỗi tái tạo `L_recon` trên các ô bị che; sau đó chuyển toàn bộ trọng số Encoder đã học sang giai đoạn tinh chỉnh với ít dữ liệu có nhãn."*

---

## 4. Tóm tắt mạch trình bày sau khi chèn

Nếu giữ cấu trúc gốc và chèn đúng theo hướng dẫn trên, thứ tự mạch slide của bạn sẽ đi rất mượt theo dòng suy luận:

1. **Phần 1 — Đặt vấn đề & Ý tưởng (Slide 1–7):**
   - Slide 4–5 (Vì sao cây mạnh nhưng không khả vi) → **`img01`** (Ví dụ cây + vùng chia cứng)
   - Slide 6 (Cách TabNet chọn đặc trưng) → **`img03`** (Bảng đối chiếu 1–1 Tree vs TabNet) *(hoặc để `img03` sau Slide 22)*
2. **Phần 2.1 — Kiến trúc Encoder (Slide 10–25):**
   - Slide 11 (Sơ đồ Encoder gốc) → **`img02`** (Sơ đồ Encoder quy đổi về từng tầng cây)
   - Slide 14 (Feature Transformer) → **`img07`** (Cơ chế cổng GLU)
   - Slide 18 (Công thức Sparsemax) → **`img05`** (Softmax vs Sparsemax)
   - Slide 19 (Công thức Prior scales) → **`img06`** (Ví dụ số `P[1]` với `γ = 1.5`)
   - Slide 23–24 (Gộp mask `M_agg`) → **`img04`** (Walkthrough số cụ thể mẫu Adult Census)
   - Slide 25 (Heatmap Syn4) → **`img08`** (Heatmap 2 mẫu Chuyên gia vs Nhà đầu tư)
3. **Phần 2.2 — Decoder & Tiền huấn luyện (Slide 32–35):**
   - Slide 34 → Thay bằng **`img09`** (Pipeline tự giám sát → tinh chỉnh).
