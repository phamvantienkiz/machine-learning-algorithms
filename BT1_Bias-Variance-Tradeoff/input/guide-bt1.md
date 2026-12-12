# Hướng dẫn thực hiện BT1 – Bias-Variance Tradeoff

> Tài liệu gồm 3 phần: **(A)** hiểu đề bài đang yêu cầu gì, **(B)** lý thuyết cần nắm (bám theo slide), **(C)** hướng dẫn từng bước kèm code chạy được để đưa vào file `BT1_MSHV.ipynb`.
> Code trong tài liệu này đã được chạy thử; số liệu minh họa ở mục C.8 lấy từ một lần chạy với seed bất kỳ nên **số của bạn sẽ khác chi tiết, nhưng xu hướng phải giống**.

---

## Phần A. Hiểu đề bài

### A.1. Bài tập này mô phỏng điều gì?

Slide trang 58–68 làm một thí nghiệm nhỏ để cho thấy **tại sao mô hình khớp train hoàn hảo lại có thể tệ trên dữ liệu mới**:

- Có một hàm thật (target function) $f(x)=\sin(1+x^2)$, nhưng dữ liệu quan sát được bị cộng nhiễu: $y=f(x)+\epsilon$.
- Ta thử nhiều "độ phức tạp" của mô hình (polynomial bậc 1 → 9) trên cùng một tập dữ liệu nhỏ (10 điểm).
- So sánh sai số trên train ($E_{in}$) và sai số trên test ($\hat E_{out}$) → thấy underfit / okayfit / overfit.
- Lặp lại với nhiều bộ dữ liệu khác nhau (D1, D2, D3) → thấy mô hình bậc cao **thay đổi rất mạnh** giữa các bộ dữ liệu (variance cao), còn mô hình bậc thấp thì ổn định nhưng **lệch** khỏi hàm thật (bias cao).
- Cuối cùng tăng kích thước dữ liệu (100, 1000) để xem **bias và variance phản ứng thế nào**.

### A.2. Ánh xạ từng yêu cầu của đề → slide → sản phẩm cần nộp

| Yêu cầu                                                  | Slide tham chiếu   | Sản phẩm trong notebook                                                          |
| -------------------------------------------------------- | ------------------ | -------------------------------------------------------------------------------- |
| 1. Tạo D1, D2, D3 (mỗi bộ: 10 train + 10 test)           | tr. 58–59          | Hàm sinh dữ liệu + 3 bộ dữ liệu                                                  |
| 2. Fit polynomial bậc 1–9, tính $E_{in}$, $\hat E_{out}$ | tr. 60–66          | **Bảng** kết quả (như tr. 66), cho từng D1, D2, D3                               |
| 3. Hình minh họa                                         | tr. 68 (và tr. 65) | **1 hình lớn gồm 9 hình nhỏ** (bậc 1–9), mỗi hình vẽ đường fit của cả D1, D2, D3 |
| 4. Nhận xét bias/variance                                | tr. 29–57, 69–71   | Ô markdown nhận xét                                                              |
| 5. Lặp lại với n = 100 và n = 1000                       | –                  | Lặp lại bước 1–4 hai lần nữa                                                     |
| 6. Trả lời 2 câu hỏi                                     | tr. 54, 70         | Ô markdown trả lời, **dẫn chứng bằng số liệu + hình**                            |

### A.3. Những điểm dễ sai trong đề (đọc kỹ!)

1. **σ = 0.03 là độ lệch chuẩn**, không phải phương sai. Trong code: `np.random.normal(0, 0.03, n)`. (Phương sai là $0.03^2=0.0009$.)
2. **Mỗi bộ dữ liệu có train riêng và test riêng**: D1 = (train1, test1), D2 = (train2, test2), D3 = (train3, test3).
3. $x$ lấy **ngẫu nhiên đều trong [0, 1]** (`np.random.uniform(0, 1, n)`).
4. Đoạn code seed phải nằm **sau khi import numpy và trước khi sinh dữ liệu**:
   ```python
   seed = MSHV
   np.random.seed(seed)
   random.seed(seed)
   ```
5. File nộp **phải là `.ipynb`**, tên `BT1_MSHV.ipynb`. Nộp định dạng khác bị trừ 50 điểm. **Deadline 11/10/2026**; sau 18/10/2026 không nhận bài.
6. Bài làm (code, kết quả, hình, nhận xét) **tất cả nằm trong 1 file ipynb** → nhớ chạy xong rồi mới lưu để file chứa output.

---

## Phần B. Lý thuyết cần nắm

### B.1. Khung lý thuyết của supervised learning (slide 2–7, 13, 17)

- **Target function** $f:\mathcal X\to\mathcal Y$: quan hệ thật, **không biết**. Trong bài này ta _biết_ $f=\sin(1+x^2)$ chỉ vì đây là thí nghiệm mô phỏng – nhờ vậy mới đo được bias.
- **Dataset** $\mathcal D=\{(x_i,y_i)\}$: dữ liệu quan sát được, sinh ra từ $f$ cộng nhiễu.
- **Hypothesis set** $\mathcal H=\{h_1,\dots,h_m\}$: tập mô hình ứng viên. Ở đây $\mathcal H_d$ = tập mọi đa thức bậc $d$ (d = 1…9).
- **Learning algorithm** $\mathcal A$: cách chọn $\hat f$ từ $\mathcal H$ dựa vào dữ liệu. Ở đây là **bình phương tối thiểu (OLS / least squares)**.
- **Final model** $\hat f$: mô hình được học, hy vọng $\hat f\approx f$.

### B.2. Dữ liệu có nhiễu (slide 16, 44, 58)

$$y=f(x)+\epsilon,\qquad \epsilon\sim\mathcal N(0,\sigma^2),\ \sigma=0.03\Rightarrow\sigma^2=0.0009$$

Hệ quả quan trọng: **ngay cả mô hình hoàn hảo $\hat f=f$ cũng có MSE ≈ $\sigma^2=0.0009$ trên dữ liệu mới** (vì $y$ mới vẫn có nhiễu). Đây là "sàn sai số" (_irreducible error_) – không mô hình nào xuống dưới được (trung bình).

### B.3. In-sample error và out-of-sample error (slide 8–12, 14–15, 32, 59)

- **In-sample data** $\mathcal D_{in}$ (tập train): dùng để _fit_ mô hình.
- **Out-of-sample data** $\mathcal D_{out}$: dữ liệu chưa từng thấy; dùng để đo khả năng **tổng quát hóa**.

Với MSE (squared error):

$$E_{in}(\hat f)=\frac1n\sum_{i\in\text{train}}\big(\hat f(x_i)-y_i\big)^2$$

$$E_{out}(\hat f)=\mathbb E_{x}\big[(\hat f(x)-y)^2\big]\quad\text{(lý thuyết, không tính được)}$$

Vì không có toàn bộ out-of-sample, ta **ước lượng** $E_{out}$ bằng sai số trên tập test, ký hiệu $\hat E_{out}$:

$$\hat E_{out}=\frac1m\sum_{j\in\text{test}}\big(\hat f(x_j)-y_j\big)^2$$

Mục tiêu học máy (slide 15, 32): $E_{in}\approx 0$ **và** $E_{out}\approx E_{in}$ ⇒ $E_{out}\approx 0$. Chỉ có $E_{in}$ nhỏ là **chưa đủ** (slide 9, 67).

### B.4. Polynomial regression và "độ phức tạp" của mô hình

Mô hình bậc $d$:

$$h_d(x)=b_0+b_1x+b_2x^2+\dots+b_dx^d$$

- Là **hồi quy tuyến tính trên các đặc trưng** $(x,x^2,\dots,x^d)$, nên vẫn giải được bằng OLS.
- Có $d+1$ tham số. Bậc càng cao → **càng linh hoạt (flexible)**, hay _capacity_ càng lớn.
- Các tập $\mathcal H_1\subset\mathcal H_2\subset\dots\subset\mathcal H_9$ **lồng nhau** ⇒ trên cùng một tập train, **$E_{in}$ không bao giờ tăng khi tăng bậc** (đây là một cách tự kiểm tra code của bạn).
- Với **n = 10 điểm train, bậc 9 có 10 tham số** ⇒ đường cong đi qua đúng mọi điểm ⇒ $E_{in}=0$ (slide 63). Đây là hiện tượng _nội suy_ (interpolation) và là nguồn gốc của overfitting.

### B.5. Estimator, bias và variance (slide 18–31)

Ý tưởng nền: một **estimator** $\hat\theta$ tính từ mẫu ngẫu nhiên là **biến ngẫu nhiên** – mỗi mẫu cho một giá trị khác nhau. Sai số trung bình:

$$\mathrm{MSE}(\hat\theta)=\mathbb E\big[(\hat\theta-\theta)^2\big]=\underbrace{\mathbb E\big[(\hat\theta-\mu_{\hat\theta})^2\big]}_{\text{Variance}}+\underbrace{(\mu_{\hat\theta}-\theta)^2}_{\text{Bias}^2},\qquad \mu_{\hat\theta}=\mathbb E[\hat\theta]$$

- **Bias** $=\mu_{\hat\theta}-\theta$: xu hướng **lệch có hệ thống** (luôn ước lượng cao hơn / thấp hơn giá trị thật) khi xét trên mọi mẫu có thể có.
- **Variance**: mức độ **dao động** của estimator quanh giá trị trung bình của nó giữa các mẫu.
- Hình tấm bia (slide 31): bias = tâm cụm điểm lệch khỏi hồng tâm; variance = cụm điểm rộng hay hẹp.

### B.6. Bias-variance cho mô hình dự đoán (slide 40–44, 56)

Áp dụng vào bài toán dự đoán tại một điểm mới $x_0$:

- $\hat\theta \to h^{(\mathcal D)}(x_0)$ (dự đoán của mô hình fit trên bộ dữ liệu $\mathcal D$ cụ thể),
- $\theta \to f(x_0)$ (giá trị thật).
- **Average hypothesis** (giả thuyết trung bình): $\bar h(x_0)=\mathbb E_{\mathcal D}\big[h^{(\mathcal D)}(x_0)\big]$ – nếu có vô hạn bộ dữ liệu cùng kích thước, fit từng cái rồi lấy trung bình các đường cong.

Phân rã sai số bình phương kỳ vọng (có nhiễu $\epsilon$, $\mathbb E[\epsilon]=0$, $\mathrm{Var}(\epsilon)=\sigma^2$):

$$\mathbb E_{\mathcal D,\epsilon}\Big[\big(h^{(\mathcal D)}(x_0)-y_0\big)^2\Big]=\underbrace{\mathbb E_{\mathcal D}\Big[\big(h^{(\mathcal D)}(x_0)-\bar h(x_0)\big)^2\Big]}_{\text{variance}}+\underbrace{\big(\bar h(x_0)-f(x_0)\big)^2}_{\text{bias}^2}+\underbrace{\sigma^2}_{\text{noise}}$$

Cách chứng minh (slide 42–43): cộng–trừ $\bar h$ để tách $h^{(\mathcal D)}-f=(h^{(\mathcal D)}-\bar h)+(\bar h-f)$; số hạng tích chéo bằng 0 vì $\mathbb E_{\mathcal D}[h^{(\mathcal D)}-\bar h]=0$; phần nhiễu tách riêng vì $\mathbb E[\epsilon]=0$ và $\epsilon$ độc lập với $\mathcal D$.

**Diễn giải trực quan:**

| Thành phần   | Câu hỏi nó trả lời                                                                                            | Nhìn thấy trên hình thế nào                                                                 |
| ------------ | ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| **Bias²**    | Đường cong _trung bình_ của lớp mô hình cách hàm thật bao xa? Lớp mô hình có đủ khả năng biểu diễn $f$ không? | Đường trung bình (nếu vẽ) lệch khỏi đường xám $f$; **mọi đường fit đều lệch cùng một kiểu** |
| **Variance** | Đường fit thay đổi bao nhiêu khi đổi bộ dữ liệu?                                                              | Các đường D1, D2, D3 **tách xa nhau, dao động mạnh**                                        |
| **Noise σ²** | Nhiễu bản chất của dữ liệu                                                                                    | Không giảm được bằng bất kỳ mô hình nào                                                     |

### B.7. Tradeoff, overfitting và underfitting (slide 53–55, 64–71)

|                | **Underfit**                           | **Okayfit**                    | **Overfit**         |
| -------------- | -------------------------------------- | ------------------------------ | ------------------- |
| Độ phức tạp    | Thấp (bậc 1–2)                         | Vừa (≈ bậc 3–5)                | Cao (bậc 8–9)       |
| Bias           | **Cao**                                | Thấp                           | Thấp                |
| Variance       | Thấp                                   | Vừa                            | **Cao**             |
| $E_{in}$       | Cao                                    | Thấp                           | ≈ 0                 |
| $\hat E_{out}$ | Cao                                    | **Thấp nhất**                  | **Rất cao**         |
| Quan hệ        | $E_{in}\approx E_{out}$ nhưng cùng lớn | $E_{out}$ hơi lớn hơn $E_{in}$ | $E_{out}\gg E_{in}$ |

Đường cong $E_{in}$ và $\hat E_{out}$ theo độ phức tạp (slide 67, 71): $E_{in}$ giảm đơn điệu, $\hat E_{out}$ có dạng **chữ U**. Điểm đáy chữ U là vùng "okayfit".

### B.8. Vai trò của kích thước dữ liệu (slide 54, 70)

Đây là chìa khóa cho **câu hỏi 6**:

- **Variance** phụ thuộc mạnh vào kích thước tập train và **giảm khi có thêm dữ liệu** (mô hình ít "bị lung lay" bởi từng điểm riêng lẻ).
- **Bias** chủ yếu do **độ linh hoạt của lớp mô hình** (hypothesis class). Thêm dữ liệu **không chữa được** một lớp mô hình quá đơn giản (đường thẳng không bao giờ uốn cong được dù có triệu điểm).
- Khi dữ liệu nhiều, mô hình phức tạp trở nên ổn định và **tận dụng được** khả năng linh hoạt của nó.

---

## Phần C. Hướng dẫn thực hiện từng bước

### C.0. Cấu trúc notebook đề xuất

```
BT1_MSHV.ipynb
 ├─ [md]   Tiêu đề, họ tên, MSHV
 ├─ [code] Import thư viện + seed = MSHV            ← đúng vị trí đề yêu cầu
 ├─ [code] Hàm tiện ích (sinh dữ liệu, fit, MSE, vẽ hình)
 ├─ [md]   Phần 1: n = 10
 │   ├─ [code] Sinh D1, D2, D3; fit; bảng 3 bảng (Câu 1–2)
 │   ├─ [code] Hình 3×3 (Câu 3)  (+ hình đường cong E_in/E_out, tùy chọn)
 │   └─ [md]   Nhận xét bias/variance (Câu 4)
 ├─ [md]   Phần 2: n = 100  (lặp lại Câu 1–4)
 ├─ [md]   Phần 3: n = 1000 (lặp lại Câu 1–4)
 ├─ [md]   (Tùy chọn nhưng nên có) Định lượng bias² và variance bằng mô phỏng lặp
 └─ [md]   Trả lời 2 câu hỏi (Câu 6)
```

> **Mẹo:** viết các hàm **một lần** ở đầu rồi gọi lại cho n = 10, 100, 1000. Không copy–paste code 3 lần.

---

### C.1. Import và seed

```python
import random
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt

from sklearn.preprocessing import PolynomialFeatures
from sklearn.linear_model import LinearRegression
from sklearn.pipeline import make_pipeline
from sklearn.metrics import mean_squared_error

# ===== ĐOẠN BẮT BUỘC THEO ĐỀ (sau khi import numpy, trước khi sinh dữ liệu) =====
MSHV = 123456789          # <-- THAY bằng dãy chữ số trong mã số học viên của bạn
seed = MSHV
np.random.seed(seed)
random.seed(seed)
# ================================================================================
```

Lưu ý:

- Đề yêu cầu đúng dòng `seed = MSHV` với MSHV là dãy chữ số. Bạn có thể gán `MSHV = ...` ngay trước như trên, hoặc viết thẳng `seed = <số>`.
- Nếu mã số **bắt đầu bằng chữ số 0**, Python không chấp nhận literal như `012345` (lỗi cú pháp). Dùng `seed = int("012345")`.
- `np.random.seed` chỉ nhận số nguyên trong khoảng $[0,\,2^{32}-1]$. Nếu MSHV quá dài và báo lỗi, hãy hỏi lại giảng viên cách xử lý.
- Dùng hàm **toàn cục** `np.random.uniform` / `np.random.normal` để `seed` có tác dụng trực tiếp lên toàn bộ dữ liệu sinh ra.

---

### C.2. Hàm hỗ trợ: target function, sinh dữ liệu, fit, tính MSE

```python
SIGMA = 0.03                       # độ lệch chuẩn (standard deviation) của nhiễu
DEGREES = range(1, 10)             # bậc 1..9
X_PLOT = np.linspace(0, 1, 300)    # lưới điểm để vẽ đường cong

def f(x):
    """Target function (không nhiễu)."""
    return np.sin(1 + x**2)

def make_data(n):
    """Sinh n điểm (x, y): x ~ U[0,1], y = f(x) + eps, eps ~ N(0, SIGMA)."""
    x = np.random.uniform(0, 1, n)
    y = f(x) + np.random.normal(0, SIGMA, n)
    return x, y

def fit_poly(x, y, degree):
    """Fit polynomial regression bậc `degree` bằng OLS."""
    model = make_pipeline(
        PolynomialFeatures(degree, include_bias=False),
        LinearRegression()
    )
    model.fit(x.reshape(-1, 1), y)
    return model

def mse(model, x, y):
    return mean_squared_error(y, model.predict(x.reshape(-1, 1)))
```

Giải thích nhanh:

- `PolynomialFeatures(degree)` biến $x$ thành $(x,x^2,\dots,x^d)$; `LinearRegression` (có sẵn hệ số chặn $b_0$) giải OLS.
- `np.polyfit(x, y, deg)` cũng dùng được, nhưng bậc 9 với 10 điểm có thể cảnh báo `RankWarning` do ma trận Vandermonde điều kiện xấu. Với pipeline ở trên thì ổn.
- Đừng dùng `x.reshape(-1, 1)` ở chỗ này rồi quên ở chỗ khác – sklearn đòi đầu vào 2 chiều.

---

### C.3. Câu 1 + 2: sinh D1, D2, D3, fit 9 mô hình, tính $E_{in}$ và $\hat E_{out}$

```python
def run_experiment(n, n_datasets=3):
    """
    Với mỗi D_k (k=1..n_datasets): sinh train n điểm + test n điểm,
    fit polynomial bậc 1..9, tính E_in (train) và E_out_hat (test).
    """
    results = []
    for k in range(1, n_datasets + 1):
        x_tr, y_tr = make_data(n)   # tập train của D_k
        x_te, y_te = make_data(n)   # tập test của D_k

        models, rows = {}, []
        for deg in DEGREES:
            m = fit_poly(x_tr, y_tr, deg)
            models[deg] = m
            rows.append({
                "Degree": deg,
                "E_in":  mse(m, x_tr, y_tr),
                "E_out": mse(m, x_te, y_te),     # chính là E_out_hat
            })

        results.append({
            "name": f"D{k}",
            "x_train": x_tr, "y_train": y_tr,
            "x_test":  x_te, "y_test":  y_te,
            "models": models,
            "table": pd.DataFrame(rows),
        })
    return results

def show_tables(results):
    for r in results:
        print(f"===== {r['name']} =====")
        display(r["table"].style.format({"E_in": "{:.5f}", "E_out": "{:.5f}"}).hide(axis="index"))
```

Chạy cho n = 10:

```python
res10 = run_experiment(10)
show_tables(res10)
```

Kết quả phải có dạng như slide 66 (cột `Degree`, `E_in`, `Ê_out`) – **một bảng cho mỗi D1, D2, D3**. Bạn có thể ghép thành một bảng rộng cho dễ so sánh:

```python
def combined_table(results):
    parts = [r["table"].set_index("Degree").add_prefix(r["name"] + "_") for r in results]
    return pd.concat(parts, axis=1)

combined_table(res10)
```

**Tự kiểm tra code:**

1. Cột `E_in` của mỗi bảng phải **không tăng** khi bậc tăng (có thể sai khác ~1e-12 do số học).
2. Với n = 10, `E_in` ở bậc 9 ≈ 0 (cỡ 1e-20 – 1e-10; hiển thị `0.00000`).
3. `E_out` ở bậc cao có thể **rất lớn** (xem C.9) – không phải lỗi code.

> Nếu giá trị quá lớn làm bảng khó đọc, dùng định dạng khoa học `"{:.3e}"` cho những ô đó hoặc thêm một bảng phụ.

---

### C.4. Câu 3: hình lớn gồm 9 hình nhỏ (như slide 68)

Mỗi hình nhỏ ứng với **một bậc** (1…9). Trong đó vẽ:

- đường xám đậm: hàm thật $f(x)=\sin(1+x^2)$;
- 3 đường màu: mô hình bậc đó được fit trên D1, D2, D3.

```python
def plot_overlay(results, n):
    """Hình 3x3: mỗi ô = 1 bậc; chồng đường fit của D1, D2, D3 (giống slide 68)."""
    colors = ["tab:blue", "tab:red", "tab:green"]
    fig, axes = plt.subplots(3, 3, figsize=(11, 11), sharex=True, sharey=True)
    for ax, deg in zip(axes.ravel(), DEGREES):
        ax.plot(X_PLOT, f(X_PLOT), color="lightgray", lw=4, label="f(x)")
        for r, c in zip(results, colors):
            y_hat = r["models"][deg].predict(X_PLOT.reshape(-1, 1))
            ax.plot(X_PLOT, y_hat, color=c, lw=1.5, label=r["name"])
        ax.set_ylim(0.7, 1.1)                 # cố định trục y như slide
        ax.set_title(f"degree {deg} polynomials")
    axes[0, 0].legend(fontsize=8, loc="lower right")
    fig.suptitle(f"Fits on D1, D2, D3  (n = {n})", fontsize=14)
    fig.tight_layout()
    plt.show()

plot_overlay(res10, 10)
```

Hình **từng bộ dữ liệu** (giống slide 65: có thêm điểm train/test) – nên có để minh họa overfitting, ít nhất cho D1:

```python
def plot_single(r, n):
    """Hình 3x3 cho 1 bộ dữ liệu: điểm train (o xanh), test (+ đỏ), đường fit (xanh)."""
    big = n > 20
    s, a = (8, 0.5) if big else (25, 1.0)
    fig, axes = plt.subplots(3, 3, figsize=(11, 11), sharex=True, sharey=True)
    for ax, deg in zip(axes.ravel(), DEGREES):
        ax.plot(X_PLOT, f(X_PLOT), color="lightgray", lw=4)
        ax.scatter(r["x_train"], r["y_train"], facecolors="none", edgecolors="blue", s=s, alpha=a)
        ax.scatter(r["x_test"],  r["y_test"],  marker="+", color="red", s=s, alpha=a)
        ax.plot(X_PLOT, r["models"][deg].predict(X_PLOT.reshape(-1, 1)), color="blue")
        row = r["table"].iloc[deg - 1]
        ax.set_title(f"degree {deg}\nEin={row.E_in:.5f}, Eout={row.E_out:.5f}", fontsize=9)
        ax.set_ylim(0.7, 1.1)
    fig.suptitle(f"{r['name']} (n = {n})", fontsize=14)
    fig.tight_layout()
    plt.show()

plot_single(res10[0], 10)
```

Hình tùy chọn giống slide 67 – đường cong $E_{in}$ và $\hat E_{out}$ theo bậc (dùng **log scale** vì $\hat E_{out}$ có thể chênh nhau hàng nghìn lần):

```python
def plot_error_curves(results, n):
    fig, axes = plt.subplots(1, len(results), figsize=(5 * len(results), 4), sharey=True)
    for ax, r in zip(np.atleast_1d(axes), results):
        t = r["table"]
        ax.plot(t.Degree, t.E_in,  "o-", color="blue", label="in-sample")
        ax.plot(t.Degree, t.E_out, "o-", color="red",  label="out-of-sample")
        ax.axhline(SIGMA**2, color="gray", ls="--", label=r"noise $\sigma^2$")
        ax.set_yscale("log"); ax.set_xlabel("Degree"); ax.set_title(f"{r['name']} (n={n})")
    np.atleast_1d(axes)[0].set_ylabel("MSE"); np.atleast_1d(axes)[0].legend()
    fig.tight_layout(); plt.show()

plot_error_curves(res10, 10)
```

_(E_in có thể bằng ~0 → trên log scale sẽ rơi xuống rất thấp hoặc bị cắt; nếu vướng, thêm `np.maximum(t.E_in, 1e-12)`.)_

---

### C.5. Câu 4: nhận xét bias/variance – nhìn gì, nói gì?

Chưa viết vội. Hãy trả lời các câu hỏi gợi ý sau **dựa trên hình và bảng của bạn**:

**(a) Mô hình bậc thấp (1, 2):**

- Đường fit của D1, D2, D3 có **gần nhau** không? (→ variance thấp?)
- Chúng có bắt được hình dạng "tăng rồi giảm" của $f$ không, hay **lệch cùng một kiểu** khỏi đường xám? (→ bias cao?)
- $E_{in}$ và $\hat E_{out}$ thế nào (cùng lớn, gần nhau)? (→ underfit)

**(b) Mô hình bậc trung bình (≈ 3–5):**

- Có bám sát $f$ không? Sự khác biệt giữa D1, D2, D3 còn lớn không?
- $\hat E_{out}$ ở bậc nào nhỏ nhất ở từng bộ dữ liệu? Có **giống nhau giữa các bộ** không? (thường không hoàn toàn – vì chỉ có 10 điểm, kết quả phụ thuộc may rủi của mẫu.)

**(c) Mô hình bậc cao (7–9):**

- Đường fit của D1, D2, D3 có **khác nhau rất nhiều** không (dao động, bay vọt ở biên $x\approx0$ và $x\approx1$)? (→ variance cao)
- $E_{in}\approx 0$ nhưng $\hat E_{out}$ ra sao? (→ overfit)

**(d) Quan sát tổng thể:**

- $E_{in}$ giảm theo bậc; $\hat E_{out}$ có dạng chữ U không?
- So sánh $\hat E_{out}$ với **sàn nhiễu $\sigma^2=0.0009$**.

**Định lượng (khuyến nghị):** với D1–D3 có thể ước lượng _thô_ bias² và variance trên lưới điểm, dùng chính các mô hình đã fit:

```python
def bias_variance_from_results(results):
    """Ước lượng THÔ bias^2 và variance từ chính các D_k đã có (chỉ 3 bộ => rất nhiễu)."""
    rows = []
    for deg in DEGREES:
        P = np.array([r["models"][deg].predict(X_PLOT.reshape(-1, 1)) for r in results])  # (3, G)
        h_bar = P.mean(axis=0)                       # average hypothesis (xấp xỉ bằng 3 mô hình)
        variance = ((P - h_bar) ** 2).mean()         # độ rời của các đường quanh h_bar
        bias2 = ((h_bar - f(X_PLOT)) ** 2).mean()    # độ lệch của h_bar so với f
        rows.append({"Degree": deg, "bias2": bias2, "variance": variance})
    return pd.DataFrame(rows)

bias_variance_from_results(res10)
```

Chỉ có 3 bộ dữ liệu nên con số này chỉ mang tính **minh họa** (đặc biệt $\bar h$ bị nhiễu và variance bị ước lượng thấp). Để có con số tin cậy, xem mục C.7.

**Khung nhận xét gợi ý** (bạn tự điền bằng quan sát thực tế, đừng chép nguyên):

> _Với n = 10, các mô hình bậc 1–2 cho đường fit gần như giống nhau giữa D1, D2, D3 (variance thấp) nhưng không bắt được hình dạng của $f$ (bias cao), $E_{in}$ và $\hat E_{out}$ đều tương đối lớn → underfit. Các mô hình bậc cao (≥ 7) khớp train rất tốt ($E_{in}\approx 0$) nhưng đường cong thay đổi mạnh giữa các bộ dữ liệu, $\hat E_{out}$ tăng vọt (… điền số…) → variance cao, overfit. Bậc … cho $\hat E_{out}$ nhỏ nhất ở D1/D2/D3 → cân bằng bias–variance tốt nhất. …_

---

### C.6. Câu 5: lặp lại với n = 100 và n = 1000

Vì đã gói gọn vào hàm, chỉ cần gọi lại. **Train và test cùng kích thước n**:

```python
res100 = run_experiment(100)
show_tables(res100)
plot_overlay(res100, 100)
plot_single(res100[0], 100)       # tùy chọn
plot_error_curves(res100, 100)    # tùy chọn
bias_variance_from_results(res100)

res1000 = run_experiment(1000)
show_tables(res1000)
plot_overlay(res1000, 1000)
plot_single(res1000[0], 1000)     # tùy chọn
plot_error_curves(res1000, 1000)  # tùy chọn
bias_variance_from_results(res1000)
```

Mỗi mức n cần có: **3 bảng, hình 3×3, và đoạn nhận xét bias/variance riêng** (Câu 4 lặp lại cho từng n).

Lưu ý:

- Thứ tự gọi `run_experiment(10)` → `(100)` → `(1000)` quyết định dữ liệu sinh ra (do dùng chung một seed). Hãy **giữ nguyên thứ tự** rồi chạy lại toàn bộ notebook để đảm bảo kết quả tái lập.
- Với n = 1000 các điểm scatter dày đặc: đã dùng `s` nhỏ và `alpha` thấp trong `plot_single`.
- Ở n = 100/1000, $\hat E_{out}$ của bậc cao _không còn bùng nổ_: hãy so sánh trực tiếp với n = 10.

---

### C.7. Bổ sung nên làm: định lượng bias² và variance bằng mô phỏng lặp (hỗ trợ Câu 6)

Câu 6 yêu cầu "sử dụng kết quả thực nghiệm và trực quan hóa" để trả lời. Với chỉ 3 bộ dữ liệu, nhận xét bằng mắt là chủ yếu. Để **có số liệu chắc chắn**, lặp quá trình "sinh dữ liệu → fit" nhiều lần (ví dụ 200 lần) rồi xấp xỉ đúng công thức phân rã ở B.6:

```python
def bias_variance_mc(n, n_rep=200, degrees=DEGREES):
    """
    Xấp xỉ Monte Carlo:  h_bar = trung bình các h^(D) trên n_rep bộ train (cỡ n);
    variance = E_x E_D[(h^(D)-h_bar)^2];  bias^2 = E_x[(h_bar - f)^2],
    với E_x xấp xỉ bằng trung bình trên lưới x đều trong [0,1].
    """
    G = X_PLOT.reshape(-1, 1)
    rows = []
    for deg in degrees:
        P = np.empty((n_rep, len(X_PLOT)))
        for r in range(n_rep):
            x, y = make_data(n)
            P[r] = fit_poly(x, y, deg).predict(G)
        h_bar = P.mean(axis=0)
        var   = ((P - h_bar) ** 2).mean()
        bias2 = ((h_bar - f(X_PLOT)) ** 2).mean()
        rows.append({"n": n, "Degree": deg, "bias2": bias2, "variance": var,
                     "bias2+var+noise": bias2 + var + SIGMA**2})
    return pd.DataFrame(rows)

bv = pd.concat([bias_variance_mc(n) for n in (10, 100, 1000)], ignore_index=True)
```

Vẽ so sánh theo n (log scale):

```python
fig, axes = plt.subplots(1, 2, figsize=(12, 4.5), sharex=True)
for n, c in zip((10, 100, 1000), ("tab:red", "tab:orange", "tab:blue")):
    d = bv[bv.n == n]
    axes[0].plot(d.Degree, d.bias2,    "o-", color=c, label=f"n={n}")
    axes[1].plot(d.Degree, d.variance, "o-", color=c, label=f"n={n}")
axes[0].set_title("Bias²");     axes[1].set_title("Variance")
for ax in axes:
    ax.set_yscale("log"); ax.set_xlabel("Degree (độ phức tạp)"); ax.legend()
plt.tight_layout(); plt.show()
```

Ghi chú:

- Phép đo này đã dùng seed ở đầu notebook nên vẫn tái lập được.
- Thời gian chạy khoảng vài giây đến vài chục giây.
- Với n = 10 và bậc ≥ 5, một vài lần fit "nổ" cực lớn làm cả $\bar h$ lẫn variance bị chi phối bởi vài ngoại lệ → số rất lớn và không ổn định. Đó là bản chất của overfitting nặng, đừng cố "sửa" bằng cách cắt dữ liệu; nếu cần, hãy ghi chú điều này trong nhận xét.

---

### C.8. Câu 6: hai câu hỏi cuối – cách lập luận

**Câu hỏi 1. Tăng kích thước tập train có thể giảm bias không?**
**Câu hỏi 2. Tăng kích thước tập train có thể giảm variance không?**

Cách trả lời tốt: **nêu kết luận → dẫn chứng từ hình → dẫn chứng từ số → giải thích bằng lý thuyết**.

**Những gì cần nhìn trong kết quả của bạn:**

1. _Hình 3×3 (slide 68-style) khi n tăng 10 → 100 → 1000_: Các đường D1, D2, D3 ở bậc cao có **chụm lại** không? Ở bậc 1–2 chúng có "tự uốn cong" theo $f$ không, hay vẫn là đường thẳng/parabol y như cũ?
2. _Bảng_: $\hat E_{out}$ của bậc cao thay đổi thế nào? $E_{in}$ và $\hat E_{out}$ có tiến lại gần nhau và tiến đến $\sigma^2=0.0009$ không? Bậc 1 và bậc 2 có hạ xuống sát $\sigma^2$ không?
3. _Bảng/đồ thị bias² và variance theo n (mục C.7)_: so sánh từng cột bậc 1, 2, 3, 9 giữa n = 10, 100, 1000.

**Kết quả điển hình trong lần chạy thử của mình** (cột bias²/variance từ mô phỏng 200 lần; số của bạn sẽ khác chút):

| Degree | bias² (n=10)     | bias² (n=100) | bias² (n=1000) | variance (n=100) | variance (n=1000) |
| ------ | ---------------- | ------------- | -------------- | ---------------- | ----------------- |
| 1      | ≈ 8.1e-4         | ≈ 8.1e-4      | ≈ 8.1e-4       | ≈ 3.5e-5         | ≈ 4e-6            |
| 2      | ≈ 4.2e-4         | ≈ 3.7e-4      | ≈ 3.7e-4       | ≈ 4.6e-5         | ≈ 5e-6            |
| 3      | ≈ 4e-5           | ≈ 7e-6        | ≈ 6e-6         | ≈ 3.8e-5         | ≈ 4e-6            |
| 9      | rất lớn (bất ổn) | ≈ 2e-6        | ≈ 0            | ≈ 2.5e-4         | ≈ 9e-6            |

Và ở n = 1000, $E_{in}$ và $\hat E_{out}$ của các bậc ≥ 3 đều ≈ 0.0009 (xấp xỉ $\sigma^2$).

**Từ đó rút ra (kiểm chứng lại bằng số của bạn rồi mới viết):**

- **Variance: CÓ giảm** khi tăng n. Với bậc cố định, variance giảm theo n (ví dụ từ n = 100 → 1000 giảm cỡ 10 lần); các đường fit của D1, D2, D3 chụm lại; mô hình bậc cao (bậc 9) từ chỗ "nổ" ở n = 10 trở nên ổn định ở n = 100/1000.
- **Bias: KHÔNG giảm theo cách đơn giản chỉ nhờ tăng n.** Bias² của bậc 1 và bậc 2 **gần như không đổi** khi n tăng từ 10 → 1000: đường thẳng vẫn là đường thẳng. Bias là hệ quả của **lớp mô hình quá đơn giản** (hypothesis class không chứa/gần $f$), nên muốn giảm bias phải **tăng độ phức tạp** (ví dụ lên bậc 3 – bias² giảm vài chục lần so với bậc 1) hoặc đổi lớp mô hình, không phải thêm dữ liệu.
  - _Lưu ý tinh tế:_ với mô hình linh hoạt, ở n nhỏ bias _ước lượng_ trông lớn một phần do $\bar h$ chưa ổn định (variance che lấp); khi n lớn thì ước lượng bias hội tụ về bias thật của lớp mô hình. Đây không phải là "dữ liệu làm giảm bias của lớp mô hình" mà là "dữ liệu giúp ta thấy đúng bias của nó".
- **Hệ quả thực tế:** khi n lớn, mô hình phức tạp (bậc cao) không còn bị phạt nặng vì variance, và chọn bậc phù hợp (≥ 3 ở bài này) cho $E_{out}$ sát sàn nhiễu $\sigma^2$. Mô hình quá đơn giản vẫn bị "kẹt" ở mức sai số cao hơn sàn nhiễu do bias.

Khớp với slide 54 và 70: _"variance tends to decrease as more learning points are available"_ và _"increasing the number of learning points cannot fix a hypothesis class that is too simple"_.

---

### C.9. Những hiện tượng "lạ" bạn có thể gặp (và vì sao không phải lỗi)

1. **$\hat E_{out}$ của bậc 9 ở n = 10 lên tới hàng nghìn, thậm chí hàng chục nghìn+**, trong khi slide chỉ là 0.00231.
   Lý do: đa thức bậc 9 nội suy 10 điểm có thể dao động cực mạnh ở khoảng trống giữa các điểm hoặc ở biên (hiện tượng Runge). Slide chỉ cho một lần mẫu "may mắn". Mỗi seed cho kết quả khác nhau. Đây chính là minh chứng của variance rất cao – hãy dùng nó trong nhận xét. Khi vẽ, giữ `ylim(0.7, 1.1)` để hình đọc được; khi in bảng, dùng định dạng khoa học nếu cần.
2. **$\hat E_{out}$ có thể nhỏ hơn $E_{in}$** ở vài ô (nhất là n = 10 hoặc bậc thấp): vì test set cũng chỉ có 10 điểm nên rất nhiễu. Không phải bug.
3. **Bậc tối ưu (nhỏ nhất $\hat E_{out}$) khác nhau giữa D1, D2, D3** khi n = 10; khi n = 1000 thì ổn định hơn nhiều.
4. **Với n = 100/1000, từ bậc ~3 trở lên các cột gần như không đổi** (≈ $\sigma^2$): đúng kỳ vọng vì $f$ trơn trên [0, 1] nên đa thức bậc ≥ 3 đã xấp xỉ rất tốt, phần còn lại chỉ là nhiễu.
5. **Cảnh báo numpy/sklearn** về điều kiện số khi bậc cao: có thể bỏ qua cho mục đích bài này (nên nhắc trong nhận xét).

---

### C.10. Checklist trước khi nộp

- [ ] Tên file đúng: `BT1_MSHV.ipynb` (thay MSHV bằng mã số học viên), **định dạng `.ipynb`**.
- [ ] Ngay sau `import numpy` (và `random`) có đúng đoạn `seed = MSHV` / `np.random.seed(seed)` / `random.seed(seed)`, **trước** mọi bước sinh dữ liệu.
- [ ] Nhiễu: độ lệch chuẩn 0.03 (không phải phương sai).
- [ ] D1, D2, D3 mỗi bộ có train 10 + test 10; x ~ U[0, 1].
- [ ] Bậc 1–9 cho từng bộ; có bảng $E_{in}$, $\hat E_{out}$ **cho cả D1, D2, D3** theo mẫu slide 66.
- [ ] Hình lớn **9 hình nhỏ trong 1 hình** theo mẫu slide 68 (mỗi ô một bậc, chồng D1–D3).
- [ ] Câu 4: nhận xét bias và variance (có dẫn chứng từ hình/bảng).
- [ ] Lặp lại đủ cho **n = 100 và n = 1000** (bảng + hình + nhận xét).
- [ ] Câu 6: trả lời **cả hai** câu hỏi, có dẫn chứng bằng số liệu/hình.
- [ ] Chạy lại từ đầu: **Kernel → Restart & Run All**, kiểm tra không lỗi, rồi **lưu** để file có đủ output.
- [ ] Nộp trước **11/10/2026** (sau ngày này bị trừ điểm dần; sau 18/10/2026 không nhận bài).

---

### Phụ lục: bảng tra nhanh ký hiệu

| Ký hiệu            | Ý nghĩa                                                | Trong bài                |
| ------------------ | ------------------------------------------------------ | ------------------------ |
| $f(x)$             | hàm thật, không nhiễu                                  | $\sin(1+x^2)$            |
| $\epsilon$         | nhiễu                                                  | $\mathcal N(0,\ 0.03^2)$ |
| $y$                | giá trị quan sát                                       | $f(x)+\epsilon$          |
| $\mathcal H_d$     | lớp đa thức bậc $d$                                    | $d=1,\dots,9$            |
| $h^{(\mathcal D)}$ | mô hình fit trên bộ dữ liệu $\mathcal D$               | đường fit của D1, D2, D3 |
| $\bar h$           | average hypothesis = trung bình các $h^{(\mathcal D)}$ | trung bình các đường fit |
| $E_{in}$           | MSE trên train                                         | cột `E_in`               |
| $\hat E_{out}$     | MSE trên test (ước lượng $E_{out}$)                    | cột `E_out`              |
| $\sigma^2$         | phương sai nhiễu = sàn sai số                          | 0.0009                   |
