# ThiThử V-SAT Toán

Website luyện thi V-SAT Toán của Nguyễn Hữu Nhân. Trang chính mở trực tiếp phần đăng nhập, làm đề, luyện tập và video bài giảng.

## Sử dụng

- Học sinh: mở `./`.
- Quản trị viên: mở `./?quantri=1`, chọn tệp khóa quản trị trên máy.
- Chạy cục bộ bằng máy chủ HTTP tĩnh, ví dụ `python -m http.server 8080`.

## Cấu trúc

- `index.html`: toàn bộ ứng dụng V-SAT.
- `video-stream-sw.js`: hỗ trợ phát video.
- `.github/workflows/pages.yml`: đăng trang chính lên GitHub Pages.

## GitHub Pages

Website: https://nguyenhuunhan2022cth-debug.github.io/thi-thu-vsat/

Trong Settings → Pages, chọn nguồn GitHub Actions. Workflow triển khai khi cập nhật nhánh `main` hoặc chạy thủ công.

## Dữ liệu và quản trị

- Tệp khóa quản trị được giữ trên máy, không đưa vào repository.
- Khóa gửi kèm chưa được xác nhận đăng nhập thành công với bản HTML này. Cần dùng tệp khóa tương ứng với bản HTML đã xuất.
- Giữ cấu hình kho mã và video gốc tại `NguyenHuuNhan2009/Toanhoc`; chuyển nơi lưu trang web không tự sao chép dữ liệu học sinh hoặc video.
- Bài làm và lịch sử lưu theo trình duyệt và địa chỉ website, không tự chuyển từ địa chỉ cũ.
- Giữ thông tin tác giả, nguồn đề và giấy phép trong ứng dụng.
