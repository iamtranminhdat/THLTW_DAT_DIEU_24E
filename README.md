# Cơm Gia Đình — THLTW_DAT_DIEU_24E

Website bán món ăn gia đình, gồm giao diện khách hàng viết bằng Next.js và API/quản trị viết bằng Laravel. Dự án có quản lý sản phẩm, danh mục, thương hiệu, đơn hàng, giỏ hàng, tài khoản, bài viết, đánh giá và mã khuyến mãi.

## Công nghệ

- Backend: PHP 8.3+, Laravel 13, Sanctum
- Frontend: Node.js, Next.js 16, React 19
- Cơ sở dữ liệu: MySQL/MariaDB
- Thanh toán MoMo: chế độ mô phỏng (mock) mặc định

## Yêu cầu cài đặt

Cài PHP 8.3 trở lên (bật extension `pdo_mysql`, `mbstring`, `openssl`, `fileinfo`), Composer, Node.js/npm và MySQL/MariaDB. Với Laragon, khởi động MySQL rồi mở Terminal tại thư mục dự án.

## Cài đặt và chạy ứng dụng

### 1. Tạo cơ sở dữ liệu

Tạo database tên `thltw_dat_dieu_24e` với charset `utf8mb4` trong phpMyAdmin hoặc MySQL. Nếu dùng tài khoản MySQL mặc định của Laragon, thông tin thường là user `root`, mật khẩu để trống; hãy thay đổi nếu máy của bạn đặt thông tin khác.

### 2. Cấu hình và khởi tạo backend

```bash
cd backend
composer install
```

Sao chép `backend/.env.example` thành `backend/.env`, sau đó chỉnh các giá trị sau:

```dotenv
APP_NAME="Cơm Gia Đình"
APP_URL=http://localhost:8000
FRONTEND_URL=http://localhost:3000

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=thltw_dat_dieu_24e
DB_USERNAME=root
DB_PASSWORD=

ADMIN_NAME="Quản trị viên"
ADMIN_EMAIL=admin@comgiadinh.vn
ADMIN_USERNAME=admin
ADMIN_PASSWORD=12345
```

Tạo khóa ứng dụng, tạo bảng theo migrations và nạp tài khoản quản trị:

```bash
php artisan key:generate
php artisan migrate --seed
```

`ADMIN_PASSWORD=12345` là mật khẩu demo theo thông tin bàn giao. Có thể đổi mật khẩu này trong `.env` trước khi chạy seed. Lệnh seed cũng tạo tài khoản mẫu `test@example.com`.

### 3. Cấu hình email xác nhận thanh toán (không bắt buộc)

Nếu muốn email xác nhận thanh toán được gửi đến hộp thư thật, cấu hình SMTP Gmail trong `backend/.env`. Các dòng `MAIL_USERNAME`, `MAIL_PASSWORD`, `MAIL_FROM_ADDRESS` tương ứng với mục email, mật khẩu ứng dụng Google 16 ký tự và địa chỉ gửi:

```dotenv
MAIL_MAILER=smtp
MAIL_SCHEME=tls
MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
MAIL_USERNAME=your-email@gmail.com
MAIL_PASSWORD=your-16-character-google-app-password
MAIL_FROM_ADDRESS=your-email@gmail.com
MAIL_FROM_NAME="Cơm Gia Đình"
```

Mật khẩu ứng dụng được tạo trong tài khoản Google sau khi bật xác minh 2 bước. Không dùng mật khẩu đăng nhập Google thông thường và không chia sẻ/đưa các giá trị bí mật trong `.env` lên Git. Khi sửa cấu hình, chạy:

```bash
php artisan config:clear
```

Nếu bỏ qua bước SMTP, ứng dụng giữ cấu hình mặc định `MAIL_MAILER=log`; email không được gửi ra ngoài.

### 4. Cài đặt và chạy frontend

Mở Terminal thứ hai tại thư mục gốc dự án:

```bash
cd frontend
npm install
```

Tạo `frontend/.env.local` với URL API backend:

```dotenv
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

### 5. Khởi chạy

Trong Terminal backend (thư mục `backend`):

```bash
php artisan serve
```

Trong Terminal frontend (thư mục `frontend`):

```bash
npm run dev
```

Mở giao diện tại [http://localhost:3000](http://localhost:3000). API Laravel chạy tại [http://localhost:8000](http://localhost:8000); có thể kiểm tra nhanh bằng `http://localhost:8000/api/ping`.

## File SQL

Bản dump MySQL có tại [`docs/thltw_dat_dieu_24e.sql`](docs/thltw_dat_dieu_24e.sql). Import file này vào database `thltw_dat_dieu_24e` bằng phpMyAdmin (chọn database → **Import**) hoặc dòng lệnh:

```bash
mysql -u root -p thltw_dat_dieu_24e < docs/thltw_dat_dieu_24e.sql
```

Nếu dùng bản SQL đã import, cấu hình `.env` trỏ tới đúng database và chạy `php artisan migrate --seed` để áp dụng các migration mới hơn và tạo/cập nhật admin từ cấu hình `ADMIN_*`. Nếu database báo migration hoặc schema đã tồn tại, hãy dùng database trống cho một trong hai cách khởi tạo: migrations (khuyến nghị cho cài mới) hoặc import SQL; không import đè lên database đang có dữ liệu.

## Tài khoản

- **Khách hàng:** đăng ký tài khoản trên website; email do người dùng nhập và mật khẩu do người dùng tự đặt.
- **Quản trị viên demo:** `admin@comgiadinh.vn` / `12345`. Tài khoản được tạo/cập nhật bằng `php artisan db:seed` khi `ADMIN_EMAIL` và `ADMIN_PASSWORD` đã được cấu hình trong `backend/.env`.

## Thanh toán MoMo demo

Mặc định `MOMO_MODE=mock` trong `backend/.env`; đây là luồng mô phỏng thanh toán để trình diễn, không phải giao dịch MoMo thật. Chọn MoMo khi đặt đơn để đi qua trang thanh toán demo. Muốn kết nối môi trường thử nghiệm MoMo, cần thiết lập `MOMO_MODE`, `MOMO_PARTNER_CODE`, `MOMO_ACCESS_KEY`, `MOMO_SECRET_KEY` và endpoint theo thông tin sandbox được cấp. Không đưa khóa thật lên Git.

## Mã khuyến mãi

Đăng nhập bằng tài khoản quản trị, vào **Quản trị → Mã khuyến mãi** để tạo mã và gán cho khách hàng. Khách đăng nhập bằng tài khoản được nhận mã, áp mã trong giỏ hàng/luồng thanh toán; mã phải còn hạn và chưa được sử dụng.

## Một số lệnh hữu ích

Chạy các lệnh backend trong `backend/`:

```bash
php artisan migrate:status
php artisan db:seed
php artisan config:clear
```

Chạy kiểm tra backend bằng `php artisan test`; kiểm tra lint frontend bằng `npm run lint` trong `frontend/`.
