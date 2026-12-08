# STUDENTAPP – QUẢN LÝ LỚP HỌC VÀ SINH VIÊN

## 1. Thông tin bài thực hành

- **Họ và tên:** Trần Quốc Huy
- **Lớp:** CĐ-CNTT18A
- **Trường:** Cao đẳng Kỹ thuật Công nghệ Nha Trang
- **Môn học:** React Native
- **Bài thực hành:** Bài 04 – Bài tập 03
- **Tên ứng dụng:** StudentApp
- **Công nghệ:** React Native, Expo Snack, SQLite

## 2. Link ứng dụng

- **Expo Snack:** https://snack.expo.dev/@huy228/studentapp?platform=android

## 3. Giới thiệu ứng dụng

StudentApp là ứng dụng quản lý lớp học và sinh viên được xây dựng bằng React Native kết hợp với thư viện `expo-sqlite`.

Ứng dụng giúp người dùng quản lý thông tin lớp học, sinh viên, tìm kiếm, lọc, sắp xếp và thống kê kết quả học tập.

Dữ liệu được lưu trữ bằng SQLite trên thiết bị.

## 4. Thiết kế cơ sở dữ liệu

Ứng dụng sử dụng hai bảng có quan hệ một – nhiều.

### Bảng classes

| Trường | Kiểu dữ liệu | Mô tả |
|---|---|---|
| id | INTEGER | Khóa chính |
| name | TEXT | Tên lớp học |

### Bảng students

| Trường | Kiểu dữ liệu | Mô tả |
|---|---|---|
| id | INTEGER | Khóa chính |
| class_id | INTEGER | Khóa ngoại liên kết lớp |
| code | TEXT | Mã sinh viên |
| fullname | TEXT | Họ và tên |
| email | TEXT | Email |
| phone | TEXT | Số điện thoại |
| score | REAL | Điểm số |

Quan hệ: Một lớp học có nhiều sinh viên. Mỗi sinh viên thuộc một lớp học.

## 5. Các chức năng chính

### 5.1. Quản lý lớp học
- Hiển thị danh sách lớp học.
- Thêm lớp học mới.
- Sửa thông tin lớp học.
- Xóa lớp học.

### 5.2. Quản lý sinh viên
- Hiển thị danh sách sinh viên.
- Thêm sinh viên mới.
- Sửa thông tin sinh viên.
- Xóa sinh viên.
- Xem thông tin chi tiết sinh viên.

### 5.3. Tìm kiếm và sắp xếp
- Tìm kiếm sinh viên theo mã.
- Tìm kiếm sinh viên theo họ tên.
- Lọc sinh viên theo lớp học.
- Sắp xếp theo họ tên.
- Sắp xếp theo điểm.

### 5.4. Thống kê
- Thống kê số lượng sinh viên của từng lớp.
- Tính điểm trung bình của từng lớp.
- Hiển thị tổng số lớp học.
- Hiển thị tổng số sinh viên.

### 5.5. Kiểm tra dữ liệu
- Không cho phép bỏ trống thông tin bắt buộc.
- Kiểm tra định dạng email.
- Kiểm tra điểm từ 0 đến 10.
- Không cho phép trùng mã sinh viên.
- Sử dụng truy vấn SQL có tham số để xử lý dữ liệu.

## 6. Cấu trúc thư mục

```text
Bt03/
│
├── README.md
│
├── images/
│   ├── 01-tong-quan.png
│   ├── 02-quan-ly-lop.png
│   ├── 03-danh-sach-sinh-vien.png
│   ├── 04-them-sinh-vien.png
│   ├── 05-sua-sinh-vien.png
│   ├── 06-tim-kiem-sinh-vien.png
│   ├── 07-loc-va-sap-xep.png
│   └── 08-thong-ke.png
│
└── source/
    ├── App.js
    │
    ├── database/
    │   └── database.js
    │
    └── components/
        ├── Header.js
        ├── StudentForm.js
        ├── StudentList.js
        ├── ClassManager.js
        └── Statistics.js
```

## 7. Các thành phần giao diện (Components)

| Component | Chức năng |
|---|---|
| Header.js | Hiển thị tiêu đề ứng dụng |
| StudentForm.js | Form thêm và sửa sinh viên |
| StudentList.js | Hiển thị danh sách sinh viên |
| ClassManager.js | Quản lý danh sách lớp học |
| Statistics.js | Hiển thị thống kê sinh viên |

### Module database.js

Module xử lý cơ sở dữ liệu riêng biệt với giao diện, thực hiện:
- Khởi tạo cơ sở dữ liệu SQLite.
- Tạo bảng classes và students.
- Thêm, sửa, xóa và truy vấn dữ liệu.
- Tìm kiếm và lọc sinh viên.
- Thống kê số lượng và điểm trung bình.

## 8. Hình ảnh minh chứng giao diện

### Ảnh 1: Màn hình tổng quan

![Tổng quan](images/01-tong-quan.png)

### Ảnh 2: Quản lý lớp học

![Quản lý lớp](images/02-quan-ly-lop.png)

### Ảnh 3: Danh sách sinh viên

![Danh sách sinh viên](images/03-danh-sach-sinh-vien.png)

### Ảnh 4: Thêm sinh viên

![Thêm sinh viên](images/04-them-sinh-vien.png)

### Ảnh 5: Sửa sinh viên

![Sửa sinh viên](images/05-sua-sinh-vien.png)

### Ảnh 6: Tìm kiếm sinh viên

![Tìm kiếm](images/06-tim-kiem-sinh-vien.png)

### Ảnh 7: Lọc và sắp xếp

![Lọc và sắp xếp](images/07-loc-va-sap-xep.png)

### Ảnh 8: Thống kê

![Thống kê](images/08-thong-ke.png)

## 9. Kiểm thử ứng dụng

Các nội dung kiểm thử:

- Tạo ít nhất 3 lớp học.
- Tạo ít nhất 20 sinh viên.
- Kiểm tra thêm, sửa và xóa lớp học.
- Kiểm tra thêm, sửa và xóa sinh viên.
- Kiểm tra tìm kiếm theo mã và họ tên.
- Kiểm tra lọc theo lớp học.
- Kiểm tra sắp xếp theo họ tên và điểm.
- Kiểm tra thống kê số lượng và điểm trung bình.
- Kiểm tra không cho phép trùng mã sinh viên.
- Thoát và mở lại ứng dụng để kiểm tra dữ liệu vẫn được lưu.

## 10. Kết luận

Qua bài thực hành, em đã xây dựng được ứng dụng StudentApp bằng React Native và Expo SQLite.

Ứng dụng đáp ứng các chức năng quản lý lớp học, quản lý sinh viên, tìm kiếm, lọc, sắp xếp và thống kê. Đồng thời, em đã thực hành cách thiết kế cơ sở dữ liệu SQLite, sử dụng truy vấn SQL có tham số và tách riêng module xử lý dữ liệu khỏi giao diện.

**Em xin cảm ơn thầy/cô đã hướng dẫn!**
