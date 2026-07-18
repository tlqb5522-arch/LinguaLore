Dự án: LinguaLore

Phiên bản: 1.0

Trạng thái: Bản nháp

Dành cho
- System Architect
- Project Maintainer
- Future Contributor

Lời mở đầu
Core Design Principles xác định những nguyên tắc nền tảng chi phối mọi quyết định thiết kế của LinguaLore. Khác với các tài liệu mô tả kiến trúc hoặc cách hiện thực hệ thống, Book này tập trung giải thích vì sao các quyết định kiến trúc được đưa ra và những nguyên tắc nào phải luôn được duy trì trong suốt vòng đời của dự án.

Trước khi đi vào từng Principle, người đọc cần hiểu phạm vi, đối tượng, vai trò và cấu trúc của tài liệu. Những nội dung này tạo nên bối cảnh chung để các Principle có thể được diễn giải và áp dụng một cách nhất quán.

1. Mục đích
Tài liệu này định nghĩa các nguyên tắc thiết kế cốt lõi của LinguaLore.

Khác với Book 02 – Core Architecture, tập trung mô tả cấu trúc tổng thể của hệ thống, Book này giải thích tư duy và lý do đằng sau các quyết định thiết kế. Các Principle được trình bày ở đây đóng vai trò như những tiêu chuẩn nền tảng để đánh giá mọi quyết định về thiết kế, kiến trúc và phát triển của dự án.

Book này không mô tả cách triển khai cụ thể. Thay vào đó, tài liệu xác định những nguyên tắc phải luôn được duy trì trong suốt vòng đời của LinguaLore.

2. Đối tượng
Tài liệu này dành cho:

Project Maintainer
Future Contributors
System Architects
AI Assistants tham gia phát triển LinguaLore

Người đọc nên hoàn thành Book 01 – Vision và Book 02 – Core Architecture trước khi đọc tài liệu này.

3. Phạm vi
Các Principle trong Book này áp dụng cho toàn bộ LinguaLore.

Mọi thiết kế được trình bày từ Book 03 trở đi đều phải tuân thủ những nguyên tắc này.

Trong trường hợp một thiết kế mới mâu thuẫn với các Principle của Book này, thiết kế đó phải được xem xét và điều chỉnh trước khi triển khai.

4. Quan hệ với các Book khác
Ba tài liệu đầu tiên của LinguaLore tạo thành nền tảng của toàn bộ hệ thống.

Book 1 – Vision xác định mục tiêu, giá trị và định hướng dài hạn của dự án.
Book 2 – Core Architecture mô tả cách hệ thống được tổ chức ở mức tổng quan.
Book 2.5 – Core Design Principles giải thích những nguyên tắc thiết kế làm cơ sở cho mọi quyết định kiến trúc và phát triển.

Ba tài liệu này được xem là Foundation Documents của LinguaLore.

5. Cách đọc tài liệu
Mỗi Principle đều bắt đầu bằng một phần Metadata nhằm cung cấp ngữ cảnh tổng quan trước khi đi vào nội dung chi tiết.

Thành phần Metadata            Ý nghĩa
Motto                          Tuyên bố ngắn gọn thể hiện tinh thần cốt lõi của Principle.
Applies To                     Phạm vi mà Principle này áp dụng.
Keywords                       Các khái niệm chính liên quan đến Principle.

Phần nội dung chính của mỗi Principle được tổ chức theo cấu trúc dưới đây. Cấu trúc này phản ánh trình tự lập luận được sử dụng xuyên suốt toàn bộ Book.

Thành phần	            Ý nghĩa
Purpose                 Mục tiêu của Principle.
Context	                Bối cảnh hình thành Principle.
Problem	                Vấn đề cần giải quyết.
Decision	              Quyết định thiết kế.
Rationale	              Lý do lựa chọn quyết định đó.
Rejected Alternatives	  Những phương án đã được cân nhắc nhưng không lựa chọn.
Consequences	          Lợi ích và những đánh đổi của quyết định.
Checklist	              Tiêu chí đánh giá một thiết kế có tuân thủ Principle hay không

6. Cấu trúc tài liệu
Các Principle được chia thành bốn nhóm theo phạm vi ảnh hưởng.

Part	Chủ đề	                Trọng tâm
B	 Product Philosophy	        Giá trị cốt lõi của sản phẩm.
C	 Architecture Philosophy	  Cách tổ chức hệ thống.
D	 Knowledge Philosophy	      Cách xây dựng và quản lý tri thức.
E	 Evolution Philosophy	      Khả năng phát triển trong tương lai.

Các nhóm Principle được sắp xếp theo trình tự từ mục tiêu của sản phẩm, đến kiến trúc, hệ thống tri thức và cuối cùng là khả năng tiến hóa của toàn bộ nền tảng.

Phần I. Triết lý sản phẩm
Mọi quyết định thiết kế của LinguaLore đều bắt đầu từ mục tiêu của sản phẩm.

Trước khi xác định kiến trúc, hệ thống tri thức hay khả năng mở rộng, cần xác định giá trị mà hệ thống hướng tới và đối tượng mà hệ thống phục vụ. Principle trong phần này thiết lập triết lý cốt lõi của LinguaLore. Mọi Principle còn lại đều được xây dựng trên nền tảng đó.

Phần này trả lời câu hỏi nền tảng sau:

  Hệ thống nên được thiết kế để phục vụ ai trước tiên?

Principle I — Reading First
P1.0 Metadata
P1.0.1 Motto
The reading experience defines every architectural decision.

P1.0.2 Applies To
Product — Sản phẩm
User Experience — Trải nghiệm người dùng
Translation Pipeline — Quy trình dịch
Knowledge System — Hệ thống tri thức

P1.0.4 Keywords
Reading
User Experience
Translation Quality
Architecture Decision
Product Philosophy

P1.1 Purpose
Thiết lập Reading First là nguyên tắc ưu tiên cao nhất để đánh giá mọi quyết định kiến trúc trong LinguaLore.

Nguyên tắc này cung cấp một tiêu chí thống nhất nhằm định hướng các quyết định thiết kế và duy trì mục tiêu cốt lõi của hệ thống trong suốt vòng đời phát triển.

P1.2 Context
Trong quá trình phát triển, kiến trúc phải cân bằng nhiều thuộc tính chất lượng như hiệu năng, khả năng mở rộng, khả năng bảo trì, chi phí vận hành và năng lực của mô hình AI.

Các thuộc tính này đều quan trọng nhưng không phải lúc nào cũng dẫn đến cùng một lựa chọn thiết kế.

Do đó, hệ thống cần một nguyên tắc ưu tiên để giải quyết các xung đột giữa các mục tiêu kiến trúc.

P1.3 Problem
Nếu không có tiêu chí ưu tiên thống nhất, từng thành phần của hệ thống có thể tối ưu theo các mục tiêu khác nhau.

Điều này dẫn đến việc các quyết định kiến trúc cải thiện các chỉ số kỹ thuật nhưng không cải thiện giá trị mà người dùng thực sự nhận được khi đọc tài liệu.

Về lâu dài, kiến trúc sẽ mất tính nhất quán và dần lệch khỏi mục tiêu của sản phẩm.

P1.4 Decision
Mọi quyết định kiến trúc phải được đánh giá trước tiên dựa trên tác động của chúng đối với trải nghiệm đọc.

Khi nhiều phương án cùng đáp ứng các yêu cầu chức năng và kỹ thuật, phương án cải thiện trải nghiệm đọc phải được ưu tiên.

Các thuộc tính như hiệu năng, chi phí vận hành, khả năng mở rộng hoặc năng lực của mô hình AI không được trở thành mục tiêu tối ưu độc lập nếu chúng không trực tiếp tạo ra giá trị cho trải nghiệm đọc.

Nguyên tắc này áp dụng cho toàn bộ kiến trúc của LinguaLore.

P1.5 Rationale
Trải nghiệm đọc là giá trị cuối cùng mà LinguaLore mang lại cho người dùng.

Việc xác định rõ một tiêu chí ưu tiên giúp các quyết định được đưa ra ở những thời điểm khác nhau vẫn hướng tới cùng một mục tiêu, giảm tối ưu cục bộ và duy trì tính nhất quán của kiến trúc trong dài hạn.

P1.6 Rejected Alternatives
AI First

Đặt năng lực của mô hình AI làm trung tâm của mọi quyết định kiến trúc.

Cách tiếp cận này làm tăng mức độ phụ thuộc vào công nghệ và làm giảm khả năng thích ứng khi công nghệ thay đổi.

Performance First

Ưu tiên tốc độ xử lý hoặc chi phí vận hành.

Các thuộc tính này chỉ có ý nghĩa khi vẫn duy trì hoặc cải thiện trải nghiệm đọc.

Feature First

Đánh giá giá trị của hệ thống dựa trên số lượng tính năng.

Việc bổ sung tính năng không đồng nghĩa với việc cải thiện trải nghiệm đọc và có thể làm tăng độ phức tạp của kiến trúc.

P1.7 Consequences
P1.7.1 Benefits
Thiết lập một tiêu chí đánh giá thống nhất cho mọi quyết định kiến trúc.
Duy trì định hướng phát triển ổn định khi công nghệ thay đổi.
Giảm nguy cơ tối ưu cục bộ giữa các thành phần của hệ thống.
Tăng tính nhất quán của toàn bộ kiến trúc.

P1.7.2 Costs
Một số giải pháp tối ưu về hiệu năng hoặc chi phí có thể không được lựa chọn.
Việc đánh giá thiết kế cần xem xét thêm tác động đối với trải nghiệm đọc.

P1.7.3 Implications
Mọi Principle trong Book 02.5 phải tuân thủ định hướng của nguyên tắc này.
Các Book tiếp theo phải thể hiện cách áp dụng nguyên tắc này trong phạm vi của chúng.
Khi các mục tiêu thiết kế xung đột, trải nghiệm đọc là tiêu chí ưu tiên để đưa ra quyết định.

P1.8 Checklist
Một quyết định kiến trúc phù hợp với nguyên tắc này nếu có thể trả lời Có cho phần lớn các câu hỏi sau:

  □ Có cải thiện trải nghiệm đọc không?
  □ Có giúp nội dung tự nhiên và nhất quán hơn không?
  □ Có giảm gánh nặng nhận thức của người đọc không?
  □ Có tránh tối ưu chỉ vì các chỉ số kỹ thuật không?
  □ Có phù hợp với định hướng dài hạn của LinguaLore không?

Nếu phần lớn câu trả lời là Không, quyết định đó cần được xem xét lại.

P1.9 Key Takeaway
Mọi quyết định kiến trúc của LinguaLore đều phải được đánh giá dựa trên giá trị mà chúng mang lại cho trải nghiệm đọc.

Phần II. Triết lý kiến trúc
Product Philosophy xác định mục tiêu mà LinguaLore hướng tới. Architecture Philosophy xác định những nguyên tắc nền tảng định hướng cách hệ thống được thiết kế để đạt được mục tiêu đó.

Các Principle trong phần này không quy định công nghệ, mô hình AI hay cách triển khai cụ thể. Thay vào đó, chúng thiết lập các quyết định kiến trúc có tính ổn định và lâu dài, làm cơ sở cho các quyết định kiến trúc được trình bày trong các Book tiếp theo.

Mỗi Principle trả lời một câu hỏi cốt lõi của kiến trúc:

  Điều gì là trung tâm của hệ thống?
  Trách nhiệm nên được phân tách như thế nào?
  Kiến trúc nên phụ thuộc vào nguồn dữ liệu ở mức nào?
  AI giữ vai trò gì trong toàn bộ hệ thống?

Bốn Principle dưới đây cùng xác định nền tảng kiến trúc của LinguaLore và cung cấp tiêu chí để đánh giá các quyết định thiết kế trong suốt vòng đời phát triển của dự án.

Principle II — Document First
P2.0 Metadata
P2.0.1 Motto
The document is the center of the system.

P2.0.2 Applies To
Document Model — Mô hình tài liệu
System Architecture — Kiến trúc hệ thống
Translation Pipeline — Quy trình dịch
Knowledge System — Hệ thống tri thức

P2.0.4 Keywords
Document
Architecture
System Design
Translation
Knowledge

P2.1 Purpose
Thiết lập Document là thực thể trung tâm của LinguaLore.

Nguyên tắc này định hướng mọi quyết định kiến trúc được tổ chức xoay quanh một đối tượng ổn định của hệ thống thay vì phụ thuộc vào công nghệ hoặc quy trình xử lý.

P2.2 Context
LinguaLore quản lý toàn bộ vòng đời của một tài liệu, từ nội dung gốc đến bản dịch, tri thức bổ trợ, báo cáo chất lượng và các thông tin liên quan.

Trong quá trình đó, nhiều thành phần cùng tương tác với một tài liệu nhưng đảm nhiệm các trách nhiệm khác nhau.

Kiến trúc cần một điểm quy chiếu chung để các thành phần này có thể phát triển độc lập mà vẫn duy trì tính nhất quán của toàn hệ thống.

P2.3 Problem
Nếu không xác định rõ một thực thể trung tâm, mỗi thành phần sẽ có xu hướng xây dựng mô hình dữ liệu và quy trình xử lý theo nhu cầu riêng.

Theo thời gian, điều này có thể dẫn đến:

mô hình dữ liệu phân tán;
phụ thuộc chéo giữa các thành phần;
khó mở rộng;
khó duy trì tính nhất quán của kiến trúc.

Việc thay đổi một thành phần cũng có thể tạo ra ảnh hưởng ngoài phạm vi trách nhiệm của chính nó.

P2.4 Decision
Document phải là thực thể trung tâm của LinguaLore.

Kiến trúc của hệ thống phải được tổ chức xoay quanh Document và các mối quan hệ của nó.

Mọi thành phần mới phải chứng minh được vai trò của mình đối với việc tạo lập, xử lý, quản lý hoặc nâng cao giá trị của Document trước khi được tích hợp vào kiến trúc.

Kiến trúc không được tổ chức xoay quanh:

mô hình AI;
quy trình xử lý;
giao diện người dùng;
hoặc bất kỳ công nghệ cụ thể nào.

P2.5 Rationale
Một kiến trúc bền vững nên được xây dựng quanh các khái niệm ổn định của hệ thống thay vì các thành phần kỹ thuật có thể thay đổi.

Trong LinguaLore, Document là đối tượng mà toàn bộ hệ thống cùng quản lý, xử lý và làm giàu trong suốt vòng đời của nó.

Việc lựa chọn Document làm thực thể trung tâm giúp duy trì một mô hình kiến trúc nhất quán, giảm phụ thuộc vào công nghệ và tạo nền tảng ổn định cho sự phát triển lâu dài của hệ thống.

P2.6 Rejected Alternatives
AI First

Tổ chức kiến trúc xoay quanh mô hình AI.

Cách tiếp cận này làm tăng mức độ phụ thuộc vào một công nghệ cụ thể và làm giảm khả năng thay thế hoặc nâng cấp mô hình trong tương lai.

Pipeline First

Tổ chức kiến trúc theo quy trình xử lý.

Cách tiếp cận này khiến kiến trúc phản ánh trình tự xử lý hiện tại thay vì cấu trúc tổng thể của hệ thống, làm giảm khả năng thích ứng khi quy trình thay đổi.

Feature First

Tổ chức kiến trúc theo từng nhóm tính năng.

Cách tiếp cận này dễ tạo ra các mô hình dữ liệu phân tán và làm suy giảm tính nhất quán của toàn bộ hệ thống.

P2.7 Consequences
P2.7.1 Benefits
Thiết lập một thực thể trung tâm cho toàn bộ kiến trúc.
Duy trì tính nhất quán giữa các thành phần của hệ thống.
Giảm phụ thuộc vào công nghệ và quy trình xử lý.
Hỗ trợ mở rộng hệ thống mà không làm thay đổi nền tảng kiến trúc.

P2.7.2 Costs
Mọi thành phần mới cần chứng minh mối liên hệ với Document.
Một số giải pháp tối ưu cục bộ có thể cần điều chỉnh để phù hợp với kiến trúc chung.

P2.7.3 Implications
Các Book tiếp theo phải coi Document là điểm quy chiếu của kiến trúc.
Các mô hình dữ liệu và quy trình xử lý phải được xây dựng xoay quanh Document.
Việc thay đổi công nghệ hoặc mô hình AI không được làm thay đổi vai trò trung tâm của Document.

P2.8 Checklist
Một quyết định kiến trúc phù hợp với nguyên tắc này nếu có thể trả lời Có cho phần lớn các câu hỏi sau:

  □ Quyết định này có coi **Document** là thực thể trung tâm không?
  □ Có duy trì tính nhất quán của kiến trúc không?
  □ Có còn đúng khi hệ thống được mở rộng trong tương lai không?
  □ Có tạo ra sự phụ thuộc vào công nghệ hoặc quy trình cụ thể không?

Nếu phần lớn câu trả lời là Không, quyết định đó cần được xem xét lại.

P2.9 Key Takeaway
Kiến trúc của LinguaLore được tổ chức xoay quanh Document. Công nghệ và quy trình có thể thay đổi, nhưng vai trò trung tâm của Document không thay đổi.

Principle III — Separation of Responsibilities
P3.0 Metadata
P3.0.1 Motto
Every responsibility has one owner.

P3.0.2 Applies To
System Architecture — Kiến trúc hệ thống
Architectural Elements — Thành phần kiến trúc
Translation Pipeline — Quy trình dịch
Knowledge System — Hệ thống tri thức

P3.0.4 Keywords
Responsibility
Ownership
Architectural Boundaries
Cohesion
Coupling

P3.1 Purpose
Thiết lập nguyên tắc phân định trách nhiệm giữa các thành phần của kiến trúc.

Nguyên tắc này đảm bảo mỗi trách nhiệm đều có một chủ thể chịu trách nhiệm rõ ràng, từ đó duy trì ranh giới kiến trúc nhất quán và hỗ trợ khả năng phát triển lâu dài của hệ thống.

P3.2 Context
LinguaLore được hình thành từ nhiều thành phần cùng phối hợp để quản lý tài liệu, xử lý bản dịch và xây dựng tri thức.

Trong quá trình phát triển, số lượng thành phần và mối quan hệ giữa chúng sẽ tiếp tục tăng.

Để hệ thống có thể mở rộng mà vẫn duy trì tính nhất quán, mỗi thành phần cần có phạm vi trách nhiệm được xác định rõ.

P3.3 Problem
Khi ranh giới trách nhiệm không rõ ràng, nhiều thành phần có thể cùng thực hiện một nhiệm vụ hoặc cùng chịu trách nhiệm đối với một hành vi của hệ thống.

Điều này dẫn đến:

trách nhiệm chồng chéo;
logic bị phân tán hoặc lặp lại;
phụ thuộc chéo giữa các thành phần;
khó xác định nơi cần thay đổi khi hệ thống phát triển.

Theo thời gian, kiến trúc trở nên khó bảo trì và khó mở rộng.

P3.4 Decision
Mỗi trách nhiệm kiến trúc phải có một chủ thể chịu trách nhiệm chính.

Một thành phần kiến trúc không nên đồng thời đảm nhiệm nhiều trách nhiệm không liên quan.

Một trách nhiệm không nên được phân tán giữa nhiều thành phần nếu không có lý do kiến trúc rõ ràng.

Ranh giới trách nhiệm phải được xác định trước khi bổ sung, thay đổi hoặc mở rộng bất kỳ thành phần nào của hệ thống.

P3.5 Rationale
Ranh giới trách nhiệm rõ ràng giúp mỗi thành phần có thể phát triển, thay đổi hoặc thay thế mà không tạo ra tác động ngoài phạm vi của mình.

Việc mỗi trách nhiệm có một chủ thể chịu trách nhiệm chính cũng giúp giảm phụ thuộc chéo, tăng tính gắn kết của từng thành phần và duy trì tính nhất quán của toàn bộ kiến trúc.

P3.6 Rejected Alternatives
Shared Ownership

Nhiều thành phần cùng chịu trách nhiệm chính cho một hành vi hoặc một loại dữ liệu.

Cách tiếp cận này làm giảm khả năng xác định nguồn gốc của thay đổi và tăng mức độ phụ thuộc giữa các thành phần.

Multi-Responsibility Elements

Một thành phần đồng thời đảm nhiệm nhiều trách nhiệm không liên quan.

Điều này làm tăng độ phức tạp, giảm tính gắn kết và khiến thành phần trở nên khó bảo trì.

Technology-Oriented Boundaries

Phân chia trách nhiệm dựa trên framework, thư viện hoặc công nghệ.

Cách tiếp cận này khiến kiến trúc phụ thuộc vào công nghệ thay vì phản ánh cấu trúc logic của hệ thống.

P3.7 Consequences
P3.7.1 Benefits
Thiết lập ranh giới trách nhiệm rõ ràng cho toàn bộ kiến trúc.
Giảm phụ thuộc chéo giữa các thành phần.
Tăng tính gắn kết của từng thành phần.
Giúp việc thay đổi hoặc mở rộng hệ thống trở nên an toàn và dễ dự đoán hơn.

P3.7.2 Costs
Cần đầu tư thời gian để xác định và duy trì ranh giới trách nhiệm.
Một số thiết kế hiện có có thể cần được điều chỉnh để loại bỏ trách nhiệm chồng chéo.

P3.7.3 Implications
Các Book kiến trúc tiếp theo phải xác định rõ trách nhiệm của từng thành phần.
Không bổ sung thành phần mới nếu trách nhiệm của nó chồng lấn với thành phần hiện có mà không có cơ sở kiến trúc rõ ràng.
Mọi thay đổi kiến trúc cần đánh giá tác động đến ranh giới trách nhiệm trước khi được chấp nhận.

P3.8 Checklist
Một quyết định kiến trúc phù hợp với nguyên tắc này nếu có thể trả lời Có cho phần lớn các câu hỏi sau:

  □ Trách nhiệm đã được xác định rõ chưa?
  □ Trách nhiệm này đã có một chủ thể chịu trách nhiệm chính chưa?
  □ Có tránh được sự chồng chéo với các thành phần khác không?
  □ Có giảm phụ thuộc chéo giữa các thành phần không?
  □ Có duy trì được ranh giới kiến trúc rõ ràng không?

Nếu phần lớn câu trả lời là Không, quyết định đó cần được xem xét lại.

P3.9 Key Takeaway
Một kiến trúc bền vững bắt đầu từ những ranh giới trách nhiệm rõ ràng, nơi mỗi trách nhiệm đều có đúng một chủ thể chịu trách nhiệm chính.

Principle IV — Source Independence
P4.0 Metadata
P4.0.1 Motto
A document is defined by what it is, not where it comes from.

P4.0.2 Applies To
Document Acquisition — Tiếp nhận tài liệu
System Architecture — Kiến trúc hệ thống
Translation Pipeline — Quy trình dịch
Knowledge System — Hệ thống tri thức

P4.0.4 Keywords
Source
Document
Independence
Integration
Architecture

P4.1 Purpose
Thiết lập nguyên tắc rằng nguồn gốc của một Document không quyết định kiến trúc của hệ thống.

Nguyên tắc này đảm bảo LinguaLore có thể tiếp nhận Document từ nhiều nguồn khác nhau mà vẫn duy trì một kiến trúc thống nhất.

P4.2 Context
Document có thể đến từ nhiều nguồn khác nhau và tập nguồn này có thể tiếp tục mở rộng trong tương lai.

Sau khi được tiếp nhận vào hệ thống, mọi Document đều tham gia cùng một kiến trúc và cùng một vòng đời xử lý, bất kể nguồn gốc ban đầu của chúng.

P4.3 Problem
Nếu kiến trúc phụ thuộc vào từng nguồn cụ thể, mỗi nguồn mới sẽ kéo theo các thay đổi trong kiến trúc.

Theo thời gian, hệ thống sẽ hình thành các nhánh xử lý riêng cho từng nguồn, làm tăng mức độ phụ thuộc, giảm tính nhất quán và khiến việc mở rộng trở nên khó khăn.

P4.4 Decision
Kiến trúc không được phụ thuộc vào nguồn gốc của Document.

Mọi Document, sau khi được tiếp nhận vào hệ thống, phải được đối xử như nhau bất kể chúng đến từ đâu.

Việc bổ sung hoặc loại bỏ một nguồn mới không được làm thay đổi các quyết định kiến trúc cốt lõi.

P4.5 Rationale
Nguồn gốc của một Document là yếu tố có thể thay đổi theo nhu cầu sử dụng và sự phát triển của hệ thống.

Ngược lại, kiến trúc cần duy trì tính ổn định trong suốt vòng đời của dự án.

Việc tách biệt kiến trúc khỏi nguồn gốc của Document giúp hệ thống thích ứng với các nguồn mới mà không làm thay đổi nền tảng kiến trúc.

P4.6 Rejected Alternatives
Source-Oriented Architecture

Tổ chức kiến trúc theo từng nguồn Document.

Điều này làm tăng mức độ phụ thuộc và tạo ra nhiều luồng xử lý riêng biệt.

Fixed Source Assumption

Giả định rằng tập nguồn của Document sẽ không thay đổi.

Giả định này làm giảm khả năng thích ứng của hệ thống trong dài hạn.

Source-Specific Processing

Đưa logic kiến trúc phụ thuộc trực tiếp vào từng nguồn.

Điều này làm suy giảm tính nhất quán của toàn bộ hệ thống.

P4.7 Consequences
P4.7.1 Benefits
Giảm phụ thuộc vào nguồn gốc của Document.
Dễ tích hợp các nguồn mới.
Duy trì một kiến trúc thống nhất.
Tăng khả năng mở rộng trong dài hạn.

P4.7.2 Costs
Cần xác định rõ ranh giới giữa việc tiếp nhận nguồn và kiến trúc cốt lõi.
Một số tối ưu dành riêng cho từng nguồn có thể không được áp dụng.

P4.7.3 Implications
Các Book tiếp theo không được giả định một nguồn Document duy nhất.
Việc bổ sung nguồn mới không được làm thay đổi kiến trúc cốt lõi.
Mọi nguồn đều phải hội tụ về cùng một mô hình Document trước khi tham gia các bước xử lý tiếp theo.

P4.8 Checklist
Một quyết định phù hợp với nguyên tắc này nếu có thể trả lời Có cho phần lớn các câu hỏi sau:

  □ Kiến trúc có phụ thuộc vào một nguồn Document cụ thể không?
  □ Có thể bổ sung một nguồn mới mà không thay đổi kiến trúc không?
  □ Mọi Document có được xử lý theo cùng một nguyên tắc sau khi được tiếp nhận không?
  □ Có tránh đưa logic phụ thuộc nguồn vào kiến trúc không?

Nếu phần lớn câu trả lời là Không, quyết định đó cần được xem xét lại.

P4.9 Key Takeaway
Document có thể đến từ bất kỳ đâu; kiến trúc của LinguaLore không được thay đổi vì điều đó.

Principle V — AI is Replaceable
P5.0 Metadata
P5.0.1 Motto
Architecture outlives technology.

P5.0.2 Applies To
AI Integration — Tích hợp AI
Translation Pipeline — Quy trình dịch
System Architecture — Kiến trúc hệ thống
Technology Integration — Tích hợp công nghệ

P5.0.4 Keywords
AI
Technology
Replaceability
Architecture
Independence

P5.1 Purpose
Thiết lập nguyên tắc rằng kiến trúc của LinguaLore không phụ thuộc vào bất kỳ công nghệ xử lý cụ thể nào.

Trong giai đoạn hiện tại, nguyên tắc này được áp dụng trực tiếp đối với AI.

Mặc dù nguyên tắc này được diễn đạt thông qua AI, nhưng nó phản ánh một quy tắc kiến trúc tổng quát hơn: kiến trúc không được phụ thuộc vào bất kỳ công nghệ xử lý cụ thể nào.

Trong LinguaLore, AI là trường hợp áp dụng quan trọng nhất của nguyên tắc này.

P5.2 Context
Các công nghệ xử lý, đặc biệt là AI, thay đổi nhanh hơn nhiều so với vòng đời của một hệ thống phần mềm.

Trong suốt quá trình phát triển của LinguaLore, mô hình AI, framework hoặc phương pháp xử lý có thể được thay thế nhiều lần.

Tuy nhiên, kiến trúc của hệ thống cần duy trì tính ổn định bất chấp những thay đổi đó.

P5.3 Problem
Nếu kiến trúc được xây dựng dựa trên khả năng hoặc giới hạn của một công nghệ xử lý cụ thể, mỗi lần thay đổi công nghệ sẽ kéo theo thay đổi trong kiến trúc.

Điều này làm tăng chi phí bảo trì, giảm khả năng thích ứng và khiến hệ thống dần phụ thuộc vào công nghệ hiện tại.

P5.4 Decision
Kiến trúc không được phụ thuộc vào bất kỳ công nghệ xử lý cụ thể nào.

AI phải được xem là một thành phần có thể thay thế trong kiến trúc.

Việc thay đổi, nâng cấp hoặc loại bỏ AI không được làm thay đổi các quyết định kiến trúc cốt lõi của hệ thống.

Các quyết định kiến trúc không được đưa ra chỉ để phục vụ khả năng hoặc giới hạn của một mô hình AI cụ thể.

P5.5 Rationale
Giá trị lâu dài của LinguaLore nằm ở kiến trúc, dữ liệu và tri thức của hệ thống, không nằm ở một công nghệ xử lý cụ thể.

Việc giữ AI ở vai trò có thể thay thế giúp hệ thống thích ứng với sự phát triển của công nghệ mà vẫn bảo toàn nền tảng kiến trúc.

P5.6 Rejected Alternatives
Model-Centric Architecture

Tổ chức kiến trúc xoay quanh một mô hình AI.

Điều này làm giảm khả năng thay thế hoặc nâng cấp công nghệ trong tương lai.

Vendor Lock-in

Phụ thuộc vào một nhà cung cấp AI.

Cách tiếp cận này làm hạn chế khả năng lựa chọn công nghệ và tăng rủi ro khi môi trường bên ngoài thay đổi.

Technology-Driven Architecture

Để khả năng hoặc giới hạn của công nghệ quyết định kiến trúc.

Điều này khiến kiến trúc thay đổi theo công nghệ thay vì phục vụ mục tiêu của hệ thống.

P5.7 Consequences
P5.7.1 Benefits
Giảm phụ thuộc vào công nghệ xử lý.
Dễ thay thế hoặc nâng cấp AI.
Tăng khả năng thích ứng với công nghệ mới.
Bảo vệ tính ổn định của kiến trúc trong dài hạn.

P5.7.2 Costs
Cần duy trì ranh giới rõ ràng giữa kiến trúc và công nghệ xử lý.
Một số tối ưu dành riêng cho từng công nghệ có thể không được áp dụng.

P5.7.3 Implications
Các Book tiếp theo không được giả định một mô hình AI duy nhất.
Việc thay đổi công nghệ xử lý không được làm thay đổi kiến trúc cốt lõi.
AI được xem là một khả năng của hệ thống, không phải là nền tảng của kiến trúc.

P5.8 Checklist
Một quyết định phù hợp với nguyên tắc này nếu có thể trả lời Có cho phần lớn các câu hỏi sau:

  □ Kiến trúc có phụ thuộc vào một công nghệ xử lý cụ thể không?
  □ AI có thể được thay thế mà không thay đổi kiến trúc không?
  □ Có tránh phụ thuộc vào một mô hình hoặc nhà cung cấp AI không?
  □ Các quyết định kiến trúc có còn đúng nếu công nghệ xử lý thay đổi không?

Nếu phần lớn câu trả lời là Không, quyết định đó cần được xem xét lại.

P5.9 Key Takeaway
Công nghệ xử lý sẽ thay đổi theo thời gian. Kiến trúc của LinguaLore phải đủ ổn định để những thay đổi đó không làm thay đổi nền tảng của hệ thống.

Bốn Principle trong phần này xác định nền tảng kiến trúc của LinguaLore. Chúng trả lời các câu hỏi cốt lõi về đối tượng trung tâm, cách phân định trách nhiệm, mức độ phụ thuộc vào nguồn tài liệu và vai trò của công nghệ xử lý. Các Book tiếp theo sẽ áp dụng các nguyên tắc này vào những quyết định kiến trúc cụ thể.

Phần III. Triết lý tri thức
Architecture Philosophy xác định cách LinguaLore được xây dựng. Knowledge Philosophy xác định cách LinguaLore không ngừng cải thiện chất lượng của mình theo thời gian.

Kiến trúc tạo ra một nền tảng ổn định, nhưng chất lượng lâu dài của hệ thống chỉ được hình thành thông qua tri thức được tích lũy, kiểm chứng và tái sử dụng.

Các Principle trong phần này xác định những nguyên tắc nền tảng cho việc xây dựng và quản lý tri thức. Chúng đảm bảo rằng mọi cải tiến đều dựa trên bằng chứng, được tổ chức theo cấu trúc rõ ràng và có thể tiếp tục tạo ra giá trị ngay cả khi mô hình AI thay đổi.

Bốn Principle dưới đây lần lượt trả lời các câu hỏi cốt lõi của triết lý tri thức:
  Điều gì tạo nên chất lượng lâu dài của hệ thống?
  Tri thức được hình thành từ đâu?
  Tri thức phát triển như thế nào theo thời gian?
  Tri thức nên được tổ chức như thế nào để có thể mở rộng và tái sử dụng?

Principle VI — Knowledge over Model
P6.0 Metadata
P6.0.1 Motto
Knowledge outlives models.

P6.0.2 Applies To
Knowledge System — Hệ thống tri thức
Translation Pipeline — Quy trình dịch
AI Integration — Tích hợp AI
System Evolution — Phát triển hệ thống

P6.0.4 Keywords
Knowledge
AI Model
Long-term Value
Reusability
Evolution

P6.1 Purpose
Thiết lập nguyên tắc rằng Knowledge là tài sản tạo nên giá trị lâu dài của LinguaLore, trong khi mô hình AI chỉ là phương tiện để khai thác và áp dụng tri thức đó.

Nguyên tắc này đảm bảo giá trị của hệ thống được tích lũy thông qua tri thức có thể bảo tồn và tái sử dụng, thay vì phụ thuộc vào một mô hình AI cụ thể.

P6.2 Context
Các mô hình AI sẽ tiếp tục phát triển và thay đổi trong suốt vòng đời của LinguaLore.

Việc thay thế mô hình có thể cải thiện năng lực xử lý, nhưng không tự tạo ra tri thức đặc thù của hệ thống.

Để chất lượng có thể tiếp tục được nâng cao theo thời gian, LinguaLore cần lưu giữ và phát triển tri thức một cách độc lập với các mô hình AI đang được sử dụng.

P6.3 Problem
Nếu chất lượng của hệ thống phụ thuộc chủ yếu vào khả năng của một mô hình AI, mọi thay đổi hoặc thay thế mô hình đều có nguy cơ làm mất đi những cải tiến đã tích lũy.

Điều này khiến hệ thống khó duy trì chất lượng ổn định trong dài hạn và làm giảm khả năng kế thừa những kinh nghiệm đã thu được.

P6.4 Decision
Knowledge phải được xem là tài sản lâu dài của LinguaLore.

Mô hình AI không được xem là nơi lưu trữ tri thức của hệ thống.

Việc thay đổi hoặc thay thế mô hình AI không được làm mất đi tri thức đã được tích lũy.

P6.5 Rationale
Mô hình AI cung cấp năng lực xử lý, nhưng giá trị lâu dài của LinguaLore được hình thành từ những tri thức mà hệ thống tích lũy trong quá trình vận hành.

Khi tri thức được lưu giữ độc lập với mô hình, hệ thống có thể tiếp tục kế thừa các cải tiến đã đạt được ngay cả khi công nghệ AI thay đổi.

Điều này giúp chất lượng của LinguaLore phát triển theo hướng tích lũy thay vì phải bắt đầu lại sau mỗi lần thay đổi mô hình.

P6.6 Rejected Alternatives
Model-Centric Improvement

Xem việc thay thế hoặc nâng cấp mô hình AI là phương thức chính để cải thiện chất lượng hệ thống.

Cách tiếp cận này làm cho chất lượng phụ thuộc vào khả năng của từng mô hình và khó bảo tồn các cải tiến đã tích lũy.

Prompt-Centric Knowledge

Lưu giữ tri thức chủ yếu trong prompt.

Cách tiếp cận này khiến tri thức gắn chặt với từng mô hình và khó quản lý hoặc tái sử dụng.

Implicit AI Memory

Phụ thuộc vào khả năng ghi nhớ ngầm của mô hình AI để duy trì tri thức.

Tri thức theo cách này không minh bạch, khó kiểm chứng và không thể quản lý như một tài sản của hệ thống.

P6.7 Consequences
P6.7.1 Benefits
Tri thức trở thành tài sản có thể tích lũy trong dài hạn.
Giảm phụ thuộc vào từng mô hình AI cụ thể.
Dễ kế thừa các cải tiến khi thay đổi công nghệ.
Tạo nền tảng ổn định cho việc nâng cao chất lượng dịch.

P6.7.2 Costs
Cần đầu tư xây dựng và quản lý hệ thống tri thức.
Cần duy trì sự nhất quán giữa tri thức và quá trình xử lý.

P6.7.3 Implications
Các Book tiếp theo phải coi tri thức là tài sản cốt lõi của hệ thống.
Việc thay đổi mô hình AI không được làm thay đổi cách tri thức được lưu giữ và quản lý.
Mọi cải tiến có giá trị lâu dài cần được chuyển hóa thành tri thức của hệ thống.

P6.8 Checklist
Một quyết định kiến trúc phù hợp với nguyên tắc này nếu có thể trả lời Có cho phần lớn các câu hỏi sau:

  □ Tri thức có được lưu giữ độc lập với mô hình AI không?
  □ Việc thay đổi mô hình AI có bảo toàn được tri thức đã tích lũy không?
  □ Tri thức có thể được tái sử dụng trong các lần xử lý sau không?
  □ Giá trị của cải tiến có được chuyển thành tài sản lâu dài của hệ thống không?

Nếu phần lớn câu trả lời là Không, quyết định đó cần được xem xét lại.

P6.9 Key Takeaway
Mô hình AI tạo ra năng lực xử lý. Tri thức tạo ra giá trị lâu dài của LinguaLore.

Principle VII — Evidence Before Knowledge
P7.0 Metadata
P7.0.1 Motto
Knowledge begins with evidence.

P7.0.2 Applies To
Knowledge System — Hệ thống tri thức
Knowledge Validation — Xác thực tri thức
Quality Improvement — Cải thiện chất lượng
Translation Pipeline — Quy trình dịch

P7.0.4 Keywords
Evidence
Validation
Knowledge
Verification
Trustworthiness

P7.1 Purpose
Thiết lập nguyên tắc rằng chỉ những thông tin đã được xác minh mới có thể trở thành Knowledge của LinguaLore.

Nguyên tắc này đảm bảo hệ thống chỉ tích lũy những tri thức có cơ sở rõ ràng và đủ tin cậy để sử dụng lâu dài.

P7.2 Context
Trong quá trình vận hành, LinguaLore liên tục tiếp nhận thông tin từ nhiều nguồn khác nhau.

Tuy nhiên, thông tin không đồng nghĩa với tri thức.

Chỉ những thông tin đã được xác minh mới có thể trở thành nền tảng để hình thành Knowledge của hệ thống.

P7.3 Problem
Nếu không phân biệt giữa Information và Evidence, hệ thống sẽ tích lũy cả những kết luận chưa được xác minh.

Theo thời gian, điều này làm suy giảm độ tin cậy của hệ thống tri thức và khiến các quyết định sau này dựa trên những cơ sở không chắc chắn.

P7.4 Decision
Information không được xem là Knowledge chỉ vì đã được ghi nhận.

Knowledge phải được xây dựng từ Evidence đã được xác minh.

Mọi Knowledge phải có khả năng truy nguyên về Evidence đã hình thành nên nó.

P7.5 Rationale
Giá trị của một hệ thống tri thức không chỉ nằm ở số lượng thông tin được lưu giữ mà còn ở mức độ tin cậy của những thông tin đó.

Khi mọi tri thức đều có nguồn gốc rõ ràng và có thể kiểm chứng, hệ thống có thể duy trì chất lượng ổn định, hỗ trợ việc xem xét lại các quyết định trước đây và tiếp tục tích lũy tri thức theo thời gian.

P7.6 Rejected Alternatives
Assumption-Based Knowledge

Đưa các giả định hoặc suy luận chưa được xác minh vào hệ thống tri thức.

Cách tiếp cận này làm giảm độ tin cậy và khiến tri thức khó được kiểm chứng.

Opinion-Based Knowledge

Xem ý kiến cá nhân là tri thức của hệ thống mà không có cơ sở xác minh.

Điều này làm tăng tính chủ quan và giảm khả năng tái sử dụng.

Unverified Knowledge

Lưu giữ tri thức mà không duy trì mối liên hệ với bằng chứng ban đầu.

Điều này làm mất khả năng kiểm tra và đánh giá lại tính đúng đắn của tri thức.

P7.7 Consequences
P7.7.1 Benefits
Duy trì độ tin cậy của hệ thống tri thức.
Hỗ trợ truy nguyên nguồn gốc của tri thức.
Giảm nguy cơ tích lũy tri thức sai.
Tăng khả năng xem xét và cải thiện các quyết định trong tương lai.

P7.7.2 Costs
Cần đầu tư cho quá trình xác minh trước khi tri thức được bổ sung.
Tốc độ tích lũy tri thức có thể chậm hơn.

P7.7.3 Implications
Các Book tiếp theo phải xác định rõ quy trình xác minh tri thức.
Mọi tri thức cần duy trì mối liên hệ với bằng chứng đã hình thành nên nó.
Việc cập nhật hoặc loại bỏ tri thức phải dựa trên việc đánh giá lại bằng chứng.

P7.8 Checklist
Một quyết định phù hợp với nguyên tắc này nếu có thể trả lời Có cho phần lớn các câu hỏi sau:

  □ Tri thức này có được xây dựng từ **Evidence** đã được xác minh không?
  □ Có thể truy nguyên về **Evidence** ban đầu không?
  □ Có còn đáng tin cậy khi xuất hiện thông tin mới không?
  □ Có tránh bổ sung tri thức chưa được xác minh không?

Nếu phần lớn câu trả lời là Không, quyết định đó cần được xem xét lại.

P7.9 Key Takeaway
Knowledge chỉ có giá trị khi được xây dựng từ những Evidence đã được xác minh.

Principle VIII — Knowledge Lifecycle
P8.0 Metadata
P8.0.1 Motto
Knowledge is never final.

P8.0.2 Applies To

Knowledge System — Hệ thống tri thức
Knowledge Management — Quản lý tri thức
Quality Improvement — Cải thiện chất lượng
System Evolution — Phát triển hệ thống

P8.0.4 Keywords
Knowledge Lifecycle
Evolution
Knowledge Management
Continuous Improvement
Evidence

P8.1 Purpose
Thiết lập nguyên tắc rằng mọi Knowledge đều có vòng đời và phải được quản lý trong suốt vòng đời đó.

Nguyên tắc này đảm bảo hệ thống tri thức luôn phản ánh hiểu biết hiện tại thay vì trở thành tập hợp các kết luận bất biến.

P8.2 Context
Tri thức được hình thành từ Evidence, nhưng giá trị và mức độ phù hợp của tri thức có thể thay đổi theo thời gian.

Những bằng chứng mới, sự thay đổi của ngôn ngữ hoặc các trường hợp sử dụng mới có thể làm cho tri thức hiện có không còn phản ánh đầy đủ thực tế.

P8.3 Problem
Nếu tri thức được xem là bất biến sau khi được tạo ra, hệ thống sẽ tiếp tục sử dụng những hiểu biết không còn phản ánh thực tế.

Theo thời gian, chất lượng của hệ thống tri thức sẽ suy giảm mặc dù lượng tri thức vẫn tiếp tục tăng.

P8.4 Decision
Knowledge phải được xem là có vòng đời.

Knowledge phải có khả năng được xem xét lại.

Knowledge có thể được cập nhật hoặc loại bỏ khi xuất hiện Evidence mới.

P8.5 Rationale
Ngôn ngữ, dữ liệu và cách sử dụng hệ thống đều thay đổi theo thời gian.

Một hệ thống tri thức chỉ có thể duy trì giá trị nếu có khả năng thích ứng với những thay đổi đó.

Quản lý tri thức theo vòng đời giúp hệ thống liên tục cải thiện mà vẫn duy trì tính nhất quán và độ tin cậy của các quyết định.

P8.6 Rejected Alternatives
Immutable Knowledge

Xem tri thức là bất biến sau khi được tạo ra.

Cách tiếp cận này làm giảm khả năng thích ứng của hệ thống với những bằng chứng mới.

Accumulation Without Review

Chỉ bổ sung tri thức mới mà không xem xét tri thức hiện có.

Điều này làm tăng nguy cơ tích lũy những tri thức lỗi thời hoặc không còn phù hợp.

Ad-hoc Updates

Cập nhật tri thức một cách tùy ý mà không dựa trên bằng chứng hoặc quy trình xem xét.

Điều này làm suy giảm tính nhất quán và khả năng kiểm soát chất lượng của hệ thống tri thức.

P8.7 Consequences
P8.7.1 Benefits
Giữ hệ thống tri thức luôn phù hợp với thực tế.
Hỗ trợ cải tiến liên tục.
Giảm nguy cơ tồn tại tri thức lỗi thời.
Tăng khả năng thích ứng trong dài hạn.

P8.7.2 Costs
Cần đầu tư cho việc rà soát và bảo trì tri thức.
Cần duy trì quy trình xem xét và cập nhật thường xuyên.

P8.7.3 Implications
Các Book tiếp theo phải định nghĩa vòng đời của tri thức.
Việc cập nhật tri thức phải dựa trên **Evidence** mới.
Tri thức không được coi là bất biến sau khi được tạo ra.

P8.8 Checklist
Một quyết định phù hợp với nguyên tắc này nếu có thể trả lời Có cho phần lớn các câu hỏi sau:

  □ Tri thức có thể được xem xét lại không?
  □ Có thể cập nhật khi xuất hiện **Evidence** mới không?
  □ Có thể loại bỏ khi không còn phù hợp không?
  □ Có quy trình quản lý tri thức trong suốt vòng đời của nó không?

Nếu phần lớn câu trả lời là **Không**, quyết định đó cần được xem xét lại.

P8.9 Key Takeaway
Knowledge chỉ giữ được giá trị khi có khả năng phát triển cùng với bằng chứng và thực tiễn.

Principle IX — Knowledge is Modular
P9.0 Metadata
P9.0.1 Motto
Well-organized knowledge is reusable.

P9.0.2 Applies To
Knowledge System — Hệ thống tri thức
Knowledge Architecture — Kiến trúc tri thức
System Evolution — Phát triển hệ thống
Quality Improvement — Cải thiện chất lượng

P9.0.4 Keywords
Modularity
Knowledge
Reusability
Scalability
Organization

P9.1 Purpose
Thiết lập nguyên tắc rằng Knowledge phải được tổ chức thành các đơn vị độc lập để có thể quản lý, phát triển và tái sử dụng trong dài hạn.

Nguyên tắc này giúp hệ thống tri thức mở rộng mà vẫn duy trì tính nhất quán.

P9.2 Context
Theo thời gian, lượng tri thức của LinguaLore sẽ tiếp tục tăng.

Nếu toàn bộ tri thức được quản lý như một khối thống nhất, việc cập nhật, tái sử dụng và mở rộng sẽ trở nên ngày càng khó khăn.

P9.3 Problem
Một hệ thống tri thức thiếu cấu trúc sẽ dẫn đến:

tri thức trùng lặp;
khó tái sử dụng;
khó bảo trì;
khó mở rộng.

Chi phí quản lý tri thức sẽ tăng nhanh theo quy mô của hệ thống.

P9.4 Decision
Knowledge phải được tổ chức thành các đơn vị độc lập (modular).

Mỗi đơn vị Knowledge phải có phạm vi rõ ràng.

Việc thay đổi một đơn vị Knowledge không nên tạo ra ảnh hưởng không cần thiết đến các đơn vị khác.

P9.5 Rationale
Việc tổ chức tri thức thành các đơn vị độc lập giúp hệ thống có thể quản lý, tái sử dụng và phát triển từng phần mà không làm tăng mức độ phụ thuộc giữa các phần còn lại.

P9.6 Rejected Alternatives
Monolithic Knowledge

Quản lý toàn bộ tri thức như một khối thống nhất.

Điều này làm giảm khả năng mở rộng và tái sử dụng.

Tightly Coupled Knowledge

Để các đơn vị tri thức phụ thuộc chặt chẽ vào nhau.

Điều này làm tăng chi phí thay đổi và bảo trì.

Unstructured Knowledge

Lưu giữ tri thức mà không có cấu trúc tổ chức rõ ràng.

Điều này khiến tri thức khó quản lý và khó khai thác.

P9.7 Consequences
P9.7.1 Benefits
Tăng khả năng tái sử dụng tri thức.
Hỗ trợ mở rộng hệ thống tri thức.
Giảm phụ thuộc giữa các đơn vị tri thức.
Đơn giản hóa việc bảo trì.

P9.7.2 Costs
Cần đầu tư thiết kế cấu trúc tổ chức tri thức.
Cần duy trì tính nhất quán giữa các đơn vị tri thức.

P9.7.3 Implications
Các Book tiếp theo phải xác định đơn vị tri thức và ranh giới của chúng.
Mọi thiết kế tri thức phải ưu tiên tính mô-đun và khả năng tái sử dụng.

P9.8 Checklist
Một quyết định phù hợp với nguyên tắc này nếu có thể trả lời Có cho phần lớn các câu hỏi sau:

  □ Tri thức có được chia thành các đơn vị độc lập không?
  □ Có thể tái sử dụng từng đơn vị không?
  □ Có thể cập nhật một đơn vị mà không ảnh hưởng lớn đến đơn vị khác không?
  □ Cấu trúc tri thức có hỗ trợ mở rộng trong dài hạn không?

Nếu phần lớn câu trả lời là Không, quyết định đó cần được xem xét lại.

P9.9 Key Takeaway
Tri thức chỉ có thể phát triển bền vững khi được tổ chức thành các đơn vị mô-đun độc lập, có thể quản lý và tái sử dụng.

Phần IV. Triết lý phát triển
Architecture Philosophy xác định cách LinguaLore được xây dựng. Knowledge Philosophy xác định cách LinguaLore tích lũy giá trị theo thời gian. Evolution Philosophy xác định cách hệ thống tiếp tục phát triển mà vẫn duy trì tính nhất quán của những nguyên tắc đã được thiết lập.

Sự phát triển của một hệ thống không chỉ đến từ việc bổ sung tính năng mới mà còn từ khả năng mở rộng mà không làm suy giảm chất lượng của kiến trúc và tri thức hiện có.

Các Principle trong phần này xác định những nguyên tắc nền tảng để LinguaLore có thể thích ứng với các yêu cầu mới, đồng thời bảo toàn những giá trị đã được tích lũy trong suốt vòng đời của dự án.

Hai Principle trong phần này lần lượt trả lời các câu hỏi cốt lõi về sự phát triển của hệ thống:
  Đơn vị cơ bản nào được sử dụng để xử lý, quản lý và phát triển hệ thống?
  Làm thế nào để hệ thống có thể mở rộng mà vẫn duy trì tính nhất quán của kiến trúc và tri thức?

Principle X — Translation Unit
P10.0 Metadata
P10.0.1 Motto
Everything begins with a Translation Unit.

P10.0.2 Applies To
Translation Pipeline — Quy trình dịch
Document Processing — Xử lý tài liệu
Knowledge System — Hệ thống tri thức
System Evolution — Phát triển hệ thống

P10.0.4 Keywords
Translation Unit
Processing Unit
Consistency
Reusability
Scalability

P10.1 Purpose
Thiết lập nguyên tắc rằng mọi khả năng của LinguaLore phải được xây dựng trên một Translation Unit thống nhất.

Nguyên tắc này đảm bảo toàn bộ hệ thống sử dụng cùng một đơn vị khái niệm để xử lý, quản lý và phát triển, từ đó duy trì tính nhất quán khi hệ thống mở rộng.

P10.2 Context
LinguaLore thực hiện nhiều hoạt động khác nhau như dịch thuật, đánh giá chất lượng, quản lý tri thức và các quá trình xử lý khác.

Để các hoạt động này có thể phối hợp với nhau, hệ thống cần một đơn vị chung làm nền tảng cho mọi quá trình xử lý.

Translation Unit đóng vai trò là đơn vị khái niệm đó.

P10.3 Problem
Nếu mỗi thành phần của hệ thống sử dụng một đơn vị xử lý khác nhau, các chức năng sẽ dần phát triển theo những hướng riêng biệt.

Điều này làm tăng độ phức tạp của kiến trúc, giảm khả năng tái sử dụng và khiến việc mở rộng hệ thống trở nên khó khăn.

P10.4 Decision
Mọi khả năng của LinguaLore phải được xây dựng trên Translation Unit.

Translation Unit phải là đơn vị khái niệm thống nhất để xử lý, quản lý và phát triển hệ thống.

Việc thay đổi cách hiện thực Translation Unit không được làm thay đổi các nguyên tắc kiến trúc cốt lõi.

P10.5 Rationale
Việc sử dụng một đơn vị thống nhất giúp các thành phần của hệ thống có thể phối hợp với nhau mà không cần phụ thuộc vào cách hiện thực cụ thể.

Điều này tạo nền tảng cho khả năng tái sử dụng, mở rộng và phát triển lâu dài của LinguaLore, đồng thời giảm nguy cơ hình thành nhiều cách xử lý không nhất quán trong cùng một hệ thống.

P10.6 Rejected Alternatives
Multiple Processing Units

Cho phép các thành phần sử dụng những đơn vị xử lý khác nhau.

Cách tiếp cận này làm giảm tính nhất quán và tăng chi phí tích hợp giữa các thành phần.

Feature-Specific Units

Mỗi chức năng tự định nghĩa đơn vị xử lý riêng.

Điều này khiến các khả năng của hệ thống khó phối hợp và khó tái sử dụng.

Implementation-Defined Units

Để đơn vị xử lý phụ thuộc trực tiếp vào cách hiện thực hoặc công nghệ.

Điều này làm giảm tính ổn định của kiến trúc và hạn chế khả năng phát triển trong tương lai.

P10.7 Consequences
P10.7.1 Benefits
Thiết lập một đơn vị thống nhất cho toàn bộ hệ thống.
Tăng khả năng phối hợp giữa các thành phần.
Hỗ trợ tái sử dụng và mở rộng.
Duy trì tính nhất quán của kiến trúc.

P10.7.2 Costs
Cần xác định rõ phạm vi và vai trò của Translation Unit.
Mọi thành phần mới cần tuân thủ cùng một đơn vị khái niệm.

P10.7.3 Implications
Các Book tiếp theo phải định nghĩa cách Translation Unit được hiện thực.
Mọi khả năng mới của hệ thống cần được xây dựng dựa trên Translation Unit.
Việc thay đổi cách hiện thực Translation Unit không được làm thay đổi các Principle của LinguaLore.

P10.8 Checklist
Một quyết định kiến trúc phù hợp với nguyên tắc này nếu có thể trả lời Có cho phần lớn các câu hỏi sau:

  □ Khả năng mới có được xây dựng trên Translation Unit không?
  □ Translation Unit có được sử dụng nhất quán giữa các thành phần không?
  □ Có tránh việc mỗi chức năng sử dụng một đơn vị xử lý riêng không?
  □ Việc thay đổi cách hiện thực Translation Unit có giữ nguyên các Principle kiến trúc không?

Nếu phần lớn câu trả lời là Không, quyết định đó cần được xem xét lại.

P10.9 Key Takeaway
Translation Unit là đơn vị khái niệm thống nhất làm nền tảng cho mọi khả năng của LinguaLore.

Principle XI — Extensibility by Design
P11.0 Metadata
P11.0.1 Motto
Evolution must preserve integrity.

P11.0.2 Applies To
System Architecture — Kiến trúc hệ thống
Knowledge System — Hệ thống tri thức
System Evolution — Phát triển hệ thống
Future Capabilities — Khả năng mở rộng trong tương lai

P11.0.4 Keywords
Extensibility
Evolution
Architectural Integrity
Consistency
Sustainability

P11.1 Purpose
Thiết lập nguyên tắc rằng mọi sự phát triển của LinguaLore phải được thực hiện theo cách bảo toàn tính nhất quán của kiến trúc, hệ thống tri thức và các nguyên tắc nền tảng của dự án.

Nguyên tắc này đảm bảo hệ thống có thể tiếp tục mở rộng trong dài hạn mà không làm suy giảm những giá trị đã được xây dựng.

P11.2 Context
Trong suốt vòng đời của LinguaLore, các yêu cầu mới, khả năng mới và công nghệ mới sẽ liên tục xuất hiện.

Sự phát triển này là cần thiết để hệ thống tiếp tục đáp ứng nhu cầu của người dùng.

Tuy nhiên, nếu mỗi thay đổi đều làm biến đổi các nguyên tắc cốt lõi, kiến trúc sẽ dần mất tính nhất quán và hệ thống tri thức cũng sẽ trở nên khó duy trì.

P11.3 Problem
Nếu việc mở rộng hệ thống chỉ tập trung vào việc bổ sung khả năng mới mà không xem xét tác động đến kiến trúc và tri thức hiện có, các quyết định thiết kế sẽ dần trở nên thiếu nhất quán.

Theo thời gian, hệ thống sẽ tích lũy các ngoại lệ, làm tăng độ phức tạp và suy giảm khả năng bảo trì cũng như khả năng phát triển trong tương lai.

P11.4 Decision
Mọi sự phát triển của LinguaLore phải tuân thủ các Core Design Principles của hệ thống.

Các khả năng mới không được làm suy giảm tính nhất quán của kiến trúc hoặc hệ thống tri thức.

Việc mở rộng hệ thống phải ưu tiên bảo toàn những giá trị đã được tích lũy trước khi bổ sung các khả năng mới.

P11.5 Rationale
Khả năng mở rộng không được đo bằng số lượng tính năng mà hệ thống có thể bổ sung, mà bằng khả năng tiếp tục phát triển mà vẫn duy trì được nền tảng đã được xây dựng.

Khi mọi thay đổi đều tôn trọng các nguyên tắc cốt lõi, hệ thống có thể phát triển theo thời gian mà không làm mất đi tính nhất quán, khả năng bảo trì hoặc chất lượng đã được tích lũy.

Điều này giúp LinguaLore tiến hóa một cách bền vững thay vì chỉ đơn thuần tăng quy mô.

P11.6 Rejected Alternatives
Feature-Driven Evolution

Đặt ưu tiên vào việc bổ sung tính năng mà không đánh giá tác động đến kiến trúc hoặc tri thức.

Cách tiếp cận này làm tăng độ phức tạp và khiến hệ thống dần mất đi tính nhất quán.

Principle Exceptions

Cho phép tạo ra các ngoại lệ đối với những nguyên tắc đã được thiết lập chỉ để đáp ứng nhu cầu ngắn hạn.

Điều này làm suy giảm giá trị của toàn bộ hệ thống nguyên tắc và khiến kiến trúc trở nên khó dự đoán.

Short-Term Optimization

Ưu tiên các giải pháp tối ưu cho nhu cầu trước mắt nhưng làm hạn chế khả năng phát triển trong dài hạn.

Điều này tạo ra chi phí kỹ thuật tích lũy và làm giảm tính bền vững của hệ thống.

P11.7 Consequences
P11.7.1 Benefits
Duy trì tính nhất quán của toàn bộ hệ thống.
Hỗ trợ phát triển bền vững trong dài hạn.
Giảm nguy cơ phát sinh các quyết định thiết kế mâu thuẫn.
Bảo vệ giá trị của kiến trúc và tri thức đã được tích lũy.

P11.7.2 Costs
Một số yêu cầu mới có thể cần được điều chỉnh để phù hợp với các nguyên tắc hiện có.
Mọi quyết định mở rộng đều cần được đánh giá ở góc độ kiến trúc thay vì chỉ ở góc độ chức năng.

P11.7.3 Implications
Các Book tiếp theo phải tuân thủ các Principle được xác lập trong Book 02.5.
Mọi thay đổi kiến trúc cần được đánh giá dựa trên mức độ phù hợp với các nguyên tắc nền tảng.
Việc mở rộng hệ thống không được đánh đổi bằng sự suy giảm tính nhất quán của kiến trúc hoặc tri thức.

P11.8 Checklist
Một quyết định phù hợp với nguyên tắc này nếu có thể trả lời Có cho phần lớn các câu hỏi sau:

  □ Quyết định này có tuân thủ các Core Design Principles không?
  □ Có duy trì được tính nhất quán của kiến trúc không?
  □ Có hỗ trợ sự phát triển dài hạn của LinguaLore không?
  □ Có tránh tạo ra các ngoại lệ không cần thiết đối với các nguyên tắc đã được thiết lập không?

Nếu phần lớn câu trả lời là Không, quyết định đó cần được xem xét lại.

P11.9 Key Takeaway
Một hệ thống bền vững không phải là hệ thống có thể thay đổi mọi thứ, mà là hệ thống có thể tiếp tục phát triển mà vẫn bảo toàn những nguyên tắc đã tạo nên nó.

7. Tóm tắt
Core Design Principles không mô tả cách LinguaLore được hiện thực.

Thay vào đó, Book này xác định những nguyên tắc nền tảng chi phối mọi quyết định về kiến trúc, hệ thống tri thức và sự phát triển lâu dài của dự án.

Mười một Principle trong tài liệu được tổ chức theo một trình tự logic, bắt đầu từ mục tiêu của sản phẩm, tiếp tục với nền tảng kiến trúc, hệ thống tri thức và kết thúc bằng những nguyên tắc định hướng sự tiến hóa của toàn bộ hệ thống.

Các Book tiếp theo sẽ hiện thực hóa những Principle này thông qua các mô hình kiến trúc, cấu trúc dữ liệu và quy trình cụ thể. Mọi thiết kế mới đều cần được đánh giá dựa trên mức độ phù hợp với các Principle được xác lập trong Book này.

Những Principle trong Book này không chỉ định hướng các quyết định hiện tại mà còn thiết lập tiêu chuẩn để đánh giá mọi quyết định kiến trúc trong tương lai.