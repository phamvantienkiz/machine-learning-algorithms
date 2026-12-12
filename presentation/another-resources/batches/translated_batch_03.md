Lựa chọn các đặc trưng nổi bật đóng vai trò then chốt để đạt được hiệu năng cao, đặc biệt là đối với các tập dữ liệu nhỏ. Chúng tôi đánh giá trên 6 tập dữ liệu dạng bảng từ Chen et al. (2018) (gồm 10.000 mẫu huấn luyện). Các tập dữ liệu này được thiết kế sao cho chỉ một tập hợp con các đặc trưng quyết định nhãn đầu ra. 

Đối với Syn1–Syn3, các đặc trưng nổi bật là như nhau cho mọi mẫu (chẳng hạn, đầu ra của Syn2 chỉ phụ thuộc vào các đặc trưng <<<MATH_TOKEN_0054>>>), do đó việc lựa chọn đặc trưng toàn cục (như thể các đặc trưng quan trọng đã được biết trước) sẽ mang lại hiệu năng cao. 

Đối với Syn4–Syn6, các đặc trưng nổi bật phụ thuộc vào từng mẫu cụ thể (ví dụ, đối với Syn4, đầu ra phụ thuộc vào <<<MATH_TOKEN_0055>>> hoặc <<<MATH_TOKEN_0056>>> tùy theo giá trị của <<<MATH_TOKEN_0057>>>, khiến cho việc lựa chọn đặc trưng toàn cục trở nên dưới mức tối ưu). 

Bảng 1 cho thấy TabNet vượt trội hơn các phương pháp khác (Tổ hợp cây - Geurts, Ernst, and Wehenkel 2006, chuẩn hóa LASSO, L2X - Chen et al. 2018) và ngang ngửa với INVASE (Yoon, Jordon, and van der Schaar 2019). Đối với Syn1–Syn3, hiệu năng của TabNet tiệm cận với việc chọn đặc trưng toàn cục — <<<MATH_TOKEN_0058>>> các đặc trưng có tầm quan trọng toàn cục. Đối với Syn4–Syn6, nhờ việc loại bỏ các đặc trưng dư thừa theo từng mẫu, TabNet cải thiện rõ rệt so với lựa chọn đặc trưng toàn cục. 

Tất cả các phương pháp đối chuẩn khác đều sử dụng một mô hình dự đoán với 43k tham số, và tổng số tham số lên tới 101k đối với INVASE do có thêm hai mô hình phụ trong kiến trúc actor-critic. Ngược lại, TabNet là một kiến trúc đơn nhất, với kích thước chỉ 26k tham số cho Syn1–Syn3 và 31k tham số cho Syn4–Syn6. Biểu diễn cô đọng này là một trong những ưu điểm giá trị nhất của TabNet.

---

#### Hiệu năng trên các tập dữ liệu thực tế (Performance on Real-World Datasets)

**Forest Cover Type (Dua and Graff 2017):** Tác vụ là phân loại kiểu lớp phủ rừng từ các biến địa đồ học. Bảng 2 cho thấy TabNet vượt trội hơn các phương pháp tiếp cận dựa trên tổ hợp cây vốn nổi tiếng với hiệu năng vững chắc (Mitchell et al. 2018). Chúng tôi cũng so sánh với AutoML Tables — một khung tìm kiếm tự động dựa trên tổ hợp nhiều mô hình (gồm DNN, gradient boosted DT, AdaNet (Cortes et al. 2016)) với quy trình tìm kiếm siêu tham số toàn diện. Một mô hình TabNet đơn lẻ không cần tinh chỉnh siêu tham số chi tiết vẫn vượt qua AutoML Tables.

| Mô hình | Độ chính xác kiểm thử (%) |
| :--- | :---: |
| XGBoost | 89.34 |
| LightGBM | 89.28 |
| CatBoost | 85.14 |
| AutoML Tables | 94.95 |
| **TabNet** | **96.99** |

Table 2: Performance for Forest Cover Type dataset.
*(Bảng 2: Hiệu năng phân loại trên tập dữ liệu Forest Cover Type).*

**Poker Hand (Dua and Graff 2017):** Tác vụ là phân loại tay bài poker từ các thuộc tính nước bài và bậc bài thô. Mối quan hệ giữa đầu vào và đầu ra mang tính tiền định (deterministic) và các luật thủ công có thể đạt độ chính xác 100%. Tuy nhiên, các mạng DNN truyền thống, cây quyết định và ngay cả biến thể lai cây quyết định nơ-ron sâu (Deep neural DT) (Yang, Morillo, and Hospedales 2018) đều gặp khó khăn nghiêm trọng trước sự mất cân bằng dữ liệu và không thể học được các thao tác sắp xếp, xếp hạng cần thiết. Các mô hình XGBoost, CatBoost và LightGBM sau khi tinh chỉnh chỉ cải thiện rất ít. TabNet vượt trội hoàn toàn so với các phương pháp khác do nó có thể thực hiện các phép xử lý phi tuyến tính cao độ nhờ chiều sâu của mạng mà không bị quá khớp (overfitting) nhờ cơ chế lựa chọn đặc trưng theo từng mẫu.

<<<MATH_TOKEN_0059>>>

| Mô hình | Độ chính xác kiểm thử (%) |
| :--- | :---: |
| DT | 50.0 |
| MLP | 50.0 |
| Deep neural DT | 65.1 |
| XGBoost | 71.1 |
| LightGBM | 70.0 |
| CatBoost | 66.6 |
| **TabNet** | **99.2** |
| Dựa trên tập luật (Rule-based) | 100.0 |

Table 3: Performance for Poker Hand induction dataset.
*(Bảng 3: Hiệu năng trên tập dữ liệu Poker Hand).*

**Sarcos (Vijayakumar and Schaal 2000):** Tác vụ là hồi quy động lực học ngược của một cánh tay robot mô phỏng người. Tanno et al. (2018) chỉ ra rằng một mô hình rừng ngẫu nhiên kích thước rất nhỏ có thể đạt hiệu năng tương đối tốt. Ở kích thước mô hình siêu nhỏ, hiệu năng của TabNet ngang ngửa với mô hình tốt nhất từ Tanno et al. (2018) dù mô hình đối chứng có số tham số gấp 100 lần. Khi không bị giới hạn kích thước mô hình, TabNet đạt sai số toàn phương trung bình (MSE) kiểm thử thấp hơn gần một bậc độ lớn (order of magnitude).

| Mô hình | MSE kiểm thử | Kích thước mô hình |
| :--- | :---: | :---: |
| Random forest | 2.39 | 16.7K |
| Stochastic DT | 2.11 | 28K |
| MLP | 2.13 | 0.14M |
| Adaptive neural tree | 1.23 | 0.60M |
| Gradient boosted tree | 1.44 | 0.99M |
| <<<MATH_TOKEN_0060>>> | 1.25 | 6.3K |
| TabNet-M | 0.28 | 0.59M |
| **TabNet-L** | **0.14** | **1.75M** |

Table 4: Performance on Sarcos dataset. Three TabNet models of different sizes are considered.
*(Bảng 4: Hiệu năng trên tập dữ liệu Sarcos với ba kích cỡ mô hình TabNet khác nhau).*

**Higgs Boson (Dua and Graff 2017):** Tác vụ là phân biệt giữa quá trình tạo hạt Higgs boson và nền nhiễu. Do kích thước tập dữ liệu lớn hơn rất nhiều (10,5 triệu mẫu), DNN vượt trội hơn các biến thể cây quyết định ngay cả khi dùng tổ hợp cây kích thước rất lớn. TabNet vượt trội hơn MLP với biểu diễn cô đọng hơn. Chúng tôi cũng so sánh với thuật toán làm thưa tiến hóa (evolutionary sparsification algorithm) tiên tiến nhất (Mocanu et al. 2018). Với biểu diễn gọn nhẹ, TabNet đạt hiệu năng tương đương huấn luyện tiến hóa thưa với cùng số lượng tham số. Khác với huấn luyện tiến hóa thưa phi cấu trúc, tính thưa thớt của TabNet có cấu trúc (structured) — nó không làm suy giảm cường độ tính toán hoạt động (operational intensity) và khai thác hiệu quả các bộ vi xử lý đa nhân hiện đại.

| Mô hình | Độ chính xác kiểm thử (%) | Kích thước mô hình |
| :--- | :---: | :---: |
| Sparse evolutionary MLP | 78.47 | 81K |
| Gradient boosted tree-S | 74.22 | 0.12M |
| Gradient boosted tree-M | 75.97 | 0.69M |
| MLP | 78.44 | 2.04M |
| Gradient boosted tree-L | 76.98 | 6.96M |
| TabNet-S | 78.25 | 81K |
| **TabNet-M** | **78.84** | **0.66M** |

Table 5: Performance on Higgs Boson dataset. Two TabNet models are denoted with -S and -M.
*(Bảng 5: Hiệu năng trên tập dữ liệu Higgs Boson).*

**Rossmann Store Sales:** Tác vụ là dự báo doanh số bán hàng của chuỗi cửa hàng từ các đặc trưng tĩnh và biến đổi theo thời gian. TabNet vượt trội hơn các phương pháp thông dụng. Các đặc trưng thời gian (chẳng hạn: ngày trong tuần) đạt độ quan trọng cao, và lợi ích của việc lựa chọn đặc trưng theo từng mẫu được thể hiện rõ trong các trường hợp như ngày lễ khi động lực bán hàng có sự khác biệt lớn.

| Mô hình | MSE kiểm thử |
| :--- | :---: |
| MLP | 512.62 |
| XGBoost | 490.83 |
| LightGBM | 504.76 |
| CatBoost | 489.75 |
| **TabNet** | **485.12** |

Table 6: Performance for Rossmann Store Sales dataset.
*(Bảng 6: Hiệu năng trên tập dữ liệu Rossmann Store Sales).*

---

#### Khả năng giải thích (Interpretability)

**Tập dữ liệu tổng hợp:** Hình 5 biểu diễn các mặt nạ tầm quan trọng đặc trưng tổng hợp trên các tập dữ liệu tổng hợp từ Bảng 1. Đầu ra của Syn2 chỉ phụ thuộc vào <<<MATH_TOKEN_0061>>>, và chúng tôi nhận thấy các mặt nạ tổng hợp gần như bằng 0 đối với các đặc trưng không liên quan, TabNet chỉ tập trung hoàn toàn vào các đặc trưng quan trọng. Đối với Syn4, đầu ra phụ thuộc vào <<<MATH_TOKEN_0062>>> hoặc <<<MATH_TOKEN_0063>>> tùy theo giá trị của $X_{11}$. TabNet thực hiện lựa chọn đặc trưng theo từng mẫu rất chính xác — mô hình phân bổ một mặt nạ tập trung vào biến chỉ thị $X_{11}$, và gán trọng số gần như bằng 0 cho các đặc trưng không liên quan.

![Hình 5: Các mặt nạ quan trọng đặc trưng M[i] và mặt nạ tổng hợp Magg trên Syn2 và Syn4 (Chen et al. 2018). Màu sáng hơn biểu thị giá trị cao hơn.](figures/figure_05.png)

Figure 5: Feature importance masks M[i] (that indicate feature selection at i th step) and the aggregate feature importance mask Magg showing the global instance-wise feature selection, on Syn2 and Syn4 (Chen et al. 2018). Brighter colors show a higher value. E.g. for Syn2, only <<<MATH_TOKEN_0070>>> are used.

**Tập dữ liệu thực tế:** Trước hết chúng tôi xét bài toán phân loại nấm ăn được hay độc (Mushroom edibility prediction) (Dua and Graff 2017). TabNet đạt độ chính xác kiểm thử <<<MATH_TOKEN_0064>>>. Trên thực tế, đặc trưng "Mùi" (Odor) đã được chứng minh là có tính phân biệt cao nhất: <<<MATH_TOKEN_0065>>> chỉ với <<<MATH_TOKEN_0066>>>, một mô hình đã có thể đạt độ chính xác <<<MATH_TOKEN_0067>>> (Dua and Graff 2017). Do đó, đặc trưng này được kỳ vọng sẽ có độ quan trọng rất cao. TabNet gán tỷ lệ điểm quan trọng cho nó lên tới <<<MATH_TOKEN_0068>>>, trong khi các phương pháp khác như LIME (Ribeiro, Singh, and Guestrin 2016), Integrated Gradients (Sundararajan, Taly, and Yan 2017) và DeepLift (Shrikumar, Greenside, and Kundaje 2017) chỉ gán dưới <<<MATH_TOKEN_0069>>>. 

Tiếp theo, trên tập dữ liệu Adult Census Income, TabNet cho thứ hạng tầm quan trọng đặc trưng hoàn toàn nhất quán với các kết quả đã biết trong y văn (Lundberg, Erion, and Lee 2018; Sarkar 2020). Hình 6 minh họa sự phân tách rõ rệt giữa các nhóm tuổi thông qua biểu diễn t-SNE, khẳng định "Tuổi" (Age) là đặc trưng quan trọng hàng đầu được phát hiện bởi TabNet.

![Hình 6: Hai chiều đầu tiên của biểu diễn t-SNE trên đa tạp quyết định cho tập Adult và tác động của đặc trưng hàng đầu 'Age'.](figures/figure_06.png)

Figure 6: First two dimensions of the T-SNE of the decision manifold for Adult and the impact of the top feature ‘Age’.

---

#### Học tự giám sát cho dữ liệu bảng (Tabular Self-Supervised Learning)

Bảng 7 chứng minh rằng tiền huấn luyện không giám sát giúp cải thiện vượt bậc hiệu năng trên tác vụ phân loại có giám sát, đặc biệt trong tình huống tập dữ liệu không gán nhãn lớn hơn nhiều so với tập dữ liệu có nhãn. Như minh họa trong Hình 7, quá trình hội tụ của mô hình nhanh hơn rất nhiều khi có tiền huấn luyện không giám sát. Tốc độ hội tụ siêu nhanh này đặc biệt hữu ích cho học liên tục (continual learning) và thích ứng miền (domain adaptation).

| Kích thước tập huấn luyện | Học có giám sát (%) | Có tiền huấn luyện không giám sát (%) |
| :--- | :---: | :---: |
| 1k | 57.47 ± 1.78 | <<<MATH_TOKEN_0071>>> |
| 10k | <<<MATH_TOKEN_0072>>> | 68.06 ± 0.39 |
| 100k | 72.92 ± 0.21 | <<<MATH_TOKEN_0073>>> |

Table 7: Mean and std. of accuracy (over 15 runs) on Higgs with Tabnet-M model, varying the size of the training dataset for supervised fine-tuning.
*(Bảng 7: Độ chính xác trung bình và độ lệch chuẩn qua 15 lần chạy trên tập dữ liệu Higgs với mô hình TabNet-M khi thay đổi kích thước tập huấn luyện có giám sát).*

![Hình 7: Đường cong huấn luyện trên tập dữ liệu Higgs với 10k mẫu.](figures/figure_07.png)

Figure 7: Training curves on Higgs dataset with 10k samples.

---

### 5. Kết luận (Conclusions)

Chúng tôi đã đề xuất **TabNet**, một kiến trúc học sâu mới dành cho học dữ liệu bảng. TabNet sử dụng cơ chế chú ý tuần tự để chọn lọc một tập hợp con các đặc trưng mang ý nghĩa ngữ nghĩa tại mỗi bước ra quyết định. Việc lựa chọn đặc trưng theo từng mẫu giúp tối ưu hóa hiệu quả học tập do toàn bộ dung lượng mô hình được dành trọn cho các đặc trưng nổi bật nhất, đồng thời đem lại các quyết định có thể giải thích trực quan thông qua các mặt nạ lựa chọn. Chúng tôi chứng minh TabNet vượt trội hơn các công trình trước đây trên nhiều tập dữ liệu bảng thuộc các lĩnh vực khác nhau. Cuối cùng, chúng tôi minh chứng lợi ích vượt trội của tiền huấn luyện không giám sát trong việc thích ứng nhanh và nâng cao hiệu năng.

### Lời cảm ơn (Acknowledgments)

Chúng tôi trân trọng cảm ơn các cuộc thảo luận hữu ích cùng Jinsung Yoon, Long T. Le, Kihyuk Sohn, Ariel Kleiner, Zizhao Zhang, Andrei Kouznetsov, Chen Xing, Ryan Takasugi và Andrew Moore.

---

### Tác động sâu rộng (Broader Impact)

Dữ liệu dạng bảng là dạng dữ liệu phổ biến nhất trong AI thực tế (Chui et al. 2018). Các bài toán học trên dữ liệu bảng xuất hiện trong nhiều ứng dụng AI trọng yếu như Y tế, Năng lượng, Tài chính, Bán lẻ, Sản xuất, Khoa học Tự nhiên,... TabNet là một kiến trúc mạng nơ-ron sâu mới giúp nâng cao hiệu năng học trên dữ liệu bảng, đồng thời mang lại những hiểu biết sâu sắc có thể giải thích được về quá trình suy luận.

Bên cạnh hiệu năng mạnh mẽ, TabNet cung cấp khả năng giải thích cả ở cấp độ cục bộ và toàn cục. Trong một số ứng dụng dữ liệu bảng quan trọng, tính minh bạch là yêu cầu bắt buộc vì lý do pháp lý hoặc kỳ vọng của người dùng không chuyên. Chẳng hạn, bác sĩ cần hiểu tại sao mô hình AI đề xuất một phác đồ điều trị cụ thể, hay chuyên viên tín dụng cần biết lý do mô hình cảnh báo một khách hàng có nguy cơ vỡ nợ cao. Các mặt nạ quy gán đặc trưng của TabNet giúp làm sáng tỏ những đặc trưng mà mô hình đang dựa vào để suy luận cho từng trường hợp cụ thể, giúp xây dựng niềm tin cho người ra quyết định và hỗ trợ các cơ quan quản lý.

Cuối cùng, chúng tôi lần đầu tiên chứng minh tiềm năng to lớn của học tự giám sát trên dữ liệu bảng. Chúng tôi kỳ vọng hướng đi này sẽ mở rộng ứng dụng của AI vào các lĩnh vực mà việc gán nhãn thủ công rất tốn kém (như Y tế, Tài chính, Bán lẻ do đòi hỏi chuyên gia có kiến thức sâu theo miền).

---

### Tài liệu tham khảo (References - Trích đoạn)

Amodei, D.; Anubhai, R.; Battenberg, E.; Case, C.; Casper, J.; et al. 2015. Deep Speech 2: End-to-End Speech Recognition in English and Mandarin. <<<MATH_TOKEN_0074>>> .

Bansal, S. 2020. Historical Data Science Trends on Kaggle. URL https://www.kaggle.com/shivamb/data-science-trends-on-kaggle.
