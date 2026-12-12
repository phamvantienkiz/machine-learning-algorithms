window.PCA_DATA = [
  {
    "slide_number": 1,
    "title": "Principal Component Analysis - Giới Thiệu Chuyên Đề",
    "category": "Khái niệm nền tảng",
    "slide_image": "assets/slides/pca/slide_1.png",
    "lecturer_voice": "Chào các bạn học viên cao học và sinh viên UIT! Chào mừng các bạn đến với chuyên đề 'Phân tích thành phần chính' (Principal Component Analysis - PCA), một trong những thuật toán không giám sát (Unsupervised Learning) kinh điển và nền tảng nhất của Trí tuệ Nhân tạo và Khoa học Dữ liệu. Bài giảng này được TS. Lương Ngọc Hoàng thiết kế nhằm trang bị cho các bạn cả tư duy trực giác lẫn nền tảng toán học giải tích ma trận chặt chẽ.",
    "math_breakdown": {
      "has_math": false,
      "formula_name": "Giới thiệu tổng quan",
      "method": "Khái quát hóa bài toán giảm chiều không giám sát",
      "steps": [],
      "significance": "Mở đầu chuyên đề toán học về giảm chiều dữ liệu tuyến tính."
    },
    "slow_learner_corner": {
      "analogy": "Bạn có một bức tượng 3 chiều ngoài đời thực. Bạn muốn chụp một bức ảnh 2D để in vào sách sao cho người xem vẫn nhận ra bức tượng rõ nhất. PCA chính là người thợ chụp ảnh chuyên nghiệp đi tìm góc bấm máy hoàn hảo đó!",
      "plain_explanation": "Khi dữ liệu có quá nhiều cột (quá nhiều chiều), chúng ta không thể vẽ biểu đồ và mô hình học máy rất dễ bị 'nhiễu' (Overfitting). PCA giúp gộp các cột có liên quan lại với nhau thành một vài cột đại diện mới mà không làm mất đi các đặc tính quan trọng.",
      "faq": "PCA là có giám sát hay không giám sát? Trả lời: PCA là thuật toán KHÔNG GIÁM SÁT (Unsupervised), tức là ta chỉ quan sát ma trận đặc trưng X mà không hề sử dụng đến nhãn lớp Y."
    },
    "key_takeaways": [
      "PCA là kỹ thuật giảm số chiều tuyến tính mạnh mẽ và phổ biến nhất.",
      "Thuộc nhóm giải thuật Không Giám Sát (Unsupervised Learning).",
      "Bảo toàn tối đa phương sai (lượng thông tin) của dữ liệu gốc."
    ]
  },
  {
    "slide_number": 2,
    "title": "References - Nguồn Học Liệu Chuẩn",
    "category": "Khái niệm nền tảng",
    "slide_image": "assets/slides/pca/slide_2.png",
    "lecturer_voice": "Tài liệu nền tảng của bài giảng được trích xuất từ giáo trình nổi tiếng 'All Models Are Wrong: Concepts of Statistical Learning' của tác giả Gaston Sanchez và Ethan Marzban (Đại học UC Berkeley). Cách tiếp cận ở đây rất hiện đại: thay vì ném ra công thức biến đổi rời rạc, tác giả dẫn dắt từ hình học không gian vector, phép chiếu trực giao, đến bài toán tối ưu hóa Lagrange và phân rã phổ ma trận đối xứng.",
    "math_breakdown": {
      "has_math": false,
      "formula_name": "Tài liệu tham khảo học thuật",
      "method": "Khung tham chiếu lý thuyết xác suất thống kê & đại số tuyến tính",
      "steps": [],
      "significance": "Cung cấp nguồn gốc lý thuyết vững chắc từ UC Berkeley."
    },
    "slow_learner_corner": {
      "analogy": "Học toán giống như xây nhà. Nguồn tài liệu chuẩn như nền móng bê tông vững chãi, đảm bảo mọi công thức suy biến sau này đều nhất quán và chính xác tuyệt đối.",
      "plain_explanation": "Bạn có thể tự tin rằng các ký hiệu, phép biến đổi và định nghĩa trong loạt bài giảng này đều theo đúng chuẩn quốc tế của các trường đại học hàng đầu thế giới.",
      "faq": "Tôi có cần đọc toàn bộ giáo trình gốc không? Trả lời: Không cần thiết, toàn bộ các chứng minh toán học và ví dụ trực quan đã được cô đọng hoàn chỉnh trong hệ thống bài giảng này."
    },
    "key_takeaways": [
      "Giáo trình tham khảo: All Models Are Wrong (Gaston Sanchez & Ethan Marzban).",
      "Cách tiếp cận: Kết hợp nhuần nhuyễn giữa trực giác hình học và chặt chẽ đại số."
    ]
  },
  {
    "slide_number": 3,
    "title": "Low-dimensional Representations - Đám Mây Điểm & Chiếc Cốc 3D",
    "category": "Mô hình hóa",
    "slide_image": "assets/slides/pca/slide_3.png",
    "lecturer_voice": "Hãy bắt đầu quan sát: Dữ liệu của chúng ta gồm n cá thể quan sát (Individuals), mỗi cá thể có p biến số. Trong không gian p chiều, n cá thể này tạo thành một 'đám mây điểm' (Cloud of points). Ngược lại, p biến số có thể xem như các mũi tên trong không gian n chiều. Hãy nhìn hình minh họa trên slide: Đám mây điểm tạo thành hình dạng một chiếc cốc sứ uống cà phê (Mug) trong không gian 3 chiều (p = 3). Câu hỏi đặt ra: Có cách nào tìm được biểu diễn không gian thấp chiều hơn (ví dụ 2 chiều) cho dữ liệu này không?",
    "math_breakdown": {
      "has_math": true,
      "formula_name": "Không gian mẫu đa chiều",
      "original_form": "$x_i \\in \\mathbb{R}^p, \\quad i = 1, \\dots, n$",
      "method": "Hình học hóa ma trận dữ liệu",
      "steps": [
        {
          "step_num": 1,
          "title": "Tập hợp các điểm dữ liệu",
          "latex": "\\mathcal{D} = \\{x_1, x_2, \\dots, x_n\\} \\subset \\mathbb{R}^p",
          "explanation": "Mỗi vector $x_i = [x_{i1}, x_{i2}, \\dots, x_{ip}]^T$ là một điểm tọa độ trong không gian $p$ chiều.",
          "method_used": "Vector hóa dữ liệu"
        },
        {
          "step_num": 2,
          "title": "Trọng tâm đám mây (Global Centroid)",
          "latex": "g = \\frac{1}{n} \\sum_{i=1}^n x_i \\in \\mathbb{R}^p",
          "explanation": "Điểm trọng tâm $g$ là tâm đối xứng tự nhiên của đám mây điểm.",
          "method_used": "Kỳ vọng mẫu đa chiều"
        }
      ],
      "significance": "Mô hình hóa hình học tập dữ liệu thành một đám mây điểm trong không gian $\\mathbb{R}^p$."
    },
    "slow_learner_corner": {
      "analogy": "Bạn cầm một chiếc cốc uống nước trên tay. Chiếc cốc tồn tại trong không gian 3 chiều: có chiều dài, chiều rộng và chiều cao. Bạn muốn vẽ lại chiếc cốc đó lên một trang giấy phẳng (2 chiều).",
      "plain_explanation": "Dữ liệu có 3 thuộc tính (ví dụ: Chiều cao, Cân nặng, Huyết áp). Chúng ta muốn nén thành 2 chỉ số mới để có thể vẽ lên màn hình máy tính 2D mà vẫn quan sát được sự phân bố của bệnh nhân.",
      "faq": "Tại sao không vứt bớt một trục tọa độ? Trả lời: Nếu bạn vứt bỏ trục Z, bạn sẽ làm bẹp dí chiếc cốc và mất đi hoàn toàn thông tin về chiều cao của nó!"
    },
    "key_takeaways": [
      "Tập dữ liệu: $n$ quan sát, $p$ đặc trưng.",
      "Mỗi quan sát là một điểm trong không gian $\\mathbb{R}^p$.",
      "Bài toán: Tìm không gian con $k < p$ phản ánh trung thực cấu trúc gốc."
    ]
  },
  {
    "slide_number": 4,
    "title": "Low-dimensional Representations - Phép Chiếu Vào Không Gian Con",
    "category": "Mô hình hóa",
    "slide_image": "assets/slides/pca/slide_4.png",
    "lecturer_voice": "Để tìm biểu diễn thấp chiều, phương pháp tự nhiên nhất là chiếu (project) dữ liệu vào các không gian con (subspaces) có số chiều nhỏ hơn. Giống như việc bạn cầm máy ảnh chụp chiếc cốc từ nhiều góc độ khác nhau. Ở góc chụp nào thì bức ảnh 2D thu được sẽ giống chiếc cốc 3D nhất và cung cấp nhiều thông tin nhất?",
    "math_breakdown": {
      "has_math": true,
      "formula_name": "Phép chiếu không gian con",
      "original_form": "$x_{i, H} = P_H x_i$",
      "method": "Phép chiếu trực giao đại số tuyến tính",
      "steps": [
        {
          "step_num": 1,
          "title": "Định nghĩa không gian con H",
          "latex": "H \\subset \\mathbb{R}^p, \\quad \\dim(H) = k < p",
          "explanation": "Không gian con $H$ thường là một đường thẳng ($k=1$), mặt phẳng ($k=2$) hoặc siêu phẳng đi qua gốc tọa độ.",
          "method_used": "Không gian con tuyến tính"
        },
        {
          "step_num": 2,
          "title": "Toán tử chiếu trực giao",
          "latex": "P_H: \\mathbb{R}^p \\to H, \\quad P_H^2 = P_H, \\quad P_H^T = P_H",
          "explanation": "Toán tử chiếu trực giao $P_H$ là ma trận đối xứng và lũy đẳng (chiếu 2 lần liên tiếp không làm đổi kết quả).",
          "method_used": "Tính chất toán tử chiếu trực giao"
        }
      ],
      "significance": "Chuyển đổi thao tác trực quan 'chụp ảnh vật thể' thành toán tử đại số tuyến tính $P_H$."
    },
    "slow_learner_corner": {
      "analogy": "Bóng của bạn đổ trên mặt đất khi có ánh nắng mặt trời chính là một phép chiếu! Buổi trưa nắng đứng bóng, bóng của bạn co lại thành một chấm tròn nhỏ (mất hết thông tin). Buổi chiều nắng xiên, bóng của bạn trải dài, thấy rõ hình dáng đầu, tay và chân.",
      "plain_explanation": "Có vô số mặt phẳng khác nhau để chiếu dữ liệu xuống. Góc chiếu tốt sẽ cho bóng trải rộng; góc chiếu dở sẽ làm bóng bị bẹp rúm lại một đống.",
      "faq": "Có bao nhiêu mặt phẳng chiếu có thể chọn? Trả lời: Vô số! Vì vậy chúng ta cần một thuật toán tối ưu để tự động giải phương trình tìm ra mặt phẳng tốt nhất."
    },
    "key_takeaways": [
      "Giảm chiều được thực hiện thông qua phép chiếu trực giao vào không gian con $H$.",
      "Chất lượng của phép giảm chiều phụ thuộc hoàn toàn vào việc định hướng không gian con $H$."
    ]
  },
  {
    "slide_number": 5,
    "title": "Low-dimensional Representations - Mất Mát Thông Tin & Không Gian Con H_C",
    "category": "Mô hình hóa",
    "slide_image": "assets/slides/pca/slide_5.png",
    "lecturer_voice": "Trong 3 phép chiếu $H_A, H_B, H_C$ trên slide 5, các bạn thấy không gian con $H_C$ đem lại bức ảnh tuyệt vời nhất: ta nhìn thấy rõ thân cốc và chiếc quai cốc đặc trưng! Ngược lại, ở $H_A$ và $H_B$, chiếc cốc bị bẹp dúm hoặc mất hẳn chiếc quai. Tuy nhiên, các bạn phải nhớ nguyên lý cốt lõi: Ảnh chiếu không bao giờ giữ được trọn vẹn 100% chi tiết của không gian 3D. Giảm chiều luôn dẫn đến mất mát thông tin (Loss of information). Chọn phép chiếu tối ưu chính là tìm cách cực tiểu hóa sự mất mát thông tin này!",
    "math_breakdown": {
      "has_math": true,
      "formula_name": "Sai số mất mát thông tin (Information Loss)",
      "original_form": "$\\text{Loss}(H) = \\frac{1}{n} \\sum_{i=1}^n \\|x_i - P_H x_i\\|^2$",
      "method": "Khoảng cách phần dư trực giao (Orthogonal Residual)",
      "steps": [
        {
          "step_num": 1,
          "title": "Phân tích vector thành 2 thành phần trực giao",
          "latex": "x_i = P_H x_i + (x_i - P_H x_i)",
          "explanation": "Điểm dữ liệu gốc được tách thành: Phần nằm trong không gian con chiếu ($P_H x_i$) và phần sai số vuông góc bị mất đi ($(I - P_H) x_i$).",
          "method_used": "Phân rã trực giao Hilbert"
        },
        {
          "step_num": 2,
          "title": "Đẳng thức Pythagore bảo toàn độ dài",
          "latex": "\\|x_i\\|^2 = \\|P_H x_i\\|^2 + \\|x_i - P_H x_i\\|^2",
          "explanation": "Do hai thành phần trên trực giao với nhau, bình phương độ dài gốc bằng tổng hai bình phương độ dài.",
          "method_used": "Định lý Pythagore"
        },
        {
          "step_num": 3,
          "title": "Quy đổi bài toán tối ưu",
          "latex": "\\min_H \\sum_{i=1}^n \\|x_i - P_H x_i\\|^2 \\iff \\max_H \\sum_{i=1}^n \\|P_H x_i\\|^2",
          "explanation": "Vì tổng năng lượng $\\sum \\|x_i\\|^2$ là cố định, muốn cực tiểu hóa phần sai số mất mát thì phải CỰC ĐẠI HÓA PHƯƠNG SAI HÌNH CHIẾU!",
          "method_used": "Bù trừ tổng bình phương hằng số"
        }
      ],
      "significance": "Chứng minh sự tương đương toán học căn bản: Tối thiểu hóa sai số tái tạo $\\equiv$ Tối đa hóa phương sai hình chiếu."
    },
    "slow_learner_corner": {
      "analogy": "Bạn có thanh gỗ dài 1 mét. Bạn cưa làm 2 khúc: Một khúc mang đi đóng bàn (thông tin giữ lại), khúc còn lại vứt vào đống mùn cưa (sai số mất mát). Muốn cái bàn càng to nhất có thể, thì lượng mùn cưa vứt đi phải ít nhất có thể!",
      "plain_explanation": "Đừng hoang mang khi một số tài liệu nói 'PCA cực đại hóa phương sai' còn sách khác lại nói 'PCA cực tiểu hóa sai số bình phương'. Hai câu nói đó chỉ là hai mặt của một đồng xu!",
      "faq": "Làm sao biết được mặt phẳng H_C tốt hơn H_A bằng toán học? Trả lời: Ta đo phương sai (độ tản mát) của các điểm sau khi chiếu. Trên mặt phẳng H_C, các điểm phân tán rộng nhất, phương sai lớn nhất!"
    },
    "key_takeaways": [
      "Giảm chiều luôn gây ra mất mát thông tin (Information Loss).",
      "Không gian con $H_C$ giữ lại cấu trúc nhận diện tốt nhất của dữ liệu.",
      "Tối thiểu hóa sai số tái tạo = Tối đa hóa phương sai hình chiếu."
    ]
  },
  {
    "slide_number": 6,
    "title": "Projections - Bắt Đầu Từ Trường Hợp 1 Chiều Đơn Giản Nhất",
    "category": "Mô hình hóa",
    "slide_image": "assets/slides/pca/slide_6.png",
    "lecturer_voice": "Để giải quyết bài toán lớn, người làm toán luôn đi từ bài toán nhỏ nhất: Giả sử chúng ta muốn hạ số chiều từ $p$ chiều xuống chỉ còn đúng 1 chiều (1D)! Không gian 1 chiều là một đường thẳng đi qua trọng tâm $g$, ký hiệu là $\\text{dim}_v$.",
    "math_breakdown": {
      "has_math": true,
      "formula_name": "Không gian con 1 chiều",
      "original_form": "$\\text{dim}_v = \\{c \\cdot v \\mid c \\in \\mathbb{R}\\}$",
      "method": "Đường thẳng tuyến tính qua gốc tọa độ",
      "steps": [
        {
          "step_num": 1,
          "title": "Phương trình đường thẳng 1 chiều",
          "latex": "\\text{Line}(v) = \\{g + c \\cdot v \\mid c \\in \\mathbb{R}, \\|v\\| = 1\\}",
          "explanation": "Đường thẳng đi qua trọng tâm $g$ và có vector chỉ phương đơn vị $v$.",
          "method_used": "Hình học giải tích không gian"
        }
      ],
      "significance": "Xác lập mô hình 1D làm bước đệm tìm thành phần chính đầu tiên (PC1)."
    },
    "slow_learner_corner": {
      "analogy": "Giống như việc bạn xâu các hạt chuỗi đang bay lơ lửng trong phòng vào một sợi dây thép thẳng duy nhất.",
      "plain_explanation": "Thay vì dùng cả hệ tọa độ Oxy phức tạp, ta chỉ cần chọn ra 1 trục số thẳng đứng hoặc xiên để đánh số thứ tự cho các điểm dữ liệu.",
      "faq": "Tại sao đường thẳng này phải đi qua trọng tâm g? Trả lời: Vì trọng tâm g là điểm cân bằng khối lượng của đám mây. Đường thẳng đi qua tâm sẽ giúp độ lệch trung bình bằng 0, không bị thiên vị lệch về một phía."
    },
    "key_takeaways": [
      "Không gian con 1D được xác định bằng một trục đường thẳng $\\text{dim}_v$.",
      "Đường thẳng đi qua trọng tâm $g$ của đám mây điểm.",
      "Định hướng của trục được điều khiển thông qua vector chỉ phương $v$."
    ]
  },
  {
    "slide_number": 7,
    "title": "Projections - Trực Quan Hóa Đám Mây Điểm 2D",
    "category": "Trực giác hình học",
    "slide_image": "assets/slides/pca/slide_7.png",
    "lecturer_voice": "Slide 7 trực quan hóa đám mây điểm dữ liệu phân bố hình elip xiên trong không gian 2D, với điểm trọng tâm màu đỏ $g$. Đám mây này có xu hướng kéo dài dọc theo một đường chéo. Trực giác mách bảo chúng ta: Một trục chiếu chạy dọc theo đường chéo dài này sẽ giữ được độ tản mát lớn nhất!",
    "math_breakdown": {
      "has_math": false,
      "formula_name": "Minh họa hình học đám mây điểm",
      "method": "Biểu diễn trực quan không gian 2D",
      "steps": [],
      "significance": "Xây dựng trực giác thị giác trước khi đi vào giải tích."
    },
    "slow_learner_corner": {
      "analogy": "Hãy nhìn một quả dưa hấu hình thon dài. Trục dài nhất chạy từ cuống đến rốn quả dưa. Đó chính là hướng mà quả dưa có kích thước lớn nhất!",
      "plain_explanation": "Dữ liệu thực tế thường dạt về một phía vì các biến có tương quan với nhau (ví dụ: người càng cao thì cân nặng thường càng lớn).",
      "faq": "Nếu đám mây tròn vo như quả bóng bàn thì sao? Trả lời: Khi đó phương sai theo mọi hướng đều như nhau, PCA không tìm được hướng nào nổi trội hơn hướng nào!"
    },
    "key_takeaways": [
      "Đám mây dữ liệu thực tế thường có hình dạng elip kéo dài.",
      "Độ nghiêng của elip phản ánh mối tương quan (Correlation) giữa các biến.",
      "Trục chính của elip chính là ứng viên sáng giá nhất cho thành phần chính đầu tiên."
    ]
  },
  {
    "slide_number": 8,
    "title": "Projections - Thao Tác Trục Chiếu Qua Vector v",
    "category": "Mô hình hóa",
    "slide_image": "assets/slides/pca/slide_8.png",
    "lecturer_voice": "Chúng ta điều khiển phương và hướng của trục $\\text{dim}_v$ thông qua một vector chỉ phương $v$. Bằng cách xoay vector $v$, ta xoay trục chiếu quanh trọng tâm $g$ để quét qua mọi góc nhìn có thể có.",
    "math_breakdown": {
      "has_math": true,
      "formula_name": "Vector chỉ phương của trục chiếu",
      "original_form": "$v = [v_1, v_2, \\dots, v_p]^T, \\quad \\|v\\| = 1$",
      "method": "Vector hóa hướng chiếu",
      "steps": [
        {
          "step_num": 1,
          "title": "Chuẩn hóa vector chỉ phương",
          "latex": "\\|v\\|^2 = v^T v = v_1^2 + v_2^2 + \\dots + v_p^2 = 1",
          "explanation": "Vector $v$ chỉ đóng vai trò chỉ phương hướng (Orientation), không đóng vai trò phóng to thu nhỏ độ dài, do đó bắt buộc phải có độ dài đơn vị.",
          "method_used": "Chuẩn hóa L2 (Unit vector constraint)"
        }
      ],
      "significance": "Biến bài toán tìm đường thẳng trong không gian thành bài toán tìm vector đơn vị $v$."
    },
    "slow_learner_corner": {
      "analogy": "Vector $v$ giống như kim la bàn chỉ hướng. Ta chỉ quan tâm mũi kim chỉ hướng Đông Bắc hay Tây Nam, chứ độ dài của chiếc kim không làm thay đổi hướng chỉ.",
      "plain_explanation": "Vector $v$ gồm $p$ con số $[v_1, v_2, \\dots, v_p]$. Mỗi con số $v_j$ cho biết biến thứ $j$ đóng góp bao nhiêu phần trăm vào trục chiếu mới này.",
      "faq": "Tại sao phải ép độ dài vector v bằng 1? Trả lời: Nếu không ép bằng 1, ta có thể gian lận bằng cách nhân đôi vector v để làm phương sai tăng gấp 4 lần mà góc chiếu chẳng thay đổi gì cả!"
    },
    "key_takeaways": [
      "Vector $v$ xác định phương của trục chiếu $\\text{dim}_v$.",
      "Ràng buộc bắt buộc: $\\|v\\| = 1$ để tránh nghiệm vô hạn.",
      "Các thành phần $v_j$ được gọi là hệ số tải trọng (Loadings hoặc Weights)."
    ]
  },
  {
    "slide_number": 9,
    "title": "Projections - Hạ Vuông Góc Các Điểm Xuống Trục Chiếu",
    "category": "Trực giác hình học",
    "slide_image": "assets/slides/pca/slide_9.png",
    "lecturer_voice": "Slide 9 minh họa quá trình chiếu trực giao (Orthogonal Projection): Từ mỗi điểm dữ liệu $x_i$ trong không gian, ta kẻ một đường thẳng vuông góc hạ xuống trục $\\text{dim}_v$. Điểm tiếp xúc trên trục chính là hình chiếu của $x_i$. Chiếu vuông góc là phép chiếu ngắn nhất, giúp khoảng cách từ điểm gốc tới hình chiếu là tối thiểu.",
    "math_breakdown": {
      "has_math": true,
      "formula_name": "Điều kiện trực giao",
      "original_form": "$(x_i - \\hat{x}_i) \\perp v \\iff (x_i - \\hat{x}_i)^T v = 0$",
      "method": "Hình chiếu vuông góc giải tích",
      "steps": [
        {
          "step_num": 1,
          "title": "Đoạn sai số trực giao",
          "latex": "e_i = x_i - \\hat{x}_i",
          "explanation": "Đoạn thẳng nối điểm dữ liệu gốc $x_i$ và hình chiếu $\\hat{x}_i$ trên trục.",
          "method_used": "Đại số vector"
        },
        {
          "step_num": 2,
          "title": "Điều kiện vuông góc góc vuông",
          "latex": "e_i^T v = (x_i - \\hat{x}_i)^T v = 0 \\implies x_i^T v = \\hat{x}_i^T v",
          "explanation": "Đảm bảo rằng khoảng cách sai số $\\|e_i\\|$ đạt giá trị nhỏ nhất có thể.",
          "method_used": "Tích vô hướng bằng 0"
        }
      ],
      "significance": "Thiết lập điều kiện tối thiểu hóa khoảng cách Euclid từ điểm gốc đến đường thẳng chiếu."
    },
    "slow_learner_corner": {
      "analogy": "Bạn thả một quả dọi từ trên cao xuống đất. Quả dọi rơi thẳng đứng vuông góc với mặt đất, tạo ra khoảng cách ngắn nhất từ điểm trên cao xuống sàn.",
      "plain_explanation": "Hình chiếu trực giao chính là vị trí trên trục chiếu nằm gần điểm dữ liệu ban đầu nhất.",
      "faq": "Có thể chiếu xiên được không? Trả lời: Về mặt toán học thì được, nhưng chiếu xiên làm sai lệch khoảng cách và gây mất mát năng lượng không đáng có. Chiếu vuông góc là tối ưu nhất."
    },
    "key_takeaways": [
      "Mỗi cá thể $x_i$ được chiếu vuông góc lên trục $\\text{dim}_v$.",
      "Phép chiếu trực giao đảm bảo sai số tái tạo đạt cực tiểu theo chuẩn Euclid."
    ]
  },
  {
    "slide_number": 10,
    "title": "Vector and Scalar Projections - Tịnh Tiến Gốc Tọa Độ Về Trọng Tâm g",
    "category": "Biến đổi toán học",
    "slide_image": "assets/slides/pca/slide_10.png",
    "lecturer_voice": "Bước quan trọng đầu tiên trong biến đổi toán học: Ta chọn trọng tâm $g$ làm gốc tọa độ mới! Tức là ta thực hiện tịnh tiến dữ liệu (Mean-centering): Lấy mỗi điểm $x_i$ trừ đi vector trung bình $g$. Khi đó, trục chiếu $\\text{dim}_v$ mà ta tìm kiếm bắt buộc phải đi qua gốc tọa độ mới này.",
    "math_breakdown": {
      "has_math": true,
      "formula_name": "Tịnh tiến trung tâm dữ liệu (Mean-Centering)",
      "original_form": "$x_i^{(c)} = x_i - g$",
      "method": "Phép tịnh tiến hệ tọa độ (Translation of Origin)",
      "steps": [
        {
          "step_num": 1,
          "title": "Vector trung bình mẫu",
          "latex": "g = \\frac{1}{n} \\sum_{i=1}^n x_i",
          "explanation": "Tính trung bình cộng của từng cột trong tập dữ liệu.",
          "method_used": "Thống kê mô tả"
        },
        {
          "step_num": 2,
          "title": "Dữ liệu sau khi làm lệch tâm về 0",
          "latex": "\\tilde{x}_i = x_i - g \\implies \\frac{1}{n} \\sum_{i=1}^n \\tilde{x}_i = \\frac{1}{n} \\sum_{i=1}^n (x_i - g) = g - g = 0",
          "explanation": "Sau khi trừ trung bình, trọng tâm của đám mây điểm mới nằm chính xác tại gốc tọa độ $[0, 0, \\dots, 0]^T$.",
          "method_used": "Tính chất tuyến tính của kỳ vọng"
        }
      ],
      "significance": "Đơn giản hóa toàn bộ các công thức toán sau này: Khoảng cách tới trọng tâm trở thành khoảng cách tới gốc tọa độ."
    },
    "slow_learner_corner": {
      "analogy": "Nếu bạn muốn đo xem các bạn học sinh trong lớp cao thấp chênh lệch nhau thế nào, cách dễ nhất là lấy chiều cao của từng bạn trừ đi chiều cao trung bình của cả lớp (ví dụ 1m65). Ai 1m70 sẽ thành +5cm, ai 1m60 thành -5cm. Điểm 0 lúc này chính là mức chuẩn trung bình!",
      "plain_explanation": "Trừ trung bình không làm thay đổi hình dáng hay khoảng cách tương đối giữa các điểm, nó chỉ dịch chuyển toàn bộ đám mây về đặt tâm ngay giữa gốc tọa độ (0,0).",
      "faq": "Nếu quên trừ trung bình thì sao? Trả lời: Thành phần chính đầu tiên sẽ bị kéo lệch về phía trọng tâm dữ liệu thay vì hướng theo độ biến thiên lớn nhất của dữ liệu, kết quả PCA sẽ bị sai hoàn toàn!"
    },
    "key_takeaways": [
      "Bắt buộc phải chuẩn hóa Mean-Centering trước khi áp dụng PCA.",
      "Trọng tâm sau khi tịnh tiến trở thành gốc tọa độ $\\mathbf{0}$.",
      "Trục chiếu tối ưu đi qua gốc tọa độ $\\mathbf{0}$."
    ]
  },
  {
    "slide_number": 11,
    "title": "Vector and Scalar Projections - Hình Chiếu Vector vs Hình Chiếu Vô Hướng",
    "category": "Biến đổi toán học",
    "slide_image": "assets/slides/pca/slide_11.png",
    "lecturer_voice": "Slide 11 phân biệt rõ hai khái niệm nền tảng trong đại số tuyến tính: Hình chiếu vector (Vector projection) và Hình chiếu vô hướng (Scalar projection). Hình chiếu vector $\\hat{x}_i$ là một vector nằm trong không gian $p$ chiều. Nhưng chúng ta đang muốn hạ số chiều xuống 1 chiều, nên cái chúng ta thực sự cần là tọa độ số $z_i$ dọc theo trục chiếu! Tọa độ số này được gọi là Hình chiếu vô hướng hay Điểm số thành phần chính (Principal Component Score).",
    "math_breakdown": {
      "has_math": true,
      "formula_name": "Công thức hình chiếu vô hướng và hình chiếu vector",
      "original_form": "$\\hat{x}_i = \\frac{v^T x_i}{v^T v} v, \\quad z_i = \\frac{v^T x_i}{\\|v\\|}$",
      "method": "Đại số tích vô hướng (Dot Product)",
      "steps": [
        {
          "step_num": 1,
          "title": "Công thức tích vô hướng hình học",
          "latex": "v^T x_i = \\|v\\| \\cdot \\|x_i\\| \\cdot \\cos(\\theta)",
          "explanation": "Tích vô hướng phản ánh độ dài bóng chiếu của $x_i$ lên phương của $v$ nhân với độ dài của $v$.",
          "method_used": "Định nghĩa tích vô hướng Euclid"
        },
        {
          "step_num": 2,
          "title": "Hình chiếu vô hướng (Tọa độ điểm z_i)",
          "latex": "z_i = \\|x_i\\| \\cos(\\theta) = \\frac{v^T x_i}{\\|v\\|}",
          "explanation": "Khi ta chọn vector $v$ có độ dài đơn vị $(\\|v\\| = 1)$, công thức rút gọn tuyệt đẹp thành: $z_i = v^T x_i = x_i^T v$.",
          "method_used": "Chuẩn hóa vector đơn vị"
        },
        {
          "step_num": 3,
          "title": "Hình chiếu vector (Tọa độ trong không gian gốc)",
          "latex": "\\hat{x}_i = z_i \\cdot \\frac{v}{\\|v\\|} = (v^T x_i) v = (v v^T) x_i",
          "explanation": "Là một vector trong không gian $\\mathbb{R}^p$, thu được bằng cách nhân tọa độ vô hướng $z_i$ với vector đơn vị $v$.",
          "method_used": "Ma trận chiếu hạng 1 $P = v v^T$"
        }
      ],
      "significance": "Biến đổi dữ liệu $p$ chiều $x_i$ thành con số 1 chiều duy nhất $z_i = v^T x_i$ thông qua phép nhân ma trận đơn giản."
    },
    "slow_learner_corner": {
      "analogy": "Tưởng tượng bờ biển là một trục thẳng. Một hòn đảo ngoài khơi có vị trí 2D (Kinh độ, Vĩ độ). Ta chiếu vuông góc hòn đảo vào bờ biển. Điểm mốc trên bờ biển ghi 'Cột cây số 42' chính là hình chiếu vô hướng (chỉ 1 con số 42). Còn vị trí GPS của cột cây số đó chính là hình chiếu vector (vẫn gồm 2 tọa độ).",
      "plain_explanation": "Hình chiếu vô hướng $z_i$ chính là giá trị của biến mới sau khi nén số chiều. Nó chỉ là một con số thực duy nhất!",
      "faq": "Tại sao lại chọn z_i thay vì $\\hat{x}_i$? Trả lời: Vì mục tiêu của ta là giảm chiều! Ta muốn từ p con số ban đầu chỉ còn 1 con số z_i để tính toán gọn nhẹ."
    },
    "key_takeaways": [
      "Hình chiếu vô hướng: $z_i = v^T x_i$ (khi $\\|v\\| = 1$).",
      "$z_i$ chính là tọa độ của điểm trên trục thành phần chính (PC Score).",
      "Hình chiếu vector: $\\hat{x}_i = (v v^T) x_i$ là điểm xấp xỉ trong không gian $p$ chiều."
    ]
  },
  {
    "slide_number": 12,
    "title": "Projected Inertia - Quán Tính Toàn Cục & Bảo Toàn Khoảng Cách",
    "category": "Biến đổi toán học",
    "slide_image": "assets/slides/pca/slide_12.png",
    "lecturer_voice": "Bây giờ chúng ta bước vào định nghĩa toán học cốt lõi: Thế nào là 'góc chụp ảnh đẹp nhất'? Về mặt thống kê và hình học, một góc chụp đẹp là một không gian con mà khoảng cách giữa mọi cặp điểm sau khi chiếu xấp xỉ gần nhất với khoảng cách giữa chúng trong không gian gốc! Tổng bình phương khoảng cách giữa mọi cặp điểm được gọi là Độ tản mát toàn cục (Overall Dispersion).",
    "math_breakdown": {
      "has_math": true,
      "formula_name": "Độ tản mát toàn cục (Overall Dispersion)",
      "original_form": "$\\sum_{i=1}^n \\sum_{l=1}^n d^2(i, l) \\approx \\sum_{i=1}^n \\sum_{l=1}^n d_H^2(i, l)$",
      "method": "Bảo toàn khoảng cách đa chiều (Multidimensional Distance Preservation)",
      "steps": [
        {
          "step_num": 1,
          "title": "Tổng bình phương khoảng cách cặp",
          "latex": "D_{\\text{tot}} = \\sum_{i=1}^n \\sum_{l=1}^n \\|x_i - x_l\\|^2",
          "explanation": "Đo lường mức độ phân tán tổng thể của các cá thể đối với nhau trong không gian gốc.",
          "method_used": "Ma trận khoảng cách Euclid"
        },
        {
          "step_num": 2,
          "title": "Mục tiêu bảo toàn trên không gian con H",
          "latex": "\\min_H \\sum_{i=1}^n \\sum_{l=1}^n \\left( \\|x_i - x_l\\|^2 - \\|P_H x_i - P_H x_l\\|^2 \\right)",
          "explanation": "Tìm không gian con $H$ sao cho khoảng cách sau khi chiếu bị hao hụt ít nhất.",
          "method_used": "Tối ưu hóa bảo toàn khoảng cách"
        }
      ],
      "significance": "Thiết lập tiêu chuẩn khách quan cho việc lựa chọn không gian chiếu tối ưu."
    },
    "slow_learner_corner": {
      "analogy": "Nếu bạn có một nhóm bạn đứng cách xa nhau: An cách Bình 5m, Bình cách Cường 10m. Bạn chụp ảnh họ sao cho trên ảnh, khoảng cách giữa An, Bình và Cường vẫn giữ được tỷ lệ đó, không bị nhìn như đang đứng dẫm lên chân nhau.",
      "plain_explanation": "Nếu sau khi chiếu mà hai điểm vốn ở rất xa nhau lại bị trùng khít lên nhau, tức là phép chiếu đó rất tồi. Phép chiếu tốt phải giữ cho các điểm tách bạch như vị trí thật của chúng.",
      "faq": "Khoảng cách sau khi chiếu có bao giờ lớn hơn khoảng cách gốc không? Trả lời: Không bao giờ! Do chiếu vuông góc, khoảng cách sau khi chiếu luôn nhỏ hơn hoặc bằng khoảng cách gốc."
    },
    "key_takeaways": [
      "Mục tiêu: Bảo toàn tối đa khoảng cách giữa mọi cặp điểm.",
      "Độ tản mát toàn cục đo bằng tổng bình phương khoảng cách giữa mọi cặp điểm.",
      "Không gian chiếu tối ưu hạn chế tối đa việc các điểm bị chồng lấn lên nhau."
    ]
  },
  {
    "slide_number": 13,
    "title": "Projected Inertia - Định Lý Huygens & Quán Tính Đám Mây",
    "category": "Chứng minh định lý",
    "slide_image": "assets/slides/pca/slide_13.png",
    "lecturer_voice": "Slide 13 chứa đựng một định lý toán học cực kỳ đẹp mắt, đó là Định lý Huygens về mô-men quán tính (Huygens' Theorem of Inertia). Thay vì phải tính tổng khoảng cách giữa tất cả $n^2$ cặp điểm (rất tốn kém về mặt tính toán), định lý chỉ ra rằng: Tổng bình phương khoảng cách giữa mọi cặp điểm chính bằng đúng $2n$ lần tổng bình phương khoảng cách từ các điểm tới trọng tâm $g$! Do đó, việc bảo toàn khoảng cách cặp tương đương với Cực đại hóa Quán tính Chiếu (Projected Inertia).",
    "math_breakdown": {
      "has_math": true,
      "formula_name": "Định lý Huygens về quán tính (Huygens' Inertia Decomposition)",
      "original_form": "$\\sum_{i=1}^n \\sum_{l=1}^n d^2(i, l) = 2n \\sum_{i=1}^n d^2(i, g) = 2n^2 \\cdot \\text{Inertia}$",
      "method": "Khai triển đại số & Triệt tiêu số hạng chéo",
      "steps": [
        {
          "step_num": 1,
          "title": "Khai triển khoảng cách qua trọng tâm g",
          "latex": "\\|x_i - x_l\\|^2 = \\|(x_i - g) - (x_l - g)\\|^2 = \\|x_i - g\\|^2 + \\|x_l - g\\|^2 - 2(x_i - g)^T(x_l - g)",
          "explanation": "Chèn điểm trọng tâm $g$ vào giữa hiệu hai vector $x_i$ và $x_l$.",
          "method_used": "Khai triển bình phương độ dài Euclid"
        },
        {
          "step_num": 2,
          "title": "Lấy tổng kép trên mọi i và l",
          "latex": "\\sum_{i=1}^n \\sum_{l=1}^n \\|x_i - x_l\\|^2 = n \\sum_{i=1}^n \\|x_i - g\\|^2 + n \\sum_{l=1}^n \\|x_l - g\\|^2 - 2 \\sum_{i=1}^n (x_i - g)^T \\sum_{l=1}^n (x_l - g)",
          "explanation": "Tách tổng kép thành các tổng đơn rẽ nhánh theo chỉ số $i$ và $l$.",
          "method_used": "Tính chất giao hoán của phép lấy tổng"
        },
        {
          "step_num": 3,
          "title": "Triệt tiêu số hạng tích chéo",
          "latex": "\\sum_{l=1}^n (x_l - g) = \\sum_{l=1}^n x_l - n g = n g - n g = \\mathbf{0}",
          "explanation": "Do định nghĩa trọng tâm, tổng độ lệch quanh trọng tâm luôn bằng vector 0! Số hạng thứ 3 triệt tiêu hoàn toàn.",
          "method_used": "Tính chất căn bản của trọng tâm"
        },
        {
          "step_num": 4,
          "title": "Kết luận định lý Huygens",
          "latex": "\\sum_{i=1}^n \\sum_{l=1}^n d^2(i, l) = 2n \\sum_{i=1}^n d^2(i, g) = 2n^2 \\left( \\frac{1}{n} \\sum_{i=1}^n d^2(i, g) \\right) = 2n^2 \\cdot \\text{Inertia}",
          "explanation": "Quán tính (Inertia) được định nghĩa là trung bình bình phương khoảng cách từ các điểm tới trọng tâm: $\\text{Inertia} = \\frac{1}{n} \\sum_{i=1}^n d^2(i, g)$.",
          "method_used": "Đồng nhất thức toán học"
        }
      ],
      "significance": "Giảm độ phức tạp từ $O(n^2)$ cặp điểm xuống $O(n)$ khoảng cách tới trọng tâm, mở đường cho bài toán tối ưu giải tích."
    },
    "slow_learner_corner": {
      "analogy": "Muốn biết cả lớp ngồi tản mát ra sao, thay vì bạn phải lấy thước đo khoảng cách giữa từng bạn với tất cả các bạn còn lại (hàng trăm phép đo), bạn chỉ cần đặt một cây cọc ở giữa phòng (trọng tâm) rồi đo khoảng cách từ mỗi bạn tới cây cọc đó!",
      "plain_explanation": "Định lý Huygens chứng minh rằng hai cách đo này hoàn toàn tỷ lệ thuận với nhau. Càng tản mát xa trọng tâm thì khoảng cách giữa các cá thể với nhau càng lớn.",
      "faq": "Khái niệm Inertia (Quán tính) có giống môn Vật lý không? Trả lời: Hoàn toàn giống! Trong cơ học, mô-men quán tính là độ phân bố khối lượng quanh trục quay. Trong thống kê, quán tính chính là tổng phương sai của dữ liệu quanh trọng tâm."
    },
    "key_takeaways": [
      "Định lý Huygens: $\\sum_{i, l} d^2(i, l) = 2n \\sum_i d^2(i, g) = 2n^2 \\text{Inertia}$.",
      "Độ phân tán giữa các cặp điểm tương đương với độ phân tán quanh trọng tâm.",
      "Tối ưu hóa khoảng cách $\\equiv$ Cực đại hóa Quán tính chiếu: $\\max_H \\frac{1}{n} \\sum_{i=1}^n d_H^2(i, g)$."
    ]
  },
  {
    "slide_number": 14,
    "title": "Projected Inertia - Chuyển Đổi Về Bài Toán Tối Ưu Có Ràng Buộc",
    "category": "Biến đổi toán học",
    "slide_image": "assets/slides/pca/slide_14.png",
    "lecturer_voice": "Trong trường hợp không gian 1 chiều $H = \\text{span}(v)$, quán tính chiếu $I_H$ chính là trung bình bình phương của các hình chiếu vô hướng $z_i = x_i^T v$. Bài toán tối ưu của chúng ta được phát biểu gọn gàng thành: Tìm vector chỉ phương $v$ để tối đa hóa $\\frac{1}{n} \\sum (x_i^T v)^2$ với ràng buộc vector $v$ phải có độ dài đơn vị ($v^T v = 1$).",
    "math_breakdown": {
      "has_math": true,
      "formula_name": "Bài toán tối ưu hóa quán tính chiếu 1 chiều",
      "original_form": "$\\max_v \\left\\{ \\frac{1}{n} \\sum_{i=1}^n (x_i^T v)^2 \\right\\} \\quad \\text{s.t.} \\quad v^T v = 1$",
      "method": "Quy hoạch toán học có ràng buộc đẳng thức",
      "steps": [
        {
          "step_num": 1,
          "title": "Khai triển quán tính chiếu 1D",
          "latex": "I_H = \\frac{1}{n} \\sum_{i=1}^n d_H^2(i, g) = \\frac{1}{n} \\sum_{i=1}^n (x_i^T v)^2 = \\frac{1}{n} \\sum_{i=1}^n z_i^2",
          "explanation": "Vì dữ liệu đã được trừ trung bình ($g=0$), khoảng cách từ hình chiếu tới trọng tâm chính là trị tuyệt đối của tọa độ $|z_i|$.",
          "method_used": "Hình học giải tích"
        },
        {
          "step_num": 2,
          "title": "Tại sao bắt buộc phải có ràng buộc v^T v = 1?",
          "latex": "\\text{Nếu } v \\to \\infty \\implies (x_i^T v)^2 \\to \\infty",
          "explanation": "Nếu không có ràng buộc $\\|v\\|=1$, hàm mục tiêu sẽ không bị chặn trên và bài toán sẽ vô nghiệm (tiến tới vô cùng).",
          "method_used": "Phân tích điều kiện khả vi"
        }
      ],
      "significance": "Chính thức hóa mục tiêu của PCA thành một bài toán tối ưu giải tích có ràng buộc."
    },
    "slow_learner_corner": {
      "analogy": "Giống như cuộc thi nhảy xa. Vận động viên phải đứng từ vạch xuất phát cố định (ràng buộc $\\|v\\|=1$) thì mới đo được ai nhảy xa nhất. Nếu ai thích đứng đâu thì đứng, họ sẽ chạy thẳng tới đích rồi tuyên bố thắng cuộc!",
      "plain_explanation": "Ràng buộc $\\|v\\|=1$ giữ cho thước đo có độ dài chuẩn là 1 mét. Chúng ta chỉ quay cái thước để xem hướng nào đo được độ phân tán dài nhất.",
      "faq": "Ràng buộc v^T v = 1 có làm mất đi nghiệm tổng quát không? Trả lời: Hoàn toàn không, vì ta chỉ cần tìm hướng của đường thẳng, mà hướng của đường thẳng được đại diện trọn vẹn bởi vector đơn vị."
    },
    "key_takeaways": [
      "Quán tính chiếu 1D là phương sai của các điểm chiếu: $I_H = \\frac{1}{n} \\sum z_i^2$.",
      "Hàm mục tiêu: $\\max_v \\frac{1}{n} \\sum (x_i^T v)^2$.",
      "Ràng buộc đẳng thức: $v^T v = 1$."
    ]
  },
  {
    "slide_number": 15,
    "title": "Maximization Problem - Dạng Toàn Phương & Ma Trận Hiệp Phương Sai S",
    "category": "Biến đổi toán học",
    "slide_image": "assets/slides/pca/slide_15.png",
    "lecturer_voice": "Chào các bạn! Slide 15 chính là cây cầu kỳ diệu bắc qua hai bờ kiến thức: Một bên là bài toán thống kê thực nghiệm (tìm phương sai lớn nhất của các hình chiếu), một bên là thế giới đại số ma trận kinh điển (dạng toàn phương và ma trận hiệp phương sai). Tôi muốn các bạn quan sát thật kỹ từng ký hiệu: Đừng xem ma trận là những con số vô hồn; mỗi hàng của ma trận dữ liệu X là một con người bằng xương bằng thịt, và vector z = Xv chính là thước đo tổng hợp chấm điểm cho từng người đó. Chúng ta sẽ cùng nhau bóc tách từng phép nhân, từng phép chuyển vị để thấy vì sao tổng bình phương quen thuộc lại biến hình thành biểu thức thanh lịch v^T S v!",
    "math_breakdown": {
      "has_math": true,
      "formula_name": "Thiết lập Dạng toàn phương (Quadratic Form) & Ma trận Hiệp phương sai S",
      "original_form": "$I_H = \\frac{1}{n} z^T z = v^T \\left( \\frac{1}{n} X^T X \\right) v = v^T S v$",
      "method": "Biến đổi đại số tuyến tính ma trận - Vector hóa tổng bình phương",
      "steps": [
        {
          "step_num": 1,
          "title": "Tọa độ hình chiếu của từng điểm dữ liệu lên trục v",
          "latex": "z_i = \\langle x_i, v \\rangle = x_i^T v = x_{i1} v_1 + x_{i2} v_2 + \\dots + x_{ip} v_p \\in \\mathbb{R}",
          "explanation": "Khi chiếu vector quan sát $x_i$ (gồm $p$ thuộc tính) lên trục chỉ phương đơn vị $v$, tọa độ của hình chiếu trên trục đó là một con số thực vô hướng $z_i$, được tính bằng tích vô hướng $x_i^T v$.",
          "method_used": "Phép chiếu vô hướng (Scalar Projection)"
        },
        {
          "step_num": 2,
          "title": "Gộp tất cả n tọa độ hình chiếu thành vector cột z",
          "latex": "z = \\begin{bmatrix} z_1 \\\\ z_2 \\\\ \\vdots \\\\ z_n \\end{bmatrix} = \\begin{bmatrix} x_1^T v \\\\ x_2^T v \\\\ \\vdots \\\\ x_n^T v \\end{bmatrix} = \\begin{bmatrix} x_1^T \\\\ x_2^T \\\\ \\vdots \\\\ x_n^T \\end{bmatrix} v = X v \\in \\mathbb{R}^n",
          "explanation": "Thay vì tính riêng lẻ $n$ lần cho $n$ mẫu, ta ghép $n$ vector hàng $x_i^T$ lại để tạo thành đúng ma trận dữ liệu $X$ kích thước $n \\times p$. Phép nhân ma trận $X v$ đồng thời sinh ra toàn bộ vector điểm số $z$.",
          "method_used": "Vector hóa ma trận (Matrix Vectorization)"
        },
        {
          "step_num": 3,
          "title": "Biến đổi tổng bình phương thành tích vô hướng z^T z",
          "latex": "\\sum_{i=1}^n z_i^2 = z_1^2 + z_2^2 + \\dots + z_n^2 = \\begin{bmatrix} z_1 & z_2 & \\dots & z_n \\end{bmatrix} \\begin{bmatrix} z_1 \\\\ z_2 \\\\ \\vdots \\\\ z_n \\end{bmatrix} = z^T z",
          "explanation": "Tổng các bình phương của một vector luôn tương đương với tích của vector chuyển vị nhân với chính nó ($z^T z$). Đây là phép biến đổi cốt lõi giúp chuyển từ ký hiệu tổng Sigma rời rạc sang đại số tuyến tính.",
          "method_used": "Biểu diễn độ dài chuẩn Euclidean qua tích vô hướng"
        },
        {
          "step_num": 4,
          "title": "Thay z = Xv và áp dụng tính chất chuyển vị của tích ma trận",
          "latex": "z^T z = (X v)^T (X v) = (v^T X^T) (X v) = v^T (X^T X) v",
          "explanation": "Quy tắc vàng của đại số tuyến tính: Khi chuyển vị một tích $(A B)^T$, thứ tự các ma trận bị đảo ngược: $(A B)^T = B^T A^T$. Áp dụng vào đây: $(X v)^T = v^T X^T$. Do phép nhân ma trận có tính kết hợp, ta nhóm $X^T$ và $X$ lại với nhau ở giữa.",
          "method_used": "Định lý chuyển vị ma trận $(AB)^T = B^T A^T$"
        },
        {
          "step_num": 5,
          "title": "Xuất hiện ma trận hiệp phương sai mẫu S cấp p x p",
          "latex": "I_H = \\frac{1}{n} \\sum_{i=1}^n z_i^2 = \\frac{1}{n} z^T z = v^T \\left( \\frac{1}{n} X^T X \\right) v = v^T S v \\quad \\text{với } S \\triangleq \\frac{1}{n} X^T X",
          "explanation": "Vì dữ liệu đã được trừ trung bình toàn cục (Mean-centered, $\\sum x_i = 0$), ma trận $S = \\frac{1}{n} X^T X$ chính là ma trận hiệp phương sai mẫu (Sample Covariance Matrix) kích thước $p \\times p$. Biểu thức $v^T S v$ được gọi là một 'Dạng toàn phương' (Quadratic Form).",
          "method_used": "Định nghĩa ma trận hiệp phương sai & Dạng toàn phương"
        },
        {
          "step_num": 6,
          "title": "Chứng minh 2 tính chất vàng của ma trận S: Đối xứng và Nửa xác định dương",
          "latex": "S^T = \\left( \\frac{1}{n} X^T X \\right)^T = \\frac{1}{n} X^T (X^T)^T = \\frac{1}{n} X^T X = S \\quad \\text{và} \\quad v^T S v = \\frac{1}{n} \\|Xv\\|^2 \\ge 0 \\quad (\\forall v)",
          "explanation": "1. Tính đối xứng ($S = S^T$): Ma trận chuyển vị bằng chính nó, đảm bảo mọi trị riêng đều là số thực.\n2. Tính nửa xác định dương ($v^T S v \\ge 0$): Phương sai không bao giờ âm, đảm bảo bài toán tối ưu luôn có nghiệm thực hữu hạn.",
          "method_used": "Tính chất cấu trúc ma trận đối xứng thực"
        }
      ],
      "significance": "Quy đổi toàn bộ tập dữ liệu khổng lồ $n \\times p$ (có thể hàng triệu dòng) về duy nhất một ma trận hiệp phương sai $S$ vuông đối xứng kích thước $p \\times p$ nhỏ gọn. Mọi phép toán tối ưu sau đó chỉ diễn ra trên ma trận $p \\times p$ này."
    },
    "slow_learner_corner": {
      "analogy": "Hãy tưởng tượng bạn quản lý một siêu thị có 1.000.000 khách hàng ($n = 1.000.000$), mỗi khách hàng được ghi nhận 4 thuộc tính ($p = 4$): Tuổi, Thu nhập, Chi tiêu, Số lần ghé thăm. Thay vì mỗi lần thử một góc chiếu bạn phải lật qua 1 triệu tờ phiếu thu để cộng bình phương, bạn chỉ cần tính toán trước một chiếc bảng nhỏ 4x4 (ma trận $S$). Chiếc bảng 4x4 này nắm giữ toàn bộ bí mật về sự biến thiên và tương quan giữa 4 thuộc tính. Khi muốn biết phương sai ở góc chiếu $v$ nào, bạn chỉ việc kẹp vector $v$ vào hai bên chiếc bảng đó ($v^T S v$) là ra ngay đáp án trong một cái chớp mắt!",
      "plain_explanation": "Dạng toàn phương $v^T S v$ là gì mà nghe trừu tượng thế? Bản chất nó chỉ là một cỗ máy nhận vào một hướng đi $v$ (chiếc kim la bàn chỉ hướng) và trả về một con số duy nhất: 'Nếu bạn nhìn dữ liệu theo hướng kim la bàn này, dữ liệu sẽ trải rộng ra bao nhiêu?'. Ta muốn tìm hướng kim la bàn nào làm cho dữ liệu trải rộng nhất (phương sai cực đại) để không ai bị đè bóng lên nhau.",
      "faq": "Tại sao lại có điều kiện dữ liệu phải được làm lệch tâm (Mean-Centering) trước? Trả lời: Nếu dữ liệu chưa trừ trung bình, $X^T X$ không phải là hiệp phương sai mà là tổng bình phương thô (chứa cả khoảng cách từ gốc tọa độ tới đám mây). Khi đó PCA sẽ tìm hướng chỉ thẳng vào trung tâm đám mây thay vì hướng trải rộng của đám mây!"
    },
    "key_takeaways": [
      "Tọa độ hình chiếu đồng thời: $z = X v$.",
      "Phương sai mẫu của hình chiếu là một dạng toàn phương: $I_H = v^T S v$.",
      "Ma trận hiệp phương sai $S = \\frac{1}{n} X^T X$ đối xứng ($S = S^T$) và nửa xác định dương ($S \\succeq 0$).",
      "Giảm độ phức tạp tính toán: Từ dữ liệu $n \\times p$ rút gọn về ma trận $p \\times p$."
    ]
  },
  {
    "slide_number": 16,
    "title": "Maximization Problem - Giải Bằng Nhân Tử Lagrange & Bài Toán Trị Riêng",
    "category": "Chứng minh định lý",
    "slide_image": "assets/slides/pca/slide_16.png",
    "lecturer_voice": "Chào các bạn! Đây là slide trung tâm của toàn bộ bài giảng PCA. Rất nhiều sinh viên sợ hãi khi nghe tới cụm từ 'Nhân tử Lagrange' hay 'Đạo hàm ma trận'. Hôm nay tôi cam đoan với các bạn: Từng bước biến đổi ở đây đều sáng tỏ như ban ngày. Chúng ta muốn tối đa hóa $v^T S v$, nhưng nếu không giữ vector $v$ lại thì ta chỉ cần kéo $v$ dài vô tận là phương sai bùng nổ vô tận! Vì vậy ta phải buộc $v$ có độ dài chuẩn bằng 1 ($v^T v = 1$). Nhân tử Lagrange chính là sợi dây giữ chiếc kim $v$ trên mặt cầu đơn vị. Hãy cùng tôi đạo hàm từng bước để nhìn thấy phương trình $Sv = \\lambda v$ xuất hiện một cách tự nhiên và tất yếu!",
    "math_breakdown": {
      "has_math": true,
      "formula_name": "Tối ưu hóa Lagrange có ràng buộc & Dẫn xuất Phương trình Trị riêng",
      "original_form": "$\\max_v v^T S v \\quad \\text{s.t.} \\quad v^T v = 1 \\implies \\mathcal{L}(v, \\lambda) = v^T S v - \\lambda(v^T v - 1) \\implies S v = \\lambda v$",
      "method": "Phương pháp Nhân tử Lagrange & Vi tích phân Ma trận (Matrix Calculus)",
      "steps": [
        {
          "step_num": 1,
          "title": "Phát biểu bài toán tối ưu hóa có điều kiện ràng buộc",
          "latex": "\\max_{v \\in \\mathbb{R}^p} \\left( v^T S v \\right) \\quad \\text{thỏa mãn điều kiện} \\quad v^T v = \\|v\\|^2 = \\sum_{j=1}^p v_j^2 = 1",
          "explanation": "Ràng buộc $v^T v = 1$ là bắt buộc để cố định độ dài của vector chỉ phương. Nếu không có ràng buộc này, ta chỉ cần nhân đôi $v$ thì phương sai $v^T S v$ tăng lên gấp 4 lần một cách vô nghĩa.",
          "method_used": "Mô hình hóa tối ưu ràng buộc đẳng thức"
        },
        {
          "step_num": 2,
          "title": "Thiết lập hàm mục tiêu Lagrange",
          "latex": "\\mathcal{L}(v, \\lambda) = v^T S v - \\lambda (v^T v - 1)",
          "explanation": "Phương pháp Lagrange chuyển bài toán tối ưu có ràng buộc thành bài toán tối ưu không ràng buộc trên không gian mở rộng với nhân tử Lagrange $\\lambda \\in \\mathbb{R}$.",
          "method_used": "Hàm Lagrange (Lagrangian Function)"
        },
        {
          "step_num": 3,
          "title": "Lấy đạo hàm ma trận của từng số hạng theo vector v",
          "latex": "\\nabla_v (v^T S v) = (S + S^T) v \\quad \\text{và} \\quad \\nabla_v (\\lambda v^T v) = 2 \\lambda v",
          "explanation": "Quy tắc vi phân ma trận chuẩn: Đạo hàm của dạng toàn phương $v^T A v$ theo vector $v$ luôn là $(A + A^T)v$. Do ma trận hiệp phương sai $S$ đối xứng ($S = S^T$), ta có $S + S^T = 2S$. Đạo hàm của $v^T v = v^T I v$ chính là $2v$.",
          "method_used": "Quy tắc đạo hàm dạng toàn phương đối xứng"
        },
        {
          "step_num": 4,
          "title": "Điều kiện cần cực trị bậc nhất (First-Order Necessary Condition)",
          "latex": "\\nabla_v \\mathcal{L}(v, \\lambda) = 2 S v - 2 \\lambda v = \\mathbf{0} \\iff 2Sv = 2\\lambda v \\iff S v = \\lambda v",
          "explanation": "Triệt tiêu số 2 ở cả hai vế, phương trình vi phân biến thành một phương trình đại số tuyến tính kinh điển: $S v = \\lambda v$! Đây chính là ĐỊNH NGHĨA chuẩn mực của Bài toán Trị riêng - Vector riêng trong sách giáo khoa đại số tuyến tính.",
          "method_used": "Giải điều kiện dừng Euler-Lagrange"
        },
        {
          "step_num": 5,
          "title": "Thay thế nghiệm vào hàm mục tiêu để tìm giá trị phương sai cực đại",
          "latex": "I_H = v^T S v = v^T (S v) = v^T (\\lambda v) = \\lambda (v^T v) = \\lambda \\cdot 1 = \\lambda",
          "explanation": "Một kết quả đẹp kỳ diệu: Phương sai của dữ liệu khi chiếu lên vector riêng $v$ chính bằng đúng giá trị trị riêng $\\lambda$ tương ứng! Do đó, muốn phương sai đạt giá trị cực đại lớn nhất, ta bắt buộc phải chọn trị riêng lớn nhất, ký hiệu là $\\lambda_1$.",
          "method_used": "Đánh giá giá trị tối ưu toàn cục"
        }
      ],
      "significance": "Chuyển hóa hoàn toàn một bài toán giải tích cực trị có ràng buộc phức tạp thành một bài toán tìm Trị riêng và Vector riêng thuần túy đại số, vốn đã có các giải thuật số học cực mạnh giải trong mili-giây."
    },
    "slow_learner_corner": {
      "analogy": "Bạn đang đứng trên một quả đồi hình elip dốc ngược (được định hình bởi $v^T S v$). Bạn muốn trèo lên điểm cao nhất. Nhưng bạn bị xích vào một chiếc cọc ở gốc tọa độ bằng một sợi dây dài đúng 1 mét ($v^T v = 1$). Bạn đi vòng quanh trên đường tròn bán kính 1m đó. Đâu là điểm cao nhất bạn có thể với tới? Điểm cao nhất đó chính là vị trí của vector riêng $v_1$, và độ cao của điểm đó so với mặt đất chính là trị riêng $\\lambda_1$!",
      "plain_explanation": "Đừng lo lắng nếu bạn quên cách đạo hàm ma trận. Điều cốt lõi bạn cần ghi nhớ trong đầu là: Bất kỳ khi nào bạn cần tìm hướng chiếu tốt nhất cho ma trận hiệp phương sai S, bạn chỉ cần gọi một lệnh trong thư viện lập trình: `eigenvalues, eigenvectors = np.linalg.eigh(S)`. Các vector riêng là các hướng trục xoay, còn các trị riêng chính là độ dài phương sai trên các hướng đó. Trị riêng to nhất = Hướng giữ nhiều thông tin nhất!",
      "faq": "Tại sao lại dùng $\\lambda(v^T v - 1)$ mà không dùng $\\lambda(1 - v^T v)$? Trả lời: Cả hai cách viết đều hoàn toàn tương đương! Khi đạo hàm cho bằng 0, dấu âm dương của $\\lambda$ sẽ tự động điều chỉnh tương ứng, nghiệm vector $v$ tìm được là duy nhất."
    },
    "key_takeaways": [
      "Hàm Lagrange: $\\mathcal{L}(v, \\lambda) = v^T S v - \\lambda(v^T v - 1)$.",
      "Đạo hàm cho bằng 0 dẫn tới phương trình trị riêng: $S v = \\lambda v$.",
      "Phương sai của hình chiếu bằng chính trị riêng: $\\text{Var}(z) = \\lambda$.",
      "Thành phần chính thứ nhất (PC1) là vector riêng ứng với trị riêng lớn nhất $\\lambda_1$."
    ]
  },
  {
    "slide_number": 17,
    "title": "Eigenvectors of S - Hệ Thống Trị Riêng & Vector Riêng Của Ma Trận S",
    "category": "Biến đổi toán học",
    "slide_image": "assets/slides/pca/slide_17.png",
    "lecturer_voice": "Chào các bạn! Sang Slide 17, chúng ta mở rộng từ một vector riêng đầu tiên $v_1$ sang toàn bộ hệ thống $p$ vector riêng $v_1, v_2, \\dots, v_p$ của ma trận $S$. Đại số tuyến tính có một định lý lừng danh gọi là 'Định lý phổ ma trận đối xứng thực': Một ma trận đối xứng thực luôn luôn có đủ $p$ vector riêng vuông góc từng đôi một! Hãy cùng tôi quan sát cách ghép $p$ vector này thành một ma trận trực giao $V$, và cách chiếu toàn bộ dữ liệu qua ma trận điểm số $Z = X V$.",
    "math_breakdown": {
      "has_math": true,
      "formula_name": "Hệ thống Trực chuẩn & Ma trận Điểm số Thành phần chính Z",
      "original_form": "$S V = V \\Lambda \\quad \\text{và} \\quad Z = X V$",
      "method": "Phân tích phổ ma trận đối xứng (Spectral Theorem for Symmetric Matrices)",
      "steps": [
        {
          "step_num": 1,
          "title": "Hệ thống p vector riêng trực chuẩn (Orthonormal Basis)",
          "latex": "V = \\begin{bmatrix} v_1 & v_2 & \\dots & v_p \\end{bmatrix} \\in \\mathbb{R}^{p \\times p} \\quad \\text{thỏa mãn} \\quad v_h^T v_l = \\begin{cases} 1 & \\text{nếu } h = l \\\\ 0 & \\text{nếu } h \\ne l \\end{cases}",
          "explanation": "Mỗi vector $v_k$ có độ dài bằng 1 và vuông góc 90 độ với tất cả các vector còn lại. Điều này có nghĩa là ma trận $V$ là một ma trận trực giao (Orthogonal Matrix): $V^T V = V V^T = I_p$.",
          "method_used": "Cơ sở trực chuẩn trong không gian $\\mathbb{R}^p$"
        },
        {
          "step_num": 2,
          "title": "Ma trận đường chéo trị riêng được sắp thứ tự giảm dần",
          "latex": "\\Lambda = \\text{diag}(\\lambda_1, \\lambda_2, \\dots, \\lambda_p) = \\begin{bmatrix} \\lambda_1 & 0 & \\dots & 0 \\\\ 0 & \\lambda_2 & \\dots & 0 \\\\ \\vdots & \\vdots & \\ddots & \\vdots \\\\ 0 & 0 & \\dots & \\lambda_p \\end{bmatrix} \\quad \\text{với } \\lambda_1 \\ge \\lambda_2 \\ge \\dots \\ge \\lambda_p \\ge 0",
          "explanation": "Ta luôn quy ước sắp xếp các trị riêng từ lớn nhất đến nhỏ nhất. Trị riêng lớn nhất $\\lambda_1$ ứng với trục PC1, trị riêng $\\lambda_2$ ứng với trục PC2, v.v.",
          "method_used": "Sắp xếp phổ trị riêng (Eigenvalue Ordering)"
        },
        {
          "step_num": 3,
          "title": "Dạng ma trận của toàn bộ hệ phương trình trị riêng",
          "latex": "S V = S \\begin{bmatrix} v_1 & \\dots & v_p \\end{bmatrix} = \\begin{bmatrix} S v_1 & \\dots & S v_p \\end{bmatrix} = \\begin{bmatrix} \\lambda_1 v_1 & \\dots & \\lambda_p v_p \\end{bmatrix} = V \\Lambda",
          "explanation": "Ghép $p$ đẳng thức $S v_k = $\\lambda_k$ v_k$ thành một phương trình ma trận duy nhất: $S V = V \\Lambda$.",
          "method_used": "Đồng nhất hóa ma trận khối"
        },
        {
          "step_num": 4,
          "title": "Ma trận điểm số các thành phần chính Z (Score Matrix)",
          "latex": "Z = X V = X \\begin{bmatrix} v_1 & v_2 & \\dots & v_p \\end{bmatrix} = \\begin{bmatrix} X v_1 & X v_2 & \\dots & X v_p \\end{bmatrix} = \\begin{bmatrix} z_1 & z_2 & \\dots & z_p \\end{bmatrix} \\in \\mathbb{R}^{n \\times p}",
          "explanation": "Mỗi cột $z_k = X v_k \\in \\mathbb{R}^n$ là tọa độ của tất cả $n$ quan sát khi được chiếu lên trục thành phần chính thứ $k$. Ma trận $Z$ chính là dữ liệu đã được biểu diễn trong hệ trục tọa độ mới!",
          "method_used": "Phép biến đổi tọa độ tuyến tính toàn cục"
        }
      ],
      "significance": "Xác lập hệ trục tọa độ mới trực giao tối ưu. Nếu ta chỉ muốn giữ lại $k < p$ chiều (ví dụ từ 10 chiều giữ lại 2 chiều để vẽ đồ thị), ta chỉ cần lấy $k$ cột đầu tiên của $V$: $Z_k = X V_k$ ($n \\times k$)."
    },
    "slow_learner_corner": {
      "analogy": "Hãy tưởng tượng bạn mua một ngôi nhà xây bị xéo so với đường đi. Nếu bạn đo đạc đồ đạc theo hướng vuông góc với tường nhà hàng xóm, các phép đo chiều dài và chiều rộng sẽ bị vướng víu và chéo xẹo. Ma trận $V$ giống như việc bạn xoay người lại, đặt một hệ trục tọa độ mới thẳng thớm dọc theo chiều dài của gian phòng mình. Trong hệ trục mới này, mỗi điểm đồ vật có tọa độ mới là $Z$, việc sắp xếp đồ đạc trở nên dễ dàng và tự nhiên hơn bao giờ hết!",
      "plain_explanation": "Ma trận $V$ là góc xoay của hệ trục tọa độ mới. Ma trận $Z$ là vị trí của các điểm dữ liệu trong hệ trục tọa độ mới đó. Các trục mới hoàn toàn vuông góc với nhau (không tương quan), và trục số 1 luôn là trục dài nhất, chứa nhiều thông tin nhất của dữ liệu.",
      "faq": "Tại sao số vector riêng tối đa chỉ là p? Trả lời: Vì không gian dữ liệu ban đầu có $p$ chiều (p biến số), trong không gian $p$ chiều ta chỉ có thể tìm được tối đa $p$ hướng vuông góc từng đôi một."
    },
    "key_takeaways": [
      "Hệ thống vector riêng trực chuẩn: $V^T V = I_p$.",
      "Hệ phương trình phổ ma trận: $S V = V \\Lambda$.",
      "Ma trận điểm số thành phần chính: $Z = X V$.",
      "Giảm số chiều: Giữ lại $k$ cột đầu của $V$ để thu được biểu diễn nén $Z_k = X V_k$."
    ]
  },
  {
    "slide_number": 18,
    "title": "Eigenvalues of S - Ý Nghĩa Thống Kê Của Trị Riêng: Phương Sai Của PC",
    "category": "Chứng minh định lý",
    "slide_image": "assets/slides/pca/slide_18.png",
    "lecturer_voice": "Chào các bạn! Slide 18 giải đáp khúc mắc lớn nhất của người học: 'Toán học bảo $\\lambda_k$ là trị riêng, vậy trong đời sống thực tế và thống kê, con số $\\lambda_k$ này mang ý nghĩa gì?'. Câu trả lời đẹp đẽ đến ngỡ ngàng: Phương sai thực nghiệm của các điểm số chiếu lên trục thứ $k$ chính bằng đúng con số $\\lambda_k$! Không lệch dù chỉ một phần triệu. Hãy cùng tôi chứng minh 3 bước: Trung bình của PC bằng 0, Phương sai của PC bằng $\\lambda_k$, và Hiệp phương sai giữa hai PC bất kỳ bằng 0 tuyệt đối!",
    "math_breakdown": {
      "has_math": true,
      "formula_name": "Định lý Phương sai & Tính Không Tương Quan của các Thành phần chính",
      "original_form": "$\\text{Var}(z_k) = \\lambda_k \\quad \\text{và} \\quad \\text{Cov}(z_h, z_l) = 0 \\quad (\\forall h \\ne l)$",
      "method": "Kỳ vọng mẫu, Phương sai mẫu & Tính trực giao của Vector riêng",
      "steps": [
        {
          "step_num": 1,
          "title": "Chứng minh kỳ vọng mẫu (trung bình) của mọi PC luôn bằng 0",
          "latex": "\\bar{z}_k = \\frac{1}{n} \\sum_{i=1}^n z_{ik} = \\frac{1}{n} \\mathbf{1}^T z_k = \\frac{1}{n} \\mathbf{1}^T (X v_k) = \\left( \\frac{1}{n} \\mathbf{1}^T X \\right) v_k = \\mathbf{0}^T v_k = 0",
          "explanation": "Vì ma trận dữ liệu $X$ đã được Mean-centering (tức là $\\frac{1}{n} \\mathbf{1}^T X = \\mathbf{0}^T$), nên khi nhân với bất kỳ vector trọng số $v_k$ nào, trung bình của điểm số mới $\\bar{z}_k$ luôn luôn bằng 0.",
          "method_used": "Tính chất tuyến tính của trung bình mẫu"
        },
        {
          "step_num": 2,
          "title": "Khai triển phương sai mẫu của thành phần chính thứ k",
          "latex": "\\text{Var}(z_k) = \\frac{1}{n} \\sum_{i=1}^n (z_{ik} - \\bar{z}_k)^2 = \\frac{1}{n} z_k^T z_k = \\frac{1}{n} (X v_k)^T (X v_k) = v_k^T \\left( \\frac{1}{n} X^T X \\right) v_k = v_k^T S v_k",
          "explanation": "Do trung bình $\\bar{z}_k = 0$, công thức phương sai rút gọn thành $\\frac{1}{n} z_k^T z_k$. Biến đổi tương tự Slide 15 đưa ta về dạng toàn phương $v_k^T S v_k$.",
          "method_used": "Định nghĩa phương sai mẫu"
        },
        {
          "step_num": 3,
          "title": "Áp dụng phương trình vector riêng Sv_k = $\\lambda_k$ v_k",
          "latex": "v_k^T S v_k = v_k^T (S v_k) = v_k^T (\\lambda_k v_k) = \\lambda_k (v_k^T v_k) = \\lambda_k \\cdot 1 = \\lambda_k",
          "explanation": "Vì $v_k$ là vector riêng có độ dài chuẩn hóa $v_k^T v_k = 1$, ta kết luận: $\\text{Var}(z_k) = \\lambda_k$. Phương sai của thành phần chính thứ $k$ chính là trị riêng thứ $k$!",
          "method_used": "Thay thế vector riêng trực chuẩn"
        },
        {
          "step_num": 4,
          "title": "Chứng minh tính không tương quan giữa hai thành phần chính khác nhau",
          "latex": "\\text{Cov}(z_h, z_l) = \\frac{1}{n} z_h^T z_l = \\frac{1}{n} (X v_h)^T (X v_l) = v_h^T \\left( \\frac{1}{n} X^T X \\right) v_l = v_h^T (S v_l) = v_h^T (\\lambda_l v_l) = \\lambda_l (v_h^T v_l) = \\lambda_l \\cdot 0 = 0",
          "explanation": "Với $h \\ne l$, do hai vector riêng vuông góc nhau ($v_h^T v_l = 0$), hiệp phương sai giữa hai thành phần chính $z_h$ và $z_l$ BẰNG 0 TUYỆT ĐỐI! Nghĩa là hai thành phần này hoàn toàn độc lập tuyến tính, không bị dư thừa thông tin của nhau.",
          "method_used": "Tính trực giao của các vector riêng ($v_h \\perp v_l$)"
        }
      ],
      "significance": "Đây là kết quả thống kê then chốt nhất của PCA: Nó chứng minh PCA không chỉ tối đa hóa phương sai trên từng trục, mà còn loại bỏ triệt để 100% sự tương quan dư thừa giữa các trục mới."
    },
    "slow_learner_corner": {
      "analogy": "Hãy xem các trị riêng $\\lambda_k$ như các miếng pin năng lượng. Trục PC1 chứa viên pin lớn nhất ($\\lambda_1 = 50\\%$ năng lượng thông tin), trục PC2 chứa viên pin nhì ($\\lambda_2 = 30\\%$), các trục sau pin yếu dần ($\\lambda_3 = 10\\%, \\dots$). Khi nén dữ liệu từ 10 chiều xuống 2 chiều, bạn chỉ cần giữ lại 2 viên pin lớn nhất ($50\\% + 30\\% = 80\\%$ thông tin) và vứt bỏ các viên pin cạn kiệt còn lại mà không làm mất đi nhiều thông tin quan trọng!",
      "plain_explanation": "Trị riêng $\\lambda_k$ chính là thước đo lượng thông tin. Số $\\lambda_k$ càng to thì dữ liệu trên trục đó càng phong phú. Nếu một $\\lambda_k \\approx 0$, điều đó có nghĩa là tất cả các điểm dữ liệu trên trục đó dẹp lép thành một điểm, trục đó không có giá trị phân biệt gì cả và có thể bỏ đi an toàn.",
      "faq": "Hiệp phương sai bằng 0 có đồng nghĩa với độc lập thống kê không? Trả lời: Hiệp phương sai bằng 0 chỉ khẳng định không có tương quan tuyến tính (Uncorrelated). Tuy nhiên, nếu dữ liệu ban đầu tuân theo phân phối Chuẩn nhiều chiều (Multivariate Normal), thì không tương quan đồng nghĩa với độc lập thống kê hoàn toàn!"
    },
    "key_takeaways": [
      "Trung bình của mọi thành phần chính đều bằng 0: $\\mathbb{E}[z_k] = 0$.",
      "Phương sai của thành phần chính thứ $k$ bằng chính trị riêng: $\\text{Var}(z_k) = \\lambda_k$.",
      "Hiệp phương sai giữa hai thành phần chính khác nhau bằng 0: $\\text{Cov}(z_h, z_l) = 0$ ($h \\ne l$).",
      "PCA triệt tiêu hoàn toàn sự dư thừa tương quan giữa các đặc trưng."
    ]
  },
  {
    "slide_number": 19,
    "title": "Eigenvalues of S - Bảo Toàn Tổng Quán Tính & Vết Của Ma Trận (Trace)",
    "category": "Chứng minh định lý",
    "slide_image": "assets/slides/pca/slide_19.png",
    "lecturer_voice": "Một định lý tuyệt đẹp tiếp theo: Tổng tất cả các trị riêng $\\sum_{k=1}^p \\lambda_k$ chính bằng tổng phương sai của các biến ban đầu, và bằng đúng vết (Trace) của ma trận hiệp phương sai $S$! Điều này chứng minh rằng PCA không hề tạo thêm hay làm mất đi phương sai tổng thể của dữ liệu; nó chỉ tái phân bổ tổng phương sai đó vào các trục mới theo thứ tự ưu tiên giảm dần.",
    "math_breakdown": {
      "has_math": true,
      "formula_name": "Định lý bảo toàn tổng quán tính (Conservation of Total Inertia)",
      "original_form": "$\\text{Total Inertia} = \\sum_{k=1}^p \\lambda_k = \\text{Tr}(S) = \\sum_{j=1}^p s_j^2$",
      "method": "Bất biến của vết ma trận qua phép biến đổi đồng dạng",
      "steps": [
        {
          "step_num": 1,
          "title": "Định nghĩa vết của ma trận hiệp phương sai",
          "latex": "\\text{Tr}(S) = \\sum_{j=1}^p S_{jj} = \\sum_{j=1}^p \\text{Var}(X_j)",
          "explanation": "Vết ma trận là tổng các phần tử trên đường chéo chính, chính là tổng phương sai của $p$ biến gốc ban đầu.",
          "method_used": "Định nghĩa hàm Trace"
        },
        {
          "step_num": 2,
          "title": "Tính chất bất biến của Trace qua phép chéo hóa",
          "latex": "S = V \\Lambda V^T \\implies \\text{Tr}(S) = \\text{Tr}(V \\Lambda V^T) = \\text{Tr}(\\Lambda V^T V) = \\text{Tr}(\\Lambda I_p) = \\text{Tr}(\\Lambda)",
          "explanation": "Sử dụng tính chất hoán vị vòng quanh của vết ma trận: $\\text{Tr}(ABC) = \\text{Tr}(BCA)$.",
          "method_used": "Tính chất hoán vị vòng quanh của Trace"
        },
        {
          "step_num": 3,
          "title": "Tổng các trị riêng bằng tổng phương sai",
          "latex": "\\text{Tr}(\\Lambda) = \\sum_{k=1}^p \\lambda_k \\implies \\sum_{k=1}^p \\lambda_k = \\sum_{j=1}^p \\text{Var}(X_j)",
          "explanation": "Chứng minh tổng phương sai được bảo toàn trọn vẹn 100%.",
          "method_used": "Đồng nhất thức phổ"
        },
        {
          "step_num": 4,
          "title": "Tỷ lệ phương sai giải thích (Explained Variance Ratio)",
          "latex": "\\text{EVR}_k = \\frac{\\lambda_k}{\\sum_{j=1}^p \\lambda_j} = \\frac{\\lambda_k}{\\text{Tr}(S)}",
          "explanation": "Tỷ số này cho biết thành phần chính thứ $k$ giải thích được bao nhiêu phần trăm (ví dụ 75%, 15%) tổng lượng thông tin của dữ liệu.",
          "method_used": "Chuẩn hóa tỷ lệ phần trăm"
        }
      ],
      "significance": "Cung cấp công cụ định lượng chính xác để người làm Machine Learning quyết định nên giữ lại bao nhiêu thành phần chính (ví dụ giữ đủ 95% thông tin)."
    },
    "slow_learner_corner": {
      "analogy": "Bạn có 10 cốc nước đầy vơi khác nhau, tổng cộng là 10 lít nước. Bạn đổ tất cả vào một chiếc xô to rồi rót lại vào các cốc mới: Cốc thứ nhất rót đầy tràn 8 lít, cốc thứ hai 1.5 lít, cốc thứ ba 0.5 lít, các cốc còn lại trống rỗng. Tổng lượng nước vẫn là 10 lít không hao một giọt nào, nhưng giờ đây bạn chỉ cần cầm 2 cốc đầu tiên là đã mang được 9.5 lít nước (95%) rồi!",
      "plain_explanation": "PCA không vứt bỏ thông tin khi tính toán; nó chỉ dồn gần như toàn bộ thông tin quan trọng vào 2 hoặc 3 thành phần chính đầu tiên để bạn có thể tự tin bỏ qua các thành phần còn lại.",
      "faq": "Cần giữ lại bao nhiêu thành phần chính là đủ? Trả lời: Quy tắc phổ biến là chọn số lượng k thành phần sao cho tổng tỷ lệ phương sai giải thích tích lũy $\\sum_{j=1}^k \\text{EVR}_j \\ge 85\\%$ hoặc $90\\%$, hoặc dùng đồ thị Scree Plot (điểm uốn cùi chỏ Elbow)."
    },
    "key_takeaways": [
      "Tổng các trị riêng bằng vết của ma trận hiệp phương sai: $\\sum \\lambda_k$ = \\text{Tr}(S)$.",
      "Tổng phương sai của dữ liệu được bảo toàn tuyệt đối.",
      "Tỷ lệ phương sai giải thích: $\\text{EVR}_k = \\frac{\\lambda_k}{\\sum \\lambda_j}$."
    ]
  },
  {
    "slide_number": 20,
    "title": "Principal Component Analysis (PCA) - Định Nghĩa Thành Phần Chính Đầu Tiên",
    "category": "Mô hình hóa",
    "slide_image": "assets/slides/pca/slide_20.png",
    "lecturer_voice": "Slide 20 định nghĩa chính thức: Thành phần chính thứ nhất $z_1$ là một tổ hợp tuyến tính của $p$ biến ban đầu: $z_1 = v_{11} x_{(1)} + v_{21} x_{(2)} + \\dots + v_{p1} x_{(p)}$. Vector trọng số $v_1 = [v_{11}, \\dots, v_{p1}]^T$ được chọn sao cho phương sai của $z_1$ đạt giá trị lớn nhất.",
    "math_breakdown": {
      "has_math": true,
      "formula_name": "Tổ hợp tuyến tính của thành phần chính thứ nhất",
      "original_form": "$z_1 = X v_1 = \\sum_{j=1}^p v_{j1} X_j$",
      "method": "Tổ hợp tuyến tính tối đa hóa phương sai",
      "steps": [
        {
          "step_num": 1,
          "title": "Biểu diễn theo từng biến",
          "latex": "z_{i1} = v_{11} x_{i1} + v_{21} x_{i2} + \\dots + v_{p1} x_{ip}",
          "explanation": "Mỗi giá trị điểm số của cá thể $i$ là trung bình có trọng số từ các biến đo lường của cá thể đó.",
          "method_used": "Nhân vô hướng vector đặc trưng"
        }
      ],
      "significance": "Xác lập công thức tính giá trị đặc trưng mới sau khi nén."
    },
    "slow_learner_corner": {
      "analogy": "Điểm tổng kết cuối kỳ của bạn là điểm trung bình có trọng số: Toán hệ số 3, Văn hệ số 2, Ngoại ngữ hệ số 2. Điểm tổng kết này chính là một 'thành phần chính' tóm tắt năng lực học tập của bạn bằng 1 con số duy nhất!",
      "plain_explanation": "Thành phần chính không phải là một biến trừu tượng vô hình, nó chỉ là một phép cộng các biến cũ nhân với các hệ số trọng số thích hợp.",
      "faq": "Làm sao biết biến nào quan trọng nhất trong PC1? Trả lời: Hãy nhìn vào độ lớn trị tuyệt đối của hệ số trọng số $v_{j1}$. Biến nào có $|v_{j1}|$ lớn nhất chứng tỏ biến đó đóng góp nhiều nhất vào PC1."
    },
    "key_takeaways": [
      "PC1 là tổ hợp tuyến tính $z_1 = X v_1$.",
      "$v_1$ là vector chỉ phương của trục có độ tản mát dữ liệu lớn nhất.",
      "Phương sai của PC1 là cực đại trong mọi hướng có thể chọn."
    ]
  },
  {
    "slide_number": 21,
    "title": "Principal Component Analysis (PCA) - Thành Phần Chính Thứ Hai",
    "category": "Mô hình hóa",
    "slide_image": "assets/slides/pca/slide_21.png",
    "lecturer_voice": "Sau khi đã tìm được PC1, làm sao để tìm thành phần chính thứ hai (PC2)? Giảng viên nhấn mạnh: PC2 cũng là một tổ hợp tuyến tính $z_2 = X v_2$, nhưng nó phải thỏa mãn điều kiện bắt buộc: Trục $v_2$ phải VUÔNG GÓC (Trực giao) với trục $v_1$ ($v_2^T v_1 = 0$)! Trong số tất cả các hướng vuông góc với $v_1$, $v_2$ là hướng có phương sai lớn nhất.",
    "math_breakdown": {
      "has_math": true,
      "formula_name": "Thành phần chính thứ hai & Ràng buộc trực giao",
      "original_form": "$\\max_{v_2} v_2^T S v_2 \\quad \\text{s.t.} \\quad v_2^T v_2 = 1, \\quad v_2^T v_1 = 0$",
      "method": "Nhân tử Lagrange với nhiều ràng buộc",
      "steps": [
        {
          "step_num": 1,
          "title": "Hàm Lagrange mở rộng cho PC2",
          "latex": "\\mathcal{L}(v_2, \\lambda_2, \\phi) = v_2^T S v_2 - \\lambda_2 (v_2^T v_2 - 1) - 2\\phi (v_2^T v_1)",
          "explanation": "Bổ sung thêm số hạng phạt cho ràng buộc trực giao $v_2^T v_1 = 0$ với nhân tử Lagrange $\\phi$.",
          "method_used": "Nhân tử Lagrange đa biến"
        },
        {
          "step_num": 2,
          "title": "Chứng minh phi = 0",
          "latex": "\\nabla_{v_2} \\mathcal{L} = 2S v_2 - 2\\lambda_2 v_2 - 2\\phi v_1 = 0 \\implies v_1^T (S v_2 - \\lambda_2 v_2 - \\phi v_1) = 0",
          "explanation": "Nhân $v_1^T$ vào bên trái. Vì $v_1^T S v_2 = (S v_1)^T v_2 = (\\lambda_1 v_1)^T v_2 = \\lambda_1 (v_1^T v_2) = 0$ và $v_1^T v_2 = 0$, ta suy ra ngay $-\\phi (v_1^T v_1) = -\\phi = 0 \\implies \\phi = 0$!",
          "method_used": "Tính chất tự liên hợp của ma trận đối xứng S"
        },
        {
          "step_num": 3,
          "title": "Kết luận phương trình vector riêng cho v2",
          "latex": "S v_2 = \\lambda_2 v_2",
          "explanation": "Phương trình lại quay về bài toán trị riêng! $v_2$ chính là vector riêng ứng với trị riêng lớn thứ hai $\\lambda_2$ của ma trận $S$.",
          "method_used": "Nghiệm của bài toán tối ưu trực giao"
        }
      ],
      "significance": "Chứng minh rằng mọi thành phần chính đều lần lượt là các vector riêng của ma trận $S$ xếp theo thứ tự trị riêng giảm dần."
    },
    "slow_learner_corner": {
      "analogy": "PC1 đã chiếm trọn hướng dài nhất của căn phòng (ví dụ hướng dọc nhà). Muốn tìm hướng tiếp theo mà không bị trùng lặp thông tin với PC1, bạn bắt buộc phải quay vuông góc 90 độ (hướng ngang nhà). Đó chính là PC2!",
      "plain_explanation": "Ràng buộc vuông góc đảm bảo rằng PC2 không chứa lại những thông tin mà PC1 đã giải thích rồi. Nhờ đó không có sự lãng phí thông tin.",
      "faq": "Có thể tìm tiếp PC3, PC4 được không? Trả lời: Hoàn toàn được! PC3 sẽ vuông góc với cả PC1 và PC2, ứng với trị riêng $\\lambda_3$. Ta có thể tìm tối đa $p$ thành phần chính."
    },
    "key_takeaways": [
      "PC2 vuông góc với PC1: $v_2^T v_1 = 0$.",
      "$v_2$ là vector riêng ứng với trị riêng lớn thứ hai $\\lambda_2$.",
      "PC2 chứa lượng thông tin lớn thứ nhì và độc lập với PC1."
    ]
  },
  {
    "slide_number": 22,
    "title": "Principal Component Analysis (PCA) - Tổng Quát Hóa Toàn Bộ Hệ Thống PCs",
    "category": "Mô hình hóa",
    "slide_image": "assets/slides/pca/slide_22.png",
    "lecturer_voice": "Slide 22 tổng hợp lại toàn bộ hệ thống $k$ thành phần chính dưới dạng đại số ma trận cực kỳ súc tích: Ma trận điểm số $Z$ kích thước $n \\times k$ được tính bằng tích của ma trận dữ liệu gốc $X$ kích thước $n \\times p$ nhân với ma trận trọng số $V$ kích thước $p \\times k$: $Z = X V$.",
    "math_breakdown": {
      "has_math": true,
      "formula_name": "Phương trình ma trận tổng quát của PCA",
      "original_form": "$Z = X V$",
      "method": "Ánh xạ tuyến tính qua phép nhân ma trận",
      "steps": [
        {
          "step_num": 1,
          "title": "Hệ phương trình tuyến tính các thành phần",
          "latex": "\\begin{aligned} z_1 &= v_{11} x_1 + v_{21} x_2 + \\dots + v_{p1} x_p \\\\ z_2 &= v_{12} x_1 + v_{22} x_2 + \\dots + v_{p2} x_p \\\\ &\\vdots \\\\ z_k &= v_{1k} x_1 + v_{2k} x_2 + \\dots + v_{pk} x_p \\end{aligned}",
          "explanation": "Mỗi cột $z_j$ là một vector đặc trưng mới trong không gian nén.",
          "method_used": "Hệ phương trình đại số"
        },
        {
          "step_num": 2,
          "title": "Dạng ma trận khối gọn gàng",
          "latex": "Z_{n \\times k} = X_{n \\times p} V_{p \\times k}",
          "explanation": "Trong đó $V$ chỉ giữ lại $k$ cột đầu tiên ứng với $k$ vector riêng có trị riêng lớn nhất.",
          "method_used": "Thu gọn ma trận (Truncated matrix)"
        }
      ],
      "significance": "Công thức thực thi duy nhất trong code: Chỉ cần một phép nhân ma trận $Z = np.dot(X, V)$ là hoàn tất việc biến đổi dữ liệu."
    },
    "slow_learner_corner": {
      "analogy": "Ma trận $V$ giống như một chiếc máy ép nước mía. Bạn đưa vào $p$ cây mía (biến cũ $X$), máy ép qua các trục lăn $V$ và chiết xuất ra đúng $k$ cốc nước mía nguyên chất đậm đà nhất (các biến mới $Z$).",
      "plain_explanation": "Kích thước dữ liệu chuyển từ $n \\times p$ (rất to) thành $n \\times k$ (rất gọn, với $k \\ll p$).",
      "faq": "Trong thực tế k thường bằng bao nhiêu? Trả lời: Nếu để vẽ biểu đồ trực quan, người ta thường chọn $k=2$ hoặc $k=3$. Nếu để huấn luyện mô hình học máy, ta chọn $k$ sao cho giữ lại khoảng 90% - 95% phương sai."
    },
    "key_takeaways": [
      "Công thức cốt lõi: $Z = X V$.",
      "$Z$: Ma trận điểm số nén ($n \\times k$).",
      "$V$: Ma trận các vector riêng được chọn lọc ($p \\times k$)."
    ]
  },
  {
    "slide_number": 23,
    "title": "Principal Component Analysis (PCA) - Minh Họa Trục Chiếu Trực Quan",
    "category": "Trực giác hình học",
    "slide_image": "assets/slides/pca/slide_23.png",
    "lecturer_voice": "Slide 23 biểu diễn trực quan mối quan hệ hình học: Hai trục thành phần chính vuông góc với nhau và ôm khít lấy hai trục đối xứng của đám mây elip dữ liệu. Điểm nào nằm xa trên trục PC1 tức là điểm đó có giá trị biến thiên vượt trội dọc theo hướng chính.",
    "math_breakdown": {
      "has_math": false,
      "formula_name": "Biểu đồ trực quan hóa hệ trục trực giao",
      "method": "Minh họa hình học 2D",
      "steps": [],
      "significance": "Củng cố trực giác thị giác về hệ trục tọa độ mới."
    },
    "slow_learner_corner": {
      "analogy": "Hệ trục Oxy ban đầu nằm ngang và thẳng đứng. Hệ trục PC1 - PC2 là hệ trục Oxy được xoay nghiêng một góc sao cho trục hoành PC1 chạy dọc theo sống lưng của đám mây điểm.",
      "plain_explanation": "Xoay hệ trục tọa độ là một phép biến đổi tuyến tính bảo toàn khoảng cách tương đối nhưng giúp các con số trở nên độc lập và dễ hiểu hơn.",
      "faq": "Có làm méo dữ liệu không? Trả lời: Hoàn toàn không! Đây là phép quay cứng (Rigid rotation) của không gian, không kéo dãn hay bẻ cong dữ liệu."
    },
    "key_takeaways": [
      "PC1 và PC2 luôn vuông góc chính xác $90^\\circ$.",
      "Hệ trục PC ôm sát cấu trúc hình học của đám mây điểm.",
      "Phép biến đổi là phép quay không gian thuần túy."
    ]
  },
  {
    "slide_number": 24,
    "title": "Finding Principal Components - Tính Không Tương Quan Của Các Điểm Số (Uncorrelatedness)",
    "category": "Chứng minh định lý",
    "slide_image": "assets/slides/pca/slide_24.png",
    "lecturer_voice": "Slide 24 chứng minh một đặc tính vô giá của PCA đối với Machine Learning: Các thành phần chính hoàn toàn KHÔNG TƯƠNG QUAN với nhau (Uncorrelated)! Tức là hiệp phương sai giữa hai thành phần chính bất kỳ $z_h$ và $z_l$ ($h \\ne l$) luôn bằng chính xác số 0 ($z_h^T z_l = 0$). Điều này loại bỏ hoàn toàn hiện tượng đa cộng tuyến (Multicollinearity), một căn bệnh làm sai lệch các mô hình hồi quy và phân lớp tuyến tính.",
    "math_breakdown": {
      "has_math": true,
      "formula_name": "Chứng minh tính không tương quan giữa các PC",
      "original_form": "$\\text{Cov}(z_h, z_l) = \\frac{1}{n} z_h^T z_l = 0 \\quad (\\forall h \\ne l)$",
      "method": "Đại số ma trận vector riêng trực giao",
      "steps": [
        {
          "step_num": 1,
          "title": "Khai triển hiệp phương sai giữa zh và zl",
          "latex": "\\text{Cov}(z_h, z_l) = \\frac{1}{n} z_h^T z_l = \\frac{1}{n} (X v_h)^T (X v_l) = v_h^T \\left( \\frac{1}{n} X^T X \\right) v_l = v_h^T S v_l",
          "explanation": "Đưa về dạng tích vô hướng liên hợp ma trận hiệp phương sai $S$.",
          "method_used": "Tính chất dạng song tuyến tính"
        },
        {
          "step_num": 2,
          "title": "Thay thế Sv_l = $\\lambda_l$ v_l",
          "latex": "v_h^T (S v_l) = v_h^T (\\lambda_l v_l) = \\lambda_l (v_h^T v_l)",
          "explanation": "Do $v_l$ là vector riêng của $S$ ứng với trị riêng $\\lambda_l$.",
          "method_used": "Phương trình vector riêng"
        },
        {
          "step_num": 3,
          "title": "Áp dụng điều kiện trực giao v_h^T v_l = 0",
          "latex": "\\lambda_l (v_h^T v_l) = \\lambda_l \\cdot 0 = 0 \\quad (\\text{do } h \\ne l)",
          "explanation": "Do các vector riêng của ma trận đối xứng ứng với các trị riêng phân biệt luôn trực giao với nhau ($v_h^T v_l = 0$), tích này bằng 0 tuyệt đối!",
          "method_used": "Tính trực giao của không gian riêng"
        }
      ],
      "significance": "Triệt tiêu hoàn toàn sự dư thừa thông tin (Redundancy) và hiện tượng đa cộng tuyến giữa các biến."
    },
    "slow_learner_corner": {
      "analogy": "Nếu bạn hỏi 2 người cùng một câu hỏi và họ trả lời y hệt nhau, người thứ hai bị thừa thãi (tương quan cao). Nhưng nếu 2 người quan sát từ hai góc hoàn toàn độc lập và bổ sung thông tin cho nhau, bạn có được bức tranh toàn cảnh mà không bị lặp từ!",
      "plain_explanation": "Trong dữ liệu cũ, biến Chiều cao và Cân nặng dính dáng tương quan với nhau rất nhiều. Nhưng trong dữ liệu mới sau PCA, biến PC1 và biến PC2 hoàn toàn độc lập, không dính líu gì tới nhau nữa.",
      "faq": "Không tương quan (Uncorrelated) có đồng nghĩa với độc lập thống kê (Independent) không? Trả lời: Không tương quan chỉ bảo đảm hiệp phương sai bằng 0 (độc lập tuyến tính). Tuy nhiên, nếu dữ liệu tuân theo phân phối Chuẩn nhiều chiều (Multivariate Gaussian), thì không tương quan ĐỒNG NGHĨA với độc lập thống kê!"
    },
    "key_takeaways": [
      "Hiệp phương sai giữa các thành phần chính luôn bằng 0: $\\text{Cov}(z_h, z_l) = 0$ ($h \\ne l$).",
      "Loại bỏ 100% hiện tượng đa cộng tuyến (Multicollinearity).",
      "Mỗi thành phần chính mang một mảng thông tin hoàn toàn mới lạ."
    ]
  },
  {
    "slide_number": 25,
    "title": "Finding Principal Components - Chéo Hóa Ma Trận & Ma Trận Hiệp Phương Sai Của Điểm Số",
    "category": "Biến đổi toán học",
    "slide_image": "assets/slides/pca/slide_25.png",
    "lecturer_voice": "Chào các bạn! Slide 25 đúc kết vẻ đẹp tối thượng của đại số tuyến tính trong toàn bộ thuật toán PCA: Chéo hóa ma trận hiệp phương sai. Ở slide trước, chúng ta đã chứng minh từng cặp phương sai và hiệp phương sai riêng lẻ. Bây giờ, chúng ta sẽ gộp tất cả lại trong một đẳng thức ma trận duy nhất: \\frac{1}{n} Z^T Z = $\\Lambda$! Đẳng thức này cho thấy ma trận hiệp phương sai của tập dữ liệu mới Z là một ma trận đường chéo hoàn hảo: Không còn bất kỳ một con số khác 0 nào nằm ngoài đường chéo!",
    "math_breakdown": {
      "has_math": true,
      "formula_name": "Chéo hóa trực chuẩn Ma trận hiệp phương sai & Cấu trúc đường chéo của Z",
      "original_form": "$S = V \\Lambda V^T \\iff \\Sigma_Z = \\frac{1}{n} Z^T Z = V^T S V = \\Lambda$",
      "method": "Chéo hóa trực chuẩn ma trận đối xứng thực (Orthogonal Diagonalization)",
      "steps": [
        {
          "step_num": 1,
          "title": "Phân rã ma trận đối xứng S theo định lý phổ",
          "latex": "S V = V \\Lambda \\iff S V V^T = V \\Lambda V^T \\iff S = V \\Lambda V^T",
          "explanation": "Nhân cả hai vế của phương trình trị riêng $S V = V \\Lambda$ với ma trận chuyển vị $V^T$ từ phía bên phải. Vì $V$ là ma trận trực giao nên $V V^T = I_p$, ta thu được dạng chéo hóa kinh điển $S = V $\\Lambda$ V^T$.",
          "method_used": "Nhân ma trận trực giao bên phải"
        },
        {
          "step_num": 2,
          "title": "Tính toán ma trận hiệp phương sai của tập điểm số mới Z",
          "latex": "\\Sigma_Z = \\frac{1}{n} Z^T Z = \\frac{1}{n} (X V)^T (X V) = \\frac{1}{n} (V^T X^T) (X V) = V^T \\left( \\frac{1}{n} X^T X \\right) V = V^T S V",
          "explanation": "Tập điểm số mới $Z = X V$ có $n$ dòng và $p$ cột. Ma trận hiệp phương sai mẫu của nó là $\\frac{1}{n} Z^T Z$. Áp dụng tính chất chuyển vị $(X V)^T = V^T X^T$ và nhóm ma trận hiệp phương sai gốc $S = \\frac{1}{n} X^T X$ ở giữa.",
          "method_used": "Đại số ma trận tích chuyển vị"
        },
        {
          "step_num": 3,
          "title": "Thay S = V $\\Lambda$ V^T vào biểu thức V^T S V",
          "latex": "\\Sigma_Z = V^T S V = V^T \\left( V \\Lambda V^T \\right) V = (V^T V) \\Lambda (V^T V)",
          "explanation": "Do phép nhân ma trận có tính kết hợp, ta nhóm các cặp $(V^T V)$ ở hai đầu lại với nhau.",
          "method_used": "Tính chất kết hợp của phép nhân ma trận"
        },
        {
          "step_num": 4,
          "title": "Triệt tiêu thành ma trận đường chéo trị riêng hoàn hảo",
          "latex": "\\Sigma_Z = (V^T V) \\Lambda (V^T V) = I_p \\cdot \\Lambda \\cdot I_p = \\Lambda = \\begin{bmatrix} \\lambda_1 & 0 & \\dots & 0 \\\\ 0 & \\lambda_2 & \\dots & 0 \\\\ \\vdots & \\vdots & \\ddots & \\vdots \\\\ 0 & 0 & \\dots & \\lambda_p \\end{bmatrix}",
          "explanation": "Vì $V$ là ma trận trực chuẩn ($V^T V = I_p$), hai ma trận đơn vị $I_p$ nhân vào $\\Lambda$ biến mất, chỉ còn lại duy nhất ma trận đường chéo $\\Lambda$. Các ô ngoài đường chéo bằng 0 chứng minh $p$ thành phần mới hoàn toàn không tương quan!",
          "method_used": "Tính chất ma trận đơn vị $I_p \\Lambda I_p = \\Lambda$"
        }
      ],
      "significance": "Đỉnh cao của đại số ma trận: PCA thực chất là quá trình chéo hóa (Diagonalization) ma trận hiệp phương sai của dữ liệu, chuyển một mạng lưới biến số rối rắm thành một tập các biến độc lập hoàn toàn."
    },
    "slow_learner_corner": {
      "analogy": "Ma trận hiệp phương sai ban đầu $S$ giống như một cuộn len bị rối bời: Các thuộc tính dính líu chằng chịt vào nhau (các ô ngoài đường chéo đều có số). PCA giống như một người thợ đan len tài ba: Chỉ bằng một thao tác xoay trục qua ma trận $V$, cuộn len được tháo tung ra thành $p$ sợi chỉ thẳng tắp, xếp ngay ngắn cạnh nhau trên đường chéo $\\Lambda$. Mỗi sợi chỉ đại diện cho một thông tin độc lập, không còn một nút thắt nào vướng víu vào nhau!",
      "plain_explanation": "Khi phân tích dữ liệu, các nhà khoa học sợ nhất là hiện tượng Đa cộng tuyến (Multicollinearity - các biến tương quan mạnh với nhau làm mô hình bị nhiễu). Đẳng thức $\\Sigma_Z = \\Lambda$ chứng minh rằng PCA dọn dẹp sạch sẽ 100% hiện tượng đa cộng tuyến này, tạo ra một bộ biến mới tinh khôi và tối ưu cho bất kỳ mô hình Machine Learning nào nối tiếp phía sau.",
      "faq": "Có cách nào tính ma trận V và $\\Lambda$ mà không cần nhân tạo ra ma trận S = \\frac{1}{n} X^T X không? Trả lời: Có! Đó là phương pháp Phân rã giá trị suy biến (SVD - Singular Value Decomposition) áp dụng trực tiếp lên ma trận $X$: $X = U $\\Sigma$ V^T$. Ma trận $V$ trong SVD chính là ma trận vector riêng của $S$, và $\\lambda_k = \\frac{\\sigma_k^2}{n}$. Trong thực tế, các thư viện như Scikit-Learn đều dùng SVD vì nó nhanh hơn, chính xác hơn và không tốn bộ nhớ lưu trữ ma trận $S$!"
    },
    "key_takeaways": [
      "Chéo hóa ma trận hiệp phương sai: $S = V $\\Lambda$ V^T$.",
      "Ma trận hiệp phương sai của dữ liệu mới là ma trận đường chéo: $\\frac{1}{n} Z^T Z = \\Lambda$.",
      "Loại bỏ hoàn toàn tương quan chéo giữa các đặc trưng (mọi hiệp phương sai ngoài đường chéo đều bằng 0).",
      "Mối liên hệ giữa PCA và SVD: $X = U $\\Sigma$ V^T$ với $\\lambda_k = \\frac{\\sigma_k^2}{n}$."
    ]
  },
  {
    "slide_number": 26,
    "title": "Examples & Visualizations - Ứng Dụng Thực Tế & Kết Nối Bài Học",
    "category": "Trực giác hình học",
    "slide_image": "assets/slides/pca/slide_26.png",
    "lecturer_voice": "Slide kết luận của bài giảng PCA giới thiệu các tài nguyên trực quan hóa tương tác tuyệt đẹp và các ví dụ ứng dụng kinh điển: Phân tích tập dữ liệu hoa Iris từ 4 chiều xuống 2 chiều (thấy rõ cụm Setosa tách biệt hoàn toàn), nhận diện khuôn mặt người (Eigenfaces) nén ảnh từ hàng ngàn pixel xuống vài chục hệ số tải, và các trang web mô phỏng trực quan nổi tiếng như Setosa.io. Hãy cùng nhau trải nghiệm widget tương tác ngay dưới đây để khắc sâu kiến thức!",
    "math_breakdown": {
      "has_math": false,
      "formula_name": "Ứng dụng thực tiễn của PCA",
      "method": "Giảm chiều dữ liệu & Trực quan hóa mẫu",
      "steps": [],
      "significance": "Kết nối lý thuyết toán học vào thực tế giải quyết bài toán Data Science & Computer Vision."
    },
    "slow_learner_corner": {
      "analogy": "Trong nhận diện khuôn mặt (Eigenfaces), mỗi khuôn mặt được tạo thành từ việc pha trộn các 'mặt ma' cơ bản (khuôn mặt trung bình + độ dài mũi + độ rộng mắt). Đó chính là các thành phần chính PC!",
      "plain_explanation": "Nhờ có PCA, một bức ảnh chụp khuôn mặt $100 \\times 100$ pixel (10.000 chiều) có thể được nén xuống chỉ còn 50 con số đại diện mà máy tính vẫn nhận diện chính xác người đó là ai.",
      "faq": "Tại sao PCA không dùng cho phân lớp (Classification) được tốt nhất? Trả lời: Câu hỏi cực kỳ xuất sắc! PCA chỉ tìm hướng có phương sai lớn nhất của dữ liệu nói chung mà KHÔNG BIẾT NHÃN LỚP Y. Để phân lớp tốt nhất, ta cần thuật toán biết sử dụng nhãn lớp để tách các cụm: Đó chính là Linear Discriminant Analysis (LDA) trong Chuyên đề 3 mà chúng ta sắp học!"
    },
    "key_takeaways": [
      "PCA được ứng dụng rộng rãi: Nén ảnh, Khử nhiễu, Giảm chiều trực quan hóa (Iris dataset), Eigenfaces.",
      "Bước đệm hoàn hảo để tiếp cận bài toán Phân lớp (Classification) và Phân tích phân biệt (LDA/QDA)."
    ]
  }
];