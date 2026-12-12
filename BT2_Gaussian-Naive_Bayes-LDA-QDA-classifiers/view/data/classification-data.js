window.CLASSIFICATION_DATA = [
  {
    "slide_number": 1,
    "title": "Classification - Giới Thiệu Bài Toán Phân Lớp",
    "category": "Khái niệm nền tảng",
    "slide_image": "assets/slides/classification/slide_1.png",
    "lecturer_voice": "Chào các bạn học viên! Sau khi đã tìm hiểu về kỹ thuật giảm chiều dữ liệu không giám sát PCA ở bài trước, hôm nay chúng ta chính thức bước sang bài toán Học có giám sát (Supervised Learning) quan trọng nhất: Bài toán Phân lớp (Classification). Bài giảng được TS. Lương Ngọc Hoàng thiết kế để giúp các bạn nắm vững bản chất xác suất đằng sau quyết định phân loại, từ không gian đặc trưng, vùng quyết định, cho tới Định lý Bayes và Bộ phân loại Bayes tối ưu (Bayes Optimal Classifier).",
    "math_breakdown": {
      "has_math": false,
      "formula_name": "Giới thiệu tổng quan",
      "method": "Khái quát hóa bài toán học có giám sát",
      "steps": [],
      "significance": "Xác lập bối cảnh cho bài toán phân lớp thống kê."
    },
    "slow_learner_corner": {
      "analogy": "Trong cuộc sống, bạn liên tục phải phân loại: Quả này chín hay xanh? Bức email này là thư quan trọng hay thư rác (Spam)? Người xin vay tiền này có trả nợ đúng hạn hay bùng nợ? Đó chính là bài toán phân lớp!",
      "plain_explanation": "Phân lớp là việc máy tính học từ các ví dụ trong quá khứ (đã biết trước kết quả) để sau này khi gặp một trường hợp mới toanh, máy tính có thể đoán xem nó thuộc về nhóm nào.",
      "faq": "Phân lớp khác gì Hồi quy (Regression)? Trả lời: Hồi quy dự đoán một con số liên tục (ví dụ dự đoán giá nhà 3.5 tỷ). Phân lớp dự đoán một nhãn danh mục rời rạc (ví dụ: Chó hay Mèo, Đậu hay Rớt)."
    },
    "key_takeaways": [
      "Phân lớp (Classification) là bài toán cốt lõi của Học có giám sát (Supervised Learning).",
      "Đầu ra là các nhãn danh mục rời rạc (Discrete classes).",
      "Dựa trên nền tảng Lý thuyết Quyết định Bayes (Bayes Decision Theory)."
    ]
  },
  {
    "slide_number": 2,
    "title": "Introduction - Mục Tiêu & Giả Định Của Phân Lớp",
    "category": "Khái niệm nền tảng",
    "slide_image": "assets/slides/classification/slide_2.png",
    "lecturer_voice": "Về mặt định nghĩa hình thức: Mục tiêu của phân lớp là nhận một vector đầu vào x và gán nó vào MỘT VÀ CHỈ MỘT trong K nhóm rời rạc C_1, C_2, ..., C_K. Một giả định căn bản xuyên suốt là các lớp này phải rời nhau (Disjoint), nghĩa là không có đối tượng nào vừa thuộc nhóm này lại vừa thuộc nhóm kia.",
    "math_breakdown": {
      "has_math": true,
      "formula_name": "Định nghĩa không gian lớp rời rạc",
      "original_form": "$x \\in \\mathcal{X} \\subset \\mathbb{R}^p \\mapsto y \\in \\mathcal{Y} = \\{C_1, C_2, \\dots, C_K\\}$",
      "method": "Ánh xạ từ không gian đặc trưng sang tập nhãn",
      "steps": [
        {
          "step_num": 1,
          "title": "Điều kiện các lớp rời nhau (Disjoint Classes)",
          "latex": "C_j \\cap C_k = \\emptyset \\quad (\\forall j \\ne k)",
          "explanation": "Mỗi cá thể chỉ thuộc về duy nhất một lớp, không có sự giao thoa nhãn (Single-label classification).",
          "method_used": "Lý thuyết tập hợp"
        },
        {
          "step_num": 2,
          "title": "Hàm quyết định phân lớp (Decision Function)",
          "latex": "h: \\mathbb{R}^p \\to \\{1, 2, \\dots, K\\}, \\quad \\hat{y} = h(x)",
          "explanation": "Hàm toán học nhận vector đầu vào $p$ chiều và trả về chỉ số lớp dự đoán.",
          "method_used": "Ánh xạ toán học"
        }
      ],
      "significance": "Quy định rõ ràng biên giới bài toán: Đảm bảo không nhập nhằng giữa các nhóm đối tượng."
    },
    "slow_learner_corner": {
      "analogy": "Giống như việc phân loại rác thải vào các thùng rác riêng biệt: Thùng rác hữu cơ, Thùng rác tái chế, Thùng rác độc hại. Một mẩu rác chỉ được bỏ vào duy nhất một thùng!",
      "plain_explanation": "K là số lượng nhóm. Nếu K = 2 (chỉ có 2 nhóm, ví dụ Đúng/Sai, Bệnh/Khỏe) thì gọi là Phân lớp nhị phân (Binary Classification). Nếu K > 2 (ví dụ phân loại 10 chữ số từ 0 đến 9) thì gọi là Phân lớp đa lớp (Multi-class Classification).",
      "faq": "Nếu một người vừa mắc bệnh cảm cúm vừa mắc viêm họng thì sao? Trả lời: Đó là bài toán Phân lớp đa nhãn (Multi-label Classification), một nhánh nâng cao khác. Trong bài giảng này ta xét trường hợp chuẩn tắc: Mỗi mẫu chỉ có 1 nhãn duy nhất."
    },
    "key_takeaways": [
      "Đầu vào: Vector đặc trưng $x \\in \\mathbb{R}^p$.",
      "Đầu ra: Nhãn lớp rời rạc $y \\in \\{1, \\dots, K\\}$.",
      "Các lớp hoàn toàn rời nhau: $C_j \\cap C_k = \\emptyset$."
    ]
  },
  {
    "slide_number": 3,
    "title": "Classification - Example - Ví Dụ Thẩm Định Tín Dụng Ngân Hàng",
    "category": "Mô hình hóa",
    "slide_image": "assets/slides/classification/slide_3.png",
    "lecturer_voice": "Để các bạn dễ hình dung, slide 3 đưa ra ví dụ kinh điển trong ngành tài chính ngân hàng: Thẩm định hồ sơ vay vốn tín dụng (Credit Application). Mỗi hồ sơ có p biến dự báo X: Tuổi tác, Thu nhập hàng tháng, Tình trạng nhà ở, Tình trạng hôn nhân, Dư nợ hiện tại... Khách hàng được phân vào 2 nhóm (K = 2): Khách hàng tốt (Good - trả nợ đầy đủ) và Khách hàng xấu (Bad - quỵt nợ hoặc phá sản).",
    "math_breakdown": {
      "has_math": true,
      "formula_name": "Mô hình hóa hồ sơ tín dụng",
      "original_form": "$X = [X_1, X_2, \\dots, X_p]^T, \\quad y \\in \\{\\text{Good}, \\text{Bad}\\}$",
      "method": "Biểu diễn vector đặc trưng khách hàng",
      "steps": [
        {
          "step_num": 1,
          "title": "Vector thuộc tính khách hàng",
          "latex": "x_i = [\\text{Tuổi}_i, \\text{Lương}_i, \\text{Nợ}_i, \\dots]^T \\in \\mathbb{R}^p",
          "explanation": "Tập hợp các thông tin định lượng và định tính của người nộp đơn xin vay vốn.",
          "method_used": "Trích xuất đặc trưng (Feature extraction)"
        },
        {
          "step_num": 2,
          "title": "Điểm tín dụng (Credit Score)",
          "latex": "s(x) = f(x_1, x_2, \\dots, x_p) \\in [0, 1000]",
          "explanation": "Con số định lượng ước tính mức độ uy tín tài chính của người vay.",
          "method_used": "Chấm điểm rủi ro tài chính"
        }
      ],
      "significance": "Gắn kết lý thuyết phân lớp trừu tượng vào bài toán thực tiễn có giá trị kinh tế hàng tỷ đô la."
    },
    "slow_learner_corner": {
      "analogy": "Ngân hàng giống như một người cho bạn mượn tiền. Trước khi móc ví, họ sẽ nhìn xem bạn bao nhiêu tuổi, đi làm lương bao nhiêu, đã từng quỵt nợ ai chưa. Sau đó họ quyết định: 'Cho vay' (Good) hay 'Từ chối' (Bad)!",
      "plain_explanation": "Mỗi khách hàng là một dấu chấm tọa độ trong không gian. Nhiệm vụ của ngân hàng là vạch ra một lằn ranh: Bên này lằn ranh là an toàn cho vay, bên kia lằn ranh là có nguy cơ mất tiền.",
      "faq": "Tại sao phải tự động hóa bằng thuật toán máy học? Trả lời: Vì một ngân hàng nhận hàng triệu hồ sơ mỗi ngày, con người không thể ngồi đọc và cân nhắc từng hồ sơ một cách khách quan và nhất quán được."
    },
    "key_takeaways": [
      "Bài toán phân lớp nhị phân thực tế: Dự đoán vỡ nợ tín dụng.",
      "Vector đặc trưng chứa nhiều loại biến: Nhân khẩu học, Tài chính, Lịch sử tín dụng.",
      "Đích đến: Xây dựng quy tắc tự động gán nhãn hồ sơ mới."
    ]
  },
  {
    "slide_number": 4,
    "title": "Supervised Learning Diagram - Sơ Đồ Học Có Giám Sát & 3 Loại Phân Phối",
    "category": "Mô hình hóa",
    "slide_image": "assets/slides/classification/slide_4.png",
    "lecturer_voice": "Slide 4 trình bày bức tranh toàn cảnh về mặt xác suất của học có giám sát: Thế giới dữ liệu được sinh ra từ một phân phối xác suất đồng thời P(x, y). Phân phối này chứa đựng toàn bộ sự thật khách quan. Từ phân phối đồng thời này, ta tách ra được 2 thành phần: Phân phối biên duyên P(x) (mô tả các đặc trưng x xuất hiện như thế nào trong tự nhiên) và Phân phối có điều kiện P(y|x) (xác suất mục tiêu y khi đã biết thuộc tính x).",
    "math_breakdown": {
      "has_math": true,
      "formula_name": "Phân rã xác suất đồng thời",
      "original_form": "$P(x, y) = P(y \\mid x) P(x) = P(x \\mid y) P(y)$",
      "method": "Quy tắc nhân xác suất (Chain Rule of Probability)",
      "steps": [
        {
          "step_num": 1,
          "title": "Phân phối xác suất đồng thời (Joint Distribution)",
          "latex": "P(X = x, Y = y)",
          "explanation": "Xác suất để một cá thể ngẫu nhiên vừa có đặc trưng $x$ vừa thuộc lớp $y$.",
          "method_used": "Lý thuyết xác suất thống kê"
        },
        {
          "step_num": 2,
          "title": "Phân phối biên duyên của đầu vào (Marginal Distribution)",
          "latex": "P(X = x) = \\sum_{k=1}^K P(X = x, Y = k)",
          "explanation": "Đo lường tần suất xuất hiện của các đặc trưng $x$ trong quần thể, bất kể họ thuộc nhóm nào.",
          "method_used": "Biên duyên hóa (Marginalization)"
        },
        {
          "step_num": 3,
          "title": "Phân phối hậu nghiệm mục tiêu (Target Posterior Distribution)",
          "latex": "P(Y = y \\mid X = x) = \\frac{P(X = x, Y = y)}{P(X = x)}",
          "explanation": "Linh hồn của bài toán phân lớp: Nếu tôi biết một người có đặc trưng $x$, xác suất họ thuộc lớp $y$ là bao nhiêu?",
          "method_used": "Định nghĩa xác suất có điều kiện"
        }
      ],
      "significance": "Làm sáng tỏ cốt lõi của Machine Learning: Dự đoán chính là ước lượng phân phối có điều kiện $P(y|x)$."
    },
    "slow_learner_corner": {
      "analogy": "P(x) giống như tỷ lệ người mặc áo đỏ ngoài đường. P(x, y) là tỷ lệ người vừa mặc áo đỏ vừa là fan MU. Còn P(y|x) là: 'Nếu bạn nhìn thấy một người mặc áo đỏ, thì xác suất người đó là fan MU là bao nhiêu?'",
      "plain_explanation": "Trong thực tế, ta chỉ quan sát được các đặc trưng x (tuổi, lương). Cái ta khao khát tính ra được chính là xác suất P(y|x) (khách này trả được nợ hay không).",
      "faq": "Tại sao không học trực tiếp P(x, y)? Trả lời: Học trực tiếp P(x, y) gọi là Mô hình sinh (Generative Model, như Naive Bayes, LDA). Học trực tiếp P(y|x) gọi là Mô hình phân biệt (Discriminative Model, như Logistic Regression). Cả hai đều là những trường phái lớn của Machine Learning!"
    },
    "key_takeaways": [
      "Dữ liệu được điều khiển bởi phân phối đồng thời $P(x, y)$.",
      "Mục tiêu tối thượng: Tìm xác suất có điều kiện $P(Y=k \\mid X=x)$.",
      "Có hai con đường lớn: Tiếp cận Sinh (Generative) và Tiếp cận Phân biệt (Discriminative)."
    ]
  },
  {
    "slide_number": 5,
    "title": "Supervised Learning Diagram - Câu Hỏi Cốt Lõi Của Phân Lớp",
    "category": "Mô hình hóa",
    "slide_image": "assets/slides/classification/slide_5.png",
    "lecturer_voice": "Chào các bạn! Slide 5 đặt ra câu hỏi nền tảng mà bất kỳ hệ thống phân lớp nào trong Trí tuệ Nhân tạo cũng phải trả lời: Khi một cá thể mới xuất hiện với hồ sơ đặc trưng X = x, chúng ta nên xếp cá thể này vào lớp nào trong K lớp có thể? Để làm được điều đó một cách khoa học, thay vì đoán mò nhị phân Đúng/Sai, thống kê học máy định lượng niềm tin bằng Xác suất hậu nghiệm có điều kiện: P(y = k | X = x). Hãy cùng tôi phân tích cấu trúc của vector xác suất này và cách biến đổi từ xác suất thành quyết định phân lớp dứt khoát!",
    "math_breakdown": {
      "has_math": true,
      "formula_name": "Xác suất Hậu nghiệm Có điều kiện & Quy tắc Quyết định Bayes",
      "original_form": "$P(y = k \\mid X = x), \\quad k = 1, \\dots, K \\implies \\hat{y} = \\arg\\max_{k} P(y = k \\mid X = x)$",
      "method": "Định lượng xác suất niềm tin (Bayesian Degree of Belief) & Quy tắc Argmax",
      "steps": [
        {
          "step_num": 1,
          "title": "Không gian đầu vào và không gian nhãn đầu ra",
          "latex": "x = \\begin{bmatrix} x_1 \\\\ x_2 \\\\ \\vdots \\\\ x_p \\end{bmatrix} \\in \\mathbb{R}^p \\quad \\text{và} \\quad y \\in \\mathcal{Y} = \\{1, 2, \\dots, K\\}",
          "explanation": "Mỗi cá thể được quan sát qua $p$ biến đặc trưng liên tục hoặc rời rạc $x \\in \\mathbb{R}^p$. Mục tiêu là dự đoán nhãn lớp rời rạc $y$ nhận một trong $K$ giá trị định danh.",
          "method_used": "Định nghĩa không gian bài toán học có giám sát"
        },
        {
          "step_num": 2,
          "title": "Vector phân phối xác suất hậu nghiệm trên K lớp",
          "latex": "\\mathbf{p}(x) = \\begin{bmatrix} P(y = 1 \\mid X = x) \\\\ P(y = 2 \\mid X = x) \\\\ \\vdots \\\\ P(y = K \\mid X = x) \\end{bmatrix} \\in [0, 1]^K",
          "explanation": "Đối với mỗi điểm dữ liệu $x$, mô hình phân lớp sinh ra một vector gồm $K$ con số xác suất, thể hiện xác suất điểm $x$ thuộc về từng lớp tương ứng.",
          "method_used": "Vector phân phối xác suất có điều kiện"
        },
        {
          "step_num": 3,
          "title": "Tiên đề Kolmogorov về chuẩn hóa xác suất",
          "latex": "P(y = k \\mid X = x) \\ge 0 \\quad (\\forall k) \\quad \\text{và} \\quad \\sum_{k=1}^K P(y = k \\mid X = x) = 1",
          "explanation": "Mọi xác suất phải nằm từ 0 đến 1, và tổng xác suất của tất cả $K$ lớp đối với một quan sát luôn phải cộng lại đúng bằng 100% (không có khả năng nào nằm ngoài $K$ lớp này).",
          "method_used": "Hệ tiên đề xác suất Kolmogorov"
        },
        {
          "step_num": 4,
          "title": "Quy tắc quyết định gán nhãn cứng (Hard Decision Rule)",
          "latex": "\\hat{y} = h(x) = \\arg\\max_{k \\in \\{1, \\dots, K\\}} P(y = k \\mid X = x)",
          "explanation": "Toán tử $\\arg\\max$ (Argument of the Maximum) nghĩa là: 'Hãy tìm chỉ số lớp $k$ làm cho xác suất $P(y=k|x)$ đạt giá trị lớn nhất'. Đây là quy tắc quyết định tự nhiên và tối ưu nhất.",
          "method_used": "Quy tắc quyết định MAP (Maximum A Posteriori)"
        },
        {
          "step_num": 5,
          "title": "Đánh giá mức độ tự tin (Confidence) của mô hình",
          "latex": "\\text{Confidence}(x) = \\max_{k} P(y = k \\mid X = x) \\in \\left[ \\frac{1}{K}, 1 \\right]",
          "explanation": "Nếu con số lớn nhất là 0.99, mô hình cực kỳ tự tin. Nếu con số lớn nhất chỉ là 0.34 (trong bài toán 3 lớp), mô hình gần như tung đồng xu ngẫu nhiên và quyết định có rủi ro cao.",
          "method_used": "Đo lường độ bất định quyết định"
        }
      ],
      "significance": "Thiết lập nền móng cho học máy xác suất: Phân loại không phải là phép đoán mò may rủi, mà là quá trình tính toán chính xác vector xác suất và chọn lớp có niềm tin cao nhất."
    },
    "slow_learner_corner": {
      "analogy": "Bạn là bác sĩ đang xem kết quả chụp X-quang phổi của một bệnh nhân ($X = x$). Bạn tính toán trong đầu: Khả năng bệnh nhân bị viêm phổi là 80%, lao phổi là 15%, và ung thư phổi là 5% (tổng cộng đủ 100%). Bạn sẽ đưa ra kết luận chẩn đoán: Bệnh nhân bị viêm phổi ($\\hat{y} = \\text{Viêm phổi}$) vì nó có xác suất cao nhất (80%). Nhưng con số 80% này cũng nhắc bạn rằng vẫn còn 20% khả năng mắc bệnh khác, cần theo dõi thêm!",
      "plain_explanation": "Tại sao máy tính không trả lời thẳng 'Người này có phải khách hàng tốt không?' mà lại phải tính qua xác suất lằng nhằng như $P(y=k|x)$? Bởi vì trong cuộc sống thực tế, không có gì là chắc chắn 100%. Xác suất cho phép ngân hàng thiết lập mức độ an toàn: Khách hàng đạt xác suất trả nợ trên 90% thì duyệt tự động; từ 60% đến 90% thì gọi điện xác minh; dưới 60% thì từ chối ngay. Xác suất là công cụ đo lường rủi ro hữu hiệu nhất.",
      "faq": "Nếu có 2 lớp có xác suất bằng nhau chằn chặn (ví dụ 50% - 50%) thì máy tính xử lý thế nào? Trả lời: Điểm dữ liệu đó nằm chính xác trên Biên quyết định (Decision Boundary)! Khi đó mô hình hoàn toàn phân vân, có thể chọn ngẫu nhiên một trong hai lớp hoặc gắn cờ yêu cầu chuyên gia con người thẩm định thủ công."
    },
    "key_takeaways": [
      "Mỗi điểm dữ liệu $x$ có một vector phân phối xác suất hậu nghiệm trên $K$ lớp.",
      "Chuẩn hóa xác suất: $\\sum_{k=1}^K P(y=k \\mid x) = 1$.",
      "Quy tắc quyết định: $\\hat{y} = \\arg\\max_k P(y=k \\mid x)$.",
      "Mô hình xác suất cung cấp thước đo độ tự tin (Confidence) giúp quản trị rủi ro."
    ]
  },
  {
    "slide_number": 6,
    "title": "Classification - Example - Hai Đám Mây Khách Hàng Trong Không Gian",
    "category": "Trực giác hình học",
    "slide_image": "assets/slides/classification/slide_6.png",
    "lecturer_voice": "Hãy quan sát hình học trên slide 6: Trong không gian đặc trưng p chiều, mỗi lớp khách hàng tạo thành một đám mây điểm riêng biệt: Đám mây màu xanh là các khách hàng tốt (Good), đám mây màu cam là các khách hàng xấu (Bad). Nhiệm vụ của chúng ta là tìm ra quy luật ngăn cách giữa hai đám mây này.",
    "math_breakdown": {
      "has_math": false,
      "formula_name": "Cụm dữ liệu hình học theo lớp",
      "method": "Biểu diễn trực quan không gian mẫu",
      "steps": [],
      "significance": "Chuyển đổi bài toán xác suất thành bài toán hình học phân tách các đám mây điểm."
    },
    "slow_learner_corner": {
      "analogy": "Nhìn từ vệ tinh xuống, bạn thấy một đàn cừu lông trắng đang gặm cỏ ở bên trái ngọn đồi, và một đàn bò lông đen đang gặm cỏ ở bên phải ngọn đồi.",
      "plain_explanation": "Các đối tượng cùng loại thường có đặc điểm giống nhau nên chúng đứng túm tụm lại thành từng cụm gần nhau trong không gian.",
      "faq": "Hai đám mây có bị giẫm chân lên nhau không? Trả lời: Trong thực tế, hai đám mây hầu như luôn có phần bị chồng lấn (Overlapping). Không có ranh giới hoàn hảo 100%, nhiệm vụ của thuật toán là tìm đường ranh giới ít phạm sai lầm nhất."
    },
    "key_takeaways": [
      "Mỗi nhóm đối tượng hình thành một đám mây điểm trong không gian đặc trưng.",
      "Mục tiêu: Tìm kiếm cấu trúc không gian tách biệt giữa các đám mây."
    ]
  },
  {
    "slide_number": 7,
    "title": "Classification - Example - Bốn Điểm Thử Thách a, b, c, d",
    "category": "Mô hình hóa",
    "slide_image": "assets/slides/classification/slide_7.png",
    "lecturer_voice": "Bây giờ có 4 vị khách hàng mới bước vào ngân hàng, ký hiệu là 4 điểm a, b, c, d. Chúng ta chưa biết họ tốt hay xấu. Chúng ta cần một quy tắc (Rule) hoặc cơ chế máy học để gán nhãn dự đoán cho họ một cách nhất quán.",
    "math_breakdown": {
      "has_math": true,
      "formula_name": "Tập kiểm thử (Test / Unseen instances)",
      "original_form": "$x_{\\text{new}} \\in \\{x_a, x_b, x_c, x_d\\}$",
      "method": "Mô phỏng quá trình suy luận (Inference phase)",
      "steps": [
        {
          "step_num": 1,
          "title": "Áp dụng quy tắc phân lớp",
          "latex": "\\hat{y}_u = \\text{classify}(x_u), \\quad u \\in \\{a, b, c, d\\}",
          "explanation": "Đưa vector thuộc tính của từng vị khách mới vào mô hình đã huấn luyện để nhận nhãn dự đoán.",
          "method_used": "Suy luận phân lớp (Classification inference)"
        }
      ],
      "significance": "Đại diện cho pha triển khai thực tế (Production) của hệ thống học máy."
    },
    "slow_learner_corner": {
      "analogy": "4 hồ sơ mới nộp vào bàn làm việc của bạn. Bạn không thể tung đồng xu may rủi để quyết định, bạn cần một bộ tiêu chí rõ ràng công khai.",
      "plain_explanation": "Đây là lúc mô hình thể hiện năng lực tổng quát hóa (Generalization): Dự đoán trên dữ liệu mới toanh chưa từng thấy trong quá trình học.",
      "faq": "Có khi nào mô hình dự đoán sai không? Trả lời: Chắc chắn có, luôn tồn tại xác suất sai số Bayes không thể triệt tiêu hoàn toàn."
    },
    "key_takeaways": [
      "Pha suy luận: Áp dụng quy tắc đã học lên các mẫu dữ liệu mới.",
      "Cần xây dựng quy tắc phân lớp toán học tường minh và có cơ sở."
    ]
  },
  {
    "slide_number": 8,
    "title": "Classification - Example - Đánh Giá Độ Tự Tin Dự Đoán (Confidence)",
    "category": "Mô hình hóa",
    "slide_image": "assets/slides/classification/slide_8.png",
    "lecturer_voice": "Hãy quan sát kỹ vị trí của 4 điểm trên slide 8: Điểm c nằm lọt thỏm sâu bên trong đám mây Good -> Ta tự tin 99% gán c là Good. Điểm d và a nằm sâu trong đám mây Bad -> Ta tự tin gán d và a là Bad. Nhưng hãy nhìn điểm b: Nó nằm chênh vênh ngay vùng tranh chấp giữa 2 đám mây! Với điểm b, chúng ta cảm thấy không chắc chắn (Uncertain) nhất. Đây chính là khái niệm Độ tin cậy dự đoán (Prediction Confidence) trong Machine Learning.",
    "math_breakdown": {
      "has_math": true,
      "formula_name": "Độ bất định xác suất (Entropy & Margin)",
      "original_form": "$\\Delta P(x) = |P(\\text{Good} \\mid x) - P(\\text{Bad} \\mid x)|$",
      "method": "Đo lường độ tin cậy dự đoán",
      "steps": [
        {
          "step_num": 1,
          "title": "Trường hợp tự tin cao (High Confidence)",
          "latex": "P(\\text{Good} \\mid x_c) = 0.98, \\quad P(\\text{Bad} \\mid x_c) = 0.02 \\implies \\Delta P = 0.96",
          "explanation": "Chênh lệch xác suất cực lớn, rủi ro ra quyết định sai là tối thiểu.",
          "method_used": "Ước lượng rủi ro biên"
        },
        {
          "step_num": 2,
          "title": "Trường hợp phân vân rủi ro cao (High Uncertainty)",
          "latex": "P(\\text{Good} \\mid x_b) = 0.51, \\quad P(\\text{Bad} \\mid x_b) = 0.49 \\implies \\Delta P = 0.02 \\approx 0",
          "explanation": "Xác suất gần như tương đương nhau, mô hình rất dễ đoán sai nếu có một chút nhiễu nhỏ.",
          "method_used": "Phân tích độ nhạy biên"
        }
      ],
      "significance": "Nhắc nhở học viên: Mô hình không chỉ trả về nhãn mà còn phải cung cấp độ tự tin xác suất của quyết định đó."
    },
    "slow_learner_corner": {
      "analogy": "Nếu bạn nhìn thấy một con chim bồ câu trắng tinh, bạn dám cá 1 triệu đồng nó là chim bồ câu (điểm c). Nhưng nếu bạn thấy một con vật vừa giống chó vừa giống sói ở bìa rừng chạng vạng tối, bạn không dám chắc nó là chó nhà hay chó sói (điểm b)!",
      "plain_explanation": "Điểm nằm càng xa ranh giới thì dự đoán càng chắc ăn. Điểm nằm sát ranh giới thì dự đoán chỉ như trò cá cược 50/50.",
      "faq": "Ngân hàng xử lý điểm b thế nào? Trả lời: Ngân hàng có thể chuyển hồ sơ b sang cho chuyên viên thẩm định thủ công xem xét thêm giấy tờ phụ (Human-in-the-loop)."
    },
    "key_takeaways": [
      "Các điểm nằm sâu trong nội bộ cụm có độ tin cậy dự đoán rất cao.",
      "Các điểm nằm ở ranh giới có độ bất định cao (Uncertainty).",
      "Độ tin cậy được định lượng qua khoảng cách chênh lệch xác suất hậu nghiệm."
    ]
  },
  {
    "slide_number": 9,
    "title": "Classification - Example - Vùng Quyết Định & Biên Quyết Định (Decision Boundaries)",
    "category": "Khái niệm nền tảng",
    "slide_image": "assets/slides/classification/slide_9.png",
    "lecturer_voice": "Chào các bạn! Slide 9 đưa chúng ta từ ngôn ngữ xác suất sang thế giới hình học không gian: Vùng quyết định (Decision Regions) và Biên quyết định (Decision Boundaries). Bất kỳ một giải thuật phân lớp nào, sau khi huấn luyện xong, đều chia cắt toàn bộ không gian đa chiều thành K mảnh đất riêng biệt. Ranh giới giữa các mảnh đất này chính là các biên quyết định. Chúng ta sẽ cùng nhau viết ra phương trình toán học của mặt biên này để hiểu vì sao LDA lại tạo ra đường thẳng, còn QDA lại tạo ra đường cong uốn lượn!",
    "math_breakdown": {
      "has_math": true,
      "formula_name": "Phân hoạch Không gian & Thiết lập Phương trình Biên Quyết Định",
      "original_form": "$\\mathcal{R}_k = \\{x \\in \\mathbb{R}^p \\mid h(x) = k\\}, \\quad \\mathcal{B}_{jk} = \\{x \\in \\mathbb{R}^p \\mid P(y=j|x) = P(y=k|x)\\}$",
      "method": "Phân hoạch Không gian Tô-pô (Space Partitioning) & Mặt Đẳng Trị Xác Suất (Isosurface)",
      "steps": [
        {
          "step_num": 1,
          "title": "Định nghĩa Vùng quyết định R_k (Decision Region)",
          "latex": "\\mathcal{R}_k = \\left\\{ x \\in \\mathbb{R}^p \\mid P(y = k \\mid X = x) > P(y = j \\mid X = x), \\quad \\forall j \\ne k \\right\\}",
          "explanation": "Vùng quyết định $\\mathcal{R}_k$ là tập hợp tất cả các điểm trong không gian mà tại đó xác suất rơi vào lớp $k$ cao hơn bất kỳ lớp nào khác.",
          "method_used": "Định nghĩa tập hợp vùng quyết định"
        },
        {
          "step_num": 2,
          "title": "Hai tính chất phân hoạch không gian hoàn hảo",
          "latex": "\\bigcup_{k=1}^K \\mathcal{R}_k \\cup \\mathcal{B} = \\mathbb{R}^p \\quad \\text{và} \\quad \\mathcal{R}_j \\cap \\mathcal{R}_k = \\emptyset \\quad (\\forall j \\ne k)",
          "explanation": "1. Tính phủ kín: Toàn bộ không gian $\\mathbb{R}^p$ được phủ trọn bởi các vùng quyết định và các biên giới, không bỏ sót điểm nào.\n2. Tính rời nhau: Các vùng không bao giờ giẫm chân lên nhau.",
          "method_used": "Phân hoạch không gian Euclid"
        },
        {
          "step_num": 3,
          "title": "Thiết lập phương trình Biên quyết định giữa 2 lớp j và k",
          "latex": "\\mathcal{B}_{jk} = \\left\\{ x \\in \\mathbb{R}^p \\mid P(y = j \\mid X = x) = P(y = k \\mid X = x) \\right\\}",
          "explanation": "Biên quyết định $\\mathcal{B}_{jk}$ là nơi tiếp giáp ranh giới giữa hai vùng $\\mathcal{R}_j$ và $\\mathcal{R}_k$. Tại mọi điểm trên đường biên này, xác suất rơi vào hai lớp cân bằng tuyệt đối 50% - 50%.",
          "method_used": "Mặt đẳng trị xác suất hậu nghiệm"
        },
        {
          "step_num": 4,
          "title": "Chuyển phương trình biên sang dạng Log-Odds (Hàm log tỷ số)",
          "latex": "P(y = j \\mid x) = P(y = k \\mid x) \\iff \\frac{P(y = j \\mid x)}{P(y = k \\mid x)} = 1 \\iff \\ln \\frac{P(y = j \\mid x)}{P(y = k \\mid x)} = 0",
          "explanation": "Lấy logarit tự nhiên của tỷ số xác suất đưa phương trình về dạng $g_j(x) - g_k(x) = 0$. Đây chính là chìa khóa để xác định đường biên là đường thẳng hay đường cong trong các slide sau!",
          "method_used": "Biến đổi log-tỷ số cơ số tự nhiên"
        },
        {
          "step_num": 5,
          "title": "Số chiều của biên quyết định",
          "latex": "\\dim(\\mathcal{B}_{jk}) = p - 1 \\quad \\text{trong không gian } \\mathbb{R}^p",
          "explanation": "Một phương trình đẳng thức duy nhất luôn làm giảm số bậc tự do đi 1. Ví dụ: Trong không gian 2D ($p=2$), biên là đường 1D (đường thẳng hoặc cong). Trong không gian 3D ($p=3$), biên là mặt 2D (mặt phẳng hoặc mặt cong).",
          "method_used": "Định lý hàm ẩn & Bậc tự do hình học"
        }
      ],
      "significance": "Quy đổi bài toán so sánh xác suất thành việc khảo sát phương trình hình học của các mặt phân chia $\\mathcal{B}_{jk}$ trong không gian đặc trưng."
    },
    "slow_learner_corner": {
      "analogy": "Hãy tưởng tượng bạn đang xem bản đồ địa lý chia ranh giới giữa tỉnh Bình Dương và TP.HCM. Mảnh đất Bình Dương là vùng quyết định $\\mathcal{R}_1$, mảnh đất TP.HCM là vùng quyết định $\\mathcal{R}_2$. Con đường phân cách cắm cọc mốc ở giữa chính là Biên quyết định $\\mathcal{B}_{12}$. Khi bạn bước một chân sang bên trái vạch vôi, bạn ở Bình Dương; bước sang bên phải vạch vôi, bạn ở TP.HCM; còn khi đứng ngay trên vạch vôi, bạn thuộc về cả hai bên!",
      "plain_explanation": "Hình dạng của đường ranh giới quyết định độ thông minh và phức tạp của mô hình. Nếu hàng rào phân cách là một đường thẳng tắp, đó là mô hình tuyến tính (LDA, Logistic Regression) - rất đơn giản, ít bị sai sót nhưng không ngăn được những khu đất có hình dạng ngoằn ngoèo. Nếu hàng rào có thể uốn lượn hình parabol hay elip, đó là mô hình phi tuyến (QDA) - rất linh hoạt nhưng tốn nhiều cọc mốc để dựng hàng rào.",
      "faq": "Nếu có 3 lớp (K = 3) thì biên quyết định trông như thế nào? Trả lời: Khi đó ta có 3 mặt biên: $\\mathcal{B}_{12}, \\mathcal{B}_{23}, \\mathcal{B}_{13}$. Ba mặt biên này sẽ giao nhau tại một điểm hoặc một đường chung (ngã ba biên giới), giống như ngã ba Đông Dương giáp ranh giữa Việt Nam, Lào và Campuchia!"
    },
    "key_takeaways": [
      "Vùng quyết định $\\mathcal{R}_k$: Tập hợp các điểm được dự đoán thuộc lớp $k$.",
      "Biên quyết định $\\mathcal{B}_{jk}$: Mặt ranh giới nơi xác suất giữa 2 lớp cân bằng: $P(y=j|x) = P(y=k|x)$.",
      "Phương trình biên dạng log: $\\ln \\frac{P(y=j|x)}{P(y=k|x)} = 0$.",
      "Trong không gian $p$ chiều, biên quyết định là một siêu mặt có số chiều $p - 1$."
    ]
  },
  {
    "slide_number": 10,
    "title": "Classification - Two-class Example - Khảo Sát Phân Phối Có Điều Kiện X | y = k",
    "category": "Mô hình hóa",
    "slide_image": "assets/slides/classification/slide_10.png",
    "lecturer_voice": "Khi đối mặt với bài toán 2 lớp C_1 = Good và C_2 = Bad, phương pháp thống kê bài bản đầu tiên là khảo sát xem: Trong nội bộ từng lớp, các thuộc tính X biến thiên như thế nào? Đây chính là Phân phối có điều kiện theo lớp (Class-conditional distribution), ký hiệu là X | y = k.",
    "math_breakdown": {
      "has_math": true,
      "formula_name": "Phân phối đặc trưng có điều kiện theo lớp",
      "original_form": "$X \\mid y = k \\sim P(X \\mid Y = k)$",
      "method": "Phân tích điều kiện hóa thống kê",
      "steps": [
        {
          "step_num": 1,
          "title": "Tách tập dữ liệu theo nhãn",
          "latex": "\\mathcal{D}_k = \\{x_i \\mid y_i = k\\}, \\quad n_k = |\\mathcal{D}_k|, \\quad n = \\sum_{k=1}^K n_k",
          "explanation": "Lọc toàn bộ những cá thể thuộc về cùng một nhóm $k$ để phân tích riêng biệt.",
          "method_used": "Phân nhóm mẫu"
        }
      ],
      "significance": "Bước khởi đầu cho trường phái Mô hình Sinh (Generative Modeling): Tìm hiểu bản chất của từng loài/từng nhóm trước khi so sánh."
    },
    "slow_learner_corner": {
      "analogy": "Muốn phân biệt hổ và mèo, trước tiên bạn phải nghiên cứu kỹ: Loài hổ thì cân nặng dao động từ bao nhiêu đến bao nhiêu? Loài mèo thì cân nặng dao động từ bao nhiêu đến bao nhiêu?",
      "plain_explanation": "Thay vì nhìn vào một mớ hỗn độn tất cả mọi người, bạn tách riêng nhóm người tốt ra một bên để đo chiều cao cân nặng của họ, và tách nhóm người xấu ra một bên để đo riêng.",
      "faq": "Tại sao lại gọi là 'có điều kiện'? Trả lời: Vì ta đã áp đặt điều kiện cố định $y = k$ (chỉ xét những người trong lớp $k$)."
    },
    "key_takeaways": [
      "Khảo sát phân phối của $X$ riêng biệt trong từng lớp $k$: $X \\mid Y=k$.",
      "Nền tảng của các mô hình sinh như Naive Bayes, LDA và QDA."
    ]
  },
  {
    "slide_number": 11,
    "title": "Exploring Conditional Distributions - So Sánh Trực Quan Từng Biến",
    "category": "Trực giác hình học",
    "slide_image": "assets/slides/classification/slide_11.png",
    "lecturer_voice": "Slide 11 hướng dẫn cách so sánh từng thuộc tính: Ta đặt câu hỏi, biến X_j ở lớp 1 khác gì so với X_j ở lớp 2? Biến X_q ở lớp 1 khác gì so với X_q ở lớp 2? Chúng ta sử dụng các đồ thị trực quan như Boxplot hoặc biểu đồ hàm mật độ (Density curve). Nếu phân phối của một biến ở hai lớp tách xa nhau hoàn toàn, biến đó là một đặc trưng phân loại tuyệt vời!",
    "math_breakdown": {
      "has_math": true,
      "formula_name": "Thống kê so sánh hai phân phối điều kiện",
      "original_form": "$\\mathbb{E}[X_j \\mid Y=1] \\quad \\text{vs} \\quad \\mathbb{E}[X_j \\mid Y=2]$",
      "method": "Thống kê mô tả & Kiểm định giả thuyết",
      "steps": [
        {
          "step_num": 1,
          "title": "Khoảng cách giữa hai trung bình",
          "latex": "\\Delta \\mu_j = |\\bar{x}_{j1} - \\bar{x}_{j2}|",
          "explanation": "Đo độ chênh lệch vị trí trung tâm của biến thứ $j$ giữa hai nhóm.",
          "method_used": "Hiệu trung bình mẫu"
        },
        {
          "step_num": 2,
          "title": "Độ phân tán gộp (Pooled spread)",
          "latex": "s_j = \\sqrt{\\frac{(n_1-1)s_{j1}^2 + (n_2-1)s_{j2}^2}{n_1 + n_2 - 2}}",
          "explanation": "Độ biến thiên nội bộ của biến.",
          "method_used": "Phương sai gộp"
        }
      ],
      "significance": "Giúp chọn lọc đặc trưng (Feature Selection): Giữ lại các biến có khả năng phân tách cao, loại bỏ các biến trùng lặp."
    },
    "slow_learner_corner": {
      "analogy": "Nếu bạn muốn phân biệt người lớn và trẻ con: Biến 'Chiều cao' thì người lớn cao vượt trội so với trẻ con (phân tách rất tốt). Nhưng biến 'Thân nhiệt' thì cả hai đều xấp xỉ 37 độ C (hoàn toàn trùng nhau, vô dụng cho việc phân loại)!",
      "plain_explanation": "Một biến có ích là biến mà khi vẽ biểu đồ, hai cái chuông của hai lớp nằm tách biệt ra hai góc, không đè lên nhau.",
      "faq": "Nếu mọi biến đơn lẻ đều bị trùng lấn một chút thì sao? Trả lời: Đó là lý do ta cần kết hợp nhiều biến đồng thời trong không gian đa chiều! Một biến không tách được, nhưng kết hợp 2, 3 biến có thể tách hoàn hảo."
    },
    "key_takeaways": [
      "Sử dụng Boxplot và Density plot để khảo sát sự tách biệt của từng biến giữa các lớp.",
      "Biến có phân phối ít chồng lấn nhất là biến có lực phân biệt (Discriminative power) mạnh nhất."
    ]
  },
  {
    "slide_number": 12,
    "title": "Exploring Conditional Distributions - Ước Lượng Tần Suất P(X=x | Y=k)",
    "category": "Biến đổi toán học",
    "slide_image": "assets/slides/classification/slide_12.png",
    "lecturer_voice": "Đối với các thuộc tính rời rạc (Discrete attributes, ví dụ Trình độ học vấn: Cử nhân, Thạc sĩ), việc ước lượng xác suất có điều kiện P(X=x | Y=k) từ dữ liệu thực tế cực kỳ trực quan: Ta chỉ việc đếm tần suất! Xác suất để một người tốt có thuộc tính x bằng số người tốt có thuộc tính x chia cho tổng số người tốt.",
    "math_breakdown": {
      "has_math": true,
      "formula_name": "Ước lượng hợp lý cực đại rời rạc (Empirical Likelihood)",
      "original_form": "$P(X = x \\mid \\text{Good}) \\approx \\frac{\\text{\\# Good applicants with attributes } x}{\\text{\\# Good applicants}}$",
      "method": "Ước lượng tần suất (Frequentist Counting / MLE)",
      "steps": [
        {
          "step_num": 1,
          "title": "Công thức đếm số lượng",
          "latex": "\\hat{P}(X = x \\mid Y = k) = \\frac{\\sum_{i=1}^n \\mathbb{I}(x_i = x, y_i = k)}{\\sum_{i=1}^n \\mathbb{I}(y_i = k)} = \\frac{n_{xk}}{n_k}",
          "explanation": "Trong đó $\\mathbb{I}(\\cdot)$ là hàm chỉ thị (bằng 1 nếu đúng, 0 nếu sai).",
          "method_used": "Hàm đếm tần suất thực nghiệm"
        }
      ],
      "significance": "Cách tính toán trực tiếp khả năng xảy ra của dữ liệu (Likelihood) trên tập mẫu rời rạc."
    },
    "slow_learner_corner": {
      "analogy": "Trong 100 khách hàng tốt của ngân hàng, có 80 người sở hữu nhà riêng. Vậy xác suất P(Có nhà | Tốt) = 80/100 = 80%!",
      "plain_explanation": "Bạn chỉ cần mở sổ sách kế toán ra đếm tỷ lệ phần trăm là xong.",
      "faq": "Nếu một thuộc tính chưa từng xuất hiện trong tập huấn luyện (số đếm = 0) thì sao? Trả lời: Khi đó xác suất sẽ bị bằng 0 tuyệt đối! Để khắc phục, người ta sử dụng kỹ thuật làm mịn Laplace (Laplace Smoothing) bằng cách cộng thêm 1 vào tử số."
    },
    "key_takeaways": [
      "Với biến rời rạc, xác suất hợp lý được ước lượng bằng tỷ số đếm tần suất: $\\frac{n_{xk}}{n_k}$.",
      "Đây chính là thành phần Likelihood $f_k(x)$ trong định lý Bayes."
    ]
  },
  {
    "slide_number": 13,
    "title": "Classification - Conditional Probability - Nghịch Đảo Xác Suất & Sự Thật Ta Cần Tìm",
    "category": "Mô hình hóa",
    "slide_image": "assets/slides/classification/slide_13.png",
    "lecturer_voice": "Chào các bạn! Slide 13 chỉ ra một sai lầm chết người mà 90% người mới học xác suất mắc phải: Nhầm lẫn giữa Likelihood P(X=x | y=k) và Posterior P(y=k | X=x)! Hai xác suất này hoàn toàn khác nhau về bản chất và thứ tự thời gian. Trong thực tế, cái ta cần là dự đoán xem khách hàng có đặc trưng x thì có phải là người tốt không: P(Good | X=x). Nhưng cái ta có thể quan sát dễ dàng trong lịch sử lại là: Những người tốt trước đây có đặc trưng gì: P(X=x | Good). Hãy cùng tôi phân tích vì sao việc đếm trực tiếp bị sụp đổ trong không gian nhiều chiều và vì sao ta bắt buộc phải cần đến phép nghịch đảo xác suất!",
    "math_breakdown": {
      "has_math": true,
      "formula_name": "Phân biệt Rạch ròi Likelihood vs Posterior & Sự Sụp đổ của Phép Đếm Trực Tiếp",
      "original_form": "$P(X = x \\mid y = k) \\ne P(y = k \\mid X = x) \\quad \\text{và} \\quad \\hat{P}(y = k \\mid X = x) = \\frac{\\#(y=k, X=x)}{\\#(X=x)}$",
      "method": "Phân tích Nghịch đảo Xác suất & Lời nguyền Số chiều (Curse of Dimensionality)",
      "steps": [
        {
          "step_num": 1,
          "title": "Phân biệt Likelihood (Độ hợp lý) và Posterior (Xác suất hậu nghiệm)",
          "latex": "\\underbrace{P(X = x \\mid y = k)}_{\\text{Likelihood (Khả năng phát sinh)}} \\quad \\ne \\quad \\underbrace{P(y = k \\mid X = x)}_{\\text{Posterior (Xác suất chẩn đoán)}}",
          "explanation": "Likelihood: 'Nếu một người bị bệnh cúm ($y=k$), xác suất họ bị sốt 39 độ ($X=x$) là bao nhiêu?'. Posterior: 'Một bệnh nhân bước vào phòng khám đang sốt 39 độ ($X=x$), xác suất họ bị bệnh cúm ($y=k$) là bao nhiêu?'. Thứ tự điều kiện hóa hoàn toàn đảo ngược!",
          "method_used": "Phân tích ngữ nghĩa xác suất điều kiện"
        },
        {
          "step_num": 2,
          "title": "Ý tưởng đếm tần suất thực nghiệm trực tiếp (Empirical Frequency)",
          "latex": "\\hat{P}(y = k \\mid X = x) = \\frac{\\sum_{i=1}^n \\mathbb{I}(y_i = k \\text{ và } x_i = x)}{\\sum_{i=1}^n \\mathbb{I}(x_i = x)} = \\frac{\\text{Số người lớp } k \\text{ có đúng thuộc tính } x}{\\text{Tổng số người có đúng thuộc tính } x}",
          "explanation": "Nếu có vô hạn dữ liệu và biến số là rời rạc, ta chỉ cần đếm xem trong số những người có cùng hồ sơ $x$, tỷ lệ phần trăm người thuộc lớp $k$ là bao nhiêu.",
          "method_used": "Ước lượng xác suất tần suất cổ điển"
        },
        {
          "step_num": 3,
          "title": "Sự sụp đổ thứ nhất: Biến số liên tục có xác suất tại 1 điểm bằng 0",
          "latex": "\\text{Nếu } X \\in \\mathbb{R}^p \\text{ liên tục} \\implies P(X = x) = 0 \\implies \\sum_{i=1}^n \\mathbb{I}(x_i = x) = 0",
          "explanation": "Với các thuộc tính đo lường liên tục (chiều cao 1.7234m, huyết áp 120.45 mmHg), hầu như không bao giờ có hai người trên đời có các chỉ số giống hệt nhau đến từng số thập phân! Mẫu số bằng 0, phép đếm trực tiếp sụp đổ hoàn toàn.",
          "method_used": "Tính chất giải tích của biến ngẫu nhiên liên tục"
        },
        {
          "step_num": 4,
          "title": "Sự sụp đổ thứ hai: Lời nguyền số chiều khi chia khoảng (Binning)",
          "latex": "\\text{Nếu chia } p \\text{ biến thành } B \\text{ khoảng} \\implies \\text{Tổng số ô} = B^p. \\quad \\text{Với } p = 20, B = 10 \\implies 10^{20} \\text{ ô!}",
          "explanation": "Kể cả khi bạn làm tròn dữ liệu vào các khoảng (Bins), số lượng ô kết hợp bùng nổ theo hàm mũ $B^p$. Với 20 thuộc tính, số ô là $10^{20}$ (nhiều hơn số hạt cát trên trái đất), toàn bộ các ô trong bảng dữ liệu đều rỗng không có mẫu nào!",
          "method_used": "Lời nguyền số chiều (Curse of Dimensionality)"
        },
        {
          "step_num": 5,
          "title": "Giải pháp duy nhất: Cầu nối toán học Định lý Bayes",
          "latex": "P(y = k \\mid X = x) = \\frac{P(X = x \\mid y = k) P(y = k)}{P(X = x)}",
          "explanation": "Thay vì đếm trực tiếp $P(y|x)$ trong vô vọng, ta quay sang học mô hình phân phối $P(X|y=k)$ trong nội bộ từng lớp (nơi có nhiều mẫu để khớp hàm mật độ Gauss) rồi dùng định lý Bayes để lật ngược lại!",
          "method_used": "Chuyển đổi bài toán qua định lý Bayes"
        }
      ],
      "significance": "Lý giải bản chất nguyên nhân vì sao toàn bộ các mô hình phân lớp xác suất (GNB, LDA, QDA) bắt buộc phải ước lượng $P(X|Y)$ và $P(Y)$ thay vì cố gắng đếm trực tiếp $P(Y|X)$."
    },
    "slow_learner_corner": {
      "analogy": "Hãy nhớ ví dụ kinh điển này: Xác suất 'Một người mang thai chắc chắn là phụ nữ': $P(\\text{Nữ} \\mid \\text{Mang thai}) = 100\\%$. Nhưng xác suất đảo ngược 'Một người phụ nữ chắc chắn mang thai': $P(\\text{Mang thai} \\mid \\text{Nữ}) \\approx 2\\%$! Nếu bạn nhầm lẫn giữa Likelihood và Posterior, bạn sẽ khẳng định rằng cứ là phụ nữ thì 100% đang mang thai — một sai lầm ngớ ngẩn và tai hại!",
      "plain_explanation": "Khi một người nộp hồ sơ xin việc, nhà tuyển dụng muốn biết: 'Với hồ sơ này, khả năng ứng viên làm tốt công việc là bao nhiêu?' (Posterior). Nhưng trong tay nhà tuyển dụng chỉ có hồ sơ của những nhân viên xuất sắc trong quá khứ để xem họ thường có đặc điểm gì (Likelihood). Làm sao để từ dữ liệu quá khứ suy ra tương lai cho một ứng viên mới? Đó chính là phép màu của Định lý Bayes.",
      "faq": "Tại sao $P(X|y)$ lại dễ ước lượng hơn $P(y|X)$? Trả lời: Vì ta có thể gom tất cả dữ liệu của lớp $y=k$ lại (ví dụ gom 500 khách hàng tốt) để vẽ nên một hình quả chuông (phân phối chuẩn Gauss). Có một hàm quả chuông toán học mượt mà rồi thì bất kỳ giá trị $x$ nào ta cũng tính ra được độ cao $f_k(x)$ mà không lo mẫu số bị bằng 0!"
    },
    "key_takeaways": [
      "Likelihood $P(X \\mid Y)$ hoàn toàn khác biệt với Posterior $P(Y \\mid X)$.",
      "Đếm tần suất trực tiếp bị thất bại hoàn toàn do dữ liệu liên tục và Lời nguyền số chiều ($B^p$).",
      "Định lý Bayes là chìa khóa duy nhất để lật ngược từ Likelihood sang Posterior."
    ]
  },
  {
    "slide_number": 14,
    "title": "Bayes' Rule Reminder - Thiết Lập Định Lý Bayes Từ Xác Suất Đồng Thời",
    "category": "Biến đổi toán học",
    "slide_image": "assets/slides/classification/slide_14.png",
    "lecturer_voice": "Chào các bạn! Slide 14 đưa ra chứng minh toán học sơ cấp nhưng đẹp tuyệt vời của Định lý Bayes. Các bạn không cần phải học thuộc lòng công thức Bayes một cách máy móc; công thức này bắt nguồn từ duy nhất một tính chất hình học: Phép giao giữa hai tập hợp mang tính đối xứng (A giao B cũng chính là B giao A). Hãy cùng tôi khai triển xác suất đồng thời P(X=x, y=k) theo hai góc nhìn khác nhau và rút ra định lý Bayes trong đúng 3 dòng biến đổi!",
    "math_breakdown": {
      "has_math": true,
      "formula_name": "Chứng minh Tường minh Định lý Bayes từ Quy tắc Nhân Xác suất Đồng thời",
      "original_form": "$P(y = k \\mid X = x) = \\frac{P(X = x \\mid y = k) P(y = k)}{P(X = x)}$",
      "method": "Quy tắc Nhân Xác suất Đồng thời (Product Rule) & Tính Giao hoán của Phép Giao",
      "steps": [
        {
          "step_num": 1,
          "title": "Tính chất giao hoán của biến cố đồng thời",
          "latex": "P(X = x \\cap Y = k) = P(Y = k \\cap X = x) \\iff P(X = x, y = k) = P(y = k, X = x)",
          "explanation": "Biến cố 'vừa có đặc trưng $X=x$ vừa thuộc lớp $y=k$' là giao của hai tập hợp. Do giao hoán, thứ tự viết trước hay sau không làm thay đổi giá trị xác suất.",
          "method_used": "Tính chất giao hoán của đại số biến cố Boole"
        },
        {
          "step_num": 2,
          "title": "Khai triển xác suất đồng thời theo điều kiện X = x (Góc nhìn thứ nhất)",
          "latex": "P(X = x, y = k) = P(y = k \\mid X = x) \\cdot P(X = x)",
          "explanation": "Theo định nghĩa xác suất có điều kiện: Xác suất xảy ra đồng thời bằng xác suất biên duyên của $X=x$ nhân với xác suất có điều kiện của $y=k$ khi $X=x$ đã biết.",
          "method_used": "Quy tắc nhân xác suất điều kiện (Phân rã 1)"
        },
        {
          "step_num": 3,
          "title": "Khai triển xác suất đồng thời theo điều kiện y = k (Góc nhìn thứ hai)",
          "latex": "P(X = x, y = k) = P(X = x \\mid y = k) \\cdot P(y = k)",
          "explanation": "Ngược lại, ta cũng có thể xem biến cố xảy ra theo trình tự: Lớp $y=k$ xảy ra trước với xác suất $P(y=k)$, sau đó đặc trưng $X=x$ xuất hiện trong lớp đó với xác suất $P(X=x|y=k)$.",
          "method_used": "Quy tắc nhân xác suất điều kiện (Phân rã 2)"
        },
        {
          "step_num": 4,
          "title": "Cân bằng hai vế đẳng thức",
          "latex": "P(y = k \\mid X = x) \\cdot P(X = x) = P(X = x \\mid y = k) \\cdot P(y = k)",
          "explanation": "Vì cả hai biểu thức đều biểu diễn cùng một xác suất đồng thời $P(X=x, y=k)$, chúng bắt buộc phải bằng nhau chẵn chòi!",
          "method_used": "Bắc cầu đại số đồng nhất"
        },
        {
          "step_num": 5,
          "title": "Chia hai vế cho P(X = x) để cô lập Posterior",
          "latex": "P(y = k \\mid X = x) = \\frac{P(X = x \\mid y = k) P(y = k)}{P(X = x)} \\quad (\\text{với điều kiện } P(X = x) > 0)",
          "explanation": "Chia hai vế cho đại lượng chuẩn hóa $P(X=x)$, ta thu được Định lý Bayes nguyên bản! Công thức này cho phép ta tính được Posterior ở vế trái thông qua Likelihood và Prior ở vế phải.",
          "method_used": "Cô lập biến số đại số sơ cấp"
        }
      ],
      "significance": "Chứng minh sự chặt chẽ tuyệt đối của Định lý Bayes: Không phải là một giả định phỏng đoán, mà là một hệ quả toán học trực tiếp từ định nghĩa xác suất điều kiện."
    },
    "slow_learner_corner": {
      "analogy": "Bạn muốn tính diện tích của một mảnh đất hình chữ nhật: Bạn lấy chiều dài nhân chiều rộng, hay lấy chiều rộng nhân chiều dài thì kết quả diện tích cũng bằng nhau ($D \\times R = R \\times D$). Biết được diện tích và chiều rộng, bạn suy ra ngay chiều dài bằng cách lấy diện tích chia cho chiều rộng! Định lý Bayes hoạt động hệt như vậy: Cùng một diện tích chung $P(X, y)$, ta chia cho bề rộng $P(X)$ để tìm ra cạnh còn lại $P(y|X)$.",
      "plain_explanation": "Định lý Bayes cho phép bạn lật ngược vế điều kiện: Nó giống như một chiếc máy quay ngược thời gian. Bạn quan sát thấy hiện tượng ở hiện tại ($X = x$), bạn lật ngược lại để tìm nguyên nhân trong quá khứ ($y = k$).",
      "faq": "Điều gì xảy ra nếu $P(X=x) = 0$? Trả lời: Nếu $P(X=x) = 0$, nghĩa là sự kiện $X=x$ hoàn toàn không thể xảy ra trong vũ trụ thực tế. Khi một sự kiện không bao giờ xảy ra, việc hỏi xác suất điều kiện khi nó xảy ra là vô nghĩa. Do đó điều kiện $P(X=x) > 0$ là hoàn toàn tự nhiên."
    },
    "key_takeaways": [
      "Định lý Bayes bắt nguồn từ tính đối xứng của xác suất đồng thời: $P(X, y) = P(y, X)$.",
      "Công thức chuẩn: $P(y=k \\mid X=x) = \\frac{P(X=x \\mid y=k) P(y=k)}{P(X=x)}$.",
      "Chiếc cầu nối toán học duy nhất để biến Likelihood thành Posterior."
    ]
  },
  {
    "slide_number": 15,
    "title": "Bayes' Rule Reminder - Công Thức Xác Suất Toàn Phần & Hàm Mật Độ Liên Tục",
    "category": "Biến đổi toán học",
    "slide_image": "assets/slides/classification/slide_15.png",
    "lecturer_voice": "Chào các bạn! Slide 15 đưa Định lý Bayes lên tầm cao ứng dụng thực tiễn trong Học máy bằng cách giải quyết hai bài toán then chốt: (1) Mẫu số P(X=x) được tính như thế nào? (2) Nếu thuộc tính X là biến liên tục (như cân nặng, huyết áp, chiều dài cánh hoa) thì dùng hàm mật độ nào? Chúng ta sửng sốt nhận ra rằng mẫu số P(X=x) không hề xa lạ, nó chính là tổng đóng góp từ tất cả K lớp thông qua Công thức Xác suất Toàn phần (Law of Total Probability)! Hãy cùng tôi xem xét dạng chuẩn tắc cuối cùng của công thức Bayes.",
    "math_breakdown": {
      "has_math": true,
      "formula_name": "Công thức Bayes Mở rộng với Luật Xác suất Toàn phần & Hàm Mật độ Xác suất (PDF)",
      "original_form": "$P(y = k \\mid X = x) = \\frac{f_k(x) \\pi_k}{\\sum_{j=1}^K f_j(x) \\pi_j}$",
      "method": "Luật Xác suất Toàn phần (Law of Total Probability) & Hàm Mật độ Liên tục (PDF)",
      "steps": [
        {
          "step_num": 1,
          "title": "Chuẩn hóa ký hiệu học thuật quốc tế",
          "latex": "\\pi_k \\triangleq P(y = k) \\quad \\text{và} \\quad f_k(x) \\triangleq p(x \\mid y = k)",
          "explanation": "$\\pi_k$ (Prior): Xác suất tiên nghiệm của lớp $k$, tức là tỷ lệ phần trăm mẫu của lớp $k$ trong toàn bộ dân số. $f_k(x)$ (Likelihood): Hàm mật độ xác suất (Probability Density Function - PDF) của vector đặc trưng $x$ trong nội bộ lớp $k$.",
          "method_used": "Chuẩn hóa ký hiệu thống kê xác suất"
        },
        {
          "step_num": 2,
          "title": "Khai triển mẫu số P(X = x) bằng Luật xác suất toàn phần",
          "latex": "P(X = x) = \\sum_{j=1}^K P(X = x, y = j) = \\sum_{j=1}^K P(X = x \\mid y = j) P(y = j) = \\sum_{j=1}^K f_j(x) \\pi_j",
          "explanation": "Vì $K$ lớp phân loại tạo thành một hệ biến cố đầy đủ (mọi điểm dữ liệu bắt buộc phải thuộc vào đúng một trong $K$ lớp), nên xác suất tổng thể $P(X=x)$ chính là tổng xác suất đóng góp từ từng lớp riêng lẻ.",
          "method_used": "Định lý xác suất toàn phần (Total Probability Theorem)"
        },
        {
          "step_num": 3,
          "title": "Ráp vào công thức Bayes hoàn chỉnh",
          "latex": "P(y = k \\mid X = x) = \\frac{f_k(x) \\pi_k}{\\sum_{j=1}^K f_j(x) \\pi_j}",
          "explanation": "Tử số là đóng góp riêng của lớp $k$ ($f_k(x) \\pi_k$). Mẫu số là tổng đóng góp của tất cả các lớp ($j = 1, \\dots, K$). Tỷ số này đảm bảo giá trị luôn nằm trong đoạn $[0, 1]$.",
          "method_used": "Định lý Bayes mở rộng đa lớp"
        },
        {
          "step_num": 4,
          "title": "Kiểm tra tính chuẩn hóa xác suất của công thức",
          "latex": "\\sum_{k=1}^K P(y = k \\mid X = x) = \\sum_{k=1}^K \\frac{f_k(x) \\pi_k}{\\sum_{j=1}^K f_j(x) \\pi_j} = \\frac{\\sum_{k=1}^K f_k(x) \\pi_k}{\\sum_{j=1}^K f_j(x) \\pi_j} = 1",
          "explanation": "Do mẫu số không phụ thuộc vào chỉ số lấy tổng $k$, ta đưa mẫu số ra ngoài. Khi đó tử số và mẫu số giống hệt nhau, chia nhau bằng đúng 1! Tiên đề xác suất được thỏa mãn hoàn hảo.",
          "method_used": "Kiểm chứng tính chuẩn tắc xác suất"
        },
        {
          "step_num": 5,
          "title": "Hệ quả cực kỳ quan trọng cho bài toán phân loại (Argmax Rule)",
          "latex": "\\hat{y} = \\arg\\max_{k} \\left[ \\frac{f_k(x) \\pi_k}{\\sum_{j=1}^K f_j(x) \\pi_j} \\right] = \\arg\\max_{k} \\left[ f_k(x) \\pi_k \\right]",
          "explanation": "Quan sát mấu chốt: Mẫu số $\\sum f_j(x) \\pi_j$ LÀ MỘT HẰNG SỐ GIỐNG HỆT NHAU CHO MỌI LỚP $k$! Khi so sánh xem lớp nào có điểm cao nhất để gán nhãn, ta hoàn toàn có thể VỨT BỎ MẪU SỐ, chỉ cần so sánh tử số $f_k(x) \\pi_k$ là đủ! Điều này tiết kiệm 90% khối lượng tính toán.",
          "method_used": "Bảo toàn cực trị qua phép chia hằng số dương"
        }
      ],
      "significance": "Công thức toán học trung tâm của toàn bộ họ mô hình Generative Classifiers: Để phân loại, ta chỉ cần ước lượng hàm mật độ $f_k(x)$ (bằng phân phối Gauss) và xác suất tiên nghiệm $\\pi_k$ cho từng lớp!"
    },
    "slow_learner_corner": {
      "analogy": "Hãy tưởng tượng bạn đang chia một chiếc bánh pizza: Tổng số tiền đóng góp mua bánh là 100.000đ (đây là mẫu số: tiền bạn An đóng + tiền bạn Bình đóng + tiền bạn Cúc đóng). Bạn An đóng 50.000đ (tử số). Tỷ lệ miếng bánh của bạn An là $\\frac{50.000}{100.000} = 50\\%$. Khi so sánh xem ai đóng nhiều tiền nhất để trao quyền chọn topping, bạn chỉ cần nhìn vào con số tiền đóng của từng người ($50k > 30k > 20k$) chứ không cần chia cho 100k làm gì cho mệt!",
      "plain_explanation": "Hàm hợp lý $f_k(x)$ đo lường hình dáng đám mây dữ liệu của lớp $k$, còn $\\pi_k$ là quy mô dân số ban đầu của lớp đó. Mẫu số $\\sum f_j(x) \\pi_j$ là tổng toàn bộ xác suất của mọi lớp cộng lại, giúp chia tỉ lệ để các xác suất hậu nghiệm $P(y=k|x)$ có tổng bằng đúng 100%. Khi phân loại, ta chỉ cần chọn lớp nào có tích $f_k(x) \\pi_k$ lớn nhất (tức $\\arg\\max$).",
      "faq": "Nếu ta hoàn toàn không biết xác suất tiên nghiệm $\\pi_k$ thì sao? Trả lời: Nếu không có dữ liệu gì về tỷ lệ xuất hiện ban đầu, ta áp dụng 'Nguyên lý bất khả phân biệt' của Laplace: Coi tất cả các lớp có cơ hội xuất hiện như nhau: $\\pi_1 = \\pi_2 = \\dots = \\pi_K = 1/K$. Khi đó quyết định hoàn toàn phụ thuộc vào Likelihood $f_k(x)$ (Quy tắc Maximum Likelihood Estimation - MLE)."
    },
    "key_takeaways": [
      "Công thức chuẩn: $P(y=k \\mid x) = \\frac{f_k(x) \\pi_k}{\\sum_{j=1}^K f_j(x) \\pi_j}$.",
      "Mẫu số là hằng số chuẩn hóa, không phụ thuộc vào lớp $k$.",
      "Quy tắc quyết định tối ưu chỉ cần so sánh tử số: $\\hat{y} = \\arg\\max_k [f_k(x) $\\pi_k$]$.",
      "$\\pi_k$: Xác suất tiên nghiệm; $f_k(x)$: Hàm mật độ xác suất theo lớp."
    ]
  },
  {
    "slide_number": 16,
    "title": "Bayes' Rule Reminder - Khẩu Hiệu Vàng: Posterior = (Likelihood x Prior) / Evidence",
    "category": "Khái niệm nền tảng",
    "slide_image": "assets/slides/classification/slide_16.png",
    "lecturer_voice": "Chào các bạn! Slide 16 đúc kết toàn bộ triết lý tư duy Bayes vào 4 từ ngữ kinh điển của Trí tuệ Nhân tạo: Posterior = (Likelihood x Prior) / Evidence! Bất kỳ kỹ sư AI hay nhà khoa học dữ liệu nào trên thế giới cũng phải thuộc nằm lòng khẩu hiệu này. Đây không đơn thuần là một công thức toán, đây là cơ chế cập nhật niềm tin của bộ não con người: Niềm tin sau khi quan sát dữ liệu bằng Độ hợp lý của dữ liệu nhân với Kinh nghiệm có sẵn trước đó, chia cho Bằng chứng tổng thể. Hãy cùng tôi giải phẫu ý nghĩa sâu xa của từng từ!",
    "math_breakdown": {
      "has_math": true,
      "formula_name": "Khẩu hiệu Vàng Bayes (The Bayesian Mantra) & Ý nghĩa Triết học Suy luận",
      "original_form": "$\\text{Posterior} = \\frac{\\text{Likelihood} \\times \\text{Prior}}{\\text{Evidence}} \\iff P(y=k \\mid x) = \\frac{p(x \\mid y=k) P(y=k)}{p(x)}$",
      "method": "Phân rã Khái niệm Suy luận Thống kê Bayes (Bayesian Epistemology)",
      "steps": [
        {
          "step_num": 1,
          "title": "Posterior - Xác suất Hậu nghiệm (Niềm tin sau khi có dữ liệu)",
          "latex": "\\text{Posterior} = P(y = k \\mid X = x)",
          "explanation": "Đích đến cuối cùng của suy luận. Trả lời câu hỏi: 'Sau khi đã nhìn thấy toàn bộ hồ sơ đặc trưng $x$, mức độ chắc chắn đối tượng này thuộc lớp $k$ là bao nhiêu?'.",
          "method_used": "Xác suất hậu nghiệm"
        },
        {
          "step_num": 2,
          "title": "Likelihood - Độ hợp lý (Dữ liệu nói gì)",
          "latex": "\\text{Likelihood} = p(X = x \\mid y = k) = f_k(x)",
          "explanation": "Tiếng nói từ thực nghiệm hiện tại. Trả lời câu hỏi: 'Nếu đối tượng thực sự thuộc lớp $k$, thì việc xuất hiện bộ thuộc tính $x$ này là bình thường hay kỳ quặc?'. Giá trị $f_k(x)$ càng cao chứng tỏ dữ liệu càng ủng hộ giả thuyết lớp $k$.",
          "method_used": "Hàm hợp lý thống kê"
        },
        {
          "step_num": 3,
          "title": "Prior - Xác suất Tiên nghiệm (Kinh nghiệm quá khứ nói gì)",
          "latex": "\\text{Prior} = P(y = k) = \\pi_k",
          "explanation": "Tri thức nền tảng có sẵn từ trước khi thu thập dữ liệu $x$. Trả lời câu hỏi: 'Trong tự nhiên nói chung, lớp $k$ này phổ biến hay hiếm hoi?'. Prior đóng vai trò như chiếc phanh kìm hãm những kết luận vội vàng dựa trên dữ liệu nhiễu.",
          "method_used": "Xác suất tiên nghiệm"
        },
        {
          "step_num": 4,
          "title": "Evidence - Bằng chứng toàn cục (Hệ số chuẩn hóa)",
          "latex": "\\text{Evidence} = p(X = x) = \\sum_{j=1}^K f_j(x) \\pi_j",
          "explanation": "Tổng xác suất xuất hiện của bộ thuộc tính $x$ trên toàn bộ vũ trụ dữ liệu. Đóng vai trò là mẫu số chuẩn hóa để đảm bảo tổng các Posterior trên mọi lớp luôn bằng đúng 1.",
          "method_used": "Bằng chứng mẫu toàn cục"
        },
        {
          "step_num": 5,
          "title": "Cơ chế cập nhật niềm tin liên tục (Sequential Updating)",
          "latex": "\\text{Posterior}_{t} \\propto \\text{Likelihood}_{t} \\times \\text{Prior}_{t} = \\text{Likelihood}_{t} \\times \\text{Posterior}_{t-1}",
          "explanation": "Sức mạnh vĩ đại của Bayes: Niềm tin hậu nghiệm của ngày hôm nay sẽ trở thành niềm tin tiên nghiệm của ngày mai! Khi có thêm dữ liệu mới, mô hình cập nhật niềm tin liên tục mà không cần học lại từ đầu.",
          "method_used": "Cập nhật Bayes đệ quy (Recursive Bayesian Estimation)"
        }
      ],
      "significance": "Trở thành kim chỉ nam nhận thức luận cho toàn bộ các mô hình học máy: Từ Naive Bayes, Linear Discriminant Analysis, đến mạng Bayes và mô hình ngôn ngữ lớn (LLM)."
    },
    "slow_learner_corner": {
      "analogy": "Bạn nghe thấy tiếng sấm chớp ầm ầm ngoài trời (Evidence $x$). Bạn muốn biết xác suất trời sẽ mưa to là bao nhiêu (Posterior)? Bạn sẽ suy nghĩ: (1) Mùa này đang là mùa mưa hay mùa khô hạn ở Sài Gòn (Prior $\\pi_k$)? (2) Với tiếng sấm dữ dội như thế này, nếu trời mưa thì khả năng có sấm chớp là bao nhiêu (Likelihood $f_k(x)$)? Bạn nhân hai điều đó lại: Dù sấm rất to (Likelihood cao), nhưng nếu đang là giữa trưa tháng Giêng mùa khô hạn (Prior cực thấp), bạn vẫn đoán rằng chưa chắc trời đã mưa!",
      "plain_explanation": "Tại sao phải cần cả Prior lẫn Likelihood? Hãy nghĩ về một căn bệnh cực hiếm: Cứ 1 triệu người mới có 1 người mắc (Prior = 0.000001). Một que thử xét nghiệm có độ chính xác 99% (Likelihood = 0.99). Nếu bạn đi thử que và que báo 'Dương tính', liệu bạn có chắc chắn 99% bị bệnh không? KHÔNG HỀ! Vì căn bệnh quá hiếm, tỷ lệ thật bạn mắc bệnh sau khi tính theo Bayes chỉ vào khoảng 0.01%! Đó là lý do vì sao không bao giờ được bỏ quên Prior.",
      "faq": "Trong bài tập BT2, Prior được ước lượng như thế nào? Trả lời: Trong notebook BT2, giảng viên đếm số lượng mẫu của từng lớp trong tập train chia cho tổng số mẫu: $\\hat{\\pi}_c = \\frac{N_c}{N}$. Ví dụ lớp 1 có 300 mẫu, lớp 2 có 300 mẫu, lớp 3 có 400 mẫu trên tổng 1000 mẫu thì $\\hat{\\pi}_1 = 0.3, \\hat{\\pi}_2 = 0.3, \\hat{\\pi}_3 = 0.4$."
    },
    "key_takeaways": [
      "Khẩu hiệu vàng: $\\text{Posterior} = \\frac{\\text{Likelihood} \\times \\text{Prior}}{\\text{Evidence}}$.",
      "Posterior: Niềm tin sau khi thấy dữ liệu.",
      "Likelihood: Mức độ tương thích của dữ liệu với từng lớp.",
      "Prior: Tỷ lệ phân bố nền tảng của từng lớp trong tự nhiên.",
      "Evidence: Tổng bằng chứng chuẩn hóa tổng xác suất bằng 1."
    ]
  },
  {
    "slide_number": 17,
    "title": "Bayes Classifiers - Bộ Phân Lớp Bayes Tối Ưu (Bayes Optimal Classifier)",
    "category": "Chứng minh định lý",
    "slide_image": "assets/slides/classification/slide_17.png",
    "lecturer_voice": "Chào các bạn! Slide kết luận của chương Phân lớp mang tên 'Bộ phân lớp Bayes tối ưu' (Bayes Optimal Classifier). Trong lý thuyết học máy thống kê, đây được coi là 'Vị thần tối cao' hay 'Cận trên lý thuyết tuyệt đối'. Không có bất kỳ thuật toán AI nào trên thế giới - dù là Mạng nơ-ron sâu 1000 lớp hay Siêu máy tính - có thể đạt sai số phân loại thấp hơn Bộ phân lớp Bayes tối ưu nếu phân phối dữ liệu thực sự đã được biết trước! Hãy cùng tôi chứng minh chặt chẽ vì sao quy tắc chọn argmax Posterior lại giảm thiểu sai số xuống mức tối thiểu tuyệt đối.",
    "math_breakdown": {
      "has_math": true,
      "formula_name": "Định lý Tối ưu hóa Rủi ro Bayes (Bayes Risk Minimization) Dưới Hàm Mất Mát 0-1",
      "original_form": "$f^*(x) = \\arg\\max_{k \\in \\{1, \\dots, K\\}} P(y = k \\mid X = x)$",
      "method": "Lý thuyết Quyết định Thống kê (Statistical Decision Theory) & Cực tiểu hóa Rủi ro Có điều kiện",
      "steps": [
        {
          "step_num": 1,
          "title": "Hàm mất mát 0-1 (Zero-One Loss Function)",
          "latex": "L(y, \\hat{y}) = \\mathbb{I}(y \\ne \\hat{y}) = \\begin{cases} 0 & \\text{nếu đoán đúng } (y = \\hat{y}) \\\\ 1 & \\text{nếu đoán sai } (y \\ne \\hat{y}) \\end{cases}",
          "explanation": "Trong bài toán phân lớp, mục tiêu của ta là tối thiểu hóa số lần dự đoán sai. Đoán đúng bị phạt 0 điểm, đoán sai bị phạt 1 điểm.",
          "method_used": "Hàm mất mát phân loại 0-1"
        },
        {
          "step_num": 2,
          "title": "Rủi ro có điều kiện khi quyết định chọn nhãn c (Conditional Risk)",
          "latex": "R(c \\mid x) = \\mathbb{E}_{y|x}[L(y, c)] = \\sum_{k=1}^K L(k, c) P(y = k \\mid X = x) = \\sum_{k \\ne c} P(y = k \\mid X = x)",
          "explanation": "Rủi ro có điều kiện là kỳ vọng điểm phạt khi ta quyết định gán điểm $x$ vào nhãn $c$. Vì đoán đúng nhãn $c$ bị phạt 0, tổng điểm phạt chỉ còn lại tổng xác suất của tất cả các lớp khác $k \\ne c$.",
          "method_used": "Tính kỳ vọng có điều kiện của tổn thất"
        },
        {
          "step_num": 3,
          "title": "Biến đổi rủi ro qua phần bù xác suất",
          "latex": "R(c \\mid x) = \\sum_{k \\ne c} P(y = k \\mid X = x) = 1 - P(y = c \\mid X = x)",
          "explanation": "Vì tổng xác suất của tất cả các lớp bằng 1 ($\\sum_k P(y=k|x) = 1$), tổng các lớp khác $c$ chính bằng phần bù: $1 - P(y=c|X=x)$!",
          "method_used": "Quy tắc phần bù xác suất"
        },
        {
          "step_num": 4,
          "title": "Cực tiểu hóa rủi ro tương đương cực đại hóa Posterior",
          "latex": "\\min_{c} R(c \\mid x) = \\min_{c} [1 - P(y = c \\mid X = x)] \\iff \\max_{c} P(y = c \\mid X = x)",
          "explanation": "Để làm cho rủi ro $1 - P(y=c|x)$ nhỏ nhất có thể, ta bắt buộc phải làm cho $P(y=c|x)$ lớn nhất có thể! Đây chính là nguồn gốc xuất xứ của quy tắc $\\arg\\max$.",
          "method_used": "Tương đương cực trị hàm mục tiêu"
        },
        {
          "step_num": 5,
          "title": "Bộ phân lớp Bayes tối ưu & Sai số Bayes không thể triệt tiêu",
          "latex": "f^*(x) = \\arg\\max_{k} P(y = k \\mid X = x) \\quad \\text{với Sai số tối thiểu } E^* = 1 - \\mathbb{E}_x \\left[ \\max_k P(y = k \\mid X = x) \\right]",
          "explanation": "Con số $E^*$ được gọi là Sai số Bayes (Bayes Error Rate) hay Sai số bất khả quy (Irreducible Error). Kể cả mô hình hoàn hảo nhất vũ trụ vẫn có sai số $E^* > 0$ do bản chất hai lớp bị chồng lấn tự nhiên trong không gian.",
          "method_used": "Xác lập cận dưới sai số phân loại toàn cầu"
        }
      ],
      "significance": "Định lý chứng minh rằng: Mọi nỗ lực của các mô hình học máy (Logistic Regression, LDA, QDA, SVM, Neural Networks) thực chất đều là cố gắng xấp xỉ Bộ phân lớp Bayes tối ưu này càng gần càng tốt."
    },
    "slow_learner_corner": {
      "analogy": "Bạn đang chơi trò đuổi hình bắt chữ. Người dẫn chương trình đưa ra gợi ý, bạn thấy 70% khả năng đáp án là chữ A, 30% khả năng là chữ B. Chiến lược thông minh nhất để bạn không bị trừ điểm là gì? Chắc chắn là chọn đáp án A! Nếu bạn chọn đáp án B, xác suất bạn bị phạt sẽ là 70%; trong khi chọn A bạn chỉ có 30% rủi ro bị phạt. Bộ phân lớp Bayes tối ưu chính là người chơi thông minh nhất đó!",
      "plain_explanation": "Bộ phân lớp Bayes tối ưu giống như một vị thần thông thái biết trước tương lai của xác suất. Nhưng tại sao con người vẫn cần sáng tạo ra LDA, QDA hay Naive Bayes? Bởi vì trong thực tế, chúng ta KHÔNG BIẾT TRƯỚC phân phối xác suất thật của tự nhiên! Ta chỉ có trong tay một tập dữ liệu mẫu nhỏ gồm vài trăm hay vài nghìn dòng. Toàn bộ các thuật toán phân lớp sinh ra là để ước lượng xấp xỉ vị thần này dựa trên mẫu dữ liệu có hạn.",
      "faq": "Sai số Bayes (Bayes Error Rate) là gì? Có thể đưa sai số về 0% được không? Trả lời: Không thể! Nếu hai giống hoa hồng có kích thước cánh hoa bị trùng nhau một đoạn (vùng chồng lấn), thì dù bạn có thông minh đến mấy, tại vùng đó bạn vẫn có xác suất đoán nhầm. Sai số Bayes là độ bất định cố hữu của tự nhiên mà không thuật toán nào xóa bỏ được."
    },
    "key_takeaways": [
      "Hàm mất mát 0-1: Phạt 1 điểm nếu đoán sai, phạt 0 điểm nếu đoán đúng.",
      "Rủi ro có điều kiện: $R(c \\mid x) = 1 - P(y=c \\mid x)$.",
      "Quy tắc Bayes tối ưu: $f^*(x) = \\arg\\max_k P(y=k \\mid x)$.",
      "Sai số Bayes (Bayes Error Rate) là cận dưới sai số lý thuyết không thể vượt qua."
    ]
  }
];