dữ liệu (Hudson and Manning 2018) và học tăng cường (reinforcement learning) (Mott et al. 2019) khi tìm kiếm một tập hợp con nhỏ các thông tin liên quan trong không gian đầu vào nhiều chiều.

**Lựa chọn đặc trưng (Feature selection):** Chúng tôi sử dụng một mặt nạ có thể học được <<<MATH_TOKEN_0015>>> cho việc lựa chọn mềm (soft selection) các đặc trưng nổi bật. Thông qua việc chọn lọc thưa các đặc trưng quan trọng nhất, dung lượng học tập của một bước quyết định sẽ không bị lãng phí vào các đặc trưng không liên quan, nhờ đó mô hình trở nên tối ưu hóa về mặt tham số hơn. 

Phép áp mặt nạ được thực hiện theo dạng nhân trực tiếp: $M[i] \cdot f$. Chúng tôi sử dụng một khối biến đổi chú ý (attentive transformer, xem Hình 4) để thu được các mặt nạ từ các đặc trưng đã xử lý ở bước liền trước:
<<<MATH_TOKEN_0016>>>
<<<MATH_TOKEN_0017>>>
Hàm chuẩn hóa sparsemax (Martins and Astudillo 2016) khuyến khích tính thưa thớt bằng cách ánh xạ phép chiếu Euclidean lên đơn hình xác suất (probabilistic simplex), vốn cho thấy hiệu năng vượt trội và hoàn toàn tương thích với mục tiêu lựa chọn đặc trưng thưa phục vụ khả năng giải thích. Lưu ý rằng:
<<<MATH_TOKEN_0018>>>
<<<MATH_TOKEN_0019>>>
Khối biến đổi chú ý được biểu diễn trong Hình 4 sử dụng một lớp liên kết đầy đủ (FC layer), tiếp nối bởi chuẩn hóa theo lô (BN). $P[i]$ là số hạng tỷ lệ tiên nghiệm (prior scale term), phản ánh mức độ một đặc trưng cụ thể đã được sử dụng ở các bước trước:
<<<MATH_TOKEN_0020>>>
trong đó <<<MATH_TOKEN_0021>>> là một tham số nới lỏng (relaxation parameter) <<<MATH_TOKEN_0022>>>. Khi <<<MATH_TOKEN_0023>>>, một đặc trưng bị ép buộc chỉ được sử dụng tại một bước quyết định duy nhất; và khi $\gamma$ tăng lên, mô hình linh hoạt hơn trong việc tái sử dụng một đặc trưng qua nhiều bước quyết định. 

<<<MATH_TOKEN_0024>>> được khởi tạo toàn bộ bằng 1, <<<MATH_TOKEN_0025>>> mà không có bất kỳ giả định tiên nghiệm nào về các đặc trưng bị che. Nếu một số đặc trưng không được sử dụng (như trong học tự giám sát), các phần tử tương ứng của <<<MATH_TOKEN_0026>>> sẽ được đặt bằng <<<MATH_TOKEN_0027>>> nhằm hỗ trợ quá trình học của mô hình. 

Để kiểm soát chặt chẽ hơn nữa độ thưa thớt của các đặc trưng được chọn, chúng tôi đề xuất số hạng điều chuẩn độ thưa (sparsity regularization) dưới dạng entropy (Grandvalet and Bengio 2004):
<<<MATH_TOKEN_0028>>>
trong đó $\epsilon$ là một số rất nhỏ để đảm bảo độ ổn định số học. Chúng tôi cộng số hạng điều chuẩn độ thưa này vào hàm mất mát tổng thể với hệ số $\lambda_{\text{sparse}}$. Tính thưa thớt cung cấp một độ thiên vị quy nạp (inductive bias) rất thuận lợi đối với các tập dữ liệu có phần lớn đặc trưng bị dư thừa.

**Xử lý đặc trưng (Feature processing):** Chúng tôi xử lý các đặc trưng đã qua chọn lọc bằng một khối biến đổi đặc trưng (feature transformer, xem Hình 4) và sau đó phân tách thành đầu ra của bước quyết định cùng thông tin chuyển tiếp cho bước tiếp theo:
<<<MATH_TOKEN_0029>>>
trong đó <<<MATH_TOKEN_0030>>> và $a[i] \in \mathbb{R}^{B \times N_a}$. Để đảm bảo học tập hiệu quả về tham số, bền vững và có dung lượng cao, một khối biến đổi đặc trưng cần bao gồm các lớp được chia sẻ qua tất cả các bước quyết định (vì cùng các đặc trưng đầu vào được truyền qua các bước quyết định khác nhau), cũng như các lớp phụ thuộc riêng vào từng bước quyết định.

![Hình 4: (a) Bộ mã hóa TabNet, (b) Bộ giải mã TabNet, (c) Ví dụ khối Feature Transformer, (d) Ví dụ khối Attentive Transformer.](figures/figure_04.png)

Figure 4: (a) TabNet encoder, composed of a feature transformer, an attentive transformer and feature masking. A split block divides the processed representation to be used by the attentive transformer of the subsequent step as well as for the overall output. For each step, the feature selection mask provides interpretable information about the model’s functionality, and the masks can be aggregated to obtain global feature important attribution. (b) TabNet decoder, composed of a feature transformer block at each step. (c) A feature transformer block example – 4-layer network is shown, where 2 are shared across all decision steps and 2 are decision step-dependent. Each layer is composed of a fully-connected (FC) layer, BN and GLU nonlinearity. (d) An attentive transformer block example – a single layer mapping is modulated with a prior scale information which aggregates how much each feature has been used before the current decision step. sparsemax (Martins and Astudillo 2016) is used for normalization of the coefficients, resulting in sparse selection of the salient features.

*Chi tiết kiến trúc trong Hình 4:*
- **(a) Bộ mã hóa TabNet (TabNet encoder):** Gồm khối biến đổi đặc trưng (feature transformer), khối biến đổi chú ý (attentive transformer) và cơ chế che đặc trưng (feature masking). Khối Split phân tách biểu diễn đã xử lý thành thông tin chuyển cho attentive transformer ở bước sau và thông tin tổng hợp cho đầu ra.
- **(b) Bộ giải mã TabNet (TabNet decoder):** Gồm một khối feature transformer tại mỗi bước để tái tạo các đặc trưng ban đầu.
- **(c) Khối Feature Transformer:** Mạng 4 lớp gồm 2 lớp chia sẻ chung cho toàn bộ các bước quyết định và 2 lớp riêng cho từng bước. Mỗi lớp gồm tầng FC, BN và hàm kích hoạt phi tuyến GLU (Gated Linear Unit).
- **(d) Khối Attentive Transformer:** Một tầng ánh xạ đơn lớp được điều biến bởi thông tin thang tỷ lệ tiên nghiệm (prior scale) tổng hợp mức độ sử dụng của từng đặc trưng trước bước hiện tại. Chuẩn hóa sparsemax được sử dụng để tạo ra các hệ số thưa thớt cho các đặc trưng nổi bật.

Hình 4(c) minh họa việc ghép nối 2 lớp chia sẻ chung và 2 lớp riêng cho từng bước quyết định. Mỗi lớp FC được theo sau bởi BN và hàm kích hoạt phi tuyến Gated Linear Unit (GLU) (Dauphin et al. 2016), cuối cùng kết nối với một kết nối tắt chuẩn hóa (normalized residual connection) nhân với hệ số $\sqrt{0.5}$. Chuẩn hóa với $\sqrt{0.5}$ giúp ổn định quá trình học bằng cách đảm bảo phương sai trong toàn mạng không bị biến động quá mạnh (Gehring et al. 2017). 

Để tăng tốc độ huấn luyện, chúng tôi sử dụng kích thước lô lớn với BN. Do đó, ngoại trừ lớp áp dụng cho các đặc trưng đầu vào, chúng tôi sử dụng dạng Ghost BN (Hoffer, Hubara, and Soudry 2017) với kích thước lô ảo (virtual batch size) <<<MATH_TOKEN_0031>>> và hệ số đà (momentum) <<<MATH_TOKEN_0032>>>. Đối với các đặc trưng đầu vào, chúng tôi nhận thấy lợi ích của phép lấy trung bình phương sai thấp nên không áp dụng Ghost BN. 

Cuối cùng, lấy cảm hứng từ cơ chế tổng hợp dạng cây quyết định như trong Hình 3, chúng tôi xây dựng vector nhúng quyết định tổng thể (overall decision embedding):
<<<MATH_TOKEN_0033>>>
<<<MATH_TOKEN_0034>>>
và sau đó áp dụng phép biến đổi tuyến tính:
<<<MATH_TOKEN_0035>>>
để thu được ánh xạ đầu ra cuối cùng (đối với đầu ra phân loại rời rạc, chúng tôi áp dụng thêm hàm softmax trong khi huấn luyện và argmax khi suy luận).

**Khả năng giải thích (Interpretability):** Các mặt nạ lựa chọn đặc trưng của TabNet giúp làm sáng tỏ những đặc trưng được chọn tại từng bước. Nếu:
<<<MATH_TOKEN_0036>>>
thì đặc trưng thứ <<<MATH_TOKEN_0037>>> của mẫu thứ <<<MATH_TOKEN_0038>>> sẽ không có bất kỳ đóng góp nào vào quyết định. Nếu <<<MATH_TOKEN_0039>>> là một hàm tuyến tính, hệ số $M[i]_{b,j}$ sẽ tương ứng trực tiếp với độ quan trọng của đặc trưng $f_{b,j}$. Mặc dù mỗi bước quyết định sử dụng các phép biến đổi phi tuyến:
<<<MATH_TOKEN_0040>>>
<<<MATH_TOKEN_0041>>>
nhưng đầu ra của chúng lại được kết hợp tuyến tính ở giai đoạn sau. Chúng tôi hướng tới việc định lượng tầm quan trọng đặc trưng tổng hợp (aggregate feature importance) bên cạnh việc phân tích riêng lẻ từng bước. 

Việc kết hợp các mặt nạ ở các bước khác nhau đòi hỏi một hệ số thể hiện trọng số tầm quan trọng tương đối của từng bước trong quyết định chung. Chúng tôi đề xuất:
<<<MATH_TOKEN_0042>>>
đo lường mức đóng góp tại bước quyết định thứ <<<MATH_TOKEN_0043>>> cho mẫu thứ <<<MATH_TOKEN_0044>>>. Theo trực giác, nếu <<<MATH_TOKEN_0045>>>, thì toàn bộ các đặc trưng tại bước quyết định thứ <<<MATH_TOKEN_0046>>> sẽ đóng góp bằng 0 vào quyết định tổng thể. Khi giá trị này tăng lên, bước đó đóng vai trò lớn hơn trong tổ hợp tuyến tính chung. 

Nhân mặt nạ quyết định tại mỗi bước với hệ số trọng số tương ứng, chúng tôi thu được mặt nạ tầm quan trọng đặc trưng tổng hợp (aggregate feature importance mask) $M_{\text{agg}}$.

**Học tự giám sát trên dữ liệu bảng (Tabular self-supervised learning):** Chúng tôi đề xuất kiến trúc bộ giải mã (decoder) để tái tạo các đặc trưng bảng từ các biểu diễn đã được mã hóa bởi TabNet. Bộ giải mã bao gồm các khối biến đổi đặc trưng tiếp nối bởi các lớp FC tại mỗi bước quyết định. Các đầu ra được cộng dồn lại để thu được các đặc trưng tái tạo. 

Chúng tôi đề xuất tác vụ dự đoán các cột đặc trưng bị thiếu dựa trên các cột còn lại. Xét một mặt nạ nhị phân $S \in \{0, 1\}^{B \times D}$. Bộ mã hóa TabNet nhận đầu vào là $(1 - S) \cdot f$ và bộ giải mã xuất ra các đặc trưng tái tạo $S \cdot \hat{f}$. Chúng tôi khởi tạo:
<<<MATH_TOKEN_0047>>>
trong bộ mã hóa để mô hình chỉ tập trung vào các đặc trưng đã biết, và lớp FC cuối cùng của bộ giải mã được nhân với $S$ để xuất ra các đặc trưng chưa biết.

Hàm mất mát tái tạo trong giai đoạn tự giám sát được định nghĩa là:
<<<MATH_TOKEN_0048>>>
Việc chuẩn hóa bằng độ lệch chuẩn của dữ liệu thực tế (ground truth) mang lại lợi ích lớn do các đặc trưng có thể có thang đo giá trị rất khác nhau. Chúng tôi lấy mẫu $S_{b,j}$ độc lập từ phân phối Bernoulli với tham số:
<<<MATH_TOKEN_0053>>>
tại mỗi vòng lặp.

---

### 4. Thực nghiệm (Experiments)

Chúng tôi nghiên cứu TabNet trên một phổ rộng các bài toán bao gồm cả phân loại và hồi quy, đặc biệt là trên các bộ tiêu chuẩn đánh giá (benchmarks) đã được công bố. Đối với tất cả các tập dữ liệu, các biến phân loại được ánh xạ thành một vector nhúng vô hướng có thể huấn luyện, và các cột số thực được đưa trực tiếp vào mô hình mà không cần tiền xử lý. 

Chúng tôi sử dụng các hàm mất mát tiêu chuẩn: hàm mất mát cross-entropy softmax cho phân loại và sai số toàn phương trung bình (MSE) cho hồi quy, huấn luyện mô hình cho đến khi hội tụ. Các siêu tham số của TabNet được tối ưu hóa trên tập kiểm định (validation set) và được liệt kê chi tiết trong Phụ lục. Hiệu năng của TabNet không quá nhạy cảm với hầu hết các siêu tham số như đã chỉ ra qua các nghiên cứu loại trừ (ablation studies). Chúng tôi sử dụng thuật toán tối ưu hóa Adam (Kingma and Ba 2014) và khởi tạo đều Glorot cho tất cả các mô hình.

#### Lựa chọn đặc trưng theo từng mẫu (Instance-wise Feature Selection)

<<<MATH_TOKEN_0049>>>

| Mô hình | Syn1 | Syn2 | Syn3 | Syn4 | Syn5 | Syn6 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| Không chọn đặc trưng (No selection) | <<<MATH_TOKEN_0050>>> | .789 ± .003 | .854 ± .004 | .558 ± .021 | .662 ± .013 | .692 ± .015 |
| Tổ hợp cây (Tree Ensembles) | .574 ± .101 | .872 ± .003 | <<<MATH_TOKEN_0051>>> | .684 ± .017 | .741 ± .004 | .771 ± .031 |
| Chuẩn hóa Lasso (Lasso-regularized) | .498 ± .006 | .555 ± .061 | .886 ± .003 | .512 ± .031 | .691 ± .024 | .727 ± .025 |
| L2X (Chen et al. 2018) | .498 ± .005 | .823 ± .029 | .862 ± .009 | .678 ± .024 | .709 ± .008 | .827 ± .017 |
| INVASE (<<<MATH_TOKEN_0052>>>) | **.690 ± .006** | .877 ± .003 | **.902 ± .003** | .787 ± .004 | .784 ± .005 | .877 ± .003 |
| Toàn cục (Global) | .686 ± .005 | .873 ± .003 | .900 ± .003 | .774 ± .006 | .784 ± .005 | .858 ± .004 |
| **TabNet** | .682 ± .005 | **.892 ± .004** | .897 ± .003 | **.776 ± .017** | **.789 ± .009** | **.878 ± .004** |

Table 1: Mean and std. of test area under the receiving operating characteristic curve (AUC) on 6 synthetic datasets from (Chen et al. 2018), for TabNet vs. other feature selection-based DNN models: No sel.: using all features without any feature selection, Global: using only globally-salient features, Tree Ensembles (Geurts, Ernst, and Wehenkel 2006), Lasso-regularized model, L2X (Chen et al. 2018) and INVASE (Yoon, Jordon, and van der Schaar 2019). Bold numbers denote the best for each dataset.
*(Bảng 1: Giá trị trung bình và độ lệch chuẩn của diện tích dưới đường cong ROC (AUC) trên tập kiểm thử cho 6 tập dữ liệu tổng hợp từ Chen et al. (2018), so sánh giữa TabNet và các mô hình DNN dựa trên lựa chọn đặc trưng khác).*
