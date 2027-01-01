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
- Khóa gốc đã được ghép lại đúng với khóa công khai trong web và đã kiểm tra đăng nhập quản trị, mở đủ 11 phần dữ liệu đề.
- Danh sách mã đã mã hóa nằm tại `vsat-codes/registry.txt` trên nhánh `main` của repository này. Giữ nguyên bản mã, danh sách học sinh và mã đã hủy khi chuyển sang kho mới.
- Khi cấp hoặc hủy mã, dùng hướng dẫn đồng bộ thủ công trong web để lưu bản đã ký lên GitHub. Tệp mở quản trị chỉ mở trang web.
- Video giữ nguồn gốc tại `NguyenHuuNhan2009/Toanhoc`.
- Bài làm và lịch sử lưu theo trình duyệt và địa chỉ website, không tự chuyển từ địa chỉ cũ.
- Giữ thông tin tác giả, nguồn đề và giấy phép trong ứng dụng.
