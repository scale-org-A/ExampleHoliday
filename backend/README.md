# CRM Backend

## Mô tả

Hệ thống CRM (Customer Relationship Management) - Backend API

## Công nghệ sử dụng

- **Java 21**
- **Spring Boot 3.3.x**
- **Gradle 8.x**
- **Spring Security** (JWT Authentication)
- **Spring Data JPA** / **Hibernate**
- **MySQL 8.x**
- **MapStruct** (Object Mapping)
- **Lombok** (Boilerplate reduction)
- **OpenAPI / Swagger** (API Documentation)
- **Validation** (Bean Validation)

## Yêu cầu hệ thống

- JDK 21+
- MySQL 8.0+
- Gradle 8.x (hoặc sử dụng Gradle Wrapper đi kèm)

## Cấu hình

1. Tạo database MySQL:

```sql
CREATE DATABASE crm_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

2. Cập nhật file `src/main/resources/application-dev.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/crm_db?createDatabaseIfNotExist=true&useSSL=false&serverTimezone=Asia/Ho_Chi_Minh
spring.datasource.username=root
spring.datasource.password=your_password
```

## Chạy ứng dụng

```bash
# Development mode
./gradlew bootRun --args='--spring.profiles.active=dev'

# Build
./gradlew build

# Run tests
./gradlew test
```

## API Documentation

Sau khi chạy ứng dụng, truy cập:

- Swagger UI: http://localhost:8080/swagger-ui.html
- API Docs: http://localhost:8080/v3/api-docs

## Cấu trúc thư mục

```
src/main/java/com/abctech/crm/
├── config/          # Cấu hình ứng dụng (Swagger, CORS, Jackson, JPA, Async)
├── common/          # Base classes dùng chung
├── constant/        # Constants, Error codes, Message keys
├── util/            # Utility classes
├── exception/       # Exception handling
├── mapper/          # MapStruct config
├── validation/      # Custom validators
├── security/        # Spring Security, JWT
├── auth/            # Authentication module
├── user/            # User management module
├── role/            # Role management module
├── permission/      # Permission module
├── customer/        # Customer management module
├── lead/            # Lead management module
├── opportunity/     # Opportunity module
├── quotation/       # Quotation module
├── contract/        # Contract module
├── task/            # Task management module
├── activity/        # Activity tracking module
├── dashboard/       # Dashboard & analytics
├── notification/    # Notification module
├── report/          # Report module
├── upload/          # File upload module
└── audit/           # Audit logging module
```

## Profiles

| Profile | Mô tả |
|---------|-------|
| `dev`   | Development - MySQL local, show SQL, debug logs |
| `prod`  | Production - MySQL production, optimize performance |

## Tác giả

ABCTech Team
