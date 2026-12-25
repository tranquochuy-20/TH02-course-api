# TH02 - Ứng dụng danh sách học liệu REST API

## 1. Giới thiệu

Ứng dụng được xây dựng bằng React Native, Expo và JavaScript, sử dụng REST API JSONPlaceholder để lấy và hiển thị danh sách bài viết.

## 2. Chức năng

- Gọi REST API bằng fetch.
- Hiển thị danh sách bài viết.
- Hiển thị trạng thái Loading khi tải dữ liệu.
- Xử lý lỗi khi không thể kết nối API.
- Tìm kiếm theo tiêu đề (title).
- Tìm kiếm theo nội dung (body).
- Hiển thị thông báo khi không tìm thấy kết quả.
- Có nút Retry để tải lại dữ liệu khi xảy ra lỗi.
- Có chức năng tải lại danh sách dữ liệu.

## 3. Các thành phần

1. App.js: Màn hình chính của ứng dụng.
2. coursesApi.js: Gọi REST API và xử lý dữ liệu.
3. CourseCard.js: Component hiển thị thông tin từng bài viết.

## 4. Cấu trúc thư mục

```text
TH02/
├── App.js
├── app.json
├── index.js
├── package.json
├── README.md
└── src/
    ├── api/
    │   └── coursesApi.js
    └── components/
        └── CourseCard.js
```

## 5. Công nghệ

- React Native
- Expo
- JavaScript
- REST API
- JSONPlaceholder
- Fetch API
- useState
- useEffect
- FlatList

## 6. Cài đặt và chạy

Cài đặt thư viện:

```bash
npm install
```

Chạy ứng dụng:

```bash
npx expo start
```

Để chạy trên trình duyệt:

```bash
npx expo start --web
```

## 7. Kiểm thử

- Gọi REST API và hiển thị dữ liệu: PASS
- Hiển thị danh sách bài viết: PASS
- Hiển thị Loading: PASS
- Xử lý lỗi API: PASS
- Tìm kiếm theo title: PASS
- Tìm kiếm theo body: PASS
- Kiểm tra không có kết quả: PASS
- Nút Retry: PASS
- Tải lại dữ liệu: PASS
- Kiểm tra giao diện điện thoại: PASS

## 8. Ảnh minh chứng

Các ảnh minh chứng được lưu trong thư mục images.

## 9. Tác giả

Trần Quốc Huy

## 10. GitHub
https://github.com/tranquochuy-20/TH02-course-api

## 11. Ghi chú quá trình thực hành với PLAI

Đã sử dụng AI hỗ trợ tìm hiểu React Native, cách gọi REST API bằng fetch, xử lý dữ liệu bất đồng bộ với async/await, quản lý trạng thái bằng useState và useEffect, hiển thị danh sách bằng FlatList, xử lý Loading, Error, tìm kiếm và Retry. Sau khi nhận hướng dẫn, tự chỉnh sửa mã nguồn và chạy kiểm thử ứng dụng.
