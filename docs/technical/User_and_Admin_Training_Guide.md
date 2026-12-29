# TÀI LIỆU ĐÀO TẠO VÀ HƯỚNG DẪN SỬ DỤNG HỆ THỐNG ENTERPRISE CRM
## Khách hàng: Công ty TNHH ABC Technology

---

## PHẦN 1: HƯỚNG DẪN DÀNH CHO NHÂN VIÊN BÁN HÀNG & QUẢN LÝ (SALES & MANAGERS)

### 1.1 Đăng nhập & Quản lý Thông tin Cá nhân
1. Truy cập địa chỉ hệ thống CRM: `http://localhost` (hoặc domain Staging/Production).
2. Nhập **Email / Username** và **Mật khẩu** đã được cấp.
3. Thay đổi mật khẩu ban đầu và cập nhật Avatar trong trang **Thông tin cá nhân (Profile)**.

### 1.2 Quản lý Khách hàng & Tiếp nhận Lead
- **Khách hàng (Customers)**: Xem danh sách, tạo mới khách hàng doanh nghiệp, lọc theo phân loại (Doanh nghiệp, Cá nhân), xem bản đồ vị trí địa chỉ.
- **Tiếp nhận Lead (Leads)**: Tiếp nhận thông tin lead bán hàng mới, chuyển đổi Lead (Convert Lead) thành Khách hàng chính thức và Cơ hội bán hàng.

### 1.3 Quản lý Phễu bán hàng theo Bảng Kanban (Opportunities)
- Truy cập menu **Opportunities -> Kanban View**.
- Kéo thả các thẻ cơ hội qua từng bước phễu bán hàng: `Tạo mới -> Tiếp cận -> Đề xuất giá -> Thương lượng -> Thành công (Closed Won) / Thất bại (Closed Lost)`.

### 1.4 Xem Biểu đồ Dashboard & Báo cáo
- Truy cập **Dashboard** để xem các thẻ thống kê tổng số Khách hàng, Cơ hội, Doanh thu dự kiến.
- Biểu đồ phân bổ doanh số và báo cáo phân tích theo thời gian thực.

---

## PHẦN 2: HƯỚNG DẪN DÀNH CHO QUẢN TRỊ VIÊN HỆ THỐNG (IT ADMIN)

### 2.1 Quản lý Người dùng & Phân quyền Vai trò (RBAC)
1. **Thêm mới Người dùng (Users)**: Vào menu **System Admin -> Users -> Add User**. Nhập Họ tên, Email, Vai trò (`ROLE_ADMIN`, `ROLE_MANAGER`, `ROLE_SALES`) và Phòng ban.
2. **Quản lý Quyền (Roles & Permissions)**: Cấu hình ma trận quyền truy cập chi tiết cho từng nhóm vai trò trong menu **Roles**.

### 2.2 Quản lý Cấu hình Hệ thống & Dữ liệu Danh mục (Master Data)
- Khai báo phòng ban (`Departments`), danh mục báo giá (`Quotations`), hợp đồng (`Contracts`) và cấu hình lưu trữ tệp tin.
