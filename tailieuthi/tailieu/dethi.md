# ĐỀ THI MẪU — THUẬT TOÁN VÀ LÝ THUYẾT HỌC MÁY (CAO HỌC UIT)

> **Nguồn:** Tổng hợp trực tiếp từ các ảnh chụp đề thi trong thư mục `tailieuthi/dethi/` (đã qua 2 vòng đọc trực tiếp và kiểm duyệt độc lập).
> **Cấu trúc đề:** Đề gốc ghi **40 câu hỏi (mỗi câu 0.25 điểm)**, gồm **35 câu trắc nghiệm** và **5 câu tự luận/điền đáp án** (thực tế phần bảng trả lời tô đen từ Câu 35–40, tức 34 câu trắc nghiệm + 6 câu từ Câu 35–40; xem ghi chú chi tiết bên dưới). Hiện có ảnh từ **Trang 1/12 đến Trang 11/12** (đến hết Câu 38); **thiếu ảnh Trang 12/12** (dự kiến chứa Câu 39 và Câu 40).

---

## 1. Bảng ánh xạ ảnh gốc và trạng thái trùng lặp

| Trang trên giấy | File ảnh chính | Ảnh trùng / Ảnh chụp lại | Nội dung câu hỏi | Ghi chú |
| :---: | :--- | :--- | :--- | :--- |
| Trang 1 / 12 | `page1.jpg` | — | Bảng trả lời + Câu 1 – Câu 2 | Bảng trả lời có viết tay bằng bút chì |
| Trang 2 / 12 | `page21.jpg` | `page2.jpg` (góc chụp khác), `page22.jpg` (trùng MD5 với `page2.jpg`) | Câu 3 – Câu 8 | `page21.jpg` thẳng và rõ hơn; đã đối chiếu cả hai |
| Trang 3 / 12 | `page3.jpg` | — | Câu 9 – Câu 11 | Rõ nét |
| Trang 4 / 12 | `page4.jpg` | `page42.jpg` (góc xa hơn, bị cắt nhẹ chân trang) | Câu 12 – Câu 15 | Đọc từ `page4.jpg`, đối chiếu với `page42.jpg` |
| Trang 5 / 12 | `page5.jpg` | — | Đoạn dẫn chung + Câu 16 | Có 2 hình vẽ scatter/contour 2D |
| Trang 6 / 12 | `page6.jpg` | — | Câu 17 – Câu 18 | Mép trái ảnh bị cắt mất phần đầu một số dòng |
| Trang 7 / 12 | `page7.jpg` | `page72.jpg` (chụp cận, bị cắt mép phải Câu 22) | Câu 19 – Câu 22 | Kết hợp độ nét của `page72.jpg` và đủ lề của `page7.jpg` |
| Trang 8 / 12 | `page8.jpg` | — | Câu 23 – Câu 28 | Mép phải Câu 28D bị cắt nhẹ 1 từ |
| Trang 9 / 12 | `page9.jpg` | `page92.jpg` (trùng MD5 với `page9.jpg`) | Câu 29 – Câu 34 | Mép phải Câu 34 bị cắt mất phần cuối câu hỏi |
| Trang 10 / 12 | `page10.jpg` | — | Câu 35 – Câu 36 (phần đề & hình) | Rõ nét |
| Trang 11 / 12 | `page11.jpg` | `page112.jpg` (trùng MD5 với `page11.jpg`) | Câu 36 (chỗ điền đáp án), Câu 37 – Câu 38 | Hết trang ở Câu 38 |
| Trang 12 / 12 | *(Không có file ảnh)* | — | Dự kiến Câu 39 – Câu 40 | Thiếu trong thư mục `tailieuthi/dethi/` |

---

## 2. Tổng hợp các chỗ cần kiểm tra lại (Checklist)

Các mục dưới đây bị mờ, cắt góc hoặc nét viết tay không rõ trong ảnh gốc; đã được giữ nguyên trạng (không tự suy đoán) để bạn đối chiếu lại ảnh gốc khi hoàn thiện tài liệu:

| STT | Vị trí / Câu hỏi | Ảnh nguồn | Vấn đề cần kiểm tra | Trạng thái |
| :---: | :--- | :--- | :--- | :---: |
| 1 | Bảng trả lời — ô **Câu 28** | `page1.jpg` | Nét viết tay bằng bút chì ở ô Câu 28 | Đã sửa |
| 2–7 | **Câu 17 & Câu 18** | `page6.jpg` | Mép trái ảnh bị cắt mất chỉ mục `A.`, `B.`, chữ `Câu`, `b` trong `boundary)`, `Gaussi`, `Quadra` | Đã sửa & điền đầy đủ |
| 8 | **Câu 28** — phương án D | `page8.jpg` | Chữ `trong` bị cắt mép phải | Đã sửa |
| 9 | **Câu 34** — phần câu dẫn | `page9.jpg` | `[KHÔNG ĐỌC ĐƯỢC: phần cuối câu hỏi sau chữ "l" bị cắt mất ở lề phải khung hình]` | Bỏ qua (mất góc ảnh) |
| 10 | **Câu 39 – Câu 40** | *(Thiếu `page12.jpg`)* | Thiếu ảnh **Trang 12 / 12** trong thư mục `tailieuthi/dethi/` | Bỏ qua (thiếu ảnh) |

*(Ghi chú kiểm duyệt: Ký hiệu $b_o$ trong Câu 38 trên `page11.jpg` đã được xác minh rõ là chữ $o$ in nghiêng theo nút đầu ra $o$, không phải số $0$; một số chỗ đề gốc có lỗi đánh máy như Câu 2D `"phương sai lớn nhỏ"` hay Câu 34 dùng $V^{\pi_k}(s)$ thay vì $s'$ đều được giữ nguyên đúng theo bản in trên giấy.)*

---

## 3. Nội dung đề thi chi tiết

### Trang 1 / 12 (`page1.jpg`)

**BÀI THI GỒM 40 CÂU HỎI (MỖI CÂU 0.25 ĐIỂM)**

**BẢNG TRẢ LỜI TRẮC NGHIỆM**

*(Ghi chú: Các chữ cái trong bảng dưới đây là nét viết tay bằng bút chì trên tờ đề; các ô Câu 35–40 được in tô đen sẵn trên giấy).*

| Câu 1 | Câu 2 | Câu 3 | Câu 4 | Câu 5 | Câu 6 | Câu 7 | Câu 8 | Câu 9 | Câu 10 |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| *(trống)* | *(trống)* | D | D | A | C | B | D | B | C |

| Câu 11 | Câu 12 | Câu 13 | Câu 14 | Câu 15 | Câu 16 | Câu 17 | Câu 18 | Câu 19 | Câu 20 |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| A | D | C | C | C | B | B | C | C | A |

| Câu 21 | Câu 22 | Câu 23 | Câu 24 | Câu 25 | Câu 26 | Câu 27 | Câu 28 | Câu 29 | Câu 30 |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| G | A | B | A | B | C | B | D | A | B |

| Câu 31 | Câu 32 | Câu 33 | Câu 34 | Câu 35 | Câu 36 | Câu 37 | Câu 38 | Câu 39 | Câu 40 |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| A | A | B | A | *(tô đen)* | *(tô đen)* | *(tô đen)* | *(tô đen)* | *(tô đen)* | *(tô đen)* |

**CÂU HỎI TRẮC NGHIỆM (35 CÂU) HV chọn 1 đáp án đúng và điền vào BẢNG TRẢ LỜI TRẮC NGHIỆM**

**Câu 1** Mục tiêu chính của Principal Component Analysis (PCA) là gì?
- A. Xác định nhân tố tiềm ẩn trong dữ liệu.
- B. Biểu diễn dữ liệu trong không gian chiều thấp hơn mà vẫn giữ được thông tin quan trọng nhất.
- C. Biến dữ liệu phi tuyến thành tuyến tính.
- D. Thực hiện phân loại dữ liệu bằng các vector riêng.

**Câu 2** Trong PCA, thành phần chính đầu tiên (PC1) là gì?
- A. Vector vuông góc với dữ liệu.
- B. Vector trùng với trục hoành.
- C. Vector trùng với trục tung.
- D. Vector hướng theo phương có phương sai lớn nhỏ của dữ liệu. *(nguyên văn trên đề in)*
- E. Vector hướng theo phương có phương sai lớn nhất của dữ liệu.
- F. Vector hướng theo phương có số chiều nhỏ nhất.
- G. Vector hướng theo phương có số chiều lớn nhất.

---

### Trang 2 / 12 (`page2.jpg`, `page21.jpg`, trùng MD5: `page22.jpg`)

**Câu 3** Trong PCA, số lượng tối đa thành phần chính có thể trích xuất từ dữ liệu có kích thước $n \times d$ là:
- A. $n$
- B. $d$
- C. $\max(n, d)$
- D. $\min(n, d)$

**Câu 4** Trong PCA, nếu giữ lại tất cả các thành phần chính, thì phép biến đổi PCA sẽ:
- A. Mất thông tin gốc.
- B. Tạo ra không gian mới tuyến tính bất kỳ.
- C. Loại bỏ chiều có phương sai nhỏ.
- D. Giữ nguyên hoàn toàn thông tin và có thể khôi phục lại dữ liệu ban đầu.

**Câu 5** Cho $X \in \mathbb{R}^{n \times d}$ là ma trận thiết kế (design matrix) với mỗi hàng tương ứng với vector đặc trưng của mỗi điểm dữ liệu trong tập dữ liệu huấn luyện. Ta có $\boldsymbol{y} \in \mathbb{R}^n$ là vector chứa toàn bộ các giá trị đích (targets) của tập dữ liệu. Xét mô hình hồi quy tuyến tính (linear regression) có vector tham số là $\boldsymbol{\theta}$. Ta có thể sử dụng hàm mất mát (loss function):

$$J(\boldsymbol{\theta}) = \frac{1}{2n}\|X\boldsymbol{\theta} - \boldsymbol{y}\|^2$$

Vector các giá trị tham số tối ưu $\boldsymbol{\theta}^*$ cực tiểu hóa hàm mất mát trên là?
- A. $\boldsymbol{\theta}^* = (X^T X)^{-1} X^T \boldsymbol{y}$
- B. $\boldsymbol{\theta}^* = X^T (X X^T)^{-1} \boldsymbol{y}$
- C. $\boldsymbol{\theta}^* = (X X^T)^{-1} X^T \boldsymbol{y}$
- D. $\boldsymbol{\theta}^* = \frac{1}{n} X^T \boldsymbol{y}$

**Câu 6** Ma trận các đạo hàm bậc 2 (Hessian) của hàm mất mát trên là?
- A. $\nabla^2 J = \frac{1}{n} X X^T$
- B. $\nabla^2 J = I$
- C. $\nabla^2 J = \frac{1}{n} X^T X$
- D. $\nabla^2 J = X^T X$

**Câu 7** Nếu hồi quy tuyến tính (linear regression) bị underfitting, bước cải tiến hợp lý là:
- A. Giảm số chiều dữ liệu đầu vào.
- B. Thêm đặc trưng đa thức (như $x^2, x^3, \dots$) và sử dụng hồi quy đa thức (polynomial regression). *(đề gốc in `..`)*
- C. Tăng hệ số học (learning rate).
- D. Giảm hệ số học (learning rate).

**Câu 8** Điểm khác biệt chính giữa hồi quy tuyến tính và hồi quy đa thức là:
- A. Hồi quy tuyến tính không có tham số mô hình.
- B. Hồi quy đa thức luôn có nguy cơ overfitting cao hơn hồi quy tuyến tính, bất kể số lượng dữ liệu.
- C. Hồi quy đa thức có biểu diễn phi tuyến (non-linear) theo tham số mô hình, nhưng tuyến tính (linear) theo đầu vào.
- D. Hồi quy đa thức có biểu diễn phi tuyến (non-linear) theo đầu vào, nhưng tuyến tính (linear) theo tham số mô hình.

---

### Trang 3 / 12 (`page3.jpg`)

**Câu 9** Gọi $\phi(x) = [1, x, x^2, \dots, x^m]^T \in \mathbb{R}^{m+1}$ là vector đặc trưng của đa thức bậc $m$ ứng với mỗi giá trị đầu vào $x$. Ta có $\boldsymbol{\Phi}$ là ma trận thiết kế (design matrix) với mỗi hàng là vector đặc trưng đa thức $\phi(x^{(i)})$ của mỗi điểm dữ liệu đầu vào $x^{(i)}$ trong tập dữ liệu huấn luyện. Ta có $\boldsymbol{y}$ là vector chứa toàn bộ các giá trị đích (targets) của tập dữ liệu huấn luyện. Gradient của hàm mất mát bình phương theo vector tham số của mô hình $\boldsymbol{\theta}$ là:
- A. $\nabla_{\boldsymbol{\theta}} J = (\boldsymbol{\Phi}^T \boldsymbol{\Phi}) - \boldsymbol{\Phi}^T \boldsymbol{y}$
- B. $\nabla_{\boldsymbol{\theta}} J = \boldsymbol{\Phi}^T (\boldsymbol{\Phi}\boldsymbol{\theta} - \boldsymbol{y})$
- C. $\nabla_{\boldsymbol{\theta}} J = \boldsymbol{\Phi}(\boldsymbol{\Phi}\boldsymbol{\theta} - \boldsymbol{y})$
- D. $\nabla_{\boldsymbol{\theta}} J = (\boldsymbol{\Phi}\boldsymbol{\theta} - \boldsymbol{y})^T$

*(Đoạn dẫn chung cho Câu 10, Câu 11, Câu 12)*

Giả sử ta có một bộ dữ liệu huấn luyện $D = \{(\boldsymbol{x}_1, y_1), \dots, (\boldsymbol{x}_n, y_n)\}$ gồm các điểm dữ liệu $\boldsymbol{x}_1, \dots, \boldsymbol{x}_n$ với các giá trị đích (target values) $y_i \in \mathbb{R}$ tương ứng với mỗi $\boldsymbol{x}_i$. Ta giả sử tồn tại một hàm số $f(\boldsymbol{x})$ sao cho $y = f(\boldsymbol{x}) + \varepsilon$, với $\varepsilon$ là nhiễu (noise) theo phân bố chuẩn $\mathcal{N}(0, \sigma^2)$. Nhưng ta không có thông tin về hàm số $f(\boldsymbol{x})$ này.

Ta muốn học một hàm số $\hat{f}(\boldsymbol{x}; D)$ xấp xỉ hàm số $f(\boldsymbol{x})$ bằng cách chạy một thuật toán máy học nào đó trên tập dữ liệu huấn luyện $D$. Để đánh giá $\hat{f}(\boldsymbol{x}; D)$ ta sử dụng Độ lỗi bình phương trung bình (Mean squared error) giữa $y$ và $\hat{f}(\boldsymbol{x}; D)$. Ta mong muốn $(y - \hat{f}(\boldsymbol{x}; D))^2$ càng nhỏ càng tốt (cực tiểu hóa).

Với mỗi hàm số $\hat{f}$ bất kỳ, ta có thể phân rã độ lỗi kỳ vọng (expected error) trên một điểm dữ liệu bất kỳ tổng quát $\boldsymbol{x}$ như sau:

$$\mathbb{E}_{D,\varepsilon}\left[(y - \hat{f}(\boldsymbol{x}; D))^2\right] = Bias^2 + Variance + \sigma^2$$

**Câu 10** Thành phần $Bias$ có thể được định nghĩa như sau:
- A. $Bias_D[\hat{f}(\boldsymbol{x}; D)] = \mathbb{E}_D\left[\left(\mathbb{E}_D[\hat{f}(\boldsymbol{x}; D)] - \hat{f}(\boldsymbol{x}; D)\right)^2\right]$
- B. $Bias_D[\hat{f}(\boldsymbol{x}; D)] = \mathbb{E}_D[\hat{f}(\boldsymbol{x}; D)] - \hat{f}(\boldsymbol{x}; D)$
- C. $Bias_D[\hat{f}(\boldsymbol{x}; D)] = \mathbb{E}_D[\hat{f}(\boldsymbol{x}; D)] - f(\boldsymbol{x})$
- D. $Bias_D[\hat{f}(\boldsymbol{x}; D)] = \mathbb{E}_y\left[(y - f(\boldsymbol{x}))^2\right]$

**Câu 11** Thành phần $Variance$ có thể được định nghĩa như sau:
- A. $Variance_D[\hat{f}(\boldsymbol{x}; D)] = \mathbb{E}_D\left[\left(\mathbb{E}_D[\hat{f}(\boldsymbol{x}; D)] - \hat{f}(\boldsymbol{x}; D)\right)^2\right]$
- B. $Variance_D[\hat{f}(\boldsymbol{x}; D)] = \mathbb{E}_D[\hat{f}(\boldsymbol{x}; D)] - \hat{f}(\boldsymbol{x}; D)$
- C. $Variance_D[\hat{f}(\boldsymbol{x}; D)] = \mathbb{E}_D[\hat{f}(\boldsymbol{x}; D)] - f(\boldsymbol{x})$
- D. $Variance_D[\hat{f}(\boldsymbol{x}; D)] = \mathbb{E}_y\left[(y - f(\boldsymbol{x}))^2\right]$

---

### Trang 4 / 12 (`page4.jpg`, `page42.jpg`)

**Câu 12** Thành phần lỗi $\sigma^2$ có thể được định nghĩa như sau:
- A. $\sigma^2 = \mathbb{E}_D \left[ \left( \mathbb{E}_D[\hat{f}(\boldsymbol{x}; D)] - \hat{f}(\boldsymbol{x}; D) \right)^2 \right]$
- B. $\sigma^2 = \mathbb{E}_D[\hat{f}(\boldsymbol{x}; D)] - \hat{f}(\boldsymbol{x}; D)$
- C. $\sigma^2 = \mathbb{E}_D[\hat{f}(\boldsymbol{x}; D)] - f(\boldsymbol{x})$
- D. $\sigma^2 = \mathbb{E}_y \left[ (y - f(\boldsymbol{x}))^2 \right]$

**Câu 13** Tác động chính của L2 regularization đối với sự đánh đổi giữa độ chệch và phương sai (bias-variance trade-off) là gì?
- A. Giảm bias, giảm variance
- B. Giảm bias, tăng variance
- C. Tăng bias, giảm variance
- D. Tăng bias, tăng variance

**Câu 14** Các mô hình máy học phức tạp có khả năng cao sẽ bị overfit nếu bộ dữ liệu của chúng ta không đủ lớn. Tuy nhiên trong thực tế ta lại không có thông tin về hàm số thực (true model) $f(\boldsymbol{x})$ nên không biết trước được độ phức tạp của mô hình máy học thế nào là hợp lý. Ta giải quyết vấn đề này như thế nào?
- A. Chỉ sử dụng các mô hình máy học đơn giản để tránh bị overfit.
- B. Ta có thể sử dụng các mô hình phức tạp nhưng cần thực hiện các phương pháp regularization.
- C. Ta có thể huấn luyện nhiều mô hình với độ phức tạp khác nhau và đánh giá các mô hình sau huấn luyện trên validation dataset để chọn ra mô hình có độ chính xác cao nhất trên tập validation.
- D. Ta có thể huấn luyện nhiều mô hình với độ phức tạp khác nhau và đánh giá các mô hình sau huấn luyện trên test dataset để chọn ra mô hình có độ chính xác cao nhất trên tập test.
- E. B và C đúng
- F. B và D đúng
- G. A, B, C, và D đúng

**Câu 15** Khi bổ sung thêm nhiều đặc trưng vào hồi quy tuyến tính, điều gì có thể xảy ra?
- A. Phương sai (variance) giảm, độ chệch (bias) tăng.
- B. Cả độ chệch và phương sai đều giảm.
- C. Độ chệch giảm, nhưng phương sai có thể tăng.
- D. Độ lỗi bình phương trung bình (mean squared error – MSE) trên tập test luôn giảm.

---

### Trang 5 / 12 (`page5.jpg`)

Xét một bài toán phân lớp với 3 lớp (tròn, vuông, và dấu chéo x). Với mỗi lớp, ta lấy mẫu 30 điểm dữ liệu để tạo thành tập dữ liệu huấn luyện. Các điểm dữ liệu thuộc cùng một lớp tuân theo cùng một phân bố chuẩn (cùng mean vector và covariance matrix) như hình sau.

> **[Mô tả hình vẽ 1 — Dữ liệu huấn luyện]**
> - Đồ thị 2D dạng scatter plot kèm các đường đồng mức (contour) hình elip xoay nghiêng theo phương phân bố của từng lớp. Không có nhãn tên trục in trên hình.
> - Vạch chia trục hoành từ $-8$ đến $8$ (bước $2$: $-8, -6, -4, -2, 0, 2, 4, 6, 8$).
> - Vạch chia trục tung từ $-6$ đến $10$ (bước $2$: $-6, -4, -2, 0, 2, 4, 6, 8, 10$).
> - Ba cụm điểm dữ liệu:
>   - Lớp tròn ($\bullet$): tập trung vùng trên bên trái (tâm quanh $(-3, 3.5)$), elip đồng mức nghiêng lên bên phải.
>   - Lớp vuông ($\blacksquare$): tập trung vùng trên bên phải (tâm quanh $(3.5, 3.5)$), elip đồng mức thon hơn, nghiêng lên bên phải.
>   - Lớp dấu chéo ($\times$): tập trung vùng dưới ở giữa (tâm quanh $(-1, -1)$), elip đồng mức hơi nghiêng sang trái.

**Câu hỏi 16, 17, 18 sử dụng bộ dữ liệu trên để huấn luyện một mô hình phân lớp (classifier).**

**Câu 16** Ta áp dụng một thuật toán phân lớp và tạo ra được đường biên phân lớp (decision boundary) như hình sau. Hãy cho biết thuật toán phân lớp này là gì?

> **[Mô tả hình vẽ 2 — Đường biên phân lớp Câu 16]**
> - Vạch chia trục hoành từ $-8$ đến $8$ (bước $2$). Trục tung hiển thị các vạch chia $-4$ đến $10$ (bước $2$, khung đồ thị kéo xuống $-5$ đến $10$).
> - Nền được tô 3 sắc độ xám khác nhau tương ứng 3 vùng phân lớp.
> - Các đường đồng mức hình elip của cả 3 lớp đều có trục chính thẳng đứng, trục phụ nằm ngang (không xoay chéo — ma trận hiệp phương sai đường chéo).
> - Đường biên phân lớp là các đường cong trơn (hơi uốn cong nhẹ) gặp nhau tại một điểm quanh $(-0.8, 4)$: một nhánh cong đi lên tới khoảng $(1, 10)$, một nhánh đi xuống-trái tới $(-8, -4)$, và một nhánh đi xuống-phải tới khoảng $(7, -4)$.

- A. Gaussian Naive Bayes classifier
- B. Quadratic Discriminant Analysis classifier
- C. Linear Discriminant Analysis classifier
- D. Tất cả đều đúng

---

### Trang 6 / 12 (`page6.jpg`)

**Câu 17** Ta áp dụng một thuật toán phân lớp và tạo ra được đường biên phân lớp (decision boundary) như hình sau. Hãy cho biết thuật toán phân lớp này là gì?

> **[Mô tả hình vẽ — Đường biên phân lớp Câu 17]**
> - Trục hoành từ $-8$ đến $8$ (bước $2$). Trục tung hiển thị các vạch chia $-4$ đến $10$ (bước $2$, khung đồ thị kéo xuống $-5$ đến $10$).
> - Nền tô 3 sắc độ xám tương ứng 3 vùng phân lớp.
> - Các đường đồng mức quanh mỗi cụm đều là các đường tròn đồng tâm (đẳng hướng).
> - Đường biên phân lớp gồm 3 tia đoạn thẳng cắt nhau quanh $(-0.4, 4)$: một tia thẳng hướng lên-phải tới khoảng $(2.2, 10)$, một tia thẳng hướng xuống-trái tới $(-8, -4.5)$, và một tia thẳng hướng xuống-phải tới khoảng $(4.3, -5)$.

- A. Gaussian Naive Bayes classifier *(ghi chú: có một nét mực ngang mảnh gạch qua cụm "Gaussian Naive")*
- B. Quadratic Discriminant Analysis classifier
- C. Linear Discriminant Analysis classifier
- D. Tất cả đều đúng

**Câu 18** Ta áp dụng một thuật toán phân lớp và tạo ra được đường biên phân lớp (decision boundary) như hình sau. Hãy cho biết thuật toán phân lớp này là gì?

> **[Mô tả hình vẽ — Đường biên phân lớp Câu 18]**
> - Trục hoành từ $-8$ đến $8$ (bước $2$). Trục tung hiển thị các vạch chia $-4$ đến $10$ (bước $2$, khung đồ thị kéo xuống $-5$ đến $10$).
> - Nền tô 3 sắc độ xám tương ứng 3 vùng phân lớp.
> - Các đường đồng mức của 3 lớp là các đường elip nghiêng với hướng và độ dẹt khác nhau theo đúng phân bố của từng lớp trong dữ liệu huấn luyện.
> - Đường biên phân lớp là các đường cong bậc hai rõ rệt: các nhánh chính hội tụ quanh $(0.7, 4.6)$ (một nhánh đi lên tới khoảng $(4.5, 10)$, một nhánh uốn cong sang phải tới khoảng $(8, 0.2)$, một nhánh đi xuống tới khoảng $(-4.3, -5)$), và có thêm một cung biên cong phụ ở góc trên bên trái khoảng $x < -5.6, y > 5.2$.

- A. Gaussian Naive Bayes classifier
- B. Quadratic Discriminant Analysis classifier
- C. Linear Discriminant Analysis classifier
- D. Tất cả đều đúng

---

### Trang 7 / 12 (`page7.jpg`, `page72.jpg`)

**Câu 19** Ưu điểm của Quadratic Discriminant Analysis (QDA) so với Linear Discriminant Analysis (LDA) là?
- A. Có thể sử dụng như một phương pháp giảm chiều dữ liệu.
- B. Không yêu cầu giả định phân phối Gaussian cho dữ liệu.
- C. Có khả năng mô hình hóa ranh giới quyết định phi tuyến do cho phép mỗi lớp có ma trận hiệp phương sai riêng.
- D. Có số lượng tham số ít hơn nên ổn định hơn khi dữ liệu huấn luyện nhỏ.

**Câu 20** Giả sử kích thước tập dữ liệu huấn luyện nhỏ so với số chiều đặc trưng. Trong các mô hình sau, mô hình nào **dễ bị overfitting** *(gạch chân trong đề gốc)* nhất?
- A. Quadratic Discriminant Analysis (QDA)
- B. Linear Discriminant Analysis (LDA)
- C. Naive Bayes
- D. Canonical Discriminant Analysis (CDA)

*(Bố cục trên giấy: các lựa chọn xếp 2 cột — cột trái A, B; cột phải C, D).*

**Câu 21** Huấn luyện một mô hình Logistic Regression với một tập dữ liệu huấn luyện gồm $N$ mẫu dữ liệu. Ta có $y_i \in \{0, +1\}$ là nhãn đúng (true label) và $a_i \in \mathbb{R}$ là giá trị xác suất dự đoán (predicted probability) của mô hình cho điểm dữ liệu thứ $i$ thuộc về lớp $+1$. Hàm mất mát (loss function) $L$ cho cả tập dữ liệu có thể được định nghĩa như thế nào?
- A. $L = \frac{1}{N} \sum_{i=1}^N (y_i - a_i)^2$
- B. $L = -\log\left(\prod_{i=1}^N y_i^{a_i}(1 - y_i)^{1 - a_i}\right)$
- C. $L = -\log\left(\prod_{i=1}^N a_i^{y_i}(1 - a_i)^{1 - y_i}\right)$
- D. $L = -\sum_{i=1}^N \left[y_i \log(a_i) + (1 - y_i)\log(1 - a_i)\right]$
- E. A và B đúng.
- F. B và C đúng.
- G. C và D đúng.

**Câu 22** Huấn luyện một mô hình Softmax Regression với một tập dữ liệu huấn luyện gồm $N$ mẫu dữ liệu cho một bài toán phân lớp với $C$ là số lớp. Mô hình này có đầu ra (output) $\boldsymbol{a} = (a_1, a_2, ..., a_C) \in [0, 1]^C$ là một phân phối xác suất dự đoán bởi mô hình trong đó $a_k$ là xác suất dự đoán một mẫu dữ liệu thuộc về lớp thứ $k$. Với mỗi mẫu dữ liệu ta có $\boldsymbol{y} = (y_1, y_2, ..., y_C) \in \{0, 1\}^C$ là biểu diễn dạng one-hot vector của nhãn thực (true label) của mẫu dữ liệu đang xét. Hàm mất mát (loss function) $L$ cho cả tập dữ liệu có thể được định nghĩa như thế nào?
- A. $L = -\sum_{i=1}^N \sum_{k=1}^C y_k^{(i)} \log(a_k^{(i)})$
- B. $L = \sum_{i=1}^N \sum_{k=1}^C y_k^{(i)} \log(a_k^{(i)})$
- C. $L = \sum_{i=1}^N \sum_{k=1}^C (y_k^{(i)} - a_k^{(i)})^2$
- D. $L = \frac{1}{2N} \sum_{i=1}^N \sum_{k=1}^C (y_k^{(i)} - a_k^{(i)})$

---

### Trang 8 / 12 (`page8.jpg`)

**Câu 23** Ta xây dựng một mạng neural fully-connected để phân lớp hình ảnh cho tập dữ liệu CIFAR-10. Mỗi ảnh có kích thước $32\text{x}32$ với $03$ kênh màu. Mỗi ảnh được gán $01$ trong ***10 nhãn*** (airplane, car, bird, cat, deer, dog, frog, horse, ship, truck). Mạng neural có ***2 lớp ẩn:*** lớp ẩn thứ 1 có 20 neurons, lớp ẩn thứ 2 có 10 neurons. ***Mỗi neuron tại các lớp ẩn và lớp output luôn có một hệ số bias.*** Mạng neural trên có tổng cộng bao nhiêu tham số?
- A. 61740
- B. 61780
- C. 20820
- D. 20780

*(Đoạn dẫn chung cho Câu 24, Câu 25, Câu 26)*

Ta huấn luyện một mô hình có vector tham số $\boldsymbol{w}$ bằng cách cực tiểu hóa hàm mất mát $L(\boldsymbol{w})$. Gọi $\eta$ là hệ số học (learning rate). Gọi $\boldsymbol{g}_t = \nabla L(\boldsymbol{w}_t)$ là gradient của hàm mất mát tại bước cập nhật thứ $t$.

**Câu 24** Quy tắc cập nhật sau đây thuộc về thuật toán nào?

$$\boldsymbol{w}_{t+1} = \boldsymbol{w}_t - \eta \boldsymbol{g}_t$$

- A. Gradient Descent (GD)
- B. Gradient Descent với momentum
- C. RMSProp
- D. Adam

**Câu 25** Với $\beta \in (0, 1)$, quy tắc cập nhật sau đây thuộc về thuật toán nào?

$$\boldsymbol{v}_t = \beta \boldsymbol{v}_{t-1} + (1 - \beta)\boldsymbol{g}_t$$

$$\boldsymbol{w}_{t+1} = \boldsymbol{w}_t - \eta \boldsymbol{v}_t$$

- A. Gradient Descent (GD)
- B. Gradient Descent với momentum
- C. RMSProp
- D. Adam

**Câu 26** Với $\beta \in (0, 1)$, quy tắc cập nhật sau đây thuộc về thuật toán nào?

$$\boldsymbol{s}_t = \beta \boldsymbol{s}_{t-1} + (1 - \beta)\boldsymbol{g}_t^2$$

$$\boldsymbol{w}_{t+1} = \boldsymbol{w}_t - \frac{\eta}{\sqrt{\boldsymbol{s}_t + \varepsilon}} \odot \boldsymbol{g}_t$$

- A. Gradient Descent (GD)
- B. Gradient Descent với momentum
- C. RMSProp
- D. Adam

**Câu 27** Tại sao ta muốn chuẩn hóa gradient trong Normalized Gradient Descent (NGD)?
- A. Để gradient có thể hội tụ về 0 nhanh hơn.
- B. Để cập nhật luôn có cùng độ lớn, tránh gradient quá nhỏ hoặc quá lớn.
- C. Giảm độ phức tạp tính toán của bước lan truyền ngược (backpropagation).
- D. Đảm bảo thuật toán luôn tránh được các điểm yên ngựa (saddle points).

**Câu 28** Điểm khác biệt chính giữa Normalized Gradient Descent (NGD) và Component-wise Normalized Gradient Descent (CW-NGD) là gì?
- A. CW-NGD sử dụng đạo hàm cấp hai, NGD thì không.
- B. NGD dùng momentum, CW-NGD không dùng.
- C. CW-NGD yêu cầu hệ số học thay đổi theo thời gian.
- D. NGD sử dụng chuẩn $\ell_2$ của toàn bộ vector gradient để xác định hướng cập nhật, trong khi CW-NGD chuẩn hóa từng chiều tham số.

---

### Trang 9 / 12 (`page9.jpg`, trùng MD5: `page92.jpg`)

**Câu 29** Cập nhật tham số trong CW-NGD tương đương với:
- A. Di chuyển với bước hằng số theo mỗi chiều độc lập, chỉ giữ lại dấu gradient.
- B. Di chuyển theo hướng gradient chuẩn hóa toàn phần.
- C. Di chuyển theo đạo hàm bậc hai.
- D. Cập nhật sử dụng momentum.

**Câu 30** So với Normalized Gradient Descent, Adam có ưu điểm nào nổi bật?
- A. Luôn cập nhật theo độ dài bằng nhau.
- B. Giữ lại thông tin về độ lớn gradient và điều chỉnh tốc độ học tương ứng.
- C. Không bị ảnh hưởng bởi các thành phần gradient lớn.
- D. Dễ dàng mở rộng cho mạng nơ-ron sâu.

**Câu 31** Phương trình Bellman cho giá trị trạng thái $V^\pi(s)$ theo chiến lược (policy) $\pi$ là?
- A. $V^\pi(s) = \sum_{s'} P(s'|s, \pi(s))[R(s, \pi(s), s') + \gamma V^\pi(s')]$
- B. $V^\pi(s) = \sum_{s'} P(s'|s, a)[R(s, a, s') + \gamma V^\pi(s')]$
- C. $V^\pi(s) = \sum_{s'} P(s'|s, \pi(s))\left[R(s, \pi(s), s') + \gamma \max_{a'} Q(s', a')\right]$
- D. Cả 3 đáp án trên đều đúng.

**Câu 32** Phương trình Bellman cho giá trị hành động $Q^\pi(s, a)$ theo chiến lược (policy) $\pi$ là?
- A. $Q^\pi(s, a) = \sum_{s'} P(s'|s, a)[R(s, a, s') + \gamma Q^\pi(s', a')]$
- B. $Q^\pi(s, a) = \sum_{s'} P(s'|s, a)\left[R(s, a, s') + \gamma \max_{a'} Q(s', a')\right]$
- C. $Q^\pi(s, a) = \sum_{s'} P(s'|s, a)[R(s, a, s') + \gamma V^\pi(s')]$
- D. Cả 3 đáp án trên đều đúng.

**Câu 33** Trong Value Iteration, công thức cập nhật giá trị trạng thái thế nào?
- A. $V_{t+1}(s) \leftarrow \sum_{s'} P(s'|s, a)[R(s, a, s') + \gamma V_t(s')]$
- B. $V_{t+1}(s) \leftarrow \max_a \sum_{s'} P(s'|s, a)[R(s, a, s') + \gamma V^*(s')]$
- C. $V_{t+1}(s) \leftarrow \sum_{s'} P(s'|s, a)\left[R(s, a, s') + \gamma \max_{a'} Q_t(s', a')\right]$
- D. $V_{t+1}(s) \leftarrow \max_a \sum_{s'} P(s'|s, a)[R(s, a, s') + \gamma V_t(s')]$

**Câu 34** Trong Policy Iteration, công thức bước cải thiện chiến lược (policy improvement) l[KHÔNG ĐỌC ĐƯỢC: phần cuối câu hỏi sau chữ "l" bị cắt mất ở lề phải khung hình]
- A. $\pi_{k+1}(s) \leftarrow \underset{a}{\operatorname{argmax}} \sum_{s'} P(s'|s, a)[R(s, a, s') + \gamma V^{\pi_k}(s)]$ *(đề gốc in $V^{\pi_k}(s)$, không có dấu phẩy `'` trên $s$)*
- B. $V_{t+1}^{\pi_k}(s) \leftarrow \sum_{s'} P(s'|s, a)[R(s, a, s') + \gamma V_t^{\pi_k}(s)]$
- C. $\pi_{k+1}(s) \leftarrow \max_a \sum_{s'} P(s'|s, a)[R(s, a, s') + \gamma V^{\pi_k}(s)]$
- D. $V_{t+1}^{\pi_k}(s) \leftarrow \underset{a}{\operatorname{argmax}} \sum_{s'} P(s'|s, a)[R(s, a, s') + \gamma V_t^{\pi_k}(s)]$

---

### Trang 10 / 12 (`page10.jpg`)

**Câu 35** Cho môi trường sau đây với 5 trạng thái A, B, C, D, và E, trong đó A và D là 2 trạng thái kết thúc. Xét policy $\pi$ như sau: $\pi(\text{A})=\text{exit}$, $\pi(\text{B})=\text{right}$, $\pi(\text{C})=\text{up}$, $\pi(\text{D})=\text{exit}$, $\pi(\text{E})=\text{up}$. Sử dụng phương pháp Monte Carlo Direct Evaluation để đánh giá chính sách $\pi$ này. Chúng ta quan sát được 4 episodes dữ kiện như trong hình dưới đây khi tuân theo $\pi$. Giả sử hệ số gamma $\gamma=1$, hãy tính giá trị của các trạng thái $V(\text{A})=?$, $V(\text{B})=?$, $V(\text{C})=?$, $V(\text{D})=?$, $V(\text{E})=?$

- **Input Policy $\pi$** *(lưới $3 \times 3$, ghi chú bên dưới: `Assume: γ = 1`)*:
  - Hàng 1: `[Ô đen]` | `[A (viền đôi bên trong)]` | `[Ô đen]`
  - Hàng 2: `[B, tam giác rỗng chỉ sang phải ▷ hướng về C]` | `[C, tam giác rỗng chỉ lên △ hướng về A]` | `[D (viền đôi bên trong)]`
  - Hàng 3: `[Ô đen]` | `[E, tam giác rỗng chỉ lên △ hướng về C]` | `[Ô đen]`

- **Observed Episodes (Training)**:
  - **Episode 1:**
    ```text
    B, right, C, -3
    C, up, A, -3
    A, exit, x, +8
    ```
  - **Episode 2:**
    ```text
    B, right, C, -3
    C, up, A, -3
    A, exit, x, +8
    ```
  - **Episode 3:**
    ```text
    E, up, C, -3
    C, up, D, -3
    D, exit, x, -12
    ```
  - **Episode 4:**
    ```text
    E, up, C, -3
    C, up, A, -3
    A, exit, x, +8
    ```

- **Phần điền đáp án trên giấy:**
  - $V(\text{A}) = \dots\dots$
  - $V(\text{B}) = \dots\dots$
  - $V(\text{C}) = \dots\dots$
  - $V(\text{D}) = \dots\dots$
  - $V(\text{E}) = \dots\dots$

**Câu 36** Cho môi trường sau đây với 5 trạng thái A, B, C, D, và E, trong đó A và D là 2 trạng thái kết thúc. Xét policy $\pi$ như sau: $\pi(\text{A})=\text{exit}$, $\pi(\text{B})=\text{right}$, $\pi(\text{C})=\text{right}$, $\pi(\text{D})=\text{exit}$, $\pi(\text{E})=\text{up}$. Sử dụng phương pháp Temporal Difference Learning để đánh giá chính sách $\pi$ này. Giá trị các trạng thái được khởi tạo $V(\text{A})=V(\text{B})=V(\text{E})=0$, $V(\text{C})=4$, $V(\text{D})=-2$. Chúng ta quan sát được 2 bước chuyển như trong hình dưới đây khi tuân theo $\pi$. (B, right, C, -3) cho điểm thưởng -3, và (C, right, D, -3) cho điểm thưởng -3. Giả sử hệ số gamma $\gamma=0.9$, hệ số học alpha $\alpha=1/5$, hãy tính giá trị của các trạng thái sau hai bước chuyển $V(\text{B})=?$, $V(\text{C})=?$

- **States** *(cột trái, ghi chú bên dưới: `Assume: γ = 0.9, α = 1/5`, lưới $3 \times 3$)*:
  - Hàng 1: `[Ô đen]` | `[A (viền đôi bên trong)]` | `[Ô đen]`
  - Hàng 2: `[B, tam giác rỗng chỉ sang phải ▷ hướng về C]` | `[C, tam giác rỗng chỉ sang phải ▷ hướng về D]` | `[D (viền đôi bên trong)]`
  - Hàng 3: `[Ô đen]` | `[E, tam giác rỗng chỉ lên △ hướng về C]` | `[Ô đen]`

- **Observed Transitions** *(cột phải, gồm 2 nhãn bước chuyển phía trên 3 lưới $3 \times 3$)*:
  - Bước chuyển 1 *(giữa lưới 1 và lưới 2)*: `B, right, C, -3`
  - Bước chuyển 2 *(giữa lưới 2 và lưới 3)*: `C, right, D, -3`
  - **Lưới 1 (khởi tạo):**
    - Hàng 1: `[Ô đen]` | `[0 (viền đôi)]` | `[Ô đen]`
    - Hàng 2: `[0 (có chấm tròn đen ở góc dưới trái ô B)]` | `[4]` | `[-2 (viền đôi)]`
    - Hàng 3: `[Ô đen]` | `[0]` | `[Ô đen]`
  - **Lưới 2 (sau bước 1):**
    - Hàng 1: `[Ô đen]` | `[ô trống (viền đôi)]` | `[Ô đen]`
    - Hàng 2: `[ô trống]` | `[ô trống (có chấm tròn đen ở góc dưới trái ô C)]` | `[ô trống (viền đôi)]`
    - Hàng 3: `[Ô đen]` | `[ô trống]` | `[Ô đen]`
  - **Lưới 3 (sau bước 2):**
    - Hàng 1: `[Ô đen]` | `[ô trống (viền đôi)]` | `[Ô đen]`
    - Hàng 2: `[ô trống]` | `[ô trống]` | `[ô trống (viền đôi, có chấm tròn đen ở góc dưới trái ô D)]`
    - Hàng 3: `[Ô đen]` | `[ô trống]` | `[Ô đen]`

---

### Trang 11 / 12 (`page11.jpg`, trùng MD5: `page112.jpg`)

*(Phần điền đáp án tiếp nối của Câu 36)*:
- $V(\text{B}) = \dots\dots$
- $V(\text{C}) = \dots\dots$

**Câu 37** Phát biểu nào sau đây là đúng về hàm giá trị trạng thái tối ưu $V^*(s)$ và hàm giá trị hành động tối ưu $Q^*(s, a)$?
- A. $V^*(s) = \max_a Q^*(s, a)$
- B. $Q^*(s, a) = \sum_{s'} P(s'|s, a)[R(s, a, s') + \gamma V^*(s')]$
- C. $Q^*(s, a) = \sum_{s'} P(s'|s, a)\left[R(s, a, s') + \gamma \max_{a'} Q^*(s', a')\right]$
- D. A và B đúng.
- E. B và C đúng.
- F. A, B, và C đúng.

*(Đoạn dẫn chung cho phần Perceptron — bắt đầu từ Câu 38)*

Mô hình Perceptron được định nghĩa như sau:

$$\Theta(w_1 x_1 + w_2 x_2 + \dots + w_n x_n + b) = \Theta(\mathbf{w} \cdot \mathbf{x} + b)$$

$$\text{với } \Theta(z) = \begin{cases} 1, & z \geq 0 \\ 0, & z < 0 \end{cases}$$

Các đặc trưng đầu vào $x_i$ chỉ mang các giá trị nhị phân $x_i \in \{0, 1\}$. Các trọng số $w$ và bias $b$ có thể nhận các giá trị $w, b \in \{-1.5, -1, -0.5, 0, 0.5, 1, 1.5\}$.
Ta có thể sử dụng một Perceptron để mô phỏng được bảng chân trị của các hàm Boolean.

> **[Mô tả hình vẽ sơ đồ Perceptron]**
> - Hai nút đầu vào hình tròn bên trái: $x_1$ (phía trên) và $x_2$ (phía dưới).
> - Một nút đầu ra hình tròn bên phải: $o$.
> - Mũi tên có hướng từ $x_1$ đến $o$ gắn nhãn $w_1$; mũi tên có hướng từ $x_2$ đến $o$ gắn nhãn $w_2$.

**Câu 38** Bảng chân trị hàm $y = AND(x_1, x_2)$ như sau:

| $x_1$ | $x_2$ | $y$ |
| :---: | :---: | :---: |
| 0 | 0 | 0 |
| 0 | 1 | 0 |
| 1 | 0 | 0 |
| 1 | 1 | 1 |

Với $o = \Theta(w_1 x_1 + w_2 x_2 + b_o)$ và $b_o = -1.5$.

**Câu hỏi:** Xác định giá trị $w_1$ và $w_2$ để có $o = y$. **Lưu ý:** Cần phải lựa chọn các giá trị trong tập hợp sau: $\{-1.5, -1, -0.5, 0, 0.5, 1, 1.5\}$.

$$w_1 = \dots\dots, \quad w_2 = \dots\dots$$

---

### Trang 12 / 12 *(Thiếu ảnh)*

- `[KHÔNG ĐỌC ĐƯỢC: Thiếu file ảnh Trang 12 / 12 (dự kiến chứa Câu 39 và Câu 40) trong thư mục tailieuthi/dethi/]`
