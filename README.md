# Mừng lễ vu quy của Kiều Linh và Anh Trung

[Đọc lời chúc](https://loi-chuc-vu-quy.hen-keo.workers.dev/) · [Tải mã QR](assets/qr-loi-chuc.png) · 28.12.2026

Chạm vào phong thư hoặc chọn **Mở lời chúc** để đọc thư và nghe nhạc. Nút nốt nhạc ở góc trên bên phải dùng để bật hoặc tắt nhạc. Chọn **Gấp thiệp** hoặc nhấn Esc để xem lại bìa.

## Chạy và chỉnh sửa

Trang dùng HTML, CSS và JavaScript thuần. Chạy `python3 -m http.server 8000 --bind 127.0.0.1` tại thư mục dự án và mở [bản xem thử](http://127.0.0.1:8000/).

- Sửa tên, ngày, nội dung và thông tin xem trước trong [index.html](index.html).
- [style.css](style.css) định dạng thiệp cho điện thoại và máy tính. [card.js](card.js) điều khiển chuyển cảnh, trái tim và nhạc nền.
- [assets/thiep.jpg](assets/thiep.jpg) là ảnh tĩnh khi chia sẻ đường dẫn. Nếu đổi tên hoặc ngày, hãy cập nhật cả ảnh này.

## Xuất bản

GitHub Pages xuất bản từ thư mục gốc của nhánh `main`. Cloudflare Worker phục vụ thiệp và các tệp tĩnh từ bản Pages đã xuất bản. Người nhận ở nguyên tên miền của thiệp khi mở thư và nghe nhạc.

Khi sửa nội dung, đẩy thay đổi lên `main` và kiểm tra bản triển khai Pages trong mục Actions. Nếu sửa chính Worker hoặc cấu hình của nó, chạy thêm `npx wrangler deploy` bằng tài khoản Cloudflare quản lý tên miền. Khi đổi tên miền, cập nhật cả địa chỉ chuẩn, thông tin Open Graph trong `index.html` và mã QR.

## Hình ảnh và âm thanh

Tranh phong thư và hoa hồng được tạo riêng cho thiệp bằng ImageGen. Bản piano *Ngày con vu quy* sử dụng [mẫu âm thanh Salamander Grand Piano của Alexander Holm](https://github.com/Tonejs/audio/tree/master/salamander) theo [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). Thông tin về các chỉnh sửa và phông chữ có trong [assets/credits.txt](assets/credits.txt).
