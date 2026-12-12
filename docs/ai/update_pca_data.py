import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

FILE_PATH = 'BT2_Gaussian-Naive_Bayes-LDA-QDA-classifiers/view/data/pca-data.js'

with open(FILE_PATH, 'r', encoding='utf-8') as f:
    raw_content = f.read()

prefix = raw_content[:raw_content.find('[')]
json_str = raw_content[raw_content.find('['):raw_content.rfind(']') + 1]
suffix = raw_content[raw_content.rfind(']') + 1:]

slides = json.loads(json_str)

pca_upgrades = {
    15: {
        "title": "Maximization Problem - Dạng Toàn Phương & Ma Trận Hiệp Phương Sai S",
        "category": "Biến đổi toán học",
        "lecturer_voice": "Chào các bạn! Slide 15 chính là cây cầu kỳ diệu bắc qua hai bờ kiến thức: Một bên là bài toán thống kê thực nghiệm (tìm phương sai lớn nhất của các hình chiếu), một bên là thế giới đại số ma trận kinh điển (dạng toàn phương và ma trận hiệp phương sai). Tôi muốn các bạn quan sát thật kỹ từng ký hiệu: Đừng xem ma trận là những con số vô hồn; mỗi hàng của ma trận dữ liệu X là một con người bằng xương bằng thịt, và vector z = Xv chính là thước đo tổng hợp chấm điểm cho từng người đó. Chúng ta sẽ cùng nhau bóc tách từng phép nhân, từng phép chuyển vị để thấy vì sao tổng bình phương quen thuộc lại biến hình thành biểu thức thanh lịch v^T S v!",
        "math_breakdown": {
            "has_math": True,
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
    16: {
        "title": "Maximization Problem - Giải Bằng Nhân Tử Lagrange & Bài Toán Trị Riêng",
        "category": "Chứng minh định lý",
        "lecturer_voice": "Chào các bạn! Đây là slide trung tâm của toàn bộ bài giảng PCA. Rất nhiều sinh viên sợ hãi khi nghe tới cụm từ 'Nhân tử Lagrange' hay 'Đạo hàm ma trận'. Hôm nay tôi cam đoan với các bạn: Từng bước biến đổi ở đây đều sáng tỏ như ban ngày. Chúng ta muốn tối đa hóa $v^T S v$, nhưng nếu không giữ vector $v$ lại thì ta chỉ cần kéo $v$ dài vô tận là phương sai bùng nổ vô tận! Vì vậy ta phải buộc $v$ có độ dài chuẩn bằng 1 ($v^T v = 1$). Nhân tử Lagrange chính là sợi dây giữ chiếc kim $v$ trên mặt cầu đơn vị. Hãy cùng tôi đạo hàm từng bước để nhìn thấy phương trình $Sv = \\lambda v$ xuất hiện một cách tự nhiên và tất yếu!",
        "math_breakdown": {
            "has_math": True,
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
    17: {
        "title": "Eigenvectors of S - Hệ Thống Trị Riêng & Vector Riêng Của Ma Trận S",
        "category": "Biến đổi toán học",
        "lecturer_voice": "Chào các bạn! Sang Slide 17, chúng ta mở rộng từ một vector riêng đầu tiên $v_1$ sang toàn bộ hệ thống $p$ vector riêng $v_1, v_2, \\dots, v_p$ của ma trận $S$. Đại số tuyến tính có một định lý lừng danh gọi là 'Định lý phổ ma trận đối xứng thực': Một ma trận đối xứng thực luôn luôn có đủ $p$ vector riêng vuông góc từng đôi một! Hãy cùng tôi quan sát cách ghép $p$ vector này thành một ma trận trực giao $V$, và cách chiếu toàn bộ dữ liệu qua ma trận điểm số $Z = X V$.",
        "math_breakdown": {
            "has_math": True,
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
                    "explanation": "Ghép $p$ đẳng thức $S v_k = \\lambda_k v_k$ thành một phương trình ma trận duy nhất: $S V = V \\Lambda$.",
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
    18: {
        "title": "Eigenvalues of S - Ý Nghĩa Thống Kê Của Trị Riêng: Phương Sai Của PC",
        "category": "Chứng minh định lý",
        "lecturer_voice": "Chào các bạn! Slide 18 giải đáp khúc mắc lớn nhất của người học: 'Toán học bảo $\\lambda_k$ là trị riêng, vậy trong đời sống thực tế và thống kê, con số $\\lambda_k$ này mang ý nghĩa gì?'. Câu trả lời đẹp đẽ đến ngỡ ngàng: Phương sai thực nghiệm của các điểm số chiếu lên trục thứ $k$ chính bằng đúng con số $\\lambda_k$! Không lệch dù chỉ một phần triệu. Hãy cùng tôi chứng minh 3 bước: Trung bình của PC bằng 0, Phương sai của PC bằng $\\lambda_k$, và Hiệp phương sai giữa hai PC bất kỳ bằng 0 tuyệt đối!",
        "math_breakdown": {
            "has_math": True,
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
                    "title": "Áp dụng phương trình vector riêng Sv_k = \\lambda_k v_k",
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
    25: {
        "title": "Finding Principal Components - Chéo Hóa Ma Trận & Ma Trận Hiệp Phương Sai Của Điểm Số",
        "category": "Biến đổi toán học",
        "lecturer_voice": "Chào các bạn! Slide 25 đúc kết vẻ đẹp tối thượng của đại số tuyến tính trong toàn bộ thuật toán PCA: Chéo hóa ma trận hiệp phương sai. Ở slide trước, chúng ta đã chứng minh từng cặp phương sai và hiệp phương sai riêng lẻ. Bây giờ, chúng ta sẽ gộp tất cả lại trong một đẳng thức ma trận duy nhất: \\frac{1}{n} Z^T Z = \\Lambda! Đẳng thức này cho thấy ma trận hiệp phương sai của tập dữ liệu mới Z là một ma trận đường chéo hoàn hảo: Không còn bất kỳ một con số khác 0 nào nằm ngoài đường chéo!",
        "math_breakdown": {
            "has_math": True,
            "formula_name": "Chéo hóa trực chuẩn Ma trận hiệp phương sai & Cấu trúc đường chéo của Z",
            "original_form": "$S = V \\Lambda V^T \\iff \\Sigma_Z = \\frac{1}{n} Z^T Z = V^T S V = \\Lambda$",
            "method": "Chéo hóa trực chuẩn ma trận đối xứng thực (Orthogonal Diagonalization)",
            "steps": [
                {
                    "step_num": 1,
                    "title": "Phân rã ma trận đối xứng S theo định lý phổ",
                    "latex": "S V = V \\Lambda \\iff S V V^T = V \\Lambda V^T \\iff S = V \\Lambda V^T",
                    "explanation": "Nhân cả hai vế của phương trình trị riêng $S V = V \\Lambda$ với ma trận chuyển vị $V^T$ từ phía bên phải. Vì $V$ là ma trận trực giao nên $V V^T = I_p$, ta thu được dạng chéo hóa kinh điển $S = V \\Lambda V^T$.",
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
                    "title": "Thay S = V \\Lambda V^T vào biểu thức V^T S V",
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
            "faq": "Có cách nào tính ma trận V và \\Lambda mà không cần nhân tạo ra ma trận S = \\frac{1}{n} X^T X không? Trả lời: Có! Đó là phương pháp Phân rã giá trị suy biến (SVD - Singular Value Decomposition) áp dụng trực tiếp lên ma trận $X$: $X = U \\Sigma V^T$. Ma trận $V$ trong SVD chính là ma trận vector riêng của $S$, và $\\lambda_k = \\frac{\\sigma_k^2}{n}$. Trong thực tế, các thư viện như Scikit-Learn đều dùng SVD vì nó nhanh hơn, chính xác hơn và không tốn bộ nhớ lưu trữ ma trận $S$!"
        },
        "key_takeaways": [
            "Chéo hóa ma trận hiệp phương sai: $S = V \\Lambda V^T$.",
            "Ma trận hiệp phương sai của dữ liệu mới là ma trận đường chéo: $\\frac{1}{n} Z^T Z = \\Lambda$.",
            "Loại bỏ hoàn toàn tương quan chéo giữa các đặc trưng (mọi hiệp phương sai ngoài đường chéo đều bằng 0).",
            "Mối liên hệ giữa PCA và SVD: $X = U \\Sigma V^T$ với $\\lambda_k = \\frac{\\sigma_k^2}{n}$."
        ]
    }
}

for s in slides:
    num = s['slide_number']
    if num in pca_upgrades:
        s.update(pca_upgrades[num])

new_content = prefix + json.dumps(slides, ensure_ascii=False, indent=2) + suffix

with open(FILE_PATH, 'w', encoding='utf-8') as f:
    f.write(new_content)

print(f"Successfully updated PCA slides {list(pca_upgrades.keys())} in {FILE_PATH}!")
