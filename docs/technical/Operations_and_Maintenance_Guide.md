# TÀI LIỆU VẬN HÀNH, BẢO TRÌ VÀ BÀN GIAO HỆ THỐNG ENTERPRISE CRM
## Khách hàng: Công ty TNHH ABC Technology

---

## 1. KHỞI CHẠY VÀ VẬN HÀNH HỆ THỐNG (OPERATIONS)

### 1.1 Khởi chạy bằng Docker Compose
```bash
# Di chuyển vào thư mục gốc dự án
cd "Example project"

# Khởi chạy toàn bộ hệ thống (MySQL + Spring Boot Backend + React Frontend)
docker-compose up -d --build

# Kiểm tra trạng thái các container
docker-compose ps
```

### 1.2 Cấu hình Môi trường Production
- **Backend API URL**: `http://localhost:8080/api`
- **Database**: MySQL 8.0 (Port 3306)
- **Log System**: Logback logs ghi tại `/app/logs/crm-application.log`

---

## 2. QUY TRÌNH SAO LƯU VÀ KHÔI PHỤC DỮ LIỆU (BACKUP & RECOVERY)

### 2.1 Sao lưu CSDL MySQL định kỳ
```bash
docker exec crm-mysql mysqldump -u root -proot crm_db > crm_backup_$(date +%Y%m%d).sql
```

### 2.2 Khôi phục CSDL
```bash
docker exec -i crm-mysql mysql -u root -proot crm_db < crm_backup_YYYYMMDD.sql
```

---

## 3. KHẮC PHỤC SỰ CỐ THƯỜNG GẶP (TROUBLESHOOTING)
- **Lỗi không kết nối được Database**: Kiểm tra dịch vụ `crm-mysql` bằng `docker-compose logs mysql`.
- **Lỗi Token JWT hết hạn**: Người dùng thực hiện đăng nhập lại để nhận Token mới.
- **Lỗi Upload tệp tin**: Kiểm tra dung lượng và quyền ghi trên thư mục `backend/uploads/`.
