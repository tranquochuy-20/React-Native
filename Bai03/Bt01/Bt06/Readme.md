# BÀI THỰC HÀNH 06 – OFFLINENOTEAPP

## 1. Thông tin sinh viên

- Họ và tên: Trần Quốc Huy
- Lớp: CD-CNTT18A
- Môn học: React Native
- Bài thực hành: Bt06
- Tên ứng dụng: OfflineNoteApp

## 2. Link ứng dụng Expo

- Expo Snack: https://snack.expo.dev/@huy228/offlinenoteapp
## 3. Giới thiệu ứng dụng

OfflineNoteApp là ứng dụng quản lý ghi chú ngoại tuyến được xây dựng bằng React Native và Expo.

Ứng dụng cho phép người dùng tạo, chỉnh sửa, xóa, tìm kiếm, phân loại và đánh dấu ghi chú quan trọng. Dữ liệu được lưu trữ bằng AsyncStorage, giúp ghi chú không bị mất khi đóng ứng dụng.

## 4. Các chức năng chính

- Thêm ghi chú mới.
- Chỉnh sửa ghi chú.
- Xóa ghi chú có hộp thoại xác nhận.
- Tìm kiếm ghi chú.
- Phân loại ghi chú: Cá nhân, Học tập, Công việc.
- Đánh dấu ghi chú quan trọng.
- Vuốt sang trái để xóa ghi chú.
- Vuốt sang phải để đánh dấu quan trọng.
- Tự động lưu bản nháp khi chuyển ứng dụng xuống Background.
- Khôi phục bản nháp khi mở lại ứng dụng.
- Lưu dữ liệu lâu dài bằng AsyncStorage.
- Sao chép nội dung ghi chú.
- Dán nội dung từ Clipboard.
- Ẩn bàn phím khi cần thiết.

## 5. Các API sử dụng

| API | Chức năng |
|---|---|
| AsyncStorage | Lưu và khôi phục dữ liệu |
| AppState | Theo dõi trạng thái ứng dụng |
| Clipboard | Sao chép và dán nội dung |
| Keyboard | Điều khiển bàn phím |
| PanResponder | Xử lý thao tác vuốt |
| Alert | Hiển thị hộp thoại xác nhận |
| useState | Quản lý trạng thái |
| useEffect | Xử lý vòng đời và tự động lưu |

## 6. Cấu trúc thư mục

```text
Bt06/
├── App.js
├── Readme.md
└── components/
    ├── Header.js
    ├── SearchBar.js
    ├── CategoryFilter.js
    ├── NoteCard.js
    ├── NoteList.js
    ├── NoteEditor.js
    └── EmptyState.js
```

## 7. Mô tả các Component

- Header: Hiển thị tiêu đề và tổng số ghi chú.
- SearchBar: Tìm kiếm ghi chú.
- CategoryFilter: Lọc ghi chú theo danh mục.
- NoteCard: Hiển thị thông tin từng ghi chú và thao tác vuốt.
- NoteList: Hiển thị danh sách ghi chú.
- NoteEditor: Thêm và chỉnh sửa ghi chú.
- EmptyState: Hiển thị thông báo khi chưa có ghi chú.

## 8. Hình ảnh minh chứng

Các hình ảnh được lưu trong thư mục images:

- home.png: Giao diện trang chủ.
- editor.png: Giao diện thêm và sửa ghi chú.
- important.png: Giao diện ghi chú quan trọng.
- search.png: Giao diện tìm kiếm ghi chú.

## 9. Hướng dẫn chạy ứng dụng

1. Mở dự án trên Expo Snack.
2. Cài đặt các Dependencies cần thiết.
3. Tạo các file và thư mục theo cấu trúc dự án.
4. Sao chép mã nguồn vào đúng file.
5. Chạy ứng dụng bằng Expo.
6. Kiểm tra các chức năng thêm, sửa, xóa và lưu ghi chú.

## 10. Kết luận

Ứng dụng OfflineNoteApp đã xây dựng các chức năng quản lý ghi chú ngoại tuyến, sử dụng AsyncStorage để lưu trữ dữ liệu và các API của React Native để xử lý thao tác người dùng.

Ứng dụng giúp người dùng quản lý ghi chú thuận tiện, dễ sử dụng và có thể khôi phục dữ liệu sau khi mở lại.
