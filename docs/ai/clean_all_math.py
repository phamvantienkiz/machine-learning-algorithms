# -*- coding: utf-8 -*-
import json
import re
import sys
from pathlib import Path

sys.stdout.reconfigure(encoding='utf-8')

DATA_DIR = Path("BT2_Gaussian-Naive_Bayes-LDA-QDA-classifiers/view/data")

def clean_file(fname, varname):
    fpath = DATA_DIR / fname
    content = fpath.read_text(encoding="utf-8")
    m = re.search(rf'window\.{varname}\s*=\s*(\[[\s\S]*\]);', content)
    data = json.loads(m.group(1))

    # Helper function to fix accidental nested $ inside $...$
    def fix_nested_dollars(text):
        if not text:
            return text
        # If text has patterns like `$\text{EVR}_k = \frac{$\lambda_k$}{\sum \lambda_j}$`
        # Notice `{$\lambda_k$}` or ` $\lambda_k$ ` inside a larger `$...$`
        # We can clean:
        res = text
        # Fix specific accidental patterns
        res = res.replace(r'{$\lambda_k$}', r'{\lambda_k}')
        res = res.replace(r'$\sum $\lambda_k$', r'$\sum \lambda_k$')
        res = res.replace(r'{f_k(x) $\pi_k$}', r'{f_k(x) \pi_k}')
        res = res.replace(r'{$\hat{\Sigma}_k$}', r'{\hat{\Sigma}_k}')
        res = res.replace(r'{$\hat{\mu}_k$}', r'{\hat{\mu}_k}')
        res = res.replace(r'{$\hat{\Sigma}$}', r'{\hat{\Sigma}}')
        res = res.replace(r'{$\hat{\sigma}_{kj}^2$}', r'{\hat{\sigma}_{kj}^2}')
        res = res.replace(r'|{$\Sigma_k$}|', r'|\Sigma_k|')
        res = res.replace(r'd_{{$\Sigma_k$}}^2', r'd_{\Sigma_k}^2')
        res = res.replace(r'($\mu_k$)', r'(\mu_k)')
        res = res.replace(r'(x - $\mu_k$)', r'(x - \mu_k)')
        res = res.replace(r'|{$\Sigma$}|', r'|\Sigma|')
        res = res.replace(r'd_{{$\Sigma$}}^2', r'd_{\Sigma}^2')
        res = res.replace(r'd_{{$W$}}^2', r'd_W^2')
        res = res.replace(r'rg\max', r'\arg\max')
        res = res.replace(r'\ end{bmatrix}', r'\end{bmatrix}')
        res = res.replace('\x0c', r'\f')
        res = res.replace('\a', 'a')
        return res

    def walk(obj):
        if isinstance(obj, str):
            return fix_nested_dollars(obj)
        elif isinstance(obj, dict):
            return {k: walk(v) for k, v in obj.items()}
        elif isinstance(obj, list):
            return [walk(i) for i in obj]
        return obj

    data = walk(data)

    # Specific slide 15 discriminant fixes:
    if fname == "discriminant-data.js":
        for s in data:
            if s['slide_number'] == 15:
                # Step 3 latex
                st3 = s['math_breakdown']['steps'][2]
                st3['latex'] = r"V = \frac{1}{n - 1} TSS = \frac{1}{n - 1} X^T X = \begin{bmatrix} s_1^2 & s_{12} & \dots & s_{1p} \\ s_{21} & s_2^2 & \dots & s_{2p} \\ \vdots & \vdots & \ddots & \vdots \\ s_{p1} & s_{p2} & \dots & s_p^2 \end{bmatrix}"
                # Lecturer voice
                s['lecturer_voice'] = "Chào các bạn! Slide 15 mở đầu góc nhìn hình học của Phân tích Phân biệt (Discriminant Analysis). Trước khi đi vào tách biệt từng nhóm, chúng ta phải đo lường được tổng độ phân tán của toàn bộ dữ liệu trong không gian $p$ chiều. Nếu dữ liệu đã được làm lệch tâm (Mean-centered, $g = \\mathbf{0}$), ma trận phân tán toàn cục chính là $TSS = X^T X$, và ma trận hiệp phương sai mẫu toàn cục là $V = \\frac{1}{n-1} X^T X$. Ma trận đối xứng cấp $p \\times p$ này chứa đựng toàn bộ thông tin về độ tản mát và mối tương quan giữa các biến số."

            if s['slide_number'] == 17:
                st1 = s['math_breakdown']['steps'][0]
                st1['explanation'] = "Mỗi lớp $k$ chiếm giữ một vùng lãnh thổ trong không gian $p$ chiều, được đặc trưng bởi tâm cụm $g_k = \\frac{1}{n_k}\\sum_{i=1}^{n_k} x_{ik}$ và ma trận hiệp phương sai nội bộ $W_k$."

    if fname == "classification-data.js":
        for s in data:
            if s['slide_number'] == 15:
                s['slow_learner_corner']['plain_explanation'] = "Hàm hợp lý $f_k(x)$ đo lường hình dáng đám mây dữ liệu của lớp $k$, còn $\\pi_k$ là quy mô dân số ban đầu của lớp đó. Mẫu số $\\sum f_j(x) \\pi_j$ là tổng toàn bộ xác suất của mọi lớp cộng lại, giúp chia tỉ lệ để các xác suất hậu nghiệm $P(y=k|x)$ có tổng bằng đúng 100%. Khi phân loại, ta chỉ cần chọn lớp nào có tích $f_k(x) \\pi_k$ lớn nhất (tức $\\arg\\max$)."

    new_content = f"window.{varname} = {json.dumps(data, ensure_ascii=False, indent=2)};"
    fpath.write_text(new_content, encoding="utf-8")
    print(f"Cleaned {fname}")

if __name__ == "__main__":
    clean_file("pca-data.js", "PCA_DATA")
    clean_file("classification-data.js", "CLASSIFICATION_DATA")
    clean_file("discriminant-data.js", "DISCRIMINANT_DATA")
