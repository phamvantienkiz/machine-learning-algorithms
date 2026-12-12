# Giai đoạn B --- Mục 3: Feature Transformer, GLU và Decision Aggregation

PHÂN TÍCH CHUYÊN SÂU TABNET - BÀI 3/4

Ở bài trước, chúng ta đã hiểu cách TabNet sử dụng Attentive Transformer, Sparsemax và Prior Scale để lựa chọn đặc trưng tại mỗi decision step.

Nhưng lựa chọn đặc trưng mới chỉ là bước đầu tiên. TabNet vẫn phải trả lời ba câu hỏi:

- Sau khi chọn feature, làm thế nào để trích xuất thông tin hữu ích?

- Tại sao một số lớp neural network được chia sẻ giữa các decision steps, còn những lớp khác thì không?

- Tại sao mô hình cộng kết quả từ tất cả decision steps thay vì chỉ sử dụng bước cuối cùng?

Đây chính là nhiệm vụ của Feature Transformer và Decision Aggregation.

## 1\. Bức tranh tổng thể: Feature Transformer nằm ở đâu?

[Paper --- Trang 3--4, mục Feature processing, Hình 4(a), 4(c)]

Công thức trung tâm của bài hôm nay là:

\[ \boxed{ [d[i],a[i]]=f_i(M[i]\odot f) } \]

Trong đó:

|

Ký hiệu

|

Ý nghĩa

|
|

\(f\)

|

Ma trận đặc trưng đầu vào có kích thước \(B\times D\)

|
|

\(M[i]\)

|

Feature selection mask của step \(i\)

|
|

\(\odot\)

|

Phép nhân từng phần tử

|
|

\(f_i\)

|

Feature Transformer ở step \(i\), không phải feature thứ \(i\)

|
|

\(d[i]\)

|

Biểu diễn phục vụ quyết định, kích thước \(B\times N_d\)

|
|

\(a[i]\)

|

Biểu diễn phục vụ attention ở bước tiếp theo, kích thước \(B\times N_a\)

|

Hãy quan sát toàn bộ luồng xử lý:

Input \(f\)

Toàn bộ đặc trưng của batch

Attentive Transformer

\(M[i]=\operatorname{sparsemax}(\cdots)\)Tạo mask ở step \(i\)

\(x[i]=M[i]\odot f\)Chỉ giữ thông tin feature được chọn

Feature Transformer

Shared layers

FC → BN → GLU

Step-dependent layers

FC → BN → GLU

Split

\(d[i]\in\mathbb R^{B\times N_d}\)Đưa vào Aggregation

\(a[i]\in\mathbb R^{B\times N_a}\)Hướng dẫn bước tiếp theo

Điểm quan trọng nhất của sơ đồ:

Feature Transformer không trực tiếp tạo ra nhãn dự đoán. Nó tạo hai nhóm biểu diễn: một nhóm đóng góp vào kết quả, nhóm còn lại giúp quyết định feature nào nên được sử dụng ở bước tiếp theo.

## 2\. Feature Transformer --- bản chất và lý do thiết kế

### 2.1. Tại sao chọn feature xong vẫn cần một mạng neural?

[Diễn giải]

Xét bài toán dự đoán thu nhập từ các thuộc tính:

\[ f=[Age, Education, Occupation, CapitalGain] \]

Attentive Transformer tạo mask:

\[ M[i]=[0,\ 0.4,\ 0.6,\ 0] \]

Feature Masking đã xác định hai thuộc tính cần xử lý là Education và Occupation.

Nhưng nó chưa trả lời:

> Education và Occupation kết hợp với nhau như thế nào để ảnh hưởng đến thu nhập?

Để trả lời, mô hình cần học những quan hệ có thể là phi tuyến giữa các đặc trưng.

Đó là lý do tồn tại Feature Transformer.

### 2.2. Nếu chỉ sử dụng một phép biến đổi tuyến tính thì sao?

Một lớp Fully Connected đơn giản thực hiện:

\[ y=Wx+b \]

Nếu hai đặc trưng có quan hệ phức tạp, một ánh xạ tuyến tính duy nhất không đủ để biểu diễn mọi dạng quan hệ đó.

[Diễn giải] Ta có thể bổ sung các phép phi tuyến và nhiều lớp neural network để tăng khả năng biểu diễn.

Feature Transformer của TabNet chính là một mạng xử lý phi tuyến, sử dụng các lớp Fully Connected, Batch Normalization và Gated Linear Unit.

[Paper] Tác giả nhấn mạnh rằng khả năng xử lý phi tuyến giúp cải thiện năng lực biểu diễn so với chỉ thực hiện feature selection và các phép xử lý tuyến tính.

TabNet.pdf

### 2.3. Feature Transformer có bao nhiêu lớp?

Hình 4(c) minh họa một Feature Transformer gồm bốn lớp:

Shared

Layer 1 - FC--BN--GLU

Layer 2 - FC--BN--GLU

Step-dependent

Layer 3 - FC--BN--GLU

Layer 4 - FC--BN--GLU

Cấu trúc minh họa trong Hình 4(c). Số lượng lớp có thể được thay đổi theo cấu hình mô hình.

Không nên hiểu rằng mọi cấu hình TabNet bắt buộc có đúng hai shared layers và hai step-dependent layers. Đây là thiết kế được minh họa trong hình và sử dụng ở nhiều cấu hình thực nghiệm.

## 3\. Giải thích từng phép toán: FC → BN → GLU

### 3.1. Fully Connected (FC)

Một lớp FC biến đổi dữ liệu:

\[ \boxed{z=Wx+b} \]

Với một batch:

\[ Z=XW+b \]

nếu biểu diễn dữ liệu theo quy ước mỗi mẫu là một hàng.

Mục đích là học các tổ hợp tuyến tính của những feature được cung cấp.

Ví dụ, giả sử:

\[ x=[2,3] \]

\[ W= \begin{bmatrix} 1&2\\ -1&1 \end{bmatrix}, \qquad b=[0,1] \]

Nếu sử dụng quy ước vector cột:

\[ Wx+b= \begin{bmatrix} 8\\ 2 \end{bmatrix} \]

Kết quả là một biểu diễn mới, không còn đơn thuần là hai thuộc tính ban đầu.

[Diễn giải] Các tham số \(W,b\) được học qua huấn luyện. Ví dụ số ở đây không phải tham số TabNet trong paper.

### 3.2. Batch Normalization (BN)

[Kiến thức nền --- Đối chiếu Hình 4(c)]

Sau FC, TabNet sử dụng Batch Normalization để chuẩn hóa activations theo thống kê của batch trong quá trình huấn luyện.

Một dạng công thức BN là:

\[ \hat z= \frac{z-\mu_B}{\sqrt{\sigma_B^2+\epsilon}} \]

\[ \boxed{BN(z)=\beta+\alpha\hat z} \]

Trong đó:

- \(\mu_B\): Trung bình batch.

- \(\sigma_B^2\): Phương sai batch.

- \(\epsilon\): Hằng số ổn định số học.

- \(\alpha,\beta\): Các tham số scale và shift học được.

Để tránh nhầm với \(\gamma\) của Prior Scale, tôi sử dụng ký hiệu \(\alpha\) cho hệ số scale BN trong phần diễn giải này.

Tại sao TabNet dùng BN?

[Paper --- Trang 4] Tác giả sử dụng Batch Normalization, và phần lớn các lớp bên trong được triển khai bằng Ghost Batch Normalization với virtual batch size \(B_V\).

[Diễn giải] BN giúp kiểm soát phân bố activations, hỗ trợ ổn định quá trình tối ưu. Ghost BN sử dụng thống kê của các nhóm nhỏ hơn trong batch lớn.

Điều quan trọng là BN không thay thế feature selection; nó xử lý activations sau FC.

### 3.3. Gated Linear Unit (GLU)

Đây là thành phần cần hiểu sâu nhất của Feature Transformer.

GLU là một phép biến đổi phi tuyến có cơ chế cổng (gating mechanism).

Khác với ReLU chỉ đặt các giá trị âm về 0, GLU sử dụng một nhánh để điều chỉnh mức độ truyền thông tin từ nhánh còn lại.

[Kiến thức toán học nền] Có thể biểu diễn GLU như sau:

\[ \boxed{ GLU(z)=z_A\odot\sigma(z_B) } \]

Trong đó \(z\) được chia thành hai phần có cùng số chiều:

\[ z=[z_A,z_B] \]

và:

\[ \sigma(t)=\frac{1}{1+e^{-t}} \]

là hàm Sigmoid.

Công thức GLU này là cách diễn giải toán học của phép GLU được sử dụng trong Hình 4(c); bài báo TabNet không tự giới thiệu đây là một phép toán mới do tác giả đề xuất.

Trực giác:

- \(z_A\): Thông tin cần truyền.

- \(z_B\): Thông tin điều khiển cổng.

- \(\sigma(z_B)\): Giá trị trong khoảng \((0,1)\), quyết định mức độ truyền từng thành phần.

- Phép nhân từng phần tử: Tạo đầu ra có kiểm soát.

## 4\. Ví dụ tính tay GLU từ đầu đến cuối

Giả sử đầu vào của một lớp GLU là:

\[ x= \begin{bmatrix} 2\\ 1 \end{bmatrix} \]

Để minh họa, ta chọn một lớp FC có bốn đầu ra và bias bằng 0:

\[ W= \begin{bmatrix} 1&0\\ 0&2\\ 0&-2\\ -1&0 \end{bmatrix} \]

Khi đó:

\[ Wx= \begin{bmatrix} 2\\ 2\\ -2\\ -2 \end{bmatrix} \]

Giả sử trong ví dụ này, đầu ra BN bằng chính vector trên (tương ứng một phép biến đổi đồng nhất tại thời điểm xét).

### Bước 1 --- Chia vector thành hai nhánh

\[ z_A=[2,2],\qquad z_B=[-2,-2] \]

### Bước 2 --- Tính Sigmoid của nhánh điều khiển

\[ \sigma(-2)=\frac{1}{1+e^2}\approx0.1192 \]

Do đó:

\[ \sigma(z_B)\approx[0.1192,0.1192] \]

### Bước 3 --- Nhân theo từng phần tử

\[ GLU(z)=z_A\odot\sigma(z_B) \]

\[ =[2,2]\odot[0.1192,0.1192] \]

\[ \boxed{GLU(z)\approx[0.2384,0.2384]} \]

Mặc dù hai thành phần thông tin ban đầu có giá trị 2, các cổng có giá trị nhỏ nên đầu ra bị giảm đáng kể.

Nếu \(z_B\) chứa các số dương lớn, cổng Sigmoid sẽ tiến gần 1 và truyền phần lớn giá trị của \(z_A\).

### Tương tác: Quan sát GLU điều khiển thông tin

Giá trị điều khiển \(z_B\)

# -2.0

-6

0

+6

Giá trị của cổng Sigmoid

# 0.1192

Đầu ra với \(z_A=2\)

# 0.2384

Đường Sigmoid được tính theo công thức. Các giá trị minh họa không phải trọng số học được từ thực nghiệm TabNet.

### Tại sao cần GLU thay vì chỉ sử dụng ReLU?

[Diễn giải]

ReLU thực hiện:

\[ ReLU(z)=\max(0,z) \]

Nó giữ nguyên các giá trị dương và đặt các giá trị âm về 0.

Trong khi đó, GLU thực hiện:

\[ GLU(z)=z_A\odot\sigma(z_B) \]

GLU không chỉ xét dấu của \(z_A\). Nó cho phép một nhánh khác điều chỉnh mức truyền thông tin.

Ví dụ, với \(z_A=5\) và \(z_B=-4\), GLU vẫn có thể làm đầu ra rất nhỏ dù \(z_A\) dương.

Điểm dễ hiểu sai: Sigmoid trong GLU không tạo một feature selection mask giống Sparsemax. GLU điều khiển các chiều biểu diễn ẩn trong Feature Transformer, còn Sparsemax lựa chọn những feature đầu vào ở mỗi decision step.

Hai cơ chế gating này hoạt động ở hai cấp độ khác nhau.

## 5\. Residual Connection trong Hình 4(c)

Đây là chi tiết dễ bỏ qua nhưng rất quan trọng nếu bạn muốn hiểu hoặc tái lập đúng kiến trúc.

### 5.1. Hình 4(c) không chỉ nối bốn lớp FC--BN--GLU thông thường

[Paper --- Trang 4, Hình 4(c)]

Tác giả sử dụng các kết nối residual (residual connections) giữa những lớp, cùng hệ số chuẩn hóa:

\[ \sqrt{0.5}=\frac{1}{\sqrt2} \]

Hệ số trong hình có thể dễ bị đọc thành \(0.5\) khi bản PDF hiển thị nhỏ. Tuy nhiên đoạn mô tả ngay dưới hình xác nhận đây là hệ số \(\sqrt{0.5}\).

TabNet.pdf

### 5.2. Residual Connection để làm gì?

Với một lớp biến đổi \(F(x)\), một residual block thông thường có dạng:

\[ y=x+F(x) \]

[Diễn giải]

Thay vì bắt mạng phải học một ánh xạ hoàn toàn mới ở mỗi lớp, residual connection cho phép thông tin từ biểu diễn trước đi thẳng vào kết quả.

TabNet bổ sung chuẩn hóa sau phép cộng, có thể biểu diễn khái quát:

\[ \boxed{ y=\sqrt{0.5}\,[x+F(x)] } \]

đối với các đoạn có residual connection tương ứng trong Hình 4(c).

Lưu ý: Không phải mọi lớp trong Feature Transformer đều cộng residual theo cùng cách. Lớp đầu phải xử lý việc biến đổi kích thước, và biểu thức trên mô tả một bước residual khi kích thước hai nhánh tương thích.

### 5.3. Tại sao nhân với \(\sqrt{0.5}\)?

Đây là phần cơ sở toán học rất đáng hiểu.

[Diễn giải]

Giả sử hai nhánh có phương sai bằng nhau:

\[ Var(x)=1,\qquad Var(F(x))=1 \]

và tạm giả định chúng không tương quan:

\[ Cov(x,F(x))=0 \]

Thì:

\[ Var(x+F(x))=1+1=2 \]

Nếu nhân tổng với \(c\), phương sai trở thành:

\[ Var(c(x+F(x)))=2c^2 \]

Muốn phương sai xấp xỉ 1:

\[ 2c^2=1 \]

\[ \boxed{c=\frac1{\sqrt2}=\sqrt{0.5}} \]

Đây là trực giác giải thích hệ số được tác giả sử dụng.

Giới hạn: Trong mạng thật, \(x\) và \(F(x)\) không nhất thiết không tương quan. Do đó, phép tính trên chỉ minh họa động cơ ổn định phương sai, không phải một đảm bảo toán học rằng phương sai sau residual luôn bằng 1.

### 5.4. Ví dụ tính tay

Cho:

\[ x=[2,4] \]

\[ F(x)=[4,0] \]

Nếu không chuẩn hóa:

\[ y=x+F(x)=[6,4] \]

Nếu dùng normalized residual:

\[ y=\sqrt{0.5}[6,4] \]

\[ \boxed{y\approx[4.243,2.828]} \]

Hệ số không làm cho mọi thành phần nhỏ hơn giá trị đầu vào ban đầu; nó chỉ scale kết quả sau phép cộng.

## 6\. Shared Layers và Step-dependent Layers

### 6.1. Shared layers là gì?

[Paper --- Trang 4]

Tác giả đề xuất sử dụng một số lớp được chia sẻ giữa tất cả decision steps bởi vì chúng cùng nhận các feature từ một không gian đầu vào.

Nếu đặt:

\[ f*i(x)=F*{\mathrm{ind},i}(F\_{\mathrm{shared}}(x)) \]

thì \(F\_{\mathrm{shared}}\) là phép biến đổi có tham số giống nhau ở tất cả các steps.

Đây là cách ký hiệu khái quát do tôi sử dụng để giải thích việc chia sẻ tham số.

Ví dụ:

\[ W\_{\mathrm{shared},1} \]

là một ma trận trọng số được dùng ở Step 1, Step 2, Step 3...

Trong quá trình huấn luyện, các đường tính toán sử dụng cùng tham số này, nên gradient từ những lần sử dụng đó cùng đóng góp vào việc cập nhật nó.

### 6.2. Step-dependent layers là gì?

Đây là những lớp có tham số riêng cho từng decision step.

Ví dụ:

\[ W*{\mathrm{ind},1}\neq W*{\mathrm{ind},2} \]

Hai bước có thể học những cách biến đổi khác nhau sau khi đi qua các shared layers.

Một step có thể học một dạng quan hệ giữa các thuộc tính, trong khi step khác học những quan hệ khác.

Đây là khả năng mà tác giả muốn giữ lại khi kết hợp shared layers và independent layers.

### 6.3. So sánh ba cách thiết kế

|

Thiết kế

|

Ưu điểm tiềm năng

|

Đánh đổi

|
|

Tất cả layers đều shared

|

Tiết kiệm tham số

|

Hạn chế khả năng chuyên biệt hóa từng step

|
|

Tất cả layers đều independent

|

Từng step học phép biến đổi riêng

|

Tăng tham số khi tăng số steps

|
|

Kết hợp shared và independent

|

Tận dụng tri thức chung và xử lý riêng từng step

|

Cần lựa chọn mức chia sẻ thích hợp

|

[Paper] Tác giả sử dụng kết hợp cả hai để hướng tới năng lực biểu diễn cao trong khi vẫn tiết kiệm tham số.

[Suy luận] Bảng so sánh trên là phân tích kiến trúc; không có nghĩa đã chứng minh một lựa chọn luôn tối ưu trên mọi dataset.

### 6.4. Tại sao chia sẻ tham số giúp giảm model size?

Giả sử một lớp FC có \(H\) đầu vào, \(H\) đầu ra.

Số tham số của phần tuyến tính là:

\[ H^2+H \]

Nếu có \(N\_{\mathrm{steps}}\) steps và mỗi step có lớp riêng:

\[ N\_{\mathrm{steps}}(H^2+H) \]

Nếu cùng chia sẻ một lớp:

\[ H^2+H \]

Như vậy, tham số FC không bị nhân theo số steps khi chia sẻ.

Ví dụ với \(H=32\), \(N\_{\mathrm{steps}}=5\):

|

Cách triển khai

|

Parameters

|
|

5 FC layers độc lập

|

5.280

|
|

1 FC layer shared

|

1.056

|

Đây chỉ là ví dụ đếm tham số của một FC thông thường, chưa tính việc GLU cần tạo hai nhánh, BN và các lớp khác trong TabNet.

Điểm quan trọng: Chia sẻ tham số không có nghĩa lớp chỉ cần tính toán một lần. Nếu năm steps đưa năm đầu vào khác nhau vào cùng một lớp, phép nhân ma trận vẫn phải được thực hiện cho từng lần sử dụng.

Vì vậy, shared layers có thể tiết kiệm bộ nhớ tham số mà không làm giảm tương ứng số phép tính.

## 7\. Tại sao Feature Transformer chia đầu ra thành \(d[i]\) và \(a[i]\)?

[Paper --- Trang 3, Hình 4(a)]

Sau khi xử lý các feature được chọn, Feature Transformer tạo một biểu diễn có hai phần:

\[ \boxed{ [d[i],a[i]]=f_i(M[i]\odot f) } \]

Trong đó:

\[ d[i]\in\mathbb R^{B\times N_d} \]

\[ a[i]\in\mathbb R^{B\times N_a} \]

Một cách diễn giải là đầu ra Feature Transformer có thể được xem như một vector chứa \(N_d+N_a\) chiều rồi tách theo hai nhánh.

Feature Transformer Output

Decision representation

\(d[i]\in\mathbb R^{B\times N_d}\)Được dùng để tổng hợp dự đoán

Attention representation

\(a[i]\in\mathbb R^{B\times N_a}\)Được dùng để tạo mask ở bước kế tiếp

### 7.1. Tại sao không sử dụng cùng một vector cho cả hai việc?

[Diễn giải]

Hai nhiệm vụ có vai trò khác nhau:

- \(d[i]\) cần chứa thông tin hữu ích cho việc dự đoán nhãn hoặc giá trị mục tiêu.

- \(a[i]\) cần chứa thông tin hữu ích để lựa chọn feature tiếp theo.

Việc tách hai nhánh cho phép kiến trúc dành các chiều biểu diễn riêng cho hai chức năng.

Tuy nhiên, các nhánh vẫn được tạo từ cùng Feature Transformer, nên không phải hai quá trình học hoàn toàn độc lập.

### 7.2. Ví dụ số

Giả sử:

\[ N_d=2,\qquad N_a=3 \]

Với một mẫu, Feature Transformer tạo:

\[ h=[1.2,-0.5,\ 0.8,1.5,-0.2] \]

Ta chia:

\[ d[i]=[1.2,-0.5] \]

\[ a[i]=[0.8,1.5,-0.2] \]

Phần \(d[i]\) phục vụ Decision Aggregation.

Phần \(a[i]\) được đưa vào Attentive Transformer kế tiếp.

Đây chỉ là ví dụ về phép chia chiều. Ta chưa thực hiện ReLU hay cộng các decision outputs.

## 8\. Decision Aggregation: Tại sao cộng các bước?

Đây là bước cuối cùng của TabNet Encoder.

[Paper --- Trang 4, mục Feature processing]

Tác giả định nghĩa:

\[ \boxed{ d*{\mathrm{out}}= \sum*{i=1}^{N\_{\mathrm{steps}}} \operatorname{ReLU}(d[i]) } \]

Sau đó:

\[ \boxed{ o=W*{\mathrm{final}}d*{\mathrm{out}} } \]

Với đầu ra phân loại, tác giả bổ sung Softmax khi huấn luyện và Argmax khi suy luận.

TabNet.pdf

### 8.1. Tính tay Decision Aggregation

Giả sử TabNet có ba decision steps, mỗi bước tạo một vector hai chiều:

\[ d[1]=[2,-1] \]

\[ d[2]=[-0.5,3] \]

\[ d[3]=[1,2] \]

Bước 1 --- Áp dụng ReLU

\[ ReLU(d[1])=[2,0] \]

\[ ReLU(d[2])=[0,3] \]

\[ ReLU(d[3])=[1,2] \]

Bước 2 --- Cộng các decision representations

\[ d\_{\mathrm{out}}=[2,0]+[0,3]+[1,2] \]

\[ \boxed{d\_{\mathrm{out}}=[3,5]} \]

Bước 3 --- Ánh xạ tuyến tính cuối

Giả sử bài toán classification có hai lớp và:

\[ W\_{\mathrm{final}}= \begin{bmatrix} 1&-0.5\\ -0.5&1 \end{bmatrix} \]

Khi đó:

\[ o= \begin{bmatrix} 1&-0.5\\ -0.5&1 \end{bmatrix} \begin{bmatrix} 3\\ 5 \end{bmatrix} \]

\[ \boxed{o=[0.5,3.5]} \]

Với Softmax:

\[ p_1=\frac{e^{0.5}}{e^{0.5}+e^{3.5}}\approx0.0474 \]

\[ p_2\approx0.9526 \]

Mô hình dự đoán lớp thứ hai.

Lưu ý: Đây là phép tính minh họa một forward pass, không phải kết quả của mô hình được huấn luyện thực tế.

### 8.2. Tương tác với các Decision Steps

Bật hoặc tắt đóng góp từng decision step

Step 1

ReLU(d[1]) = [2, 0]

Sử dụng

Step 2

ReLU(d[2]) = [0, 3]

Sử dụng

Step 3

ReLU(d[3]) = [1, 2]

Sử dụng

Biểu diễn tổng hợp

## d_out = [3, 5]

Logits cuối cùng: [0.50, 3.50]

Lớp 1

## 4.74%

Lớp 2

## 95.26%

Minh họa toán học: việc tắt step chỉ loại phần đóng góp của step đó khỏi tổng, không chạy lại toàn bộ mạng. Trong TabNet thật, các steps phụ thuộc tuần tự, nên bỏ một step có thể thay đổi cả các bước phía sau.

### 8.3. Tại sao dùng tổng thay vì concatenation?

[Paper] Tác giả chủ đích sử dụng phép cộng các decision representations, lấy cảm hứng từ việc tổng hợp thông tin trong mô hình cây. Bài báo nhấn mạnh mỗi step đóng góp một phần vào kết quả.

[Diễn giải] Phép cộng giúp đầu ra có chiều \(N_d\), không tăng tuyến tính theo số lượng steps.

Nếu concatenation:

\[ [d[1],d[2],\ldots,d[N_{\mathrm{steps}}]] \]

thì biểu diễn sẽ có \(N\_{\mathrm{steps}}N_d\) chiều.

Với phép cộng:

\[ d\_{\mathrm{out}}\in\mathbb R^{B\times N_d} \]

Vì vậy, lớp dự đoán cuối không phải nhận một vector có chiều tăng theo \(N\_{\mathrm{steps}}\).

[Suy luận] Đây là một lợi ích về cấu trúc và tham số đầu ra. Nhưng bản PDF không cung cấp một phép so sánh riêng giữa phép cộng và concatenation để chứng minh lựa chọn nào luôn tốt hơn.

## 9\. Nhìn lại toàn bộ Hình 4(c) theo đúng thứ tự

Ta có thể mô tả một forward pass như sau.

```


# Pseudocode giải thích kiến trúc, không phải code
# triển khai có thể chạy trực tiếp.

features = batch_norm(input_features)

prior = ones_like(features)
attention_features = initial_feature_transform(features)

decision_outputs = []

for i in range(n_steps):

    # Attentive Transformer
    scores = attentive_transformer[i](attention_features)
    mask = sparsemax(prior * scores)

    # Feature selection
    selected = mask * features

    # Feature Transformer
    h = shared_glu_layers(selected)
    h = independent_glu_layers[i](h)

    # Split
    decision, attention_features = split(h, n_d, n_a)

    decision_outputs.append(relu(decision))

    # Prior Scale
    prior = prior * (gamma - mask)

# Decision Aggregation
d_out = sum(decision_outputs)

# Final prediction
output = final_linear(d_out)

```

Pseudocode cố ý rút gọn các đường residual, chi tiết BN và cách khởi tạo nhánh attention. Những thành phần này không nên bỏ qua khi triển khai thật.

Điều bạn cần nắm trong luồng trên:

- `selected` thay đổi theo mask ở mỗi step.

- `shared_glu_layers` có cùng tham số ở các steps.

- `independent_glu_layers[i]` có tham số riêng ở step \(i\).

- `decision` đóng góp vào đầu ra.

- `attention_features` định hướng bước kế tiếp.

- `prior` được cập nhật để điều chỉnh lịch sử sử dụng feature.

## 10\. Câu hỏi phản biện thường gặp

Câu 1. Nếu Feature Transformer đã có GLU, tại sao TabNet vẫn cần Attentive Transformer?

Câu 2. Tại sao không chia sẻ toàn bộ các lớp?

Câu 3. Nếu hai steps dùng cùng shared layer, có phải chúng tạo cùng đầu ra?

Câu 4. Tại sao Feature Transformer tạo ra hai phần d[i] và a[i]?

Câu 5. Tại sao ReLU được áp dụng sau khi tách d[i]?

Câu 6. Shared layers có làm thời gian huấn luyện giảm theo đúng tỷ lệ giảm tham số không?

Câu 7. Có phải TabNet gồm nhiều classifier nhỏ được ensemble lại?

Xem tất cả đáp án

## 11\. Những kết luận nào được paper hỗ trợ?

|

Nhận định

|

Đánh giá

|
|

Feature Transformer xử lý phi tuyến dữ liệu đã được chọn

|

[Paper] Nêu trực tiếp

|
|

Kiến trúc sử dụng FC, BN, GLU

|

[Paper] Hình 4(c)

|
|

Shared và independent layers được kết hợp

|

[Paper] Nêu trực tiếp

|
|

Residual connection với \(\sqrt{0.5}\) giúp ổn định phương sai trong quá trình học

|

[Paper] Được tác giả giải thích

|
|

Càng nhiều shared layers thì Accuracy luôn cao hơn

|

Chưa thể kết luận

|
|

GLU luôn tốt hơn ReLU trên dữ liệu bảng

|

Chưa thể kết luận

|
|

Phép cộng luôn tốt hơn concatenation

|

Chưa thể kết luận

|
|

Tăng \(N_d\), \(N_a\) luôn cải thiện kết quả

|

Chưa thể kết luận

|

Để trả lời những câu cuối một cách thực nghiệm, cần ablation studies kiểm soát các yếu tố còn lại.

## 12\. Tổng kết: Mạch logic từ Feature Selection đến Prediction

Attentive Transformer

Chọn các feature quan trọng tại step \(i\)

Feature Transformer

FC + BN + GLU, shared và independent layers

\(d[i]\)

Đóng góp dự đoán

\(a[i]\)

Chọn feature bước sau

Decision Aggregation

\(\displaystyle d\_{\mathrm{out}}=\sum_i\operatorname{ReLU}(d[i])\)Final linear layer tạo đầu ra

### Năm điều cần nhớ

1.  Feature Transformer không chọn feature; nó xử lý phi tuyến những feature đã được Attentive Transformer chọn.

2.  GLU dùng cơ chế cổng Sigmoid để điều chỉnh các chiều biểu diễn.

3.  Shared layers giảm số tham số cần học; step-dependent layers cho phép các bước học phép biến đổi riêng.

4.  Residual connection cùng hệ số \(\sqrt{0.5}\) được dùng nhằm ổn định quá trình học.

5.  Decision Aggregation cộng các biểu diễn quyết định sau ReLU; TabNet không tạo những classifier độc lập ở mỗi step.

Nếu cần giải thích ngắn trước giảng viên: Attentive Transformer xác định nên xem thông tin nào, Feature Transformer học nên xử lý thông tin đó như thế nào, còn Decision Aggregation quyết định cách kết hợp thông tin từ nhiều bước để tạo dự đoán.

Phần tiếp theo của Giai đoạn B sẽ là Loss Functions, Interpretability và Self-supervised Pre-training: cách TabNet được huấn luyện, cách tổng hợp feature importance và cách mô hình học từ dữ liệu chưa gán nhãn.
