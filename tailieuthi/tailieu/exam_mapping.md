# BẢN ĐỒ ÁNH XẠ ĐỀ THI MẪU → SLIDE MÔN HỌC
> **Môn học:** Thuật toán và Lý thuyết Học máy (Cao học — UIT)
> **Nguồn đề thi:** [dethi.md](dethi.md) (38 câu đã số hóa từ Trang 1–11/12; thiếu Trang 12/12 chứa Câu 39–40)
> **Nguồn slide:** `tailieuthi/slide/` (19 file PDF = **816 trang**, kèm 5 notebook `.ipynb`)

---

## 1. Bảng ánh xạ chi tiết từng câu trong đề thi

| Câu hỏi | Chủ đề / Kiến thức kiểm tra | Slide gốc liên quan trực tiếp | Mức độ trọng tâm |
| :---: | :--- | :--- | :---: |
| **Câu 1** | Mục tiêu chính của PCA (giảm chiều, giữ thông tin quan trọng nhất) | `Principal Component Analysis.pdf` (26 tr) | ⭐⭐⭐ Rất cao |
| **Câu 2** | Định nghĩa thành phần chính đầu tiên PC1 (hướng có phương sai lớn nhất) | `Principal Component Analysis.pdf` (26 tr) | ⭐⭐⭐ Rất cao |
| **Câu 3** | Số lượng tối đa thành phần chính từ ma trận dữ liệu $n \times d$ ($\min(n, d)$) | `Principal Component Analysis.pdf` (26 tr) | ⭐⭐⭐ Rất cao |
| **Câu 4** | Giữ lại tất cả thành phần chính trong PCA → bảo toàn thông tin & khôi phục dữ liệu gốc | `Principal Component Analysis.pdf` (26 tr) | ⭐⭐⭐ Rất cao |
| **Câu 5** | Normal Equation $\boldsymbol{\theta}^* = (X^T X)^{-1} X^T \boldsymbol{y}$ cực tiểu hóa $J(\boldsymbol{\theta}) = \frac{1}{2n}\|X\boldsymbol{\theta} - \boldsymbol{y}\|^2$ | `02-Linear Regression and Gradient Descent.pdf` (32 tr), `LinearRegression-with-MLE.pdf` (22 tr) | ⭐⭐⭐ Rất cao |
| **Câu 6** | Ma trận Hessian $\nabla^2 J = \frac{1}{n} X^T X$ của hàm mất mát hồi quy tuyến tính | `02-Linear Regression and Gradient Descent.pdf` (32 tr), `Gradient_Descent_As__Quadratic_Approximation.pdf` (62 tr) | ⭐⭐⭐ Rất cao |
| **Câu 7** | Xử lý underfitting trong hồi quy tuyến tính → thêm đặc trưng đa thức (Polynomial Regression) | `3 - Polynomial Regression and Regularizations.pdf` (27 tr), `Bias-Variance Tradeoff.pdf` (71 tr) | ⭐⭐⭐ Rất cao |
| **Câu 8** | Khác biệt Linear vs Polynomial Regression (phi tuyến theo đầu vào $x$, tuyến tính theo tham số $\boldsymbol{\theta}$) | `3 - Polynomial Regression and Regularizations.pdf` (27 tr) | ⭐⭐⭐ Rất cao |
| **Câu 9** | Gradient của hàm mất mát bình phương theo design matrix đa thức $\boldsymbol{\Phi}$: $\nabla_{\boldsymbol{\theta}} J = \boldsymbol{\Phi}^T(\boldsymbol{\Phi}\boldsymbol{\theta} - \boldsymbol{y})$ | `3 - Polynomial Regression and Regularizations.pdf` (27 tr), `02-Linear Regression and Gradient Descent.pdf` (32 tr) | ⭐⭐⭐ Rất cao |
| **Câu 10** | Định nghĩa thành phần $Bias_D[\hat{f}(\boldsymbol{x}; D)] = \mathbb{E}_D[\hat{f}(\boldsymbol{x}; D)] - f(\boldsymbol{x})$ | `Bias-Variance Tradeoff.pdf` (71 tr) | ⭐⭐⭐ Rất cao |
| **Câu 11** | Định nghĩa thành phần $Variance_D[\hat{f}(\boldsymbol{x}; D)] = \mathbb{E}_D[(\mathbb{E}_D[\hat{f}(\boldsymbol{x}; D)] - \hat{f}(\boldsymbol{x}; D))^2]$ | `Bias-Variance Tradeoff.pdf` (71 tr) | ⭐⭐⭐ Rất cao |
| **Câu 12** | Định nghĩa thành phần nhiễu không thể giảm $\sigma^2 = \mathbb{E}_y[(y - f(\boldsymbol{x}))^2]$ | `Bias-Variance Tradeoff.pdf` (71 tr) | ⭐⭐⭐ Rất cao |
| **Câu 13** | Tác động của L2 Regularization lên Bias–Variance tradeoff (tăng bias, giảm variance) | `3 - Polynomial Regression and Regularizations.pdf` (27 tr), `Bias-Variance Tradeoff.pdf` (71 tr) | ⭐⭐⭐ Rất cao |
| **Câu 14** | Chọn độ phức tạp mô hình khi không biết true model $f(\boldsymbol{x})$ (Regularization + Validation set, KHÔNG dùng Test set để chọn mô hình) | `Learning_Phases.pdf` (39 tr), `Bias-Variance Tradeoff.pdf` (71 tr), `3 - Polynomial Regression and Regularizations.pdf` (27 tr) | ⭐⭐⭐ Rất cao |
| **Câu 15** | Tác động khi bổ sung nhiều đặc trưng vào hồi quy tuyến tính (bias giảm, variance có thể tăng) | `Bias-Variance Tradeoff.pdf` (71 tr), `3 - Polynomial Regression and Regularizations.pdf` (27 tr) | ⭐⭐⭐ Rất cao |
| **Câu 16** | Nhận diện **Gaussian Naive Bayes** qua đồ thị contour (elip trục thẳng đứng/ngang — ma trận hiệp phương sai đường chéo, biên cong nhẹ) | `CS2229_Discriminant_Analysis.pdf` (58 tr), `CS2229_Classification.pdf` (17 tr) | ⭐⭐⭐ Rất cao |
| **Câu 17** | Nhận diện **LDA** (hoặc isotropic/shared covariance) qua đồ thị contour & đường biên phân lớp tuyến tính (3 tia thẳng) | `CS2229_Discriminant_Analysis.pdf` (58 tr), `CS2229_Classification.pdf` (17 tr) | ⭐⭐⭐ Rất cao |
| **Câu 18** | Nhận diện **QDA** qua đồ thị contour (elip nghiêng riêng từng lớp) & đường biên bậc hai cong rõ rệt | `CS2229_Discriminant_Analysis.pdf` (58 tr), `CS2229_Classification.pdf` (17 tr) | ⭐⭐⭐ Rất cao |
| **Câu 19** | Ưu điểm của QDA so với LDA (biên phi tuyến nhờ mỗi lớp có ma trận hiệp phương sai riêng $\Sigma_k$) | `CS2229_Discriminant_Analysis.pdf` (58 tr) | ⭐⭐⭐ Rất cao |
| **Câu 20** | So sánh nguy cơ overfitting khi $N$ nhỏ so với $d$: QDA dễ overfit nhất (so với LDA, Naive Bayes, CDA) | `CS2229_Discriminant_Analysis.pdf` (58 tr) | ⭐⭐⭐ Rất cao |
| **Câu 21** | Hàm mất mát Logistic Regression (Negative Log-Likelihood / Binary Cross-Entropy — cả dạng tích và dạng tổng log) | `Logistic Regression.pdf` (25 tr) | ⭐⭐⭐ Rất cao |
| **Câu 22** | Hàm mất mát Softmax Regression (Categorical Cross-Entropy với nhãn one-hot) | `Softmax Regression.pdf` (35 tr) | ⭐⭐⭐ Rất cao |
| **Câu 23** | Đếm tổng số tham số mạng Fully-Connected (CIFAR-10 $32\times 32\times 3 = 3072 \to 20 \to 10 \to 10$, có bias) | `Neural Networks.pdf` (17 tr), `Neural Network Representation.pdf` (163 tr) | ⭐⭐⭐ Rất cao |
| **Câu 24** | Nhận diện công thức cập nhật **Gradient Descent (GD)** | `02-Linear Regression and Gradient Descent.pdf` (32 tr), `First-Order-Methods.pdf` (23 tr) | ⭐⭐⭐ Rất cao |
| **Câu 25** | Nhận diện công thức cập nhật **GD với Momentum** | `First-Order-Methods.pdf` (23 tr), `Gradient_Descent_As__Quadratic_Approximation.pdf` (62 tr) | ⭐⭐⭐ Rất cao |
| **Câu 26** | Nhận diện công thức cập nhật **RMSProp** | `First-Order-Methods.pdf` (23 tr) | ⭐⭐⭐ Rất cao |
| **Câu 27** | Lý do chuẩn hóa gradient trong **Normalized Gradient Descent (NGD)** (bước cập nhật cùng độ lớn, tránh gradient quá nhỏ/lớn) | `First-Order-Methods.pdf` (23 tr), `Gradient_Descent_As__Quadratic_Approximation.pdf` (62 tr) | ⭐⭐⭐ Rất cao |
| **Câu 28** | Khác biệt giữa **NGD** (chuẩn $\ell_2$ toàn vector) và **CW-NGD** (chuẩn hóa từng chiều tham số) | `First-Order-Methods.pdf` (23 tr), `Gradient_Descent_As__Quadratic_Approximation.pdf` (62 tr) | ⭐⭐⭐ Rất cao |
| **Câu 29** | Bản chất cập nhật của **CW-NGD** (bước hằng số theo từng chiều độc lập, chỉ giữ dấu gradient — tương đương SignGD) | `First-Order-Methods.pdf` (23 tr) | ⭐⭐⭐ Rất cao |
| **Câu 30** | Ưu điểm nổi bật của **Adam** so với NGD (giữ thông tin độ lớn gradient và điều chỉnh learning rate thích nghi) | `First-Order-Methods.pdf` (23 tr) | ⭐⭐⭐ Rất cao |
| **Câu 31** | Phương trình Bellman cho $V^\pi(s)$ theo chính sách $\pi$ | `deep_rl_tutorial.pdf` (66 tr), `6S191_MIT_DeepLearning_DRL.pdf` (58 tr) | ⭐⭐⭐ Rất cao |
| **Câu 32** | Phương trình Bellman cho $Q^\pi(s, a)$ theo chính sách $\pi$ | `deep_rl_tutorial.pdf` (66 tr), `6S191_MIT_DeepLearning_DRL.pdf` (58 tr) | ⭐⭐⭐ Rất cao |
| **Câu 33** | Công thức cập nhật **Value Iteration** $V_{t+1}(s)$ | `deep_rl_tutorial.pdf` (66 tr) | ⭐⭐⭐ Rất cao |
| **Câu 34** | Công thức bước **Policy Improvement** trong Policy Iteration $\pi_{k+1}(s)$ | `deep_rl_tutorial.pdf` (66 tr) | ⭐⭐⭐ Rất cao |
| **Câu 35** | Bài tập tính tay **Monte Carlo Direct Evaluation** trên lưới 5 trạng thái A–E (4 episodes, $\gamma=1$) | `deep_rl_tutorial.pdf` (66 tr) | ⭐⭐⭐ Rất cao |
| **Câu 36** | Bài tập tính tay **Temporal Difference (TD) Learning** trên lưới 5 trạng thái A–E (2 transitions, $\gamma=0.9, \alpha=1/5$) | `deep_rl_tutorial.pdf` (66 tr) | ⭐⭐⭐ Rất cao |
| **Câu 37** | Quan hệ giữa $V^*(s)$ và $Q^*(s, a)$ (Bellman Optimality Equations) | `deep_rl_tutorial.pdf` (66 tr), `6S191_MIT_DeepLearning_DRL.pdf` (58 tr) | ⭐⭐⭐ Rất cao |
| **Câu 38** | Bài tập **Perceptron** mô phỏng cổng logic `AND(x_1, x_2)` với $b_o = -1.5$, tìm $w_1, w_2$ | `Perceptron_Learning_Algorithm_and_Convergence.pdf` (5 tr), `Neural Network Representation.pdf` (163 tr) | ⭐⭐⭐ Rất cao |
| **Câu 39–40** *(thiếu ảnh)* | Dự kiến tiếp nối phần Perceptron / Mạng Neural biểu diễn hàm Boolean (`OR`, `NOT`, `XOR` 2 lớp) | `Neural Network Representation.pdf` (163 tr), `Perceptron_Learning_Algorithm_and_Convergence.pdf` (5 tr) | ⭐⭐⭐ Rất cao |

---

## 2. Danh sách 19 bộ Slide & Lộ trình Biên soạn (816 trang)

Toàn bộ 19 bộ slide được chia theo mạch kiến thức học thuật chuẩn (gắn nhãn câu đề thi liên quan), biên soạn lần lượt thành các module JS/HTML đặt trong `tailieuthi/tailieu/slides/` và hiển thị liền mạch trên trang A4 Landscape `tailieuthi/tailieu/index.html`:

| STT | Mã Module | File Slide gốc (`tailieuthi/slide/`) | Số trang | Câu đề thi liên quan |
| :---: | :---: | :--- | :---: | :--- |
| 01 | `s01_intro` | `01-Introduction.pdf` | 46 | Nền tảng toàn môn |
| 02 | `s02_pca` | `Principal Component Analysis.pdf` | 26 | **Câu 1 – 4** |
| 03 | `s03_linreg_gd` | `02-Linear Regression and Gradient Descent.pdf` | 32 | **Câu 5 – 9, 24** |
| 04 | `s04_linreg_mle` | `LinearRegression-with-MLE.pdf` | 22 | **Câu 5 – 9** |
| 05 | `s05_poly_reg` | `3 - Polynomial Regression and Regularizations.pdf` | 27 | **Câu 7 – 9, 13 – 15** |
| 06 | `s06_bias_var` | `Bias-Variance Tradeoff.pdf` | 71 | **Câu 10 – 15** |
| 07 | `s07_learning_phases` | `Learning_Phases.pdf` | 39 | **Câu 14** |
| 08 | `s08_classification` | `CS2229_Classification.pdf` | 17 | **Câu 16 – 20** |
| 09 | `s09_discriminant` | `CS2229_Discriminant_Analysis.pdf` | 58 | **Câu 16 – 20** |
| 10 | `s10_logreg` | `Logistic Regression.pdf` | 25 | **Câu 21** |
| 11 | `s11_softmax` | `Softmax Regression.pdf` | 35 | **Câu 22** |
| 12 | `s12_perceptron` | `Perceptron_Learning_Algorithm_and_Convergence.pdf` | 5 | **Câu 38 (–40)** |
| 13 | `s13_nn_intro` | `Neural Networks.pdf` | 17 | **Câu 23** |
| 14 | `s14_nn_rep` | `Neural Network Representation.pdf` | 163 | **Câu 23, 38 (–40)** |
| 15 | `s15_first_order` | `First-Order-Methods.pdf` | 23 | **Câu 24 – 30** |
| 16 | `s16_gd_quad` | `Gradient_Descent_As__Quadratic_Approximation.pdf` | 62 | **Câu 6, 24 – 30** |
| 17 | `s17_rl_tutorial` | `deep_rl_tutorial.pdf` | 66 | **Câu 31 – 37** |
| 18 | `s18_mit_drl` | `6S191_MIT_DeepLearning_DRL.pdf` | 58 | **Câu 31 – 37** |
| 19 | `s19_concept_reviews` | `Concept_Reviews.pdf` | 24 | **Tổng ôn toàn môn** |
| — | **TỔNG** | **19 file PDF** | **816** | **Phủ 100% đề thi** |
