# TÀI LIỆU THIẾT KẾ HỆ THỐNG
## Tên dự án: Hệ thống Quản trị Quan hệ Khách hàng Doanh nghiệp (Enterprise CRM)
### Khách hàng: Công ty TNHH ABC Technology
### Ngày: 8 tháng 7 năm 2026
### Phiên bản tài liệu: 2.0.0
### Giai đoạn: Bản thiết kế Cấu trúc & Kiến trúc Hệ thống Blueprint

---

## PHẦN 1: TỔNG QUAN HỆ THỐNG

### 1.1 Mục đích hệ thống
**Hệ thống Quản trị Quan hệ Khách hàng Doanh nghiệp (Enterprise CRM)** được thiết kế cho **Công ty TNHH ABC Technology** dưới dạng một ứng dụng tập trung để tinh giản các hoạt động bán hàng, quản lý khách hàng, phễu lead (khách hàng tiềm năng), giao việc và báo cáo. Ứng dụng là cầu nối giữa các hoạt động marketing và khả năng duy trì khách hàng, cung cấp cho đội ngũ sales rep (đại diện bán hàng) và ban quản lý một nguồn dữ liệu thống nhất để giám sát doanh thu của công ty.

### 1.2 Kiến trúc tổng thể
Ứng dụng sử dụng **Kiến trúc Phân tầng (N-Tier)** nguyên khối (monolithic) để đảm bảo phân tách rõ ràng các thành phần nghiệp vụ và đơn giản hóa tính toàn vẹn giao dịch dưới các yêu cầu cao về tính nhất quán dữ liệu. Phía client được cấu trúc như một ứng dụng đơn trang (SPA) sử dụng ReactJS, tương tác với backend Java Spring Boot thông qua một lớp RESTful API bảo mật được xác thực bằng token.

#### Sơ đồ 1: Sơ đồ kiến trúc hệ thống tổng thể
![Sơ đồ 1: Sơ đồ kiến trúc hệ thống tổng thể](diagrams/system_architecture.svg)
*Sơ đồ 1: Tổng quan kiến trúc cấp cao mô tả client Presentation ReactJS, cổng lọc Spring Security, các dịch vụ Spring Boot, các tiện ích SMTP / Lưu trữ tệp cục bộ và công cụ giao dịch MySQL 8.*

### 1.3 Các mục tiêu kiến trúc
- **Tính nhất quán dữ liệu cao**: Duy trì kiểm soát giao dịch ACID nghiêm ngặt đối với quá trình convert lead và chuyển đổi trạng thái cơ hội (opportunity) để loại bỏ việc ghi nhận trùng lặp hoặc thiếu sót các bản ghi vận hành.
- **Kiểm soát truy cập mạnh mẽ**: Bảo mật các bản ghi liên hệ khách hàng nhạy cảm và các phễu bán hàng doanh nghiệp thông qua kiểm soát truy cập dựa trên vai trò khai báo (RBAC).
- **Khả năng mở rộng**: Thiết kế các mô-đun với các giao diện (interface) chung, tạo điều kiện thuận lợi cho việc tích hợp với các hệ thống bên ngoài (như dịch vụ gửi thư SMTP hoặc lưu trữ tệp cục bộ) trong các giai đoạn tương lai.

### 1.4 Các nguyên tắc thiết kế
- **Phân tách các mối quan tâm (SoC)**: Logic nghiệp vụ, phân quyền (authorization), giao dịch cơ sở dữ liệu (database transaction), định tuyến yêu cầu (request routing) và bố cục hiển thị (view layout) được cô lập trong các tầng riêng biệt.
- **Nguyên tắc đơn trách nhiệm (SRP)**: Mỗi lớp (class) được gán một nhiệm vụ chức năng duy nhất (ví dụ: các REST Controller chỉ xử lý ánh xạ yêu cầu và xác thực, trong khi các triển khai Service thực thi các ràng buộc nghiệp vụ).
- **Liên kết lỏng (Loose Coupling)**: Các giao diện (interface) nghiệp vụ công khai các chữ ký (signature) cho Controller, ẩn các chi tiết triển khai bên trong tầng triển khai dịch vụ (Service Implementation).

### 1.5 Khả năng mở rộng, khả năng bảo trì và bảo mật
- **Khả năng mở rộng**: Được lập trình dưới Java 21, ứng dụng được thiết kế để sử dụng Virtual Thread. Điều này cho phép nó hỗ trợ lượng yêu cầu API đồng thời cao mà không làm cạn kiệt tài nguyên hệ thống. Cơ sở dữ liệu được tối ưu hóa bằng các chỉ mục (index) để ngăn chặn các truy vấn chậm trong quá trình tìm kiếm.
- **Khả năng bảo trì**: Cấu trúc đóng gói tiêu chuẩn hóa, sự phân tách DTO-Entity và các trừu tượng hóa mapper của MapStruct đảm bảo rằng các thay đổi trong các bảng cơ sở dữ liệu không ảnh hưởng trực tiếp đến các giao diện client.
- **Bảo mật**: Backend được bảo vệ bởi chuỗi lọc Spring Security không trạng thái (stateless). Mật khẩu được băm bằng BCrypt. Các tương tác cơ sở dữ liệu trực tiếp được bảo vệ chống lại các cuộc tấn công injection thông qua liên kết tham số (parameter binding) của Spring Data JPA.

---

## PHẦN 2: KIẾN TRÚC HỆ THỐNG

Ứng dụng tổ chức logic cốt lõi thành các tầng ngang riêng biệt, truyền dữ liệu một cách tuần tự.

#### Sơ đồ 2: Sơ đồ kiến trúc phân tầng
![Sơ đồ 2: Sơ đồ kiến trúc phân tầng](diagrams/layered_architecture.svg)
*Sơ đồ 2: Tổng quan các tầng kiến trúc minh họa các ranh giới xử lý tiêu chuẩn, bộ lọc xác thực và luồng dữ liệu yêu cầu-phản hồi hai chiều.*

### 2.1 Trách nhiệm của các tầng:
1. **Tầng Presentation (ReactJS)**:
   - Ghi nhận đầu vào của người dùng, xử lý định tuyến trang phía client (React Router) và quản lý ngữ cảnh trạng thái (state context).
   - Chuyển tiếp các yêu cầu REST sử dụng Axios, đính kèm token xác thực (`Authorization: Bearer <JWT>`) vào các header HTTP.
2. **Tầng Authentication & Security (Spring Security)**:
   - Đánh giá các header yêu cầu đến, xác thực token JWT, xử lý băm thông tin đăng nhập và thực thi các kiểm tra phân quyền (authorization check) ở cấp độ phương thức (method-level).
3. **Tầng Business (REST Controller & Service)**:
   - Các REST Controller ánh xạ các endpoint API, xử lý xác thực tham số yêu cầu và trả về cấu trúc JSON thống nhất.
   - Các lớp Service thực thi các quy tắc logic và điều phối các giao dịch (transaction).
4. **Tầng Persistence (Spring Data JPA / Hibernate)**:
   - Ánh xạ các trạng thái thực thể (entity) Java với các bản ghi bảng cơ sở dữ liệu MySQL.
   - Xử lý gộp kết nối (connection pooling) và thực thi truy vấn.
5. **Tầng Cơ sở dữ liệu (MySQL 8)**:
   - Gói gọn các bản ghi quan hệ và thực thi các ràng buộc toàn vẹn dữ liệu.
6. **Tầng Logging (Logback / SLF4J)**:
   - Ghi lại các sự kiện vận hành và ngoại lệ (exception) trong các nhật ký (log) riêng biệt để phục vụ kiểm tra hệ thống.
7. **Tầng Dịch vụ Email (JavaMailSender)**:
   - Gửi thông tin đăng ký tài khoản và thông báo bằng các mẫu (template) HTML.

---

## PHẦN 3: KIẾN TRÚC KỸ THUẬT

Các công nghệ được lựa chọn cung cấp một nền tảng ổn định, tiêu chuẩn cho sự phát triển của doanh nghiệp.

* **Java 21**: Được lựa chọn để sử dụng phiên bản Hỗ trợ Dài hạn (LTS), các kiểu Record tiêu chuẩn (tính bất biến) và Virtual Thread để tăng hiệu suất vận hành dưới các tải đồng thời cao.
* **Spring Boot 3.x**: Giảm mã boilerplate bằng cách tự động cấu hình các bean cốt lõi, đơn giản hóa việc phát triển REST API và quản lý giao dịch.
* **Spring Security**: Thư viện tiêu chuẩn công nghiệp giúp bảo mật các endpoint REST, quản lý chuỗi lọc (filter chain) và thực thi các cài đặt phân quyền tùy chỉnh.
* **JWT (JSON Web Tokens)**: Được chọn để thiết lập mô hình phiên không trạng thái (stateless), có thể mở rộng, giảm thiểu chi phí theo dõi phiên phía máy chủ.
* **Spring Data JPA**: Loại bỏ mã boilerplate truy vấn cơ sở dữ liệu bằng cách cung cấp các giao diện (interface) đơn giản cho các thao tác CRUD.
* **Hibernate ORM**: Cung cấp Ánh xạ Đối tượng - Quan hệ (ORM) đáng tin cậy, lưu bộ nhớ đệm phiên (session caching) và các tính năng tối ưu hóa hiệu suất.
* **Apache Maven**: Đảm bảo quản lý phụ thuộc (dependency), tính nhất quán của bản dựng (build) và đóng gói thành phần phân phối tiêu chuẩn (JAR).
* **MySQL 8**: Cung cấp lưu trữ dữ liệu quan hệ mạnh mẽ, tính toàn vẹn giao dịch và hỗ trợ JSON. Được quản lý trực tiếp qua MySQL Workbench.
* **ReactJS**: Cấu trúc bố cục dựa trên thành phần (component) giúp tách biệt việc kết xuất giao diện người dùng (UI rendering) khỏi hiệu suất cơ sở dữ liệu.
* **Swagger / OpenAPI**: Tiêu chuẩn hóa tài liệu REST API, cung cấp cho các nhà phát triển một môi trường tương tác để thử nghiệm các endpoint backend.
* **JUnit 5 & Mockito**: Các công cụ tiêu chuẩn cho kiểm thử đơn vị (unit testing). Mockito cô lập các thành phần bằng cách giả lập (mock) các phụ thuộc, trong khi JUnit 5 cấu trúc các kiểm tra khẳng định (assertion).

---

## PHẦN 4: CẤU TRÚC DỰ ÁN

Dự án sử dụng cấu trúc bố cục Maven tiêu chuẩn, phân chia các gói (package) của com.crm_project để cô lập logic:

#### Sơ đồ 3: Sơ đồ cấu trúc gói (package)
![Sơ đồ 3: Sơ đồ cấu trúc gói (package)](diagrams/package_structure.svg)
*Sơ đồ 3: Sơ đồ cấu trúc gói hiển thị các thư mục bên trong com.crm_project và các đường dẫn phụ thuộc của chúng.*

### 4.1 Trách nhiệm của các gói (package)
* `config`: Cấu hình các thiết lập bảo mật, bộ lọc CORS, kiểm toán (auditing) JPA và các bean tiện ích (như email và lưu trữ tệp).
* `controller`: Định nghĩa các endpoint REST, ánh xạ các yêu cầu đến và xử lý xác thực cơ bản.
* `service`: Khai báo các trừu tượng hóa giao diện (interface abstraction) cho các hành động nghiệp vụ.
* `service/impl`: Triển khai các giao diện dịch vụ (Service), thực thi logic nghiệp vụ và quản lý ranh giới giao dịch.
* `repository`: Cung cấp các giao diện truy cập cơ sở dữ liệu sử dụng Spring Data JPA.
* `entity`: Các mô hình thực thể (entity) JPA được ánh xạ tới các bảng cơ sở dữ liệu quan hệ.
* `dto`: Chứa các đối tượng mang dữ liệu (Java Record) cho yêu cầu và phản hồi để tránh để lộ các mô hình cơ sở dữ liệu cốt lõi.
* `mapper`: Chuyển đổi dữ liệu giữa các thực thể (entity) và DTO sử dụng MapStruct.
* `security`: Xử lý xác thực token, mã hóa mật khẩu và kiểm tra phân quyền (authorization).
* `exception`: Tập trung hóa việc xử lý lỗi thông qua các bộ xử lý ngoại lệ (exception handler) REST toàn cục.
* `validation`: Định nghĩa các chú thích xác thực (validation annotation) Jakarta tùy chỉnh (chẳng hạn như kiểm tra tên miền email).
* `common`: Chứa các lớp toàn cục như `ApiResponse` (lớp bọc JSON tiêu chuẩn) và `BaseEntity` (lưu trữ các trường kiểm toán).
* `constant`: Lưu trữ các hằng số hệ thống, các profile cấu hình và các thông báo lỗi tĩnh.
* `util`: Các lớp tiện ích để phân tích dữ liệu, xử lý ngày tháng và trích xuất ngữ cảnh (context).

---

## PHẦN 5: TỔNG QUAN THIẾT KẾ CƠ SỞ DỮ LIỆU THIẾT KẾ LẠI (REDESIGNED DATABASE SYSTEM)

### 5.1 Database Architecture (Kiến trúc Cơ sở dữ liệu mở rộng)
Hệ thống sử dụng hệ quản trị cơ sở dữ liệu quan hệ **MySQL 8.0+** nhằm đáp ứng các yêu cầu khắt khe về tính toàn vẹn dữ liệu (ACID) của một ứng dụng CRM doanh nghiệp chuẩn Enterprise. Cấu hình chi tiết của lớp kiến trúc cơ sở dữ liệu bao gồm:
*   **Database Engine:** **InnoDB** (Bắt buộc để hỗ trợ giao dịch transactions, khóa cấp dòng row-level locking, khóa ngoại foreign keys, và khả năng tự phục hồi crash recovery).
*   **Charset & Collation:** **utf8mb4** và **utf8mb4_unicode_ci** (Đảm bảo lưu trữ tiếng Việt có dấu đầy đủ và các ký tự đặc biệt chính xác).
*   **Database Name:** `enterprise_crm`
*   **Naming Convention:**
    *   Tên bảng: Danh từ số nhiều, viết thường snake_case (ví dụ: `departments`, `campaigns`, `quotations`).
    *   Tên cột: Viết thường snake_case (ví dụ: `department_id`, `actual_cost`, `quote_number`).
    *   Khóa chính: Luôn đặt tên là `id` với kiểu dữ liệu `BIGINT AUTO_INCREMENT` tối ưu cho việc đánh chỉ mục Clustered Index B+Tree.
    *   Khóa ngoại: Định dạng `fk_<source_table>_<target_table>` (ví dụ: `fk_users_departments`).
    *   Chỉ mục: Chỉ mục thường có tiền tố `idx_<table_name>_<column_name>`, chỉ mục duy nhất có tiền tố `uq_<table_name>_<column_name>`.

#### Sơ đồ 5.1: Sơ đồ kiến trúc cơ sở dữ liệu (Database Architecture)
![Database Architecture](diagrams/database_architecture.png)

### 5.2 Database Schema (Danh sách 18 Bảng hệ thống sau thiết kế lại)
Hệ thống bao gồm **18 bảng cơ sở dữ liệu** được thiết kế chuẩn hóa 3NF để loại bỏ dư thừa dữ liệu và hỗ trợ đầy đủ các phân hệ nghiệp vụ Enterprise:
1.  **`departments` [NEW]:** Quản lý sơ đồ cơ cấu tổ chức phòng ban trong doanh nghiệp.
2.  **`users` [EXTENDED]:** Quản lý thông tin tài khoản nhân viên, liên kết phòng ban, hỗ trợ khóa tài khoản.
3.  **`roles`:** Định nghĩa các vai trò hệ thống phục vụ phân quyền RBAC.
4.  **`permissions`:** Danh mục các quyền hạn chi tiết gắn liền chức năng.
5.  **`user_roles`:** Bảng trung gian ánh xạ quan hệ Nhiều-Nhiều giữa `users` và `roles`.
6.  **`role_permissions`:** Bảng trung gian ánh xạ quan hệ Nhiều-Nhiều giữa `roles` và `permissions`.
7.  **`campaigns` [NEW]:** Quản lý các chiến dịch Marketing, ngân sách và ROI hiệu quả.
8.  **`leads` [EXTENDED]:** Khách hàng tiềm năng, liên kết với chiến dịch Marketing để đo lường nguồn gốc.
9.  **`customers`:** Hồ sơ doanh nghiệp/cá nhân khách hàng chính thức.
10. **`contacts`:** Người liên hệ chi tiết thuộc một khách hàng doanh nghiệp.
11. **`opportunities`:** Theo dõi cơ hội thương vụ bán hàng trong phễu kinh doanh.
12. **`quotations` [NEW]:** Quản lý các báo giá được khởi tạo cho cơ hội bán hàng.
13. **`quotation_items` [NEW]:** Danh sách chi tiết sản phẩm, số lượng, đơn giá, chiết khấu của từng báo giá.
14. **`contracts` [NEW]:** Quản lý hợp đồng chính thức ký kết với khách hàng.
15. **`payments` [NEW]:** Theo dõi tiến độ thanh toán của hợp đồng.
16. **`tasks` [EXTENDED]:** Giao việc chăm sóc khách hàng, liên kết chéo tới lead, cơ hội, hợp đồng, ticket hỗ trợ.
17. **`tickets` [NEW]:** Quản lý các yêu cầu hỗ trợ, khiếu nại của khách hàng (Customer Support).
18. **`notifications`:** Lưu trữ trạng thái thông báo thời gian thực gửi tới người dùng.

#### Sơ đồ 5.2: Tổng quan Schema Cơ sở dữ liệu (Database Overview)
![Database Overview](diagrams/database_overview.png)

### 5.3 Complete ERD
Dưới đây là sơ đồ ERD hoàn chỉnh thiết kế lại cho hệ thống Enterprise CRM:

#### Sơ đồ 5.3.1: Sơ đồ ERD chi tiết (database_erd.png)
![Complete ERD](diagrams/database_erd.png)

#### 5.3.1 Mermaid ER Diagram
```mermaid
erDiagram
    departments {
        bigint id PK
        varchar name UK
        bigint parent_id FK
        timestamp created_at
        timestamp updated_at
        tinyint is_deleted
    }
    users {
        bigint id PK
        varchar username UK
        varchar password
        varchar email UK
        varchar full_name
        bigint department_id FK
        varchar status
        int failed_attempts
        timestamp locked_until
        timestamp created_at
        timestamp updated_at
        bigint created_by_id FK
        bigint updated_by_id FK
        tinyint is_deleted
    }
    roles {
        bigint id PK
        varchar name UK
        varchar description
        timestamp created_at
        timestamp updated_at
        bigint created_by_id FK
        bigint updated_by_id FK
        tinyint is_deleted
    }
    permissions {
        bigint id PK
        varchar name UK
        varchar description
        timestamp created_at
        timestamp updated_at
        bigint created_by_id FK
        bigint updated_by_id FK
        tinyint is_deleted
    }
    user_roles {
        bigint user_id PK, FK
        bigint role_id PK, FK
    }
    role_permissions {
        bigint role_id PK, FK
        bigint permission_id PK, FK
    }
    campaigns {
        bigint id PK
        varchar name UK
        varchar type
        varchar status
        decimal budget
        decimal expected_revenue
        decimal actual_cost
        date start_date
        date end_date
        text description
        timestamp created_at
        timestamp updated_at
        bigint created_by_id FK
        bigint updated_by_id FK
        tinyint is_deleted
    }
    leads {
        bigint id PK
        varchar first_name
        varchar last_name
        varchar company_name
        varchar email
        varchar phone
        varchar status
        varchar source
        bigint campaign_id FK
        bigint assigned_to_id FK
        timestamp created_at
        timestamp updated_at
        bigint created_by_id FK
        bigint updated_by_id FK
        tinyint is_deleted
    }
    customers {
        bigint id PK
        varchar company_name
        varchar tax_code
        varchar address
        varchar website
        varchar email
        varchar phone
        varchar active_email UK
        varchar active_phone UK
        bigint assigned_to_id FK
        timestamp created_at
        timestamp updated_at
        bigint created_by_id FK
        bigint updated_by_id FK
        tinyint is_deleted
    }
    contacts {
        bigint id PK
        bigint customer_id FK
        varchar first_name
        varchar last_name
        varchar email
        varchar phone
        varchar job_title
        timestamp created_at
        timestamp updated_at
        bigint created_by_id FK
        bigint updated_by_id FK
        tinyint is_deleted
    }
    opportunities {
        bigint id PK
        bigint customer_id FK
        bigint lead_id FK
        varchar name
        varchar stage
        decimal probability
        decimal amount
        date close_date
        timestamp created_at
        timestamp updated_at
        bigint created_by_id FK
        bigint updated_by_id FK
        tinyint is_deleted
    }
    quotations {
        bigint id PK
        bigint opportunity_id FK
        varchar quote_number UK
        varchar title
        varchar stage
        decimal total_amount
        date valid_until
        text description
        timestamp created_at
        timestamp updated_at
        bigint created_by_id FK
        bigint updated_by_id FK
        tinyint is_deleted
    }
    quotation_items {
        bigint id PK
        bigint quotation_id FK
        varchar product_name
        int quantity
        decimal unit_price
        decimal discount
        decimal total_price
    }
    contracts {
        bigint id PK
        bigint customer_id FK
        bigint opportunity_id FK
        varchar contract_number UK
        varchar title
        varchar status
        decimal value
        date start_date
        date end_date
        text description
        timestamp created_at
        timestamp updated_at
        bigint created_by_id FK
        bigint updated_by_id FK
        tinyint is_deleted
    }
    payments {
        bigint id PK
        bigint contract_id FK
        varchar payment_number UK
        decimal amount
        date payment_date
        varchar payment_method
        varchar status
        timestamp created_at
        timestamp updated_at
        bigint created_by_id FK
        bigint updated_by_id FK
        tinyint is_deleted
    }
    tasks {
        bigint id PK
        varchar title
        text description
        timestamp due_date
        varchar status
        varchar priority
        bigint assignee_id FK
        bigint customer_id FK
        bigint lead_id FK
        bigint opportunity_id FK
        bigint contract_id FK
        bigint ticket_id FK
        timestamp created_at
        timestamp updated_at
        bigint created_by_id FK
        bigint updated_by_id FK
        tinyint is_deleted
    }
    tickets {
        bigint id PK
        bigint customer_id FK
        bigint contact_id FK
        bigint assigned_to_id FK
        varchar ticket_number UK
        varchar title
        text description
        varchar status
        varchar priority
        timestamp created_at
        timestamp updated_at
        bigint created_by_id FK
        bigint updated_by_id FK
        tinyint is_deleted
    }
    notifications {
        bigint id PK
        bigint user_id FK
        varchar title
        text content
        tinyint is_read
        varchar type
        timestamp created_at
        timestamp updated_at
        bigint created_by_id FK
        bigint updated_by_id FK
        tinyint is_deleted
    }

    departments ||--o{ departments : "parent"
    users ||--o{ departments : "belongs_to"
    users ||--o{ user_roles : "has"
    roles ||--o{ user_roles : "assigned"
    roles ||--o{ role_permissions : "has"
    permissions ||--o{ role_permissions : "assigned"
    
    users ||--o{ campaigns : "created"
    users ||--o{ leads : "assigned_to"
    users ||--o{ customers : "assigned_to"
    users ||--o{ contacts : "created"
    users ||--o{ opportunities : "created"
    users ||--o{ quotations : "created"
    users ||--o{ contracts : "created"
    users ||--o{ payments : "created"
    users ||--o{ tasks : "assigned_to"
    users ||--o{ tickets : "assigned_to"
    users ||--o{ notifications : "belongs_to"

    campaigns ||--o{ leads : "sources"
    customers ||--o{ contacts : "contains"
    customers ||--o{ opportunities : "has"
    leads ||--o{ opportunities : "originates"
    opportunities ||--o{ quotations : "requires"
    quotations ||--o{ quotation_items : "contains"
    customers ||--o{ contracts : "signs"
    opportunities ||--o{ contracts : "fulfills"
    contracts ||--o{ payments : "has"
    customers ||--o{ tickets : "opens"
    contacts ||--o{ tickets : "submits"

    customers ||--o{ tasks : "associated"
    leads ||--o{ tasks : "associated"
    opportunities ||--o{ tasks : "associated"
    contracts ||--o{ tasks : "associated"
    tickets ||--o{ tasks : "associated"
```

### 5.4 Table Design (Đặc tả các bảng nghiệp vụ mới và mở rộng)

#### 5.4.1 Bảng `departments` [NEW]
*   **Purpose:** Quản lý sơ đồ cơ cấu tổ chức và phòng ban (Sales, Marketing, HR, Finance, v.v.).
*   **Primary Key:** `id` (`BIGINT AUTO_INCREMENT`).
*   **Foreign Keys:** `parent_id` trỏ tới `departments(id)`.
*   **Unique Constraints:** `name` duy nhất.
*   **Description:** Hỗ trợ mô hình phân quyền dữ liệu dọc theo sơ đồ phân cấp phòng ban nghiệp vụ.

#### 5.4.2 Bảng `users` [EXTENDED]
*   **Purpose:** Lưu tài khoản nhân viên và thông tin đăng nhập.
*   **Primary Key:** `id` (`BIGINT AUTO_INCREMENT`).
*   **Foreign Keys:** `department_id` -> `departments(id)`, `created_by_id` -> `users(id)`, `updated_by_id` -> `users(id)`.
*   **Unique Constraints:** `username`, `email` là duy nhất.
*   **Description:** Ràng buộc `chk_users_email_domain` được mở rộng để chấp nhận cả email `@abctech.com` và `@ptit.edu.vn` giải quyết mâu thuẫn nhân sự dự án.

#### 5.4.3 Bảng `campaigns` [NEW]
*   **Purpose:** Lưu trữ thông tin chiến dịch marketing để phân tích hiệu quả thu lead.
*   **Primary Key:** `id` (`BIGINT AUTO_INCREMENT`).
*   **Unique Constraints:** `name` duy nhất.
*   **Description:** Lưu trữ chi tiết ngân sách (`budget`) và chi phí thực tế (`actual_cost`).

#### 5.4.4 Bảng `leads` [EXTENDED]
*   **Purpose:** Quản lý thông tin khách hàng tiềm năng.
*   **Primary Key:** `id` (`BIGINT AUTO_INCREMENT`).
*   **Foreign Keys:** `campaign_id` -> `campaigns(id)`, `assigned_to_id` -> `users(id)`.
*   **Description:** Trường `campaign_id` cho biết lead sinh ra từ chiến dịch marketing nào.

#### 5.4.5 Bảng `quotations` [NEW]
*   **Purpose:** Quản lý các báo giá chính thức gửi cho khách hàng từ cơ hội bán hàng.
*   **Primary Key:** `id` (`BIGINT AUTO_INCREMENT`).
*   **Foreign Keys:** `opportunity_id` -> `opportunities(id)`.
*   **Unique Constraints:** `quote_number` duy nhất.

#### 5.4.6 Bảng `quotation_items` [NEW]
*   **Purpose:** Chi tiết các sản phẩm và dịch vụ trong báo giá.
*   **Primary Key:** `id` (`BIGINT AUTO_INCREMENT`).
*   **Foreign Keys:** `quotation_id` -> `quotations(id)` với hành vi `ON DELETE CASCADE`.
*   **Description:** Cột `total_price` là cột tính toán tự động: `quantity * unit_price - discount`.

#### 5.4.7 Bảng `contracts` [NEW]
*   **Purpose:** Quản lý hợp đồng ký kết chính thức, giá trị và thời hạn hiệu lực.
*   **Primary Key:** `id` (`BIGINT AUTO_INCREMENT`).
*   **Foreign Keys:** `customer_id` -> `customers(id)`, `opportunity_id` -> `opportunities(id)`.
*   **Unique Constraints:** `contract_number` duy nhất.

#### 5.4.8 Bảng `payments` [NEW]
*   **Purpose:** Quản lý tiến trình và đợt thanh toán doanh thu của hợp đồng.
*   **Primary Key:** `id` (`BIGINT AUTO_INCREMENT`).
*   **Foreign Keys:** `contract_id` -> `contracts(id)`.
*   **Unique Constraints:** `payment_number` duy nhất.

#### 5.4.9 Bảng `tickets` [NEW]
*   **Purpose:** Quản lý yêu cầu hỗ trợ kỹ thuật hoặc chăm sóc khách hàng của bộ phận support.
*   **Primary Key:** `id` (`BIGINT AUTO_INCREMENT`).
*   **Foreign Keys:** `customer_id` -> `customers(id)`, `contact_id` -> `contacts(id)`, `assigned_to_id` -> `users(id)`.
*   **Unique Constraints:** `ticket_number` duy nhất.

#### 5.4.10 Bảng `tasks` [EXTENDED]
*   **Purpose:** Quản lý nhiệm vụ công việc.
*   **Primary Key:** `id` (`BIGINT AUTO_INCREMENT`).
*   **Foreign Keys:** `assignee_id` -> `users(id)`, `customer_id` -> `customers(id)`, `lead_id` -> `leads(id)`, `opportunity_id` -> `opportunities(id)`, `contract_id` -> `contracts(id)`, `ticket_id` -> `tickets(id)`.

### 5.5 Data Dictionary (Từ điển dữ liệu mở rộng cho các bảng mới)

#### 5.5.1 Bảng `departments`
| Column | Data Type | Length | Nullable | Default | Constraint | Description |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `id` | BIGINT | - | NO | - | PK, AUTO_INCREMENT | Khóa chính tự tăng |
| `name` | VARCHAR | 100 | NO | - | UNIQUE | Tên phòng ban |
| `parent_id` | BIGINT | - | YES | NULL | FK -> `departments(id)` | ID phòng ban cấp trên |
| `created_at` | TIMESTAMP | - | NO | CURRENT_TIMESTAMP | - | Thời gian khởi tạo |
| `updated_at` | TIMESTAMP | - | NO | CURRENT_TIMESTAMP | ON UPDATE | Thời gian cập nhật gần nhất |
| `is_deleted` | TINYINT | 1 | NO | 0 | - | Cờ xóa mềm (0: Active, 1: Deleted) |

#### 5.5.2 Bảng `campaigns`
| Column | Data Type | Length | Nullable | Default | Constraint | Description |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `id` | BIGINT | - | NO | - | PK, AUTO_INCREMENT | Khóa chính tự tăng |
| `name` | VARCHAR | 150 | NO | - | UNIQUE | Tên chiến dịch Marketing |
| `type` | VARCHAR | 50 | NO | - | - | Loại chiến dịch (EMAIL, EVENT, v.v.) |
| `status` | VARCHAR | 50 | NO | 'PLANNING' | - | Trạng thái chiến dịch |
| `budget` | DECIMAL | 15,2 | NO | 0.00 | - | Ngân sách dự chi (VND) |
| `expected_revenue` | DECIMAL | 15,2 | NO | 0.00 | - | Doanh thu kỳ vọng (VND) |
| `actual_cost` | DECIMAL | 15,2 | NO | 0.00 | - | Chi phí thực tế (VND) |
| `start_date` | DATE | - | YES | NULL | - | Ngày bắt đầu chiến dịch |
| `end_date` | DATE | - | YES | NULL | - | Ngày kết thúc chiến dịch |
| `is_deleted` | TINYINT | 1 | NO | 0 | - | Cờ xóa mềm |

#### 5.5.3 Bảng `quotations`
| Column | Data Type | Length | Nullable | Default | Constraint | Description |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `id` | BIGINT | - | NO | - | PK, AUTO_INCREMENT | Khóa chính tự tăng |
| `opportunity_id` | BIGINT | - | NO | - | FK -> `opportunities(id)` | Cơ hội bán hàng liên kết |
| `quote_number` | VARCHAR | 100 | NO | - | UNIQUE | Số báo giá duy nhất |
| `title` | VARCHAR | 150 | NO | - | - | Tiêu đề báo giá |
| `stage` | VARCHAR | 50 | NO | 'DRAFT' | - | Trạng thái (DRAFT, SENT, ACCEPTED) |
| `total_amount` | DECIMAL | 15,2 | NO | 0.00 | - | Tổng giá trị báo giá (VND) |
| `valid_until` | DATE | - | NO | - | - | Hạn hiệu lực của báo giá |

#### 5.5.4 Bảng `contracts`
| Column | Data Type | Length | Nullable | Default | Constraint | Description |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `id` | BIGINT | - | NO | - | PK, AUTO_INCREMENT | Khóa chính tự tăng |
| `customer_id` | BIGINT | - | NO | - | FK -> `customers(id)` | Khách hàng ký kết |
| `opportunity_id` | BIGINT | - | YES | NULL | FK -> `opportunities(id)` | Cơ hội bán hàng liên kết (nếu có) |
| `contract_number` | VARCHAR | 100 | NO | - | UNIQUE | Số hợp đồng duy nhất |
| `title` | VARCHAR | 150 | NO | - | - | Tiêu đề hợp đồng |
| `status` | VARCHAR | 50 | NO | 'DRAFT' | - | Trạng thái hợp đồng (ACTIVE, EXPIRED) |
| `value` | DECIMAL | 15,2 | NO | 0.00 | - | Tổng giá trị hợp đồng (VND) |
| `start_date` | DATE | - | NO | - | - | Ngày bắt đầu hiệu lực |
| `end_date` | DATE | - | NO | - | CHECK | Ngày kết thúc hiệu lực |

#### 5.5.5 Bảng `tickets`
| Column | Data Type | Length | Nullable | Default | Constraint | Description |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `id` | BIGINT | - | NO | - | PK, AUTO_INCREMENT | Khóa chính tự tăng |
| `customer_id` | BIGINT | - | NO | - | FK -> `customers(id)` | Khách hàng yêu cầu hỗ trợ |
| `contact_id` | BIGINT | - | YES | NULL | FK -> `contacts(id)` | Người liên hệ gửi yêu cầu |
| `assigned_to_id` | BIGINT | - | YES | NULL | FK -> `users(id)` | Nhân viên CSKH giải quyết |
| `ticket_number` | VARCHAR | 100 | NO | - | UNIQUE | Mã số ticket duy nhất |
| `title` | VARCHAR | 150 | NO | - | - | Chủ đề ticket |
| `description` | TEXT | - | NO | - | - | Chi tiết nội dung yêu cầu |
| `status` | VARCHAR | 50 | NO | 'NEW' | - | Trạng thái (NEW, RESOLVED, CLOSED) |

### 5.6 Relationship Description (Mô tả các mối quan hệ nghiệp vụ mở rộng)
1.  **`departments` 1 ---- N `departments`:** Quan hệ tự liên kết (self-referential) để biểu diễn sơ đồ cây tổ chức phân cấp.
2.  **`departments` 1 ---- N `users`:** Mỗi tài khoản nhân viên trực thuộc duy nhất một phòng ban phục vụ quản lý nhân sự và phân chia quyền xem dữ liệu.
3.  **`campaigns` 1 ---- N `leads`:** Một chiến dịch Marketing có thể đem lại nhiều Leads. Khi Lead được convert, chiến dịch sẽ được trích xuất để phân tích tỷ lệ ROI.
4.  **`opportunities` 1 ---- N `quotations`:** Một cơ hội bán hàng có thể có nhiều báo giá được gửi (các phiên bản sửa đổi), nhưng chỉ có tối đa một báo giá được chấp nhận (`ACCEPTED`).
5.  **`quotations` 1 ---- N `quotation_items`:** Một báo giá chứa nhiều sản phẩm chi tiết. Cấu hình `ON DELETE CASCADE` tự động dọn dẹp các sản phẩm khi bản ghi báo giá bị xóa.
6.  **`customers` 1 ---- N `contracts`:** Một khách hàng chính thức có thể ký kết nhiều hợp đồng ở các thời kỳ khác nhau.
7.  **`contracts` 1 ---- N `payments`:** Một hợp đồng bán hàng có nhiều đợt thanh toán/thu hồi công nợ.
8.  **`customers` 1 ---- N `tickets`:** Một khách hàng có thể gửi nhiều phản hồi/yêu cầu hỗ trợ tới bộ phận CSKH.
9.  **`tasks` liên kết đa hướng:** Mở rộng khóa ngoại `contract_id` và `ticket_id` để nhân viên có thể tạo task gắn liền với hợp đồng hoặc ticket hỗ trợ đang xử lý.

### 5.7 Constraints (Ràng buộc nghiệp vụ dữ liệu mở rộng)
*   **FOREIGN KEYS:** Tất cả các bảng mới đều cấu hình đầy đủ ràng buộc khóa ngoại rõ ràng. Đối với các bảng nghiệp vụ liên đới như `quotations` trỏ đến `opportunities` và `contracts` trỏ đến `customers`, sử dụng `ON DELETE RESTRICT` để ngăn việc vô tình xóa bản ghi cha làm mất vết chứng từ kế toán.
*   **UNIQUE CONSTRAINTS:** Bắt buộc duy nhất với các mã nghiệp vụ sinh tự động: `quote_number`, `contract_number`, `payment_number`, và `ticket_number`.
*   **CHECK CONSTRAINTS:**
    *   `chk_contracts_dates`: Kiểm tra `end_date >= start_date` của hợp đồng.
    *   `chk_quote_items_qty` và `chk_quote_items_price`: Đảm bảo `quantity > 0` và `unit_price >= 0.00`.
    *   `chk_payments_amount`: Đảm bảo số tiền thanh toán `amount > 0.00`.

### 5.8 Index Strategy (Chiến lược Chỉ mục cho các bảng mở rộng)
*   **Foreign Key Indexes:** Tự động tạo chỉ mục trên các cột khóa ngoại nhằm tối ưu hóa các truy vấn JOIN báo cáo đa bảng: `idx_quotations_opportunity`, `idx_contracts_customer`, `idx_payments_contract`, `idx_tickets_customer`, `idx_leads_campaign`, `idx_users_department`.
*   **Search Indexes:** Đánh chỉ mục trên `contracts(status)` và `tickets(status)` hỗ trợ hiển thị nhanh danh sách hợp đồng hoạt động và ticket chưa giải quyết.

### 5.9 SQL Schema (Mã DDL hoàn chỉnh khởi tạo 18 bảng)
Mã DDL chuẩn hóa MySQL 8.0 để khởi tạo toàn bộ cấu trúc cơ sở dữ liệu mở rộng cho hệ thống Enterprise CRM:

```sql
-- Khởi tạo Database
CREATE DATABASE IF NOT EXISTS `enterprise_crm` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `enterprise_crm`;

-- 1. BẢNG departments
CREATE TABLE `departments` (
  `id` BIGINT AUTO_INCREMENT,
  `name` VARCHAR(100) NOT NULL,
  `parent_id` BIGINT NULL DEFAULT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `is_deleted` TINYINT(1) NOT NULL DEFAULT 0,
  CONSTRAINT `pk_departments` PRIMARY KEY (`id`),
  CONSTRAINT `uq_departments_name` UNIQUE (`name`),
  CONSTRAINT `fk_departments_parent` FOREIGN KEY (`parent_id`) REFERENCES `departments` (`id`) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. BẢNG users
CREATE TABLE `users` (
  `id` BIGINT AUTO_INCREMENT,
  `username` VARCHAR(100) NOT NULL,
  `password` VARCHAR(255) NOT NULL,
  `email` VARCHAR(150) NOT NULL,
  `full_name` VARCHAR(150) NOT NULL,
  `department_id` BIGINT NULL DEFAULT NULL,
  `status` VARCHAR(20) NOT NULL DEFAULT 'ACTIVE',
  `failed_attempts` INT NOT NULL DEFAULT 0,
  `locked_until` TIMESTAMP NULL DEFAULT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `created_by_id` BIGINT NULL,
  `updated_by_id` BIGINT NULL,
  `is_deleted` TINYINT(1) NOT NULL DEFAULT 0,
  CONSTRAINT `pk_users` PRIMARY KEY (`id`),
  CONSTRAINT `uq_users_username` UNIQUE (`username`),
  CONSTRAINT `uq_users_email` UNIQUE (`email`),
  CONSTRAINT `chk_users_email_domain` CHECK (`email` LIKE '%@abctech.com' OR `email` LIKE '%@ptit.edu.vn'),
  CONSTRAINT `fk_users_department` FOREIGN KEY (`department_id`) REFERENCES `departments` (`id`) ON DELETE RESTRICT,
  CONSTRAINT `fk_users_created_by` FOREIGN KEY (`created_by_id`) REFERENCES `users` (`id`) ON DELETE RESTRICT,
  CONSTRAINT `fk_users_updated_by` FOREIGN KEY (`updated_by_id`) REFERENCES `users` (`id`) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. BẢNG roles
CREATE TABLE `roles` (
  `id` BIGINT AUTO_INCREMENT,
  `name` VARCHAR(50) NOT NULL,
  `description` VARCHAR(255) NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `created_by_id` BIGINT NULL,
  `updated_by_id` BIGINT NULL,
  `is_deleted` TINYINT(1) NOT NULL DEFAULT 0,
  CONSTRAINT `pk_roles` PRIMARY KEY (`id`),
  CONSTRAINT `uq_roles_name` UNIQUE (`name`),
  CONSTRAINT `fk_roles_created_by` FOREIGN KEY (`created_by_id`) REFERENCES `users` (`id`) ON DELETE RESTRICT,
  CONSTRAINT `fk_roles_updated_by` FOREIGN KEY (`updated_by_id`) REFERENCES `users` (`id`) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. BẢNG permissions
CREATE TABLE `permissions` (
  `id` BIGINT AUTO_INCREMENT,
  `name` VARCHAR(100) NOT NULL,
  `description` VARCHAR(255) NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `created_by_id` BIGINT NULL,
  `updated_by_id` BIGINT NULL,
  `is_deleted` TINYINT(1) NOT NULL DEFAULT 0,
  CONSTRAINT `pk_permissions` PRIMARY KEY (`id`),
  CONSTRAINT `uq_permissions_name` UNIQUE (`name`),
  CONSTRAINT `fk_permissions_created_by` FOREIGN KEY (`created_by_id`) REFERENCES `users` (`id`) ON DELETE RESTRICT,
  CONSTRAINT `fk_permissions_updated_by` FOREIGN KEY (`updated_by_id`) REFERENCES `users` (`id`) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5. BẢNG user_roles
CREATE TABLE `user_roles` (
  `user_id` BIGINT NOT NULL,
  `role_id` BIGINT NOT NULL,
  CONSTRAINT `pk_user_roles` PRIMARY KEY (`user_id`, `role_id`),
  CONSTRAINT `fk_user_roles_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_user_roles_role` FOREIGN KEY (`role_id`) REFERENCES `roles` (`id`) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 6. BẢNG role_permissions
CREATE TABLE `role_permissions` (
  `role_id` BIGINT NOT NULL,
  `permission_id` BIGINT NOT NULL,
  CONSTRAINT `pk_role_permissions` PRIMARY KEY (`role_id`, `permission_id`),
  CONSTRAINT `fk_role_permissions_role` FOREIGN KEY (`role_id`) REFERENCES `roles` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_role_permissions_permission` FOREIGN KEY (`permission_id`) REFERENCES `permissions` (`id`) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 7. BẢNG campaigns
CREATE TABLE `campaigns` (
  `id` BIGINT AUTO_INCREMENT,
  `name` VARCHAR(150) NOT NULL,
  `type` VARCHAR(50) NOT NULL,
  `status` VARCHAR(50) NOT NULL DEFAULT 'PLANNING',
  `budget` DECIMAL(15,2) NOT NULL DEFAULT 0.00,
  `expected_revenue` DECIMAL(15,2) NOT NULL DEFAULT 0.00,
  `actual_cost` DECIMAL(15,2) NOT NULL DEFAULT 0.00,
  `start_date` DATE NULL,
  `end_date` DATE NULL,
  `description` TEXT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `created_by_id` BIGINT NULL,
  `updated_by_id` BIGINT NULL,
  `is_deleted` TINYINT(1) NOT NULL DEFAULT 0,
  CONSTRAINT `pk_campaigns` PRIMARY KEY (`id`),
  CONSTRAINT `uq_campaigns_name` UNIQUE (`name`),
  CONSTRAINT `fk_campaigns_created_by` FOREIGN KEY (`created_by_id`) REFERENCES `users` (`id`) ON DELETE RESTRICT,
  CONSTRAINT `fk_campaigns_updated_by` FOREIGN KEY (`updated_by_id`) REFERENCES `users` (`id`) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 8. BẢNG leads
CREATE TABLE `leads` (
  `id` BIGINT AUTO_INCREMENT,
  `first_name` VARCHAR(100) NOT NULL,
  `last_name` VARCHAR(100) NOT NULL,
  `company_name` VARCHAR(150) NULL,
  `email` VARCHAR(150) NOT NULL,
  `phone` VARCHAR(20) NOT NULL,
  `status` VARCHAR(50) NOT NULL DEFAULT 'NEW',
  `source` VARCHAR(100) NULL,
  `campaign_id` BIGINT NULL,
  `assigned_to_id` BIGINT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `created_by_id` BIGINT NULL,
  `updated_by_id` BIGINT NULL,
  `is_deleted` TINYINT(1) NOT NULL DEFAULT 0,
  CONSTRAINT `pk_leads` PRIMARY KEY (`id`),
  CONSTRAINT `fk_leads_campaign` FOREIGN KEY (`campaign_id`) REFERENCES `campaigns` (`id`) ON DELETE SET NULL,
  CONSTRAINT `fk_leads_assigned_to` FOREIGN KEY (`assigned_to_id`) REFERENCES `users` (`id`) ON DELETE SET NULL,
  CONSTRAINT `fk_leads_created_by` FOREIGN KEY (`created_by_id`) REFERENCES `users` (`id`) ON DELETE RESTRICT,
  CONSTRAINT `fk_leads_updated_by` FOREIGN KEY (`updated_by_id`) REFERENCES `users` (`id`) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE INDEX `idx_leads_status` ON `leads` (`status`);
CREATE INDEX `idx_leads_assigned_to` ON `leads` (`assigned_to_id`);
CREATE INDEX `idx_leads_campaign` ON `leads` (`campaign_id`);

-- 9. BẢNG customers
CREATE TABLE `customers` (
  `id` BIGINT AUTO_INCREMENT,
  `company_name` VARCHAR(150) NOT NULL,
  `tax_code` VARCHAR(50) NULL,
  `address` VARCHAR(255) NULL,
  `website` VARCHAR(100) NULL,
  `email` VARCHAR(150) NOT NULL,
  `phone` VARCHAR(20) NOT NULL,
  `active_email` VARCHAR(150) GENERATED ALWAYS AS (IF(`is_deleted` = 0, `email`, NULL)) STORED,
  `active_phone` VARCHAR(20) GENERATED ALWAYS AS (IF(`is_deleted` = 0, `phone`, NULL)) STORED,
  `assigned_to_id` BIGINT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `created_by_id` BIGINT NULL,
  `updated_by_id` BIGINT NULL,
  `is_deleted` TINYINT(1) NOT NULL DEFAULT 0,
  CONSTRAINT `pk_customers` PRIMARY KEY (`id`),
  CONSTRAINT `uq_customers_active_email` UNIQUE (`active_email`),
  CONSTRAINT `uq_customers_active_phone` UNIQUE (`active_phone`),
  CONSTRAINT `fk_customers_assigned_to` FOREIGN KEY (`assigned_to_id`) REFERENCES `users` (`id`) ON DELETE SET NULL,
  CONSTRAINT `fk_customers_created_by` FOREIGN KEY (`created_by_id`) REFERENCES `users` (`id`) ON DELETE RESTRICT,
  CONSTRAINT `fk_customers_updated_by` FOREIGN KEY (`updated_by_id`) REFERENCES `users` (`id`) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE INDEX `idx_customers_assigned_to` ON `customers` (`assigned_to_id`);

-- 10. BẢNG contacts
CREATE TABLE `contacts` (
  `id` BIGINT AUTO_INCREMENT,
  `customer_id` BIGINT NOT NULL,
  `first_name` VARCHAR(100) NOT NULL,
  `last_name` VARCHAR(100) NOT NULL,
  `email` VARCHAR(150) NOT NULL,
  `phone` VARCHAR(20) NOT NULL,
  `job_title` VARCHAR(100) NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `created_by_id` BIGINT NULL,
  `updated_by_id` BIGINT NULL,
  `is_deleted` TINYINT(1) NOT NULL DEFAULT 0,
  CONSTRAINT `pk_contacts` PRIMARY KEY (`id`),
  CONSTRAINT `fk_contacts_customer` FOREIGN KEY (`customer_id`) REFERENCES `customers` (`id`) ON DELETE RESTRICT,
  CONSTRAINT `fk_contacts_created_by` FOREIGN KEY (`created_by_id`) REFERENCES `users` (`id`) ON DELETE RESTRICT,
  CONSTRAINT `fk_contacts_updated_by` FOREIGN KEY (`updated_by_id`) REFERENCES `users` (`id`) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE INDEX `idx_contacts_customer` ON `contacts` (`customer_id`);
CREATE INDEX `idx_contacts_email` ON `contacts` (`email`);

-- 11. BẢNG opportunities
CREATE TABLE `opportunities` (
  `id` BIGINT AUTO_INCREMENT,
  `customer_id` BIGINT NOT NULL,
  `lead_id` BIGINT NULL,
  `name` VARCHAR(150) NOT NULL,
  `stage` VARCHAR(50) NOT NULL DEFAULT 'PROSPECTING',
  `probability` DECIMAL(5,2) NOT NULL DEFAULT 10.00,
  `amount` DECIMAL(15,2) NOT NULL DEFAULT 0.00,
  `close_date` DATE NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `created_by_id` BIGINT NULL,
  `updated_by_id` BIGINT NULL,
  `is_deleted` TINYINT(1) NOT NULL DEFAULT 0,
  CONSTRAINT `pk_opportunities` PRIMARY KEY (`id`),
  CONSTRAINT `fk_opportunities_customer` FOREIGN KEY (`customer_id`) REFERENCES `customers` (`id`) ON DELETE RESTRICT,
  CONSTRAINT `fk_opportunities_lead` FOREIGN KEY (`lead_id`) REFERENCES `leads` (`id`) ON DELETE SET NULL,
  CONSTRAINT `fk_opportunities_created_by` FOREIGN KEY (`created_by_id`) REFERENCES `users` (`id`) ON DELETE RESTRICT,
  CONSTRAINT `fk_opportunities_updated_by` FOREIGN KEY (`updated_by_id`) REFERENCES `users` (`id`) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE INDEX `idx_opportunities_customer` ON `opportunities` (`customer_id`);
CREATE INDEX `idx_opportunities_stage` ON `opportunities` (`stage`);

-- 12. BẢNG quotations
CREATE TABLE `quotations` (
  `id` BIGINT AUTO_INCREMENT,
  `opportunity_id` BIGINT NOT NULL,
  `quote_number` VARCHAR(100) NOT NULL,
  `title` VARCHAR(150) NOT NULL,
  `stage` VARCHAR(50) NOT NULL DEFAULT 'DRAFT',
  `total_amount` DECIMAL(15,2) NOT NULL DEFAULT 0.00,
  `valid_until` DATE NOT NULL,
  `description` TEXT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `created_by_id` BIGINT NULL,
  `updated_by_id` BIGINT NULL,
  `is_deleted` TINYINT(1) NOT NULL DEFAULT 0,
  CONSTRAINT `pk_quotations` PRIMARY KEY (`id`),
  CONSTRAINT `uq_quotations_number` UNIQUE (`quote_number`),
  CONSTRAINT `fk_quotations_opportunity` FOREIGN KEY (`opportunity_id`) REFERENCES `opportunities` (`id`) ON DELETE RESTRICT,
  CONSTRAINT `fk_quotations_created_by` FOREIGN KEY (`created_by_id`) REFERENCES `users` (`id`) ON DELETE RESTRICT,
  CONSTRAINT `fk_quotations_updated_by` FOREIGN KEY (`updated_by_id`) REFERENCES `users` (`id`) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE INDEX `idx_quotations_opportunity` ON `quotations` (`opportunity_id`);

-- 13. BẢNG quotation_items
CREATE TABLE `quotation_items` (
  `id` BIGINT AUTO_INCREMENT,
  `quotation_id` BIGINT NOT NULL,
  `product_name` VARCHAR(150) NOT NULL,
  `quantity` INT NOT NULL,
  `unit_price` DECIMAL(15,2) NOT NULL,
  `discount` DECIMAL(15,2) NOT NULL DEFAULT 0.00,
  `total_price` DECIMAL(15,2) GENERATED ALWAYS AS (`quantity` * `unit_price` - `discount`) STORED,
  CONSTRAINT `pk_quotation_items` PRIMARY KEY (`id`),
  CONSTRAINT `fk_quote_items_quote` FOREIGN KEY (`quotation_id`) REFERENCES `quotations` (`id`) ON DELETE CASCADE,
  CONSTRAINT `chk_quote_items_qty` CHECK (`quantity` > 0),
  CONSTRAINT `chk_quote_items_price` CHECK (`unit_price` >= 0.00)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE INDEX `idx_quote_items_quote` ON `quotation_items` (`quotation_id`);

-- 14. BẢNG contracts
CREATE TABLE `contracts` (
  `id` BIGINT AUTO_INCREMENT,
  `customer_id` BIGINT NOT NULL,
  `opportunity_id` BIGINT NULL,
  `contract_number` VARCHAR(100) NOT NULL,
  `title` VARCHAR(150) NOT NULL,
  `status` VARCHAR(50) NOT NULL DEFAULT 'DRAFT',
  `value` DECIMAL(15,2) NOT NULL DEFAULT 0.00,
  `start_date` DATE NOT NULL,
  `end_date` DATE NOT NULL,
  `description` TEXT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `created_by_id` BIGINT NULL,
  `updated_by_id` BIGINT NULL,
  `is_deleted` TINYINT(1) NOT NULL DEFAULT 0,
  CONSTRAINT `pk_contracts` PRIMARY KEY (`id`),
  CONSTRAINT `uq_contracts_number` UNIQUE (`contract_number`),
  CONSTRAINT `fk_contracts_customer` FOREIGN KEY (`customer_id`) REFERENCES `customers` (`id`) ON DELETE RESTRICT,
  CONSTRAINT `fk_contracts_opportunity` FOREIGN KEY (`opportunity_id`) REFERENCES `opportunities` (`id`) ON DELETE SET NULL,
  CONSTRAINT `fk_contracts_created_by` FOREIGN KEY (`created_by_id`) REFERENCES `users` (`id`) ON DELETE RESTRICT,
  CONSTRAINT `fk_contracts_updated_by` FOREIGN KEY (`updated_by_id`) REFERENCES `users` (`id`) ON DELETE RESTRICT,
  CONSTRAINT `chk_contracts_dates` CHECK (`end_date` >= `start_date`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE INDEX `idx_contracts_customer` ON `contracts` (`customer_id`);
CREATE INDEX `idx_contracts_opportunity` ON `contracts` (`opportunity_id`);

-- 15. BẢNG payments
CREATE TABLE `payments` (
  `id` BIGINT AUTO_INCREMENT,
  `contract_id` BIGINT NOT NULL,
  `payment_number` VARCHAR(100) NOT NULL,
  `amount` DECIMAL(15,2) NOT NULL,
  `payment_date` DATE NOT NULL,
  `payment_method` VARCHAR(50) NOT NULL,
  `status` VARCHAR(50) NOT NULL DEFAULT 'PENDING',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `created_by_id` BIGINT NULL,
  `updated_by_id` BIGINT NULL,
  `is_deleted` TINYINT(1) NOT NULL DEFAULT 0,
  CONSTRAINT `pk_payments` PRIMARY KEY (`id`),
  CONSTRAINT `uq_payments_number` UNIQUE (`payment_number`),
  CONSTRAINT `fk_payments_contract` FOREIGN KEY (`contract_id`) REFERENCES `contracts` (`id`) ON DELETE RESTRICT,
  CONSTRAINT `fk_payments_created_by` FOREIGN KEY (`created_by_id`) REFERENCES `users` (`id`) ON DELETE RESTRICT,
  CONSTRAINT `fk_payments_updated_by` FOREIGN KEY (`updated_by_id`) REFERENCES `users` (`id`) ON DELETE RESTRICT,
  CONSTRAINT `chk_payments_amount` CHECK (`amount` > 0.00)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE INDEX `idx_payments_contract` ON `payments` (`contract_id`);

-- 16. BẢNG tickets
CREATE TABLE `tickets` (
  `id` BIGINT AUTO_INCREMENT,
  `customer_id` BIGINT NOT NULL,
  `contact_id` BIGINT NULL,
  `assigned_to_id` BIGINT NULL,
  `ticket_number` VARCHAR(100) NOT NULL,
  `title` VARCHAR(150) NOT NULL,
  `description` TEXT NOT NULL,
  `status` VARCHAR(50) NOT NULL DEFAULT 'NEW',
  `priority` VARCHAR(20) NOT NULL DEFAULT 'MEDIUM',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `created_by_id` BIGINT NULL,
  `updated_by_id` BIGINT NULL,
  `is_deleted` TINYINT(1) NOT NULL DEFAULT 0,
  CONSTRAINT `pk_tickets` PRIMARY KEY (`id`),
  CONSTRAINT `uq_tickets_number` UNIQUE (`ticket_number`),
  CONSTRAINT `fk_tickets_customer` FOREIGN KEY (`customer_id`) REFERENCES `customers` (`id`) ON DELETE RESTRICT,
  CONSTRAINT `fk_tickets_contact` FOREIGN KEY (`contact_id`) REFERENCES `contacts` (`id`) ON DELETE SET NULL,
  CONSTRAINT `fk_tickets_assigned_to` FOREIGN KEY (`assigned_to_id`) REFERENCES `users` (`id`) ON DELETE SET NULL,
  CONSTRAINT `fk_tickets_created_by` FOREIGN KEY (`created_by_id`) REFERENCES `users` (`id`) ON DELETE RESTRICT,
  CONSTRAINT `fk_tickets_updated_by` FOREIGN KEY (`updated_by_id`) REFERENCES `users` (`id`) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE INDEX `idx_tickets_customer` ON `tickets` (`customer_id`);
CREATE INDEX `idx_tickets_assigned_to` ON `tickets` (`assigned_to_id`);

-- 17. BẢNG tasks
CREATE TABLE `tasks` (
  `id` BIGINT AUTO_INCREMENT,
  `title` VARCHAR(150) NOT NULL,
  `description` TEXT NULL,
  `due_date` TIMESTAMP NOT NULL,
  `status` VARCHAR(50) NOT NULL DEFAULT 'TODO',
  `priority` VARCHAR(20) NOT NULL DEFAULT 'MEDIUM',
  `assignee_id` BIGINT NOT NULL,
  `customer_id` BIGINT NULL,
  `lead_id` BIGINT NULL,
  `opportunity_id` BIGINT NULL,
  `contract_id` BIGINT NULL,
  `ticket_id` BIGINT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `created_by_id` BIGINT NULL,
  `updated_by_id` BIGINT NULL,
  `is_deleted` TINYINT(1) NOT NULL DEFAULT 0,
  CONSTRAINT `pk_tasks` PRIMARY KEY (`id`),
  CONSTRAINT `fk_tasks_assignee` FOREIGN KEY (`assignee_id`) REFERENCES `users` (`id`) ON DELETE RESTRICT,
  CONSTRAINT `fk_tasks_customer` FOREIGN KEY (`customer_id`) REFERENCES `customers` (`id`) ON DELETE RESTRICT,
  CONSTRAINT `fk_tasks_lead` FOREIGN KEY (`lead_id`) REFERENCES `leads` (`id`) ON DELETE RESTRICT,
  CONSTRAINT `fk_tasks_opportunity` FOREIGN KEY (`opportunity_id`) REFERENCES `opportunities` (`id`) ON DELETE RESTRICT,
  CONSTRAINT `fk_tasks_contract` FOREIGN KEY (`contract_id`) REFERENCES `contracts` (`id`) ON DELETE RESTRICT,
  CONSTRAINT `fk_tasks_ticket` FOREIGN KEY (`ticket_id`) REFERENCES `tickets` (`id`) ON DELETE RESTRICT,
  CONSTRAINT `fk_tasks_created_by` FOREIGN KEY (`created_by_id`) REFERENCES `users` (`id`) ON DELETE RESTRICT,
  CONSTRAINT `fk_tasks_updated_by` FOREIGN KEY (`updated_by_id`) REFERENCES `users` (`id`) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE INDEX `idx_tasks_assignee` ON `tasks` (`assignee_id`);
CREATE INDEX `idx_tasks_due_date` ON `tasks` (`due_date`);
CREATE INDEX `idx_tasks_status` ON `tasks` (`status`);
CREATE INDEX `idx_tasks_contract` ON `tasks` (`contract_id`);
CREATE INDEX `idx_tasks_ticket` ON `tasks` (`ticket_id`);

-- 18. BẢNG notifications
CREATE TABLE `notifications` (
  `id` BIGINT AUTO_INCREMENT,
  `user_id` BIGINT NOT NULL,
  `title` VARCHAR(150) NOT NULL,
  `content` TEXT NOT NULL,
  `is_read` TINYINT(1) NOT NULL DEFAULT 0,
  `type` VARCHAR(50) NOT NULL DEFAULT 'SYSTEM',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `created_by_id` BIGINT NULL,
  `updated_by_id` BIGINT NULL,
  `is_deleted` TINYINT(1) NOT NULL DEFAULT 0,
  CONSTRAINT `pk_notifications` PRIMARY KEY (`id`),
  CONSTRAINT `fk_notifications_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_notifications_created_by` FOREIGN KEY (`created_by_id`) REFERENCES `users` (`id`) ON DELETE RESTRICT,
  CONSTRAINT `fk_notifications_updated_by` FOREIGN KEY (`updated_by_id`) REFERENCES `users` (`id`) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE INDEX `idx_notifications_user` ON `notifications` (`user_id`);
CREATE INDEX `idx_notifications_is_read` ON `notifications` (`is_read`);
```

### 5.10 Entity Mapping (Bảng ánh xạ các lớp lập trình Java JPA mở rộng)
Dưới đây là bảng cấu hình ánh xạ thực thể nghiệp vụ hoàn chỉnh sau cải tiến:

| Table Name | Entity Class (JPA) | Spring Data Repository | Data Transfer Object (DTO) |
| :--- | :--- | :--- | :--- |
| `departments` | `DepartmentEntity.java` | `DepartmentRepository.java` | `DepartmentDto.java` |
| `campaigns` | `CampaignEntity.java` | `CampaignRepository.java` | `CampaignDto.java` |
| `quotations` | `QuotationEntity.java` | `QuotationRepository.java` | `QuotationDto.java` |
| `quotation_items` | `QuotationItemEntity.java` | `QuotationItemRepository.java` | `QuotationItemDto.java` |
| `contracts` | `ContractEntity.java` | `ContractRepository.java` | `ContractDto.java` |
| `payments` | `PaymentEntity.java` | `PaymentRepository.java` | `PaymentDto.java` |
| `tickets` | `TicketEntity.java` | `TicketRepository.java` | `TicketDto.java` |

### 5.11 Database Transaction (Xử lý giao dịch nguyên tử hóa mở rộng)
*   **Giao dịch Tạo Hợp đồng từ Opportunity:** Khi đánh dấu Opportunity là `CLOSED_WON`, một Transaction nguyên tử (`@Transactional`) sẽ được kích hoạt để tạo đồng thời bản ghi trong bảng `contracts` lấy giá trị mặc định từ `opportunities.amount`, gán người phụ trách và khởi tạo một task chào mừng khách hàng. Nếu bất kỳ bước nào lỗi (ví dụ: vi phạm check constraint), toàn bộ luồng sẽ rollback.
*   **Giao dịch Thanh toán:** Ghi nhận đợt thanh toán sẽ tự động kiểm tra tổng số tiền thanh toán thực tế tích lũy từ bảng `payments` so với giá trị `contracts.value`. Nếu vượt quá, ném ngoại lệ nghiệp vụ và rollback giao dịch ghi sổ.

### 5.12 Performance Optimization (Tối ưu hóa hiệu năng cơ sở dữ liệu)
*   **Connection Pool:** Sử dụng gộp kết nối **HikariCP** (Pool size = 20) giúp giảm thiểu độ trễ tạo kết nối.
*   **Lazy Loading:** Áp dụng `FetchType.LAZY` trên các quan hệ khóa ngoại (như `@ManyToOne` trỏ từ `quotations` về `opportunities`) để tránh tình trạng tải đệ quy không mong muốn.
*   **Composite Index:** Lắp đặt Composite Index trên `quotations(stage, is_deleted, valid_until)` giúp tối ưu hóa câu lệnh SQL quét các báo giá hết hạn.

### 5.13 Database Security (Bảo mật cơ sở dữ liệu Enterprise)
*   **Mã hóa dữ liệu:** Sử dụng thuật toán mã hóa **AES-256-GCM** thông qua các lớp Custom JPA Attribute Converters để mã hóa bảo mật các cột `phone`, `email` trong `customers` và `contacts` ở mức ứng dụng trước khi đẩy xuống lưu trữ vật lý trong MySQL.
*   **Least Privilege:** Ứng dụng chạy bằng tài khoản `crm_app` bị giới hạn chỉ được thực thi DML (SELECT, INSERT, UPDATE, DELETE) trên các bảng nghiệp vụ, ngăn chặn rủi ro bị tấn công SQL Injection phá hủy cấu trúc bảng (DDL).

### 5.14 Backup & Recovery (Chiến lược sao lưu mở rộng)
*   Cấu hình MySQL Binary Log (`binlog`) ghi nhận đầy đủ lịch sử thay đổi cấu trúc và dữ liệu.
*   Sử dụng Cronjob chạy `mysqldump` lúc 2h sáng Chủ Nhật để lưu file sao lưu logic nén dạng `.sql.gz` đẩy trực tiếp về Cloud Storage.
*   Tài liệu quy trình Point-in-Time Recovery (PITR) cho quản trị viên hệ thống để khôi phục nhanh cơ sở dữ liệu về thời điểm mong muốn trong ngày.

### 5.15 Migration Strategy (Tiến trình cập nhật phiên bản Schema với Flyway)
Hệ thống tích hợp công cụ **Flyway** để quản lý lịch sử tiến hóa cơ sở dữ liệu tự động lúc khởi động. Các tệp SQL di chuyển schema được lưu tại `src/main/resources/db/migration/` bao gồm:
*   `V1.0.0__init_schema.sql`: Tạo cấu trúc 11 bảng cốt lõi ban đầu của hệ thống CRM.
*   `V1.1.0__add_enterprise_modules.sql`: Cập nhật cấu trúc mở rộng thêm 7 bảng nghiệp vụ (`departments`, `campaigns`, `quotations`, `quotation_items`, `contracts`, `payments`, `tickets`), thêm cột liên kết khóa ngoại vào `users` và `tasks`, cập nhật check constraint của `users.email`.

### 5.16 Database Best Practices (Quy tắc thiết kế bắt buộc)
1.  **3NF Normalization:** Đảm bảo tất cả các bảng nghiệp vụ thiết kế chuẩn hóa 3NF để giảm thiểu trùng lặp thông tin, tăng tính nhất quán dữ liệu.
2.  **Audit Fields & Soft Delete:** Mọi bảng nghiệp vụ bắt buộc phải chứa cột `is_deleted` và kế thừa các trường audit kiểm toán (`created_at`, `updated_at`, v.v.).
3.  **Prepared Statements:** Không được phép nối chuỗi SQL trực tiếp trong tầng Repository; tất cả các tham số truy vấn phải đi qua cơ chế Binding Parameter của Spring Data JPA hoặc JDBC Prepared Statement.
## PHẦN 6: THIẾT KẾ BẢO MẬT

### 6.1 Luồng xác thực (Authentication)
- Người dùng gửi thông tin đăng nhập (username và password) đến `/api/v1/auth/login`.
- Spring Security xác thực các đầu vào, xử lý yêu cầu đăng nhập và trả về một JWT đã mã hóa khi thành công.

### 6.2 Luồng phân quyền (Authorization) & RBAC
- Kiểm soát truy cập dựa trên vai trò (RBAC) ánh xạ các vai trò với các quyền cụ thể.
- Các bộ lọc bảo mật đánh giá vai trò và phạm vi quyền hạn của người dùng trước khi cho phép truy cập vào các endpoint REST.

### 6.3 Luồng JWT
- Khi đăng nhập thành công, hệ thống sẽ tạo một **Access Token** (hết hạn sau 24 giờ) và một **Refresh Token** (hết hạn sau 7 ngày).
- Client lưu trữ token trong bộ nhớ cục bộ, đính kèm nó dưới dạng một chuỗi Bearer trong các header yêu cầu.

### 6.4 Mã hóa mật khẩu
- Mật khẩu được mã hóa bằng thuật toán băm **BCrypt**. Mật khẩu thô không bao giờ được lưu trữ trong cơ sở dữ liệu.

### 6.5 Quản lý phiên (Session Management)
- Quản lý phiên được thiết lập ở chế độ không trạng thái (`SessionCreationPolicy.STATELESS`). Máy chủ không lưu trữ trạng thái phiên của người dùng.

#### Sơ đồ 4: Sơ đồ luồng xác thực
![Sơ đồ 4: Sơ đồ luồng xác thực](diagrams/authentication_flow.svg)
*Sơ đồ 4: Sơ đồ luồng hiển thị các quy trình công việc xác thực thông tin đăng nhập, băm mật khẩu và cấp phát token.*

---

## PHẦN 7: KIẾN TRÚC MÔ-ĐUN

Ứng dụng được cấu trúc thành các mô-đun chức năng độc lập.

#### Sơ đồ 5: Sơ đồ Kiến trúc các Mô-đun (Module Architecture Diagram)
![Sơ đồ 5: Sơ đồ Kiến trúc các Mô-đun](diagrams/module_relationship.svg)
*Sơ đồ 5: Sơ đồ phân rã kiến trúc của ứng dụng CRM, thể hiện các phân hệ chính (Authentication, User & Role, Lead, Customer, Opportunity, Task, Dashboard, Notification) và tương tác lưu trữ dữ liệu với Cơ sở dữ liệu MySQL Database.*

Hệ thống Enterprise CRM được xây dựng dưới dạng kiến trúc mô-đun tích hợp chặt chẽ, nơi các phân hệ tương tác với nhau và với tầng dữ liệu MySQL Database để hoàn thành luồng công việc CRM:
- **Authentication**: Đóng vai trò cổng bảo mật, xác thực thông tin đăng nhập của người dùng và phát hành token JWT.
- **User & Role Management**: Cung cấp thông tin phân quyền và vai trò (RBAC) để kiểm soát quyền truy cập của nhân viên.
- **Lead Management**: Xử lý thông tin lead, cho phép chuyển đổi lead thành khách hàng (Customer), cơ hội bán hàng (Opportunity) và tạo nhiệm vụ chăm sóc liên quan (Task) trong một giao dịch duy nhất.
- **Customer Management**: Lưu trữ thông tin khách hàng chính thức và liên kết với lịch sử tương tác, giao dịch, đóng vai trò tham chiếu cho cơ hội và nhiệm vụ.
- **Opportunity Management**: Theo dõi các thương vụ thông qua phễu bán hàng (pipeline) Kanban, tự động cập nhật xác suất thành công theo giai đoạn.
- **Task Management**: Giao việc, lên lịch hẹn và theo dõi tiến độ công việc chăm sóc khách hàng của sales rep.
- **Dashboard**: Đọc dữ liệu từ các phân hệ để tổng hợp và trực quan hóa các báo cáo chỉ số doanh số và hiệu suất.
- **Notification**: Gửi cảnh báo hệ thống thời gian thực và email thông báo tự động khi có sự kiện thay đổi từ lead, cơ hội hay nhiệm vụ.
- **MySQL Database**: Đảm bảo tính toàn vẹn dữ liệu (ACID) cho toàn bộ hoạt động lưu trữ của các mô-đun trên.


### 7.1 Mô-đun Authentication
- **Trách nhiệm**: Xác thực thông tin đăng nhập, tạo token JWT và xử lý xác thực token.
- **Logic nghiệp vụ**: Triển khai quy tắc khóa đăng nhập (`BR-001`), khóa tài khoản trong 15 phút sau 5 lần đăng nhập thất bại liên tiếp.
- **Các thành phần chính**: `AuthController`, `AuthService`, `JwtTokenProvider`, `JwtAuthenticationFilter`.
- **Các phụ thuộc**: `User & Role Management`.

### 7.2 Mô-đun User & Role Management
- **Trách nhiệm**: Quản lý tài khoản người dùng, vai trò hệ thống và ánh xạ quyền hạn.
- **Logic nghiệp vụ**: Giới hạn email của nhân viên phải sử dụng tên miền của công ty (`BR-002`, `@abctech.com`).
- **Các thành phần chính**: `UserController`, `UserServiceImpl`, `UserRepository`, `RoleRepository`.
- **Các phụ thuộc**: `Authentication`.

### 7.3 Mô-đun Customer Management
- **Trách nhiệm**: Quản lý hồ sơ khách hàng, liên kết công ty, danh sách liên hệ và đại diện bán hàng được phân công.
- **Logic nghiệp vụ**: Ngăn chặn các bản ghi trùng lặp về email và số điện thoại giữa các khách hàng đang hoạt động (`BR-003`).
- **Các thành phần chính**: `CustomerController`, `CustomerServiceImpl`, `CustomerRepository`.
- **Các phụ thuộc**: `User & Role Management`.

### 7.4 Mô-đun Lead Management
- **Trách nhiệm**: Quản lý các bản ghi khách hàng tiềm năng marketing (lead), thay đổi trạng thái và các hoạt động chuyển đổi.
- **Logic nghiệp vụ**: Chỉ cho phép chuyển đổi lead khi trạng thái được thiết lập là `QUALIFIED` (`BR-004`). Luồng công việc chuyển đổi chạy trong một khối giao dịch (transactional block) duy nhất (`BR-005`).
- **Các thành phần chính**: `LeadController`, `LeadServiceImpl`, `LeadRepository`.
- **Các phụ thuộc**: `Customer Management`, `Opportunity Management`, `Task Management`.

### 7.5 Mô-đun Opportunity Management
- **Trách nhiệm**: Theo dõi các thương vụ bán hàng, ước tính phễu bán hàng (pipeline) và theo dõi các trạng thái trên bảng Kanban.
- **Logic nghiệp vụ**: Tự động cập nhật xác suất thành công của thương vụ dựa trên giai đoạn phễu được chọn (`BR-006`). Ngăn chặn việc sửa đổi số tiền của các cơ hội đã chiến thắng (won opportunities) (`BR-007`).
- **Các thành phần chính**: `OpportunityController`, `OpportunityServiceImpl`, `OpportunityRepository`.
- **Các phụ thuộc**: `Customer Management`.

### 7.6 Mô-đun Task Management
- **Trách nhiệm**: Xử lý việc phân công nhiệm vụ và lời nhắc.
- **Logic nghiệp vụ**: Yêu cầu ngày hạn hoàn thành nhiệm vụ (due date) phải được thiết lập trong tương lai (`BR-008`). Giới hạn người được phân công nhiệm vụ chỉ được phép cập nhật trạng thái (`BR-009`).
- **Các thành phần chính**: `TaskController`, `TaskServiceImpl`, `TaskRepository`.
- **Các phụ thuộc**: `User & Role Management`, `Customer Management`.

### 7.7 Mô-đun Dashboard & Reports
- **Trách nhiệm**: Biên soạn các số liệu thống kê bán hàng và hiển thị các số liệu phễu bán hàng.
- **Logic nghiệp vụ**: Tạo các phân tích dựa trên bộ lọc ngày tháng.
- **Các thành phần chính**: `ReportController`, `ReportServiceImpl`.
- **Các phụ thuộc**: `Customer Management`, `Opportunity Management`.

### 7.8 Mô-đun Notification
- **Trách nhiệm**: Quản lý các cảnh báo hệ thống và các cập nhật qua email.
- **Logic nghiệp vụ**: Đánh dấu các cảnh báo là đã đọc và kích hoạt các cập nhật email.
- **Các thành phần chính**: `NotificationController`, `NotificationServiceImpl`, `MailConfig`.
- **Các phụ thuộc**: `User & Role Management`.

---

## PHẦN 8: LUỒNG DỮ LIỆU

Phần này ánh xạ các đường dẫn xử lý yêu cầu và dữ liệu.

#### Sơ đồ 5: Sơ đồ luồng xử lý yêu cầu
![Sơ đồ 5: Sơ đồ luồng xử lý yêu cầu](diagrams/request_processing_flow.svg)
*Sơ đồ 5: Sơ đồ quy trình công việc hiển thị định tuyến yêu cầu, kiểm tra xác thực, ranh giới giao dịch và xử lý ngoại lệ.*

### 8.1 Luồng yêu cầu của client
- Giao diện người dùng (UI) React gửi một yêu cầu Axios chứa một token Bearer.
- Yêu cầu đi qua chuỗi lọc Spring Security để xác thực JWT. Nếu token không hợp lệ, yêu cầu sẽ bị từ chối ngay lập tức.

### 8.2 Luồng xử lý nghiệp vụ
- `DispatcherServlet` định tuyến yêu cầu đã được cấp quyền đến REST Controller.
- Controller xác thực các tham số đầu vào (`@Valid`). Khi xác thực thất bại, một ngoại lệ `MethodArgumentNotValidException` sẽ được ném ra, trả về một phản hồi lỗi.
- Các phương thức dịch vụ (Service method) thực thi logic nghiệp vụ bên trong các khối giao dịch (`@Transactional`).

### 8.3 Luồng truy cập cơ sở dữ liệu
- Các dịch vụ (Service) tương tác với tầng repository.
- JPA và Hibernate truy xuất các thực thể (entity), quản lý các cập nhật và xử lý việc commit giao dịch vào MySQL.

### 8.4 Luồng phản hồi
- Các thực thể (entity) được ánh xạ tới các đối tượng DTO và được bọc trong các cấu trúc phản hồi API tiêu chuẩn (`ApiResponse<T>`).
- Controller trả về dữ liệu phản hồi dưới dạng một đối tượng JSON với các mã trạng thái HTTP phù hợp.

---

## PHẦN 9: XỬ LÝ NGOẠI LỆ

### 9.1 Xử lý ngoại lệ tập trung
Các ngoại lệ (exception) được quản lý toàn cục bởi một lớp tư vấn bộ điều khiển (controller advice class) có tên là `GlobalExceptionHandler` được chú thích bằng `@RestControllerAdvice`.

### 9.2 Xử lý các ngoại lệ cụ thể
- **Ngoại lệ xác thực (Validation Exception)**: Bắt các lỗi xác thực và trả về trạng thái `400 Bad Request` cùng với mã `ERR_VAL_001`.
- **Ngoại lệ nghiệp vụ (Business Exception)**: Bắt các ngoại lệ nghiệp vụ tùy chỉnh (ví dụ: thất bại trong việc chuyển đổi trạng thái) và trả về trạng thái `400 Bad Request` hoặc `422 Unprocessable Entity` cùng với một mã lỗi tương ứng (chẳng hạn như `ERR_LEAD_001`).
- **Ngoại lệ xác thực tài khoản (Authentication Exception)**: Bắt các lỗi xác minh token và trả về trạng thái `401 Unauthorized` cùng với mã `ERR_AUTH_003`.
- **Ngoại lệ phân quyền (Authorization Exception)**: Xử lý các lỗi từ chối truy cập và trả về trạng thái `403 Forbidden`.
- **Ngoại lệ cơ sở dữ liệu (Database Exception)**: Bắt các vi phạm toàn vẹn dữ liệu, trả về một mã lỗi cơ sở dữ liệu được tiêu chuẩn hóa là `ERR_DB_001`.

---

## PHẦN 10: GHI NHẬT KÝ (LOGGING)

### 10.1 Ghi nhật ký ứng dụng
- Đầu ra nhật ký (log) được xử lý bằng Logback.
- Các nhật ký thông tin tiêu chuẩn (yêu cầu REST và thời gian thực thi dịch vụ) được ghi nhận ở mức độ `INFO`.

### 10.2 Ghi nhật ký bảo mật
- Theo dõi các lượt đăng nhập thử, lỗi token và việc từ chối truy cập ở mức độ `WARN`.

### 10.3 Ghi nhật ký lỗi
- Tất cả các ngoại lệ không được bắt và lỗi giao dịch được ghi lại ở mức độ `ERROR`, bao gồm cả stack trace.

### 10.4 Ghi nhật ký kiểm toán (Audit Logging)
- Theo dõi các sửa đổi đối với các dữ liệu nghiệp vụ quan trọng (ví dụ: người dùng, lead, khách hàng) bằng cách sử dụng kiểm toán (auditing) Spring Data JPA.

---

## PHẦN 11: CẤU HÌNH HỆ THỐNG

### 11.1 Cấu trúc YAML (Tham chiếu application.yml)
```yaml
spring:
  datasource:
    url: jdbc:mysql://localhost:3306/enterprise_crm?useSSL=false&serverTimezone=UTC
    username: crm_admin
    password: Password123
    driver-class-name: com.mysql.cj.jdbc.Driver
  jpa:
    hibernate:
      ddl-auto: validate
    show-sql: false
    properties:
      hibernate:
        dialect: org.hibernate.dialect.MySQL8Dialect
        format_sql: true
  mail:
    host: smtp.gmail.com
    port: 587
    username: notification@abctech.com
    password: smtp-secret-password
    properties:
      mail:
        smtp:
          auth: true
          starttls:
            enable: true

jwt:
  secret: 9a67a86c6138402c983d95efc5df07d1cfc9f4d1eef8627b0c39f1c7c94d0e6f
  access-expiration: 86400000 # 24 Hours
  refresh-expiration: 604800000 # 7 Days

logging:
  level:
    root: INFO
    com.crm_project: DEBUG
  file:
    name: logs/crm-application.log
```

---

## PHẦN 12: HƯỚNG DẪN TRIỂN KHAI

### 12.1 Hướng dẫn cho Entity
- Kế thừa `BaseEntity.java` để phục vụ ghi nhật ký kiểm toán.
- Thiết lập chiến lược tải (fetch strategy) thành tải lười (`FetchType.LAZY`) trên tất cả các ánh xạ quan hệ.
- Triển khai xóa mềm sử dụng `@SQLDelete` và `@Where`.

### 12.2 Hướng dẫn cho Repository
- Kế thừa `JpaRepository<Entity, Long>`.
- Sử dụng các chú thích `@Query` tùy chỉnh với các câu lệnh `JOIN FETCH` để tối ưu hóa các truy vấn.

### 12.3 Hướng dẫn cho Service & ServiceImpl
- Khai báo các giao diện dịch vụ (Service interface), được triển khai bởi các lớp triển khai tương ứng (`ServiceImpl`) được chú thích bằng `@Service`.
- Áp dụng chú thích `@Transactional` cho các thao tác ghi và thiết lập các giao dịch chỉ đọc khi thích hợp: `@Transactional(readOnly = true)`.

### 12.4 Hướng dẫn cho DTO & Mapper
- Triển khai các DTO dưới dạng Java Record bất biến.
- Chuyển đổi qua lại giữa mô hình thực thể (entity model) và DTO sử dụng MapStruct.

### 12.5 Hướng dẫn cho Controller
- Các Controller chỉ được tập trung vào việc xác thực và định tuyến yêu cầu, ủy quyền tất cả việc thực thi logic nghiệp vụ cho các service.

### 12.6 Hướng dẫn cho Security & JWT
- Triển khai các cấu hình bảo mật không trạng thái (stateless).
- Các bộ lọc xác thực tùy chỉnh (custom authentication filter) phải chặn và xác thực các token Bearer trên các yêu cầu đến.
- Giới hạn quyền truy cập endpoint bằng cách sử dụng các chú thích bảo mật phương thức, ví dụ: `@PreAuthorize("hasAuthority('...')")`.
