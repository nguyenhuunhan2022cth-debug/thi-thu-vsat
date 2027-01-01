# ThiThử V-SAT Toán

Website của **Nguyễn Hữu Nhân**, tập hợp phần luyện đề V-SAT, quản trị và 7 mô phỏng Toán học từ dự án đã cung cấp. Website tĩnh, không cần bước build.

## Các trang

- `index.html`: trang chính.
- `luyen-de-vsat/index.html`: đăng nhập học sinh, kho đề, luyện tập, bài làm và video bài giảng.
- `admin-vsat/index.html`: đăng nhập quản trị bằng tệp khóa JSON trên máy.
- `mo-phong/index.html`: Câu 2, Câu 6, Câu 10, Câu 20, cây cầu, rèm kính và Master Geometry 3D.
- `ban-doc-lap/`: 6 mô phỏng dưới dạng HTML độc lập.
- `tai-ve/`: các gói ZIP gốc đã cung cấp.
- `cong-cu/Mo-Quan-Tri.cmd`: trình mở quản trị gốc; cần bộ `ThiThu-QuanTri` riêng mà nó tham chiếu. Không cần chạy tệp này để dùng website.

## Chạy trên máy

Từ thư mục dự án, chạy `python -m http.server 8080`, rồi truy cập `http://localhost:8080/`. Có thể dùng bất kỳ máy chủ HTTP tĩnh nào khác. Master Geometry và service worker cần HTTP/HTTPS.

## Đưa lên GitHub Pages

1. Tạo repository `thi-thu-vsat` trong tài khoản GitHub của bạn.
2. Tải toàn bộ nội dung thư mục này lên nhánh `main` (giữ nguyên cấu trúc các thư mục).
3. Vào **Settings → Pages → Build and deployment → Source**, chọn **GitHub Actions**.
4. Workflow **Đăng website lên GitHub Pages** sẽ triển khai khi có commit trên `main`. Nếu cần, mở **Actions**, chọn workflow rồi **Run workflow**.

Địa chỉ dự kiến sau khi triển khai thành công: `https://nguyenhuunhan2022cth-debug.github.io/thi-thu-vsat/`. Đây là địa chỉ dự kiến, chưa phải xác nhận website đã được xuất bản.

## Dữ liệu và quản trị

- Tệp `Khoa-admin-*.json` không nằm trong bộ web và đã được thêm vào `.gitignore`. Khi đăng nhập quản trị, chọn tệp khóa trực tiếp từ máy của bạn.
- **Cần kiểm tra khóa quản trị:** tệp JSON gửi kèm có cùng mã website nhưng khóa ký công khai không khớp với bản HTML được cung cấp. Cần dùng tệp khóa tương ứng với bản HTML, hoặc cung cấp bộ HTML đã xuất cùng khóa mới; đăng nhập quản trị chưa được xác nhận.
- Dự án vẫn dùng kho mã và video đã được cấu hình sẵn tại `NguyenHuuNhan2009/Toanhoc`. Việc đăng bộ web lên tài khoản mới không sao chép kho mã, danh sách học sinh hoặc video sang tài khoản mới.
- Trang quản trị giữ cơ chế đồng bộ thủ công của bản gốc. Bộ chạy tự đồng bộ không có trong liên kết OneDrive đã cung cấp.
- Bài làm và lịch sử lưu theo trình duyệt và địa chỉ website; dữ liệu từ địa chỉ cũ không tự chuyển sang địa chỉ mới.
- Một số mô phỏng tải Three.js, KaTeX, Tailwind và Google Fonts từ Internet. Video bài giảng cũng cần kết nối mạng.

## Nguồn và giấy phép

Giữ nguyên thông tin người tạo, nguồn đề và giấy phép thư viện trong các tệp được cung cấp. Các gói ZIP trong `tai-ve/` là bản gốc; các trang dùng trên website nằm trong những thư mục tương ứng ở trên.
