Dự án: LinguaLore

Phiên bản: 1.0

Trạng thái: Bản nháp

Dành cho
- System Architect
- Project Maintainer
- Future Contributor

Lời mở đầu
Book này xác định kiến trúc tổng thể của LinguaLore ở mức khái niệm. Tài liệu mô tả cách hệ thống được tổ chức, các tầng kiến trúc, trách nhiệm của từng thành phần và những nguyên tắc phụ thuộc giữa chúng. Book này không đi vào chi tiết cách hiện thực của từng domain hay module. Những nội dung đó sẽ được trình bày trong các Book kiến trúc chuyên biệt.

1. Mục đích
1.1 Mục tiêu
Tài liệu này định nghĩa kiến trúc tổng thể của hệ thống LinguaLore.

Nội dung bao gồm:

Kiến trúc phân tầng (Layered Architecture)
Các thành phần cốt lõi
Trách nhiệm của từng tầng
Luồng dữ liệu chính
Nguyên tắc phụ thuộc giữa các thành phần
Khả năng mở rộng của hệ thống

Tài liệu này không mô tả chi tiết cách hiện thực từng module. Những nội dung đó sẽ được trình bày trong các Book tiếp theo.

1.2 Đối tượng
Tài liệu này dành cho:

Chủ dự án
Người phát triển
Người đóng góp
AI Assistant tham gia phát triển dự án

1.3 Phạm vi
Book này mô tả kiến trúc của toàn bộ nền tảng LinguaLore.

Kiến trúc không giới hạn ở:

AO3
Chrome Extension
English → Vietnamese

Mọi quyết định kiến trúc phải hướng tới khả năng mở rộng trong tương lai.

2. Tầm nhìn kiến trúc
LinguaLore là một Nền tảng Đọc Truyện Hỗ trợ bởi AI.

Mục tiêu chính của hệ thống không phải dịch thuật.

Mục tiêu cuối cùng là:

Giúp người dùng có thể đọc và thưởng thức mọi câu chuyện bất kể rào cản ngôn ngữ.

Trong LinguaLore:

Dịch thuật là phương tiện.
Trải nghiệm đọc là đích đến.

3. Nguyên tắc kiến trúc
3.1 Reading First
Mọi thành phần trong hệ thống đều phải phục vụ trải nghiệm đọc.

Ví dụ:

chất lượng bản dịch
tính nhất quán
TTS
giao diện đọc
điều hướng
khả năng tiếp tục đọc

Đây là tiêu chí ưu tiên cao nhất.

3.2 AI có thể thay thế
LinguaLore không được phụ thuộc vào bất kỳ mô hình AI nào.

Ví dụ:

NLLB
Gemma
Aya
Các mô hình nội bộ
Các mô hình Cloud

đều chỉ là một lựa chọn triển khai.

Việc thay đổi mô hình AI không được làm thay đổi kiến trúc hệ thống.

3.3 Độc lập với nguồn dữ liệu
Truyện có thể đến từ nhiều nguồn khác nhau.

Ví dụ:

AO3
EPUB
TXT
HTML
Royal Road
FanFiction.net
Manga (tương lai)

Sau khi được nhập vào hệ thống, mọi nguồn đều phải được chuyển thành cùng một mô hình dữ liệu thống nhất.

3.4 Chất lượng dựa trên tri thức
LinguaLore không coi AI là nguồn duy nhất tạo nên chất lượng bản dịch.

Chất lượng bản dịch được xây dựng từ nhiều lớp tri thức:

Rule Engine
Glossary
Translation Memory
Character Memory
User Reports

AI chỉ là một thành phần trong toàn bộ hệ thống.

3.5 Một thành phần - Một trách nhiệm
Mỗi module chỉ đảm nhận một vai trò rõ ràng.

Ví dụ:

Reader ≠ Translation Engine

Rule Engine ≠ Glossary Engine

Importer ≠ Document Manager

Điều này giúp hệ thống dễ mở rộng và dễ bảo trì.

4. Kiến trúc phân tầng

                           LinguaLore

                   Nền tảng Đọc Truyện Hỗ trợ bởi AI

┌──────────────────────────────────────────────────────────────┐
│                     Presentation Layer                       │
└──────────────────────────────────────────────────────────────┘

Reader
Library
Settings
Report Center
Import UI

──────────────────────────────────────────────────────────────

┌──────────────────────────────────────────────────────────────┐
│                     Application Layer                        │
└──────────────────────────────────────────────────────────────┘

Document Manager
Translation Pipeline
Session Manager
Project Manager
Plugin Manager

──────────────────────────────────────────────────────────────

┌──────────────────────────────────────────────────────────────┐
│                    Intelligence Layer                        │
└──────────────────────────────────────────────────────────────┘

Translation Engine
Rule Engine
Glossary Engine
Translation Memory
Character Memory
Style Engine
Context Builder
Consistency Checker
Quality Analyzer

──────────────────────────────────────────────────────────────

┌──────────────────────────────────────────────────────────────┐
│                          AI Layer                            │
└──────────────────────────────────────────────────────────────┘

Model Adapter
Local Models
Remote Models
Prompt Builder
Response Parser

──────────────────────────────────────────────────────────────

┌──────────────────────────────────────────────────────────────┐
│                  Infrastructure Layer                        │
└──────────────────────────────────────────────────────────────┘

Database
File Storage
Configuration
Logging
Backup

5. Trách nhiệm của từng tầng
5.1 Presentation Layer
Đây là tầng giao tiếp với người dùng.

Chịu trách nhiệm:

Hiển thị nội dung
Điều khiển Reader
Giao diện Library
Giao diện Report
Settings

Không được phép:

thực hiện dịch
xử lý Rule
gọi AI trực tiếp

5.2 Application Layer
Là tầng điều phối toàn bộ hệ thống.

Chịu trách nhiệm:

quản lý Document
điều phối Pipeline
quản lý Session
quản lý Project
quản lý Plugin

Đây là trung tâm điều phối của LinguaLore.

5.3 Intelligence Layer
Đây là tầng tạo nên giá trị cốt lõi của sản phẩm.

Bao gồm:

Rule Engine
Glossary Engine
Translation Memory
Character Memory
Quality Analyzer
Context Builder

Phần lớn sự cải thiện chất lượng bản dịch sẽ diễn ra tại tầng này.

5.4 AI Layer
Chỉ chịu trách nhiệm giao tiếp với mô hình AI.

Bao gồm:

nạp mô hình
suy luận (Inference)
xây dựng Prompt (nếu có)
phân tích kết quả

AI Layer không được biết:

AO3
Reader
Report
Website
5.5 Infrastructure Layer

Cung cấp các dịch vụ nền.

Ví dụ:

SQLite
File System
Logging
Configuration
Backup

Đây là tầng có mức phụ thuộc thấp nhất.

6. Thành phần cốt lõi
Các thành phần sau tạo nên bản sắc của LinguaLore.

Reader
Document Manager
Translation Pipeline
Translation Engine
Rule Engine
Glossary Engine
Translation Memory
Character Memory
Quality Analyzer

Các thành phần này phải hoạt động độc lập với nền tảng.

7. Thành phần mở rộng
Các thành phần sau không thuộc Core.

Ví dụ:

AO3 Connector
EPUB Importer
HTML Importer
TXT Importer
Comic Importer (Future)

Nhiệm vụ của chúng chỉ là chuyển đổi dữ liệu thành Document.

8. Quy tắc phụ thuộc
Luồng phụ thuộc hợp lệ:

Presentation
↓
Application
↓
Intelligence
↓
AI
↓
Infrastructure

Không được phép:

Reader gọi trực tiếp AI
Rule Engine truy cập AO3
AI Layer điều khiển Reader

Mọi giao tiếp đều phải thông qua Application Layer.

9. Luồng dữ liệu
Nguồn truyện
↓
Importer / Connector
↓
Document Manager
↓
Translation Pipeline
↓
Translation Engine
↓
Knowledge Systems
↓
Storage
↓
Reader

Trong đó Knowledge Systems bao gồm:

Rule Engine
Glossary
Translation Memory
Character Memory
Quality Analyzer

10. Khả năng mở rộng
LinguaLore phải hỗ trợ mở rộng theo ba hướng độc lập.

10.1 Nguồn dữ liệu
Ví dụ:

AO3
EPUB
TXT
HTML
Royal Road
FanFiction.net
Manga
Visual Novel
10.2 Cặp ngôn ngữ

Kiến trúc phải hỗ trợ mọi cặp ngôn ngữ.

Ví dụ:

English → Vietnamese
Japanese → English
Chinese → French

Mỗi cặp ngôn ngữ có thể sở hữu Rule, Glossary và Translation Memory riêng.

10.3 AI

Có thể thay thế mô hình AI mà không làm thay đổi các tầng phía trên.

11. Ràng buộc kiến trúc
Các nguyên tắc sau là bắt buộc.

Logic nghiệp vụ không được nằm trong giao diện.
Logic dịch không phụ thuộc vào website.
AI luôn phải có khả năng thay thế.
Importer không chứa logic dịch.
Rule Engine không phụ thuộc mô hình AI.
Reader chỉ làm việc với Document.

12. Ngoài phạm vi
Book này không mô tả:

Document Model
Translation Pipeline
Rule Format
Glossary Format
Database Schema
Plugin API
Translation Memory Structure

Tóm tắt
Book này xác định kiến trúc tổng thể của LinguaLore, bao gồm các tầng, thành phần cốt lõi, quy tắc phụ thuộc và định hướng mở rộng. Tài liệu chỉ mô tả kiến trúc ở mức tổng quan, không đi vào chi tiết từng thành phần. Các Book tiếp theo sẽ lần lượt định nghĩa từng domain kiến trúc dựa trên nền tảng này.