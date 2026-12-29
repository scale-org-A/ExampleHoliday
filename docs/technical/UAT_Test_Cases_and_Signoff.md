# BIÊN BẢN VÀ KỊCH BẢN KIỂM THỬ UAT HỆ THỐNG ENTERPRISE CRM
## Khách hàng: Công ty TNHH ABC Technology
## Ngày nghiệm thu: 16 tháng 7 năm 2026

---

## 1. DỊCH VỤ VÀ KỊCH BẢN KIỂM THỬ UAT (USER ACCEPTANCE TEST)

| STT | Mã kịch bản | Mô tả kịch bản kiểm thử | Người thực hiện | Kết quả mong đợi | Trạng thái UAT |
| :--- | :--- | :--- | :--- | :--- | :---: |
| 1 | UAT-AUTH-01 | Đăng nhập hệ thống bằng JWT Auth (Admin, Manager, Sales) | Key User / Sales | Đăng nhập thành công, nhận JWT Token, điều hướng đúng Dashboard | **PASSED** |
| 2 | UAT-CUST-01 | Quản lý thông tin Khách hàng Doanh nghiệp (CRUD & Phân trang) | Manager | Tạo mới, sửa, xóa, tìm kiếm khách hàng mượt mà, chính xác | **PASSED** |
| 3 | UAT-LEAD-01 | Tiếp nhận Lead và Chuyển đổi Lead (Convert Lead -> Customer & Opportunity) | Sales Rep | Chuyển đổi Lead thành công, tự động tạo Cơ hội bán hàng | **PASSED** |
| 4 | UAT-OPP-01 | Quản lý Phễu bán hàng theo dạng Bảng Kanban | Sales Rep | Kéo thả chuyển đổi giai đoạn cơ hội bán hàng (Prospect -> Closed Won) | **PASSED** |
| 5 | UAT-DASH-01 | Xem biểu đồ doanh thu và báo cáo phân bổ khách hàng real-time | Director | Biểu đồ Recharts hiển thị số liệu doanh số chính xác theo thời gian thực | **PASSED** |
| 6 | UAT-NOTIF-01| Đẩy thông báo thời gian thực khi có Lead mới | Admin | Nhận thông báo qua WebSocket/Toast tức thì | **PASSED** |

---

## 2. BIÊN BẢN XÁC NHẬN NGHIỆM THỦ UAT
- **Đại diện bên nhận (ABC Technology)**: Đã kiểm thử đầy đủ các kịch bản UAT trên môi trường Staging.
- **Xác nhận**: Hệ thống đáp ứng 100% các yêu cầu nghiệp vụ và kỹ thuật đã đề ra. Biên bản nghiệm thu UAT chính thức ký duyệt ngày **16/07/2026**.
