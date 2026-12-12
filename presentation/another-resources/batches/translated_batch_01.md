# TabNet: Học Dữ Liệu Bảng với Cơ Chế Chú Ý Có Thể Giải Thích Được (Attentive Interpretable Tabular Learning)

**Sercan O. Arık, Tomas Pfister**  
Google Cloud AI  
Sunnyvale, CA  
soarik@google.com, tpfister@google.com  

---

### Tóm tắt

Chúng tôi đề xuất một kiến trúc học sâu chuẩn tắc (canonical deep learning architecture) mới, hiệu năng cao và có khả năng giải thích được dành cho dữ liệu dạng bảng (tabular data), mang tên **TabNet**. TabNet sử dụng cơ chế chú ý tuần tự (sequential attention) để lựa chọn những đặc trưng cần suy luận tại mỗi bước ra quyết định (decision step), qua đó mang lại khả năng giải thích trực quan và tối ưu hóa hiệu quả học tập do dung lượng mô hình được tập trung vào các đặc trưng nổi bật nhất. Chúng tôi chứng minh rằng TabNet vượt trội hơn các biến thể khác trên nhiều tập dữ liệu dạng bảng đa dạng chưa bão hòa hiệu năng, đồng thời cung cấp khả năng quy gán đặc trưng (feature attribution) có thể diễn giải được cùng những hiểu biết sâu sắc về hành vi toàn cục của mô hình. Cuối cùng, chúng tôi minh chứng hiệu quả của học tự giám sát (self-supervised learning) cho dữ liệu dạng bảng, giúp cải thiện đáng kể hiệu năng khi nguồn dữ liệu không gắn nhãn dồi dào.

---

### 1. Giới thiệu

Mạng nơ-ron sâu (DNN) đã đạt được những thành công vang dội trên dữ liệu hình ảnh (He et al. 2015), văn bản (Lai et al. 2015) và âm thanh (Amodei et al. 2015). Trong các lĩnh vực này, các kiến trúc chuẩn tắc giúp mã hóa dữ liệu thô thành các biểu diễn mang ý nghĩa đã thúc đẩy tiến bộ nhanh chóng. Tuy nhiên, một kiểu dữ liệu phổ biến vẫn chưa chứng kiến thành công tương tự với một kiến trúc chuẩn tắc là **dữ liệu dạng bảng**.

Mặc dù là kiểu dữ liệu phổ biến nhất trong các ứng dụng AI thực tế (bao gồm các đặc trưng phân loại và số thực) (Chui et al. 2018), học sâu cho dữ liệu bảng vẫn chưa được khai thác tương xứng, trong khi các biến thể của cây quyết định tổ hợp (ensemble decision trees - DT) vẫn thống trị hầu hết các bài toán thực tế (Bansal 2020). Nguyên nhân là gì? 
Thứ nhất, các phương pháp dựa trên cây quyết định sở hữu những ưu thế rõ rệt: 
1. Chúng có hiệu quả biểu diễn cao đối với các đa tạp quyết định (decision manifolds) có ranh giới xấp xỉ siêu phẳng (hyperplane boundaries) — vốn rất phổ biến trong dữ liệu bảng;
2. Chúng có tính diễn giải rất cao ở dạng cơ bản (ví dụ: truy vết các nút quyết định) và có các phương pháp giải thích hậu kiểm (post-hoc explainability) phổ biến cho dạng tổ hợp (ensemble), ví dụ như SHAP (Lundberg, Erion, and Lee 2018);
3. Chúng huấn luyện rất nhanh.

Thứ hai, các kiến trúc DNN đề xuất trước đây chưa thực sự phù hợp với dữ liệu dạng bảng: ví dụ như các lớp tích chập xếp chồng (convolutional layers) hay perceptron đa lớp (MLPs) thường bị thừa tham số nghiêm trọng (vastly overparametrized) — sự thiếu hụt độ thiên vị quy nạp (inductive bias) thích hợp thường khiến chúng không tìm được nghiệm tối ưu trên các đa tạp quyết định dạng bảng (Goodfellow, Bengio, and Courville 2016; Shavitt and Segal 2018; Xu et al. 2019).

Tuy nhiên, DNN lại sở hữu tiềm năng to lớn, đặc biệt đối với các tập dữ liệu quy mô lớn (Hestness et al. 2017). Ngoài ra, khác với thuật toán học cây rời rạc, DNN cho phép học đầu-cuối (end-to-end learning) dựa trên thuật toán hạ độ dốc (gradient descent), mang lại nhiều lợi ích vượt trội:
1. Mã hóa hiệu quả đồng thời nhiều kiểu dữ liệu (chẳng hạn kết hợp hình ảnh với dữ liệu bảng);
2. Giảm thiểu nhu cầu kỹ nghệ đặc trưng thủ công (feature engineering) — vốn là công đoạn cốt lõi trong các mô hình học máy dựa trên cây;
3. Học trực tuyến từ luồng dữ liệu (streaming data);
4. Quan trọng nhất, các mô hình đầu-cuối cho phép học biểu diễn (representation learning), mở ra nhiều kịch bản ứng dụng giá trị như thích ứng miền hiệu quả về dữ liệu (domain adaptation) (Goodfellow, Bengio, and Courville 2016), mô hình hóa tạo sinh (generative modeling) (Radford, Metz, and Chintala 2015), và học bán giám sát (semi-supervised learning) (Dai et al. 2017).

Chúng tôi đề xuất một kiến trúc mạng nơ-ron sâu chuẩn tắc mới cho dữ liệu dạng bảng mang tên **TabNet**. Các đóng góp chính gồm có:

1. TabNet nhận trực tiếp dữ liệu bảng thô mà không cần bất kỳ tiền xử lý phức tạp nào và được huấn luyện bằng tối ưu hóa hạ độ dốc, cho phép tích hợp linh hoạt vào các pipeline học đầu-cuối.
2. TabNet sử dụng cơ chế chú ý tuần tự (sequential attention) để chọn các đặc trưng phục vụ suy luận tại mỗi bước ra quyết định, mang lại khả năng diễn giải và hiệu quả học tập cao hơn do dung lượng mô hình chỉ tập trung vào các đặc trưng quan trọng nhất (xem Hình 1). Cơ chế chọn đặc trưng này mang tính chất từng mẫu (instance-wise), tức có thể khác nhau giữa các mẫu đầu vào; khác với các phương pháp chọn đặc trưng từng mẫu trước đây như (Chen et al. 2018) hay (Yoon, Jordon, and van der Schaar 2019), TabNet sử dụng một kiến trúc học sâu duy nhất cho cả khâu chọn đặc trưng lẫn suy luận.
3. Các lựa chọn thiết kế trên mang lại hai đặc tính nổi bật: (i) TabNet vượt trội hoặc ngang ngửa với các mô hình học bảng hiện đại nhất trên nhiều tập dữ liệu phân loại và hồi quy thuộc các lĩnh vực khác nhau; (ii) TabNet cung cấp hai cấp độ giải thích: giải thích cục bộ (local interpretability) giúp trực quan hóa mức độ quan trọng của đặc trưng và cách chúng kết hợp, cùng giải thích toàn cục (global interpretability) giúp định lượng mức đóng góp của từng đặc trưng vào mô hình đã huấn luyện.
4. Cuối cùng, lần đầu tiên đối với dữ liệu dạng bảng, chúng tôi chứng minh mức cải thiện hiệu năng vượt bậc thông qua tiền huấn luyện không giám sát (unsupervised pre-training) nhằm dự đoán các đặc trưng bị che khuất (masked features) (xem Hình 2).

---

### 2. Các công trình liên quan (Related Work)

**Lựa chọn đặc trưng (Feature selection):** Lựa chọn đặc trưng nói chung là việc chọn lọc khắt khe một tập hợp con các đặc trưng dựa trên độ hữu ích của chúng đối với việc dự đoán. Các kỹ thuật phổ biến như forward selection và chuẩn hóa Lasso (Guyon and Elisseeff 2003) gán tầm quan trọng của đặc trưng dựa trên toàn bộ dữ liệu huấn luyện, và được gọi là các phương pháp toàn cục (global methods). 

Lựa chọn đặc trưng theo từng mẫu (instance-wise feature selection) là việc chọn đặc trưng riêng biệt cho từng mẫu đầu vào cụ thể, đã được nghiên cứu trong (Chen et al. 2018) bằng mô hình giải thích (explainer model) nhằm tối đa hóa thông tin tương hỗ (mutual information) giữa đặc trưng được chọn và biến mục tiêu, hay trong (Yoon, Jordon, and van der Schaar 2019) sử dụng khung kiến trúc actor-critic để mô phỏng đường cơ sở trong khi tối ưu hóa việc lựa chọn. 

Khác với các công trình này, TabNet sử dụng cơ chế chọn đặc trưng mềm (soft feature selection) với độ thưa thớt (sparsity) có thể điều khiển được trong học đầu-cuối — một mô hình duy nhất cùng lúc thực hiện chọn đặc trưng và ánh xạ đầu ra, đem lại hiệu năng vượt trội với biểu diễn cô đọng.

![Hình 1: Cơ chế lựa chọn đặc trưng thưa của TabNet trên bài toán dự đoán thu nhập Adult Census Income (Dua and Graff 2017).](figures/figure_01.png)

Figure 1: TabNet’s sparse feature selection exemplified for Adult Census Income prediction (Dua and Graff 2017). Sparse feature selection enables interpretability and better learning as the capacity is used for the most salient features. TabNet employs multiple decision blocks that focus on processing a subset of input features for reasoning. Two decision blocks shown as examples process features that are related to professional occupation and investments, respectively, in order to predict the income level.

*Minh họa luồng xử lý trên Hình 1:*
- **Các đặc trưng đầu vào (Input features):** Tuổi (age), loại hình công việc (workclass), trình độ học vấn (education), tình trạng hôn nhân (marital.status), nghề nghiệp (occupation), mối quan hệ (relationship), chủng tộc (race), giới tính (sex), thặng dư vốn (capital.gain), lỗ vốn (capital.loss), số giờ làm việc mỗi tuần (hours.per.week), quốc gia xuất xứ (native.country).
- **Các khối quyết định:** Một khối quyết định tập trung vào nhóm đặc trưng liên quan đến nghề nghiệp chuyên môn, một khối khác tập trung vào nhóm đặc trưng liên quan đến đầu tư tài chính.
- Phản hồi từ bước trước, chuyển tiếp đến bước sau và tổng hợp thông tin:
<<<MATH_TOKEN_0001>>>
- Đầu ra dự đoán: Mức thu nhập có vượt quá $50k hay không.

![Hình 2: Học tự giám sát cho dữ liệu dạng bảng (Self-supervised tabular learning).](figures/figure_02.png)

Figure 2: Self-supervised tabular learning. Real-world tabular datasets have interdependent feature columns, e.g., the education level can be guessed from the occupation, or the gender can be guessed from the relationship. Unsupervised representation learning by masked self-supervised learning results in an improved encoder model for the supervised learning task.

*Minh họa cơ chế học tự giám sát trên Hình 2:*
- Các tập dữ liệu bảng thực tế luôn có các cột đặc trưng phụ thuộc lẫn nhau, chẳng hạn: trình độ học vấn có thể suy đoán từ nghề nghiệp, hoặc giới tính có thể liên hệ với mối quan hệ gia đình.
- Tiền huấn luyện không giám sát bằng cách che một phần các giá trị đặc trưng (masked tokens như <<<MATH_TOKEN_0002>>>, <<<MATH_TOKEN_0003>>>, <<<MATH_TOKEN_0004>>>, <<<MATH_TOKEN_0005>>>) và huấn luyện bộ mã hóa (encoder) cùng bộ giải mã (decoder) của TabNet để tái tạo lại các giá trị bị khuyết. Sau đó chuyển trọng số bộ mã hóa sang giai đoạn tinh chỉnh có giám sát (supervised fine-tuning).

**Học dựa trên cây (Tree-based learning):** Cây quyết định (DT) rất phổ biến trong học dữ liệu bảng. Ưu thế nổi bật nhất của chúng là khả năng chọn lọc hiệu quả các đặc trưng toàn cục có mức tăng thông tin thống kê cao nhất (information gain) (Grabczewski and Jankowski 2005). Để nâng cao hiệu năng của các cây quyết định chuẩn, phương pháp tiếp cận phổ biến là xây dựng mô hình tổ hợp (ensemble) nhằm giảm phương sai. Trong các phương pháp tổ hợp:
- Rừng ngẫu nhiên (Random Forests) (Ho 1998) sử dụng các tập con dữ liệu ngẫu nhiên với các đặc trưng được chọn ngẫu nhiên để phát triển nhiều cây.
- XGBoost (Chen and Guestrin 2016) và LightGBM (Ke et al. 2017) là hai phương pháp cây quyết định tăng cường độ dốc (gradient boosted DT) gần đây đang thống trị hầu hết các cuộc thi khoa học dữ liệu.
Các kết quả thực nghiệm của chúng tôi trên nhiều bộ dữ liệu cho thấy các mô hình dựa trên cây có thể bị vượt qua khi dung lượng biểu diễn được nâng cấp bằng học sâu trong khi vẫn giữ trọn đặc tính chọn lọc đặc trưng của cây.

**Tích hợp mạng nơ-ron sâu vào cây quyết định (Integration of DNNs into DTs):** Biểu diễn cây quyết định bằng các khối xây dựng của DNN như trong (Humbird, Peterson, and McClarren 2018) thường dẫn đến sự dư thừa biểu diễn và học tập kém hiệu quả. Cây quyết định nơ-ron mềm (soft neural DTs) (Wang, Aggarwal, and Liu 2017; Kontschieder et al. 2015) sử dụng các hàm quyết định khả vi thay cho các phép phân nhánh trực giao không khả vi. Tuy nhiên, việc mất đi khả năng chọn đặc trưng tự động thường làm suy giảm hiệu năng. Trong (Yang, Morillo, and Hospedales 2018), một hàm phân thùng mềm (soft binning function) được đề xuất để mô phỏng cây quyết định trong DNN. (Ke et al. 2019) đề xuất kiến trúc DNN bằng cách khai thác rõ ràng các tổ hợp đặc trưng giàu sức biểu đạt, tuy nhiên quá trình học lại dựa vào việc chuyển giao tri thức từ cây quyết định tăng cường độ dốc. (Tanno et al. 2018) đề xuất kiến trúc DNN phát triển thích ứng từ các khối nguyên thủy. TabNet khác biệt căn bản so với các phương pháp này do nó tích hợp cơ chế chọn đặc trưng mềm với độ thưa thớt có thể kiểm soát thông qua cơ chế chú ý tuần tự.

<<<MATH_TOKEN_0006>>>

![Hình 3: Minh họa việc phân loại tương tự cây quyết định bằng các khối DNN truyền thống (trái) và đa tạp quyết định tương ứng (phải).](figures/figure_03.png)

<<<MATH_TOKEN_0007>>>
Figure 3: Illustration of DT-like classification using conventional DNN blocks (left) and the corresponding decision manifold (right). Relevant features are selected by using multiplicative sparse masks on inputs. The selected features are linearly transformed, and after a bias addition (to represent boundaries) ReLU performs region selection by zeroing the regions. Aggregation of multiple regions is based on addition. As <<<MATH_TOKEN_0008>>> and <<<MATH_TOKEN_0009>>> get larger, the decision boundary gets sharper.

**Học tự giám sát (Self-supervised learning):** Học biểu diễn không giám sát giúp cải thiện học có giám sát, đặc biệt trong chế độ ít dữ liệu (small data regime) (Raina et al. 2007). Các công trình gần đây cho văn bản (Devlin et al. 2018) và hình ảnh (Trinh, Luong, and Le 2019) đã ghi nhận những bước tiến lớn — được dẫn dắt bởi sự lựa chọn đúng đắn mục tiêu học không giám sát (dự đoán đầu vào bị che - masked input prediction) và học sâu dựa trên cơ chế chú ý.

---

### 3. Kiến trúc TabNet (TabNet Architecture)

Cây quyết định hoạt động rất thành công trên các tập dữ liệu bảng thực tế. Với một thiết kế chuyên biệt, các khối xây dựng DNN truyền thống có thể được sử dụng để tạo lập đa tạp đầu ra tương tự cây quyết định (xem Hình 3). Trong thiết kế đó, việc chọn lựa từng đặc trưng riêng rẽ là chìa khóa để thu được các ranh giới quyết định dạng siêu phẳng, có thể khái quát hóa thành tổ hợp tuyến tính của các đặc trưng với hệ số xác định tỷ trọng của từng đặc trưng. 

TabNet được xây dựng dựa trên nguyên lý chức năng này và vượt trội hơn cây quyết định trong khi vẫn kế thừa trọn vẹn các ưu điểm của chúng nhờ thiết kế tinh tế:
1. Sử dụng cơ chế lựa chọn đặc trưng thưa thớt theo từng mẫu (sparse instance-wise feature selection) được học trực tiếp từ dữ liệu;
2. Xây dựng cấu trúc đa bước tuần tự (sequential multi-step architecture), trong đó mỗi bước đóng góp một phần vào quyết định chung dựa trên các đặc trưng đã chọn;
3. Cải thiện dung lượng học thông qua phép biến đổi phi tuyến các đặc trưng được chọn;
4. Mô phỏng cơ chế tổ hợp (ensembling) thông qua số chiều biểu diễn cao hơn và nhiều bước quyết định hơn.

Hình 4 trình bày kiến trúc TabNet dùng để mã hóa dữ liệu bảng. Chúng tôi sử dụng trực tiếp các đặc trưng số thực thô và ánh xạ các đặc trưng phân loại thông qua các vector nhúng (trainable embeddings) có thể học được. Chúng tôi không sử dụng bất kỳ phép chuẩn hóa đặc trưng toàn cục nào, mà chỉ đơn thuần áp dụng chuẩn hóa theo lô (Batch Normalization - BN). 

Chúng tôi đưa cùng một vector đặc trưng <<<MATH_TOKEN_0010>>> chiều vào mỗi bước quyết định, trong đó <<<MATH_TOKEN_0011>>> là kích thước lô (batch size). Cơ chế mã hóa của TabNet dựa trên xử lý đa bước tuần tự với <<<MATH_TOKEN_0012>>> bước quyết định. Bước thứ <<<MATH_TOKEN_0013>>> tiếp nhận thông tin đã xử lý từ bước thứ <<<MATH_TOKEN_0014>>> để quyết định những đặc trưng nào cần sử dụng, và xuất ra biểu diễn đặc trưng đã xử lý để tổng hợp vào quyết định chung cuối cùng. Ý tưởng chú ý từ trên xuống (top-down attention) ở dạng tuần tự được lấy cảm hứng từ các ứng dụng của nó trong xử lý thị giác và ngôn ngữ tự nhiên.
