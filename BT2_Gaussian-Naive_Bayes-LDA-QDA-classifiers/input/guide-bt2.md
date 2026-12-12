# Hướng dẫn thực hiện BT2: So sánh Gaussian Naive Bayes, LDA và QDA

> Môn CS2229 – Thuật toán và lý thuyết máy học (UIT – VNU-HCM)
> File nộp: `BT2_MSHV.ipynb` · Deadline: **Thứ Bảy 31/10/2026** (sau 07/11/2026 không nhận bài)

---

## 0. Tóm tắt bài tập

Bài yêu cầu bạn:

1. Sinh dữ liệu 2D gồm **3 lớp**, mỗi lớp tuân theo một phân phối Gaussian (chuẩn nhiều chiều), trong đó ma trận hiệp phương sai của lớp 2 phụ thuộc 2 chữ số cuối MSHV.
2. **Tự cài đặt** phần ước lượng tham số (vector trung bình, ma trận hiệp phương sai) cho **Gaussian Naive Bayes** và **QDA** (4 chỗ `...` trong notebook).
3. Chạy 3 mô hình (LDA, GNB, QDA), xem **test accuracy** và **hình biên quyết định + đường đồng mức**.
4. Viết **nhận xét so sánh và giải thích** ở cuối notebook, dựa trên hình và con số.

Những thứ **bạn phải sửa/điền** trong notebook (tổng cộng 8 chỗ):

| #   | Vị trí trong notebook                   | Việc cần làm                                |
| --- | --------------------------------------- | ------------------------------------------- |
| 1   | Ô `Sigma2 = np.array([[A, 0], [0, B]])` | Thay `A`, `B` bằng số thật                  |
| 2   | Ô _Making training data_                | Đổi `seed = 0` thành `seed = AB`            |
| 3   | Ô _Making test data_                    | Đổi `seed=0` thành `seed = BA`              |
| 4   | `estimate_mvns_diag` – `mu_c = ...`     | Điền công thức tính trung bình lớp          |
| 5   | `estimate_mvns_diag` – `Sigma_c = ...`  | Điền ma trận hiệp phương sai **đường chéo** |
| 6   | `estimate_mvns` – `mu_c = ...`          | Điền công thức tính trung bình lớp          |
| 7   | `estimate_mvns` – `Sigma_c = ...`       | Điền ma trận hiệp phương sai **đầy đủ**     |
| 8   | Cuối file – _Write your comments here!_ | Viết nhận xét so sánh                       |

Cuối cùng: **Restart & Run All** để notebook chứa đầy đủ kết quả, rồi đổi tên file.

---

## 1. Bản đồ lý thuyết: cần đọc gì, ở slide nào

Có 3 file slide. Mức độ liên quan khác nhau, nên đọc theo thứ tự ưu tiên dưới đây.

### 1.1. Bắt buộc – `CS2229_Discriminant_Analysis.pdf` (58 trang)

Đây là file quan trọng nhất, chứa toàn bộ lý thuyết của 3 thuật toán. **Chỉ cần đọc trang 48–58 là đủ để làm bài.**

| Trang | Nội dung                                                                                            | Dùng để làm gì trong bài                                                            |
| ----- | --------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| 48–49 | Bayes classifier, posterior = likelihood × prior / evidence; ký hiệu πₖ, fₖ(x)                      | Hiểu mô hình sinh (generative): phân loại bằng cách so sánh `πₖ·fₖ(x)` giữa các lớp |
| 50    | Giả định fₖ(x) là Gaussian; khoảng cách Mahalanobis                                                 | Hiểu vì sao có `mvn2d` và các đường đồng mức (contour) trong notebook               |
| 51    | **Cách ước lượng** π̂ₖ = nₖ/n, μ̂ₖ = trung bình lớp, Σ̂ₖ = hiệp phương sai mẫu của lớp (mẫu số nₖ − 1) | **Chính là công thức cho các ô `...`**                                              |
| 52–53 | Hàm phân biệt δₖ(x) = ln πₖ − ½ ln\|Σₖ\| − ½ (x−μₖ)ᵀ Σₖ⁻¹ (x−μₖ)                                    | Hiểu vì sao biên quyết định có hình dạng như vậy                                    |
| 54    | **QDA**: mỗi lớp một Σₖ riêng → δₖ bậc 2 theo x → biên quyết định **bậc hai**                       | Giải thích hình QDA                                                                 |
| 55    | **LDA**: mọi lớp chung một Σ → số hạng bậc 2 triệt tiêu → δₖ tuyến tính → biên **thẳng**            | Giải thích hình LDA                                                                 |
| 57    | **Gaussian Naive Bayes**: Σₖ **đường chéo**, khác nhau giữa các lớp                                 | **Chính là công thức cho `estimate_mvns_diag`**, giải thích hình GNB                |
| 58    | **Bảng so sánh** QDA / LDA / CDA / GNB                                                              | Khung để viết nhận xét                                                              |

Đọc thêm (giúp hiểu sâu hơn, không bắt buộc):

| Trang | Nội dung                                                     | Vì sao nên đọc                                                                         |
| ----- | ------------------------------------------------------------ | -------------------------------------------------------------------------------------- |
| 42–44 | Khoảng cách Mahalanobis                                      | Hiểu vì sao đường đồng mức là hình **elip**, không phải hình tròn                      |
| 15–24 | Ma trận V (tổng), W (trong lớp), B (giữa các lớp); V = B + W | Hiểu "ma trận hiệp phương sai chung" của LDA (xem mục 6, lưu ý về `estimate_mvn_tied`) |
| 56    | CDA = LDA với Σ chung **và** prior bằng nhau                 | Phân biệt LDA và CDA                                                                   |

Có thể **bỏ qua** trang 2–12 (ví dụ Iris) và 26–40 (CDA theo góc nhìn khám phá), vì không dùng trong bài này.

### 1.2. Nên đọc – `CS2229_Classification.pdf` (17 trang)

| Trang | Nội dung                                                | Dùng để làm gì                        |
| ----- | ------------------------------------------------------- | ------------------------------------- |
| 5, 13 | Xác suất có điều kiện P(y=k \| X=x)                     | Mục tiêu của phân loại                |
| 14–16 | Công thức Bayes, posterior, prior, likelihood, evidence | Nền tảng cho cả 3 thuật toán          |
| 17    | Bayes classifier: f\*(x) = argmaxₖ P(y=k \| X=x)        | Quy tắc quyết định chung              |
| 9     | Decision regions, decision boundaries                   | Hiểu điều bạn đang quan sát trên hình |

### 1.3. Chỉ cần đọc phần nền – `Principal_Component_Analysis.pdf` (26 trang)

PCA **không dùng trực tiếp** để làm bài này. Nó chỉ giúp bạn **hiểu ma trận hiệp phương sai** để giải thích hình dạng các elip:

| Trang | Nội dung                                                                               | Liên hệ với bài                                                                                    |
| ----- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| 15–18 | S = (1/n)XᵀX là ma trận hiệp phương sai; eigenvalue = phương sai theo từng hướng chính | Elip của một Gaussian có trục dài/ngắn theo eigenvector, độ dài theo eigenvalue                    |
| 25    | S = VΛVᵀ                                                                               | Elip **nghiêng** khi Σ có phần tử ngoài đường chéo khác 0; elip **thẳng trục** khi Σ là đường chéo |

Ý nghĩa cho bài: Σ₁ và Σ₃ có phần tử ngoài đường chéo khác 0 nên elip nghiêng; Σ₂ là đường chéo nên elip thẳng trục. Đây là mấu chốt khi giải thích vì sao Naive Bayes (ép Σ đường chéo) không khớp tốt với lớp 1 và 3.

---

## 2. Kiến thức cốt lõi (đọc xong phần này là hiểu bài cần làm gì)

### 2.1. Ý tưởng chung của 3 thuật toán

Cả 3 đều là **bộ phân loại Bayes sinh (generative)** với giả định mỗi lớp là một Gaussian:

```
x | y=k  ~  N(μₖ, Σₖ)
```

Với mỗi điểm `x`, tính điểm số của từng lớp rồi chọn lớp lớn nhất:

```
δₖ(x) = ln πₖ − ½ ln|Σₖ| − ½ (x − μₖ)ᵀ Σₖ⁻¹ (x − μₖ)
ŷ = argmaxₖ δₖ(x)
```

**Sự khác nhau giữa 3 thuật toán chỉ nằm ở giả định về Σₖ:**

|                 | Giả định về Σₖ                                                                        | Số tham số hiệp phương sai (p = 2, K = 3) | Biên quyết định                                         |
| --------------- | ------------------------------------------------------------------------------------- | ----------------------------------------- | ------------------------------------------------------- |
| **LDA**         | Chung cho mọi lớp: Σ₁ = Σ₂ = Σ₃ = Σ                                                   | 3 (một ma trận 2×2 đối xứng)              | **Tuyến tính** (đường thẳng)                            |
| **QDA**         | Riêng cho từng lớp, ma trận đầy đủ                                                    | 9 (3 ma trận × 3 tham số)                 | **Bậc hai** (cong)                                      |
| **Gaussian NB** | Riêng cho từng lớp nhưng **đường chéo** (các đặc trưng độc lập có điều kiện theo lớp) | 6 (3 ma trận × 2 phương sai)              | Nói chung bậc hai, nhưng **không có số hạng chéo x₁x₂** |

Tổng số tham số (cộng cả vector trung bình 3×2 = 6): LDA = 9, GNB = 12, QDA = 15.

### 2.2. Tham số cần ước lượng (trang 51 và 57 của slide Discriminant Analysis)

- Prior: π̂ₖ = nₖ / n (ở đây mỗi lớp 30 mẫu nên π̂ₖ = 1/3, **prior không ảnh hưởng đến việc so sánh**).
- Trung bình lớp: μ̂ₖ = trung bình các điểm thuộc lớp k.
- QDA: Σ̂ₖ = (1/(nₖ − 1)) Xₖᵀ Xₖ, với Xₖ đã trừ trung bình lớp (tức `np.cov`).
- GNB: Σ̂ₖ = diag(Var(X₁\|Cₖ), Var(X₂\|Cₖ)), tức giữ lại **đường chéo** của ma trận hiệp phương sai và đặt phần còn lại bằng 0.

### 2.3. Dữ liệu thật trong bài (để dự đoán trước điều sẽ thấy)

| Lớp | Ký hiệu trên hình | μ       | Σ                  | Tương quan giữa x₁ và x₂ |
| --- | ----------------- | ------- | ------------------ | ------------------------ |
| 0   | xanh dương `x`    | (0, 0)  | [[2, −1], [−1, 4]] | −0,35 (yếu, âm)          |
| 1   | xanh lá `o`       | (−3, 5) | [[A, 0], [0, B]]   | **0** (độc lập)          |
| 2   | đỏ `s`            | (3, 3)  | [[4, −3], [−3, 3]] | −0,87 (rất mạnh, âm)     |

Từ đó rút ra các quan sát lý thuyết:

- **Ba Σ khác nhau rõ rệt** (kích thước, hướng nghiêng) nên giả định "Σ chung" của **LDA bị vi phạm**.
- Dữ liệu được sinh đúng từ Gaussian với Σ riêng cho từng lớp nên giả định của **QDA khớp hoàn toàn** với cơ chế sinh dữ liệu.
- Lớp 1 có Σ đường chéo nên **khớp** giả định NB, nhưng lớp 0 và đặc biệt **lớp 2 (tương quan −0,87)** thì **vi phạm** giả định độc lập của NB.

---

## 3. Hướng dẫn thực hiện từng bước trong notebook

### Bước 1. Xác định A, B và các seed

Lấy 2 chữ số cuối MSHV là `AB`. **Chữ số nào bằng 0 thì cộng thêm 1.**

| 2 số cuối MSHV            | A   | B   | Seed train = AB | Seed test = BA |
| ------------------------- | --- | --- | --------------- | -------------- |
| 03 (ví dụ trong notebook) | 1   | 3   | 13              | 31             |
| 25                        | 2   | 5   | 25              | 52             |
| 70                        | 7   | 1   | 71              | 17             |
| 00                        | 1   | 1   | 11              | 11             |

Lưu ý:

- Notebook có ví dụ "MSHV 170201003 → AB = 03 → A sẽ thành 1", nên mình hiểu seed `AB` là số **sau khi đã cộng 1** (ví dụ `13`, `31`). Nếu bạn còn phân vân cách ghép số, nên hỏi lại giảng viên.
- Nếu `A = B` (ví dụ 11, 22, …) thì seed train trùng seed test. Vẫn làm theo đề, nhưng có thể một phần mẫu test trùng với mẫu train, nên accuracy có thể hơi cao. Có thể ghi chú một dòng về điều này trong phần nhận xét.

### Bước 2. Điền Sigma2

Ví dụ với A = 1, B = 3:

```python
Sigma2 = np.array([[1, 0], [0, 3]])
```

### Bước 3. Đổi seed của dữ liệu train

Trong ô _Making training data_ (notebook ghi nhầm là "test data" ở dòng chú thích, bỏ qua; đề bài `exercise2.md` nói rõ seed train = AB):

```python
x, labels = make_data(mus, sigmas, n_samples_per_class=30, seed=13)   # seed = AB
```

### Bước 4. Đổi seed của dữ liệu test

```python
x_test, labels_test = make_data(mus, sigmas, n_samples_per_class=100, seed=31)   # seed = BA
```

Ô này cũng in ra `np.cov` của từng lớp trong tập test. Đây là bước kiểm tra: ma trận in ra phải **gần** Σ₁, Σ₂, Σ₃ thật (với 100 mẫu/lớp sẽ có sai lệch nhỏ).

### Bước 5. Chạy LDA (đã có sẵn code)

Chạy `fit_and_plot(LDA(), "LDA", mus_tied, sigmas_tied)`. In ra **Test accuracy** và hình. Ghi lại accuracy.

### Bước 6. Điền `estimate_mvns_diag` (Gaussian Naive Bayes)

```python
def estimate_mvns_diag(X, Y):
    classes = np.unique(Y)
    mus = []
    sigmas = []
    for c in classes:
        Xc = X[Y == c]                          # các điểm thuộc lớp c
        ### Code for estimate the mean vector of each class
        mu_c = np.mean(Xc, axis=0)
        ###
        mus.append(mu_c)
        ### Code for estimate the covariance matrix of each class (Note: the Naive Bayes assumptions)
        Sigma_c = np.diag(np.var(Xc, axis=0))   # phương sai từng đặc trưng, đặt lên đường chéo
        ####
        sigmas.append(Sigma_c)
    return mus, sigmas
```

Giải thích:

- `np.var(Xc, axis=0)` cho vector 2 phần tử `[Var(X₁|C), Var(X₂|C)]`.
- `np.diag(...)` biến vector đó thành ma trận 2×2 có 0 ngoài đường chéo, đúng giả định Naive Bayes.
- `np.var` mặc định chia cho `n` (ddof = 0), **giống với `GaussianNB` của sklearn**. Nếu muốn theo đúng slide (mẫu số nₖ − 1), dùng `np.var(Xc, axis=0, ddof=1)`. Hai cách khác nhau rất ít và chỉ ảnh hưởng đến đường đồng mức vẽ ra, không ảnh hưởng accuracy (accuracy do `GaussianNB()` của sklearn tính).

### Bước 7. Điền `estimate_mvns` (QDA)

```python
def estimate_mvns(X, Y):
    classes = np.unique(Y)
    mus = []
    sigmas = []
    for c in classes:
        Xc = X[Y == c]
        ### Code for estimate the mean vector of each class
        mu_c = np.mean(Xc, axis=0)
        ###
        mus.append(mu_c)

        ### Code for estimate the covariance matrix of each class (Note: the QDA assumptions)
        Sigma_c = np.cov(Xc, rowvar=False)      # ma trận 2x2 đầy đủ, mẫu số nₖ − 1
        ####

        sigmas.append(Sigma_c)
    return mus, sigmas
```

Giải thích: `np.cov(..., rowvar=False)` với mỗi **cột là một biến** (đúng định dạng `Xc` có kích thước `nₖ × 2`), chia cho `nₖ − 1`, đúng công thức ở trang 51 của slide.

### Bước 8. Chạy GNB và QDA

```python
fit_and_plot(GaussianNB(), "GNB", mus_est_diag, sigmas_est_diag)
fit_and_plot(QDA(), "QDA", mus_est, sigmas_est)
```

Lưu ý quan trọng: **accuracy và biên quyết định do sklearn tính** (`GaussianNB()`, `QDA()`), còn các `mus_est...` và `sigmas_est...` do **bạn tự tính** chỉ dùng để **vẽ đường đồng mức** (elip). Vì vậy nếu ước lượng của bạn sai, accuracy vẫn đúng nhưng hình elip sẽ không khớp với biên quyết định. Đây là cách phát hiện lỗi (xem mục 4).

### Bước 9. Ghi lại kết quả

Lập bảng nhỏ để dùng cho phần nhận xét:

| Mô hình | Test accuracy | Biên quyết định quan sát được | Elip ước lượng |
| ------- | ------------- | ----------------------------- | -------------- |
| LDA     | …             | …                             | …              |
| GNB     | …             | …                             | …              |
| QDA     | …             | …                             | …              |

### Bước 10. Viết nhận xét (xem mục 5)

### Bước 11. Chạy lại toàn bộ và nộp

1. `Kernel → Restart & Run All` để chắc chắn mọi ô chạy từ trên xuống dưới không lỗi và đều có output.
2. Kiểm tra các hình đã hiện trong notebook.
3. Lưu thành `BT2_MSHV.ipynb` (MSHV là mã số học viên đầy đủ của bạn).
4. Nộp trước **31/10/2026**.

---

## 4. Cách tự kiểm tra code ước lượng của bạn

Thêm một ô tạm (có thể xóa sau, hoặc giữ lại làm minh chứng) để so với sklearn:

```python
# Kiểm tra GNB
g = GaussianNB().fit(X, Y)
print(np.allclose(mus_est_diag, g.theta_))                              # trung bình
print(np.allclose([np.diag(s) for s in sigmas_est_diag], g.var_,
                  rtol=1e-6))                                           # phương sai (ddof=0)

# Kiểm tra QDA
q = QDA(store_covariance=True).fit(X, Y)
print(np.allclose(mus_est, q.means_))
print(all(np.allclose(a, b) for a, b in zip(sigmas_est, q.covariance_)))
```

Cả 4 dòng phải in `True`. Mình đã chạy thử các đoạn code ở mục 3 trên dữ liệu mẫu (A = 1, B = 3, seed 13/31) và cả 4 kiểm tra đều đúng.

Về trực quan, khi hình đúng thì bạn sẽ thấy:

- **GNB**: các elip đều **thẳng trục** (không nghiêng).
- **QDA**: elip **nghiêng khác nhau** theo từng lớp, bám sát elip thật.
- **LDA**: ba elip **giống hệt nhau** về hình dạng (chỉ khác tâm).

---

## 5. Hướng dẫn viết phần nhận xét

Phần nhận xét nên có đủ 4 ý, **dựa trên kết quả chạy thật của bạn**.

### 5.1. Dàn ý gợi ý

**(a) So sánh định lượng:** nêu test accuracy của 3 mô hình (300 mẫu test), mô hình nào cao nhất, chênh lệch bao nhiêu.

**(b) So sánh biên quyết định (từ hình):**

- LDA: biên là các **đường thẳng**.
- QDA: biên là các **đường cong** (bậc hai), uốn theo hình dạng từng lớp.
- GNB: biên cong nhưng chỉ dựa trên elip **thẳng trục**, không thể "nghiêng".

**(c) Giải thích bằng giả định mô hình:** liên hệ với mục 2.3.

- LDA giả định Σ chung nhưng dữ liệu thật có 3 Σ khác nhau (lớp 2 rất dẹt và nghiêng, lớp 1 tròn hơn) nên biên thẳng không bám sát được ranh giới giữa các lớp, nhất là vùng chồng lấn.
- GNB giả định các đặc trưng độc lập trong từng lớp. Điều này đúng với lớp 1 nhưng sai với lớp 0 và đặc biệt lớp 2 (tương quan ≈ −0,87), nên elip ước lượng không nghiêng, bao phủ sai vùng của lớp 2.
- QDA không áp đặt ràng buộc nào lên Σₖ, mà dữ liệu đúng là Gaussian với Σ riêng, nên mô hình **khớp** với cơ chế sinh dữ liệu.

**(d) Đánh đổi (bias–variance) và hạn chế:**

- QDA linh hoạt nhất (15 tham số) → bias thấp nhưng variance cao hơn khi dữ liệu ít (chỉ 30 mẫu/lớp để ước lượng).
- LDA đơn giản nhất (9 tham số) → bias cao nếu giả định Σ chung sai, nhưng ổn định hơn.
- GNB nằm giữa về số tham số (12) và hoạt động tốt khi các đặc trưng gần độc lập hoặc khi số chiều lớn, dữ liệu ít.
- Kết quả chỉ dựa trên **một lần sinh dữ liệu** (một cặp seed) nên chênh lệch accuracy nhỏ có thể do ngẫu nhiên.

### 5.2. Về việc kết quả có đúng "như lý thuyết" không

Lý thuyết dự đoán QDA là mô hình phù hợp nhất với dữ liệu này, nhưng **thứ hạng thực tế phụ thuộc seed và A, B của bạn**. Mình chạy thử nhanh với cả 81 cặp (A, B) từ 1 đến 9: QDA đạt accuracy cao nhất hoặc đồng hạng nhất ở **69/81** trường hợp, chênh lệch thường chỉ vài phần trăm; còn lại LDA hoặc GNB đôi khi nhỉnh hơn.

Ví dụ tham khảo (chỉ để bạn đối chiếu mức độ, **không chép**): với A = 1, B = 3, seed train/test = 13/31, mình có LDA ≈ 93,7%, GNB ≈ 94,3%, QDA ≈ 95,3%.

→ Hãy **báo cáo đúng những gì bạn quan sát được**. Nếu thứ hạng khác kỳ vọng (ví dụ GNB nhỉnh hơn QDA), hãy giải thích bằng ngẫu nhiên của mẫu nhỏ và variance của QDA, thay vì ép kết quả cho khớp lý thuyết.

### 5.3. Khung mẫu (điền số của bạn vào)

```markdown
## Compare Gaussian Naive Bayes, LDA, and QDA.

**Kết quả.** Trên tập test (300 mẫu), test accuracy của LDA, GNB, QDA lần lượt là
X%, Y%, Z%. [Nêu mô hình tốt nhất và mức chênh lệch.]

**Biên quyết định.** LDA cho biên tuyến tính vì giả định chung Σ làm triệt tiêu
số hạng bậc hai trong δₖ(x). QDA cho biên bậc hai (cong) vì mỗi lớp có Σₖ riêng.
GNB cũng cho biên cong nhưng elip ước lượng luôn thẳng trục vì Σₖ là đường chéo.

**Giải thích.** Dữ liệu được sinh từ ba Gaussian với Σ khác nhau: lớp 0 có tương
quan yếu, lớp 1 có Σ đường chéo, lớp 2 có tương quan rất mạnh (≈ −0,87).

- LDA vi phạm giả định Σ chung → ...
- GNB vi phạm giả định độc lập với lớp 0 và 2 (đúng với lớp 1) → ...
- QDA khớp giả định nên ...

**Đánh đổi và hạn chế.** QDA cần ước lượng 15 tham số từ 90 mẫu train nên có
variance cao; LDA (9 tham số) ổn định nhưng bias cao; GNB (12 tham số) ở giữa.
Kết quả chỉ từ một lần sinh dữ liệu (seed AB/BA) nên chênh lệch nhỏ có thể do
ngẫu nhiên.
```

---

## 6. Lỗi thường gặp và lưu ý

1. **Quên đổi `seed=0`** ở ô train hoặc test → dữ liệu không theo MSHV, bài bị tính sai. Đổi **cả hai** ô, và nhớ train dùng `AB`, test dùng `BA` (không đảo ngược).
2. **Để nguyên `A`, `B` trong `Sigma2`** → lỗi `NameError`.
3. **`np.cov(Xc)` thiếu `rowvar=False`** → ra ma trận kích thước sai (`nₖ × nₖ`).
4. **GNB điền `np.cov(...)` đầy đủ thay vì chỉ đường chéo** → vi phạm giả định Naive Bayes, hình elip sẽ nghiêng (sai).
5. **`OneHotEncoder(sparse_output=False)`** cần scikit-learn ≥ 1.2. Nếu gặp lỗi tham số này, nâng cấp sklearn hoặc đổi thành `sparse=False` (bản cũ).
6. **Chưa chạy lại toàn bộ** trước khi nộp → output cũ hoặc thiếu hình. Luôn Restart & Run All.
7. **Đặt tên file sai** → phải là `BT2_MSHV.ipynb`.
8. **Về `estimate_mvn_tied` (LDA) có sẵn trong notebook:** hàm này dùng `np.cov(X, rowvar=False)` trên **toàn bộ dữ liệu**, tức là ma trận hiệp phương sai **tổng V** (gồm cả độ phân tán giữa các lớp, V = B + W ở trang 23–24 của slide), chứ không phải ma trận **trong lớp W** mà LDA thực sự dùng. Vì vậy các elip vẽ cho LDA sẽ to và dẹt hơn so với thực tế. Accuracy và biên quyết định vẫn đúng (do `LDA()` của sklearn tính). Bạn **không cần sửa** hàm này; nếu muốn, có thể nhắc một câu trong nhận xét để cho thấy bạn hiểu.
9. **Dòng chú thích sai trong notebook:** ô _Making training data_ ghi "Set the random seed for creating **test** data as AB", nhưng theo `exercise2.md` thì AB là seed của **train**.

---

## 7. Checklist trước khi nộp

- [ ] Đã xác định đúng A, B từ 2 chữ số cuối MSHV (chữ số 0 → +1)
- [ ] `Sigma2 = np.array([[A, 0], [0, B]])` đã điền số thật
- [ ] Seed train = AB, seed test = BA
- [ ] 4 chỗ `...` đã điền (2 chỗ GNB, 2 chỗ QDA)
- [ ] Đã kiểm tra ước lượng khớp sklearn (mục 4), hoặc elip trên hình khớp kỳ vọng
- [ ] Notebook có output đầy đủ: hình dữ liệu, hình contour, 3 hình mô hình, 3 dòng test accuracy
- [ ] Đã viết nhận xét ở cuối file, có số liệu và giải thích dựa trên giả định mô hình
- [ ] Restart & Run All không lỗi
- [ ] Tên file `BT2_MSHV.ipynb`
- [ ] Nộp trước 31/10/2026

---

## 8. Gợi ý mở rộng (không bắt buộc, chỉ nếu còn thời gian)

- Tính **accuracy của bộ phân loại Bayes tối ưu** (dùng đúng μ, Σ thật và prior bằng nhau) trên tập test để có mốc tham chiếu: không mô hình nào ước lượng từ dữ liệu có thể vượt hẳn mốc này một cách ổn định.
- Chạy lại với nhiều seed khác và lấy accuracy trung bình để nhận xét có cơ sở hơn.
- Tăng số mẫu train (ví dụ 30 → 300 mẫu/lớp) để xem khoảng cách giữa QDA và các mô hình còn lại thay đổi thế nào (variance của QDA giảm khi có nhiều dữ liệu).
