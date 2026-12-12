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
# GROUP B: SLIDES 42 - 44
# =========================================================================

disc_upgrades[42] = {
    "title": "Distance behind CDA - Tích Vô Hướng Tổng Quát & Thước Đo Metric M",
    "category": "Biến đổi toán học",
    "lecturer_voice": "Chào các bạn! Slide 42 đưa chúng ta vào một thế giới toán học sâu sắc hơn: Khái niệm khoảng cách tổng quát. Hầu hết chúng ta đều quen với khoảng cách Euclid thông thường (định lý Pythagore). Nhưng khoảng cách Euclid coi mọi hướng trong không gian đều có giá trị như nhau, bất chấp việc dữ liệu thực tế có thể bị kéo dài, dẹt hoặc nghiêng theo một hướng nào đó! Để khắc phục điều này, ta sử dụng một ma trận đối xứng xác định dương M (gọi là Ma trận Metric) để định nghĩa Tích vô hướng suy rộng và Khoảng cách bình phương suy rộng. Hãy cùng tôi khám phá cách ma trận M bẻ cong và co giãn không gian!",
    "math_breakdown": {
        "has_math": True,
        "formula_name": "Tích Vô Hướng Suy Rộng (Generalized Inner Product) & Ma trận Metric M",
        "original_form": "$\\langle a, b \\rangle_M = a^T M b, \\quad d_M^2(x_i, x_l) = (x_i - x_l)^T M (x_i - x_l)$",
        "method": "Hình học vi phân Riemann & Đại số tuyến tính không gian Metric",
        "steps": [
            {
                "step_num": 1,
                "title": "Khoảng cách Euclid thông thường (Khi M là ma trận đơn vị I)",
                "latex": "d^2(x_i, x_l) = (x_i - x_l)^T I_p (x_i - x_l) = \\sum_{j=1}^p (x_{ij} - x_{lj})^2",
                "explanation": "Khi ma trận metric $M = I_p$ (ma trận đơn vị), công thức trở về định lý Pythagore quen thuộc. Mọi trục tọa độ được gán trọng số bằng 1 và xem là độc lập nhau.",
                "method_used": "Chuẩn Euclidean cổ điển"
            },
            {
                "step_num": 2,
                "title": "Định nghĩa tích vô hướng suy rộng dưới metric M",
                "latex": "\\langle a, b \\rangle_M \\triangleq a^T M b \\in \\mathbb{R} \\quad \\text{với } M \\in \\mathbb{R}^{p \\times p}, \\quad M = M^T \\succ 0",
                "explanation": "Để $\\langle a, b \\rangle_M$ là một tích vô hướng hợp lệ, ma trận $M$ bắt buộc phải thỏa mãn 2 điều kiện: (1) Đối xứng ($M = M^T$); (2) Xác định dương ($a^T M a > 0, \\forall a \\ne \\mathbf{0}$).",
                "method_used": "Tiên đề không gian tiền Hilbert có trọng số"
            },
            {
                "step_num": 3,
                "title": "Khoảng cách bình phương suy rộng giữa hai điểm",
                "latex": "d_M^2(x_i, x_l) = \\|x_i - x_l\\|_M^2 = (x_i - x_l)^T M (x_i - x_l)",
                "explanation": "Khoảng cách suy rộng cho phép xoay và co giãn các trục tọa độ. Nếu một trục có phương sai rất lớn, ma trận $M$ sẽ tự động nén trục đó lại để các biến có sức mạnh cân bằng nhau.",
                "method_used": "Dạng toàn phương khoảng cách Riemann"
            }
        ],
        "significance": "Mở rộng khái niệm đo khoảng cách từ không gian Euclid cứng nhắc sang không gian Metric tùy biến, mở đường cho Khoảng cách Mahalanobis trong CDA."
    },
    "slow_learner_corner": {
        "analogy": "Hãy tưởng tượng bạn đo khoảng cách giữa hai thành phố: Nếu đo theo đường chim bay (Euclid), khoảng cách là 10km. Nhưng trên thực tế, giữa hai thành phố có một con đầm lầy lội hoặc một dãy núi hiểm trở! Đi 1km đường lầy tốn sức gấp 10 lần đi 1km đường cao tốc. Ma trận Metric M chính là 'bản đồ địa hình' gán hệ số khó khăn cho từng hướng đi: Hướng nào đường thông thoáng thì tính khoảng cách ngắn, hướng nào gồ ghề thì tính khoảng cách dài!",
        "plain_explanation": "Nếu bạn đo chiều cao bằng mét (1.7m) và thu nhập bằng đồng (20.000.000đ), khoảng cách Euclid sẽ bị biến thu nhập đè bẹp hoàn toàn chiều cao. Ma trận Metric M giúp chuẩn hóa lại, biến các thuộc tính khác đơn vị trở nên tương đương nhau.",
        "faq": "Tại sao $M$ phải là ma trận xác định dương ($M \\succ 0$)? Trả lời: Để đảm bảo khoảng cách bình phương $(x_i - x_l)^T M (x_i - x_l)$ luôn là một số DƯƠNG lớn hơn 0 và chỉ bằng 0 khi hai điểm trùng khít nhau ($x_i = x_l$)."
    },
    "key_takeaways": [
        "Khoảng cách Euclid: $M = I_p$ (coi mọi hướng như nhau).",
        "Khoảng cách suy rộng: $d_M^2 = (x_i - x_l)^T M (x_i - x_l)$.",
        "Ma trận metric $M$ bắt buộc phải đối xứng và xác định dương ($M = M^T \\succ 0$)."
    ]
}

disc_upgrades[43] = {
    "title": "Distance behind CDA - Khoảng Cách Mahalanobis Với Metric W^{-1}",
    "category": "Chứng minh định lý",
    "lecturer_voice": "Chào các bạn! Slide 43 giới thiệu một trong những phát minh vĩ đại nhất của thống kê học hiện đại mang tên nhà bác học Ấn Độ Prasanta Chandra Mahalanobis: Khoảng cách Mahalanobis! Trong Phân tích Phân biệt (CDA), ma trận metric được chọn không phải là ma trận đơn vị, mà chính là Nghịch đảo Ma trận Hiệp phương sai Nội bộ Gộp: M = W^{-1}! Khi đó, khoảng cách từ một điểm x_i tới trọng tâm g_k được đo bằng: d_W^2(x_i, g_k) = (x_i - g_k)^T W^{-1} (x_i - g_k). Quy tắc phân loại CDA cực kỳ thanh lịch: Gán x_i vào lớp nào có khoảng cách Mahalanobis tới tâm là NHỎ NHẤT!",
    "math_breakdown": {
        "has_math": True,
        "formula_name": "Khoảng cách Mahalanobis & Cơ chế 'Tẩy Trắng' Dữ liệu (Data Whitening)",
        "original_form": "$d_W^2(x_i, g_k) = (x_i - g_k)^T W^{-1} (x_i - g_k) \\implies \\hat{y}_{\\text{CDA}} = \\arg\\min_k d_W^2(x_i, g_k)$",
        "method": "Phép biến đổi Whitening (Sphering Transformation) & Nghịch đảo Ma trận Hiệp phương sai",
        "steps": [
            {
                "step_num": 1,
                "title": "Công thức khoảng cách Mahalanobis bình phương tới trọng tâm nhóm",
                "latex": "d_W^2(x, g_k) = (x - g_k)^T W^{-1} (x - g_k)",
                "explanation": "Trong đó $W$ là ma trận hiệp phương sai nội bộ gộp cấp $p \\times p$, và $W^{-1}$ là ma trận nghịch đảo (Precision Matrix / Concentration Matrix).",
                "method_used": "Khoảng cách Mahalanobis đa biến"
            },
            {
                "step_num": 2,
                "title": "Phân rã ma trận W^{-1} qua căn bậc hai ma trận (Cholesky / Eigendecomposition)",
                "latex": "W = V \\Lambda V^T \\implies W^{-1} = V \\Lambda^{-1} V^T = (V \\Lambda^{-1/2}) (\\Lambda^{-1/2} V^T) = (W^{-1/2})^T W^{-1/2}",
                "explanation": "Vì $W$ đối xứng xác định dương, ta luôn tìm được ma trận căn bậc hai nghịch đảo đối xứng $W^{-1/2} = V \\Lambda^{-1/2} V^T$.",
                "method_used": "Căn bậc hai ma trận đối xứng thực"
            },
            {
                "step_num": 3,
                "title": "Chứng minh Mahalanobis thực chất là Euclid trên không gian 'Tẩy trắng' (Whitened Space)",
                "latex": "d_W^2(x, g_k) = (x - g_k)^T (W^{-1/2})^T W^{-1/2} (x - g_k) = \\| W^{-1/2} (x - g_k) \\|^2 = \\| \\tilde{x} - \\tilde{g}_k \\|^2",
                "explanation": "Một vẻ đẹp bất ngờ: Khi đặt $\\tilde{x} = W^{-1/2} x$, ta biến đổi đám mây dữ liệu ban đầu thành dữ liệu mới có ma trận hiệp phương sai đúng bằng ma trận đơn vị $I_p$ (hình cầu hoàn hảo)! Khi đó, khoảng cách Mahalanobis trên dữ liệu cũ chính bằng đúng KHOẢNG CÁCH EUCLID TRÊN DỮ LIỆU ĐÃ TẨY TRẮNG!",
                "method_used": "Phép biến đổi cầu hóa (Sphering / Whitening Transformation)"
            },
            {
                "step_num": 4,
                "title": "Quy tắc phân lớp hình học CDA (Canonical Discriminant Rule)",
                "latex": "\\hat{y}_{\\text{CDA}}(x) = \\arg\\min_{k \\in \\{1, \\dots, K\\}} d_W^2(x, g_k) = \\arg\\min_k (x - g_k)^T W^{-1} (x - g_k)",
                "explanation": "Đo khoảng cách Mahalanobis từ điểm $x$ tới tất cả $K$ trọng tâm $g_1, \\dots, g_K$. Điểm $x$ gần tâm nào nhất theo thước đo Mahalanobis thì được gán vào lớp đó.",
                "method_used": "Phân loại theo khoảng cách cực tiểu (Nearest Centroid Classifier)"
            }
        ],
        "significance": "Cầu nối giữa đại số hình học và thống kê: Cho thấy CDA không cần giả định xác suất Gauss mà tiếp cận bằng thước đo khoảng cách tối ưu thích ứng với độ tản mát của dữ liệu."
    },
    "slow_learner_corner": {
        "analogy": "Giả sử một loài hoa có cánh hoa rất dài nhưng lại rất hẹp (đám mây elip bị kéo dẹp theo chiều dài). Nếu một bông hoa mới lệch khỏi tâm 2cm theo chiều dài, nó vẫn là chuyện hoàn toàn bình thường (khoảng cách Mahalanobis rất nhỏ). Nhưng nếu bông hoa đó chỉ cần lệch khỏi tâm 0.5cm theo chiều ngang (chiều hẹp), nó đã là một điều cực kỳ bất thường (khoảng cách Mahalanobis rất lớn)! Khoảng cách Euclid đo bằng mắt thường sẽ bị đánh lừa; chỉ có khoảng cách Mahalanobis mới hiểu được 'đơn vị độ lệch chuẩn riêng của từng hướng'!",
        "plain_explanation": "$W^{-1}$ đóng vai trò chia cho phương sai của từng hướng: Hướng nào dữ liệu trải rộng thì chia cho số to (làm giảm khoảng cách); hướng nào dữ liệu bó hẹp thì chia cho số nhỏ (làm tăng độ nhạy). Kết quả là đám mây elip méo mó được biến thành một hình cầu tròn xoe hoàn hảo.",
        "faq": "Tại sao lại gọi là 'Tẩy trắng' (Whitening)? Trả lời: Bắt nguồn từ thuật ngữ 'Ánh sáng trắng' (White noise) trong kỹ thuật viễn thông: Tín hiệu có phương sai bằng nhau trên mọi tần số và không tương quan chéo."
    },
    "key_takeaways": [
        "Khoảng cách Mahalanobis: $d_W^2(x, g_k) = (x - g_k)^T W^{-1} (x - g_k)$.",
        "Tương đương với khoảng cách Euclid sau khi thực hiện phép biến đổi Whitening $W^{-1/2}$.",
        "Quy tắc phân lớp CDA: Gán vào lớp có khoảng cách Mahalanobis tới tâm nhỏ nhất."
    ]
}

disc_upgrades[44] = {
    "title": "Distance behind CDA - Các Elip Đẳng Khoảng Cách Mahalanobis",
    "category": "Trực giác hình học",
    "lecturer_voice": "Chào các bạn! Slide 44 trực quan hóa không gian khoảng cách Mahalanobis qua các đường elip đồng mức: Tập hợp tất cả các điểm có cùng khoảng cách Mahalanobis tới trọng tâm g_k tạo thành các mặt elip đồng tâm (Equidistant Ellipsoids). Các bạn hãy chú ý: Một điểm nằm tít ở đầu nhọn của quả elip nhìn bằng mắt thường thì xa tâm hơn rất nhiều so với một điểm nằm ở sườn elip, nhưng cả hai điểm này lại có khoảng cách Mahalanobis BẰNG NHAU CHẴN CHÒI!",
    "math_breakdown": {
        "has_math": True,
        "formula_name": "Phương trình Mặt Elip Đồng Mức (Equidistant Ellipsoids) & Cấu trúc Trục Hình Học",
        "original_form": "\\mathcal{E}_c(g_k) = \\{x \\in \\mathbb{R}^p \\mid (x - g_k)^T W^{-1} (x - g_k) = c^2\\}",
        "method": "Hình học giải tích đường conic & Phân tích phổ ma trận hiệp phương sai",
        "steps": [
            {
                "step_num": 1,
                "title": "Phương trình mặt elip đẳng trị Mahalanobis",
                "latex": "(x - g_k)^T W^{-1} (x - g_k) = c^2 \\quad (c > 0)",
                "explanation": "Tập hợp tất cả các điểm $x$ có khoảng cách Mahalanobis tới $g_k$ đúng bằng hằng số $c$. Giá trị $c = 1, 2, 3$ tương ứng với các vùng tin cậy $1\\sigma, 2\\sigma, 3\\sigma$ trong thống kê.",
                "method_used": "Mặt đẳng trị dạng toàn phương conic"
            },
            {
                "step_num": 2,
                "title": "Hướng của các bán trục elip (Principal Axes Direction)",
                "latex": "W v_j = \\lambda_j v_j \\implies \\text{Hướng của trục thứ } j \\text{ chính là vector riêng } v_j \\text{ của } W",
                "explanation": "Elip không bị xoay ngẫu nhiên: Trục dài nhất của elip luôn chạy dọc theo vector riêng ứng với trị riêng lớn nhất của ma trận $W$!",
                "method_used": "Phương vector riêng của hình conic"
            },
            {
                "step_num": 3,
                "title": "Độ dài của các bán trục elip",
                "latex": "\\text{Độ dài bán trục thứ } j = c \\sqrt{\\lambda_j}",
                "explanation": "Độ phình của elip theo hướng $v_j$ tỷ lệ thuận với căn bậc hai của trị riêng $\\lambda_j$ (chính là độ lệch chuẩn $\\sigma_j$ theo hướng đó).",
                "method_used": "Bán trục hình học elip"
            }
        ],
        "significance": "Giải thích trực giác hình học vì sao biên phân chia trong CDA và LDA bị uốn lượn thích ứng theo hướng xoay của các đám mây dữ liệu thay vì cắt ngang tùy tiện."
    },
    "slow_learner_corner": {
        "analogy": "Hãy tưởng tượng các đường đồng mức trên bản đồ leo núi: Mọi điểm nằm trên đường đồng mức 500m đều có cùng độ cao so với mực nước biển, dù có điểm nằm ở sườn dốc đứng, có điểm nằm ở đỉnh thoải. Các đường elip đẳng khoảng cách Mahalanobis hệt như các đường đồng mức đó: Mọi điểm trên cùng một vòng elip đều có 'độ thuộc về nhóm k' ngang bằng nhau!",
        "plain_explanation": "Mắt người có thói quen đo bằng thước thẳng Euclid nên rất dễ bị đánh lừa: Nhìn điểm A thấy xa tâm hơn điểm B nên tưởng A không thuộc về nhóm. Nhưng nếu A nằm trên trục kéo dài tự nhiên của nhóm, thì A thuộc về nhóm chắc chắn hơn nhiều so với B!",
        "faq": "Tại sao trong LDA các elip đồng mức của mọi lớp đều có cùng hướng xoay và kích thước? Trả lời: Vì LDA dùng chung một ma trận hiệp phương sai $W$ cho tất cả các lớp! Trong khi đó, QDA cho phép mỗi lớp có một ma trận $W_k$ riêng nên elip của lớp này có thể to, elip của lớp kia có thể nhỏ và xoay chéo hướng khác."
    },
    "key_takeaways": [
        "Mặt đẳng trị Mahalanobis là các elip đồng tâm: $(x - g_k)^T W^{-1} (x - g_k) = c^2$.",
        "Hướng của các trục elip trùng với các vector riêng của ma trận $W$.",
        "Độ dài bán trục elip tỷ lệ với căn bậc hai trị riêng $c\\sqrt{\\lambda_j}$."
    ]
}

# =========================================================================
# GROUP C: SLIDES 48 - 58
# =========================================================================

disc_upgrades[48] = {
    "title": "Model-based Approach - Mô Hình Sinh (Generative) vs Mô Hình Phân Biệt (Discriminative)",
    "category": "Khái niệm nền tảng",
    "lecturer_voice": "Chào các bạn! Slide 48 đánh dấu bước chuyển mình ngoạn mục sang trường phái thứ hai của Phân tích Phân biệt: Trường phái Xác suất Thống kê (Model-based Approach). Trong học máy, có hai triết lý phân loại lớn: Mô hình Phân biệt (Discriminative Models - như Logistic Regression, SVM) chỉ chăm chăm đi tìm đường biên phân cách; và Mô hình Sinh (Generative Models - như GNB, LDA, QDA) đi học bản chất quy luật sinh dữ liệu f_k(x) của từng lớp rồi dùng Định lý Bayes để suy ra đường biên. Hãy cùng tôi phân tích ưu và nhược điểm của hai triết lý này!",
    "math_breakdown": {
        "has_math": True,
        "formula_name": "So sánh Bản chất Triết học: Generative vs Discriminative Classifiers",
        "original_form": "\\text{Discriminative: } P(Y \\mid X) \\quad \\text{vs} \\quad \\text{Generative: } P(X \\mid Y) P(Y) \\implies P(Y \\mid X)",
        "method": "Phân loại mô hình học máy thống kê (Probabilistic Machine Learning Taxonomy)",
        "steps": [
            {
                "step_num": 1,
                "title": "Cách tiếp cận của Mô hình Phân biệt (Discriminative)",
                "latex": "\\text{Tối ưu trực tiếp: } P(y = k \\mid X = x) = g(x; \\theta) \\quad \\text{hoặc tìm đường biên } f(x) = 0",
                "explanation": "Bỏ qua cách thức dữ liệu $x$ được tạo ra trong tự nhiên, chỉ tập trung mô hình hóa trực tiếp xác suất hậu nghiệm hoặc mặt phân cách giữa các lớp (ví dụ: Hồi quy Logistic, SVM, Random Forest).",
                "method_used": "Mô hình hóa trực tiếp ranh giới quyết định"
            },
            {
                "step_num": 2,
                "title": "Cách tiếp cận của Mô hình Sinh (Generative)",
                "latex": "\\text{Học hai thành phần: } \\underbrace{f_k(x) = p(x \\mid y=k)}_{\\text{Quy luật sinh dữ liệu}} \\quad \\text{và} \\quad \\underbrace{\\pi_k = P(y=k)}_{\\text{Xác suất tiên nghiệm}}",
                "explanation": "Mô hình tìm hiểu cặn kẽ xem: 'Từng loài hoa được thiên nhiên tạo ra theo phân phối nào?'. Sau đó áp dụng Định lý Bayes để tính xác suất hậu nghiệm.",
                "method_used": "Mô hình hóa cơ chế sinh dữ liệu toàn phần"
            },
            {
                "step_num": 3,
                "title": "Sức mạnh độc quyền của Mô hình Sinh",
                "latex": "p(x, y) = p(x \\mid y) P(y) \\implies \\text{Khả năng sinh dữ liệu giả lập (Synthetic Sampling)}",
                "explanation": "Vì biết rõ phân phối $f_k(x)$, ta có thể yêu cầu máy tính tự sinh ra hàng triệu mẫu dữ liệu mới nhân tạo, xử lý dữ liệu bị khuyết thiếu (Missing features), và phát hiện mẫu dị biệt (Outlier detection).",
                "method_used": "Lấy mẫu phân phối đồng thời"
            }
        ],
        "significance": "Xác lập vị trí của GNB, LDA và QDA: Chúng là các Mô hình Sinh (Generative Classifiers) dựa trên phân phối xác suất Chuẩn Gauss."
    },
    "slow_learner_corner": {
        "analogy": "Giả sử bạn muốn phân biệt tiếng Anh và tiếng Pháp: Cách tiếp cận Phân biệt (Discriminative) giống như một người không hiểu tiếng Pháp nhưng học mẹo: 'Cứ thấy đuôi -ez hay chữ le, la thì đoán là tiếng Pháp!'. Cách tiếp cận Sinh (Generative) giống như một người học sâu cả ngữ pháp và từ vựng của cả hai ngôn ngữ; khi nghe một câu, họ phân tích xem câu này giống ngữ pháp tiếng Anh hay tiếng Pháp hơn để đưa ra kết luận!",
        "plain_explanation": "Mô hình Sinh hiểu rõ từng nhóm từ trong ra ngoài. Cả 3 thuật toán trong bài tập BT2 (Gaussian Naive Bayes, LDA, QDA) đều là Mô hình Sinh: Chúng giả định dữ liệu của từng nhóm tuân theo hình quả chuông (phân phối Gauss), ước lượng tâm $\\mu_k$ và ma trận $\\Sigma_k$, rồi dùng công thức Bayes để phân loại.",
        "faq": "Mô hình nào tốt hơn? Trả lời: Không có mô hình nào luôn luôn thắng! Khi tập dữ liệu nhỏ, Mô hình Sinh (LDA, Naive Bayes) thường thắng vì có giả định phân phối mạnh mẽ giúp chống quá khớp (Overfitting). Khi tập dữ liệu cực lớn, Mô hình Phân biệt (Logistic, Deep Learning) thường đạt độ chính xác cao hơn."
    },
    "key_takeaways": [
        "Discriminative: Học trực tiếp $P(Y \\mid X)$ hoặc đường biên.",
        "Generative: Học $P(X \\mid Y)$ và $P(Y)$, dùng Bayes để suy ra $P(Y \\mid X)$.",
        "GNB, LDA, QDA là 3 mô hình sinh kinh điển dựa trên phân phối Gauss."
    ]
}

disc_upgrades[49] = {
    "title": "Multivariate Normal Distribution - Phân Phối Chuẩn Nhiều Chiều & Hàm Mật Độ f_k(x)",
    "category": "Biến đổi toán học",
    "lecturer_voice": "Chào các bạn! Slide 49 giới thiệu 'Nữ hoàng của thế giới xác suất': Phân phối Chuẩn Nhiều Chiều (Multivariate Normal / Gaussian Distribution), ký hiệu là \\mathcal{N}(\\mu_k, \\Sigma_k). Trong bài tập BT2, giảng viên giả định rằng mỗi lớp k được sinh ra từ một phân phối chuẩn nhiều chiều. Chúng ta sẽ cùng nhau giải phẫu từng thành phần của hàm mật độ xác suất f_k(x): Từ hằng số chuẩn hóa phía trước chứa định thức ma trận, đến số mũ e chứa khoảng cách Mahalanobis!",
    "math_breakdown": {
        "has_math": True,
        "formula_name": "Giải Phẫu Hàm Mật Độ Xác Suất Gauss Nhiều Chiều (Multivariate Normal PDF)",
        "original_form": "$f_k(x) = \\frac{1}{(2\\pi)^{p/2} |\\Sigma_k|^{1/2}} \\exp\\left( -\\frac{1}{2} (x - \\mu_k)^T \\Sigma_k^{-1} (x - \\mu_k) \\right)$",
        "method": "Giải tích xác suất nhiều chiều & Phân tích ma trận hiệp phương sai",
        "steps": [
            {
                "step_num": 1,
                "title": "Hai tham số cốt lõi của phân phối Gauss p chiều",
                "latex": "\\mu_k = \\begin{bmatrix} \\mu_{k1} \\\\ \\vdots \\\\ \\mu_{kp} \\end{bmatrix} \\in \\mathbb{R}^p \\quad \\text{và} \\quad \\Sigma_k \\in \\mathbb{R}^{p \\times p} \\quad (\\Sigma_k = \\Sigma_k^T \\succ 0)",
                "explanation": "$\\mu_k$ là vector kỳ vọng (tâm đối xứng của quả chuông). $\\Sigma_k$ là ma trận hiệp phương sai đối xứng xác định dương (quy định độ bẹt, độ phình và hướng xoay của quả chuông).",
                "method_used": "Tham số hóa phân phối Gauss"
            },
            {
                "step_num": 2,
                "title": "Hằng số chuẩn hóa tích phân bằng 1 (Normalizing Constant)",
                "latex": "C_k = \\frac{1}{(2\\pi)^{p/2} |\\Sigma_k|^{1/2}} = \\frac{1}{(2\\pi)^{p/2} \\sqrt{\\det(\\Sigma_k)}}",
                "explanation": "Định thức $|\\Sigma_k|$ đo lường 'thể tích' của quả chuông trong không gian $p$ chiều. Hằng số này bắt buộc phải có để tích phân toàn thể hàm mật độ trên toàn bộ không gian $\\mathbb{R}^p$ đúng bằng 1.",
                "method_used": "Tích phân Gauss nhiều chiều qua phép chéo hóa trực giao"
            },
            {
                "step_num": 3,
                "title": "Số mũ e: Dạng toàn phương khoảng cách Mahalanobis",
                "latex": "-\\frac{1}{2} d_{\\Sigma_k}^2(x, \\mu_k) = -\\frac{1}{2} (x - \\mu_k)^T \\Sigma_k^{-1} (x - \\mu_k)",
                "explanation": "Phần lõi nằm trên số mũ $e$ chính là $-\\frac{1}{2}$ nhân với khoảng cách Mahalanobis từ điểm $x$ tới tâm $\\mu_k$! Càng xa tâm theo thước đo Mahalanobis, số mũ càng âm lớn, mật độ xác suất $f_k(x)$ tụt dốc về 0 càng nhanh.",
                "method_used": "Khoảng cách Mahalanobis làm hàm suy giảm mũ"
            }
        ],
        "significance": "Hàm toán học cơ sở của toàn bộ chương: Cả GNB, LDA và QDA đều bắt đầu bằng việc thay thế hàm $f_k(x)$ này vào Định lý Bayes!"
    },
    "slow_learner_corner": {
        "analogy": "Hãy tưởng tượng một chiếc chuông đồng úp trên mặt đất: Đỉnh cao nhất của quả chuông nằm tại vị trí $\\mu_k$. Miệng chuông loe rộng hay hẹp, xoay theo hướng nào là do ma trận $\\Sigma_k$ điều khiển. Nếu bạn thả một hạt bi vào điểm $x$, chiều cao của thành chuông tại điểm đó chính là giá trị mật độ xác suất $f_k(x)$!",
        "plain_explanation": "Đừng hoảng sợ trước công thức cồng kềnh. Nó chỉ có 2 phần: (1) Một con số chia ở đầu để đảm bảo diện tích bằng 1; (2) Hàm $e^{-\\frac{1}{2} d^2}$ giúp giá trị cao nhất ở tâm và giảm dần đều khi đi xa ra ngoài.",
        "faq": "Ký hiệu $|\\Sigma_k|$ là giá trị tuyệt đối hay định thức? Trả lời: Trong ma trận, $|\\Sigma_k|$ hoặc $\\det(\\Sigma_k)$ là ĐỊNH THỨC của ma trận! Với ma trận $2 \\times 2$, định thức là $ad - bc$."
    },
    "key_takeaways": [
        "Hàm mật độ Gauss: $f_k(x) = \\frac{1}{(2\\pi)^{p/2} |\\Sigma_k|^{1/2}} \\exp\\left( -\\frac{1}{2} (x - \\mu_k)^T \\Sigma_k^{-1} (x - \\mu_k) \\right)$.",
        "Tâm phân phối: $\\mu_k \\in \\mathbb{R}^p$; Ma trận hiệp phương sai: $\\Sigma_k \\in \\mathbb{R}^{p \\times p}$.",
        "Số mũ của hàm Gauss chính là khoảng cách Mahalanobis: $-\\frac{1}{2} d_{\\Sigma_k}^2(x, \\mu_k)$."
    ]
}

disc_upgrades[50] = {
    "title": "Likelihood and Mahalanobis Distance - Mối Liên Hệ Giữa Likelihood Và Khoảng Cách",
    "category": "Biến đổi toán học",
    "lecturer_voice": "Chào các bạn! Slide 50 chỉ ra mối tương quan nghịch đảo tuyệt đẹp giữa Mật độ Likelihood và Khoảng cách Mahalanobis: Điểm nào càng gần tâm \\mu_k theo khoảng cách Mahalanobis thì mật độ xác suất f_k(x) càng cao ngất ngưởng; ngược lại, điểm nào càng xa tâm thì xác suất càng tiệm cận về 0. Lấy logarit tự nhiên ln f_k(x) sẽ giúp chúng ta 'giải phóng' khoảng cách Mahalanobis ra khỏi số mũ e, mở đường cho việc xây dựng hàm phân biệt!",
    "math_breakdown": {
        "has_math": True,
        "formula_name": "Chuyển Đổi Log-Likelihood & Giải Phóng Khoảng Cách Mahalanobis",
        "original_form": "$\\ln f_k(x) = -\\frac{p}{2} \\ln(2\\pi) - \\frac{1}{2} \\ln |\\Sigma_k| - \\frac{1}{2} (x - \\mu_k)^T \\Sigma_k^{-1} (x - \\mu_k)$",
        "method": "Biến đổi Logarit tự nhiên (Natural Log-transformation)",
        "steps": [
            {
                "step_num": 1,
                "title": "Áp dụng quy tắc logarit của một tích và một thương",
                "latex": "\\ln(A \\cdot B \\cdot e^C) = \\ln A + \\ln B + \\ln(e^C) = \\ln A + \\ln B + C",
                "explanation": "Quy tắc cơ bản: $\\ln(ab) = \\ln a + \\ln b$, $\\ln(1/a) = -\\ln a$, và $\\ln(e^C) = C$. Phép logarit biến phép nhân phức tạp thành phép cộng trừ đơn giản.",
                "method_used": "Đại số logarit sơ cấp"
            },
            {
                "step_num": 2,
                "title": "Lấy logarit tự nhiên của hàm mật độ Gauss",
                "latex": "\\ln f_k(x) = \\ln \\left[ \\frac{1}{(2\\pi)^{p/2}} \\right] + \\ln \\left[ \\frac{1}{|\\Sigma_k|^{1/2}} \\right] + \\ln \\left[ \\exp\\left( -\\frac{1}{2} d_{\\Sigma_k}^2 \\right) \\right]",
                "explanation": "Tách 3 thành phần của hàm mật độ Gauss thành 3 số hạng log riêng biệt.",
                "method_used": "Phân rã logarit tích"
            },
            {
                "step_num": 3,
                "title": "Biểu thức Log-Likelihood tường minh",
                "latex": "\\ln f_k(x) = -\\frac{p}{2} \\ln(2\\pi) - \\frac{1}{2} \\ln |\\Sigma_k| - \\frac{1}{2} (x - \\mu_k)^T \\Sigma_k^{-1} (x - \\mu_k)",
                "explanation": "Hàm mũ $e$ đã hoàn toàn biến mất! Khoảng cách Mahalanobis rơi xuống đất thành một số hạng đa thức bậc hai bình thường.",
                "method_used": "Log-Likelihood Gauss"
            }
        ],
        "significance": "Biến đổi logarit là bước ngoặt sống còn: Nó loại bỏ hàm mũ $e$ (vốn dễ gây tràn số số học - Numerical Overflow/Underflow trên máy tính) và đưa bài toán về phép cộng đa thức bậc hai."
    },
    "slow_learner_corner": {
        "analogy": "Hàm mũ $e$ giống như một người nói tiếng nước ngoài rất khó hiểu. Hàm logarit tự nhiên $\\ln(\\cdot)$ giống như một người phiên dịch: Nó 'dịch' hàm mũ $e^C$ thành con số $C$ mộc mạc đời thường, giúp chúng ta cộng trừ nhân chia dễ dàng!",
        "plain_explanation": "Vì hàm logarit tự nhiên là hàm đồng biến tăng nghiêm ngặt (con số nào to hơn thì logarit của nó cũng to hơn), việc đi tìm $x$ làm cực đại $f_k(x)$ hoàn toàn tương đương với việc đi tìm $x$ làm cực đại $\\ln f_k(x)$ mà không làm sai lệch vị trí nghiệm tối ưu.",
        "faq": "Tại sao lại có dấu trừ trước $\\frac{1}{2} (x - \\mu_k)^T \\Sigma_k^{-1} (x - \\mu_k)$? Trả lời: Dấu trừ thể hiện sự phạt khoảng cách: Bạn càng đi xa tâm bao nhiêu thì điểm số Log-Likelihood bị trừ càng nhiều bấy nhiêu!"
    },
    "key_takeaways": [
        "Log-Likelihood: $\\ln f_k(x) = -\\frac{p}{2}\\ln(2\\pi) - \\frac{1}{2}\\ln|\\Sigma_k| - \\frac{1}{2}(x - \\mu_k)^T \\Sigma_k^{-1} (x - \\mu_k)$.",
        "Phép logarit triệt tiêu hàm mũ $e$, giữ nguyên thứ tự độ lớn xác suất.",
        "Log-Likelihood tỷ lệ nghịch với khoảng cách Mahalanobis."
    ]
}

disc_upgrades[51] = {
    "title": "Parameter Estimation - Ước Lượng Hợp Lý Cực Đại (MLE) Trong Bài Tập BT2",
    "category": "Biến đổi toán học",
    "lecturer_voice": "Chào các bạn! Slide 51 kết nối trực tiếp lý thuyết vào từng dòng code Python trong file notebook Bài tập 2 (BT2_MSHV.ipynb)! Trong thực tế, các tham số \\mu_k, \\Sigma_k và \\pi_k không tự nhiên rơi từ trên trời xuống; chúng ta phải ước lượng chúng từ tập dữ liệu huấn luyện (Training Set) bằng Phương pháp Ước lượng Hợp lý Cực đại (Maximum Likelihood Estimation - MLE). Hãy cùng tôi xem xét công thức ước lượng của 3 tham số này và đối chiếu với hàm `estimate_mvns` và `estimate_mvns_diag` trong BT2!",
    "math_breakdown": {
        "has_math": True,
        "formula_name": "Ước lượng Tham số Gauss bằng MLE & Cài đặt Code BT2",
        "original_form": "$\\hat{\\pi}_k = \\frac{n_k}{n}, \\quad \\hat{\\mu}_k = \\frac{1}{n_k} \\sum_{i \\in C_k} x_i, \\quad \\hat{\\Sigma}_k = \\frac{1}{n_k - 1} \\sum_{i \\in C_k} (x_i - \\hat{\\mu}_k)(x_i - \\hat{\\mu}_k)^T$",
        "method": "Ước lượng Hợp lý Cực đại (MLE) & Hiệu chỉnh Mẫu số Không Chệch",
        "steps": [
            {
                "step_num": 1,
                "title": "Ước lượng Xác suất Tiên nghiệm (Prior MLE)",
                "latex": "\\hat{\\pi}_k = \\frac{n_k}{n} = \\frac{\\text{Số lượng mẫu thuộc lớp } k}{\\text{Tổng số lượng mẫu trong tập train}}",
                "explanation": "Đếm tỷ lệ xuất hiện thực nghiệm của từng lớp. Trong Python BT2: `prior_c = len(X[y == c]) / len(X)`.",
                "method_used": "Tần suất tiên nghiệm thực nghiệm"
            },
            {
                "step_num": 2,
                "title": "Ước lượng Vector Trung bình (Mean Vector MLE)",
                "latex": "\\hat{\\mu}_k = \\frac{1}{n_k} \\sum_{i: y_i = k} x_i \\in \\mathbb{R}^p",
                "explanation": "Trung bình cộng các vector đặc trưng của các quan sát thuộc lớp $k$. Trong Python BT2: `mu_c = np.mean(X[y == c], axis=0)`.",
                "method_used": "Kỳ vọng mẫu nhiều chiều"
            },
            {
                "step_num": 3,
                "title": "Ước lượng Ma trận Hiệp phương sai Đầy đủ trong QDA (Full Covariance MLE)",
                "latex": "\\hat{\\Sigma}_k^{\\text{QDA}} = \\frac{1}{n_k - 1} \\sum_{i: y_i = k} (x_i - \\hat{\\mu}_k)(x_i - \\hat{\\mu}_k)^T \\in \\mathbb{R}^{p \\times p}",
                "explanation": "Mỗi lớp có một ma trận riêng đầy đủ. Trong Python BT2: `Sigma_c = np.cov(X[y == c], rowvar=False)`. Số lượng tham số cần ước lượng là $K \\times \\frac{p(p+1)}{2}$.",
                "method_used": "Hiệp phương sai mẫu đầy đủ theo lớp (QDA)"
            },
            {
                "step_num": 4,
                "title": "Ước lượng Ma trận Hiệp phương sai Dùng chung trong LDA (Pooled Covariance)",
                "latex": "\\hat{\\Sigma}^{\\text{LDA}} = \\frac{1}{n - K} \\sum_{k=1}^K \\sum_{i: y_i = k} (x_i - \\hat{\\mu}_k)(x_i - \\hat{\\mu}_k)^T = \\sum_{k=1}^K \\frac{n_k - 1}{n - K} \\hat{\\Sigma}_k",
                "explanation": "Tất cả các lớp dùng chung 1 ma trận duy nhất bằng cách cộng gộp các ma trận phân tán lại. Số lượng tham số giảm xuống chỉ còn $\\frac{p(p+1)}{2}$.",
                "method_used": "Gộp hiệp phương sai (LDA)"
            },
            {
                "step_num": 5,
                "title": "Ước lượng Ma trận Hiệp phương sai Đường chéo trong GNB (Diagonal Covariance)",
                "latex": "\\hat{\\Sigma}_k^{\\text{GNB}} = \\text{diag}(\\hat{\\sigma}_{k1}^2, \\dots, \\hat{\\sigma}_{kp}^2) \\quad \\text{với } \\hat{\\sigma}_{kj}^2 = \\frac{1}{n_k - 1} \\sum_{i: y_i = k} (x_{ij} - \\hat{\\mu}_{kj})^2",
                "explanation": "Ép toàn bộ các hiệp phương sai ngoài đường chéo bằng 0. Trong Python BT2: `Sigma_c = np.diag(np.var(X[y == c], axis=0, ddof=1))`. Số tham số chỉ còn $K \\times p$!",
                "method_used": "Giả định độc lập có điều kiện Naive Bayes"
            }
        ],
        "significance": "Chỉ rõ sự khác biệt then chốt giữa 3 mô hình trong bài tập BT2: Điểm khác biệt duy nhất nằm ở cấu trúc ước lượng ma trận $\\hat{\\Sigma}_k$!"
    },
    "slow_learner_corner": {
        "analogy": "Bạn đi may quần áo: QDA giống như may đo riêng từng centimet cho từng người (tốn nhiều vải và công sức). LDA giống như may đồng phục cùng một kích thước cho cả lớp (tiết kiệm vải, ai mặc cũng vừa tạm). Gaussian Naive Bayes giống như may áo thun freesize co giãn (chỉ cần đo chiều dài, bỏ qua số đo vòng ngực vòng eo, cực kỳ nhanh gọn)!",
        "plain_explanation": "Trong file `BT2_MSHV.ipynb`, giảng viên yêu cầu bạn hoàn thành 2 hàm: Hàm `estimate_mvns` dùng cho QDA (dùng `np.cov`), và hàm `estimate_mvns_diag` dùng cho GNB (dùng `np.diag(np.var)`). Đây chính là hiện thân bằng mã nguồn của Slide 51 này!",
        "faq": "Tại sao trong GNB phải có `ddof=1` khi gọi `np.var`? Trả lời: `ddof=1` (Delta Degrees of Freedom = 1) để chia cho $n_k - 1$ thay vì $n_k$, đảm bảo ước lượng phương sai là không chệch, đồng bộ với hàm `np.cov`."
    },
    "key_takeaways": [
        "Prior: $\\hat{\\pi}_k = n_k / n$; Mean: $\\hat{\\mu}_k = \\text{mean}(X_k)$.",
        "QDA: $\\hat{\\Sigma}_k$ riêng biệt đầy đủ (dùng `np.cov`).",
        "LDA: $\\hat{\\Sigma}$ gộp dùng chung cho mọi lớp.",
        "Gaussian Naive Bayes: $\\hat{\\Sigma}_k$ đường chéo riêng (dùng `np.diag(np.var)`)."
    ]
}

disc_upgrades[52] = {
    "title": "Posterior Probability - Ráp Phân Phối Gauss Vào Định Lý Bayes",
    "category": "Biến đổi toán học",
    "lecturer_voice": "Chào các bạn! Slide 52 thực hiện phép lắp ghép toán học vĩ đại: Đưa hàm mật độ Gauss f_k(x) từ Slide 49 và xác suất tiên nghiệm \\pi_k vào Định lý Bayes từ Slide 15. Kết quả là ta thu được công thức hoàn chỉnh để tính xác suất hậu nghiệm P(y=k | X=x) cho bất kỳ điểm dữ liệu nào!",
    "math_breakdown": {
        "has_math": True,
        "formula_name": "Công thức Xác suất Hậu nghiệm Gauss Đa biến Hoàn chỉnh",
        "original_form": "$P(y = k \\mid X = x) = \\frac{\\pi_k \\frac{1}{(2\\pi)^{p/2} |\\Sigma_k|^{1/2}} \\exp\\left( -\\frac{1}{2} (x - \\mu_k)^T \\Sigma_k^{-1} (x - \\mu_k) \\right)}{\\sum_{j=1}^K \\pi_j \\frac{1}{(2\\pi)^{p/2} |\\Sigma_j|^{1/2}} \\exp\\left( -\\frac{1}{2} (x - \\mu_j)^T \\Sigma_j^{-1} (x - \\mu_j) \\right)}$",
        "method": "Thay thế hàm mật độ tham số vào định lý Bayes",
        "steps": [
            {
                "step_num": 1,
                "title": "Thay thế biểu thức tử số",
                "latex": "\\text{Tử số}_k = \\pi_k f_k(x) = \\pi_k \\frac{1}{(2\\pi)^{p/2} |\\Sigma_k|^{1/2}} \\exp\\left( -\\frac{1}{2} (x - \\mu_k)^T \\Sigma_k^{-1} (x - \\mu_k) \\right)",
                "explanation": "Đóng góp không chuẩn hóa của riêng lớp $k$ đối với quan sát $x$.",
                "method_used": "Nhân Prior với Likelihood Gauss"
            },
            {
                "step_num": 2,
                "title": "Thay thế biểu thức mẫu số",
                "latex": "\\text{Mẫu số} = P(X = x) = \\sum_{j=1}^K \\pi_j f_j(x)",
                "explanation": "Tổng đóng góp của toàn bộ $K$ quả chuông Gauss trong không gian.",
                "method_used": "Luật xác suất toàn phần Gauss hỗn hợp (GMM)"
            },
            {
                "step_num": 3,
                "title": "Triệt tiêu hằng số chung (2\\pi)^{p/2} nếu mọi lớp có cùng mẫu số",
                "latex": "P(y = k \\mid X = x) = \\frac{\\pi_k |\\Sigma_k|^{-1/2} \\exp\\left( -\\frac{1}{2} d_{\\Sigma_k}^2(x, \\mu_k) \\right)}{\\sum_{j=1}^K \\pi_j |\\Sigma_j|^{-1/2} \\exp\\left( -\\frac{1}{2} d_{\\Sigma_j}^2(x, \\mu_j) \\right)}",
                "explanation": "Hằng số $(2\\pi)^{p/2}$ xuất hiện ở cả tử số và mọi số hạng của mẫu số nên bị triệt tiêu hoàn toàn, làm công thức gọn gàng hơn đáng kể.",
                "method_used": "Rút gọn thừa số chung tử và mẫu"
            }
        ],
        "significance": "Công thức tính xác suất hậu nghiệm chính xác tuyệt đối của mô hình Phân loại Gauss nhiều chiều."
    },
    "slow_learner_corner": {
        "analogy": "Bạn có 3 ngọn hải đăng phát sáng trong đêm ($K = 3$). Độ sáng bạn nhìn thấy từ ngọn hải đăng thứ $k$ là $\\pi_k f_k(x)$. Xác suất bạn đang ở gần ngọn hải đăng $k$ nhất chính là độ sáng của ngọn đó chia cho tổng độ sáng của cả 3 ngọn cộng lại!",
        "plain_explanation": "Công thức nhìn có vẻ dài dòng và đáng sợ, nhưng bản chất của nó chỉ là: Lấy độ cao của quả chuông lớp $k$ chia cho tổng độ cao của tất cả các quả chuông tại điểm $x$.",
        "faq": "Tại sao máy tính không tính trực tiếp công thức này mà lại chuyển sang hàm log $\\delta_k(x)$? Trả lời: Vì hàm $\\exp(-\\frac{1}{2} d^2)$ khi $d$ lớn sẽ sinh ra những con số siêu nhỏ như $10^{-50}$, máy tính sẽ bị lỗi Underflow (làm tròn thành số 0). Chuyển sang hàm log sẽ giúp tính toán ổn định tuyệt đối!"
    },
    "key_takeaways": [
        "Xác suất hậu nghiệm là tỷ số giữa đóng góp của lớp $k$ trên tổng đóng góp của $K$ lớp.",
        "Hằng số $(2\\pi)^{p/2}$ tự động triệt tiêu ở cả tử và mẫu.",
        "Cơ sở toán học dẫn tới hàm phân biệt $\\delta_k(x)$ qua phép biến đổi logarit."
    ]
}

disc_upgrades[53] = {
    "title": "Discriminant Function - Dẫn Xuất Hàm Phân Biệt \\delta_k(x) Bằng Phép Logarit",
    "category": "Biến đổi toán học",
    "lecturer_voice": "Chào các bạn! Slide 53 là bước ngoặt quyết định chuyển đổi từ Xác suất Hậu nghiệm phức tạp sang Hàm Phân Biệt (Discriminant Function) \\delta_k(x) cực kỳ thanh lịch. Bằng cách lấy logarit tự nhiên ln P(y=k | x) và vứt bỏ toàn bộ các số hạng hằng số giống nhau ở mọi lớp, chúng ta thu được hàm chấm điểm \\delta_k(x). Lớp nào có điểm \\delta_k(x) cao nhất sẽ là lớp chiến thắng!",
    "math_breakdown": {
        "has_math": True,
        "formula_name": "Dẫn Xuất Tường Minh Hàm Phân Biệt \\delta_k(x) (Discriminant Function Derivation)",
        "original_form": "$\\delta_k(x) = \\ln P(y=k \\mid X=x) + \\text{const} = \\ln \\pi_k - \\frac{1}{2} \\ln |\\Sigma_k| - \\frac{1}{2} (x - \\mu_k)^T \\Sigma_k^{-1} (x - \\mu_k)$",
        "method": "Logarit tự nhiên đơn điệu tăng & Triệt tiêu các hằng số không phụ thuộc k",
        "steps": [
            {
                "step_num": 1,
                "title": "Bảo toàn vị trí cực đại qua hàm logarit tự nhiên",
                "latex": "\\hat{y} = \\arg\\max_k P(y = k \\mid X = x) \\iff \\hat{y} = \\arg\\max_k \\ln P(y = k \\mid X = x)",
                "explanation": "Vì hàm $f(t) = \\ln(t)$ là hàm đơn điệu tăng nghiêm ngặt trên $(0, \\infty)$, giá trị $k$ làm cực đại hóa $P(y=k|x)$ cũng chính là giá trị $k$ làm cực đại hóa $\\ln P(y=k|x)$.",
                "method_used": "Tính chất bảo toàn thứ tự của hàm đơn điệu"
            },
            {
                "step_num": 2,
                "title": "Khai triển logarit của xác suất hậu nghiệm",
                "latex": "\\ln P(y = k \\mid X = x) = \\ln [\\pi_k f_k(x)] - \\ln [P(X = x)] = \\ln \\pi_k + \\ln f_k(x) - \\ln P(x)",
                "explanation": "Logarit của một thương bằng hiệu hai logarit; logarit của một tích bằng tổng hai logarit.",
                "method_used": "Khai triển đại số logarit"
            },
            {
                "step_num": 3,
                "title": "Vứt bỏ số hạng mẫu số -\\ln P(x)",
                "latex": "\\ln P(x) \\text{ không phụ thuộc vào } k \\implies \\arg\\max_k [\\ln \\pi_k + \\ln f_k(x) - \\ln P(x)] = \\arg\\max_k [\\ln \\pi_k + \\ln f_k(x)]",
                "explanation": "Số hạng $-\\ln P(x)$ là giống hệt nhau đối với mọi lớp $k = 1, \\dots, K$. Khi so sánh các lớp với nhau để tìm người chiến thắng, ta hoàn toàn có thể bỏ qua số hạng này!",
                "method_used": "Loại bỏ số hạng không phụ thuộc biến tối ưu"
            },
            {
                "step_num": 4,
                "title": "Thay thế biểu thức Log-Likelihood Gauss từ Slide 50",
                "latex": "\\ln \\pi_k + \\ln f_k(x) = \\ln \\pi_k - \\frac{p}{2} \\ln(2\\pi) - \\frac{1}{2} \\ln |\\Sigma_k| - \\frac{1}{2} (x - \\mu_k)^T \\Sigma_k^{-1} (x - \\mu_k)",
                "explanation": "Ráp công thức $\\ln f_k(x)$ đã khai triển ở Slide 50 vào biểu thức.",
                "method_used": "Thay thế tương đương giải tích"
            },
            {
                "step_num": 5,
                "title": "Vứt bỏ hằng số toàn cục -\\frac{p}{2}\\ln(2\\pi) thu được Hàm Phân Biệt \\delta_k(x)",
                "latex": "\\delta_k(x) = \\ln \\pi_k - \\frac{1}{2} \\ln |\\Sigma_k| - \\frac{1}{2} (x - \\mu_k)^T \\Sigma_k^{-1} (x - \\mu_k)",
                "explanation": "Số hạng $-\\frac{p}{2}\\ln(2\\pi)$ là một hằng số phổ quát không phụ thuộc vào bất kỳ lớp $k$ nào. Bỏ qua nó, ta thu được Hàm Phân Biệt Tổng Quát $\\delta_k(x)$!",
                "method_used": "Rút gọn dạng chính tắc của hàm phân biệt"
            }
        ],
        "significance": "Định hình cấu trúc hàm chấm điểm cốt lõi: $\\delta_k(x)$ gồm 3 thành phần rõ ràng: (1) Điểm thưởng ưu tiên gốc $\\ln \\pi_k$; (2) Điểm phạt thể tích cụm $-\\frac{1}{2}\\ln|\\Sigma_k|$; (3) Điểm phạt khoảng cách $-\\frac{1}{2} d_{\\text{Maha}}^2$."
    },
    "slow_learner_corner": {
        "analogy": "Hàm $\\delta_k(x)$ giống như một bảng chấm điểm hồ sơ xin việc: Bạn bắt đầu với điểm ưu tiên sẵn có của nhóm ($\ln \\pi_k$); sau đó bạn bị trừ điểm nếu nhóm đó có độ phân tán quá rộng loãng ($-\\frac{1}{2}\\ln|\\Sigma_k|$); và cuối cùng bạn bị trừ điểm rất nặng nếu hồ sơ của bạn nằm cách xa trung tâm của nhóm ($-\\frac{1}{2} d_{\\text{Maha}}^2$). Nhóm nào chấm cho bạn tổng điểm $\\delta_k(x)$ cao nhất, bạn sẽ được nhận vào nhóm đó!",
        "plain_explanation": "Toàn bộ việc phân loại của máy tính bây giờ chỉ đơn giản là: Lấy vector $x$ thế vào công thức $\\delta_k(x)$ của từng lớp, tính ra $K$ con số thực, rồi xem con số nào to nhất (`np.argmax`). Nhanh, chuẩn xác và không bao giờ sợ bị lỗi chia cho 0 hay tràn số!",
        "faq": "Tại sao lại có dấu trừ trước $\\frac{1}{2}\\ln|\\Sigma_k|$? Trả lời: Vì một cụm dữ liệu có thể tích $|\\Sigma_k|$ càng lớn tức là dữ liệu bị loãng, mật độ tại mỗi điểm sẽ bị giảm xuống, do đó phải bị trừ điểm."
    },
    "key_takeaways": [
        "Hàm phân biệt: $\\delta_k(x) = \\ln \\pi_k - \\frac{1}{2} \\ln |\\Sigma_k| - \\frac{1}{2} (x - \\mu_k)^T \\Sigma_k^{-1} (x - \\mu_k)$.",
        "Quy tắc quyết định: $\\hat{y} = \\arg\\max_k \\delta_k(x)$.",
        "Được suy ra từ phép lấy logarit tự nhiên và loại bỏ các hằng số không phụ thuộc $k$."
    ]
}

disc_upgrades[54] = {
    "title": "Quadratic Discriminant Analysis (QDA) - Bản Chất Bậc Hai & Đường Biên Cong",
    "category": "Biến đổi toán học",
    "lecturer_voice": "Chào các bạn! Slide 54 đi sâu vào giải thuật đầu tiên trong bài tập BT2: Phân Tích Phân Biệt Bậc Hai (Quadratic Discriminant Analysis - QDA). Trong QDA, mỗi lớp k được tự do sở hữu một ma trận hiệp phương sai riêng biệt \\Sigma_k. Khi ta khai triển dạng toàn phương khoảng cách Mahalanobis, số hạng bậc hai x^T \\Sigma_k^{-1} x xuất hiện. Vì ma trận \\Sigma_k của các lớp khác nhau, số hạng bậc hai này KHÔNG THỂ TRIỆT TIÊU, tạo nên phương trình mặt bậc hai (đường cong parabol, elip, hyperbol) làm ranh giới quyết định!",
    "math_breakdown": {
        "has_math": True,
        "formula_name": "Giải Phẫu Hàm Phân Biệt QDA & Bản Chất Biên Quyết Định Bậc Hai",
        "original_form": "$\\delta_k(x) = -\\frac{1}{2} x^T \\Sigma_k^{-1} x + x^T \\Sigma_k^{-1} \\mu_k - \\frac{1}{2} \\mu_k^T \\Sigma_k^{-1} \\mu_k - \\frac{1}{2} \\ln |\\Sigma_k| + \\ln \\pi_k$",
        "method": "Khai triển dạng toàn phương nhị thức & Phương trình mặt bậc hai (Quadric Surfaces)",
        "steps": [
            {
                "step_num": 1,
                "title": "Khai triển dạng toàn phương khoảng cách Mahalanobis",
                "latex": "(x - \\mu_k)^T \\Sigma_k^{-1} (x - \\mu_k) = x^T \\Sigma_k^{-1} x - x^T \\Sigma_k^{-1} \\mu_k - \\mu_k^T \\Sigma_k^{-1} x + \\mu_k^T \\Sigma_k^{-1} \\mu_k",
                "explanation": "Áp dụng tính chất phân phối của phép nhân ma trận. Vì $\\Sigma_k^{-1}$ là ma trận đối xứng, đại lượng vô hướng $x^T \\Sigma_k^{-1} \\mu_k = (\\mu_k^T \\Sigma_k^{-1} x)^T = \\mu_k^T \\Sigma_k^{-1} x$. Hai số hạng ở giữa gộp lại thành $-2 x^T \\Sigma_k^{-1} \\mu_k$.",
                "method_used": "Khai triển dạng toàn phương đối xứng"
            },
            {
                "step_num": 2,
                "title": "Ráp vào hàm \\delta_k(x) và nhóm theo các bậc lũy thừa của x",
                "latex": "\\delta_k(x) = \\underbrace{-\\frac{1}{2} x^T \\Sigma_k^{-1} x}_{\\text{Số hạng bậc 2}} + \\underbrace{x^T (\\Sigma_k^{-1} \\mu_k)}_{\\text{Số hạng bậc 1 (Tuyến tính)}} + \\underbrace{\\left[ -\\frac{1}{2} \\mu_k^T \\Sigma_k^{-1} \\mu_k - \\frac{1}{2} \\ln |\\Sigma_k| + \\ln \\pi_k \\right]}_{\\text{Số hạng bậc 0 (Hằng số độc lập với } x)}",
                "explanation": "Ta thấy rõ ràng $\\delta_k(x)$ là một đa thức bậc hai hoàn chỉnh theo biến vector $x$.",
                "method_used": "Phân loại đơn thức theo bậc đại số"
            },
            {
                "step_num": 3,
                "title": "Thiết lập phương trình biên quyết định giữa hai lớp j và k",
                "latex": "\\delta_j(x) - \\delta_k(x) = 0 \\iff x^T \\left[ \\frac{1}{2} (\\Sigma_k^{-1} - \\Sigma_j^{-1}) \\right] x + x^T (\\Sigma_j^{-1} \\mu_j - \\Sigma_k^{-1} \\mu_k) + C_{jk} = 0",
                "explanation": "Vì trong QDA, $\\Sigma_j \\ne \\Sigma_k$ (mỗi lớp có ma trận hiệp phương sai riêng), nên hiệu $\\Sigma_k^{-1} - \\Sigma_j^{-1} \\ne \\mathbf{0}$! Số hạng bậc hai $x^T (\\Sigma_k^{-1} - \\Sigma_j^{-1}) x$ KHÔNG BỊ TRIỆT TIÊU!",
                "method_used": "Phương trình mặt đẳng trị bậc hai"
            },
            {
                "step_num": 4,
                "title": "Hình dạng hình học của biên quyết định QDA",
                "latex": "\\text{Phương trình dạng } x^T A x + b^T x + c = 0 \\implies \\text{Mặt bậc hai (Elip, Parabol, Hyperbol)}",
                "explanation": "Trong không gian 2D ($p = 2$), phương trình này tạo thành các đường conic cong uốn lượn (parabol, elip, hoặc hyperbol). Trong không gian $p$ chiều, nó là một siêu mặt cong bậc hai.",
                "method_used": "Phân loại mặt conic đa chiều"
            }
        ],
        "significance": "Chứng minh toán học giải thích vì sao trong notebook BT2, đường biên quyết định của QDA luôn luôn là ĐƯỜNG CONG uốn lượn linh hoạt bao bọc quanh các lớp dữ liệu."
    },
    "slow_learner_corner": {
        "analogy": "QDA giống như một nghệ nhân may đo cao cấp: Từng khách hàng được đo riêng từng đường cong cơ thể. Bộ quần áo may ra ôm sát tuyệt đối vào thân hình (Low Bias). Nhưng nếu hôm sau khách hàng tăng cân nhẹ hay vận động mạnh, bộ đồ rất dễ bị rách (High Variance / Overfitting)!",
        "plain_explanation": "Tại sao QDA lại có biên cong? Rất đơn giản: Vì lớp 1 có hình dáng quả chuông khác lớp 2. Khi hai quả chuông có độ phình và độ nghiêng khác nhau giao nhau, đường giao tuyến giữa chúng bắt buộc phải là một đường cong uốn lượn!",
        "faq": "Trong bài tập BT2, vì sao QDA lại đạt độ chính xác (Test Accuracy) cao nhất? Trả lời: Vì theo cơ chế phát sinh dữ liệu của BT2, lớp 2 có ma trận hiệp phương sai phụ thuộc MSHV của bạn (khác hoàn toàn lớp 1 và lớp 3). Dữ liệu thật vốn dĩ có ma trận khác nhau, nên QDA khớp đúng bản chất tự nhiên của dữ liệu nhất!"
    },
    "key_takeaways": [
        "QDA giả định mỗi lớp có ma trận hiệp phương sai riêng biệt $\\Sigma_k$.",
        "Số hạng bậc hai $x^T \\Sigma_k^{-1} x$ không bị triệt tiêu vì $\\Sigma_j \\ne \\Sigma_k$.",
        "Biên quyết định của QDA là mặt cong bậc hai (Parabol, Elip, Hyperbol).",
        "Độ chệch thấp (Low Bias), linh hoạt cao nhưng cần nhiều dữ liệu để tránh Overfitting."
    ]
}

disc_upgrades[55] = {
    "title": "Linear Discriminant Analysis (LDA) - Giả Định Hiệp Phương Sai Bằng Nhau & Biên Tuyến Tính",
    "category": "Biến đổi toán học",
    "lecturer_voice": "Chào các bạn! Slide 55 dẫn xuất giải thuật thứ hai trong bài tập BT2: Phân Tích Phân Biệt Tuyến Tính (Linear Discriminant Analysis - LDA). Khác với QDA, LDA đưa ra một giả định đơn giản hóa cực kỳ thông minh: Tất cả các lớp đều dùng chung MỘT ma trận hiệp phương sai duy nhất: \\Sigma_k = \\Sigma. Hãy cùng tôi quan sát điều kỳ diệu xảy ra: Số hạng bậc hai x^T \\Sigma^{-1} x giống hệt nhau ở mọi lớp và bị TRIỆT TIÊU HOÀN TOÀN khi so sánh! Hàm phân biệt trở thành một hàm tuyến tính thuần túy, và đường biên biến thành một ĐƯỜNG THẲNG tắp!",
    "math_breakdown": {
        "has_math": True,
        "formula_name": "Sự Triệt Tiêu Số Hạng Bậc Hai & Dẫn Xuất Hàm Tuyến Tính LDA",
        "original_form": "$\\Sigma_k = \\Sigma \\implies \\delta_k(x) = x^T \\Sigma^{-1} \\mu_k - \\frac{1}{2} \\mu_k^T \\Sigma^{-1} \\mu_k + \\ln \\pi_k$",
        "method": "Giả định đồng nhất hiệp phương sai (Homoscedasticity) & Triệt tiêu đại số",
        "steps": [
            {
                "step_num": 1,
                "title": "Giả định cốt lõi của LDA (Homoscedasticity Assumption)",
                "latex": "\\Sigma_1 = \\Sigma_2 = \\dots = \\Sigma_K = \\Sigma \\in \\mathbb{R}^{p \\times p}",
                "explanation": "Giả định rằng tất cả các lớp có cùng độ tản mát và cùng hướng xoay elip trong không gian, chỉ khác nhau về vị trí tâm $\\mu_k$.",
                "method_used": "Đồng nhất ma trận hiệp phương sai"
            },
            {
                "step_num": 2,
                "title": "Quan sát hai số hạng không còn phụ thuộc vào chỉ số k",
                "latex": "-\\frac{1}{2} \\ln |\\Sigma_k| = -\\frac{1}{2} \\ln |\\Sigma| = \\text{const} \\quad \\text{và} \\quad -\\frac{1}{2} x^T \\Sigma_k^{-1} x = -\\frac{1}{2} x^T \\Sigma^{-1} x",
                "explanation": "Khi $\\Sigma_k = \\Sigma$: (1) Định thức $|\\Sigma|$ giống nhau ở mọi lớp $\\implies$ bỏ qua; (2) Số hạng bậc hai $-\\frac{1}{2} x^T \\Sigma^{-1} x$ giống hệt nhau ở mọi lớp đối với cùng một điểm $x$ $\\implies$ bỏ qua!",
                "method_used": "Loại bỏ số hạng bất biến theo chỉ số lớp"
            },
            {
                "step_num": 3,
                "title": "Rút gọn thành Hàm Phân Biệt Tuyến Tính LDA",
                "latex": "\\delta_k(x) = x^T \\underbrace{(\\Sigma^{-1} \\mu_k)}_{w_k} + \\underbrace{\\left[ -\\frac{1}{2} \\mu_k^T \\Sigma^{-1} \\mu_k + \\ln \\pi_k \\right]}_{b_k} = w_k^T x + b_k",
                "explanation": "Toàn bộ thành phần phi tuyến tính bậc hai đã biến mất! $\\delta_k(x)$ trở thành một hàm tuyến tính dạng phương trình đường thẳng $w_k^T x + b_k$, trong đó vector trọng số là $w_k = \\Sigma^{-1} \\mu_k$ và hệ số tự do là $b_k$.",
                "method_used": "Tuyến tính hóa hàm phân biệt"
            },
            {
                "step_num": 4,
                "title": "Thiết lập phương trình biên quyết định giữa hai lớp j và k",
                "latex": "\\delta_j(x) - \\delta_k(x) = 0 \\iff (w_j - w_k)^T x + (b_j - b_k) = 0 \\iff w_{jk}^T x + b_{jk} = 0",
                "explanation": "Hiệu của hai hàm tuyến tính luôn là một hàm tuyến tính! Phương trình $w_{jk}^T x + b_{jk} = 0$ là phương trình của một SIÊU PHẲNG (Hyperplane). Trong không gian 2D, nó là một ĐƯỜNG THẲNG TUYỆT ĐỐI!",
                "method_used": "Phương trình siêu phẳng phân chia tuyến tính"
            }
        ],
        "significance": "Giải thích cội nguồn bản chất vì sao LDA luôn sinh ra ĐƯỜNG BIÊN TUYẾN TÍNH THẲNG TẮP trong mọi bài toán, bao gồm cả đồ thị trực quan hóa của BT2!"
    },
    "slow_learner_corner": {
        "analogy": "Hãy tưởng tượng bạn so sánh tài sản của hai người bạn: Bạn muốn biết ai giàu hơn, bạn không cần quan tâm đến số tiền trợ cấp 5 triệu đồng mà cả hai người đều nhận được từ nhà trường (số hạng bậc hai giống nhau). Bạn chỉ cần so sánh các nguồn thu nhập riêng của từng người! Việc vứt bỏ số tiền trợ cấp chung giống hệt như việc triệt tiêu số hạng $-\\frac{1}{2} x^T \\Sigma^{-1} x$, biến phép so sánh phức tạp thành một phép so sánh đường thẳng đơn giản.",
        "plain_explanation": "Tại sao lại chuộng LDA khi QDA linh hoạt hơn? Vì LDA chỉ cần ước lượng DUY NHẤT 1 ma trận hiệp phương sai chung $\\Sigma$. Nếu bạn có ít dữ liệu, LDA cực kỳ ổn định, không bao giờ bị méo mó đường biên lung tung như QDA (Variance rất thấp).",
        "faq": "Nếu các lớp thực sự có ma trận hiệp phương sai khác nhau thì LDA có chạy được không? Trả lời: Vẫn chạy được bình thường! Nhưng đường biên thẳng của LDA sẽ có độ chệch (Bias) cao hơn và có thể đạt độ chính xác thấp hơn QDA đôi chút."
    },
    "key_takeaways": [
        "Giả định cốt lõi của LDA: Dùng chung 1 ma trận hiệp phương sai $\\Sigma_k = \\Sigma$.",
        "Số hạng bậc hai $-\\frac{1}{2} x^T \\Sigma^{-1} x$ tự động triệt tiêu khi so sánh các lớp.",
        "Hàm phân biệt tuyến tính: $\\delta_k(x) = w_k^T x + b_k$ với $w_k = \\Sigma^{-1} \\mu_k$.",
        "Biên quyết định của LDA luôn luôn là Siêu phẳng / Đường thẳng tuyến tính."
    ]
}

disc_upgrades[56] = {
    "title": "CDA Classifier - Sự Tương Đương Giữa CDA Hình Học & Gaussian LDA Xác Suất",
    "category": "Chứng minh định lý",
    "lecturer_voice": "Chào các bạn! Slide 56 chứng minh một kết quả học thuật tuyệt mỹ: Hai con đường xuất phát từ hai trường phái hoàn toàn khác nhau — một bên là CDA tiếp cận thuần túy hình học khoảng cách Mahalanobis d_W^2(x, g_k), một bên là Gaussian LDA tiếp cận xác suất Bayes cực đại hóa hàm mật độ — lại đi đến CÙNG MỘT ĐÍCH ĐẾN TOÁN HỌC DUY NHẤT khi các lớp có xác suất tiên nghiệm bằng nhau (\\pi_k = 1/K)! Đây là minh chứng hùng hồn cho sự nhất quán và vẻ đẹp vĩnh cửu của toán học học máy.",
    "math_breakdown": {
        "has_math": True,
        "formula_name": "Chứng minh Sự Tương Đương Toán học Tuyệt đối: CDA Geometric $\\equiv$ Gaussian LDA",
        "original_form": "$\\arg\\min_k d_W^2(x, g_k) \\equiv \\arg\\max_k \\delta_k^{\\text{LDA}}(x) \\quad \\text{khi } \\pi_k = \\frac{1}{K}$",
        "method": "Khai triển khoảng cách Mahalanobis & Tương đương cực trị ngược chiều",
        "steps": [
            {
                "step_num": 1,
                "title": "Quy tắc quyết định của CDA hình học",
                "latex": "\\hat{y}_{\\text{CDA}} = \\arg\\min_k d_W^2(x, g_k) \\iff \\hat{y}_{\\text{CDA}} = \\arg\\max_k \\left[ -\\frac{1}{2} d_W^2(x, g_k) \\right]",
                "explanation": "Cực tiểu hóa khoảng cách bình phương $d_W^2$ hoàn toàn tương đương với việc cực đại hóa giá trị đối dấu $-\\frac{1}{2} d_W^2$.",
                "method_used": "Đảo chiều bài toán tối ưu qua phép nhân số âm"
            },
            {
                "step_num": 2,
                "title": "Khai triển khoảng cách Mahalanobis theo biến x",
                "latex": "-\\frac{1}{2} d_W^2(x, g_k) = -\\frac{1}{2} (x - g_k)^T W^{-1} (x - g_k) = -\\frac{1}{2} x^T W^{-1} x + x^T W^{-1} g_k - \\frac{1}{2} g_k^T W^{-1} g_k",
                "explanation": "Khai triển nhị thức tích vô hướng tương tự như trong Slide 54.",
                "method_used": "Khai triển dạng toàn phương Mahalanobis"
            },
            {
                "step_num": 3,
                "title": "Vứt bỏ số hạng không phụ thuộc k",
                "latex": "-\\frac{1}{2} x^T W^{-1} x \\text{ giống nhau ở mọi lớp } k \\implies \\arg\\max_k \\left[ -\\frac{1}{2} d_W^2(x, g_k) \\right] = \\arg\\max_k \\left[ x^T W^{-1} g_k - \\frac{1}{2} g_k^T W^{-1} g_k \\right]",
                "explanation": "Vì ma trận $W$ là ma trận dùng chung cho tất cả các lớp, số hạng $-\\frac{1}{2} x^T W^{-1} x$ là giống hệt nhau ở mọi lớp đối với cùng một điểm $x$, ta bỏ qua!",
                "method_used": "Triệt tiêu số hạng bất biến lớp"
            },
            {
                "step_num": 4,
                "title": "Đối chiếu với hàm phân biệt Gaussian LDA khi tiên nghiệm đều",
                "latex": "\\delta_k^{\\text{LDA}}(x) = x^T \\Sigma^{-1} \\mu_k - \\frac{1}{2} \\mu_k^T \\Sigma^{-1} \\mu_k + \\underbrace{\\ln(1/K)}_{\\text{Hằng số giống nhau}} \\equiv x^T W^{-1} g_k - \\frac{1}{2} g_k^T W^{-1} g_k",
                "explanation": "Nhìn hai biểu thức: Với $\\Sigma = W$ và $\\mu_k = g_k$, hai công thức TRÙNG KHÍT NHAU 100%! CDA hình học và Gaussian LDA xác suất thực chất chỉ là hai góc nhìn khác nhau của cùng một thuật toán duy nhất.",
                "method_used": "Đồng nhất thức giải thuật"
            }
        ],
        "significance": "Đập tan sự phân mảnh kiến thức: Giúp học viên hiểu rằng các mô hình hình học khoảng cách và các mô hình xác suất Bayes không hề mâu thuẫn, mà chúng bổ trợ và giải thích cho nhau."
    },
    "slow_learner_corner": {
        "analogy": "Giống như hai người leo núi xuất phát từ hai sườn núi khác nhau: Một người leo từ sườn phía Đông (tiếp cận hình học khoảng cách CDA), một người leo từ sườn phía Tây (tiếp cận xác suất Bayes LDA). Khi lên đến đỉnh núi, họ gặp nhau và nhận ra cả hai đang đứng chung trên một đỉnh núi chân lý duy nhất!",
        "plain_explanation": "Khi ai đó hỏi bạn: 'CDA và LDA khác nhau chỗ nào?', bạn có thể tự tin trả lời: 'Nếu các lớp có số lượng mẫu bằng nhau (tiên nghiệm đều), CDA và LDA cho ra kết quả dự đoán giống hệt nhau từng milimet! Điểm khác biệt duy nhất là LDA có thêm thành phần $\\ln \\pi_k$ để ưu tiên cho những lớp có đông dân cư hơn'.",
        "faq": "Nếu các lớp có số mẫu không bằng nhau ($\\pi_j \\ne \\pi_k$) thì sao? Trả lời: Khi đó LDA sẽ dịch chuyển đường biên về phía lớp ít mẫu hơn để bảo vệ lớp đông mẫu hơn, còn CDA thuần túy hình học sẽ giữ nguyên đường biên ở chính giữa khoảng cách Mahalanobis."
    },
    "key_takeaways": [
        "CDA dựa trên khoảng cách Mahalanobis tới tâm cụm $d_W^2(x, g_k)$.",
        "Khi $\\pi_k = 1/K$, CDA và Gaussian LDA tương đương toán học 100%.",
        "LDA là phiên bản mở rộng của CDA có tính đến xác suất tiên nghiệm $\\ln \\pi_k$."
    ]
}

disc_upgrades[57] = {
    "title": "Gaussian Naive Bayes - Giả Định Độc Lập Có Điều Kiện & Ma Trận Đường Chéo",
    "category": "Biến đổi toán học",
    "lecturer_voice": "Chào các bạn! Slide 57 giải mã thuật toán thứ ba trong bài tập BT2: Gaussian Naive Bayes (GNB). Tại sao lại có chữ 'Naive' (Ngây thơ)? Bởi vì mô hình đưa ra một giả định cực kỳ táo bạo: Khi đã biết nhãn lớp k, TẤT CẢ P BIẾN ĐẶC TRƯNG HOÀN TOÀN ĐỘC LẬP VỚI NHAU! Giả định này ép toàn bộ các hiệp phương sai ngoài đường chéo bằng 0, biến ma trận \\Sigma_k thành một ma trận ĐƯỜNG CHÉO (Diagonal Matrix). Chúng ta sẽ cùng nhau xem xét phép tính toán thần tốc không cần nghịch đảo ma trận của GNB!",
    "math_breakdown": {
        "has_math": True,
        "formula_name": "Giải Phẫu Gaussian Naive Bayes & Cấu Trúc Ma Trận Đường Chéo",
        "original_form": "$\\hat{\\Sigma}_k = \\text{diag}(\\sigma_{k1}^2, \\dots, \\sigma_{kp}^2) \\implies \\delta_k(x) = \\ln \\pi_k - \\frac{1}{2} \\sum_{j=1}^p \\left[ \\ln \\sigma_{kj}^2 + \\frac{(x_j - \\mu_{kj})^2}{\\sigma_{kj}^2} \\right]$",
        "method": "Giả định Độc lập Có điều kiện (Conditional Independence) & Ma trận Đường chéo",
        "steps": [
            {
                "step_num": 1,
                "title": "Giả định độc lập có điều kiện theo lớp (Conditional Independence)",
                "latex": "p(x_1, x_2, \\dots, x_p \\mid y = k) = \\prod_{j=1}^p p(x_j \\mid y = k) = \\prod_{j=1}^p \\frac{1}{\\sqrt{2\\pi \\sigma_{kj}^2}} \\exp\\left( -\\frac{(x_j - \\mu_{kj})^2}{2 \\sigma_{kj}^2} \\right)",
                "explanation": "Mật độ xác suất đồng thời của $p$ biến được phân rã thành tích của $p$ hàm mật độ Gauss 1 chiều riêng lẻ. Không có mối liên hệ tương quan nào giữa các thuộc tính.",
                "method_used": "Phân rã biến cố độc lập có điều kiện"
            },
            {
                "step_num": 2,
                "title": "Cấu trúc ma trận hiệp phương sai đường chéo (Diagonal Matrix)",
                "latex": "\\Sigma_k = \\begin{bmatrix} \\sigma_{k1}^2 & 0 & \\dots & 0 \\\\ 0 & \\sigma_{k2}^2 & \\dots & 0 \\\\ \\vdots & \\vdots & \\ddots & \\vdots \\\\ 0 & 0 & \\dots & \\sigma_{kp}^2 \\end{bmatrix} \\implies |\\Sigma_k| = \\prod_{j=1}^p \\sigma_{kj}^2 \\implies \\ln |\\Sigma_k| = \\sum_{j=1}^p \\ln \\sigma_{kj}^2",
                "explanation": "Định thức của ma trận đường chéo đơn giản bằng tích các phần tử trên đường chéo; logarit định thức bằng tổng các logarit phương sai của từng biến.",
                "method_used": "Đại số ma trận đường chéo"
            },
            {
                "step_num": 3,
                "title": "Nghịch đảo ma trận đường chéo siêu tốc",
                "latex": "\\Sigma_k^{-1} = \\text{diag}\\left( \\frac{1}{\\sigma_{k1}^2}, \\frac{1}{\\sigma_{k2}^2}, \\dots, \\frac{1}{\\sigma_{kp}^2} \\right)",
                "explanation": "Không cần thuật toán khử Gauss-Jordan $O(p^3)$ phức tạp! Nghịch đảo ma trận đường chéo chỉ đơn giản là lấy nghịch đảo $1 / \\sigma_{kj}^2$ của từng phần tử trong thời gian $O(p)$.",
                "method_used": "Nghịch đảo ma trận đường chéo"
            },
            {
                "step_num": 4,
                "title": "Dạng toàn phương phân rã thành tổng các bình phương độc lập",
                "latex": "(x - \\mu_k)^T \\Sigma_k^{-1} (x - \\mu_k) = \\sum_{j=1}^p \\frac{(x_j - \\mu_{kj})^2}{\\sigma_{kj}^2}",
                "explanation": "Hoàn toàn không có các số hạng tích chéo $x_1 x_2$! Biểu thức phân rã thành tổng các bình phương chuẩn hóa (Z-score squared) độc lập của từng biến.",
                "method_used": "Phân rã tọa độ dạng toàn phương"
            },
            {
                "step_num": 5,
                "title": "Hàm phân biệt Gaussian Naive Bayes hoàn chỉnh",
                "latex": "\\delta_k^{\\text{GNB}}(x) = \\ln \\pi_k - \\frac{1}{2} \\sum_{j=1}^p \\left[ \\ln \\sigma_{kj}^2 + \\frac{(x_j - \\mu_{kj})^2}{\\sigma_{kj}^2} \\right]",
                "explanation": "Công thức tính điểm cực kỳ thanh thoát, chỉ cần một vòng lặp qua $p$ biến là xong, không cần bất kỳ phép nhân ma trận đa chiều nào.",
                "method_used": "Dạng chuẩn hàm phân biệt GNB"
            }
        ],
        "significance": "Giải thích vì sao trong notebook BT2, hàm `estimate_mvns_diag` bắt buộc phải dùng `np.diag(np.var(...))` để triệt tiêu các phần tử ngoài đường chéo, và vì sao các elip đồng mức của GNB LUÔN CÓ CÁC TRỤC SONG SONG VỚI TRỤC TỌA ĐỘ."
    },
    "slow_learner_corner": {
        "analogy": "Giả sử bạn đánh giá sức khỏe một người: Bác sĩ Naive Bayes kiểm tra chiều cao riêng, kiểm tra cân nặng riêng, rồi cộng điểm lại độc lập mà hoàn toàn không quan tâm xem người cao thì thường phải nặng cân hơn! Giả định này nghe rất 'ngây thơ' và vô lý ngoài đời, nhưng khi tính toán trên hàng triệu bệnh nhân, nó lại chạy cực kỳ nhanh và đưa ra kết luận chẩn đoán chính xác đến kinh ngạc!",
        "plain_explanation": "Vì ma trận là đường chéo (hiệp phương sai bằng 0), các quả chuông và elip của Naive Bayes KHÔNG BAO GIỜ BỊ XOAY NGHIÊNG! Chúng luôn đứng thẳng đứng hoặc nằm ngang song song tuyệt đối với hệ trục tọa độ Oxy. Đường biên của Naive Bayes nói chung vẫn là đường cong bậc hai (vì phương sai $\\sigma_{kj}^2$ giữa các lớp khác nhau), nhưng là đường cong không có góc xoay nghiêng.",
        "faq": "Độ phức tạp tính toán của GNB so với LDA/QDA là bao nhiêu? Trả lời: GNB chỉ tốn $O(K \\cdot p)$ phép tính (tuyến tính theo số chiều), trong khi LDA/QDA tốn $O(p^3)$ để nghịch đảo ma trận. Khi dữ liệu có 100.000 từ khóa văn bản ($p = 100.000$), chỉ có Naive Bayes là chạy được trong vài giây!"
    },
    "key_takeaways": [
        "Giả định độc lập có điều kiện: $\\Sigma_k$ là ma trận đường chéo (Diagonal Matrix).",
        "Không cần nghịch đảo ma trận phức tạp: $\\Sigma_k^{-1} = \\text{diag}(1/\\sigma_{kj}^2)$.",
        "Các elip đồng mức của GNB luôn đứng thẳng song song với các trục tọa độ.",
        "Tốc độ tính toán $O(p)$ cực nhanh, hoạt động hiệu quả trên dữ liệu số chiều khổng lồ."
    ]
}

disc_upgrades[58] = {
    "title": "Grand Comparison Table - Bảng Đối Chiếu 1-1 Toàn Diện Giữa QDA, LDA, CDA & Naive Bayes",
    "category": "Khái niệm nền tảng",
    "lecturer_voice": "Chào các bạn! Slide 58 là bảng tổng kết tối cao của toàn bộ chương Phân tích Phân biệt và là 'kim chỉ nam' để các bạn viết phần Nhận xét & Thảo luận (Comments & Discussion) đạt điểm 10 tuyệt đối trong file nộp BT2_MSHV.ipynb! Bảng đối chiếu 1-1 này so sánh 4 mô hình theo 6 tiêu chuẩn học thuật khắt khe nhất: Ma trận hiệp phương sai, Xác suất tiên nghiệm, Hình dạng biên quyết định, Số lượng tham số cần ước lượng, Đánh đổi Bias-Variance, và Lời khuyên viết nhận xét trong bài thi. Hãy nắm vững từng dòng của bảng này!",
    "math_breakdown": {
        "has_math": True,
        "formula_name": "Bảng Đối Chiếu 1-1 Toàn Diện Giữa QDA vs LDA vs CDA vs Gaussian Naive Bayes",
        "original_form": "\\text{So sánh toàn diện: QDA vs LDA vs CDA vs Gaussian Naive Bayes}",
        "method": "Tổng hợp lý thuyết phân loại xác suất & Đánh đổi Bias-Variance",
        "steps": [
            {
                "step_num": 1,
                "title": "Bảng tổng hợp đối chiếu 1-1 trên 6 tiêu chí học thuật",
                "latex": "\\begin{array}{|l|c|c|c|c|c|} \\hline \\textbf{Tiêu chí} & \\textbf{QDA} & \\textbf{LDA} & \\textbf{CDA} & \\textbf{Gaussian Naive Bayes} \\\\ \\hline \\textbf{Ma trận } \\Sigma_k & \\text{Riêng biệt đầy đủ } \\Sigma_k & \\textbf{Dùng chung } \\Sigma & \\textbf{Dùng chung } W & \\textbf{Đường chéo riêng } \\text{diag}(\\sigma_{kj}^2) \\\\ \\hline \\textbf{Tiên nghiệm } \\pi_k & \\text{Tùy ý } (n_k/n) & \\text{Tùy ý } (n_k/n) & \\textbf{Bằng nhau } (1/K) & \\text{Tùy ý } (n_k/n) \\\\ \\hline \\textbf{Biên quyết định} & \\textbf{Bậc hai (Mặt cong)} & \\textbf{Tuyến tính (Đường thẳng)} & \\textbf{Tuyến tính (Đường thẳng)} & \\textbf{Bậc hai (Mặt cong song song trục)} \\\\ \\hline \\textbf{Số tham số cov} & K \\times \\frac{p(p+1)}{2} & \\frac{p(p+1)}{2} & \\frac{p(p+1)}{2} & K \\times p \\text{ (Rất ít)} \\\\ \\hline \\textbf{Bias - Variance} & \\text{Low Bias, High Var} & \\text{Higher Bias, Low Var} & \\text{Higher Bias, Low Var} & \\text{Medium Bias, Very Low Var} \\\\ \\hline \\textbf{Độ xoay elip} & \\text{Tự do xoay nghiêng} & \\text{Cùng xoay 1 hướng} & \\text{Cùng xoay 1 hướng} & \\textbf{Không xoay (Song song trục Oxy)} \\\\ \\hline \\end{array}",
                "explanation": "Bảng tóm tắt toàn bộ bản chất cấu trúc toán học của 4 mô hình trong một cái nhìn duy nhất.",
                "method_used": "Bảng đối chiếu tổng hợp 1-1"
            },
            {
                "step_num": 2,
                "title": "Ba luận điểm vàng bắt buộc phải viết trong phần Nhận xét BT2",
                "latex": "\\text{Luận điểm 1: Hình dạng biên} \\quad \\longrightarrow \\quad \\text{Luận điểm 2: Con số Accuracy thực tế} \\quad \\longrightarrow \\quad \\text{Luận điểm 3: Bản chất Bias-Variance}",
                "explanation": "Khi viết nhận xét cuối notebook BT2, học viên cần trình bày mạch lạc theo đúng 3 luận điểm này để giảng viên thấy rõ bạn hiểu sâu sắc bản chất toán học chứ không chỉ chạy code lấy lệ.",
                "method_used": "Khung cấu trúc lập luận học thuật chuẩn mực"
            }
        ],
        "significance": "Chìa khóa vàng để hoàn thành trọn vẹn bài tập lớn BT2 và trả lời tự tin mọi câu hỏi vấn đáp của hội đồng thi."
    },
    "slow_learner_corner": {
        "analogy": "Hãy xem 4 mô hình như 4 loại phương tiện giao thông: QDA như xe đua F1: Cực nhanh, bám cua sát sạt (Low Bias) nhưng cần đường đua tiêu chuẩn phẳng lì, đi vào đường làng gồ ghề ít dữ liệu là hỏng xe ngay (Overfitting). LDA như xe sedan gia đình: Chạy đầm chắc, ổn định, đường nào cũng chạy được (Low Variance). Naive Bayes như xe máy số: Nhỏ gọn, luồn lách qua hàng triệu ngõ ngách dữ liệu khổng lồ mà không bao giờ bị tắc đường!",
        "plain_explanation": "Kịch bản viết nhận xét BT2 đạt điểm tuyệt đối: (1) Nhận xét về đồ thị: Biên của LDA là đường thẳng vì số hạng bậc hai triệt tiêu; biên của QDA uốn cong quanh lớp 2; elip của GNB đứng thẳng đứng song song với trục Oxy vì hiệp phương sai bằng 0. (2) Nhận xét về Accuracy: So sánh con số cụ thể trên seed của bạn (thường QDA đạt cao nhất quanh 85-95%, kế đến là LDA và GNB). (3) Giải thích nguyên nhân: Dữ liệu BT2 sinh từ 3 cụm có ma trận hiệp phương sai khác nhau (lớp 2 phụ thuộc A, B), đúng với giả định riêng biệt của QDA nên QDA chiến thắng!",
        "faq": "Nếu mã số học viên MSHV của em cho ra seed mà LDA có accuracy cao hơn QDA thì sao? Trả lời: Hoàn toàn bình thường! Nếu hai chữ số cuối MSHV của bạn khiến cho ma trận lớp 2 gần giống với lớp 1 và lớp 3, hoặc tập dữ liệu test có nhiều nhiễu, LDA với tính chất ổn định (ít tham số) hoàn toàn có thể vượt qua QDA. Bạn hãy nêu rõ con số và giải thích bằng tính ổn định của LDA!"
    },
    "key_takeaways": [
        "QDA: Ma trận $\\Sigma_k$ riêng biệt $\\implies$ Biên cong bậc hai $\\implies$ Khớp cấu trúc phức tạp.",
        "LDA: Dùng chung $\\Sigma$ $\\implies$ Biên thẳng tuyến tính $\\implies$ Ổn định, ít tham số.",
        "GNB: Ma trận đường chéo $\\implies$ Elip song song trục tọa độ $\\implies$ Tốc độ $O(p)$ cực nhanh.",
        "Viết nhận xét BT2: Bám sát 3 luận điểm (Hình dạng biên, Con số Accuracy, Bản chất Bias-Variance)."
    ]
}

# Apply updates to all target slides
for s in slides:
    num = s['slide_number']
    if num in disc_upgrades:
        s.update(disc_upgrades[num])

new_content = prefix + json.dumps(slides, ensure_ascii=False, indent=2) + suffix

with open(FILE_PATH, 'w', encoding='utf-8') as f:
    f.write(new_content)

print(f"Successfully updated all target Discriminant slides {sorted(list(disc_upgrades.keys()))} in {FILE_PATH}!")
