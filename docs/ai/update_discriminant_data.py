import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

FILE_PATH = 'BT2_Gaussian-Naive_Bayes-LDA-QDA-classifiers/view/data/discriminant-data.js'

with open(FILE_PATH, 'r', encoding='utf-8') as f:
    raw_content = f.read()

prefix = raw_content[:raw_content.find('[')]
json_str = raw_content[raw_content.find('['):raw_content.rfind(']') + 1]
suffix = raw_content[raw_content.rfind(']') + 1:]

slides = json.loads(json_str)

disc_upgrades = {}

# =========================================================================
# GROUP A: SLIDES 15 - 24
# =========================================================================

disc_upgrades[15] = {
    "title": "Geometric Perspective - Ma Trận Phân Tán Toàn Cục TSS & Hiệp Phương Sai V",
    "category": "Biến đổi toán học",
    "lecturer_voice": "Chào các bạn! Slide 15 mở đầu góc nhìn hình học của Phân tích Phân biệt (Discriminant Analysis). Trước khi đi vào tách biệt từng nhóm, chúng ta phải đo lường được tổng độ phân tán của toàn bộ dữ liệu trong không gian p chiều. Nếu dữ liệu đã được làm lệch tâm (Mean-centered, g = 0), ma trận phân tán toàn cục chính là TSS = X^T X, và ma trận hiệp phương sai mẫu toàn cục là V = \\frac{1}{n-1} X^T X. Ma trận đối xứng cấp p x p này chứa đựng toàn bộ thông tin về độ tản mát và mối tương quan giữa các biến số.",
    "math_breakdown": {
        "has_math": True,
        "formula_name": "Ma trận Phân tán Toàn cục (TSS) & Ma trận Hiệp phương sai Toàn cục (V)",
        "original_form": "$TSS = \\sum_{i=1}^n (x_i - g)(x_i - g)^T = X^T X, \\quad V = \\frac{1}{n - 1} TSS = \\frac{1}{n - 1} X^T X$",
        "method": "Đại số tuyến tính ma trận đối xứng & Hiệu chỉnh mẫu số Bessel",
        "steps": [
            {
                "step_num": 1,
                "title": "Tổng bình phương phân tán toàn cục (TSS Matrix)",
                "latex": "TSS = \\sum_{i=1}^n (x_i - g)(x_i - g)^T \\in \\mathbb{R}^{p \\times p}",
                "explanation": "Với mỗi quan sát $x_i \\in \\mathbb{R}^p$ và vector trọng tâm toàn cục $g = \\frac{1}{n} \\sum x_i$, tích ngoài (Outer product) $(x_i - g)(x_i - g)^T$ tạo ra một ma trận cấp $p \\times p$. Lấy tổng qua tất cả $n$ quan sát ta thu được ma trận phân tán toàn cục TSS.",
                "method_used": "Tích ngoài của vector độ lệch tâm (Outer Product)"
            },
            {
                "step_num": 2,
                "title": "Rút gọn ma trận khi dữ liệu đã trừ trung bình (Mean-centering, g = 0)",
                "latex": "TSS = \\sum_{i=1}^n x_i x_i^T = \\begin{bmatrix} x_1 & x_2 & \\dots & x_n \\end{bmatrix} \\begin{bmatrix} x_1^T \\\\ x_2^T \\\\ \\vdots \\\\ x_n^T \\end{bmatrix} = X^T X",
                "explanation": "Khi dữ liệu đã được trừ trung bình ($g = \\mathbf{0}$), tổng các tích ngoài $x_i x_i^T$ chính bằng tích của ma trận chuyển vị $X^T$ (kích thước $p \\times n$) nhân với ma trận dữ liệu $X$ (kích thước $n \\times p$).",
                "method_used": "Đồng nhất đại số ma trận khối"
            },
            {
                "step_num": 3,
                "title": "Ma trận hiệp phương sai mẫu không chệch V (Sample Covariance Matrix)",
                "latex": "V = \\frac{1}{n - 1} TSS = \\frac{1}{n - 1} X^T X = \\begin{bmatrix} s_1^2 & s_{12} & \\dots & s_{1p} \\\\ s_{21} & s_2^2 & \\dots & s_{2p} \\\\ \\vdots & \\vdots & \\ddots & \\vdots \\\\ s_{p1} & s_{p2} & \\dots & s_p^2 \\ end{bmatrix}",
                "explanation": "Chia TSS cho bậc tự do $n - 1$ (hiệu chỉnh Bessel) để thu được ước lượng không chệch cho ma trận hiệp phương sai của tổng thể. Các phần tử trên đường chéo $s_j^2$ là phương sai của biến $j$; các phần tử ngoài đường chéo $s_{jl}$ là hiệp phương sai giữa biến $j$ và biến $l$.",
                "method_used": "Hiệu chỉnh bậc tự do Bessel (Bessel's Correction)"
            },
            {
                "step_num": 4,
                "title": "Tính chất đối xứng và nửa xác định dương",
                "latex": "V = V^T \\quad \\text{và} \\quad u^T V u = \\frac{1}{n-1} \\|Xu\\|^2 \\ge 0 \\quad (\\forall u \\in \\mathbb{R}^p)",
                "explanation": "Ma trận $V$ luôn là ma trận vuông đối xứng và nửa xác định dương. Nếu dữ liệu không bị suy biến (rank $X = p$), $V$ là xác định dương ($V \\succ 0$) và luôn khả nghịch ($V^{-1}$ tồn tại).",
                "method_used": "Tính chất cấu trúc ma trận hiệp phương sai"
            }
        ],
        "significance": "Đo lường toàn bộ độ tản mát không gian của tập dữ liệu khi chưa phân chia theo nhóm, làm cơ sở đối chiếu cho định lý phân rã phương sai."
    },
    "slow_learner_corner": {
        "analogy": "Hãy tưởng tượng bạn nhìn từ trên cao xuống một sân trường đang có 300 học sinh chạy nhảy lung tung. Bất kể học sinh thuộc lớp nào, bạn đo xem cả sân trường này rộng bao nhiêu, các học sinh tản mát theo chiều dài và chiều rộng ra sao. Đó chính là ma trận phân tán toàn cục TSS và hiệp phương sai V!",
        "plain_explanation": "TSS là tổng bình phương độ lệch của tất cả mọi người so với tâm của cả sân trường. Còn V là con số trung bình sau khi chia cho số người (trừ đi 1). V cho ta biết dữ liệu có xu hướng dẹt theo hướng nào trong không gian.",
        "faq": "Tại sao lại chia cho n - 1 mà không phải n? Trả lời: Do chúng ta đã dùng mất 1 bậc tự do để tính vector trung bình $g$. Chia cho $n - 1$ giúp ước lượng không bị 'non' (Unbiased estimator)."
    },
    "key_takeaways": [
        "Ma trận phân tán toàn cục: $TSS = X^T X$ (khi đã trừ trung bình).",
        "Ma trận hiệp phương sai toàn cục: $V = \\frac{1}{n - 1} X^T X$.",
        "Ma trận $V$ có kích thước $p \\times p$, đối xứng và nửa xác định dương."
    ]
}

disc_upgrades[16] = {
    "title": "Geometric Perspective - Ký Hiệu Phân Nhóm Đa Chiều",
    "category": "Khái niệm nền tảng",
    "lecturer_voice": "Chào các bạn! Slide 16 chuẩn hóa toàn bộ hệ thống ký hiệu phân nhóm cho bài toán phân loại đa lớp. Để không bao giờ bị rối loạn giữa hàng trăm công thức sau này, các bạn cần nắm vững 'Bảng từ điển ký hiệu 4 cột': Nhãn lớp k, số quan sát từng lớp n_k, vector mẫu x_{ik}, và giá trị trung bình từng thuộc tính trong từng lớp. Một khi ký hiệu đã sáng rõ, các biến đổi toán học sẽ tự động trôi chảy mượt mà!",
    "math_breakdown": {
        "has_math": True,
        "formula_name": "Hệ thống Ký hiệu Toán học Phân lớp Đa chiều",
        "original_form": "$k \\in \\{1, \\dots, K\\}, \\quad i = 1, \\dots, n_k, \\quad x_{ik} \\in \\mathbb{R}^p, \\quad n = \\sum_{k=1}^K n_k$",
        "method": "Quy chuẩn hóa ký hiệu toán học chỉ số kép (Double Indexing)",
        "steps": [
            {
                "step_num": 1,
                "title": "Chỉ số lớp và quy mô từng lớp",
                "latex": "C_k \\quad (k = 1, \\dots, K) \\quad \\text{với cỡ mẫu từng lớp là } n_k = |C_k|, \\quad \\sum_{k=1}^K n_k = n",
                "explanation": "Có $K$ lớp phân loại riêng biệt. Mỗi lớp $C_k$ có $n_k$ phần tử. Tổng số phần tử của tất cả $K$ lớp chính bằng tổng cỡ mẫu $n$.",
                "method_used": "Phân hoạch tập hợp chỉ số"
            },
            {
                "step_num": 2,
                "title": "Ký hiệu vector quan sát với chỉ số kép",
                "latex": "x_{ik} = \\begin{bmatrix} x_{i1k} \\\\ x_{i2k} \\\\ \\vdots \\\\ x_{ipk} \\end{bmatrix} \\in \\mathbb{R}^p \\quad (i = 1, \\dots, n_k)",
                "explanation": "$x_{ik}$ là vector $p$ chiều của cá thể thứ $i$ nằm trong lớp thứ $k$. Phần tử $x_{ijk}$ là giá trị của biến đặc trưng thứ $j$ của cá thể $i$ trong lớp $k$.",
                "method_used": "Vector hóa chỉ số kép"
            },
            {
                "step_num": 3,
                "title": "Trung bình từng biến trong từng lớp",
                "latex": "\\bar{x}_{jk} = \\frac{1}{n_k} \\sum_{i=1}^{n_k} x_{ijk} \\quad (j = 1, \\dots, p; \\quad k = 1, \\dots, K)",
                "explanation": "Giá trị trung bình của riêng thuộc tính thứ $j$ khi chỉ khảo sát nội bộ các cá thể thuộc lớp $k$.",
                "method_used": "Kỳ vọng mẫu theo lớp"
            }
        ],
        "significance": "Thiết lập khung tham chiếu toán học chặt chẽ, tránh mọi nhầm lẫn giữa việc lấy tổng nội bộ nhóm và lấy tổng toàn thể."
    },
    "slow_learner_corner": {
        "analogy": "Giống như việc đánh số học sinh trong trường: Bạn học sinh số $i$ của lớp $k$, đang xem điểm số của môn học thứ $j$. Ví dụ: Bạn học sinh số 5 của lớp 12A1 có điểm môn Toán là $x_{5, \\text{Toán}, 12A1}$.",
        "plain_explanation": "Ký hiệu chỉ số kép $x_{ik}$ giúp ta biết ngay điểm dữ liệu này thuộc về nhóm nào mà không cần phải tra cứu bảng nhãn phụ.",
        "faq": "Chỉ số $k$ chạy từ mấy đến mấy? Trả lời: $k$ chạy từ $1$ đến $K$. Trong bài tập BT2 có 3 lớp nên $K = 3$."
    },
    "key_takeaways": [
        "$K$: Tổng số lớp; $n_k$: Số mẫu của lớp $k$; $\\sum n_k = n$.",
        "$x_{ik} \\in \\mathbb{R}^p$: Vector quan sát thứ $i$ trong lớp $k$.",
        "$\\bar{x}_{jk}$: Giá trị trung bình của biến $j$ trong lớp $k$."
    ]
}

disc_upgrades[17] = {
    "title": "Geometric Perspective - Minh Họa Các Cụm Lớp C_k",
    "category": "Trực giác hình học",
    "lecturer_voice": "Chào các bạn! Slide 17 minh họa hình học của dữ liệu phân nhóm: Trong không gian đặc trưng p chiều, mỗi lớp C_k hình thành một đám mây điểm riêng. Mục tiêu tối thượng của Phân tích Phân biệt (Discriminant Analysis) là gì? Đó là tìm ra một phép chiếu hoặc một hàm toán học sao cho: Khoảng cách giữa các đám mây là XA NHAU NHẤT, trong khi kích thước nội bộ của từng đám mây là CO CỤM NHỎ GỌN NHẤT!",
    "math_breakdown": {
        "has_math": True,
        "formula_name": "Mô hình Hình học Đám mây Điểm & Nguyên lý Phân biệt Cốt lõi",
        "original_form": "\\max \\text{Separation between clusters} \\quad \\text{and} \\quad \\min \\text{Spread within clusters}",
        "method": "Hình học không gian đa chiều & Tỷ số Tín hiệu trên Nhiễu (SNR)",
        "steps": [
            {
                "step_num": 1,
                "title": "Đám mây điểm của từng lớp trong không gian Euclid",
                "latex": "\\mathcal{S}_k = \\{x_{1k}, x_{2k}, \\dots, x_{n_k, k}\\} \\subset \\mathbb{R}^p",
                "explanation": "Mỗi lớp $k$ chiếm giữ một vùng lãnh thổ trong không gian $p$ chiều, được đặc trưng bởi tâm cụm $g_k$ và ma trận hiệp phương sai nội bộ $W_k$.",
                "method_used": "Biểu diễn hình học cụm điểm"
            },
            {
                "step_num": 2,
                "title": "Hai lực cạnh tranh trong bài toán phân biệt",
                "latex": "\\text{Lực 1: Đẩy xa các tâm } \\|g_j - g_k\\| \\to \\max \\quad \\text{và} \\quad \\text{Lực 2: Nén chặt nội bộ } \\text{Var}(C_k) \\to \\min",
                "explanation": "Nếu chỉ đẩy xa tâm mà các cụm phình to khổng lồ thì chúng vẫn dẫm đạp lên nhau. Ngược lại, nếu các cụm co cụm nhỏ xíu mà tâm dính sát nhau thì cũng không phân biệt được. Ta phải dung hòa cả hai!",
                "method_used": "Tối ưu hóa đa mục tiêu Fisher"
            }
        ],
        "significance": "Định hình trực giác hình học cho toàn bộ giải thuật Fisher LDA và Canonical Discriminant Analysis (CDA)."
    },
    "slow_learner_corner": {
        "analogy": "Hãy tưởng tượng bạn đang chụp ảnh 3 đàn chim đang bay trên bầu trời: Đàn bồ câu trắng, đàn quạ đen, và đàn én nâu. Bạn muốn chọn góc chụp sao cho 3 đàn chim tách rời nhau ra 3 góc bức ảnh, và các con chim trong cùng đàn bay sát rạt vào nhau. Khi đó ai xem ảnh cũng phân biệt được ngay đâu là đàn nào!",
        "plain_explanation": "Phân tích phân biệt làm hai nhiệm vụ cùng lúc: (1) Kéo tâm các nhóm ra càng xa nhau càng tốt; (2) Ép các điểm trong cùng nhóm ôm chặt lấy tâm của nó. Càng làm tốt hai việc này, tỷ lệ đoán đúng càng tiến gần 100%.",
        "faq": "Nếu hai đám mây chồng lấn lên nhau thì sao? Trả lời: Trong thực tế, các lớp hầu như luôn có phần chồng lấn. Mục tiêu của ta là tìm hướng chiếu sao cho diện tích vùng chồng lấn này là nhỏ nhất có thể."
    },
    "key_takeaways": [
        "Mỗi lớp tạo thành một đám mây điểm có tâm $g_k$ và hình dạng riêng.",
        "Nguyên lý Fisher: Cực đại hóa khoảng cách giữa các nhóm, cực tiểu hóa độ tản mát nội bộ nhóm."
    ]
}

disc_upgrades[18] = {
    "title": "Geometric Perspective - Trọng Tâm Riêng Của Từng Lớp g_k",
    "category": "Biến đổi toán học",
    "lecturer_voice": "Chào các bạn! Slide 18 định nghĩa đại lượng hình học quan trọng bậc nhất của từng nhóm: Vector Trọng tâm Lớp (Class Centroid), ký hiệu là g_k. Đây là điểm trung tâm đại diện cho toàn bộ lớp k. Chúng ta cũng sẽ thiết lập mối liên hệ giữa các trọng tâm riêng g_k và trọng tâm toàn thể g thông qua công thức bình quân gia quyền theo cỡ mẫu n_k.",
    "math_breakdown": {
        "has_math": True,
        "formula_name": "Vector Trọng tâm Lớp (Class Centroid) & Trọng tâm Toàn cục (Global Centroid)",
        "original_form": "$g_k = \\frac{1}{n_k} \\sum_{i=1}^{n_k} x_{ik} \\in \\mathbb{R}^p, \\quad g = \\frac{1}{n} \\sum_{k=1}^K n_k g_k$",
        "method": "Kỳ vọng mẫu nhiều chiều & Bình quân gia quyền (Weighted Average)",
        "steps": [
            {
                "step_num": 1,
                "title": "Công thức tính trọng tâm lớp k",
                "latex": "g_k = \\begin{bmatrix} \\bar{x}_{1k} \\\\ \\bar{x}_{2k} \\\\ \\vdots \\\\ \\bar{x}_{pk} \\end{bmatrix} = \\frac{1}{n_k} \\sum_{i=1}^{n_k} x_{ik} = \\frac{1}{n_k} \\sum_{i=1}^{n_k} \\begin{bmatrix} x_{i1k} \\\\ x_{i2k} \\\\ \\vdots \\\\ x_{ipk} \\end{bmatrix} \\in \\mathbb{R}^p",
                "explanation": "Trọng tâm lớp $g_k$ là một vector $p$ chiều, trong đó mỗi tọa độ là trung bình cộng của biến tương ứng qua tất cả $n_k$ cá thể của lớp $k$.",
                "method_used": "Vector trung bình mẫu theo lớp"
            },
            {
                "step_num": 2,
                "title": "Mối liên hệ giữa các g_k và trọng tâm toàn thể g",
                "latex": "g = \\frac{1}{n} \\sum_{i=1}^n x_i = \\frac{1}{n} \\sum_{k=1}^K \\sum_{i=1}^{n_k} x_{ik} = \\frac{1}{n} \\sum_{k=1}^K \\left( n_k \\frac{1}{n_k} \\sum_{i=1}^{n_k} x_{ik} \\right) = \\sum_{k=1}^K \\frac{n_k}{n} g_k",
                "explanation": "Trọng tâm toàn cục $g$ chính là bình quân gia quyền của các trọng tâm lớp $g_k$, với trọng số là tỷ lệ phần trăm mẫu $n_k / n$ của từng lớp!",
                "method_used": "Bình quân gia quyền trung bình khối"
            },
            {
                "step_num": 3,
                "title": "Ý nghĩa vị trí cân bằng mô-men lực",
                "latex": "\\sum_{k=1}^K n_k (g_k - g) = \\sum_{k=1}^K n_k g_k - \\left( \\sum_{k=1}^K n_k \\right) g = n g - n g = \\mathbf{0}",
                "explanation": "Tổng các vector độ lệch từ trọng tâm lớp tới trọng tâm toàn cục (có nhân với trọng số $n_k$) luôn triệt tiêu đúng bằng vector 0! Đây là vị trí cân bằng trọng lực hoàn hảo.",
                "method_used": "Cân bằng mô-men quán tính"
            }
        ],
        "significance": "Xác lập tọa độ của các tâm cụm $g_k$. Khoảng cách giữa các $g_k$ chính là thước đo mức độ tách rời giữa các lớp."
    },
    "slow_learner_corner": {
        "analogy": "Nếu xem mỗi lớp như một ngôi làng có $n_k$ người dân sinh sống, thì $g_k$ chính là Nhà văn hóa nằm ở vị trí trung tâm của ngôi làng đó. Còn $g$ là Tòa thị chính trung tâm của cả huyện. Tổng khoảng cách có nhân dân số từ các Nhà văn hóa về Tòa thị chính luôn tự triệt tiêu lẫn nhau.",
        "plain_explanation": "Vector $g_k$ gom toàn bộ thông tin vị trí của lớp $k$ vào một điểm duy nhất. Trong notebook BT2, $g_k$ chính là biến `mu_c = np.mean(X[y == c], axis=0)`.",
        "faq": "Có bao nhiêu vector $g_k$? Trả lời: Có đúng $K$ vector trọng tâm. Với bài toán Iris hay BT2 có 3 lớp, ta có 3 vector: $g_1, g_2, g_3$."
    },
    "key_takeaways": [
        "Trọng tâm lớp: $g_k = \\frac{1}{n_k} \\sum x_{ik} \\in \\mathbb{R}^p$.",
        "Trọng tâm toàn thể: $g = \\sum_{k=1}^K \\frac{n_k}{n} g_k$.",
        "Tổng độ lệch gia quyền bằng 0: $\\sum n_k (g_k - g) = \\mathbf{0}$."
    ]
}

disc_upgrades[19] = {
    "title": "Geometric Perspective - Ma Trận Phân Tán Nội Bộ Lớp CSS_k & Hiệp Phương Sai W_k",
    "category": "Biến đổi toán học",
    "lecturer_voice": "Chào các bạn! Slide 19 đi sâu vào nội bộ từng nhóm: Mỗi lớp k có độ tản mát và hình dạng elip riêng biệt. Để mô tả điều này, ta định nghĩa ma trận phân tán nội bộ lớp CSS_k (Class Sum of Squares) và ma trận hiệp phương sai mẫu nội bộ lớp W_k. Đây chính là 'dấu vân tay' hình học của riêng lớp k, phản ánh phương sai từng thuộc tính và mối liên kết giữa các thuộc tính trong nội bộ nhóm đó.",
    "math_breakdown": {
        "has_math": True,
        "formula_name": "Ma trận Phân tán Nội bộ Lớp (CSS_k) & Ma trận Hiệp phương sai Lớp (W_k)",
        "original_form": "$CSS_k = \\sum_{i=1}^{n_k} (x_{ik} - g_k)(x_{ik} - g_k)^T, \\quad W_k = \\frac{1}{n_k - 1} CSS_k$",
        "method": "Hiệp phương sai mẫu nội bộ nhóm & Biểu diễn ma trận dữ liệu làm lệch tâm",
        "steps": [
            {
                "step_num": 1,
                "title": "Ma trận phân tán nội bộ lớp k (CSS_k Matrix)",
                "latex": "CSS_k = \\sum_{i=1}^{n_k} (x_{ik} - g_k)(x_{ik} - g_k)^T \\in \\mathbb{R}^{p \\times p}",
                "explanation": "Đo tổng bình phương độ lệch của các cá thể trong lớp $k$ so với chính trọng tâm $g_k$ của lớp đó. Đây là ma trận vuông đối xứng cấp $p \\times p$.",
                "method_used": "Tổng tích ngoài độ lệch nội bộ"
            },
            {
                "step_num": 2,
                "title": "Biểu diễn CSS_k qua ma trận dữ liệu lớp đã trừ tâm X_k",
                "latex": "X_k = \\begin{bmatrix} (x_{1k} - g_k)^T \\\\ (x_{2k} - g_k)^T \\\\ \\vdots \\\\ (x_{n_k, k} - g_k)^T \\end{bmatrix} \\in \\mathbb{R}^{n_k \\times p} \\implies CSS_k = X_k^T X_k",
                "explanation": "Nếu gọi $X_k$ là ma trận dữ liệu của riêng lớp $k$ đã được trừ đi tâm $g_k$, thì $CSS_k$ chính bằng $X_k^T X_k$.",
                "method_used": "Đại số ma trận tích chuyển vị"
            },
            {
                "step_num": 3,
                "title": "Ma trận hiệp phương sai mẫu của lớp k (W_k Matrix)",
                "latex": "W_k = \\frac{1}{n_k - 1} CSS_k = \\frac{1}{n_k - 1} X_k^T X_k \\in \\mathbb{R}^{p \\times p}",
                "explanation": "Chia cho bậc tự do $n_k - 1$ để thu được ma trận hiệp phương sai mẫu không chệch của lớp $k$. Trong bài tập BT2, $W_k$ chính là $\\hat{\\Sigma}_k$ được tính bằng `np.cov(X[y == c], rowvar=False)` trong thuật toán QDA!",
                "method_used": "Ước lượng không chệch hiệp phương sai lớp"
            }
        ],
        "significance": "Mỗi $W_k$ quyết định hình dạng elip của từng lớp: Các trục của elip hướng theo vector riêng của $W_k$, và độ phình của elip tỷ lệ với căn bậc hai của các trị riêng của $W_k$."
    },
    "slow_learner_corner": {
        "analogy": "Mỗi ngôi làng có một đặc điểm địa hình riêng: Ngôi làng thứ nhất trải dài theo bờ sông (W_1 bị dẹt dài ngang); ngôi làng thứ hai hình tròn bao quanh hồ nước (W_2 tròn vo); ngôi làng thứ ba nằm thoai thoải bên sườn núi (W_3 bị xoay nghiêng 45 độ). Ma trận W_k chính là tấm bản đồ địa hình vẽ nên hình dạng riêng biệt của từng ngôi làng đó!",
        "plain_explanation": "CSS_k là tổng thô, còn W_k là hiệp phương sai trung bình của lớp k. Nếu một thuật toán cho phép mỗi lớp có một ma trận W_k riêng biệt, thuật toán đó chính là QDA (Quadratic Discriminant Analysis).",
        "faq": "Điều gì xảy ra nếu một lớp có số mẫu quá ít ($n_k < p$)? Trả lời: Ma trận $W_k$ sẽ bị suy biến (Singular), không thể đảo nghịch ma trận ($W_k^{-1}$ không tồn tại). Khi đó QDA bị sụp đổ hoàn toàn!"
    },
    "key_takeaways": [
        "Phân tán nội bộ lớp: $CSS_k = X_k^T X_k$.",
        "Hiệp phương sai nội bộ lớp: $W_k = \\frac{1}{n_k - 1} CSS_k$.",
        "$W_k$ là nền tảng cốt lõi của mô hình QDA trong bài tập BT2."
    ]
}

disc_upgrades[20] = {
    "title": "Geometric Perspective - Ma Trận Phân Tán Nội Bộ Gộp WSS & Ma Trận W (Within-class)",
    "category": "Biến đổi toán học",
    "lecturer_voice": "Chào các bạn! Slide 20 đưa ra một trong những khái niệm nền tảng nhất của Fisher LDA và CDA: Ma trận Hiệp phương sai Nội bộ Gộp (Pooled Within-Class Covariance Matrix), ký hiệu là W. Thay vì để mỗi lớp dùng một ma trận W_k riêng lẻ, giải thuật LDA gom tất cả các ma trận phân tán CSS_k lại thành WSS, rồi chia cho bậc tự do để tạo ra một ma trận W 'dùng chung' cho toàn thể các nhóm!",
    "math_breakdown": {
        "has_math": True,
        "formula_name": "Ma trận Phân tán Gộp (WSS) & Ma trận Hiệp phương sai Dùng chung (W)",
        "original_form": "$WSS = \\sum_{k=1}^K CSS_k, \\quad W = \\frac{1}{n - K} WSS = \\sum_{k=1}^K \\frac{n_k - 1}{n - K} W_k$",
        "method": "Gộp phân tán đa lớp (Pooling) & Bình quân gia quyền theo bậc tự do",
        "steps": [
            {
                "step_num": 1,
                "title": "Tổng bình phương nội bộ gộp WSS (Within Sum of Squares)",
                "latex": "WSS = \\sum_{k=1}^K CSS_k = \\sum_{k=1}^K \\sum_{i=1}^{n_k} (x_{ik} - g_k)(x_{ik} - g_k)^T \\in \\mathbb{R}^{p \\times p}",
                "explanation": "Cộng dồn tất cả các ma trận phân tán của từng lớp lại. $WSS$ đo tổng mức độ tản mát nội bộ của tất cả các điểm dữ liệu so với tâm của chính nhóm mình.",
                "method_used": "Cộng gộp ma trận phân tán"
            },
            {
                "step_num": 2,
                "title": "Xác định bậc tự do của WSS",
                "latex": "\\text{df}(WSS) = \\sum_{k=1}^K (n_k - 1) = \\left( \\sum_{k=1}^K n_k \\right) - K = n - K",
                "explanation": "Vì ta phải ước lượng $K$ vector trọng tâm $g_1, \\dots, g_K$ cho $K$ lớp, ta mất đi đúng $K$ bậc tự do. Do đó số bậc tự do còn lại là $n - K$.",
                "method_used": "Phân tích bậc tự do đa nhóm"
            },
            {
                "step_num": 3,
                "title": "Ma trận hiệp phương sai gộp W (Pooled Within Covariance)",
                "latex": "W = \\frac{1}{n - K} WSS = \\sum_{k=1}^K \\frac{n_k - 1}{n - K} W_k \\in \\mathbb{R}^{p \\times p}",
                "explanation": "Ma trận $W$ thực chất là bình quân gia quyền của các ma trận hiệp phương sai riêng $W_k$, với trọng số là tỷ lệ bậc tự do $(n_k - 1)/(n - K)$.",
                "method_used": "Bình quân gia quyền ma trận hiệp phương sai"
            },
            {
                "step_num": 4,
                "title": "Dạng chuẩn hóa theo cỡ mẫu n - 1 (Trong giáo trình thống kê)",
                "latex": "W = \\frac{1}{n - 1} WSS = \\sum_{k=1}^K \\frac{n_k - 1}{n - 1} W_k",
                "explanation": "Trong nhiều giáo trình thống kê (như Gaston Sanchez & Ethan Marzban), mẫu số $n - 1$ được sử dụng đồng bộ với $V = \\frac{1}{n-1} TSS$ để định lý phân rã $V = B + W$ đạt tính đối xứng hoàn hảo.",
                "method_used": "Chuẩn hóa đồng bộ mẫu số phân rã"
            }
        ],
        "significance": "Trở thành thước đo độ tản mát nội bộ dùng chung cho toàn bộ giải thuật LDA và CDA. Nó giả định rằng các lớp có thể khác nhau về vị trí tâm $g_k$, nhưng có chung một hình dạng biến thiên $W$."
    },
    "slow_learner_corner": {
        "analogy": "Thay vì mỗi học sinh mặc một bộ quần áo với kích cỡ và màu sắc tự do (QDA), nhà trường may một bộ đồng phục chuẩn (LDA): Tất cả các lớp đều mặc chung một bộ đồng phục hình dáng elip $W$. Dù các lớp đứng ở các vị trí khác nhau trong sân trường, nhưng hình dáng và hướng xoay của các đám mây học sinh được xem là giống hệt nhau!",
        "plain_explanation": "Dùng chung ma trận W giúp giảm số lượng tham số cần ước lượng đi rất nhiều: Thay vì phải tính $K$ ma trận riêng (rất dễ bị sai lệch nếu một lớp có ít dữ liệu), ta chỉ cần tính duy nhất 1 ma trận $W$ bằng cách lấy trung bình cộng tất cả các lớp lại.",
        "faq": "Tại sao gọi là 'Within-class'? Trả lời: 'Within' nghĩa là 'bên trong'. Nó chỉ đo sự biến thiên của các điểm dữ liệu bên trong nội bộ từng nhóm so với tâm của nhóm đó, hoàn toàn không đo khoảng cách giữa nhóm này sang nhóm kia."
    },
    "key_takeaways": [
        "Tổng phân tán nội bộ: $WSS = \\sum CSS_k$.",
        "Hiệp phương sai nội bộ dùng chung: $W = \\frac{1}{n - K} WSS$ (hoặc $\\frac{1}{n-1} WSS$).",
        "Giả định cốt lõi của LDA: Tất cả các lớp dùng chung một ma trận hiệp phương sai $W$."
    ]
}

disc_upgrades[21] = {
    "title": "Geometric Perspective - Trọng Tâm Toàn Cục g",
    "category": "Khái niệm nền tảng",
    "lecturer_voice": "Chào các bạn! Slide 21 một lần nữa nhấn mạnh vai trò của Trọng tâm Toàn cục g (Global Centroid). Trọng tâm g là gốc quy chiếu tuyệt đối của toàn bộ bài toán: Khi dữ liệu được tịnh tiến đưa g về gốc tọa độ O, mọi phép đo khoảng cách từ các điểm tới tâm trở thành khoảng cách từ điểm tới gốc tọa độ, đơn giản hóa toàn bộ các công thức đại số sau này.",
    "math_breakdown": {
        "has_math": True,
        "formula_name": "Trọng tâm Toàn cục (Global Centroid) & Phép Tịnh tiến Gốc Tọa độ",
        "original_form": "$g = \\frac{1}{n} \\sum_{i=1}^n x_i = \\sum_{k=1}^K \\frac{n_k}{n} g_k$",
        "method": "Tịnh tiến không gian vector (Translation) & Trọng tâm hệ chất điểm",
        "steps": [
            {
                "step_num": 1,
                "title": "Định nghĩa trọng tâm toàn thể qua toàn bộ n mẫu",
                "latex": "g = \\frac{1}{n} \\sum_{i=1}^n x_i = \\frac{1}{n} \\mathbf{1}_n^T X \\in \\mathbb{R}^p",
                "explanation": "Vector trung bình của toàn bộ $n$ mẫu dữ liệu gộp chung, hoàn toàn bỏ qua nhãn lớp.",
                "method_used": "Vector trung bình toàn cục"
            },
            {
                "step_num": 2,
                "title": "Phép tịnh tiến gốc tọa độ (Mean-centering)",
                "latex": "\\tilde{x}_i = x_i - g \\implies \\tilde{g} = \\frac{1}{n} \\sum_{i=1}^n \\tilde{x}_i = \\mathbf{0} \\in \\mathbb{R}^p",
                "explanation": "Tịnh tiến toàn bộ đám mây dữ liệu để trọng tâm $g$ trùng khít với gốc tọa độ $\\mathbf{0}$.",
                "method_used": "Biến đổi tịnh tiến afin"
            }
        ],
        "significance": "Đảm bảo tính bất biến tịnh tiến: Mọi thuật toán phân biệt không bị phụ thuộc vào việc hệ tọa độ ban đầu được đặt ở đâu."
    },
    "slow_learner_corner": {
        "analogy": "Giống như việc bạn đặt quả cân lên bàn cân: Đầu tiên bạn phải bấm nút 'TARE' (về số 0) để trừ đi khối lượng của chiếc đĩa cân. Trọng tâm $g$ chính là khối lượng đĩa cân đó; đưa $g$ về 0 giúp các phép cân đo sau này chỉ phản ánh đúng trọng lượng của đồ vật.",
        "plain_explanation": "Đưa tâm dữ liệu về gốc tọa độ O giúp các công thức ma trận trở nên cực kỳ gọn gàng, không bị dính các số hạng hằng số phụ.",
        "faq": "Nếu các lớp có số mẫu bằng nhau ($n_1 = n_2 = \\dots = n_K$) thì sao? Trả lời: Khi đó $g$ đơn giản là trung bình số học thuần túy của các tâm nhóm: $g = \\frac{1}{K} \\sum_{k=1}^K g_k$."
    },
    "key_takeaways": [
        "Trọng tâm toàn thể: $g = \\sum \\frac{n_k}{n} g_k$.",
        "Mean-centering đưa $g$ về gốc tọa độ $\\mathbf{0}$."
    ]
}

disc_upgrades[22] = {
    "title": "Geometric Perspective - Ma Trận Phân Tán Giữa Các Nhóm BSS & Ma Trận B",
    "category": "Biến đổi toán học",
    "lecturer_voice": "Chào các bạn! Slide 22 định nghĩa đại lượng đối trọng với W: Ma trận Phân tán Giữa các Nhóm (Between Sum of Squares matrix - BSS) và Ma trận Hiệp phương sai Giữa các Nhóm B. Trong khi ma trận W đo độ co cụm nội bộ, thì ma trận B đo khoảng cách tách biệt giữa các tâm nhóm g_k với nhau. Mục tiêu của Fisher là làm cho ma trận B này càng lớn càng tốt!",
    "math_breakdown": {
        "has_math": True,
        "formula_name": "Ma trận Phân tán Giữa các Lớp (BSS) & Giới hạn Hạng (Rank) K - 1",
        "original_form": "$BSS = \\sum_{k=1}^K n_k (g_k - g)(g_k - g)^T, \\quad B = \\frac{1}{n - 1} BSS$",
        "method": "Tích ngoài độ lệch trọng tâm & Định lý Hạng ma trận (Matrix Rank Theorem)",
        "steps": [
            {
                "step_num": 1,
                "title": "Ma trận phân tán giữa các lớp (BSS Matrix)",
                "latex": "BSS = \\sum_{k=1}^K n_k (g_k - g)(g_k - g)^T \\in \\mathbb{R}^{p \\times p}",
                "explanation": "Đo độ lệch của từng trọng tâm nhóm $g_k$ so với trọng tâm toàn thể $g$. Mỗi tích ngoài $(g_k - g)(g_k - g)^T$ là một ma trận hạng 1 có trọng số là cỡ mẫu $n_k$.",
                "method_used": "Tổng tích ngoài độ lệch trọng tâm nhóm"
            },
            {
                "step_num": 2,
                "title": "Ma trận hiệp phương sai giữa các nhóm B (Between Covariance)",
                "latex": "B = \\frac{1}{n - 1} BSS = \\sum_{k=1}^K \\frac{n_k}{n - 1} (g_k - g)(g_k - g)^T \\in \\mathbb{R}^{p \\times p}",
                "explanation": "Chia cho bậc tự do $n - 1$ để đồng bộ thứ nguyên với ma trận hiệp phương sai toàn thể $V$.",
                "method_used": "Chuẩn hóa ma trận hiệp phương sai giữa nhóm"
            },
            {
                "step_num": 3,
                "title": "Định lý then chốt về Giới hạn Hạng (Rank) của ma trận B",
                "latex": "\\text{rank}(BSS) = \\text{rank}(B) \\le \\min(p, K - 1)",
                "explanation": "Một kết quả toán học vô cùng sâu sắc: Vì có $K$ vector trọng tâm $g_k$ nhưng chúng bị ràng buộc bởi đẳng thức $\\sum n_k (g_k - g) = \\mathbf{0}$, hệ vector $\{g_k - g\}$ chỉ có tối đa $K - 1$ vector độc lập tuyến tính! Do đó hạng của $B$ KHÔNG BAO GIỜ VƯỢT QUÁ $K - 1$.",
                "method_used": "Định lý số chiều không gian con sinh bởi K điểm"
            },
            {
                "step_num": 4,
                "title": "Hệ quả đối với số trục phân biệt tối đa",
                "latex": "\\text{Số trục chiếu phân biệt tối đa} = \\min(p, K - 1)",
                "explanation": "Ví dụ: Dù dữ liệu có $p = 1000$ thuộc tính (như gen sinh học), nhưng nếu chỉ có $K = 3$ lớp, ma trận $B$ có hạng tối đa là $3 - 1 = 2$. Do đó ta CHỈ CÓ THỂ TÌM ĐƯỢC TỐI ĐA 2 TRỤC PHÂN BIỆT! Không bao giờ có trục thứ 3.",
                "method_used": "Giới hạn chiều không gian phân biệt CDA"
            }
        ],
        "significance": "Xác định giới hạn trên của số chiều phân biệt trong LDA và CDA: Số trục phân biệt luôn bị chặn bởi số lớp trừ 1 ($K - 1$)."
    },
    "slow_learner_corner": {
        "analogy": "Hãy tưởng tượng bạn có 3 ngôi làng ($K = 3$). Trong không gian hình học, 3 điểm Nhà văn hóa luôn luôn cùng nằm trên DUY NHẤT MỘT MẶT PHẲNG 2 CHIỀU ($K - 1 = 2$), không bao giờ cần đến chiều thứ 3! Do đó, để quan sát vị trí của 3 ngôi làng, bạn chỉ cần một bức tranh 2D là đã thấy hết mọi khoảng cách, vẽ thêm chiều thứ 3 là hoàn toàn thừa thãi!",
        "plain_explanation": "Ma trận B đo xem các trọng tâm nhóm có nằm cách xa nhau không. Điểm mấu chốt bạn cần nhớ là: Hạng của B chỉ bằng $K - 1$. Với bài toán 2 lớp ($K = 2$), hạng của B bằng đúng 1, nghĩa là chỉ có duy nhất 1 trục chiếu tối ưu!",
        "faq": "Trong bài tập BT2 có mấy trục chiếu Fisher? Trả lời: BT2 có $K = 3$ lớp và $p = 2$ đặc trưng. $\\min(p, K - 1) = \\min(2, 3 - 1) = 2$ trục chiếu."
    },
    "key_takeaways": [
        "Phân tán giữa các nhóm: $BSS = \\sum n_k (g_k - g)(g_k - g)^T$.",
        "Hiệp phương sai giữa các nhóm: $B = \\frac{1}{n - 1} BSS$.",
        "Hạng của ma trận $B$ bị chặn trên bởi $K - 1$: $\\text{rank}(B) \\le \\min(p, K - 1)$."
    ]
}

disc_upgrades[23] = {
    "title": "Geometric Perspective - Bảng Tổng Kết Bộ Ba Ma Trận Phân Tán & Hiệp Phương Sai",
    "category": "Khái niệm nền tảng",
    "lecturer_voice": "Chào các bạn! Slide 23 là bức tranh toàn cảnh đối chiếu 1-1 giữa Bộ ba Ma trận Phân tán (TSS, WSS, BSS) và Bộ ba Ma trận Hiệp phương sai (V, W, B). Mọi ma trận đều có kích thước p x p vuông vắn. Bảng đối chiếu này giúp các bạn nắm trọn vẹn bản chất của từng ma trận: Ai đo toàn thể, ai đo nội bộ, ai đo khoảng cách giữa các nhóm, và từng ma trận được tính toán như thế nào.",
    "math_breakdown": {
        "has_math": True,
        "formula_name": "Bảng Tổng Hợp Đối Chiếu 1-1 Hệ Thống Ma Trận Phân Tán Đa Chiều",
        "original_form": "\\begin{array}{|l|c|c|c|} \\hline \\textbf{Mức độ} & \\textbf{Tổng bình phương (SS)} & \\textbf{Bậc tự do (df)} & \\textbf{Hiệp phương sai (Cov)} \\\\ \\hline \\textbf{Toàn cục} & TSS = \\sum (x_i - g)(x_i - g)^T & n - 1 & V = \\frac{1}{n-1} TSS \\\\ \\hline \\textbf{Nội bộ} & WSS = \\sum \\sum (x_{ik} - g_k)(x_{ik} - g_k)^T & n - K & W = \\frac{1}{n-K} WSS \\\\ \\hline \\textbf{Giữa nhóm} & BSS = \\sum n_k (g_k - g)(g_k - g)^T & K - 1 & B = \\frac{1}{K-1} BSS \\\\ \\hline \\end{array}",
        "method": "Phân tích phương sai đa biến (MANOVA - Multivariate Analysis of Variance)",
        "steps": [
            {
                "step_num": 1,
                "title": "Hệ thống ma trận phân tán (Sum of Squares)",
                "latex": "TSS \\quad (\\text{Toàn cục}) = BSS \\quad (\\text{Giữa các nhóm}) + WSS \\quad (\\text{Nội bộ nhóm})",
                "explanation": "Đo bằng tổng các tích ngoài thô, chưa chia cho bậc tự do. Tất cả đều là ma trận vuông cấp $p \\times p$.",
                "method_used": "Ma trận tổng bình phương"
            },
            {
                "step_num": 2,
                "title": "Bảo toàn bậc tự do (Degrees of Freedom Conservation)",
                "latex": "\\text{df}(TSS) = \\text{df}(BSS) + \\text{df}(WSS) \\iff (n - 1) = (K - 1) + (n - K)",
                "explanation": "Một sự ăn khớp tuyệt vời của toán học: $(K - 1) + (n - K) = K - 1 + n - K = n - 1$. Số bậc tự do được bảo toàn 100%!",
                "method_used": "Cân bằng bậc tự do đại số"
            },
            {
                "step_num": 3,
                "title": "Hệ thống ma trận hiệp phương sai chuẩn hóa",
                "latex": "V = B + W \\quad \\text{khi cùng chia cho mẫu số } n - 1",
                "explanation": "Khi sử dụng cùng mẫu số $n - 1$, ta có đẳng thức phân rã ma trận hiệp phương sai tuyệt đẹp: $V = B + W$.",
                "method_used": "Phân rã ma trận hiệp phương sai mẫu"
            }
        ],
        "significance": "Bảng quy chuẩn tối cao của môn Phân tích dữ liệu đa biến: Đặt nền móng cho định lý phân rã phương sai và tiêu chuẩn Fisher."
    },
    "slow_learner_corner": {
        "analogy": "Giống như bảng cân đối thu chi của một hộ gia đình: Tổng chi tiêu của cả nhà (TSS / V) luôn bằng Tổng chi tiêu cá nhân của từng thành viên tự mua đồ riêng (WSS / W) cộng với Chi tiêu chung của cả gia đình cho tiền điện nước nhà cửa (BSS / B). Không có một đồng xu nào bị biến mất!",
        "plain_explanation": "Bảng này gom toàn bộ 6 ký hiệu toán học quan trọng nhất của chuyên đề vào một nơi duy nhất. Bạn chỉ cần nhớ: T là Total (Toàn thể), W là Within (Nội bộ), B là Between (Giữa các nhóm).",
        "faq": "TSS, WSS, BSS khác gì V, W, B? Trả lời: Nhóm có chữ SS (Sum of Squares) là tổng chưa chia; nhóm V, W, B là hiệp phương sai sau khi đã chia cho số người."
    },
    "key_takeaways": [
        "Hệ thống phân tán: $TSS = BSS + WSS$.",
        "Bảo toàn bậc tự do: $(n - 1) = (K - 1) + (n - K)$.",
        "Hệ thống hiệp phương sai: $V = B + W$."
    ]
}

disc_upgrades[24] = {
    "title": "Dispersion Decomposition - Phân Rã Ma Trận Toàn Cục: TSS = BSS + WSS & V = B + W",
    "category": "Chứng minh định lý",
    "lecturer_voice": "Chào các bạn! Slide 24 là đỉnh cao chứng minh của góc nhìn hình học trong Phân tích Phân biệt: Định lý Phân rã Phương sai Đa chiều (Dispersion Decomposition Theorem). Chúng ta sẽ chứng minh rằng TSS = BSS + WSS và V = B + W hoàn toàn đúng cho bất kỳ số chiều p nào! Slide cũng giới thiệu một vũ khí đại số cực mạnh: Ma trận mũ chiếu trực giao (Hat Matrix) H = Y(Y^T Y)^{-1} Y^T. Hãy cùng tôi đi qua từng dòng chứng minh để thấy số hạng tích chéo triệt tiêu kỳ diệu như thế nào!",
    "math_breakdown": {
        "has_math": True,
        "formula_name": "Chứng minh Định lý Phân rã Ma trận Phân tán & Toán tử Chiếu Trực giao H",
        "original_form": "$TSS = BSS + WSS \\iff V = B + W$",
        "method": "Phân rã vector sai số & Toán tử Chiếu Trực giao Lũy đẳng (Idempotent Projection)",
        "steps": [
            {
                "step_num": 1,
                "title": "Tách vector sai số thành hai thành phần trực giao",
                "latex": "x_{ik} - g = \\underbrace{(x_{ik} - g_k)}_{\\text{Độ lệch nội bộ nhóm}} + \\underbrace{(g_k - g)}_{\\text{Độ lệch giữa các nhóm}}",
                "explanation": "Cộng và trừ vector trọng tâm nhóm $g_k$. Biểu diễn độ lệch của điểm dữ liệu so với tâm toàn thể thành tổng của: (1) Khoảng cách từ điểm tới tâm nhóm mình, cộng với (2) Khoảng cách từ tâm nhóm mình tới tâm toàn thể.",
                "method_used": "Thêm bớt biến số trung gian"
            },
            {
                "step_num": 2,
                "title": "Lấy tích ngoài và khai triển hằng đẳng thức ma trận",
                "latex": "(x_{ik} - g)(x_{ik} - g)^T = (x_{ik} - g_k)(x_{ik} - g_k)^T + (g_k - g)(g_k - g)^T + (x_{ik} - g_k)(g_k - g)^T + (g_k - g)(x_{ik} - g_k)^T",
                "explanation": "Khai triển tích ngoài $(a + b)(a + b)^T = a a^T + b b^T + a b^T + b a^T$. Hai số hạng cuối cùng là các tích chéo.",
                "method_used": "Khai triển tích ngoài nhị thức"
            },
            {
                "step_num": 3,
                "title": "Lấy tổng hai vế và chứng minh số hạng tích chéo triệt tiêu bằng 0",
                "latex": "\\sum_{i=1}^{n_k} (x_{ik} - g_k)(g_k - g)^T = \\left( \\sum_{i=1}^{n_k} (x_{ik} - g_k) \\right) (g_k - g)^T = \\mathbf{0} \\cdot (g_k - g)^T = \\mathbf{0}",
                "explanation": "Quan sát then chốt: Vector $(g_k - g)$ không phụ thuộc vào chỉ số cá thể $i$, ta đưa ra ngoài dấu tổng. Theo định nghĩa trọng tâm, tổng độ lệch quanh trung bình $\\sum_{i=1}^{n_k} (x_{ik} - g_k) = \\mathbf{0}$! Toàn bộ số hạng tích chéo biến mất hoàn toàn!",
                "method_used": "Tính chất triệt tiêu của tổng độ lệch quanh trung bình"
            },
            {
                "step_num": 4,
                "title": "Kết luận đẳng thức phân rã tổng bình phương TSS",
                "latex": "\\sum_{k=1}^K \\sum_{i=1}^{n_k} (x_{ik} - g)(x_{ik} - g)^T = \\sum_{k=1}^K \\sum_{i=1}^{n_k} (x_{ik} - g_k)(x_{ik} - g_k)^T + \\sum_{k=1}^K n_k (g_k - g)(g_k - g)^T \\iff TSS = WSS + BSS",
                "explanation": "Số hạng thứ nhất chính là $WSS$, số hạng thứ hai chính là $BSS$. Đẳng thức $TSS = BSS + WSS$ được chứng minh tuyệt đối!",
                "method_used": "Tổng hợp định lý ANOVA/MANOVA"
            },
            {
                "step_num": 5,
                "title": "Cách chứng minh hiện đại bằng Toán tử Chiếu Hat Matrix H",
                "latex": "H = Y(Y^T Y)^{-1} Y^T \\implies H^2 = H, \\quad H^T = H \\implies I_n = H + (I_n - H)",
                "explanation": "$Y \\in \\{0, 1\\}^{n \\times K}$ là ma trận nhãn chỉ thị. $H$ là toán tử chiếu trực giao lên không gian trung bình nhóm. Phân rã ma trận đơn vị $I_n = H + (I - H)$ dẫn tới: $X^T X = X^T H X + X^T (I - H) X$, trong đó $BSS = X^T H X$ và $WSS = X^T (I - H) X$.",
                "method_used": "Toán tử chiếu trực giao lũy đẳng (Orthogonal Projection)"
            },
            {
                "step_num": 6,
                "title": "Chia hai vế cho n - 1 thu được phân rã ma trận hiệp phương sai",
                "latex": "\\frac{1}{n - 1} TSS = \\frac{1}{n - 1} BSS + \\frac{1}{n - 1} WSS \\iff V = B + W",
                "explanation": "Hoàn tất chứng minh định lý phân rã ma trận hiệp phương sai toàn cục.",
                "method_used": "Đồng nhất thức ma trận hiệp phương sai"
            }
        ],
        "significance": "Định lý cột trụ của toàn bộ lý thuyết phân tích phân biệt: Khẳng định tổng độ phân tán toàn cục được phân chia rạch ròi thành hai phần không chồng lấn: Phần phân tán giữa các nhóm ($B$) và Phần phân tán nội bộ nhóm ($W$)."
    },
    "slow_learner_corner": {
        "analogy": "Định lý này giống hệt như Định lý Pythagore trong tam giác vuông: $a^2 + b^2 = c^2$. Vì hai thành phần (độ lệch nội bộ và độ lệch giữa các nhóm) VUÔNG GÓC VỚI NHAU TRONG KHÔNG GIAN, tích vô hướng giữa chúng bằng 0 (triệt tiêu số hạng tích chéo), nên tổng bình phương của cạnh huyền chính bằng tổng bình phương hai cạnh góc vuông!",
        "plain_explanation": "Đừng sợ ma trận $H$. Bạn chỉ cần hiểu bản chất: Toàn bộ sự biến thiên của dữ liệu ($TSS$) được bẻ làm 2 mảnh: Mảnh thứ nhất là các nhóm nằm xa nhau bao nhiêu ($BSS$), mảnh thứ hai là trong từng nhóm người ta tản mát bao nhiêu ($WSS$). Muốn phân loại tốt, ta muốn mảnh $BSS$ chiếm phần lớn nhất có thể!",
        "faq": "Ma trận $H$ có ý nghĩa gì trong thực tế? Trả lời: Khi bạn nhân $H$ với ma trận dữ liệu $X$ ($HX$), ma trận kết quả sẽ thay thế từng dòng dữ liệu bằng đúng vector trọng tâm của nhóm mà dòng đó trực thuộc!"
    },
    "key_takeaways": [
        "Đẳng thức phân tán: $TSS = BSS + WSS$.",
        "Đẳng thức hiệp phương sai: $V = B + W$.",
        "Số hạng tích chéo triệt tiêu vì tổng độ lệch quanh trung bình bằng 0.",
        "Biểu diễn qua ma trận chiếu: $BSS = X^T H X$ và $WSS = X^T (I - H) X$."
    ]
}

# Update all target slides in dataset
for s in slides:
    num = s['slide_number']
    if num in disc_upgrades:
        s.update(disc_upgrades[num])

new_content = prefix + json.dumps(slides, ensure_ascii=False, indent=2) + suffix

with open(FILE_PATH, 'w', encoding='utf-8') as f:
    f.write(new_content)

print(f"Successfully updated all target Discriminant slides {sorted(list(disc_upgrades.keys()))} in {FILE_PATH}!")
