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
    if item['slide_number'] == 58:
        item['math_breakdown']['steps'] = [
            {
                "step_num": 1,
                "title": "Bảng tổng hợp đối chiếu 1-1 trên 6 tiêu chí học thuật",
                "latex": r"\begin{array}{|l|c|c|c|c|} \hline \textbf{Tiêu chí} & \textbf{QDA} & \textbf{LDA} & \textbf{CDA} & \textbf{Gaussian Naive Bayes} \\ \hline \textbf{Ma trận } \Sigma_k & \text{Riêng biệt đầy đủ } \Sigma_k & \textbf{Dùng chung } \Sigma & \textbf{Dùng chung } W & \textbf{Đường chéo riêng } \text{diag}(\sigma_{kj}^2) \\ \hline \textbf{Tiên nghiệm } \pi_k & \text{Tùy ý } (n_k/n) & \text{Tùy ý } (n_k/n) & \textbf{Bằng nhau } (1/K) & \text{Tùy ý } (n_k/n) \\ \hline \textbf{Biên quyết định} & \textbf{Bậc hai (Mặt cong)} & \textbf{Tuyến tính (Đường thẳng)} & \textbf{Tuyến tính (Đường thẳng)} & \textbf{Bậc hai (Trục song song)} \\ \hline \textbf{Số tham số cov} & K \times \frac{p(p+1)}{2} & \frac{p(p+1)}{2} & \frac{p(p+1)}{2} & K \times p \text{ (Rất ít)} \\ \hline \textbf{Bias - Variance} & \text{Low Bias, High Var} & \text{Higher Bias, Low Var} & \text{Higher Bias, Low Var} & \text{Medium Bias, Very Low Var} \\ \hline \textbf{Độ xoay elip} & \text{Tự do xoay nghiêng} & \text{Cùng xoay 1 hướng} & \text{Cùng xoay 1 hướng} & \textbf{Không xoay (Song song trục)} \\ \hline \end{array}",
                "explanation": "Bảng tóm tắt toàn bộ bản chất cấu trúc toán học của 4 mô hình trong một cái nhìn duy nhất.",
                "method_used": "Bảng đối chiếu tổng hợp 1-1"
            },
            {
                "step_num": 2,
                "title": "Bản chất toán học của Bias - Variance Trade-off",
                "latex": r"\mathbb{E}\left[(y - \hat{f}(x))^2\right] = \text{Bias}^2(\hat{f}(x)) + \text{Var}(\hat{f}(x)) + \sigma_\varepsilon^2",
                "explanation": "QDA có Bias rất thấp vì mô hình rất linh hoạt uốn cong theo từng đám mây, nhưng có Variance rất cao (dễ bị Overfitting nếu dữ liệu ít). LDA và GNB áp đặt giả định mạnh (cùng hình dạng hoặc độc lập các trục), làm tăng nhẹ Bias nhưng làm giảm cực lớn Variance (rất ổn định khi dữ liệu huấn luyện ít).",
                "method_used": "Phân rã sai số Bias-Variance"
            },
            {
                "step_num": 3,
                "title": "Cây quyết định chọn mô hình (Model Selection Rules)",
                "latex": r"\begin{cases} \text{Nếu } n \gg p^2 \text{ và các lớp có hình dạng phân tán khác biệt rõ}: & \textbf{Chọn QDA} \\ \text{Nếu } n \text{ vừa phải, các đám mây elip có xu hướng song song}: & \textbf{Chọn LDA} \\ \text{Nếu } p \gg n \text{ (số đặc trưng rất lớn, văn bản, gene)}: & \textbf{Chọn Gaussian Naive Bayes} \\ \text{Nếu dữ liệu cân bằng hoàn toàn } \pi_k = 1/K: & \textbf{LDA tương đương CDA} \end{cases}",
                "explanation": "Quy tắc thực chiến giúp kỹ sư dữ liệu và học viên chọn đúng thuật toán phù hợp nhất với điều kiện dữ liệu thực tế mà không cần mò mẫm thử sai vu vơ.",
                "method_used": "Nguyên lý lưỡi dao Occam (Occam's Razor)"
            },
            {
                "step_num": 4,
                "title": "Ba luận điểm vàng bắt buộc phải viết trong phần Nhận xét BT2",
                "latex": r"\text{Luận điểm 1: Hình dạng biên} \quad \longrightarrow \quad \text{Luận điểm 2: Con số Accuracy thực tế} \quad \longrightarrow \quad \text{Luận điểm 3: Bản chất Bias-Variance}",
                "explanation": "Khi viết nhận xét cuối notebook BT2, học viên cần trình bày mạch lạc theo đúng 3 luận điểm này để giảng viên thấy rõ bạn hiểu sâu sắc bản chất toán học chứ không chỉ chạy code lấy lệ.",
                "method_used": "Khung cấu trúc lập luận học thuật chuẩn mực"
            }
        ]
        break

new_js = f"window.DISCRIMINANT_DATA = {json.dumps(data, ensure_ascii=False, indent=2)};"
with open(path, "w", encoding="utf-8") as f:
    f.write(new_js)

print("Slide 58 updated successfully with 4 complete steps!")
