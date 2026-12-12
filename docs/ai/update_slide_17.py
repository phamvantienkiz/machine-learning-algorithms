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
    if item['slide_number'] == 17:
        item['math_breakdown']['steps'] = [
            {
                "step_num": 1,
                "title": "Đám mây điểm của từng lớp trong không gian Euclid",
                "latex": r"\mathcal{S}_k = \{x_{1k}, x_{2k}, \dots, x_{n_k, k}\} \subset \mathbb{R}^p",
                "explanation": "Mỗi lớp $k$ chiếm giữ một vùng lãnh thổ trong không gian $p$ chiều, được đặc trưng bởi tâm cụm $g_k = \frac{1}{n_k}\sum_{i=1}^{n_k} x_{ik}$ và ma trận hiệp phương sai nội bộ $W_k$.",
                "method_used": "Biểu diễn hình học cụm điểm"
            },
            {
                "step_num": 2,
                "title": "Hai lực cạnh tranh trong bài toán phân biệt",
                "latex": r"\text{Lực 1: Đẩy xa tâm } \|g_j - g_k\| \to \max \quad \text{và} \quad \text{Lực 2: Nén chặt nội bộ } \text{Var}(C_k) \to \min",
                "explanation": "Nếu chỉ đẩy xa tâm mà các cụm phình to khổng lồ thì chúng vẫn chồng lấn dẫm đạp lên nhau. Ngược lại, nếu các cụm co cụm nhỏ xíu mà tâm dính sát nhau thì cũng không phân biệt được. Mục tiêu phân loại lý tưởng đòi hỏi: Khoảng cách giữa các tâm càng xa càng tốt, đồng thời độ tản mát nội bộ từng cụm càng hẹp càng tốt!",
                "method_used": "Trực giác phân biệt lớp Fisher"
            },
            {
                "step_num": 3,
                "title": "Chiếu xuống đường thẳng chiếu w và Tỷ số tán xạ",
                "latex": r"z = w^T x \implies \text{Khoảng cách giữa 2 tâm chiếu: } (w^T g_1 - w^T g_2)^2 = w^T (g_1 - g_2)(g_1 - g_2)^T w = w^T B w",
                "explanation": "Khi ta chọn một hướng chiếu vector cột $w \in \mathbb{R}^p$, mỗi điểm $x$ được ánh xạ thành một số thực $z = w^T x$. Khi đó độ lệch giữa 2 tâm cụm sau khi chiếu chính là $w^T B w$, đại diện cho phương sai giữa các nhóm (Between-class variance).",
                "method_used": "Phép chiếu tuyến tính 1D"
            },
            {
                "step_num": 4,
                "title": "Phương sai nội bộ sau khi chiếu và Tỷ số Rayleigh",
                "latex": r"s_1^2 + s_2^2 = w^T W_1 w + w^T W_2 w = w^T W w \implies J(w) = \frac{w^T B w}{w^T W w}",
                "explanation": "Tổng phương sai nội bộ của 2 nhóm trên trục chiếu $w$ bằng $w^T W w$. Tỷ số Rayleigh $J(w)$ chính là thước đo tỉ lệ 'Độ tách biệt giữa các tâm' trên 'Độ nhòe nội bộ'. Hướng chiếu tối ưu $w^*$ là hướng làm cho $J(w)$ đạt cực đại tuyệt đối!",
                "method_used": "Tối ưu hóa tỷ số Rayleigh"
            }
        ]
        break

new_js = f"window.DISCRIMINANT_DATA = {json.dumps(data, ensure_ascii=False, indent=2)};"
with open(path, "w", encoding="utf-8") as f:
    f.write(new_js)

print("Slide 17 updated successfully with 4 complete steps!")
