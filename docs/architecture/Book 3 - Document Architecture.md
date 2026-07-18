Dự án: LinguaLore

Phiên bản: 1.0

Trạng thái: Bản nháp

Dành cho
- System Architect
- Project Maintainer
- Future Contributor

Lời mở đầu
Sau khi Book 02 xác định kiến trúc tổng thể của LinguaLore và Book 02.5 xác định các nguyên lý thiết kế cốt lõi, Book này tập trung định nghĩa kiến trúc của Document Domain.

Document là đơn vị tri thức trung tâm của LinguaLore. Mọi hoạt động trong hệ thống đều hướng tới việc tổ chức, xử lý hoặc nâng cao giá trị của Document.

Book này mô tả Document dưới góc nhìn kiến trúc. Tài liệu định nghĩa Document là gì, phạm vi trách nhiệm của Document Domain và mối quan hệ giữa Document với các domain khác. Book này không mô tả cách hiện thực, lưu trữ hay xử lý Document.

1. Mục đích
1.1 Mục tiêu
Book này xác định kiến trúc của Document Domain trong LinguaLore.

Mục tiêu của tài liệu là xây dựng một định nghĩa thống nhất về Document, làm nền tảng cho mọi quyết định kiến trúc và phát triển liên quan đến việc đọc, quản lý và xử lý tri thức trong hệ thống.

1.2 Phạm vi
Book này mô tả Document ở mức kiến trúc.

Bao gồm:
- Định nghĩa của Document.
- Vai trò của Document trong hệ thống.
- Phạm vi của Document Domain.
- Trách nhiệm của Document Domain.
- Quan hệ giữa Document và các domain khác.
- Kiến trúc khái niệm của Document.

Book này không mô tả:
- Chi tiết hiện thực.
- Thiết kế cơ sở dữ liệu.
- API.
- Định dạng tệp.
- Thuật toán.
- Giao diện người dùng.

1.3 Kết quả
Sau khi đọc Book này, người đọc cần hiểu:

- Document là gì trong LinguaLore.
- Document Domain chịu trách nhiệm về những gì.
- Ranh giới của Document Domain nằm ở đâu.
- Các domain khác tương tác với Document theo nguyên tắc nào.

2. Document là gì?
2.1 Định nghĩa
Trong LinguaLore, Document là đơn vị tri thức trung tâm của hệ thống.

Một Document được định nghĩa là:

Một tài sản tri thức có thể đọc được, được tổ chức có chủ đích để con người đọc, hiểu và tương tác.

Document được xác định bởi bản chất của nó, không phải bởi định dạng tệp, nguồn gốc hay cách lưu trữ.

2.2 Document tồn tại để làm gì?
Mục đích của Document là lưu giữ và truyền tải tri thức tới người đọc.

Mọi hoạt động trong LinguaLore đều hướng tới việc hỗ trợ người đọc tiếp cận, hiểu hoặc khai thác giá trị của Document.

Vì vậy, Document là trung tâm của toàn bộ kiến trúc hệ thống.

2.3 Điều gì tạo nên một Document?
Một tài sản chỉ được xem là Document khi đáp ứng đồng thời các điều kiện sau:

Có giá trị để đọc

Document phải chứa nội dung có ý nghĩa đối với người đọc.

Nội dung đó có thể là tri thức, thông tin, câu chuyện hoặc hướng dẫn.

Có tổ chức rõ ràng

Nội dung trong Document luôn được sắp xếp theo một cấu trúc có chủ đích.

Cấu trúc này giúp người đọc dễ tiếp cận, theo dõi và hiểu nội dung.

Có ranh giới xác định

Mỗi Document đại diện cho một thực thể tri thức hoàn chỉnh.

Người đọc có thể xác định đâu là bắt đầu, đâu là kết thúc và đâu là nội dung thuộc về Document đó.

2.4 Điều gì không làm thay đổi một Document?
Một Document vẫn là cùng một Document ngay cả khi:

được lưu dưới định dạng khác;
được chuyển sang hệ thống khác;
được xử lý bởi công nghệ khác;
được đọc hoặc phân tích bởi AI.

Những thay đổi về công nghệ không làm thay đổi bản chất của Document.

2.5 Điều gì không phải là Document?
Những thành phần dưới đây không được xem là Document:

- Cache
- Translation Memory
- Embeddings
- Runtime State
- Vector Database
- Knowledge Graph

Chúng chỉ hỗ trợ việc lưu trữ, xử lý hoặc truy xuất Document.

2.6 Hệ quả kiến trúc
Từ định nghĩa trên, LinguaLore áp dụng các nguyên tắc sau:

Document là nguồn tri thức trung tâm của hệ thống.
Mọi domain đều tương tác với Document thông qua phạm vi trách nhiệm của mình.
Không domain nào được thay đổi định nghĩa của Document.
Mọi quyết định kiến trúc liên quan đến Document phải tuân thủ các nguyên lý của Foundation.

3. Vai trò của Document
3.1 Document là trung tâm của kiến trúc
LinguaLore được xây dựng theo kiến trúc Document-centric.

Trong kiến trúc này, Document không chỉ là dữ liệu đầu vào hay đầu ra của hệ thống, mà là đối tượng trung tâm mà toàn bộ các domain cùng hướng tới.

Mọi chức năng của LinguaLore đều tồn tại nhằm tạo ra, tổ chức, khai thác hoặc nâng cao giá trị của Document.

Việc lựa chọn Document làm trung tâm là một quyết định kiến trúc cốt lõi của hệ thống.

3.2 Tại sao Document là trung tâm?
Giá trị mà LinguaLore quản lý không nằm ở mô hình AI, thuật toán hay công nghệ lưu trữ.

Giá trị cốt lõi của hệ thống nằm ở tri thức được chứa trong Document.

Các công nghệ có thể thay đổi theo thời gian. Mô hình AI có thể được thay thế, cơ sở dữ liệu có thể được nâng cấp và quy trình xử lý có thể được cải tiến. Tuy nhiên, Document vẫn là tài sản tri thức mà hệ thống cần bảo tồn và khai thác.

Vì vậy, LinguaLore lựa chọn xây dựng kiến trúc xoay quanh Document thay vì xoay quanh công nghệ.

3.3 Document là ngôn ngữ chung giữa các Domain
Các domain trong LinguaLore không cộng tác với nhau bằng cách chia sẻ logic nghiệp vụ.

Thay vào đó, chúng cùng sử dụng một mô hình Document thống nhất.

Điều này giúp mỗi domain có thể tập trung vào trách nhiệm của mình mà không cần biết chi tiết cách hoạt động của các domain khác.

Document vì thế đóng vai trò là ngôn ngữ chung giúp toàn bộ hệ thống duy trì sự nhất quán.

3.4 Document tạo nền tảng cho khả năng mở rộng
Khi một domain mới được bổ sung, domain đó không cần định nghĩa lại Document.

Thay vào đó, domain mới chỉ cần sử dụng mô hình Document đã được thiết lập.

Nhờ đó, hệ thống có thể mở rộng mà không làm thay đổi các domain hiện có.

Khả năng mở rộng này giúp LinguaLore thích nghi với những công nghệ và nhu cầu mới mà vẫn giữ được một kiến trúc ổn định.

3.5 Giá trị của quyết định kiến trúc
Việc lựa chọn Document làm trung tâm mang lại nhiều lợi ích cho toàn bộ hệ thống:

- Mọi domain cùng sử dụng một định nghĩa thống nhất về Document.
- Giảm sự phụ thuộc trực tiếp giữa các domain.
- Cho phép thay thế hoặc bổ sung công nghệ mà không làm thay đổi kiến trúc cốt lõi.
- Duy trì tính nhất quán của tri thức trong toàn hệ thống.
- Tạo nền tảng để hệ thống phát triển lâu dài.

4. Trách nhiệm của Document Domain
4.1 Mục đích
Document Domain chịu trách nhiệm xác định và bảo vệ mô hình kiến trúc của Document trong LinguaLore.

Domain này đóng vai trò là nền tảng chung để mọi domain khác có thể hiểu, sử dụng và trao đổi về Document theo cùng một cách.

Mục tiêu của Document Domain không phải là xử lý Document, mà là bảo đảm Document luôn được định nghĩa và diễn giải một cách nhất quán trong toàn bộ hệ thống.

4.2 Bảo đảm hệ thống luôn có một định nghĩa thống nhất về Document
Document Domain chịu trách nhiệm duy trì một định nghĩa thống nhất về Document cho toàn bộ LinguaLore.

Định nghĩa này là cơ sở để tất cả các domain cùng hiểu và sử dụng Document theo một cách nhất quán. Không domain nào được tự xây dựng hoặc diễn giải lại khái niệm Document theo nhu cầu riêng.

Khi định nghĩa của Document cần được điều chỉnh hoặc mở rộng, sự thay đổi phải được thực hiện tại Document Domain và trở thành nền tảng chung cho toàn bộ hệ thống.

4.3 Bảo đảm tính nhất quán của mô hình Document
Bên cạnh định nghĩa, Document Domain chịu trách nhiệm duy trì một mô hình khái niệm thống nhất cho Document.

Mọi thành phần cấu thành Document và mối quan hệ giữa các thành phần đó đều được xác định tại Document Domain.

Các domain khác có thể khai thác mô hình này để phục vụ trách nhiệm của mình, nhưng không được làm thay đổi hoặc phá vỡ tính nhất quán của mô hình.

Nhờ đó, toàn bộ hệ thống luôn cùng làm việc trên một nền tảng khái niệm chung.

4.4 Bảo đảm Document luôn là nền tảng chung của hệ thống
Document Domain chịu trách nhiệm bảo đảm rằng Document luôn giữ vai trò là nền tảng chung để các domain cộng tác với nhau.

Mỗi domain có thể nhìn Document dưới góc độ riêng và khai thác những khía cạnh khác nhau, nhưng đều phải dựa trên cùng một mô hình Document đã được xác lập.

Điều này giúp các domain phát triển độc lập mà vẫn duy trì khả năng tương tác và mở rộng trong cùng một kiến trúc thống nhất.

4.5 Bảo vệ tính ổn định của kiến trúc Document
Document Domain chịu trách nhiệm bảo vệ tính ổn định của khái niệm Document trước sự thay đổi của công nghệ, yêu cầu nghiệp vụ hoặc quá trình phát triển hệ thống.

Việc bổ sung một domain mới, thay thế mô hình AI, thay đổi phương thức lưu trữ hay mở rộng quy trình xử lý không được làm thay đổi bản chất của Document.

Nhờ đó, Document luôn giữ vai trò là nền tảng bền vững của kiến trúc, trong khi các thành phần khác của hệ thống có thể phát triển và thay đổi một cách linh hoạt.

5. Phạm vi của Document Domain
5.1 Mục đích
Document Domain xác định ranh giới kiến trúc của Document trong LinguaLore.

Việc xác định rõ phạm vi giúp phân chia trách nhiệm giữa các domain một cách nhất quán, tránh chồng chéo và bảo đảm mỗi domain chỉ tập trung vào phần công việc thuộc phạm vi của mình.

5.2 Những gì thuộc Document Domain
Document Domain chịu trách nhiệm quản lý các khái niệm nền tảng dùng để mô tả và định nghĩa Document.

Những khái niệm này bao gồm:
- Các khái niệm xác định bản chất của Document.
- Các khái niệm mô tả cách Document được tổ chức ở mức khái niệm.
- Các khái niệm mô tả những đặc điểm và thông tin cần thiết để nhận diện, tổ chức và quản lý Document.
- Các khái niệm mô tả mối quan hệ giữa Document với các thực thể liên quan.
- Các quy tắc bảo đảm Document được hiểu thống nhất trong toàn bộ hệ thống.

Những khái niệm trên tạo thành nền tảng chung mà các domain khác cùng sử dụng khi làm việc với Document.

5.3 Những gì không thuộc Document Domain
Document Domain không chịu trách nhiệm về cách Document được xử lý hoặc sử dụng.

Ví dụ:
Dịch Document.
Đọc Document.
Tìm kiếm Document.
Phân tích Document.
Tóm tắt Document.
Sinh nội dung.
Đồng bộ dữ liệu.
Lưu trữ dữ liệu.
Đánh chỉ mục.
Tối ưu hiệu năng.

Các chức năng này thuộc các domain chuyên biệt tương ứng.

5.4 Ranh giới với các Domain khác
Document Domain chỉ chịu trách nhiệm đối với mô hình của Document.

Khi một nhu cầu vượt ra ngoài phạm vi này, trách nhiệm sẽ được chuyển sang domain phù hợp.

Ví dụ:
Khi cần chuyển đổi nội dung giữa các ngôn ngữ, trách nhiệm thuộc Translation Domain.
Khi cần hỗ trợ người dùng tiếp cận nội dung, trách nhiệm thuộc Reading Domain.
Khi cần truy xuất hoặc định vị Document, trách nhiệm thuộc Search Domain.
Khi cần xử lý hoặc suy luận từ nội dung, trách nhiệm thuộc Knowledge Domain.

Document Domain không thay thế trách nhiệm của các domain này, cũng không can thiệp vào cách chúng thực hiện chức năng của mình.

5.5 Ý nghĩa của ranh giới kiến trúc
Việc xác định rõ phạm vi của Document Domain mang lại các lợi ích sau:
- Mỗi domain có một ranh giới trách nhiệm rõ ràng.
- Giảm sự phụ thuộc trực tiếp giữa các domain.
- Cho phép các domain phát triển độc lập mà không làm thay đổi mô hình Document.
- Bảo đảm Document luôn là nền tảng thống nhất của toàn bộ hệ thống.

6. Quan hệ với các Domain khác
6.1 Mục đích
Document Domain không hoạt động độc lập.

Để tạo ra giá trị cho người dùng, Document Domain cần cộng tác với các domain khác trong hệ thống.

Chương này mô tả nguyên tắc cộng tác giữa Document Domain và các domain khác ở mức kiến trúc.

6.2 Nguyên tắc cộng tác
Document Domain cung cấp mô hình chung của Document.

Các domain khác sử dụng mô hình này để thực hiện trách nhiệm của mình.

Sự cộng tác luôn dựa trên một định nghĩa thống nhất về Document thay vì dựa trên cách hiện thực của từng domain.

6.3 Hướng phụ thuộc
Các domain có thể phụ thuộc vào mô hình của Document.

Document Domain không phụ thuộc vào logic nghiệp vụ của các domain khác.

Điều này giúp Document Domain duy trì vai trò là nền tảng chung của toàn bộ hệ thống.

 Đây chính là Dependency Direction đã được nhắc đến trong Book 02.

6.4 Nguyên tắc mở rộng
Khi một domain mới được bổ sung, domain đó phải sử dụng mô hình Document hiện có.

Việc mở rộng hệ thống không được làm thay đổi vai trò hoặc định nghĩa của Document.

Nhờ đó, các domain có thể phát triển độc lập mà vẫn duy trì khả năng cộng tác trong cùng một kiến trúc.

7. Kiến trúc khái niệm của Document
7.1 Mục đích
Document Conceptual Model mô tả các khía cạnh kiến trúc tạo nên một Document trong LinguaLore.

Mô hình này cung cấp một ngôn ngữ chung để các domain cùng tham chiếu khi làm việc với Document. Mục tiêu của mô hình không phải là mô tả cách hiện thực Document, mà là xác định những khía cạnh cần được quản lý và duy trì một cách nhất quán trong toàn bộ hệ thống.

7.2 Nguyên tắc xây dựng mô hình
Document Conceptual Model được xây dựng theo các nguyên tắc sau:

Độc lập với công nghệ. Mô hình không phụ thuộc vào cơ sở dữ liệu, định dạng tệp, API hay ngôn ngữ lập trình.
Độc lập với implementation. Mô hình không mô tả cấu trúc dữ liệu hay chi tiết triển khai.
Độc lập với domain nghiệp vụ. Mô hình không bao gồm các khái niệm thuộc Translation, Reading, Search, AI hoặc các domain khác.
Ổn định theo thời gian. Mô hình chỉ mô tả những khía cạnh có giá trị lâu dài đối với Document.
Có khả năng mở rộng. Các domain khác có thể mở rộng cách khai thác Document mà không cần thay đổi mô hình khái niệm.

7.3 Document Conceptual Model
                     
                      Document
                         │
  ┌────────────┬──────────┼──────────┬────────────┐
  │            │          │          │            │
  ▼            ▼          ▼          ▼            ▼
Identity   Content   Metadata   Relationships  Organization

Organization mô tả cách Content của Document được tổ chức ở mức khái niệm. Mặc dù Organization gắn trực tiếp với Content, Document Domain vẫn xem đây là một khía cạnh của Document vì việc tổ chức nội dung là một phần không thể tách rời khi mô hình hóa Document.

Mô hình này mô tả các Architectural Facets của Document. Các Facet không phải là thành phần vật lý, cấu trúc dữ liệu hay chi tiết triển khai của Document. Chúng đại diện cho những phương diện mà Document Domain chịu trách nhiệm mô hình hóa và duy trì.

7.4 Các khía cạnh của Document
Identity
Identity trả lời câu hỏi:

  Đây là Document nào?

Khía cạnh này giúp phân biệt một Document với các Document khác và duy trì danh tính của Document trong toàn bộ vòng đời của hệ thống.

Identity không quy định cách nhận diện được hiện thực hóa. Việc sử dụng ID, UUID hay cơ chế khác thuộc phạm vi implementation.

Content
Content là phần tri thức mà Document truyền tải.

Đây là giá trị cốt lõi của Document và là đối tượng được các domain như Translation, Reading hay Knowledge khai thác.

Document Domain chỉ mô hình hóa sự tồn tại của Content, không quy định cách Content được xử lý.

Organization
Organization mô tả cách Content được tổ chức ở mức khái niệm.

Khía cạnh này không định nghĩa các cấu trúc cụ thể như Chapter, Section hay Paragraph, mà chỉ xác định rằng Content luôn được tổ chức theo một hình thức phù hợp với bản chất của Document.

Việc tổ chức cụ thể sẽ được xác định bởi các mô hình chuyên sâu hơn khi cần.

Metadata
Metadata mô tả những thông tin dùng để nhận diện, phân loại và quản lý Document.

Ví dụ có thể bao gồm tiêu đề, tác giả, ngôn ngữ hoặc các thông tin mô tả khác.

Document Conceptual Model chỉ xác định sự tồn tại của khía cạnh Metadata, không quy định tập thuộc tính cụ thể.

Relationships
Relationships mô tả mối quan hệ giữa Document với các Document hoặc thực thể khác trong hệ thống.

Những quan hệ này giúp đặt Document vào đúng ngữ cảnh mà không làm thay đổi bản chất của Document.

Document Conceptual Model không quy định số lượng hay loại quan hệ cụ thể.

7.5 Ý nghĩa kiến trúc
Document Conceptual Model là mô hình khái niệm thống nhất của LinguaLore.

Mọi domain khi làm việc với Document đều phải dựa trên mô hình này thay vì tự xây dựng một mô hình riêng.

Nhờ đó:

Toàn bộ hệ thống cùng sử dụng một cách hiểu thống nhất về Document.
Các domain có thể phát triển độc lập mà vẫn duy trì khả năng cộng tác.
Việc thay đổi công nghệ hoặc bổ sung chức năng không làm thay đổi bản chất của Document.
Các tài liệu kiến trúc ở các Book sau có thể tham chiếu trực tiếp đến cùng một mô hình khái niệm.