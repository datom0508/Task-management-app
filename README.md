# Task Manager Web Application

## Giới thiệu
Đây là một ứng dụng web cơ bản dùng để **quản lý công việc cần làm** (To-Do List).  
Ứng dụng cho phép người dùng:

- Xem danh sách các task hiện có
- Thêm task mới với tiêu đề và ngày hết hạn
- Cập nhật thông tin task (title, status, due date)
- Xóa task đã hoàn thành
- Lọc task theo trạng thái (Doing / Done / All)

Ứng dụng được xây dựng bằng **.NET (C#)** cho backend và **ReactJS** cho frontend.  
Frontend sử dụng **Axios** để gọi API đến server.

---

## Công nghệ sử dụng
- Backend: .NET 9.0.306
- Frontend: ReactJS
- Gọi API: Axios
- Database: MySQL

---

## Cấu hình cơ sở dữ liệu
Bạn có thể chạy MySQL bằng **Docker** với thông tin cấu hình sau:

```text
server=localhost
port=3306
user=root
password=123456
database=taskmanagerdb
```
## Cách chạy ứng dụng
### Chạy server (.NET)
- Mở terminal tại thư mục server:
- dotnet run
Server sẽ chạy trên cổng mặc định (http://localhost:5273)
API sẽ được frontend gọi thông qua Axios.

### Chạy client (React)
- Mở terminal tại thư mục client:
- npm install
- npm run dev
Frontend sẽ chạy tại: http://localhost:5173

## Lưu ý
- Đảm bảo MySQL đã chạy và có database taskmanagerdb.
- Nếu thay đổi thông tin database, cập nhật connection string trong appsettings.json của server.
- 

