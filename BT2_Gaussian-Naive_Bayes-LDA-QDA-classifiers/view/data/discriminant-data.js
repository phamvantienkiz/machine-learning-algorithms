window.DISCRIMINANT_DATA = [
  {
    "slide_number": 1,
    "title": "Discriminant Analysis - Giới Thiệu Chuyên Đề Phân Tích Phân Biệt",
    "category": "Khái niệm nền tảng",
    "slide_image": "assets/slides/discriminant/slide_1.png",
    "lecturer_voice": "Chào các bạn học viên cao học và sinh viên UIT! Hôm nay chúng ta bước vào chuyên đề trọng tâm bậc nhất của môn học: Phân tích phân biệt (Discriminant Analysis). Đây là lý thuyết nền tảng trực tiếp của Bài tập 2 (BT2), bao gồm Fisher Linear Discriminant, Canonical Discriminant Analysis (CDA), Gaussian Naive Bayes, Linear Discriminant Analysis (LDA), và Quadratic Discriminant Analysis (QDA). Mục tiêu của bài giảng là giúp các bạn hiểu cặn kẽ từ bản chất hình học tách cụm của Fisher đến các phương trình hàm phân biệt xác suất Gaussian.",
    "math_breakdown": {
      "has_math": false,
      "formula_name": "Giới thiệu chuyên đề",
      "original_form": "",
      "method": "Tổng quan phân tích phân biệt",
      "steps": [],
      "significance": "Xác lập bối cảnh trung tâm cho toàn bộ bài tập BT2."
    },
    "slow_learner_corner": {
      "analogy": "PCA tìm góc chụp ảnh thấy vật thể to nhất; còn Phân tích phân biệt tìm góc chụp để phân biệt rõ nhất giữa bạn và người bên cạnh!",
      "plain_explanation": "Phân tích phân biệt là phương pháp tìm các trục hoặc ranh giới toán học giúp chia tách các nhóm dữ liệu ra xa nhau nhất.",
      "faq": "Tại sao không dùng luôn PCA để phân loại? Trả lời: Vì PCA không nhìn vào nhãn lớp Y. Một hướng có phương sai lớn nhất có thể làm hai nhóm bị chồng lấn đè lên nhau, trong khi Discriminant Analysis biết nhãn lớp nên sẽ tìm hướng tách rời hai nhóm."
    },
    "key_takeaways": [
      "Chuyên đề trọng tâm trực tiếp cho Bài tập 2 (BT2).",
      "Bao gồm cả tiếp cận Hình học (Fisher/CDA) và tiếp cận Xác suất (Gaussian/LDA/QDA/GNB).",
      "Mục tiêu: Tối đa hóa khoảng cách giữa các nhóm và tối thiểu hóa sự phân tán nội bộ."
    ]
  },
  {
    "slide_number": 2,
    "title": "Motivation - Tập Dữ Liệu Hoa Iris Của Fisher (1936)",
    "category": "Mô hình hóa",
    "slide_image": "assets/slides/discriminant/slide_2.png",
    "lecturer_voice": "Để minh họa cho bài toán, chúng ta sử dụng tập dữ liệu kinh điển nhất lịch sử thống kê: Iris Dataset do nhà sinh học Ronald Fisher công bố năm 1936. Dữ liệu gồm 150 bông hoa Iris thuộc 3 loài: Setosa, Versicolor, và Virginica (mỗi loài 50 bông). Mỗi bông hoa được đo 4 kích thước: Chiều dài đài hoa (Sepal length), Chiều rộng đài hoa (Sepal width), Chiều dài cánh hoa (Petal length), và Chiều rộng cánh hoa (Petal width).",
    "math_breakdown": {
      "has_math": true,
      "formula_name": "Ma trận dữ liệu mẫu Iris",
      "original_form": "$X \\in \\mathbb{R}^{150 \\times 4}, \\quad Y \\in \\{1, 2, 3\\}^{150}$",
      "method": "Mô hình hóa dữ liệu thực nghiệm",
      "steps": [
        {
          "step_num": 1,
          "title": "Cấu trúc ma trận thiết kế (Design Matrix)",
          "latex": "X = \\begin{bmatrix} x_1^T \\\\ \\vdots \\\\ x_{150}^T \\end{bmatrix} \\in \\mathbb{R}^{150 \\times 4}, \\quad Y = [y_1, \\dots, y_{150}]^T \\in \\{1, 2, 3\\}^{150}",
          "explanation": "Gồm n = 150 quan sát, p = 4 biến dự báo và K = 3 lớp loài hoa.",
          "method_used": "Ma trận hóa tập mẫu"
        }
      ],
      "significance": "Tập dữ liệu chuẩn mực để kiểm nghiệm khả năng phân tách của các thuật toán phân lớp."
    },
    "slow_learner_corner": {
      "analogy": "Giống như bạn nhặt được 150 chiếc lá của 3 loài cây khác nhau. Bạn lấy thước kẻ đo chiều dài và chiều rộng của từng chiếc lá để phân biệt chúng.",
      "plain_explanation": "Dữ liệu mẫu nhỏ gọn nhưng chứa đủ các tình huống: Có loài tách biệt hoàn toàn (Setosa) và có hai loài hơi đan xen vào nhau (Versicolor và Virginica).",
      "faq": "Có bao nhiêu loài hoa? Trả lời: Có đúng 3 loài, mỗi loài có đúng 50 mẫu dữ liệu."
    },
    "key_takeaways": [
      "Tập dữ liệu Iris gồm 150 mẫu, 4 biến đặc trưng, 3 loài hoa.",
      "Do Ronald Fisher công bố năm 1936.",
      "Chuẩn mực kinh điển cho các bài toán phân lớp."
    ]
  },
  {
    "slide_number": 3,
    "title": "Motivation - Khảo Sát Phân Phối Biến Khi Chưa Xét Nhãn Lớp",
    "category": "Mô hình hóa",
    "slide_image": "assets/slides/discriminant/slide_3.png",
    "lecturer_voice": "Slide 3 trình bày biểu đồ phân phối của 4 biến đo lường khi ta gom chung toàn bộ 150 bông hoa lại mà KHÔNG phân biệt loài hoa nào. Các bạn quan sát thấy: Mỗi biến có thang đo và miền giá trị (Range) hoàn toàn khác nhau. Petal length và Petal width có phân phối 2 đỉnh (Bimodal), báo hiệu rằng dữ liệu ngầm chứa các nhóm tách biệt bên trong.",
    "math_breakdown": {
      "has_math": false,
      "formula_name": "Phân phối biến gộp",
      "original_form": "",
      "method": "Thống kê mô tả một chiều",
      "steps": [],
      "significance": "Nhận diện cấu trúc đa đỉnh (Multimodal) gợi mở sự tồn tại của các phân lớp tiềm ẩn."
    },
    "slow_learner_corner": {
      "analogy": "Khi đo chiều cao của cả trường học mà thấy biểu đồ có hai ngọn núi nhô lên: Một ngọn núi thấp (học sinh cấp 1) và một ngọn núi cao (học sinh cấp 3).",
      "plain_explanation": "Nếu chỉ nhìn dữ liệu gộp chung, ta thấy một mớ hỗn độn. Nhưng khi tách theo nhãn loài, các nhóm sẽ lộ diện rõ ràng.",
      "faq": "Phân phối 2 đỉnh nghĩa là gì? Trả lời: Là biểu đồ có 2 ngọn đồi nhô lên, biểu hiện có ít nhất 2 nhóm đối tượng có số đo chênh lệch lớn."
    },
    "key_takeaways": [
      "4 biến có thang đo và hình dạng phân phối khác nhau.",
      "Dạng phân phối đa đỉnh phản ánh sự hiện diện của các nhóm lớp khác nhau.",
      "Cần phân tích phân phối riêng theo từng loài."
    ]
  },
  {
    "slide_number": 4,
    "title": "Motivation - Biểu Đồ Boxplot Theo Từng Loài Hoa",
    "category": "Trực giác hình học",
    "slide_image": "assets/slides/discriminant/slide_4.png",
    "lecturer_voice": "Slide 4 mang lại một phát hiện thị giác cực kỳ đắt giá thông qua biểu đồ hộp (Boxplot): Khi vẽ riêng cho từng loài, biến Petal length (chiều dài cánh hoa) và Petal width (chiều rộng cánh hoa) phân tách 3 loài hoa cực kỳ rõ rệt! Ba chiếc hộp nằm tách rời nhau trên trục tung. Ngược lại, biến Sepal length và Sepal width có các hộp đè lên nhau (Overlapping), phân biệt rất kém.",
    "math_breakdown": {
      "has_math": false,
      "formula_name": "So sánh Boxplot theo nhóm",
      "original_form": "",
      "method": "Trực quan hóa thống kê nhóm",
      "steps": [],
      "significance": "Nhận diện đặc trưng có lực phân biệt mạnh nhất đối với bài toán phân lớp."
    },
    "slow_learner_corner": {
      "analogy": "Muốn phân biệt chim cánh cụt và đà điểu, đo 'chiều dài cổ' thì thấy khác nhau một trời một vực (cánh hoa), còn đo 'nhiệt độ cơ thể' thì hai con giống hệt nhau (đài hoa)!",
      "plain_explanation": "Biến cánh hoa (Petal) là chìa khóa vàng để phân biệt hoa Iris; biến đài hoa (Sepal) ít có giá trị phân biệt hơn.",
      "faq": "Loài nào dễ tách nhất? Trả lời: Loài Setosa có cánh hoa ngắn tũn, tách biệt 100% với 2 loài còn lại mà không cần thuật toán phức tạp."
    },
    "key_takeaways": [
      "Cánh hoa (Petal length, Petal width) có lực phân biệt vượt trội.",
      "Đài hoa (Sepal length, Sepal width) bị chồng lấn phân phối đáng kể.",
      "Mục tiêu: Thuật toán cần tự động gán trọng số lớn cho các biến có ích."
    ]
  },
  {
    "slide_number": 5,
    "title": "Motivation - Đường Cong Hàm Mật Độ Theo Từng Loài",
    "category": "Trực giác hình học",
    "slide_image": "assets/slides/discriminant/slide_5.png",
    "lecturer_voice": "Slide 5 tái khẳng định nhận định trên qua các đường cong mật độ trơn (Density curves): Với Petal length, ngọn đồi màu đỏ (Setosa) đứng cô lập ở bên trái (1 đến 2 cm), trong khi Versicolor (xanh lá) và Virginica (xanh dương) đứng ở giữa và bên phải. Sự phân tách này cho thấy: Một biến tốt là biến mà các ngọn đồi mật độ của từng lớp cách xa nhau và thân đồi thon gọn, không đè lên nhau.",
    "math_breakdown": {
      "has_math": false,
      "formula_name": "Hàm mật độ ước lượng hạt (KDE)",
      "original_form": "",
      "method": "Ước lượng mật độ không tham số",
      "steps": [],
      "significance": "Trực quan hóa điều kiện phân biệt lý tưởng trong không gian xác suất 1 chiều."
    },
    "slow_learner_corner": {
      "analogy": "Giống như sóng radio: Các đài phát thanh phải phát ở các tần số cách xa nhau để không bị rè tiếng, đè sóng lên nhau.",
      "plain_explanation": "Đường cong mật độ cho thấy rõ ràng xác suất xuất hiện của từng giá trị trong từng loài hoa.",
      "faq": "Tại sao các ngọn đồi thon gọn lại tốt? Trả lời: Vì ngọn đồi thon gọn nghĩa là phương sai nội bộ nhỏ, các bông hoa trong cùng loài rất đồng đều, ít bị biến dị lung tung."
    },
    "key_takeaways": [
      "Hàm mật độ của Petal length phân tách gần như hoàn hảo 3 loài.",
      "Hai tiêu chuẩn của phân tách tốt: Đỉnh đồi cách xa nhau (Khoảng cách giữa các lớp lớn) và chân đồi hẹp (Phương sai trong lớp nhỏ)."
    ]
  },
  {
    "slide_number": 6,
    "title": "Distinguishing Species - Câu Hỏi Tìm Biến Phân Biệt Tốt Nhất",
    "category": "Mô hình hóa",
    "slide_image": "assets/slides/discriminant/slide_6.png",
    "lecturer_voice": "Từ quan sát thực tế, slide 6 đặt ra bài toán học thuật: Biến dự báo nào cung cấp sự phân biệt 'tốt nhất' giữa các loài hoa? Trong bài toán phân lớp, biến mục tiêu Y cung cấp một cấu trúc nhóm (Group structure). Ý tưởng cốt lõi của Phân tích Phân biệt là: Đi tìm những sự khác biệt có hệ thống (Systematic differences) giữa các nhóm dữ liệu.",
    "math_breakdown": {
      "has_math": false,
      "formula_name": "Khái quát bài toán phân biệt",
      "original_form": "",
      "method": "Đặt vấn đề học thuật",
      "steps": [],
      "significance": "Định hướng xây dựng các chỉ số định lượng toán học để đo độ phân biệt."
    },
    "slow_learner_corner": {
      "analogy": "Giống như việc tuyển chọn đặc công: Bài kiểm tra nào (chạy 100m, bắn súng, hay bơi lội) sẽ giúp ta chọn ra được người xuất sắc nhất một cách rõ ràng nhất?",
      "plain_explanation": "Chúng ta cần một công thức toán học tính ra một con số cụ thể, số càng to thì biến đó phân biệt càng tốt.",
      "faq": "Cấu trúc nhóm là gì? Trả lời: Là việc các cá thể được gán nhãn thành các nhóm định danh C_1, C_2, ..., C_K."
    },
    "key_takeaways": [
      "Biến phân loại $Y$ định hình cấu trúc nhóm cho dữ liệu.",
      "Cần tiêu chuẩn định lượng để đo lực phân biệt của các biến.",
      "Tìm kiếm sự khác biệt có hệ thống giữa các lớp."
    ]
  },
  {
    "slide_number": 7,
    "title": "Distinguishing Species - Thiết Lập Ký Hiệu & Trung Bình Nhóm",
    "category": "Mô hình hóa",
    "slide_image": "assets/slides/discriminant/slide_7.png",
    "lecturer_voice": "Slide 7 bắt đầu thiết lập ký hiệu toán học cho bài toán 1 chiều (1 biến X): Xét n cá thể thuộc K lớp C_1, ..., C_K. Lớp k có n_k cá thể, tổng số cá thể là n = sum n_k. Ta tính được hai loại trung bình: Trung bình toàn cục $\\bar{x}$ của toàn bộ n mẫu, và Trung bình riêng $\\bar{x}_k$ của từng lớp k.",
    "math_breakdown": {
      "has_math": true,
      "formula_name": "Trung bình toàn cục và trung bình nhóm",
      "original_form": "$\\bar{x} = \\frac{1}{n} \\sum_{i=1}^n x_i, \\quad \\bar{x}_k = \\frac{1}{n_k} \\sum_{i=1}^{n_k} x_{ik}$",
      "method": "Thống kê trung bình nhóm",
      "steps": [
        {
          "step_num": 1,
          "title": "Trung bình toàn cục (Global Mean)",
          "latex": "\\bar{x} = \\frac{1}{n} \\sum_{i=1}^n x_i = \\sum_{k=1}^K \\frac{n_k}{n} \\bar{x}_k",
          "explanation": "Trung bình của toàn bộ dữ liệu, cũng chính là trung bình có trọng số của các trung bình nhóm.",
          "method_used": "Kỳ vọng mẫu toàn cục"
        },
        {
          "step_num": 2,
          "title": "Trung bình nhóm (Class Mean)",
          "latex": "\\bar{x}_k = \\frac{1}{n_k} \\sum_{i=1}^{n_k} x_{ik}",
          "explanation": "Vị trí tâm của lớp thứ k trên trục số.",
          "method_used": "Kỳ vọng mẫu theo điều kiện lớp"
        }
      ],
      "significance": "Cơ sở để tính toán độ phân tán giữa các nhóm và trong nội bộ nhóm."
    },
    "slow_learner_corner": {
      "analogy": "$\\bar{x}$ là điểm trung bình môn Toán của toàn bộ khối 12. Còn $\\bar{x}$_1, $\\bar{x}$_2, $\\bar{x}$_3 là điểm trung bình của từng lớp 12A1, 12A2, 12A3.",
      "plain_explanation": "Nếu các lớp học giỏi như nhau thì $\\bar{x}_k$ sẽ xấp xỉ $\\bar{x}$. Nếu có lớp chuyên Toán thì $\\bar{x}_k$ của lớp đó sẽ nhảy vọt lên cao hơn hẳn $\\bar{x}$.",
      "faq": "Tổng các n_k bằng gì? Trả lời: Bằng tổng cỡ mẫu n của toàn bộ tập dữ liệu."
    },
    "key_takeaways": [
      "$n$: Tổng số mẫu; $K$: Số lượng lớp; $n_k$: Cỡ mẫu của lớp $k$.",
      "$\\bar{x}$: Trung bình toàn cục; $\\bar{x}_k$: Trung bình của lớp $k$.",
      "Sự chênh lệch $\\bar{x}_k - \\bar{x}$ phản ánh mức độ tách biệt của lớp $k$ so với toàn thể."
    ]
  },
  {
    "slide_number": 8,
    "title": "Distinguishing Species - Đo Lường Độ Phân Tán: TSS & SS_k",
    "category": "Biến đổi toán học",
    "slide_image": "assets/slides/discriminant/slide_8.png",
    "lecturer_voice": "Slide 8 định nghĩa đại lượng đo độ tản mát trong thống kê: Tổng bình phương độ lệch toàn cục (Total Sum of Squares - TSS) đo tổng độ phân tán của toàn bộ dữ liệu quanh trung bình chung. Trong khi đó, mỗi nhóm k có Tổng bình phương độ lệch nội bộ riêng (SS_k) đo độ tản mát của các thành viên quanh trung bình của nhóm đó.",
    "math_breakdown": {
      "has_math": true,
      "formula_name": "Tổng bình phương toàn cục và nội bộ nhóm",
      "original_form": "$TSS = \\sum_{i=1}^n (x_i - \\bar{x})^2, \\quad SS_k = \\sum_{i=1}^{n_k} (x_{ik} - \\bar{x}_k)^2$",
      "method": "Đo lường độ phân tán bình phương",
      "steps": [
        {
          "step_num": 1,
          "title": "Tổng bình phương toàn cục (Total Sum of Squares - TSS)",
          "latex": "TSS = \\sum_{i=1}^n (x_i - \\bar{x})^2",
          "explanation": "Đo lường toàn bộ năng lượng biến thiên của dữ liệu khi bỏ qua nhãn lớp.",
          "method_used": "Phương sai toàn phần không chuẩn hóa"
        },
        {
          "step_num": 2,
          "title": "Tổng bình phương trong nhóm k (Class Sum of Squares - SS_k)",
          "latex": "SS_k = \\sum_{i=1}^{n_k} (x_{ik} - \\bar{x}_k)^2",
          "explanation": "Đo độ phân tán nội bộ riêng của lớp k quanh tâm $\\bar{x}_k$.",
          "method_used": "Phương sai nội bộ nhóm"
        }
      ],
      "significance": "Đặt nền móng cho kỹ thuật Phân tích phương sai (ANOVA - Analysis of Variance)."
    },
    "slow_learner_corner": {
      "analogy": "TSS giống như tổng số tiếng ồn của cả trường học. Còn SS_k là tiếng ồn riêng trong từng phòng học.",
      "plain_explanation": "Nếu học sinh trong lớp ngồi trật tự nghe giảng thì SS_k rất bé. Nếu học sinh chạy nhảy lung tung thì SS_k rất to.",
      "faq": "Tại sao lại bình phương? Trả lời: Vì nếu không bình phương, các độ lệch âm và dương sẽ triệt tiêu nhau thành 0! Bình phương đảm bảo mọi độ lệch đều là số dương."
    },
    "key_takeaways": [
      "TSS: Tổng bình phương độ lệch toàn cục quanh $\\bar{x}$.",
      "$SS_k$: Tổng bình phương độ lệch nội bộ lớp $k$ quanh $\\bar{x}_k$.",
      "Hiệu $($\\bar{x}_k$ - $\\bar{x}$)$ đo khoảng cách từ tâm nhóm tới tâm toàn cục."
    ]
  },
  {
    "slide_number": 9,
    "title": "Distinguishing Species - Ba Trụ Cột: TSS, BSS và WSS",
    "category": "Biến đổi toán học",
    "slide_image": "assets/slides/discriminant/slide_9.png",
    "lecturer_voice": "Slide 9 chính thức giới thiệu bộ ba đại lượng trụ cột của thống kê phân biệt: TSS (Total Sum of Squares), BSS (Between-group Sum of Squares - Tổng bình phương giữa các nhóm), và WSS (Within-group Sum of Squares - Tổng bình phương trong nội bộ các nhóm). BSS tóm tắt độ lệch của các tâm nhóm so với tâm chung. WSS là tổng độ tản mát nội bộ của tất cả các nhóm cộng lại.",
    "math_breakdown": {
      "has_math": true,
      "formula_name": "Bộ ba phương sai TSS, BSS, WSS",
      "original_form": "$BSS = \\sum_{k=1}^K n_k (\\bar{x}_k - \\bar{x})^2, \\quad WSS = \\sum_{k=1}^K SS_k$",
      "method": "Phân loại tổng bình phương",
      "steps": [
        {
          "step_num": 1,
          "title": "Tổng bình phương giữa các nhóm (BSS)",
          "latex": "BSS = \\sum_{k=1}^K n_k (\\bar{x}_k - \\bar{x})^2",
          "explanation": "Đo lường mức độ tách xa nhau giữa các trung tâm lớp. Lớp nào càng đông (n_k lớn) và tâm càng xa ($\\bar{x}_k$ - $\\bar{x}$ lớn) thì đóng góp vào BSS càng nhiều.",
          "method_used": "Độ phân tán liên nhóm"
        },
        {
          "step_num": 2,
          "title": "Tổng bình phương trong nội bộ các nhóm (WSS)",
          "latex": "WSS = \\sum_{k=1}^K SS_k = \\sum_{k=1}^K \\sum_{i=1}^{n_k} (x_{ik} - \\bar{x}_k)^2",
          "explanation": "Đo tổng độ nhiễu nội bộ của tất cả các lớp cộng dồn lại.",
          "method_used": "Độ phân tán nội nhóm"
        }
      ],
      "significance": "Cung cấp 2 thành phần đối lập: BSS đại diện cho tín hiệu phân biệt (Signal), WSS đại diện cho nhiễu nội bộ (Noise)."
    },
    "slow_learner_corner": {
      "analogy": "Hãy nghĩ đến tín hiệu đài phát thanh: BSS là âm lượng của bài hát bạn muốn nghe (Signal), WSS là tiếng xì xèo rè rè của sóng nhiễu (Noise)!",
      "plain_explanation": "Một thuật toán phân lớp tốt khao khát: BSS càng to càng tốt (các nhóm cách xa nhau) và WSS càng nhỏ càng tốt (nội bộ từng nhóm gom lại thật gọn gàng).",
      "faq": "BSS có phụ thuộc vào cỡ mẫu n_k không? Trả lời: Có! Tâm của một nhóm đông người bị lệch sẽ có sức nặng lớn hơn tâm của một nhóm chỉ có 1-2 người."
    },
    "key_takeaways": [
      "TSS: Toàn cục; BSS: Giữa các nhóm (Signal); WSS: Trong nội bộ nhóm (Noise).",
      "Mục tiêu phân biệt: Cực đại hóa BSS và cực tiểu hóa WSS."
    ]
  },
  {
    "slide_number": 10,
    "title": "Sum of Squares Decomposition - Chứng Minh Đẳng Thức TSS = BSS + WSS",
    "category": "Chứng minh định lý",
    "slide_image": "assets/slides/discriminant/slide_10.png",
    "lecturer_voice": "Slide 10 trình bày chứng minh toán học kinh điển của định lý Phân rã tổng bình phương: TSS = BSS + WSS! Giảng viên hướng dẫn kỹ thuật biến đổi: Ta chèn thêm trung bình nhóm $\\bar{x}_k$ vào giữa biểu thức (x_{ik} - $\\bar{x}$) = (x_{ik} - $\\bar{x}_k$) + ($\\bar{x}_k$ - $\\bar{x}$). Sau đó bình phương hai vế và lấy tổng. Điều kỳ diệu xảy ra: Số hạng tích chéo triệt tiêu hoàn toàn thành số 0!",
    "math_breakdown": {
      "has_math": true,
      "formula_name": "Chứng minh định lý phân rã phương sai ANOVA",
      "original_form": "$TSS = BSS + WSS$",
      "method": "Khai triển đại số & Triệt tiêu số hạng chéo",
      "steps": [
        {
          "step_num": 1,
          "title": "Chèn điểm mốc trung bình nhóm",
          "latex": "x_{ik} - \\bar{x} = (x_{ik} - \\bar{x}_k) + (\\bar{x}_k - \\bar{x})",
          "explanation": "Tách khoảng cách từ điểm tới tâm chung thành 2 đoạn.",
          "method_used": "Kỹ thuật thêm bớt đại số"
        },
        {
          "step_num": 2,
          "title": "Bình phương hai vế",
          "latex": "(x_{ik} - \\bar{x})^2 = (x_{ik} - \\bar{x}_k)^2 + (\\bar{x}_k - \\bar{x})^2 + 2(\\bar{x}_k - \\bar{x})(x_{ik} - \\bar{x}_k)",
          "explanation": "Áp dụng hằng đẳng thức đáng nhớ.",
          "method_used": "Khai triển hằng đẳng thức"
        },
        {
          "step_num": 3,
          "title": "Lấy tổng trên mọi cá thể i trong lớp k",
          "latex": "\\sum_{i=1}^{n_k} (x_{ik} - \\bar{x})^2 = \\sum_{i=1}^{n_k} (x_{ik} - \\bar{x}_k)^2 + n_k (\\bar{x}_k - \\bar{x})^2 + 2(\\bar{x}_k - \\bar{x}) \\sum_{i=1}^{n_k} (x_{ik} - \\bar{x}_k)",
          "explanation": "Rút thừa số chung ra ngoài dấu tổng.",
          "method_used": "Tính chất tuyến tính của phép lấy tổng"
        },
        {
          "step_num": 4,
          "title": "Chứng minh số hạng tích chéo bằng 0",
          "latex": "\\sum_{i=1}^{n_k} (x_{ik} - \\bar{x}_k) = \\sum_{i=1}^{n_k} x_{ik} - n_k \\bar{x}_k = n_k \\bar{x}_k - n_k \\bar{x}_k = 0",
          "explanation": "Tổng độ lệch của các điểm quanh chính trung bình của chúng luôn bằng 0 tuyệt đối! Số hạng tích chéo triệt tiêu hoàn toàn.",
          "method_used": "Định nghĩa trung bình mẫu"
        },
        {
          "step_num": 5,
          "title": "Lấy tổng trên toàn bộ K lớp",
          "latex": "TSS = BSS + WSS",
          "explanation": "Hoàn tất chứng minh đẳng thức phân rã phương sai ANOVA.",
          "method_used": "Đồng nhất thức ANOVA"
        }
      ],
      "significance": "Định lý nền tảng của thống kê: Tổng độ tản mát toàn cục luôn được phân rã rạch ròi thành phần tản mát giữa các nhóm cộng với phần tản mát nội bộ nhóm."
    },
    "slow_learner_corner": {
      "analogy": "Giống như tổng tài sản của một tập đoàn (TSS) bằng tài sản nằm rải rác giữa các chi nhánh khác nhau (BSS) cộng với tài sản nội bộ trong từng phòng ban của các chi nhánh đó (WSS).",
      "plain_explanation": "Phương pháp biến đổi ở đây là 'thêm bớt đại số' và dựa vào tính chất kỳ diệu: 'tổng độ lệch quanh trung bình luôn bằng 0'.",
      "faq": "Đẳng thức TSS = BSS + WSS có đúng với mọi tập dữ liệu không? Trả lời: Luôn luôn đúng 100% với MỌI tập dữ liệu số thực, không có ngoại lệ!"
    },
    "key_takeaways": [
      "Định lý phân rã: $TSS = BSS + WSS$.",
      "Số hạng tích chéo triệt tiêu hoàn toàn vì $\\sum (x_{ik} - $\\bar{x}_k$) = 0$.",
      "Bảo toàn tuyệt đối năng lượng phương sai của dữ liệu."
    ]
  },
  {
    "slide_number": 11,
    "title": "Correlation Ratio - Hệ Số Tương Quan Pearson eta^2",
    "category": "Biến đổi toán học",
    "slide_image": "assets/slides/discriminant/slide_11.png",
    "lecturer_voice": "Sau khi có phân rã TSS = BSS + WSS, slide 11 giới thiệu thước đo định lượng đầu tiên do Karl Pearson đề xuất: Tỷ số tương quan bình phương (Squared Correlation Ratio - \\eta^2). Công thức: \\eta^2 = \\frac{BSS}{TSS}. Chỉ số này đo lường tỷ lệ phần trăm độ phân tán toàn cục được giải thích bởi sự khác biệt giữa các nhóm, nhận giá trị từ 0 đến 1.",
    "math_breakdown": {
      "has_math": true,
      "formula_name": "Tỷ số tương quan Pearson eta^2",
      "original_form": "$\\eta^2(X, Y) = \\frac{BSS}{TSS} = 1 - \\frac{WSS}{TSS} \\in [0, 1]$",
      "method": "Tỷ số phương sai giải thích",
      "steps": [
        {
          "step_num": 1,
          "title": "Ý nghĩa hai trường hợp cực trị",
          "latex": "\\eta^2 = 0 \\iff BSS = 0 \\quad (\\text{không phân biệt được}); \\quad \\eta^2 = 1 \\iff WSS = 0 \\quad (\\text{phân biệt hoàn hảo})",
          "explanation": "\\eta^2 càng gần 1 thì biến đó càng phân biệt tốt.",
          "method_used": "Phân tích giới hạn biên"
        }
      ],
      "significance": "Cung cấp chỉ số chuẩn hóa từ 0 đến 1 để xếp hạng mức độ hiệu quả của từng thuộc tính."
    },
    "slow_learner_corner": {
      "analogy": "Giống như điểm số hiệu suất: \\eta^2 = 0.95 nghĩa là 95% sự khác biệt về số đo là do loài hoa quy định, chỉ có 5% là do yếu tố ngẫu nhiên khác.",
      "plain_explanation": "\\eta^2 càng gần 1 thì biến đó càng là 'vũ khí sắc bén' để mang đi phân lớp.",
      "faq": "\\eta^2 có liên quan gì đến R^2 trong hồi quy không? Trả lời: Chính là nó! Trong hồi quy tuyến tính, R^2 cũng đo tỷ lệ phương sai giải thích được bởi mô hình."
    },
    "key_takeaways": [
      "Hệ số tương quan: $\\eta^2 = \\frac{BSS}{TSS} \\in [0, 1]$.",
      "$\\eta^2 = 0$: Hoàn toàn không phân biệt được; $\\eta^2 = 1$: Phân biệt tuyệt đối hoàn hảo.",
      "Thước đo chuẩn hóa để đánh giá lực phân biệt của biến 1 chiều."
    ]
  },
  {
    "slide_number": 12,
    "title": "F-Ratio - Thống Kê F Của Fisher Trong Kiểm Định ANOVA",
    "category": "Biến đổi toán học",
    "slide_image": "assets/slides/discriminant/slide_12.png",
    "lecturer_voice": "Slide 12 giới thiệu chỉ số thứ hai do R.A. Fisher đề xuất: Thống kê tỷ số F (F-ratio / F-statistic). Công thức: F = \\frac{BSS / (K - 1)}{WSS / (n - K)}. Điểm cải tiến của Fisher là ông đã chia BSS và WSS cho bậc tự do (Degrees of freedom) của chúng! K-1 là số bậc tự do giữa K nhóm, n-K là số bậc tự do nội bộ của n quan sát. Tỷ số F càng lớn thì tín hiệu phân biệt càng vượt trội so với nhiễu ngẫu nhiên.",
    "math_breakdown": {
      "has_math": true,
      "formula_name": "Thống kê F-ratio của Fisher",
      "original_form": "$F = \\frac{BSS / (K - 1)}{WSS / (n - K)} = \\frac{MS_B}{MS_W}$",
      "method": "Tỷ số phương sai trung bình (Mean Squares)",
      "steps": [
        {
          "step_num": 1,
          "title": "Bình phương trung bình giữa các nhóm",
          "latex": "MS_B = \\frac{BSS}{K - 1}",
          "explanation": "Ước lượng phương sai giữa các nhóm đã hiệu chỉnh bậc tự do.",
          "method_used": "Chia bậc tự do nhóm"
        },
        {
          "step_num": 2,
          "title": "Bình phương trung bình trong nội bộ nhóm",
          "latex": "MS_W = \\frac{WSS}{n - K}",
          "explanation": "Ước lượng phương sai nhiễu nền nội bộ đã hiệu chỉnh bậc tự do.",
          "method_used": "Chia bậc tự do phần dư"
        },
        {
          "step_num": 3,
          "title": "Mối quan hệ trực tiếp giữa F và eta^2",
          "latex": "F = \\frac{n - K}{K - 1} \\left( \\frac{\\eta^2}{1 - \\eta^2} \\right)",
          "explanation": "Hàm số đồng biến đơn điệu: Cực đại hóa F tương đương hoàn toàn với cực đại hóa \\eta^2!",
          "method_used": "Biến đổi đại số tương đương"
        }
      ],
      "significance": "Cơ sở cho kiểm định giả thuyết thống kê ANOVA."
    },
    "slow_learner_corner": {
      "analogy": "Giống như tỷ số Tín hiệu trên Nhiễu (Signal-to-Noise Ratio - SNR) trong viễn thông. SNR càng cao thì âm thanh càng trong trẻo.",
      "plain_explanation": "Cả \\eta^2 và F đều chỉ ra cùng một kết quả: Biến nào có tỷ số lớn nhất là biến tốt nhất.",
      "faq": "Tại sao lại chia cho K-1 và n-K? Trả lời: Để loại bỏ sự thiên vị do số lượng lớp nhiều hay cỡ mẫu lớn, giúp so sánh công bằng giữa các tập dữ liệu khác nhau."
    },
    "key_takeaways": [
      "Thống kê F của Fisher: $F = \\frac{BSS/(K-1)}{WSS/(n-K)}$.",
      "Tỷ số Tín hiệu / Nhiễu đã chuẩn hóa theo bậc tự do.",
      "Cực đại hóa $F$ $\\iff$ Cực đại hóa $\\eta^2$."
    ]
  },
  {
    "slide_number": 13,
    "title": "Geometric Perspective - Không Gian Đa Chiều & Đám Mây Điểm",
    "category": "Trực giác hình học",
    "slide_image": "assets/slides/discriminant/slide_13.png",
    "lecturer_voice": "Từ slide 13, chúng ta nâng cấp bài toán từ 1 chiều lên không gian đa chiều p chiều. Dữ liệu gồm n cá thể tạo thành một đám mây điểm trong không gian p chiều. Thay vì chỉ là các con số vô hướng, giờ đây chúng ta làm việc với các vector và ma trận.",
    "math_breakdown": {
      "has_math": false,
      "formula_name": "Mô hình hóa hình học đa chiều",
      "original_form": "",
      "method": "Đại số tuyến tính không gian",
      "steps": [],
      "significance": "Mở rộng phân tích phân biệt từ 1 biến sang p biến kết hợp đồng thời."
    },
    "slow_learner_corner": {
      "analogy": "Ở phần trước ta chỉ xét 1 thước đo (1D). Giờ đây ta xem xét cả chiều dài, chiều rộng, độ dày đồng thời trong không gian 3D hoặc nhiều chiều hơn.",
      "plain_explanation": "Khi có nhiều chiều, các đám mây điểm có hình dạng elip hoặc quả trứng trong không gian.",
      "faq": "Tại sao cần mở rộng lên p chiều? Trả lời: Vì một biến đơn lẻ có thể không phân biệt được các lớp, nhưng khi kết hợp p biến lại trong không gian đa chiều, các lớp sẽ tách bạch rõ ràng."
    },
    "key_takeaways": [
      "Dữ liệu: Đám mây điểm trong không gian $\\mathbb{R}^p$.",
      "Chuyển từ đại số vô hướng sang đại số ma trận đa chiều."
    ]
  },
  {
    "slide_number": 14,
    "title": "Geometric Perspective - Trọng Tâm Toàn Cục g",
    "category": "Mô hình hóa",
    "slide_image": "assets/slides/discriminant/slide_14.png",
    "lecturer_voice": "Slide 14 định nghĩa Trọng tâm toàn cục (Global Centroid) g: Là điểm trung bình của toàn bộ các cá thể trong không gian, g = [$\\bar{x}$_1, $\\bar{x}$_2, ..., $\\bar{x}$_p]^T. Đây là tâm đối xứng tự nhiên của toàn bộ tập dữ liệu.",
    "math_breakdown": {
      "has_math": true,
      "formula_name": "Vector trọng tâm toàn cục",
      "original_form": "$g = \\frac{1}{n} \\sum_{i=1}^n x_i = [\\bar{x}_1, \\dots, \\bar{x}_p]^T \\in \\mathbb{R}^p$",
      "method": "Kỳ vọng mẫu đa chiều",
      "steps": [
        {
          "step_num": 1,
          "title": "Tọa độ trung bình từng biến",
          "latex": "\\bar{x}_j = \\frac{1}{n} \\sum_{i=1}^n x_{ij}, \\quad j = 1, \\dots, p",
          "explanation": "Mỗi thành phần của vector g là trung bình cộng của cột biến tương ứng.",
          "method_used": "Thống kê mô tả từng chiều"
        }
      ],
      "significance": "Điểm gốc quy chiếu cho toàn bộ các phép đo phân tán trong không gian."
    },
    "slow_learner_corner": {
      "analogy": "Trọng tâm g giống như tâm điểm cân bằng khối lượng của một chùm bóng bay lơ lửng trong phòng.",
      "plain_explanation": "Trọng tâm là vị trí trung tâm đại diện cho toàn thể quần thể dữ liệu.",
      "faq": "g có phụ thuộc vào nhãn lớp không? Trả lời: Không! Trọng tâm toàn cục g được tính chung cho toàn bộ dữ liệu, hoàn toàn không phân biệt nhãn lớp."
    },
    "key_takeaways": [
      "Trọng tâm toàn cục $g \\in \\mathbb{R}^p$ là tâm cân bằng của toàn bộ đám mây.",
      "Được tính bằng trung bình cộng của từng biến."
    ]
  },
  {
    "slide_number": 15,
    "title": "Geometric Perspective - Ma Trận Phân Tán Toàn Cục TSS & Hiệp Phương Sai V",
    "category": "Biến đổi toán học",
    "slide_image": "assets/slides/discriminant/slide_15.png",
    "lecturer_voice": "Chào các bạn! Slide 15 mở đầu góc nhìn hình học của Phân tích Phân biệt (Discriminant Analysis). Trước khi đi vào tách biệt từng nhóm, chúng ta phải đo lường được tổng độ phân tán của toàn bộ dữ liệu trong không gian $p$ chiều. Nếu dữ liệu đã được làm lệch tâm (Mean-centered, $g = \\mathbf{0}$), ma trận phân tán toàn cục chính là $TSS = X^T X$, và ma trận hiệp phương sai mẫu toàn cục là $V = \\frac{1}{n-1} X^T X$. Ma trận đối xứng cấp $p \\times p$ này chứa đựng toàn bộ thông tin về độ tản mát và mối tương quan giữa các biến số.",
    "math_breakdown": {
      "has_math": true,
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
          "latex": "V = \\frac{1}{n - 1} TSS = \\frac{1}{n - 1} X^T X = \\begin{bmatrix} s_1^2 & s_{12} & \\dots & s_{1p} \\\\ s_{21} & s_2^2 & \\dots & s_{2p} \\\\ \\vdots & \\vdots & \\ddots & \\vdots \\\\ s_{p1} & s_{p2} & \\dots & s_p^2 \\end{bmatrix}",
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
  },
  {
    "slide_number": 16,
    "title": "Geometric Perspective - Ký Hiệu Phân Nhóm Đa Chiều",
    "category": "Khái niệm nền tảng",
    "slide_image": "assets/slides/discriminant/slide_16.png",
    "lecturer_voice": "Chào các bạn! Slide 16 chuẩn hóa toàn bộ hệ thống ký hiệu phân nhóm cho bài toán phân loại đa lớp. Để không bao giờ bị rối loạn giữa hàng trăm công thức sau này, các bạn cần nắm vững 'Bảng từ điển ký hiệu 4 cột': Nhãn lớp k, số quan sát từng lớp n_k, vector mẫu x_{ik}, và giá trị trung bình từng thuộc tính trong từng lớp. Một khi ký hiệu đã sáng rõ, các biến đổi toán học sẽ tự động trôi chảy mượt mà!",
    "math_breakdown": {
      "has_math": true,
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
  },
  {
    "slide_number": 17,
    "title": "Geometric Perspective - Minh Họa Các Cụm Lớp C_k",
    "category": "Trực giác hình học",
    "slide_image": "assets/slides/discriminant/slide_17.png",
    "lecturer_voice": "Chào các bạn! Slide 17 minh họa hình học của dữ liệu phân nhóm: Trong không gian đặc trưng p chiều, mỗi lớp C_k hình thành một đám mây điểm riêng. Mục tiêu tối thượng của Phân tích Phân biệt (Discriminant Analysis) là gì? Đó là tìm ra một phép chiếu hoặc một hàm toán học sao cho: Khoảng cách giữa các đám mây là XA NHAU NHẤT, trong khi kích thước nội bộ của từng đám mây là CO CỤM NHỎ GỌN NHẤT!",
    "math_breakdown": {
      "has_math": true,
      "formula_name": "Mô hình Hình học Đám mây Điểm & Nguyên lý Phân biệt Cốt lõi",
      "original_form": "$\\max \\text{Separation between clusters} \\quad \\text{and} \\quad \\min \\text{Spread within clusters}$",
      "method": "Hình học không gian đa chiều & Tỷ số Tín hiệu trên Nhiễu (SNR)",
      "steps": [
        {
          "step_num": 1,
          "title": "Đám mây điểm của từng lớp trong không gian Euclid",
          "latex": "\\mathcal{S}_k = \\{x_{1k}, x_{2k}, \\dots, x_{n_k, k}\\} \\subset \\mathbb{R}^p",
          "explanation": "Mỗi lớp $k$ chiếm giữ một vùng lãnh thổ trong không gian $p$ chiều, được đặc trưng bởi tâm cụm $g_k = \\frac{1}{n_k}\\sum_{i=1}^{n_k} x_{ik}$ và ma trận hiệp phương sai nội bộ $W_k$.",
          "method_used": "Biểu diễn hình học cụm điểm"
        },
        {
          "step_num": 2,
          "title": "Hai lực cạnh tranh trong bài toán phân biệt",
          "latex": "\\text{Lực 1: Đẩy xa tâm } \\|g_j - g_k\\| \\to \\max \\quad \\text{và} \\quad \\text{Lực 2: Nén chặt nội bộ } \\text{Var}(C_k) \\to \\min",
          "explanation": "Nếu chỉ đẩy xa tâm mà các cụm phình to khổng lồ thì chúng vẫn chồng lấn dẫm đạp lên nhau. Ngược lại, nếu các cụm co cụm nhỏ xíu mà tâm dính sát nhau thì cũng không phân biệt được. Mục tiêu phân loại lý tưởng đòi hỏi: Khoảng cách giữa các tâm càng xa càng tốt, đồng thời độ tản mát nội bộ từng cụm càng hẹp càng tốt!",
          "method_used": "Trực giác phân biệt lớp Fisher"
        },
        {
          "step_num": 3,
          "title": "Chiếu xuống đường thẳng chiếu w và Tỷ số tán xạ",
          "latex": "z = w^T x \\implies \\text{Khoảng cách giữa 2 tâm chiếu: } (w^T g_1 - w^T g_2)^2 = w^T (g_1 - g_2)(g_1 - g_2)^T w = w^T B w",
          "explanation": "Khi ta chọn một hướng chiếu vector cột $w \\in \\mathbb{R}^p$, mỗi điểm $x$ được ánh xạ thành một số thực $z = w^T x$. Khi đó độ lệch giữa 2 tâm cụm sau khi chiếu chính là $w^T B w$, đại diện cho phương sai giữa các nhóm (Between-class variance).",
          "method_used": "Phép chiếu tuyến tính 1D"
        },
        {
          "step_num": 4,
          "title": "Phương sai nội bộ sau khi chiếu và Tỷ số Rayleigh",
          "latex": "s_1^2 + s_2^2 = w^T W_1 w + w^T W_2 w = w^T W w \\implies J(w) = \\frac{w^T B w}{w^T W w}",
          "explanation": "Tổng phương sai nội bộ của 2 nhóm trên trục chiếu $w$ bằng $w^T W w$. Tỷ số Rayleigh $J(w)$ chính là thước đo tỉ lệ 'Độ tách biệt giữa các tâm' trên 'Độ nhòe nội bộ'. Hướng chiếu tối ưu $w^*$ là hướng làm cho $J(w)$ đạt cực đại tuyệt đối!",
          "method_used": "Tối ưu hóa tỷ số Rayleigh"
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
  },
  {
    "slide_number": 18,
    "title": "Geometric Perspective - Trọng Tâm Riêng Của Từng Lớp g_k",
    "category": "Biến đổi toán học",
    "slide_image": "assets/slides/discriminant/slide_18.png",
    "lecturer_voice": "Chào các bạn! Slide 18 định nghĩa đại lượng hình học quan trọng bậc nhất của từng nhóm: Vector Trọng tâm Lớp (Class Centroid), ký hiệu là g_k. Đây là điểm trung tâm đại diện cho toàn bộ lớp k. Chúng ta cũng sẽ thiết lập mối liên hệ giữa các trọng tâm riêng g_k và trọng tâm toàn thể g thông qua công thức bình quân gia quyền theo cỡ mẫu n_k.",
    "math_breakdown": {
      "has_math": true,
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
  },
  {
    "slide_number": 19,
    "title": "Geometric Perspective - Ma Trận Phân Tán Nội Bộ Lớp CSS_k & Hiệp Phương Sai W_k",
    "category": "Biến đổi toán học",
    "slide_image": "assets/slides/discriminant/slide_19.png",
    "lecturer_voice": "Chào các bạn! Slide 19 đi sâu vào nội bộ từng nhóm: Mỗi lớp k có độ tản mát và hình dạng elip riêng biệt. Để mô tả điều này, ta định nghĩa ma trận phân tán nội bộ lớp CSS_k (Class Sum of Squares) và ma trận hiệp phương sai mẫu nội bộ lớp W_k. Đây chính là 'dấu vân tay' hình học của riêng lớp k, phản ánh phương sai từng thuộc tính và mối liên kết giữa các thuộc tính trong nội bộ nhóm đó.",
    "math_breakdown": {
      "has_math": true,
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
  },
  {
    "slide_number": 20,
    "title": "Geometric Perspective - Ma Trận Phân Tán Nội Bộ Gộp WSS & Ma Trận W (Within-class)",
    "category": "Biến đổi toán học",
    "slide_image": "assets/slides/discriminant/slide_20.png",
    "lecturer_voice": "Chào các bạn! Slide 20 đưa ra một trong những khái niệm nền tảng nhất của Fisher LDA và CDA: Ma trận Hiệp phương sai Nội bộ Gộp (Pooled Within-Class Covariance Matrix), ký hiệu là W. Thay vì để mỗi lớp dùng một ma trận W_k riêng lẻ, giải thuật LDA gom tất cả các ma trận phân tán CSS_k lại thành WSS, rồi chia cho bậc tự do để tạo ra một ma trận W 'dùng chung' cho toàn thể các nhóm!",
    "math_breakdown": {
      "has_math": true,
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
  },
  {
    "slide_number": 21,
    "title": "Geometric Perspective - Trọng Tâm Toàn Cục g",
    "category": "Khái niệm nền tảng",
    "slide_image": "assets/slides/discriminant/slide_21.png",
    "lecturer_voice": "Chào các bạn! Slide 21 một lần nữa nhấn mạnh vai trò của Trọng tâm Toàn cục g (Global Centroid). Trọng tâm g là gốc quy chiếu tuyệt đối của toàn bộ bài toán: Khi dữ liệu được tịnh tiến đưa g về gốc tọa độ O, mọi phép đo khoảng cách từ các điểm tới tâm trở thành khoảng cách từ điểm tới gốc tọa độ, đơn giản hóa toàn bộ các công thức đại số sau này.",
    "math_breakdown": {
      "has_math": true,
      "formula_name": "Trọng tâm Toàn cục (Global Centroid) & Phép Tịnh tiến Gốc Tọa độ",
      "original_form": "$g = \\frac{1}{n} \\sum_{i=1}^n x_i = \\sum_{k=1}^K \\frac{n_k}{n} g_k$",
      "method": "Tịnh tiến không gian vector (Translation) & Trọng tâm hệ chất điểm",
      "steps": [
        {
          "step_num": 1,
          "title": "Định nghĩa trọng tâm toàn thể qua toàn bộ n mẫu",
          "latex": "g = \\frac{1}{n} \\sum_{i=1}^n x_i = \\frac{1}{n} \\mathbf{1}_n^T X \\in \\mathbb{R}^p",
          "explanation": "Vector trung bình của toàn bộ $n$ mẫu dữ liệu gộp chung trong không gian $p$ chiều, hoàn toàn bỏ qua nhãn lớp.",
          "method_used": "Vector trung bình toàn cục"
        },
        {
          "step_num": 2,
          "title": "Biểu diễn trọng tâm toàn thể qua các tâm nhóm (Bảo toàn khối tâm)",
          "latex": "g = \\frac{1}{n} \\sum_{k=1}^K \\sum_{i=1}^{n_k} x_{ik} = \\sum_{k=1}^K \\frac{n_k}{n} \\left(\\frac{1}{n_k} \\sum_{i=1}^{n_k} x_{ik}\\right) = \\sum_{k=1}^K \\frac{n_k}{n} g_k = \\sum_{k=1}^K p_k g_k",
          "explanation": "Trọng tâm toàn thể $g$ không phải là trung bình số học đơn thuần của các $g_k$, mà là tổ hợp lồi có trọng số (weighted average) với trọng số là tỷ lệ kích thước nhóm $p_k = n_k / n$. Nhóm nào đông dân hơn sẽ kéo trọng tâm $g$ lệch về phía mình nhiều hơn!",
          "method_used": "Tổ hợp lồi / Khối tâm hệ chất điểm"
        },
        {
          "step_num": 3,
          "title": "Phép tịnh tiến gốc tọa độ (Mean-centering)",
          "latex": "\\tilde{x}_i = x_i - g \\implies \\tilde{g} = \\frac{1}{n} \\sum_{i=1}^n \\tilde{x}_i = \\frac{1}{n} \\sum_{i=1}^n (x_i - g) = g - g = \\mathbf{0} \\in \\mathbb{R}^p",
          "explanation": "Tịnh tiến toàn bộ đám mây dữ liệu để trọng tâm chung $g$ trùng khít với gốc tọa độ $\\mathbf{0}$. Khi đó tâm của các nhóm biến thành $\\tilde{g}_k = g_k - g$.",
          "method_used": "Biến đổi tịnh tiến afin"
        },
        {
          "step_num": 4,
          "title": "Biểu diễn ma trận tâm hóa toàn cục",
          "latex": "\\tilde{X} = X - \\mathbf{1}_n g^T = \\left(I_n - \\frac{1}{n}\\mathbf{1}_n\\mathbf{1}_n^T\\right) X = H_n X",
          "explanation": "Dưới dạng ma trận, phép trừ trọng tâm toàn thể tương đương với việc nhân ma trận dữ liệu gốc $X$ với ma trận tâm hóa trực giao (Centering matrix) $H_n$. Ma trận này có tính chất đối xứng và lũy đẳng: $H_n^T = H_n$ và $H_n^2 = H_n$.",
          "method_used": "Đại số ma trận tâm hóa trực giao"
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
  },
  {
    "slide_number": 22,
    "title": "Geometric Perspective - Ma Trận Phân Tán Giữa Các Nhóm BSS & Ma Trận B",
    "category": "Biến đổi toán học",
    "slide_image": "assets/slides/discriminant/slide_22.png",
    "lecturer_voice": "Chào các bạn! Slide 22 định nghĩa đại lượng đối trọng với W: Ma trận Phân tán Giữa các Nhóm (Between Sum of Squares matrix - BSS) và Ma trận Hiệp phương sai Giữa các Nhóm B. Trong khi ma trận W đo độ co cụm nội bộ, thì ma trận B đo khoảng cách tách biệt giữa các tâm nhóm g_k với nhau. Mục tiêu của Fisher là làm cho ma trận B này càng lớn càng tốt!",
    "math_breakdown": {
      "has_math": true,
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
          "explanation": "Một kết quả toán học vô cùng sâu sắc: Vì có $K$ vector trọng tâm $g_k$ nhưng chúng bị ràng buộc bởi đẳng thức $\\sum n_k (g_k - g) = \\mathbf{0}$, hệ vector $\\{g_k - g\\}$ chỉ có tối đa $K - 1$ vector độc lập tuyến tính! Do đó hạng của $B$ KHÔNG BAO GIỜ VƯỢT QUÁ $K - 1$.",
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
  },
  {
    "slide_number": 23,
    "title": "Geometric Perspective - Bảng Tổng Kết Bộ Ba Ma Trận Phân Tán & Hiệp Phương Sai",
    "category": "Khái niệm nền tảng",
    "slide_image": "assets/slides/discriminant/slide_23.png",
    "lecturer_voice": "Chào các bạn! Slide 23 là bức tranh toàn cảnh đối chiếu 1-1 giữa Bộ ba Ma trận Phân tán (TSS, WSS, BSS) và Bộ ba Ma trận Hiệp phương sai (V, W, B). Mọi ma trận đều có kích thước p x p vuông vắn. Bảng đối chiếu này giúp các bạn nắm trọn vẹn bản chất của từng ma trận: Ai đo toàn thể, ai đo nội bộ, ai đo khoảng cách giữa các nhóm, và từng ma trận được tính toán như thế nào.",
    "math_breakdown": {
      "has_math": true,
      "formula_name": "Bảng Tổng Hợp Đối Chiếu 1-1 Hệ Thống Ma Trận Phân Tán Đa Chiều",
      "original_form": "$\\begin{array}{|l|c|c|c|} \\hline \\textbf{Mức độ} & \\textbf{Tổng bình phương (SS)} & \\textbf{Bậc tự do (df)} & \\textbf{Hiệp phương sai (Cov)} \\\\ \\hline \\textbf{Toàn cục} & TSS = \\sum (x_i - g)(x_i - g)^T & n - 1 & V = \\frac{1}{n-1} TSS \\\\ \\hline \\textbf{Nội bộ} & WSS = \\sum \\sum (x_{ik} - g_k)(x_{ik} - g_k)^T & n - K & W = \\frac{1}{n-K} WSS \\\\ \\hline \\textbf{Giữa nhóm} & BSS = \\sum n_k (g_k - g)(g_k - g)^T & K - 1 & B = \\frac{1}{K-1} BSS \\\\ \\hline \\end{array}$",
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
  },
  {
    "slide_number": 24,
    "title": "Dispersion Decomposition - Phân Rã Ma Trận Toàn Cục: TSS = BSS + WSS & V = B + W",
    "category": "Chứng minh định lý",
    "slide_image": "assets/slides/discriminant/slide_24.png",
    "lecturer_voice": "Chào các bạn! Slide 24 là đỉnh cao chứng minh của góc nhìn hình học trong Phân tích Phân biệt: Định lý Phân rã Phương sai Đa chiều (Dispersion Decomposition Theorem). Chúng ta sẽ chứng minh rằng TSS = BSS + WSS và V = B + W hoàn toàn đúng cho bất kỳ số chiều p nào! Slide cũng giới thiệu một vũ khí đại số cực mạnh: Ma trận mũ chiếu trực giao (Hat Matrix) H = Y(Y^T Y)^{-1} Y^T. Hãy cùng tôi đi qua từng dòng chứng minh để thấy số hạng tích chéo triệt tiêu kỳ diệu như thế nào!",
    "math_breakdown": {
      "has_math": true,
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
  },
  {
    "slide_number": 25,
    "title": "Dispersion Decomposition - Minh Họa Hình Học Của Phân Rã Ma Trận",
    "category": "Trực giác hình học",
    "slide_image": "assets/slides/discriminant/slide_25.png",
    "lecturer_voice": "Slide 25 minh họa trực quan phân rã V = B + W: Ma trận V (hình elip to bao quát toàn bộ) được tạo thành bởi sự dịch chuyển tâm giữa các nhóm (ma trận B) cộng với độ phồng elip nội bộ của từng nhóm (ma trận W).",
    "math_breakdown": {
      "has_math": false,
      "formula_name": "Minh họa phân rã elip hiệp phương sai",
      "original_form": "",
      "method": "Hình học elip tương đương",
      "steps": [],
      "significance": "Trực quan hóa sự phân tách giữa độ phân tán liên nhóm và nội nhóm."
    },
    "slow_learner_corner": {
      "analogy": "Tưởng tượng một chùm bong bóng: Ma trận B là khoảng cách giữa các sợi dây buộc bóng; ma trận W là độ to phồng của từng quả bóng; ma trận V là không gian mà toàn bộ chùm bóng đó chiếm chỗ.",
      "plain_explanation": "Hình vẽ cho thấy rất rõ: Nếu các quả bóng xẹp lép (W nhỏ) và các sợi dây buộc cách xa nhau (B to), việc phân biệt từng quả bóng là cực kỳ dễ dàng.",
      "faq": "Có khi nào W = 0 không? Trả lời: Trong dữ liệu thực tế không bao giờ có W = 0, vì các mẫu trong cùng một loài luôn có sự biến dị tự nhiên."
    },
    "key_takeaways": [
      "Ma trận $V$ là sự kết hợp giữa $B$ (khoảng cách tâm) và $W$ (độ xòe nội bộ).",
      "Hình học hóa trực quan phân rã phương sai."
    ]
  },
  {
    "slide_number": 26,
    "title": "Canonical Discriminant Analysis (CDA) - Hai Khía Cạnh: Khám Phá & Dự Đoán",
    "category": "Khái niệm nền tảng",
    "slide_image": "assets/slides/discriminant/slide_26.png",
    "lecturer_voice": "Slide 26 giới thiệu Phân tích phân biệt chính tắc (Canonical Discriminant Analysis - CDA), phương pháp có liên hệ mật thiết với Linear Discriminant Analysis (LDA). Giảng viên nhấn mạnh CDA được tiếp cận từ 2 khía cạnh: (1) Khía cạnh khám phá (Exploratory): Tìm một biểu diễn không gian thấp chiều tách biệt các lớp tốt nhất; (2) Khía cạnh dự đoán (Predictive): Xây dựng quy tắc gán nhãn cho một cá thể mới.",
    "math_breakdown": {
      "has_math": false,
      "formula_name": "Hai khía cạnh của CDA",
      "original_form": "",
      "method": "Khái quát phương pháp luận",
      "steps": [],
      "significance": "Phân chia rõ ràng giữa mục tiêu trực quan hóa (khám phá) và mục tiêu phân loại mẫu mới (dự đoán)."
    },
    "slow_learner_corner": {
      "analogy": "Khía cạnh khám phá giống như việc vẽ một bức tranh đồ họa đẹp mắt để trình bày sếp xem các nhóm tách nhau thế nào. Khía cạnh dự đoán giống như viết một phần mềm tự động phân loại hồ sơ khách hàng mới.",
      "plain_explanation": "CDA giải quyết trọn vẹn cả hai nhu cầu này trong một khung lý thuyết thống nhất.",
      "faq": "CDA khác gì LDA? Trả lời: Về mặt toán học chúng dùng chung một tiêu chuẩn tối ưu của Fisher. CDA thường nhấn mạnh vào các trục chiếu tọa độ chính tắc để vẽ đồ thị, còn LDA nhấn mạnh vào việc ra quyết định phân lớp."
    },
    "key_takeaways": [
      "CDA có 2 khía cạnh: Khám phá (Exploratory) và Dự đoán (Predictive).",
      "Khám phá: Giảm chiều trực quan hóa tách lớp tốt nhất.",
      "Dự đoán: Xây dựng quy tắc phân lớp tối ưu."
    ]
  },
  {
    "slide_number": 27,
    "title": "CDA: Exploratory Aspect - Bài Toán 3 Lớp Trong Không Gian 2D",
    "category": "Trực giác hình học",
    "slide_image": "assets/slides/discriminant/slide_27.png",
    "lecturer_voice": "Slide 27 đặt ra bài toán cụ thể: Xét 3 lớp dữ liệu nằm trong không gian 2D ($X_1, X_2$). Mỗi lớp là một đám mây điểm. Ta muốn tìm một trục đường thẳng 1 chiều để chiếu dữ liệu xuống sao cho 3 lớp này tách rời nhau hoàn toàn, không bị chồng lấn.",
    "math_breakdown": {
      "has_math": false,
      "formula_name": "Mô hình bài toán 3 lớp 2D",
      "original_form": "",
      "method": "Trực quan hóa bài toán",
      "steps": [],
      "significance": "Thiết lập bài toán mẫu trực quan để thử nghiệm các góc chiếu khác nhau."
    },
    "slow_learner_corner": {
      "analogy": "Bạn có 3 nhóm người mặc áo Đỏ, Vàng, Xanh đang đứng trên sân bóng. Bạn muốn chọn một góc chụp ảnh sao cho nhìn vào ảnh thấy 3 nhóm xếp thành 3 hàng riêng biệt, không ai bị người khác che khuất.",
      "plain_explanation": "Slide này mở đầu cho chuỗi thực nghiệm chiếu lên từng trục tọa độ để thấy nhược điểm.",
      "faq": "Tại sao lại là 3 lớp trong 2D? Trả lời: Vì đây là trường hợp nhỏ nhất nhưng đủ phức tạp để chứng minh rằng việc chiếu lên các trục tọa độ thông thường sẽ thất bại."
    },
    "key_takeaways": [
      "Bài toán: 3 lớp trong không gian 2 chiều.",
      "Mục tiêu: Tìm trục 1D tối ưu để tách biệt trọn vẹn cả 3 lớp."
    ]
  },
  {
    "slide_number": 28,
    "title": "CDA: Exploratory Aspect - Chiếu Lên Trục Hoành X_1 Thất Bại",
    "category": "Trực giác hình học",
    "slide_image": "assets/slides/discriminant/slide_28.png",
    "lecturer_voice": "Slide 28 thử nghiệm phương án đầu tiên: Chiếu tất cả các điểm lên trục hoành X_1. Kết quả: Lớp 1 tách được ra khỏi lớp 2 và lớp 3. TUY NHIÊN, lớp 2 và lớp 3 lại bị đè chồng khít lên nhau (Confounded)! Phép chiếu lên trục X_1 hoàn toàn thất bại trong việc phân biệt lớp 2 và lớp 3.",
    "math_breakdown": {
      "has_math": false,
      "formula_name": "Chiếu lên trục tọa độ X1",
      "original_form": "",
      "method": "Thực nghiệm hình học",
      "steps": [],
      "significance": "Chứng minh rằng các trục tọa độ ban đầu thường không phải là trục phân biệt tối ưu."
    },
    "slow_learner_corner": {
      "analogy": "Giống như bạn nhìn từ phía chính diện: Bạn thấy bạn An đứng tách riêng, nhưng bạn Bình và bạn Cường đứng thẳng hàng từ trước ra sau nên bạn tưởng họ là một người!",
      "plain_explanation": "Chỉ dùng một biến X_1 thì không thể nào phân biệt được lớp 2 và lớp 3.",
      "faq": "Tại sao lớp 2 và 3 bị chồng lấn? Trả lời: Vì trung bình của lớp 2 và lớp 3 trên trục X_1 gần như bằng nhau ($\\bar{x}_{12} \\approx $\\bar{x}$_{13}$)."
    },
    "key_takeaways": [
      "Chiếu lên $X_1$ tách được lớp 1 nhưng làm lớp 2 và lớp 3 bị chồng lấn hoàn toàn.",
      "Trục tọa độ đơn lẻ không đáp ứng được yêu cầu phân tách."
    ]
  },
  {
    "slide_number": 29,
    "title": "CDA: Exploratory Aspect - Chiếu Lên Trục Tung X_2 Cũng Thất Bại",
    "category": "Trực giác hình học",
    "slide_image": "assets/slides/discriminant/slide_29.png",
    "lecturer_voice": "Slide 29 thử nghiệm phương án thứ hai: Chiếu tất cả các điểm lên trục tung X_2. Kết quả lại ngược lại: Lớp 3 tách được ra, nhưng lớp 1 và lớp 2 lại bị đè chồng lấn lên nhau! Giảng viên đặt câu hỏi lớn: Liệu có tồn tại một trục xiên nào đó phân tách được đồng thời CẢ BA ĐÁM MÂY?",
    "math_breakdown": {
      "has_math": false,
      "formula_name": "Chiếu lên trục tọa độ X2",
      "original_form": "",
      "method": "Thực nghiệm hình học",
      "steps": [],
      "significance": "Khẳng định sự cần thiết phải đi tìm một trục xiên tối ưu tổng quát."
    },
    "slow_learner_corner": {
      "analogy": "Bạn chạy sang nhìn từ phía bên hông (trục X_2): Lần này thấy bạn Cường đứng riêng, nhưng bạn An và bạn Bình lại đứng che khuất nhau!",
      "plain_explanation": "Cả hai trục tọa độ có sẵn đều không dùng được. Ta cần một góc nhìn chéo.",
      "faq": "Có góc nào nhìn thấy cả 3 người không? Trả lời: Chắc chắn có, đó là một góc nhìn xiên hợp lý giữa trục X_1 và X_2."
    },
    "key_takeaways": [
      "Chiếu lên $X_2$ tách được lớp 3 nhưng làm lớp 1 và lớp 2 bị chồng lấn.",
      "Cần tìm một trục xiên $\\Delta_u$ thỏa hiệp tốt nhất cho cả 3 lớp."
    ]
  },
  {
    "slide_number": 30,
    "title": "CDA: Exploratory Aspect - Trục Phân Biệt Tối Ưu Xuất Hiện",
    "category": "Trực giác hình học",
    "slide_image": "assets/slides/discriminant/slide_30.png",
    "lecturer_voice": "Slide 30 đưa ra lời giải trực quan tuyệt đẹp: Tồn tại một trục xiên tối ưu! Khi chiếu cả 3 đám mây lên trục xiên này, cả 3 loài hoa được tách biệt rạch ròi thành 3 khoảng cách biệt trên trục, không còn bất kỳ sự chồng lấn nào! Khía cạnh khám phá của CDA chính là tìm ra trục đường thẳng thần kỳ này.",
    "math_breakdown": {
      "has_math": false,
      "formula_name": "Trực quan hóa trục phân biệt tối ưu",
      "original_form": "",
      "method": "Khám phá hình học",
      "steps": [],
      "significance": "Trực quan hóa thành công của phương pháp tìm trục tối ưu."
    },
    "slow_learner_corner": {
      "analogy": "Bạn tìm được đúng góc chụp xiên $45^\\circ$: Cả An, Bình và Cường đều lọt vào khung hình ở 3 vị trí tách rời nhau hoàn hảo!",
      "plain_explanation": "Trục xiên này là một tổ hợp tuyến tính của cả hai biến: $z = u_1 X_1 + u_2 X_2$.",
      "faq": "Làm sao máy tính tìm được trục này? Trả lời: Máy tính giải một bài toán tối ưu trị riêng của Ronald Fisher!"
    },
    "key_takeaways": [
      "Tồn tại trục xiên phân tách hoàn hảo cả 3 nhóm.",
      "Bản chất của CDA khám phá: Tìm vector chỉ phương $u$ cho trục này."
    ]
  },
  {
    "slide_number": 31,
    "title": "Looking for a Discriminant Axis - Hai Mục Tiêu Mâu Thuẫn Trong Tối Ưu",
    "category": "Mô hình hóa",
    "slide_image": "assets/slides/discriminant/slide_31.png",
    "lecturer_voice": "Slide 31 chính thức toán học hóa bài toán tìm trục phân biệt: Ta tìm một trục $\\Delta_u$ xác định bởi vector chỉ phương $u$. Khi chiếu dữ liệu $z = X u$, ta mong muốn đạt được đồng thời HAI MỤC TIÊU: (1) Cực tiểu hóa phân tán nội bộ lớp: $\\min u^T W u$; (2) Cực đại hóa phân tán giữa các lớp: $\\max u^T B u$.",
    "math_breakdown": {
      "has_math": true,
      "formula_name": "Hai mục tiêu tối ưu của trục phân biệt",
      "original_form": "$\\min_u \\{u^T W u\\} \\quad \\text{và} \\quad \\max_u \\{u^T B u\\}$",
      "method": "Tối ưu hóa đa mục tiêu",
      "steps": [
        {
          "step_num": 1,
          "title": "Phương sai chiếu giữa các nhóm",
          "latex": "\\text{Var}_B(Xu) = u^T B u",
          "explanation": "Đo khoảng cách giữa các trung tâm lớp sau khi chiếu lên vector $u$. Ta muốn con số này càng lớn càng tốt.",
          "method_used": "Dạng toàn phương ma trận B"
        },
        {
          "step_num": 2,
          "title": "Phương sai chiếu nội bộ trong lớp",
          "latex": "\\text{Var}_W(Xu) = u^T W u",
          "explanation": "Đo độ phồng dẹp của từng lớp sau khi chiếu lên vector $u$. Ta muốn con số này càng nhỏ càng tốt.",
          "method_used": "Dạng toàn phương ma trận W"
        }
      ],
      "significance": "Thiết lập bài toán tối ưu hai mục tiêu đối lập (Tradeoff) kinh điển."
    },
    "slow_learner_corner": {
      "analogy": "Mục tiêu 1 giống như việc kéo các ngôi làng ra xa nhau hết cỡ. Mục tiêu 2 giống như bắt dân làng trong từng làng gom lại thật gọn, không được chạy lung tung.",
      "plain_explanation": "Hai mục tiêu này thường mâu thuẫn nhau: Hướng làm các làng xa nhau nhất chưa chắc đã là hướng làm dân làng gọn gàng nhất.",
      "faq": "u là vector gì? Trả lời: $u$ là vector trọng số cấp $p \\times 1$ có độ dài đơn vị hoặc được chuẩn hóa."
    },
    "key_takeaways": [
      "Hai mục tiêu cốt lõi: $\\max u^T B u$ (Signal) và $\\min u^T W u$ (Noise).",
      "Đây là hai mục tiêu cạnh tranh và mâu thuẫn lẫn nhau."
    ]
  },
  {
    "slide_number": 32,
    "title": "Looking for a Discriminant Axis - Hướng u_a Cực Đại Hóa Giữa Các Lớp",
    "category": "Trực giác hình học",
    "slide_image": "assets/slides/discriminant/slide_32.png",
    "lecturer_voice": "Slide 32 phân tích mục tiêu thứ nhất: Muốn cực đại hóa khoảng cách giữa các tâm nhóm ($u^T B u$), vector chỉ phương $u_a$ bắt buộc phải chạy SONG SONG với đoạn thẳng nối hai trọng tâm nhóm!",
    "math_breakdown": {
      "has_math": false,
      "formula_name": "Hướng vector nối hai trọng tâm",
      "original_form": "",
      "method": "Hình học vector",
      "steps": [],
      "significance": "Chỉ ra hình học của hướng tối đa hóa khoảng cách giữa các lớp."
    },
    "slow_learner_corner": {
      "analogy": "Muốn hai người đứng cách xa nhau nhất trong tầm mắt bạn, bạn phải nhìn vuông góc với hướng họ đang đứng, tức là trục chiếu song song với đường nối hai người.",
      "plain_explanation": "Vector $u_a$ nối thẳng từ tâm nhóm 1 sang tâm nhóm 2.",
      "faq": "Nếu chỉ tối ưu mục tiêu này thì sao? Trả lời: Nếu chỉ tối ưu mục tiêu này, ta có thể chọn trúng hướng mà nội bộ từng nhóm bị bè ngang ra rất rộng, dẫn đến hai nhóm vẫn đè lên nhau!"
    },
    "key_takeaways": [
      "Hướng $u_a$ tối đa hóa $u^T B u$ nằm dọc theo đường nối các trọng tâm.",
      "Chưa xét đến hình dạng phân tán nội bộ của các nhóm."
    ]
  },
  {
    "slide_number": 33,
    "title": "Looking for a Discriminant Axis - Hướng u_b Cực Tiểu Hóa Nội Bộ Nhóm",
    "category": "Trực giác hình học",
    "slide_image": "assets/slides/discriminant/slide_33.png",
    "lecturer_voice": "Slide 33 phân tích mục tiêu thứ hai: Muốn cực tiểu hóa độ phân tán nội bộ ($u^T W u$), vector chỉ phương $u_b$ bắt buộc phải VUÔNG GÓC với trục dài của các elip nội bộ! Giảng viên đưa ra kết luận quan trọng: Nhìn chung KHÔNG THỂ tìm được một vector nào vừa song song với đường nối tâm ($u_a$) lại vừa vuông góc với trục elip ($u_b$).",
    "math_breakdown": {
      "has_math": false,
      "formula_name": "Hướng vector thu hẹp nội bộ",
      "original_form": "",
      "method": "Hình học elip",
      "steps": [],
      "significance": "Chứng minh sự bất khả thi của việc thỏa mãn đồng thời hai mục tiêu tuyệt đối."
    },
    "slow_learner_corner": {
      "analogy": "Muốn quả dưa hấu nhìn nhỏ nhất, bạn phải chụp từ đầu cuống nhìn vào (hướng hẹp nhất của quả dưa).",
      "plain_explanation": "Hướng làm hai làng xa nhau nhất ($u_a$) và hướng làm người trong làng đứng gọn nhất ($u_b$) là hai hướng hoàn toàn lệch pha nhau!",
      "faq": "Điều gì xảy ra nếu u_a vuông góc với u_b? Trả lời: Đó là lúc hai mục tiêu xung đột gay gắt nhất, bắt buộc phải có một tiêu chuẩn thỏa hiệp."
    },
    "key_takeaways": [
      "Hướng $u_b$ tối thiểu hóa $u^T W u$ vuông góc với trục chính của elip nội bộ.",
      "Thực tế luôn xảy ra $u_a \\ne u_b$, không thể tối ưu cả hai cùng lúc."
    ]
  },
  {
    "slide_number": 34,
    "title": "Looking for a Discriminant Axis - Minh Họa Chi Tiết Hướng u_a",
    "category": "Trực giác hình học",
    "slide_image": "assets/slides/discriminant/slide_34.png",
    "lecturer_voice": "Slide 34 minh họa hình ảnh 2 đám mây elip xiên: Đoạn thẳng màu đỏ nối hai tâm $g_1$ và $g_2$. Hướng $u_a$ nằm trùng với đoạn thẳng này.",
    "math_breakdown": {
      "has_math": false,
      "formula_name": "Minh họa hướng liên tâm ua",
      "original_form": "",
      "method": "Trực quan hóa hình học",
      "steps": [],
      "significance": "Trực quan hóa hướng tối ưu hóa khoảng cách tâm."
    },
    "slow_learner_corner": {
      "analogy": "Đường nối hai nhà văn hóa xã.",
      "plain_explanation": "Chiếu lên hướng này giúp khoảng cách giữa hai tâm đạt cực đại.",
      "faq": "Đã đủ để phân loại chưa? Trả lời: Chưa, vì bóng của hai elip vẫn có thể dẫm lên nhau."
    },
    "key_takeaways": [
      "$u_a$ chạy dọc theo đường nối hai tâm $g_1 - g_2$.",
      "Khoảng cách giữa hai tâm đạt giá trị lớn nhất."
    ]
  },
  {
    "slide_number": 35,
    "title": "Looking for a Discriminant Axis - Minh Họa Chi Tiết Hướng u_b",
    "category": "Trực giác hình học",
    "slide_image": "assets/slides/discriminant/slide_35.png",
    "lecturer_voice": "Slide 35 minh họa hình ảnh hướng $u_b$: Vuông góc với trục chính của các elip. Chiếu lên hướng này, bóng của mỗi elip co lại thành đoạn ngắn nhất có thể, nhưng khoảng cách giữa hai tâm lại bị thu hẹp đáng kể.",
    "math_breakdown": {
      "has_math": false,
      "formula_name": "Minh họa hướng thu hẹp ub",
      "original_form": "",
      "method": "Trực quan hóa hình học",
      "steps": [],
      "significance": "Trực quan hóa hướng tối thiểu hóa phương sai nội bộ."
    },
    "slow_learner_corner": {
      "analogy": "Góc chụp làm cho từng nhóm trông thon thả nhất.",
      "plain_explanation": "Chiếu lên hướng này làm bóng của từng nhóm bé tí, nhưng hai tâm lại bị kéo lại gần nhau.",
      "faq": "Hướng nào quan trọng hơn? Trả lời: Cả hai đều quan trọng như nhau! Vì vậy ta cần kết hợp chúng lại thành một tỷ số."
    },
    "key_takeaways": [
      "$u_b$ vuông góc với trục chính elip.",
      "Phương sai nội bộ đạt cực tiểu, nhưng khoảng cách tâm bị co lại."
    ]
  },
  {
    "slide_number": 36,
    "title": "Looking for a Discriminant Axis - Sự Lệch Pha ua Khác ub",
    "category": "Trực giác hình học",
    "slide_image": "assets/slides/discriminant/slide_36.png",
    "lecturer_voice": "Slide 36 tổng kết nghịch lý: Trên cùng một đồ thị, hai vector $u_a$ và $u_b$ chĩa về hai hướng hoàn toàn khác nhau ($u_a \\ne u_b$). Đây là lý do chúng ta bắt buộc phải tìm một giải pháp Thỏa Hiệp (Compromise criterion).",
    "math_breakdown": {
      "has_math": false,
      "formula_name": "Xung đột phương hướng giữa ua và ub",
      "original_form": "",
      "method": "So sánh hình học",
      "steps": [],
      "significance": "Xác lập sự cần thiết không thể tránh khỏi của việc tối ưu hóa tỷ số."
    },
    "slow_learner_corner": {
      "analogy": "Một bên bảo rẽ trái (tâm xa nhất), một bên bảo rẽ phải (hình thon nhất). Người tài xế khôn ngoan sẽ chọn đi thẳng ở giữa để dung hòa cả hai!",
      "plain_explanation": "Bản chất của kỹ thuật và toán học là tìm điểm cân bằng tối ưu giữa các yêu cầu xung đột.",
      "faq": "Có khi nào ua trùng ub không? Trả lời: Chỉ khi trục chính của elip vuông góc sẵn với đường nối tâm, trường hợp này rất hiếm khi xảy ra trong thực tế."
    },
    "key_takeaways": [
      "Nghịch lý: $u_a \\ne u_b$.",
      "Bắt buộc phải tìm tiêu chuẩn thỏa hiệp cân bằng giữa hai mục tiêu."
    ]
  },
  {
    "slide_number": 37,
    "title": "Compromise Criterion - Tiêu Chuẩn Thỏa Hiệp: Tỷ Số Rayleigh (Rayleigh Quotient)",
    "category": "Biến đổi toán học",
    "slide_image": "assets/slides/discriminant/slide_37.png",
    "lecturer_voice": "Slide 37 giới thiệu phát kiến vĩ đại của Ronald Fisher: Thay vì tối ưu rời rạc, ta lập một TỶ SỐ giữa Tín hiệu và Nhiễu! Có hai cách lập tỷ số tương đương nhau: (1) Cực đại hóa tỷ số tương quan: $\\max_u \\frac{u^T B u}{u^T V u}$; (2) Cực đại hóa tỷ số Fisher: $\\max_u \\frac{u^T B u}{u^T W u}$. Biểu thức này được gọi là Tỷ số Rayleigh (Rayleigh Quotient). Cả hai cách đều dẫn đến CÙNG MỘT HƯỚNG CHIẾU TỐI ƯU!",
    "math_breakdown": {
      "has_math": true,
      "formula_name": "Tỷ số Rayleigh & Tiêu chuẩn Fisher",
      "original_form": "$\\max_u \\frac{u^T B u}{u^T W u} \\quad \\iff \\quad \\max_u \\frac{u^T B u}{u^T V u}$",
      "method": "Tối ưu hóa tỷ số dạng toàn phương (Rayleigh Quotient Optimization)",
      "steps": [
        {
          "step_num": 1,
          "title": "Phân rã mẫu số",
          "latex": "u^T V u = u^T (W + B) u = u^T W u + u^T B u",
          "explanation": "Do phân rã $V = W + B$, hai bài toán tối ưu tỷ số tỷ lệ thuận trực tiếp với nhau.",
          "method_used": "Thay thế phân rã phương sai"
        },
        {
          "step_num": 2,
          "title": "Mối liên hệ giữa hai tỷ số",
          "latex": "\\frac{u^T B u}{u^T V u} = \\frac{u^T B u}{u^T W u + u^T B u} = \\frac{\\frac{u^T B u}{u^T W u}}{1 + \\frac{u^T B u}{u^T W u}} = \\frac{R}{1 + R}",
          "explanation": "Hàm số $f(R) = \\frac{R}{1+R}$ là hàm đơn điệu tăng nghiêm ngặt với $R > 0$. Do đó, cực đại hóa tỷ số này cũng chính là cực đại hóa $R = \\frac{u^T B u}{u^T W u}$!",
          "method_used": "Tính chất hàm đơn điệu tăng"
        }
      ],
      "significance": "Cơ sở toán học tối cao của Fisher Linear Discriminant: Dung hòa hoàn hảo giữa khoảng cách liên lớp và độ co cụm nội lớp."
    },
    "slow_learner_corner": {
      "analogy": "Giống như việc bạn chia Số tiền kiếm được cho Số công sức bỏ ra. Tỷ số đó càng to tức là bạn làm việc càng hiệu quả nhất!",
      "plain_explanation": "Tỷ số Rayleigh là chiếc cầu nối kỳ diệu biến bài toán xung đột thành một mục tiêu duy nhất cực kỳ rõ ràng.",
      "faq": "Tại sao gọi là Rayleigh Quotient? Trả lời: Đặt theo tên của Huân tước Rayleigh (nhà vật lý đạt giải Nobel), người đầu tiên nghiên cứu dạng tỷ số này trong lý thuyết dao động sóng."
    },
    "key_takeaways": [
      "Tiêu chuẩn Fisher: $\\max_u \\frac{u^T B u}{u^T W u}$.",
      "Tương đương tuyệt đối với $\\max_u \\frac{u^T B u}{u^T V u}$.",
      "Cân bằng tối ưu giữa việc tách tâm và gom cụm."
    ]
  },
  {
    "slide_number": 38,
    "title": "Correlation Ratio Criterion - Giải Bằng Nhân Tử Lagrange & Ma Trận V^{-1} B",
    "category": "Chứng minh định lý",
    "slide_image": "assets/slides/discriminant/slide_38.png",
    "lecturer_voice": "Slide 38 giải bài toán tối ưu tỷ số $\\frac{u^T B u}{u^T V u}$ bằng phương pháp Nhân tử Lagrange: Ta chuẩn hóa mẫu số bằng ràng buộc $u^T V u = 1$. Lập hàm Lagrange $\\mathcal{L}(u, \\lambda) = u^T B u - \\lambda (u^T V u - 1)$. Đạo hàm theo $u$ và cho bằng 0 dẫn tới phương trình: $B u = \\lambda V u \\iff V^{-1} B u = \\lambda u$! Vector tối ưu chính là vector riêng ứng với trị riêng lớn nhất của ma trận $V^{-1} B$.",
    "math_breakdown": {
      "has_math": true,
      "formula_name": "Nghiệm của tiêu chuẩn tỷ số tương quan qua Lagrange",
      "original_form": "$V^{-1} B u = \\lambda u$",
      "method": "Nhân tử Lagrange & Bài toán trị riêng tổng quát",
      "steps": [
        {
          "step_num": 1,
          "title": "Quy đổi ràng buộc chuẩn hóa",
          "latex": "\\max_u \\frac{u^T B u}{u^T V u} \\iff \\max_u \\{u^T B u\\} \\quad \\text{s.t.} \\quad u^T V u = 1",
          "explanation": "Do tỷ số bất biến với phép nhân vô hướng của $u$, ta có thể tự do gán mẫu số bằng 1.",
          "method_used": "Chuẩn hóa đẳng thức"
        },
        {
          "step_num": 2,
          "title": "Thiết lập hàm Lagrange",
          "latex": "\\mathcal{L}(u, \\lambda) = u^T B u - \\lambda (u^T V u - 1)",
          "explanation": "Trong đó $\\lambda$ là nhân tử Lagrange.",
          "method_used": "Phương pháp nhân tử Lagrange"
        },
        {
          "step_num": 3,
          "title": "Lấy đạo hàm ma trận theo vector u",
          "latex": "\\frac{\\partial \\mathcal{L}}{\\partial u} = 2Bu - 2\\lambda Vu = 0 \\implies Bu = \\lambda Vu",
          "explanation": "Do $B$ và $V$ đều là các ma trận đối xứng, đạo hàm dạng toàn phương cho ra $2Bu$ và $2Vu$.",
          "method_used": "Đạo hàm vector ma trận"
        },
        {
          "step_num": 4,
          "title": "Nhân ma trận nghịch đảo V^{-1}",
          "latex": "V^{-1} B u = \\lambda u \\quad (\\text{với điều kiện } V \\text{ khả nghịch})",
          "explanation": "Biến đổi thành bài toán tìm vector riêng quen thuộc của ma trận tích $V^{-1} B$!",
          "method_used": "Nghịch đảo ma trận"
        }
      ],
      "significance": "Phương pháp giải quyết bài toán Fisher thông qua chéo hóa ma trận $V^{-1} B$."
    },
    "slow_learner_corner": {
      "analogy": "Nhân tử Lagrange lại một lần nữa biến bài toán cực trị phức tạp thành bài toán tìm vector riêng của máy tính!",
      "plain_explanation": "Ma trận $V^{-1}$ đóng vai trò 'tẩy trắng' (Whiten) dữ liệu, khử đi mối tương quan toàn cục trước khi tìm hướng phân biệt $B$.",
      "faq": "V có luôn khả nghịch không? Trả lời: Nếu cỡ mẫu $n > p$ và không có biến nào phụ thuộc tuyến tính thì ma trận hiệp phương sai $V$ luôn khả nghịch."
    },
    "key_takeaways": [
      "Phương trình đặc trưng: $B u = \\lambda V u \\iff V^{-1} B u = \\lambda u$.",
      "Vector tối ưu $u$ là vector riêng ứng với $\\lambda_1$ lớn nhất.",
      "Hàm mục tiêu đạt cực đại đúng bằng $\\lambda_1$."
    ]
  },
  {
    "slide_number": 39,
    "title": "F-Ratio Criterion - Giải Bằng Tỷ Số Fisher & Ma Trận W^{-1} B",
    "category": "Chứng minh định lý",
    "slide_image": "assets/slides/discriminant/slide_39.png",
    "lecturer_voice": "Slide 39 giải bài toán tương đương theo tỷ số Fisher: $\\max_u \\frac{u^T B u}{u^T W u}$ với ràng buộc $u^T W u = 1$. Bằng phương pháp Lagrange tương tự với nhân tử $\\rho$, ta thu được phương trình kinh điển: $B u = \\rho W u \\iff W^{-1} B u = \\rho u$! Mối quan hệ toán học giữa hai trị riêng là $\\rho = \\frac{\\lambda}{1 - \\lambda}$. Đây chính là công thức trung tâm của Fisher Linear Discriminant!",
    "math_breakdown": {
      "has_math": true,
      "formula_name": "Nghiệm của tiêu chuẩn tỷ số Fisher qua W^{-1} B",
      "original_form": "$W^{-1} B u = \\rho u, \\quad \\rho = \\frac{\\lambda}{1 - \\lambda}$",
      "method": "Bài toán trị riêng tổng quát (Generalized Eigenvalue Problem)",
      "steps": [
        {
          "step_num": 1,
          "title": "Hàm Lagrange theo ma trận W",
          "latex": "\\mathcal{L}(u, \\rho) = u^T B u - \\rho (u^T W u - 1)",
          "explanation": "Ràng buộc độ biến thiên nội bộ được chuẩn hóa bằng 1: $u^T W u = 1$.",
          "method_used": "Nhân tử Lagrange"
        },
        {
          "step_num": 2,
          "title": "Phương trình trị riêng tổng quát",
          "latex": "\\nabla_u \\mathcal{L} = 2Bu - 2\\rho Wu = 0 \\implies Bu = \\rho Wu \\iff W^{-1} B u = \\rho u",
          "explanation": "Vector phân biệt tối ưu $u$ là vector riêng của ma trận $W^{-1} B$ ứng với trị riêng lớn nhất $\\rho_1$!",
          "method_used": "Giải bài toán trị riêng tổng quát"
        },
        {
          "step_num": 3,
          "title": "Chứng minh quan hệ giữa hai trị riêng",
          "latex": "Bu = \\lambda Vu = \\lambda (W + B) u = \\lambda Wu + \\lambda Bu \\implies (1 - \\lambda) Bu = \\lambda Wu \\implies Bu = \\frac{\\lambda}{1 - \\lambda} Wu",
          "explanation": "Đồng nhất với phương trình $Bu = \\rho Wu$, ta suy ra ngay mối quan hệ tuyệt đẹp: $\\rho = \\frac{\\lambda}{1 - \\lambda}$!",
          "method_used": "Biến đổi đại số tương đương"
        }
      ],
      "significance": "Công thức nền tảng của mọi thư viện Machine Learning (scikit-learn `LinearDiscriminantAnalysis`): Tìm nghiệm qua trị riêng của $W^{-1} B$."
    },
    "slow_learner_corner": {
      "analogy": "Ma trận $W^{-1}$ đóng vai trò nén dẹp các quả bóng elip nội bộ lại thành các hình tròn vo. Khi các hình tròn vo rồi thì hướng phân biệt tốt nhất chính là hướng nối hai tâm!",
      "plain_explanation": "Đây là công thức xuất hiện trong mọi đề thi cao học và phỏng vấn vị trí AI/Data Science.",
      "faq": "W^{-1} B có đối xứng không? Trả lời: Tích của hai ma trận đối xứng nói chung KHÔNG đối xứng! Tuy nhiên, vì $W$ xác định dương nên mọi trị riêng của $W^{-1} B$ đều là số thực không âm."
    },
    "key_takeaways": [
      "Công thức Fisher kinh điển: $W^{-1} B u = \\rho u$.",
      "Quan hệ trị riêng: $\\rho = \\frac{\\lambda}{1 - \\lambda}$.",
      "Vector riêng $u^*$ mang lại sự phân tách giữa các lớp tốt nhất có thể trên đời."
    ]
  },
  {
    "slide_number": 40,
    "title": "A Special PCA - CDA Thực Chất Là Một Phép PCA Đặc Biệt Dưới Metric W^{-1}",
    "category": "Khái niệm nền tảng",
    "slide_image": "assets/slides/discriminant/slide_40.png",
    "lecturer_voice": "Slide 40 đúc kết mối liên hệ sâu sắc giữa PCA và CDA: CDA thực chất chính là phép PCA áp dụng lên đám mây các trọng tâm g_1, ..., g_K, nhưng thay vì dùng thước đo Euclid thông thường (ma trận đơn vị I), CDA sử dụng thước đo khoảng cách Mahalanobis dưới ma trận metric W^{-1}! Nếu không có W^{-1}, PCA thông thường trên các trọng tâm chỉ là phép chiếu trực giao và có thể làm mất khả năng phân tách của các nhóm.",
    "math_breakdown": {
      "has_math": false,
      "formula_name": "So sánh bản chất hình học giữa PCA và CDA",
      "original_form": "",
      "method": "Hình học metric Riemann",
      "steps": [],
      "significance": "Hợp nhất hai thuật toán lớn (PCA và CDA) vào một khung hình học không gian duy nhất."
    },
    "slow_learner_corner": {
      "analogy": "PCA giống như chụp ảnh bình thường trong phòng sáng. CDA giống như đeo một cặp kính phân cực đặc biệt (W^{-1}) để triệt tiêu mọi ánh sáng chói lóa nội bộ, chỉ làm nổi bật sự khác biệt giữa các vật thể!",
      "plain_explanation": "PCA chiếu vuông góc (Orthogonal projection); CDA chiếu xiên (Oblique projection) theo cấu trúc phương sai trong nhóm.",
      "faq": "Khi nào CDA trùng với PCA trên các trọng tâm? Trả lời: Khi ma trận hiệp phương sai trong nhóm là hình cầu: $W = \\sigma^2 I$. Khi đó $W^{-1} = \\frac{1}{\\sigma^2} I$, metric trở về khoảng cách Euclid thông thường!"
    },
    "key_takeaways": [
      "CDA là phép PCA trên các trọng tâm dưới metric $W^{-1}$.",
      "Sử dụng phép chiếu xiên (Oblique projection) có tính đến cấu trúc phương sai.",
      "Giải thích tại sao CDA vượt trội hơn PCA trong bài toán phân lớp."
    ]
  },
  {
    "slide_number": 41,
    "title": "CDA: Predictive Aspect - Chuyển Từ Khám Phá Sang Dự Đoán Nhãn",
    "category": "Mô hình hóa",
    "slide_image": "assets/slides/discriminant/slide_41.png",
    "lecturer_voice": "Từ slide 41, bài giảng chuyển sang khía cạnh thứ hai của CDA: Khía cạnh dự đoán (Predictive aspect). Chúng ta muốn thiết lập một quy tắc quyết định toán học (Decision Rule) để khi có một cá thể mới x, ta có thể dự đoán chính xác cá thể đó thuộc về loài hoa nào.",
    "math_breakdown": {
      "has_math": false,
      "formula_name": "Chuyển giao mục tiêu sang suy luận phân lớp",
      "original_form": "",
      "method": "Lý thuyết quyết định",
      "steps": [],
      "significance": "Mở đầu cho việc xây dựng bộ phân lớp hình học dựa trên khoảng cách."
    },
    "slow_learner_corner": {
      "analogy": "Sau khi đã tìm được góc nhìn đẹp (khám phá), giờ là lúc bạn viết luật: Nếu một người bước vào, đứng gần tâm của nhóm nào hơn thì xếp họ vào nhóm đó!",
      "plain_explanation": "Vấn đề là: Đo 'gần hơn' bằng thước đo nào? Thước đo Euclid thông thường hay thước đo Mahalanobis?",
      "faq": "Tại sao không dùng khoảng cách Euclid? Trả lời: Vì thước đo Euclid coi mọi hướng đều biến thiên như nhau, bỏ qua việc dữ liệu bị dẹt và méo theo một hướng nhất định."
    },
    "key_takeaways": [
      "Khía cạnh dự đoán: Thiết lập quy tắc phân loại cho mẫu mới.",
      "Đòi hỏi một định nghĩa khoảng cách chuẩn xác trong không gian phân tán."
    ]
  },
  {
    "slide_number": 42,
    "title": "Distance behind CDA - Tích Vô Hướng Tổng Quát & Thước Đo Metric M",
    "category": "Biến đổi toán học",
    "slide_image": "assets/slides/discriminant/slide_42.png",
    "lecturer_voice": "Chào các bạn! Slide 42 đưa chúng ta vào một thế giới toán học sâu sắc hơn: Khái niệm khoảng cách tổng quát. Hầu hết chúng ta đều quen với khoảng cách Euclid thông thường (định lý Pythagore). Nhưng khoảng cách Euclid coi mọi hướng trong không gian đều có giá trị như nhau, bất chấp việc dữ liệu thực tế có thể bị kéo dài, dẹt hoặc nghiêng theo một hướng nào đó! Để khắc phục điều này, ta sử dụng một ma trận đối xứng xác định dương M (gọi là Ma trận Metric) để định nghĩa Tích vô hướng suy rộng và Khoảng cách bình phương suy rộng. Hãy cùng tôi khám phá cách ma trận M bẻ cong và co giãn không gian!",
    "math_breakdown": {
      "has_math": true,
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
  },
  {
    "slide_number": 43,
    "title": "Distance behind CDA - Khoảng Cách Mahalanobis Với Metric W^{-1}",
    "category": "Chứng minh định lý",
    "slide_image": "assets/slides/discriminant/slide_43.png",
    "lecturer_voice": "Chào các bạn! Slide 43 giới thiệu một trong những phát minh vĩ đại nhất của thống kê học hiện đại mang tên nhà bác học Ấn Độ Prasanta Chandra Mahalanobis: Khoảng cách Mahalanobis! Trong Phân tích Phân biệt (CDA), ma trận metric được chọn không phải là ma trận đơn vị, mà chính là Nghịch đảo Ma trận Hiệp phương sai Nội bộ Gộp: M = W^{-1}! Khi đó, khoảng cách từ một điểm x_i tới trọng tâm g_k được đo bằng: d_W^2(x_i, g_k) = (x_i - g_k)^T W^{-1} (x_i - g_k). Quy tắc phân loại CDA cực kỳ thanh lịch: Gán x_i vào lớp nào có khoảng cách Mahalanobis tới tâm là NHỎ NHẤT!",
    "math_breakdown": {
      "has_math": true,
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
          "explanation": "Vì $W$ đối xứng xác định dương, ta luôn tìm được ma trận căn bậc hai nghịch đảo đối xứng $W^{-1/2} = V $\\Lambda$^{-1/2} V^T$.",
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
  },
  {
    "slide_number": 44,
    "title": "Distance behind CDA - Các Elip Đẳng Khoảng Cách Mahalanobis",
    "category": "Trực giác hình học",
    "slide_image": "assets/slides/discriminant/slide_44.png",
    "lecturer_voice": "Chào các bạn! Slide 44 trực quan hóa không gian khoảng cách Mahalanobis qua các đường elip đồng mức: Tập hợp tất cả các điểm có cùng khoảng cách Mahalanobis tới trọng tâm g_k tạo thành các mặt elip đồng tâm (Equidistant Ellipsoids). Các bạn hãy chú ý: Một điểm nằm tít ở đầu nhọn của quả elip nhìn bằng mắt thường thì xa tâm hơn rất nhiều so với một điểm nằm ở sườn elip, nhưng cả hai điểm này lại có khoảng cách Mahalanobis BẰNG NHAU CHẴN CHÒI!",
    "math_breakdown": {
      "has_math": true,
      "formula_name": "Phương trình Mặt Elip Đồng Mức (Equidistant Ellipsoids) & Cấu trúc Trục Hình Học",
      "original_form": "$\\mathcal{E}_c(g_k) = \\{x \\in \\mathbb{R}^p \\mid (x - g_k)^T W^{-1} (x - g_k) = c^2\\}$",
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
  },
  {
    "slide_number": 45,
    "title": "CDA Classifier - Khai Triển Đại Số & Hàm Phân Biệt Tuyến Tính",
    "category": "Biến đổi toán học",
    "slide_image": "assets/slides/discriminant/slide_45.png",
    "lecturer_voice": "Slide 45 thực hiện khai triển đại số bình phương khoảng cách Mahalanobis: d^2(x_i, g_k) = x_i^T W^{-1} x_i - 2 g_k^T W^{-1} x_i + g_k^T W^{-1} g_k. Chú ý rằng số hạng x_i^T W^{-1} x_i là HẰNG SỐ GIỐNG NHAU đối với mọi lớp k! Do đó, việc CỰC TIỂU HÓA khoảng cách tương đương hoàn toàn với việc CỰC ĐẠI HÓA hàm phân biệt tuyến tính: 2 g_k^T W^{-1} x_i - g_k^T W^{-1} g_k.",
    "math_breakdown": {
      "has_math": true,
      "formula_name": "Khai triển khoảng cách Mahalanobis & Rút gọn tuyến tính",
      "original_form": "$d^2(x_i, g_k) = x_i^T W^{-1} x_i - 2 g_k^T W^{-1} x_i + g_k^T W^{-1} g_k$",
      "method": "Khai triển dạng toàn phương & Khử số hạng chung",
      "steps": [
        {
          "step_num": 1,
          "title": "Khai triển tích vô hướng dạng ma trận",
          "latex": "d^2(x_i, g_k) = (x_i - g_k)^T W^{-1} (x_i - g_k) = x_i^T W^{-1} x_i - x_i^T W^{-1} g_k - g_k^T W^{-1} x_i + g_k^T W^{-1} g_k",
          "explanation": "Áp dụng tính chất phân phối của phép nhân ma trận.",
          "method_used": "Khai triển đại số ma trận"
        },
        {
          "step_num": 2,
          "title": "Gộp hai số hạng tích chéo đối xứng",
          "latex": "x_i^T W^{-1} g_k = (x_i^T W^{-1} g_k)^T = g_k^T (W^{-1})^T x_i = g_k^T W^{-1} x_i",
          "explanation": "Do $W$ đối xứng nên $W^{-1}$ cũng đối xứng, tích vô hướng vô hướng bằng chuyển vị của chính nó.",
          "method_used": "Tính chất đối xứng của ma trận hiệp phương sai"
        },
        {
          "step_num": 3,
          "title": "Biểu thức sau khi rút gọn",
          "latex": "d^2(x_i, g_k) = \\underbrace{x_i^T W^{-1} x_i}_{\\text{Hằng số không phụ thuộc } k} - \\underbrace{2 g_k^T W^{-1} x_i}_{\\text{Bậc nhất theo } x_i} + \\underbrace{g_k^T W^{-1} g_k}_{\\text{Hằng số theo } x_i}",
          "explanation": "Số hạng đầu tiên $x_i^T W^{-1} x_i$ hoàn toàn độc lập với nhãn lớp $k$.",
          "method_used": "Phân tích phụ thuộc nhãn"
        },
        {
          "step_num": 4,
          "title": "Chuyển bài toán cực tiểu thành cực đại hàm tuyến tính",
          "latex": "\\arg\\min_k d^2(x_i, g_k) \\iff \\arg\\max_k \\left\\{ 2 g_k^T W^{-1} x_i - g_k^T W^{-1} g_k \\right\\} \\iff \\arg\\max_k \\left\\{ g_k^T W^{-1} x_i - \\frac{1}{2} g_k^T W^{-1} g_k \\right\\}",
          "explanation": "Đổi dấu trừ thành dấu cộng và chia đôi, ta thu được một hàm TUYẾN TÍNH (Bậc nhất) theo $x_i$!",
          "method_used": "Tối ưu hóa tương đương"
        }
      ],
      "significance": "Chứng minh rằng bộ phân loại khoảng cách Mahalanobis thực chất là một Bộ Phân Loại Tuyến Tính (Linear Classifier)."
    },
    "slow_learner_corner": {
      "analogy": "Giống như việc bạn so sánh giá tiền 3 món đồ: Món nào cũng bị tính thêm 10.000đ tiền ship ($x_i^T W^{-1} x_i$). Muốn biết món nào rẻ nhất, bạn chỉ cần so sánh giá gốc trừ tiền ship đi là xong, không cần cộng 10.000đ vào nữa!",
      "plain_explanation": "Số hạng bậc hai bị triệt tiêu, đưa phương trình về dạng đường thẳng $y = ax + b$ cực kỳ dễ tính.",
      "faq": "Tại sao lại chia cho 2? Trả lời: Chia cho 2 để đưa hệ số của $x_i$ về đúng dạng chuẩn tắc giống hệt hàm phân biệt LDA xác suất."
    },
    "key_takeaways": [
      "Khai triển: $d^2 = x_i^T W^{-1} x_i - 2 g_k^T W^{-1} x_i + g_k^T W^{-1} g_k$.",
      "Số hạng $x_i^T W^{-1} x_i$ không phụ thuộc vào $k$ và bị triệt tiêu.",
      "Quy tắc tương đương với việc cực đại hóa hàm tuyến tính: $g_k^T W^{-1} x_i - \\frac{1}{2} g_k^T W^{-1} g_k$."
    ]
  },
  {
    "slide_number": 46,
    "title": "CDA Classifier - Ví Dụ Phân Loại 3 Đối Tượng Mới A, B, C",
    "category": "Mô hình hóa",
    "slide_image": "assets/slides/discriminant/slide_46.png",
    "lecturer_voice": "Slide 46 đưa ra ví dụ minh họa cụ thể: Có 3 cá thể chưa biết nhãn A, B, và C. Ta lần lượt tính khoảng cách Mahalanobis từ từng cá thể tới 3 tâm $g_1, g_2, g_3$. Đối với cá thể A, ta tính $d^2(x_A, g_1), d^2(x_A, g_2), d^2(x_A, g_3)$. Kết quả $d^2(x_A, g_2)$ nhỏ nhất -> Gán A vào lớp $C_2$!",
    "math_breakdown": {
      "has_math": false,
      "formula_name": "Thực nghiệm phân loại mẫu kiểm thử",
      "original_form": "",
      "method": "Suy luận mẫu",
      "steps": [],
      "significance": "Minh họa quy trình chấm điểm và ra quyết định từng bước của CDA."
    },
    "slow_learner_corner": {
      "analogy": "Giống như việc 3 thí sinh đi thi tuyển vào 3 công ty: Thí sinh A nộp hồ sơ, chấm điểm thấy hợp với văn hóa công ty 2 nhất -> Tuyển vào công ty 2!",
      "plain_explanation": "Quy trình cực kỳ minh bạch và dễ lập trình: 1 vòng lặp for qua K lớp, tính khoảng cách, tìm giá trị nhỏ nhất.",
      "faq": "Độ phức tạp tính toán là bao nhiêu? Trả lời: Mỗi mẫu mới chỉ tốn $O(K \\cdot p^2)$ phép tính nhân ma trận, chạy cực nhanh trong vài micro-giây."
    },
    "key_takeaways": [
      "Quy trình: Tính $K$ khoảng cách Mahalanobis từ mẫu mới tới $K$ tâm.",
      "Gán nhãn vào lớp có khoảng cách nhỏ nhất: $\\hat{y} = \\arg\\min_k d^2(x, g_k)$."
    ]
  },
  {
    "slide_number": 47,
    "title": "Limitations of CDA Classifier - Hai Giới Hạn Chí Mạng Của Bộ Phân Lớp CDA",
    "category": "Khái niệm nền tảng",
    "slide_image": "assets/slides/discriminant/slide_47.png",
    "lecturer_voice": "Slide 47 chỉ ra 2 hạn chế lớn mang tính giả định của CDA hình học: (1) CDA ngầm giả định các lớp có xác suất xuất hiện như nhau (Equal priors $\\pi_k = 1/K$); (2) CDA ngầm giả định các lớp có cùng hình dạng ma trận hiệp phương sai ($W_k = W$). Trong thực tế, nếu một lớp rất hiếm gặp hoặc một lớp có elip nghiêng hẳn sang hướng khác, CDA hình học sẽ đưa ra quyết định sai lầm! Đây là động lực đưa chúng ta sang Phân Tích Phân Biệt Xác Suất (Probabilistic Discriminant Analysis).",
    "math_breakdown": {
      "has_math": false,
      "formula_name": "Phân tích hạn chế của tiếp cận hình học thuần túy",
      "original_form": "",
      "method": "Phê phán mô hình (Model Critique)",
      "steps": [],
      "significance": "Bắc chiếc cầu lý thuyết từ mô hình hình học CDA sang mô hình xác suất tổng quát (LDA, QDA, Naive Bayes)."
    },
    "slow_learner_corner": {
      "analogy": "Hạn chế 1 giống như việc bạn đoán bệnh nhân mắc bệnh nhiệt đới hiếm gặp chỉ vì triệu chứng giống, quên mất rằng ở Việt Nam bệnh đó 10 năm mới có 1 ca (Prior quá thấp)! Hạn chế 2 giống như bạn ép một người béo phì và một người gầy gò phải mặc chung một cỡ áo (ép chung ma trận W).",
      "plain_explanation": "Để giải quyết 2 hạn chế này, ta cần đưa Xác suất tiên nghiệm $\\pi_k$ và Ma trận hiệp phương sai riêng $\\Sigma_k$ vào mô hình.",
      "faq": "Làm sao khắc phục hạn chế này? Trả lời: Sử dụng Phân tích phân biệt xác suất Gaussian! Cho phép các lớp có tiên nghiệm khác nhau (LDA) và ma trận hiệp phương sai riêng biệt (QDA)."
    },
    "key_takeaways": [
      "Giới hạn 1 của CDA: Bỏ qua xác suất tiên nghiệm của các lớp (Priors).",
      "Giới hạn 2 của CDA: Ép buộc các lớp phải có cùng ma trận hiệp phương sai ($W$).",
      "Động lực chuyển sang Phân tích phân biệt xác suất (Probabilistic Discriminant Analysis)."
    ]
  },
  {
    "slide_number": 48,
    "title": "Model-based Approach - Mô Hình Sinh (Generative) vs Mô Hình Phân Biệt (Discriminative)",
    "category": "Khái niệm nền tảng",
    "slide_image": "assets/slides/discriminant/slide_48.png",
    "lecturer_voice": "Chào các bạn! Slide 48 đánh dấu bước chuyển mình ngoạn mục sang trường phái thứ hai của Phân tích Phân biệt: Trường phái Xác suất Thống kê (Model-based Approach). Trong học máy, có hai triết lý phân loại lớn: Mô hình Phân biệt (Discriminative Models - như Logistic Regression, SVM) chỉ chăm chăm đi tìm đường biên phân cách; và Mô hình Sinh (Generative Models - như GNB, LDA, QDA) đi học bản chất quy luật sinh dữ liệu f_k(x) của từng lớp rồi dùng Định lý Bayes để suy ra đường biên. Hãy cùng tôi phân tích ưu và nhược điểm của hai triết lý này!",
    "math_breakdown": {
      "has_math": true,
      "formula_name": "So sánh Bản chất Triết học: Generative vs Discriminative Classifiers",
      "original_form": "$\\text{Discriminative: } P(Y \\mid X) \\quad \\text{vs} \\quad \\text{Generative: } P(X \\mid Y) P(Y) \\implies P(Y \\mid X)$",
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
  },
  {
    "slide_number": 49,
    "title": "Multivariate Normal Distribution - Phân Phối Chuẩn Nhiều Chiều & Hàm Mật Độ f_k(x)",
    "category": "Biến đổi toán học",
    "slide_image": "assets/slides/discriminant/slide_49.png",
    "lecturer_voice": "Chào các bạn! Slide 49 giới thiệu 'Nữ hoàng của thế giới xác suất': Phân phối Chuẩn Nhiều Chiều (Multivariate Normal / Gaussian Distribution), ký hiệu là $\\mathcal{N}(\\mu_k, \\Sigma_k)$. Trong bài tập BT2, giảng viên giả định rằng mỗi lớp k được sinh ra từ một phân phối chuẩn nhiều chiều. Chúng ta sẽ cùng nhau giải phẫu từng thành phần của hàm mật độ xác suất f_k(x): Từ hằng số chuẩn hóa phía trước chứa định thức ma trận, đến số mũ e chứa khoảng cách Mahalanobis!",
    "math_breakdown": {
      "has_math": true,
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
      "Số mũ của hàm Gauss chính là khoảng cách Mahalanobis: $-\\frac{1}{2} d_{\\Sigma_k}^2(x, $\\mu_k$)$."
    ]
  },
  {
    "slide_number": 50,
    "title": "Likelihood and Mahalanobis Distance - Mối Liên Hệ Giữa Likelihood Và Khoảng Cách",
    "category": "Biến đổi toán học",
    "slide_image": "assets/slides/discriminant/slide_50.png",
    "lecturer_voice": "Chào các bạn! Slide 50 chỉ ra mối tương quan nghịch đảo tuyệt đẹp giữa Mật độ Likelihood và Khoảng cách Mahalanobis: Điểm nào càng gần tâm $\\mu_k$ theo khoảng cách Mahalanobis thì mật độ xác suất f_k(x) càng cao ngất ngưởng; ngược lại, điểm nào càng xa tâm thì xác suất càng tiệm cận về 0. Lấy logarit tự nhiên ln f_k(x) sẽ giúp chúng ta 'giải phóng' khoảng cách Mahalanobis ra khỏi số mũ e, mở đường cho việc xây dựng hàm phân biệt!",
    "math_breakdown": {
      "has_math": true,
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
  },
  {
    "slide_number": 51,
    "title": "Parameter Estimation - Ước Lượng Hợp Lý Cực Đại (MLE) Trong Bài Tập BT2",
    "category": "Biến đổi toán học",
    "slide_image": "assets/slides/discriminant/slide_51.png",
    "lecturer_voice": "Chào các bạn! Slide 51 kết nối trực tiếp lý thuyết vào từng dòng code Python trong file notebook Bài tập 2 (BT2_MSHV.ipynb)! Trong thực tế, các tham số $\\mu_k$, $\\Sigma_k$ và $\\pi_k$ không tự nhiên rơi từ trên trời xuống; chúng ta phải ước lượng chúng từ tập dữ liệu huấn luyện (Training Set) bằng Phương pháp Ước lượng Hợp lý Cực đại (Maximum Likelihood Estimation - MLE). Hãy cùng tôi xem xét công thức ước lượng của 3 tham số này và đối chiếu với hàm `estimate_mvns` và `estimate_mvns_diag` trong BT2!",
    "math_breakdown": {
      "has_math": true,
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
  },
  {
    "slide_number": 52,
    "title": "Posterior Probability - Ráp Phân Phối Gauss Vào Định Lý Bayes",
    "category": "Biến đổi toán học",
    "slide_image": "assets/slides/discriminant/slide_52.png",
    "lecturer_voice": "Chào các bạn! Slide 52 thực hiện phép lắp ghép toán học vĩ đại: Đưa hàm mật độ Gauss f_k(x) từ Slide 49 và xác suất tiên nghiệm $\\pi_k$ vào Định lý Bayes từ Slide 15. Kết quả là ta thu được công thức hoàn chỉnh để tính xác suất hậu nghiệm P(y=k | X=x) cho bất kỳ điểm dữ liệu nào!",
    "math_breakdown": {
      "has_math": true,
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
  },
  {
    "slide_number": 53,
    "title": "Discriminant Function - Dẫn Xuất Hàm Phân Biệt $\\delta_k(x)$ Bằng Phép Logarit",
    "category": "Biến đổi toán học",
    "slide_image": "assets/slides/discriminant/slide_53.png",
    "lecturer_voice": "Chào các bạn! Slide 53 là bước ngoặt quyết định chuyển đổi từ Xác suất Hậu nghiệm phức tạp sang Hàm Phân Biệt (Discriminant Function) $\\delta_k(x)$ cực kỳ thanh lịch. Bằng cách lấy logarit tự nhiên ln P(y=k | x) và vứt bỏ toàn bộ các số hạng hằng số giống nhau ở mọi lớp, chúng ta thu được hàm chấm điểm $\\delta_k(x)$. Lớp nào có điểm $\\delta_k(x)$ cao nhất sẽ là lớp chiến thắng!",
    "math_breakdown": {
      "has_math": true,
      "formula_name": "Dẫn Xuất Tường Minh Hàm Phân Biệt $\\delta_k(x)$ (Discriminant Function Derivation)",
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
          "title": "Vứt bỏ hằng số toàn cục -\\frac{p}{2}\\ln(2\\pi) thu được Hàm Phân Biệt $\\delta_k(x)$",
          "latex": "\\delta_k(x) = \\ln \\pi_k - \\frac{1}{2} \\ln |\\Sigma_k| - \\frac{1}{2} (x - \\mu_k)^T \\Sigma_k^{-1} (x - \\mu_k)",
          "explanation": "Số hạng $-\\frac{p}{2}\\ln(2\\pi)$ là một hằng số phổ quát không phụ thuộc vào bất kỳ lớp $k$ nào. Bỏ qua nó, ta thu được Hàm Phân Biệt Tổng Quát $\\delta_k(x)$!",
          "method_used": "Rút gọn dạng chính tắc của hàm phân biệt"
        }
      ],
      "significance": "Định hình cấu trúc hàm chấm điểm cốt lõi: $\\delta_k(x)$ gồm 3 thành phần rõ ràng: (1) Điểm thưởng ưu tiên gốc $\\ln \\pi_k$; (2) Điểm phạt thể tích cụm $-\\frac{1}{2}\\ln|\\Sigma_k|$; (3) Điểm phạt khoảng cách $-\\frac{1}{2} d_{\\text{Maha}}^2$."
    },
    "slow_learner_corner": {
      "analogy": "Hàm $\\delta_k(x)$ giống như một bảng chấm điểm hồ sơ xin việc: Bạn bắt đầu với điểm ưu tiên sẵn có của nhóm ($\\ln \\pi_k$); sau đó bạn bị trừ điểm nếu nhóm đó có độ phân tán quá rộng loãng ($-\\frac{1}{2}\\ln|\\Sigma_k|$); và cuối cùng bạn bị trừ điểm rất nặng nếu hồ sơ của bạn nằm cách xa trung tâm của nhóm ($-\\frac{1}{2} d_{\\text{Maha}}^2$). Nhóm nào chấm cho bạn tổng điểm $\\delta_k(x)$ cao nhất, bạn sẽ được nhận vào nhóm đó!",
      "plain_explanation": "Toàn bộ việc phân loại của máy tính bây giờ chỉ đơn giản là: Lấy vector $x$ thế vào công thức $\\delta_k(x)$ của từng lớp, tính ra $K$ con số thực, rồi xem con số nào to nhất (`np.argmax`). Nhanh, chuẩn xác và không bao giờ sợ bị lỗi chia cho 0 hay tràn số!",
      "faq": "Tại sao lại có dấu trừ trước $\\frac{1}{2}\\ln|\\Sigma_k|$? Trả lời: Vì một cụm dữ liệu có thể tích $|\\Sigma_k|$ càng lớn tức là dữ liệu bị loãng, mật độ tại mỗi điểm sẽ bị giảm xuống, do đó phải bị trừ điểm."
    },
    "key_takeaways": [
      "Hàm phân biệt: $\\delta_k(x) = \\ln $\\pi_k$ - \\frac{1}{2} \\ln |\\Sigma_k| - \\frac{1}{2} (x - \\mu_k)^T \\Sigma_k^{-1} (x - \\mu_k)$.",
      "Quy tắc quyết định: $\\hat{y} = \\arg\\max_k \\delta_k(x)$.",
      "Được suy ra từ phép lấy logarit tự nhiên và loại bỏ các hằng số không phụ thuộc $k$."
    ]
  },
  {
    "slide_number": 54,
    "title": "Quadratic Discriminant Analysis (QDA) - Bản Chất Bậc Hai & Đường Biên Cong",
    "category": "Biến đổi toán học",
    "slide_image": "assets/slides/discriminant/slide_54.png",
    "lecturer_voice": "Chào các bạn! Slide 54 đi sâu vào giải thuật đầu tiên trong bài tập BT2: Phân Tích Phân Biệt Bậc Hai (Quadratic Discriminant Analysis - QDA). Trong QDA, mỗi lớp k được tự do sở hữu một ma trận hiệp phương sai riêng biệt $\\Sigma_k$. Khi ta khai triển dạng toàn phương khoảng cách Mahalanobis, số hạng bậc hai x^T \\Sigma_k^{-1} x xuất hiện. Vì ma trận $\\Sigma_k$ của các lớp khác nhau, số hạng bậc hai này KHÔNG THỂ TRIỆT TIÊU, tạo nên phương trình mặt bậc hai (đường cong parabol, elip, hyperbol) làm ranh giới quyết định!",
    "math_breakdown": {
      "has_math": true,
      "formula_name": "Giải Phẫu Hàm Phân Biệt QDA & Bản Chất Biên Quyết Định Bậc Hai",
      "original_form": "$\\delta_k(x) = -\\frac{1}{2} x^T \\Sigma_k^{-1} x + x^T \\Sigma_k^{-1} \\mu_k - \\frac{1}{2} \\mu_k^T \\Sigma_k^{-1} \\mu_k - \\frac{1}{2} \\ln |\\Sigma_k| + \\ln \\pi_k$",
      "method": "Khai triển dạng toàn phương nhị thức & Phương trình mặt bậc hai (Quadric Surfaces)",
      "steps": [
        {
          "step_num": 1,
          "title": "Khai triển dạng toàn phương khoảng cách Mahalanobis",
          "latex": "(x - \\mu_k)^T \\Sigma_k^{-1} (x - \\mu_k) = x^T \\Sigma_k^{-1} x - x^T \\Sigma_k^{-1} \\mu_k - \\mu_k^T \\Sigma_k^{-1} x + \\mu_k^T \\Sigma_k^{-1} \\mu_k",
          "explanation": "Áp dụng tính chất phân phối của phép nhân ma trận. Vì $\\Sigma_k^{-1}$ là ma trận đối xứng, đại lượng vô hướng $x^T \\Sigma_k^{-1} $\\mu_k$ = ($\\mu_k$^T \\Sigma_k^{-1} x)^T = $\\mu_k$^T \\Sigma_k^{-1} x$. Hai số hạng ở giữa gộp lại thành $-2 x^T \\Sigma_k^{-1} \\mu_k$.",
          "method_used": "Khai triển dạng toàn phương đối xứng"
        },
        {
          "step_num": 2,
          "title": "Ráp vào hàm $\\delta_k(x)$ và nhóm theo các bậc lũy thừa của x",
          "latex": "\\delta_k(x) = \\underbrace{-\\frac{1}{2} x^T \\Sigma_k^{-1} x}_{\\text{Số hạng bậc 2}} + \\underbrace{x^T (\\Sigma_k^{-1} \\mu_k)}_{\\text{Số hạng bậc 1 (Tuyến tính)}} + \\underbrace{\\left[ -\\frac{1}{2} \\mu_k^T \\Sigma_k^{-1} \\mu_k - \\frac{1}{2} \\ln |\\Sigma_k| + \\ln \\pi_k \\right]}_{\\text{Số hạng bậc 0 (Hằng số độc lập với } x)}",
          "explanation": "Ta thấy rõ ràng $\\delta_k(x)$ là một đa thức bậc hai hoàn chỉnh theo biến vector $x$.",
          "method_used": "Phân loại đơn thức theo bậc đại số"
        },
        {
          "step_num": 3,
          "title": "Thiết lập phương trình biên quyết định giữa hai lớp j và k",
          "latex": "\\delta_j(x) - \\delta_k(x) = 0 \\iff x^T \\left[ \\frac{1}{2} (\\Sigma_k^{-1} - \\Sigma_j^{-1}) \\right] x + x^T (\\Sigma_j^{-1} \\mu_j - \\Sigma_k^{-1} \\mu_k) + C_{jk} = 0",
          "explanation": "Vì trong QDA, $\\Sigma_j \\ne $\\Sigma$_k$ (mỗi lớp có ma trận hiệp phương sai riêng), nên hiệu $\\Sigma_k^{-1} - $\\Sigma$_j^{-1} \\ne \\mathbf{0}$! Số hạng bậc hai $x^T (\\Sigma_k^{-1} - $\\Sigma$_j^{-1}) x$ KHÔNG BỊ TRIỆT TIÊU!",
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
      "Số hạng bậc hai $x^T \\Sigma_k^{-1} x$ không bị triệt tiêu vì $\\Sigma_j \\ne $\\Sigma$_k$.",
      "Biên quyết định của QDA là mặt cong bậc hai (Parabol, Elip, Hyperbol).",
      "Độ chệch thấp (Low Bias), linh hoạt cao nhưng cần nhiều dữ liệu để tránh Overfitting."
    ]
  },
  {
    "slide_number": 55,
    "title": "Linear Discriminant Analysis (LDA) - Giả Định Hiệp Phương Sai Bằng Nhau & Biên Tuyến Tính",
    "category": "Biến đổi toán học",
    "slide_image": "assets/slides/discriminant/slide_55.png",
    "lecturer_voice": "Chào các bạn! Slide 55 dẫn xuất giải thuật thứ hai trong bài tập BT2: Phân Tích Phân Biệt Tuyến Tính (Linear Discriminant Analysis - LDA). Khác với QDA, LDA đưa ra một giả định đơn giản hóa cực kỳ thông minh: Tất cả các lớp đều dùng chung MỘT ma trận hiệp phương sai duy nhất: $\\Sigma_k$ = $\\Sigma$. Hãy cùng tôi quan sát điều kỳ diệu xảy ra: Số hạng bậc hai x^T $\\Sigma$^{-1} x giống hệt nhau ở mọi lớp và bị TRIỆT TIÊU HOÀN TOÀN khi so sánh! Hàm phân biệt trở thành một hàm tuyến tính thuần túy, và đường biên biến thành một ĐƯỜNG THẲNG tắp!",
    "math_breakdown": {
      "has_math": true,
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
          "explanation": "Khi $\\Sigma_k = \\Sigma$: (1) Định thức $|$\\Sigma$|$ giống nhau ở mọi lớp $\\implies$ bỏ qua; (2) Số hạng bậc hai $-\\frac{1}{2} x^T $\\Sigma$^{-1} x$ giống hệt nhau ở mọi lớp đối với cùng một điểm $x$ $\\implies$ bỏ qua!",
          "method_used": "Loại bỏ số hạng bất biến theo chỉ số lớp"
        },
        {
          "step_num": 3,
          "title": "Rút gọn thành Hàm Phân Biệt Tuyến Tính LDA",
          "latex": "\\delta_k(x) = x^T \\underbrace{(\\Sigma^{-1} \\mu_k)}_{w_k} + \\underbrace{\\left[ -\\frac{1}{2} \\mu_k^T \\Sigma^{-1} \\mu_k + \\ln \\pi_k \\right]}_{b_k} = w_k^T x + b_k",
          "explanation": "Toàn bộ thành phần phi tuyến tính bậc hai đã biến mất! $\\delta_k(x)$ trở thành một hàm tuyến tính dạng phương trình đường thẳng $w_k^T x + b_k$, trong đó vector trọng số là $w_k = $\\Sigma$^{-1} \\mu_k$ và hệ số tự do là $b_k$.",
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
      "analogy": "Hãy tưởng tượng bạn so sánh tài sản của hai người bạn: Bạn muốn biết ai giàu hơn, bạn không cần quan tâm đến số tiền trợ cấp 5 triệu đồng mà cả hai người đều nhận được từ nhà trường (số hạng bậc hai giống nhau). Bạn chỉ cần so sánh các nguồn thu nhập riêng của từng người! Việc vứt bỏ số tiền trợ cấp chung giống hệt như việc triệt tiêu số hạng $-\\frac{1}{2} x^T $\\Sigma$^{-1} x$, biến phép so sánh phức tạp thành một phép so sánh đường thẳng đơn giản.",
      "plain_explanation": "Tại sao lại chuộng LDA khi QDA linh hoạt hơn? Vì LDA chỉ cần ước lượng DUY NHẤT 1 ma trận hiệp phương sai chung $\\Sigma$. Nếu bạn có ít dữ liệu, LDA cực kỳ ổn định, không bao giờ bị méo mó đường biên lung tung như QDA (Variance rất thấp).",
      "faq": "Nếu các lớp thực sự có ma trận hiệp phương sai khác nhau thì LDA có chạy được không? Trả lời: Vẫn chạy được bình thường! Nhưng đường biên thẳng của LDA sẽ có độ chệch (Bias) cao hơn và có thể đạt độ chính xác thấp hơn QDA đôi chút."
    },
    "key_takeaways": [
      "Giả định cốt lõi của LDA: Dùng chung 1 ma trận hiệp phương sai $\\Sigma_k = \\Sigma$.",
      "Số hạng bậc hai $-\\frac{1}{2} x^T $\\Sigma$^{-1} x$ tự động triệt tiêu khi so sánh các lớp.",
      "Hàm phân biệt tuyến tính: $\\delta_k(x) = w_k^T x + b_k$ với $w_k = $\\Sigma$^{-1} \\mu_k$.",
      "Biên quyết định của LDA luôn luôn là Siêu phẳng / Đường thẳng tuyến tính."
    ]
  },
  {
    "slide_number": 56,
    "title": "CDA Classifier - Sự Tương Đương Giữa CDA Hình Học & Gaussian LDA Xác Suất",
    "category": "Chứng minh định lý",
    "slide_image": "assets/slides/discriminant/slide_56.png",
    "lecturer_voice": "Chào các bạn! Slide 56 chứng minh một kết quả học thuật tuyệt mỹ: Hai con đường xuất phát từ hai trường phái hoàn toàn khác nhau — một bên là CDA tiếp cận thuần túy hình học khoảng cách Mahalanobis d_W^2(x, g_k), một bên là Gaussian LDA tiếp cận xác suất Bayes cực đại hóa hàm mật độ — lại đi đến CÙNG MỘT ĐÍCH ĐẾN TOÁN HỌC DUY NHẤT khi các lớp có xác suất tiên nghiệm bằng nhau ($\\pi_k$ = 1/K)! Đây là minh chứng hùng hồn cho sự nhất quán và vẻ đẹp vĩnh cửu của toán học học máy.",
    "math_breakdown": {
      "has_math": true,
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
  },
  {
    "slide_number": 57,
    "title": "Gaussian Naive Bayes - Giả Định Độc Lập Có Điều Kiện & Ma Trận Đường Chéo",
    "category": "Biến đổi toán học",
    "slide_image": "assets/slides/discriminant/slide_57.png",
    "lecturer_voice": "Chào các bạn! Slide 57 giải mã thuật toán thứ ba trong bài tập BT2: Gaussian Naive Bayes (GNB). Tại sao lại có chữ 'Naive' (Ngây thơ)? Bởi vì mô hình đưa ra một giả định cực kỳ táo bạo: Khi đã biết nhãn lớp k, TẤT CẢ P BIẾN ĐẶC TRƯNG HOÀN TOÀN ĐỘC LẬP VỚI NHAU! Giả định này ép toàn bộ các hiệp phương sai ngoài đường chéo bằng 0, biến ma trận $\\Sigma_k$ thành một ma trận ĐƯỜNG CHÉO (Diagonal Matrix). Chúng ta sẽ cùng nhau xem xét phép tính toán thần tốc không cần nghịch đảo ma trận của GNB!",
    "math_breakdown": {
      "has_math": true,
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
  },
  {
    "slide_number": 58,
    "title": "Grand Comparison Table - Bảng Đối Chiếu 1-1 Toàn Diện Giữa QDA, LDA, CDA & Naive Bayes",
    "category": "Khái niệm nền tảng",
    "slide_image": "assets/slides/discriminant/slide_58.png",
    "lecturer_voice": "Chào các bạn! Slide 58 là bảng tổng kết tối cao của toàn bộ chương Phân tích Phân biệt và là 'kim chỉ nam' để các bạn viết phần Nhận xét & Thảo luận (Comments & Discussion) đạt điểm 10 tuyệt đối trong file nộp BT2_MSHV.ipynb! Bảng đối chiếu 1-1 này so sánh 4 mô hình theo 6 tiêu chuẩn học thuật khắt khe nhất: Ma trận hiệp phương sai, Xác suất tiên nghiệm, Hình dạng biên quyết định, Số lượng tham số cần ước lượng, Đánh đổi Bias-Variance, và Lời khuyên viết nhận xét trong bài thi. Hãy nắm vững từng dòng của bảng này!",
    "math_breakdown": {
      "has_math": true,
      "formula_name": "Bảng Đối Chiếu 1-1 Toàn Diện Giữa QDA vs LDA vs CDA vs Gaussian Naive Bayes",
      "original_form": "$\\text{So sánh toàn diện: QDA vs LDA vs CDA vs Gaussian Naive Bayes}$",
      "method": "Tổng hợp lý thuyết phân loại xác suất & Đánh đổi Bias-Variance",
      "steps": [
        {
          "step_num": 1,
          "title": "Bảng tổng hợp đối chiếu 1-1 trên 6 tiêu chí học thuật",
          "latex": "\\begin{array}{|l|c|c|c|c|} \\hline \\textbf{Tiêu chí} & \\textbf{QDA} & \\textbf{LDA} & \\textbf{CDA} & \\textbf{Gaussian Naive Bayes} \\\\ \\hline \\textbf{Ma trận } \\Sigma_k & \\text{Riêng biệt đầy đủ } \\Sigma_k & \\textbf{Dùng chung } \\Sigma & \\textbf{Dùng chung } W & \\textbf{Đường chéo riêng } \\text{diag}(\\sigma_{kj}^2) \\\\ \\hline \\textbf{Tiên nghiệm } \\pi_k & \\text{Tùy ý } (n_k/n) & \\text{Tùy ý } (n_k/n) & \\textbf{Bằng nhau } (1/K) & \\text{Tùy ý } (n_k/n) \\\\ \\hline \\textbf{Biên quyết định} & \\textbf{Bậc hai (Mặt cong)} & \\textbf{Tuyến tính (Đường thẳng)} & \\textbf{Tuyến tính (Đường thẳng)} & \\textbf{Bậc hai (Trục song song)} \\\\ \\hline \\textbf{Số tham số cov} & K \\times \\frac{p(p+1)}{2} & \\frac{p(p+1)}{2} & \\frac{p(p+1)}{2} & K \\times p \\text{ (Rất ít)} \\\\ \\hline \\textbf{Bias - Variance} & \\text{Low Bias, High Var} & \\text{Higher Bias, Low Var} & \\text{Higher Bias, Low Var} & \\text{Medium Bias, Very Low Var} \\\\ \\hline \\textbf{Độ xoay elip} & \\text{Tự do xoay nghiêng} & \\text{Cùng xoay 1 hướng} & \\text{Cùng xoay 1 hướng} & \\textbf{Không xoay (Song song trục)} \\\\ \\hline \\end{array}",
          "explanation": "Bảng tóm tắt toàn bộ bản chất cấu trúc toán học của 4 mô hình trong một cái nhìn duy nhất.",
          "method_used": "Bảng đối chiếu tổng hợp 1-1"
        },
        {
          "step_num": 2,
          "title": "Bản chất toán học của Bias - Variance Trade-off",
          "latex": "\\mathbb{E}\\left[(y - \\hat{f}(x))^2\\right] = \\text{Bias}^2(\\hat{f}(x)) + \\text{Var}(\\hat{f}(x)) + \\sigma_\\varepsilon^2",
          "explanation": "QDA có Bias rất thấp vì mô hình rất linh hoạt uốn cong theo từng đám mây, nhưng có Variance rất cao (dễ bị Overfitting nếu dữ liệu ít). LDA và GNB áp đặt giả định mạnh (cùng hình dạng hoặc độc lập các trục), làm tăng nhẹ Bias nhưng làm giảm cực lớn Variance (rất ổn định khi dữ liệu huấn luyện ít).",
          "method_used": "Phân rã sai số Bias-Variance"
        },
        {
          "step_num": 3,
          "title": "Cây quyết định chọn mô hình (Model Selection Rules)",
          "latex": "\\begin{cases} \\text{Nếu } n \\gg p^2 \\text{ và các lớp có hình dạng phân tán khác biệt rõ}: & \\textbf{Chọn QDA} \\\\ \\text{Nếu } n \\text{ vừa phải, các đám mây elip có xu hướng song song}: & \\textbf{Chọn LDA} \\\\ \\text{Nếu } p \\gg n \\text{ (số đặc trưng rất lớn, văn bản, gene)}: & \\textbf{Chọn Gaussian Naive Bayes} \\\\ \\text{Nếu dữ liệu cân bằng hoàn toàn } \\pi_k = 1/K: & \\textbf{LDA tương đương CDA} \\end{cases}",
          "explanation": "Quy tắc thực chiến giúp kỹ sư dữ liệu và học viên chọn đúng thuật toán phù hợp nhất với điều kiện dữ liệu thực tế mà không cần mò mẫm thử sai vu vơ.",
          "method_used": "Nguyên lý lưỡi dao Occam (Occam's Razor)"
        },
        {
          "step_num": 4,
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
];