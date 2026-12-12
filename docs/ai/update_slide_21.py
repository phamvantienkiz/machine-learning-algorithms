# -*- coding: utf-8 -*-
import json
import re
import sys

sys.stdout.reconfigure(encoding='utf-8')

path = "BT2_Gaussian-Naive_Bayes-LDA-QDA-classifiers/view/data/discriminant-data.js"
content = open(path, "r", encoding="utf-8").read()

m = re.search(r'window\.DISCRIMINANT_DATA\s*=\s*(\[[\s\S]*\]);', content)
data = json.loads(m.group(1))

for item in data:
    if item['slide_number'] == 21:
        item['math_breakdown']['steps'] = [
            {
                "step_num": 1,
                "title": "Định nghĩa trọng tâm toàn thể qua toàn bộ n mẫu",
                "latex": r"g = \frac{1}{n} \sum_{i=1}^n x_i = \frac{1}{n} \mathbf{1}_n^T X \in \mathbb{R}^p",
                "explanation": "Vector trung bình của toàn bộ $n$ mẫu dữ liệu gộp chung trong không gian $p$ chiều, hoàn toàn bỏ qua nhãn lớp.",
                "method_used": "Vector trung bình toàn cục"
            },
            {
                "step_num": 2,
                "title": "Biểu diễn trọng tâm toàn thể qua các tâm nhóm (Bảo toàn khối tâm)",
                "latex": r"g = \frac{1}{n} \sum_{k=1}^K \sum_{i=1}^{n_k} x_{ik} = \sum_{k=1}^K \frac{n_k}{n} \left(\frac{1}{n_k} \sum_{i=1}^{n_k} x_{ik}\right) = \sum_{k=1}^K \frac{n_k}{n} g_k = \sum_{k=1}^K p_k g_k",
                "explanation": "Trọng tâm toàn thể $g$ không phải là trung bình số học đơn thuần của các $g_k$, mà là tổ hợp lồi có trọng số (weighted average) với trọng số là tỷ lệ kích thước nhóm $p_k = n_k / n$. Nhóm nào đông dân hơn sẽ kéo trọng tâm $g$ lệch về phía mình nhiều hơn!",
                "method_used": "Tổ hợp lồi / Khối tâm hệ chất điểm"
            },
            {
                "step_num": 3,
                "title": "Phép tịnh tiến gốc tọa độ (Mean-centering)",
                "latex": r"\tilde{x}_i = x_i - g \implies \tilde{g} = \frac{1}{n} \sum_{i=1}^n \tilde{x}_i = \frac{1}{n} \sum_{i=1}^n (x_i - g) = g - g = \mathbf{0} \in \mathbb{R}^p",
                "explanation": "Tịnh tiến toàn bộ đám mây dữ liệu để trọng tâm chung $g$ trùng khít với gốc tọa độ $\\mathbf{0}$. Khi đó tâm của các nhóm biến thành $\\tilde{g}_k = g_k - g$.",
                "method_used": "Biến đổi tịnh tiến afin"
            },
            {
                "step_num": 4,
                "title": "Biểu diễn ma trận tâm hóa toàn cục",
                "latex": r"\tilde{X} = X - \mathbf{1}_n g^T = \left(I_n - \frac{1}{n}\mathbf{1}_n\mathbf{1}_n^T\right) X = H_n X",
                "explanation": "Dưới dạng ma trận, phép trừ trọng tâm toàn thể tương đương với việc nhân ma trận dữ liệu gốc $X$ với ma trận tâm hóa trực giao (Centering matrix) $H_n$. Ma trận này có tính chất đối xứng và lũy đẳng: $H_n^T = H_n$ và $H_n^2 = H_n$.",
                "method_used": "Đại số ma trận tâm hóa trực giao"
            }
        ]
        break

new_js = f"window.DISCRIMINANT_DATA = {json.dumps(data, ensure_ascii=False, indent=2)};"
with open(path, "w", encoding="utf-8") as f:
    f.write(new_js)

print("Slide 21 updated successfully with 4 complete steps!")
