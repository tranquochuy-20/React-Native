# BÀI 04 - BT01: SettingsApp

## 1. Thông tin sinh viên

- Họ và tên: TRẦN QUỐC HUY
- Lớp: CĐ-CNTT18A
- Trường: Cao đẳng Kỹ thuật Công nghệ Nha Trang
- Môn học: React Native

## 2. Giới thiệu ứng dụng

SettingsApp là ứng dụng cài đặt thông tin cá nhân được xây dựng bằng React Native trên nền tảng Expo Snack.

Ứng dụng cho phép người dùng thay đổi thông tin cá nhân, tùy chỉnh giao diện, quản lý thông báo và lưu cấu hình bằng AsyncStorage.

## 3. Công cụ và thư viện sử dụng

- Expo Snack: Xây dựng và chạy ứng dụng trực tuyến.
- React Native: Xây dựng giao diện ứng dụng.
- React Native Paper: Hỗ trợ thiết kế giao diện.
- Expo Vector Icons: Sử dụng biểu tượng.
- AsyncStorage: Lưu trữ và khôi phục dữ liệu.
- React Hooks: useState, useEffect.

## 4. Các bước thực hiện trên Expo Snack

### Bước 1: Tạo dự án

- Truy cập https://snack.expo.dev/
- Đăng nhập tài khoản Expo.
- Tạo dự án Snack mới.
- Đặt tên ứng dụng là SettingsApp.

### Bước 2: Cài đặt thư viện

Mở mục Dependencies và thêm các thư viện:

```json
{
  "dependencies": {
    "react-native-paper": "4.9.2",
    "@expo/vector-icons": "^15.0.2",
    "@react-native-async-storage/async-storage": "latest"
  }
}
```

### Bước 3: Tạo các tập tin

Tạo cấu trúc tập tin:

```text
SettingsApp/
├── App.js
└── components/
    └── SettingRow.js
```

### Bước 4: Xây dựng giao diện

- Tạo giao diện cài đặt thông tin cá nhân.
- Nhập họ tên và email.
- Lựa chọn ngôn ngữ.
- Điều chỉnh kích thước chữ.
- Chuyển đổi giao diện sáng và tối.
- Sử dụng Switch để bật/tắt thông báo.
- Tạo nút khôi phục cài đặt mặc định.

### Bước 5: Lưu và khôi phục dữ liệu

Sử dụng thư viện AsyncStorage để:

- Lưu thông tin cá nhân.
- Lưu ngôn ngữ và kích thước chữ.
- Lưu trạng thái giao diện sáng/tối.
- Lưu trạng thái thông báo.
- Tự động đọc lại dữ liệu khi mở ứng dụng.

### Bước 6: Kiểm thử ứng dụng

- Thay đổi họ tên và email.
- Chuyển đổi giao diện sáng/tối.
- Thay đổi ngôn ngữ và cỡ chữ.
- Bật/tắt thông báo.
- Đóng ứng dụng và mở lại để kiểm tra dữ liệu.
- Nhấn nút khôi phục và kiểm tra hộp thoại xác nhận.

### Bước 7: Lưu và chia sẻ ứng dụng

- Nhấn Save trên Expo Snack.
- Đặt tên dự án SettingsApp.
- Chọn Share để lấy đường dẫn ứng dụng.
- Sao chép link Expo và đưa vào README.

## 5. Link ứng dụng Expo Snack

**Tên ứng dụng:** SettingsApp

**Link Expo Snack:** 

https://snack.expo.dev/@huy228/settingsapp

## 6. Hình ảnh minh chứng

Lưu ảnh chụp màn hình ứng dụng vào thư mục `images`.

| STT | Tên hình ảnh | Nội dung |
|---|---|---|
| 1 | 01-giao-dien-sang.png | Giao diện sáng |
| 2 | 02-giao-dien-toi.png | Giao diện tối |
| 3 | 03-thong-tin-ca-nhan.png | Họ tên và email |
| 4 | 04-ngon-ngu.png | Chọn ngôn ngữ |
| 5 | 05-co-chu.png | Thay đổi kích thước chữ |
| 6 | 06-thong-bao.png | Bật/tắt thông báo |
| 7 | 07-xac-nhan.png | Hộp thoại xác nhận |

## 7. Kết quả đạt được

Ứng dụng SettingsApp hoàn thành các chức năng:

- Quản lý thông tin cá nhân.
- Thay đổi ngôn ngữ và kích thước chữ.
- Chuyển đổi giao diện sáng/tối.
- Bật/tắt thông báo bằng Switch.
- Lưu cấu hình bằng AsyncStorage.
- Tự động khôi phục dữ liệu khi mở lại ứng dụng.
- Khôi phục cài đặt mặc định có xác nhận.

## 8. Kết luận

Qua bài thực hành, em đã biết cách xây dựng ứng dụng React Native bằng Expo Snack, sử dụng các component, React Hooks và AsyncStorage để quản lý và lưu trữ cài đặt cá nhân.

Ứng dụng có giao diện dễ sử dụng và đáp ứng các yêu cầu của bài thực hành.
