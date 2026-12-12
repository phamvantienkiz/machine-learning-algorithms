/**
 * QA-ACCORDION.JS — 15 Master CS Defense Questions & Answers
 * Course: CS2229 - UIT VNUHCM | Academic Year 2026
 */

(function() {
    'use strict';

    const qaData = [
        {
            id: 1,
            badge: 'Câu 01 · Inductive Bias',
            q: 'Tại sao Deep Learning thông thường (MLP) lại thua XGBoost trên dữ liệu bảng, và TabNet đã khắc phục điều này như thế nào?',
            a: `
                <p><strong>Bản chất:</strong> Mạng MLP thông thường có <em>thiên kiến quy nạp (inductive bias)</em> quá yếu đối với dữ liệu bảng:</p>
                <ul>
                    <li>Dữ liệu bảng có đặc tính: các cột không có quan hệ không gian như ảnh (CNN) hay quan hệ thứ tự như từ ngữ (Transformer). Mỗi cột có một phân phối và đơn vị hoàn toàn độc lập.</li>
                    <li>MLP nhân ma trận dầy $W \cdot x$, khiến tất cả các đặc trưng bị trộn lẫn vào nhau ngay từ tầng đầu tiên. Khi gặp nhiều đặc trưng nhiễu (noise features), MLP bị quá khớp (overfit) trầm trọng.</li>
                    <li>Cây quyết định (GBDT) thắng thế nhờ khả năng <strong>chọn lọc đặc trưng đơn lẻ</strong> và chia nhỏ không gian theo từng trục trực giao.</li>
                </ul>
                <p><strong>Giải pháp của TabNet:</strong> Mô phỏng cơ chế chọn đặc trưng của cây thông qua khối <code>Attentive Transformer</code> với hàm <code>sparsemax</code>. Ở từng bước, mô hình chỉ chọn đúng một tập con đặc trưng thưa thớt, không làm nhiễu biểu diễn!</p>
            `
        },
        {
            id: 2,
            badge: 'Câu 02 · Toán học Sparsemax',
            q: 'Sparsemax khác Softmax ở điểm nào về mặt toán học, và tại sao TabNet bắt buộc phải dùng Sparsemax thay vì Softmax?',
            a: `
                <p><strong>Công thức Softmax:</strong> $\\text{softmax}(z)_i = \\frac{e^{z_i}}{\\sum_j e^{z_j}}$. Vì hàm mũ $e^{z_i} > 0$ với mọi $z_i \\in \\mathbb{R}$, nên xác suất của mọi đặc trưng <em>không bao giờ bằng 0 tuyệt đối</em>. Kết quả là tất cả các đặc trưng đều nhận một trọng số nhỏ (ví dụ $0.0001$), làm mất tính thưa (sparsity) và phá hỏng khả năng diễn giải.</p>
                <p><strong>Định nghĩa Sparsemax:</strong> Là phép chiếu Euclidean của vector logits $z$ lên đơn giải xác suất $\\Delta^{D-1}$:</p>
                <p>$$\\text{sparsemax}(z) = \\arg\\min_{p \\in \\Delta^{D-1}} \\|p - z\\|^2$$</p>
                <p>Nghiệm giải tích là phép dịch ngưỡng: $p_i = \\max(0, z_i - \\tau(z))$, trong đó ngưỡng $\\tau(z)$ tự động triệt tiêu các đặc trưng có giá trị dưới ngưỡng về <strong>đúng số 0 hoàn toàn</strong>. Nhờ đó, TabNet chọn lọc chính xác các đặc trưng cốt lõi!</p>
            `
        },
        {
            id: 3,
            badge: 'Câu 03 · Đạo hàm Backprop',
            q: 'Khi Sparsemax ép các trọng số về 0, đạo hàm lan truyền ngược (Backpropagation) có bị triệt tiêu (Vanishing Gradient) hay không?',
            a: `
                <p><strong>Không bị kẹt zero gradient đối với toàn mạng!</strong></p>
                <p>Theo công trình nền tảng của Martins & Astudillo (2016), Jacobian của Sparsemax đối với các phần tử trong tập tích cực $S(z) = \\{j \\mid p_j > 0\\}$ là:</p>
                <p>$$\\frac{\\partial p_i}{\\partial z_j} = \\begin{cases} \\delta_{ij} - \\frac{1}{|S(z)|} & \\text{nếu } i, j \\in S(z) \\\\ 0 & \\text{ngược lại} \\end{cases}$$</p>
                <p>Mặc dù các đặc trưng có $p_j = 0$ nhận đạo hàm tức thời bằng 0 trong bước đó, nhưng qua các bước quyết định kế tiếp và nhờ <em>Thang đo ưu tiên $P[i]$</em>, các đặc trưng này sẽ được tăng cường cơ hội lựa chọn ở các bước sau. Do đó toàn bộ tham số của mô hình vẫn nhận gradient bình thường.</p>
            `
        },
        {
            id: 4,
            badge: 'Câu 04 · Prior Scale Gamma',
            q: 'Bản chất của Thang đo ưu tiên $P[i]$ là gì? Nếu ta đặt tham số thư giãn $\\gamma = 1.0$ thì mô hình hoạt động ra sao?',
            a: `
                <p><strong>Công thức:</strong> $P[i] = \\prod_{j=1}^i (\\gamma - M[j]) = (\\gamma - M[i]) \\odot P[i-1]$.</p>
                <p><strong>Ý nghĩa:</strong> $P[i]$ đóng vai trò là "bộ nhớ khấu trừ". Nếu ở bước 1, đặc trưng $X_2$ đã bị sử dụng hết công suất ($M_2[1] = 1.0$), thì $P_2[1] = \\gamma - 1.0$.</p>
                <ul>
                    <li><strong>Khi $\\gamma = 1.0$:</strong> $P_2[1] = 1.0 - 1.0 = 0$. Ở các bước tiếp theo, đặc trưng $X_2$ sẽ bị nhân với 0, đồng nghĩa với việc <strong>không bao giờ được phép tái sử dụng</strong> nữa! Mỗi đặc trưng chỉ được xuất hiện ở đúng một bước.</li>
                    <li><strong>Khi $\\gamma > 1.0$ (ví dụ $\\gamma = 1.3 - 2.0$):</strong> $P_2[1] = 1.3 - 1.0 = 0.3 > 0$. Đặc trưng $X_2$ vẫn còn cơ hội được chọn lại ở các bước sau nếu nó thực sự mang tính quyết định cao.</li>
                </ul>
            `
        },
        {
            id: 5,
            badge: 'Câu 05 · Ghost Batch Normalization',
            q: 'Ghost Batch Normalization (GBN) là gì và tại sao TabNet không dùng Batch Normalization thông thường?',
            a: `
                <p><strong>Vấn đề:</strong> Trên dữ liệu bảng lớn, TabNet cần huấn luyện với Batch Size rất lớn (ví dụ $B = 4096$ hoặc $16384$) để hội tụ nhanh trên GPU/TPU. Tuy nhiên, khi Batch Size quá lớn, độ biến thiên thống kê (stochastic noise) của Batch Normalization bị triệt tiêu, khiến mô hình dễ bị kẹt ở cực tiểu cục bộ kém và mất tính tổng quát hóa.</p>
                <p><strong>Cơ chế của GBN:</strong> Chia một mini-batch lớn $B$ thành các "lô ảo" (virtual batches) nhỏ hơn $B_V$ (thường là $128$ hoặc $256$). Sau đó tính trung bình $\\mu$ và phương sai $\\sigma^2$ độc lập trên từng $B_V$, nhưng cập nhật trọng số chung. Kỹ thuật này vừa tận dụng sức mạnh tính toán song song của GPU, vừa duy trì độ nhiễu điều hòa giúp mô hình chống overfit cực tốt!</p>
            `
        },
        {
            id: 6,
            badge: 'Câu 06 · Chuẩn Hóa Phần Dư',
            q: 'Tại sao kết nối tắt (residual connection) trong Feature Transformer lại nhân với hệ số chuẩn hóa $\\sqrt{0.5}$?',
            a: `
                <p><strong>Chứng minh toán học:</strong> Giả sử hai biến ngẫu nhiên độc lập $X$ (tín hiệu đi thẳng) và $Y$ (tín hiệu sau khối GLU) đều đã được chuẩn hóa về phương sai đơn vị: $\\text{Var}(X) = 1$ và $\\text{Var}(Y) = 1$.</p>
                <p>Khi cộng hai tín hiệu này: $\\text{Var}(X + Y) = \\text{Var}(X) + \\text{Var}(Y) = 1 + 1 = 2$.</p>
                <p>Nếu mạng có nhiều tầng residual nối tiếp nhau, phương sai tín hiệu sẽ tăng gấp đôi qua mỗi tầng ($2^L$), gây ra hiện tượng bùng nổ biên độ tín hiệu (signal explosion). Để giữ cho phương sai luôn bằng 1 sau khi cộng:</p>
                <p>$$\\text{Var}\\left( (X + Y) \\cdot \\sqrt{0.5} \\right) = (\\sqrt{0.5})^2 \\cdot \\text{Var}(X + Y) = 0.5 \\cdot 2 = 1.0$$</p>
                <p>Hệ số $\\sqrt{0.5} \\approx 0.7071$ đảm bảo sóng lan truyền ổn định suốt chiều sâu của mạng mà không bị suy hao hay bùng nổ.</p>
            `
        },
        {
            id: 7,
            badge: 'Câu 07 · Local vs Global Interpretability',
            q: 'Sự khác biệt giữa Giải thích Cục bộ (Local) và Toàn cục (Global) trong TabNet được tính toán như thế nào?',
            a: `
                <p><strong>1. Giải thích Cục bộ (Local / Instance-wise):</strong></p>
                <p>Dành riêng cho một mẫu dữ liệu cụ thể $b$ (ví dụ: hồ sơ vay của anh Nguyễn Văn A). Ta tính ma trận mặt nạ tổng hợp $M_{agg-b,j}$:</p>
                <p>$$M_{agg-b,j} = \\frac{\\sum_{i=1}^{N_{steps}} \\eta_b[i] M_{b,j}[i]}{\\sum_{j=1}^D \\sum_{i=1}^{N_{steps}} \\eta_b[i] M_{b,j}[i]}$$</p>
                <p>Trong đó $\\eta_b[i] = \\sum_{c=1}^{N_d} \\text{ReLU}(d_{b,c}[i])$ là mức độ đóng góp của bước $i$. Kết quả cho biết: Đối với riêng anh A, Thu nhập đóng góp 65%, Điểm tín dụng đóng góp 35%.</p>
                <p><strong>2. Giải thích Toàn cục (Global Interpretability):</strong></p>
                <p>Lấy trung bình cộng của $M_{agg-b,j}$ trên toàn bộ tập dữ liệu kiểm thử: $M_{global,j} = \\frac{1}{N_{test}} \\sum_{b=1}^{N_{test}} M_{agg-b,j}$. Cho ta bảng xếp hạng độ quan trọng của đặc trưng tương tự Feature Importance của Random Forest!</p>
            `
        },
        {
            id: 8,
            badge: 'Câu 08 · Tốc Độ & Tài Nguyên',
            q: 'So sánh tốc độ huấn luyện và suy luận giữa TabNet và LightGBM / XGBoost trên thực tế?',
            a: `
                <p><strong>Đánh giá khách quan:</strong></p>
                <ul>
                    <li><strong>Thời gian huấn luyện (Training Time):</strong> LightGBM và XGBoost nhanh hơn TabNet từ <strong>5 đến 20 lần</strong> trên CPU/GPU với tập dữ liệu nhỏ và vừa. TabNet là một mạng Deep Learning nhiều bước lặp tuần tự nên đòi hỏi GPU mạnh và nhiều epoch để tối ưu hóa trọng số.</li>
                    <li><strong>Thời gian suy luận (Inference Latency):</strong> Cây quyết định duyệt qua các nút rẽ nhánh nhị phân cực nhanh ($O(\\text{depth})$), phù hợp hệ thống tài chính yêu cầu độ trễ dưới mili-giây. TabNet cần tính toán ma trận qua $N_{steps}$ bước.</li>
                    <li><strong>Lợi thế của TabNet:</strong> Khả năng học Continual Learning (cập nhật khi có dữ liệu mới dạng streaming mà không cần huấn luyện lại từ đầu) và khả năng huấn luyện Bán Giám Sát (Semi-supervised) khi có hàng triệu dòng chưa gán nhãn!</li>
                </ul>
            `
        },
        {
            id: 9,
            badge: 'Câu 09 · Self-Supervised Learning',
            q: 'Kiến trúc TabNet Decoder hoạt động ra sao và vì sao hàm mất mát tự giám sát phải chia cho phương sai mẫu $\\sigma_j^2$?',
            a: `
                <p><strong>Cơ chế tự giám sát:</strong> Lấy cảm hứng từ Masked Language Model (BERT), TabNet tạo ra ma trận nhị phân $S \\in \\{0, 1\\}^{B \\times D}$ theo phân phối Bernoulli với xác suất $p_{mask}$ (ví dụ che $20\\%$ số ô).</p>
                <p>Encoder nhận dữ liệu bị che: $(1 - S) \\odot f$. Decoder gồm các khối Feature Transformer tái tạo lại giá trị các ô bị che: $\\hat{f}$.</p>
                <p><strong>Hàm mất mát:</strong></p>
                <p>$$L_{unsup} = \\sum_{b=1}^B \\sum_{j=1}^D \\left| \\frac{(\\hat{f}_{b,j} - f_{b,j}) \\cdot S_{b,j}}{\\sqrt{\\frac{1}{B}\\sum_{b=1}^B (f_{b,j} - \\mu_j)^2}} \\right|^2$$</p>
                <p><strong>Tại sao phải chia cho độ lệch chuẩn:</strong> Trên bảng dữ liệu, cột Thu nhập có thể lên tới hàng chục triệu ($10^7$), trong khi cột Tuổi chỉ từ $20 - 70$. Nếu không chuẩn hóa bằng $\\sigma_j$, hàm mất mát sẽ bị chi phối $99.9\\%$ bởi các cột có thang đo lớn, bỏ quên hoàn toàn các cột có giá trị nhỏ!</p>
            `
        },
        {
            id: 10,
            badge: 'Câu 10 · Nhược Điểm & Giới Hạn',
            q: 'Trong những trường hợp nào ta KHÔNG NÊN dùng TabNet mà nên chọn GBDT (XGBoost/LightGBM)?',
            a: `
                <p><strong>3 tình huống nên tránh TabNet:</strong></p>
                <ol>
                    <li><strong>Dữ liệu quá nhỏ ($< 5,000$ dòng):</strong> Deep Learning nói chung và TabNet nói riêng cần đủ lượng mẫu để huấn luyện hàng triệu tham số. Trên tập dữ liệu nhỏ, Random Forest hoặc LightGBM với tham số mặc định gần như luôn đánh bại TabNet.</li>
                    <li><strong>Hạn chế về hạ tầng phần cứng:</strong> Nếu không có GPU và chỉ chạy trên máy chủ CPU giá rẻ, chi phí huấn luyện TabNet là quá đắt đỏ so với LightGBM (chỉ mất vài giây).</li>
                    <li><strong>Bài toán cần triển khai tức thì:</strong> GBDT hầu như không cần tinh chỉnh siêu tham số phức tạp (out-of-the-box performance rất cao), trong khi TabNet đòi hỏi tinh chỉnh kỹ lưỡng $N_{steps}, N_a, N_d, \\gamma, \\lambda_{sparse}$ và learning rate scheduler.</li>
                </ol>
            `
        },
        {
            id: 11,
            badge: 'Câu 11 · Cấu Trúc Khối Nơ-ron',
            q: 'Tại sao Feature Transformer lại chia thành 2 tầng Dùng Chung (Shared) và 2 tầng Phụ Thuộc Bước (Step-dependent)?',
            a: `
                <p><strong>Thiết kế cân bằng tham số:</strong></p>
                <ul>
                    <li>Nếu <strong>toàn bộ các tầng đều dùng chung</strong>: Mô hình sẽ không có đủ dung lượng độc lập để học các đặc trưng con chuyên biệt cho từng bước ra quyết định.</li>
                    <li>Nếu <strong>toàn bộ các tầng đều độc lập</strong>: Số lượng tham số của mạng sẽ bùng nổ tỉ lệ thuận với $N_{steps}$ (ví dụ 7 bước thì tham số tăng gấp 7 lần), dẫn đến việc mô hình dễ bị overfit và tốc độ huấn luyện giảm sút.</li>
                </ul>
                <p>Thiết kế tỷ lệ 2-2 là điểm giao thoa tối ưu: 2 tầng đầu chia sẻ tri thức nền tảng về cấu trúc tương tác cột của bảng, trong khi 2 tầng sau đóng vai trò là "chuyên gia nhánh" phân tích sâu vào tập con đặc trưng đã được lọc bởi mặt nạ $M[i]$.</p>
            `
        },
        {
            id: 12,
            badge: 'Câu 12 · Sparsity Regularization',
            q: 'Hàm tổn thất độ thưa $L_{sparse}$ dựa trên Entropy hoạt động thế nào để ép mặt nạ thưa hơn?',
            a: `
                <p><strong>Công thức toán học:</strong></p>
                <p>$$L_{sparse} = \\frac{1}{N_{steps} \\cdot B} \\sum_{i=1}^{N_{steps}} \\sum_{b=1}^B \\sum_{j=1}^D - M_{b,j}[i] \\log \\left( M_{b,j}[i] + \\epsilon \\right)$$</p>
                <p><strong>Bản chất:</strong> Đây chính là công thức Entropy Shannon của vector xác suất $M_b[i]$.</p>
                <ul>
                    <li>Khi các trọng số bị phân tán đều ra tất cả các đặc trưng (ví dụ 10 đặc trưng mỗi đặc trưng nhận $0.1$), Entropy đạt giá trị cực đại $\\to$ Phạt tổn thất rất nặng!</li>
                    <li>Khi chỉ có đúng 1 đặc trưng nhận giá trị $1.0$ và 9 đặc trưng còn lại bằng $0.0$, ta có $-1.0 \\log(1) - 0 = 0 \\to$ Hàm mất mát đạt cực tiểu bằng 0!</li>
                </ul>
                <p>Nhờ hệ số $\\lambda_{sparse}$ cộng vào tổng hàm mất mát, thuật toán ép mặt nạ phải co cụm lại, chỉ dồn xác suất vào ít đặc trưng nhất có thể.</p>
            `
        },
        {
            id: 13,
            badge: 'Câu 13 · Categorical Embeddings',
            q: 'TabNet xử lý các đặc trưng phân loại (Categorical Features) như thế nào? Có cần dùng One-Hot Encoding không?',
            a: `
                <p><strong>Không cần One-Hot Encoding!</strong></p>
                <p>One-Hot Encoding trên các cột có số lượng danh mục lớn (high cardinality, ví dụ Mã bưu điện có hàng ngàn giá trị) sẽ làm bùng nổ số chiều ma trận và làm loãng không gian biểu diễn.</p>
                <p>TabNet sử dụng <strong>Trainable Embeddings (Bảng nhúng khả vi)</strong>: Mỗi giá trị phân loại được ánh xạ thành một vector thực $d_{emb}$ chiều (thường từ $1$ đến vài chục chiều tùy theo cardinality). Các vector nhúng này được học đồng thời thông qua backpropagation, giúp mô hình nắm bắt được sự tương đồng ngữ nghĩa giữa các danh mục (ví dụ: Thành phố Hà Nội và TP.HCM sẽ có vector gần nhau hơn so với một huyện vùng sâu).</p>
            `
        },
        {
            id: 14,
            badge: 'Câu 14 · Thực Nghiệm Causal Features',
            q: 'Thực nghiệm trên các tập dữ liệu nhân tạo (Syn1 - Syn6) trong bài báo chứng minh điều gì vượt trội của TabNet?',
            a: `
                <p><strong>Bản chất thực nghiệm Syn:</strong> Các tác giả cố tình tạo ra dữ liệu nhân tạo với 10 đặc trưng ($X_1 \\dots X_{10}$), nhưng nhãn $Y$ chỉ phụ thuộc toán học vào một tập con xác định:</p>
                <ul>
                    <li><strong>Syn1:</strong> $Y = \\text{sign}(X_1 X_2)$. Chỉ phụ thuộc vào $X_1$ và $X_2$, 8 đặc trưng còn lại là nhiễu thuần túy.</li>
                    <li><strong>Syn2:</strong> $Y$ chỉ phụ thuộc vào $X_3, X_4, X_5, X_6$.</li>
                    <li><strong>Syn3:</strong> Phụ thuộc có điều kiện: Nếu $X_1 > 0$ thì xét $X_2, X_3$, ngược lại xét $X_4, X_5$.</li>
                </ul>
                <p><strong>Kết quả:</strong> TabNet đạt điểm AUC gần như tuyệt đối ($99.9\\% - 100\\%$) và ma trận mặt nạ $M_{agg}$ hiển thị <strong>bằng 0 tuyệt đối</strong> ở tất cả các đặc trưng nhiễu! Trong khi MLP thông thường bị các cột nhiễu làm sai lệch quyết định và đạt kết quả kém hơn hẳn.</p>
            `
        },
        {
            id: 15,
            badge: 'Câu 15 · Hướng Phát Triển Mới',
            q: 'Nếu hội đồng yêu cầu đề xuất hướng cải tiến cho TabNet trong tương lai, nhóm sẽ đề xuất những kỹ thuật nào?',
            a: `
                <p><strong>3 hướng cải tiến đột phá từ các nghiên cứu 2023 - 2026:</strong></p>
                <ol>
                    <li><strong>Thay thế Sparsemax bằng $\\alpha$-Entmax:</strong> Entmax với tham số $\\alpha \\in (1, 2)$ cho phép điều chỉnh độ mềm dẻo của độ thưa một cách liên tục thay vì chỉ cố định ở $\\alpha=2$ như Sparsemax.</li>
                    <li><strong>Tích hợp Cơ Chế In-Context Learning (TabPFN):</strong> Kết hợp khả năng chọn đặc trưng thưa của TabNet với mô hình nền tảng Prior-data Fitted Networks (PFN) để suy luận trực tiếp không cần huấn luyện lại trên tập dữ liệu nhỏ.</li>
                    <li><strong>Cơ chế Dynamic Steps với Early Stopping:</strong> Cho phép từng mẫu dữ liệu tự quyết định số bước suy luận (mẫu dễ chỉ cần 1 bước, mẫu khó phân vân cần 5 bước) để tiết kiệm $40\\%$ chi phí tính toán suy luận trên máy chủ sản xuất!</li>
                </ol>
            `
        }
    ];

    window.toggleQA = function(id) {
        const card = document.getElementById(`qa-card-${id}`);
        if (card) {
            card.classList.toggle('open');
        }
    };

    function renderQA(filterText = '') {
        const container = document.getElementById('qa-accordion-container');
        if (!container) return;

        const filtered = qaData.filter(item => {
            const fullText = (item.q + ' ' + item.a + ' ' + item.badge).toLowerCase();
            return fullText.includes(filterText.toLowerCase());
        });

        if (filtered.length === 0) {
            container.innerHTML = `
                <div style="text-align: center; padding: 40px; color: var(--text-tertiary);">
                    Không tìm thấy câu hỏi phù hợp với từ khóa "${filterText}".
                </div>
            `;
            return;
        }

        container.innerHTML = filtered.map(item => `
            <div class="qa-card" id="qa-card-${item.id}">
                <div class="qa-question" onclick="toggleQA(${item.id})">
                    <div style="display: flex; align-items: center; gap: 8px;">
                        <span class="qa-badge">${item.badge}</span>
                        <span>${item.q}</span>
                    </div>
                    <svg class="qa-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="6 9 12 15 18 9"></polyline>
                    </svg>
                </div>
                <div class="qa-answer">
                    ${item.a}
                </div>
            </div>
        `).join('');

        if (window.renderMathInElement) {
            window.renderMathInElement(container, {
                delimiters: [
                    {left: '$$', right: '$$', display: true},
                    {left: '$', right: '$', display: false}
                ],
                throwOnError: false
            });
        }
    }

    document.addEventListener('DOMContentLoaded', () => {
        renderQA();

        const searchInput = document.getElementById('qa-search-input');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                renderQA(e.target.value);
            });
        }
    });
})();
