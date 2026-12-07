# BÀI THỰC HÀNH 07 – GPSAPP

## 1. Thông tin sinh viên

- Họ và tên: Trần Quốc Huy
- Lớp: CD-CNTT18A
- Môn học: React Native
- Bài thực hành: Bt07
- Tên ứng dụng: GPSApp

## 2. Link ứng dụng Expo

- Expo Snack: https://snack.expo.dev/@huy228/gpsapp

## 3. Giới thiệu ứng dụng

GPSApp là ứng dụng theo dõi vị trí và quản lý hành trình được xây dựng bằng React Native và Expo.

Ứng dụng sử dụng GPS của thiết bị để lấy tọa độ hiện tại, theo dõi sự thay đổi vị trí, tính tổng quãng đường di chuyển và lưu lịch sử hành trình trên thiết bị.

## 4. Các chức năng chính

- Yêu cầu quyền truy cập vị trí.
- Hiển thị vĩ độ và kinh độ hiện tại.
- Hiển thị độ chính xác GPS.
- Hiển thị thời gian ghi nhận tọa độ.
- Bắt đầu hành trình.
- Kết thúc hành trình.
- Theo dõi vị trí khi ứng dụng đang hoạt động.
- Tính tổng quãng đường bằng công thức Haversine.
- Lưu lịch sử hành trình bằng AsyncStorage.
- Sao chép thông tin hành trình bằng Clipboard.
- Xóa lịch sử hành trình có xác nhận.
- Xử lý trường hợp người dùng từ chối quyền GPS.
- Tạm dừng theo dõi khi ứng dụng xuống Background và tiếp tục khi quay lại Foreground.

## 5. Các API sử dụng

| API | Chức năng |
|---|---|
| expo-location | Lấy và theo dõi vị trí GPS |
| AsyncStorage | Lưu lịch sử hành trình |
| AppState | Theo dõi trạng thái ứng dụng |
| Clipboard | Sao chép thông tin hành trình |
| Alert | Thông báo và xác nhận xóa |
| useState | Quản lý dữ liệu |
| useEffect | Xử lý vòng đời ứng dụng |

## 6. Cấu trúc thư mục

```text
Bt07/
├── App.js
├── Readme.md
└── components/
    ├── Header.js
    ├── LocationCard.js
    ├── TripControls.js
    ├── TripStats.js
    └── TripHistory.js
```

## 7. Mô tả các Component

- Header: Hiển thị tên ứng dụng GPSApp.
- LocationCard: Hiển thị tọa độ, độ chính xác và thời gian ghi nhận.
- TripControls: Điều khiển bắt đầu và kết thúc hành trình.
- TripStats: Hiển thị quãng đường và thời gian di chuyển.
- TripHistory: Hiển thị lịch sử, sao chép và xóa hành trình.

## 8. Hình ảnh minh chứng

Lưu hình ảnh thực tế vào thư mục images:

- home.png: Giao diện chính.
- location.png: Thông tin vị trí GPS.
- tracking.png: Giao diện đang theo dõi hành trình.
- history.png: Lịch sử hành trình.

## 9. Hướng dẫn chạy ứng dụng

1. Mở dự án trên Expo Snack.
2. Cài đặt các Dependencies.
3. Tạo App.js và thư mục components.
4. Sao chép mã nguồn vào đúng file.
5. Chạy ứng dụng trên thiết bị có GPS.
6. Cấp quyền truy cập vị trí.
7. Nhấn Bắt đầu hành trình để theo dõi.
8. Nhấn Kết thúc hành trình để lưu lịch sử.

## 10. Kết luận

GPSApp giúp người dùng theo dõi vị trí hiện tại và quản lý hành trình di chuyển. Ứng dụng áp dụng các API của Expo và React Native để lấy dữ liệu GPS, tính quãng đường và lưu trữ lịch sử trên thiết bị.
