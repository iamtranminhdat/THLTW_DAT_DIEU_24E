# Đồ án: Website Cơm Gia Đình (Laravel)

## 1. Chuẩn bị phần mềm

Cần cài sẵn các phần mềm sau:

- **XAMPP** (hoặc Laragon): cung cấp PHP và MySQL (database). Tải tại https://www.apachefriends.org
- **Composer**: cài thư viện PHP cho Laravel. Tải tại https://getcomposer.org
- **Node.js** (bản LTS): biên dịch giao diện (CSS/JS). Tải tại https://nodejs.org
- **Git** (không bắt buộc): tải dự án từ GitHub bằng lệnh. Tải tại https://git-scm.com
- **Trình duyệt** (Chrome/Edge): xem website.
- **Phần mềm giải nén** (WinRAR/7-Zip): giải nén file `.env` được nén lại. Tải tại https://www.7-zip.org


## 2. Cài đặt dự án

### Bước 2.0 – Tải dự án từ GitHub về máy

Chọn **một trong hai cách**:

**Cách 1 – Tải file ZIP (dễ nhất, không cần cài Git)**
1. Mở đường link GitHub của đồ án: https://github.com/iamtranminhdat/THLTW_DAT_DIEU_24E
2. Bấm nút xanh **Code**, rồi chọn **Download ZIP**.
3. Giải nén file ZIP vừa tải ra một thư mục (ví dụ `D:\DoAn`). Nên đặt ở nơi **đường dẫn ngắn, không có dấu tiếng Việt**.

**Cách 2 – Dùng Git**
```bash
git clone https://github.com/iamtranminhdat/THLTW_DAT_DIEU_24E.git
cd THLTW_DAT_DIEU_24E
```

### Bước 2.0b – Giải nén file `.env` và đặt vào dự án

Vì file cấu hình `.env` chứa thông tin riêng (mật khẩu database, email…) nên **không được đưa lên GitHub**, mà được **nén lại và gửi riêng** (ví dụ `env.zip`).

1. Giải nén file nén chứa `.env` (nếu có mật khẩu giải nén thì nhập đúng mật khẩu).
2. Bên trong sẽ có một file tên **`_env`** hoặc **`.env`**.
3. **Copy file đó vào thư mục gốc của dự án** (cùng cấp với các file `artisan`, `composer.json`, `package.json`).
4. Nếu tên file là `_env` thì **đổi tên thành `.env`** (xem Bước 2.3 bên dưới).

> Windows có thể ẩn các file bắt đầu bằng dấu chấm. Trong File Explorer, vào **View > Show > Hidden items** để thấy file `.env`.
>
> **Không** tải file `.env` lên GitHub vì chứa mật khẩu và khóa bí mật.

Sau khi đã có dự án và file `.env`, mở **Terminal / Command Prompt** tại thư mục dự án (chuột phải vào thư mục, chọn *Open in Terminal*), rồi chạy lần lượt:

### Bước 2.1 – Cài thư viện PHP
```bash
composer install
```

### Bước 2.2 – Cài thư viện giao diện
```bash
npm install
```

### Bước 2.3 – Đảm bảo file cấu hình tên đúng là `.env`

Sau khi giải nén ở Bước 2.0b, file của bạn có thể đang tên **`_env`**. Laravel chỉ đọc file tên **`.env`** (có dấu chấm ở đầu, không có phần mở rộng), nên cần đổi tên:

- Windows (CMD): `ren _env .env`
- Mac/Linux: `mv _env .env`

> Nếu file đã tên `.env` rồi thì bỏ qua bước này.
>
> Nếu không có file `_env`/`.env` nào, có thể sao chép từ mẫu: `copy .env.example .env`, rồi tự điền thông tin database ở bên dưới.

Các thông số database quan trọng trong file `.env`:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=thltw_dat_dieu_24e
DB_USERNAME=root
DB_PASSWORD=
```

> `DB_PASSWORD=` là mật khẩu MySQL trong file cấu hình của đồ án. Nếu MySQL trên máy bạn **không đặt mật khẩu** (mặc định của XAMPP), hãy sửa thành `DB_PASSWORD=` (để trống). Nếu máy bạn có mật khẩu, điền đúng mật khẩu đó.

## 3. Chạy cơ sở dữ liệu (Database)

**Tên cơ sở dữ liệu:** `thltw_dat_dieu_24e`

### Bước 3.1 – Bật MySQL
- Mở **XAMPP Control Panel**.
- Bấm **Start** ở hai dòng **Apache** và **MySQL**.

### Bước 3.2 – Tạo database
1. Mở trình duyệt, vào: **http://localhost/phpmyadmin**
2. Bấm **New** (Mới) ở cột bên trái.
3. Ở ô *Database name* gõ đúng tên: **`thltw_dat_dieu_24e`**
4. Chọn *Collation* là `utf8mb4_unicode_ci`, rồi bấm **Create**.

### Bước 3.3 – Đưa dữ liệu vào database

Nhập từ file `.sql`
1. Trong phpMyAdmin, bấm vào database `thltw_dat_dieu_24e` ở cột trái.
2. Chọn tab **Import**, bấm **Choose File**, chọn file `.sql`, rồi kéo xuống bấm **Import**.

### Bước 3.4 – Tạo liên kết thư mục ảnh (chỉ làm 1 lần)
```bash
php artisan storage:link
```

---

## 4. Chạy ứng dụng

Bạn cần mở **2 cửa sổ Terminal** tại thư mục đồ án và để cả hai **chạy liên tục**:

**Terminal 1 – Chạy máy chủ Laravel**
```bash
php artisan serve
```

**Terminal 2 – Chạy giao diện (CSS/JS)**
```bash
npm run dev
```

Sau đó mở trình duyệt và truy cập:

 **http://localhost:8000**


## 5. Cấu hình gửi email (thanh toán, quên mật khẩu, đổi mật khẩu)

Mặc định, hệ thống **chưa gửi email thật**. Hệ thống dùng email cho 3 chức năng sau:

- **Thanh toán:** email được gửi sau khi khách hàng thanh toán đơn hàng.
- **Quên mật khẩu:** email được gửi khi khách hàng bấm "Quên mật khẩu" và nhập email của mình.
- **Đổi mật khẩu:** email được gửi khi khách hàng thực hiện đổi mật khẩu.

Nếu không cấu hình email, cả 3 chức năng trên sẽ **không gửi được thư về hộp thư** của người dùng (riêng quên mật khẩu sẽ không nhận được liên kết đặt lại mật khẩu). Vì vậy bạn cần cấu hình trong file **`.env`** theo các bước dưới đây.

### Bước 5.1 – Tạo "Mật khẩu ứng dụng" của Google

> **Không dùng mật khẩu Gmail thông thường.** Google yêu cầu một mật khẩu riêng gồm **16 ký tự**.

1. Vào https://myaccount.google.com và đăng nhập Gmail của bạn.
2. Chọn mục **Bảo mật (Security)**.
3. Bật **Xác minh 2 bước (2-Step Verification)** (bắt buộc phải bật mới tạo được mật khẩu ứng dụng).
4. Tìm kiếm **"Mật khẩu ứng dụng" (App passwords)** hoặc vào https://myaccount.google.com/apppasswords
5. Đặt tên ứng dụng (ví dụ: `DoAn`), rồi bấm **Tạo (Create)**.
6. Google sẽ hiện **16 ký tự** (ví dụ: `abcd efgh ijkl mnop`). **Sao chép lại** (nên bỏ khoảng trắng khi dán vào `.env`).

### Bước 5.2 – Sửa file `.env`

Mở file `.env` (vừa giải nén ở Bước 2.0b) bằng Notepad/VS Code, tìm đến **dòng 54, 55 và 56** rồi điền như sau:

```env
MAIL_USERNAME=email_cua_ban@gmail.com
MAIL_PASSWORD=abcdefghijklmnop
MAIL_FROM_ADDRESS=email_cua_ban@gmail.com
```

- **Dòng 54** – `MAIL_USERNAME`: email Gmail của bạn.
- **Dòng 55** – `MAIL_PASSWORD`: mật khẩu ứng dụng 16 ký tự do Google cấp.
- **Dòng 56** – `MAIL_FROM_ADDRESS`: email Gmail của bạn (giống dòng 54).

### Bước 5.3 – Kiểm tra các dòng mail còn lại (quan trọng)

Trong file `.env` hiện tại, các dòng 50–53 đang để chế độ ghi log (không gửi thật). Để gửi qua Gmail, hãy sửa thành:

```env
MAIL_MAILER=smtp
MAIL_SCHEME=null
MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
```

> Nếu bạn đã cấu hình sẵn các dòng này khác trong code thì có thể giữ nguyên. Nếu email vẫn không gửi, hãy thử sửa như trên.

### Bước 5.4 – Xóa bộ nhớ đệm cấu hình

Sau khi sửa `.env`, chạy lệnh sau rồi khởi động lại `php artisan serve`:

```bash
php artisan config:clear
```

> Vì hệ thống đang đặt `QUEUE_CONNECTION=database`, nếu email được đưa vào hàng đợi, hãy mở thêm một Terminal thứ 3 và chạy `php artisan queue:work` để email được gửi đi.

---

## 6. Thông tin tài khoản đăng nhập

### Tài khoản Shop (khách hàng)

- **Email:** `nguyenvanb@gmail.com`
- **Mật khẩu:** `123456`

### Tài khoản Admin (quản trị)

- **Email:** `admin@comgiadinh.vn`
- **Mật khẩu:** `12345`

## 7. Thanh toán online (demo MoMo)

Chức năng thanh toán MoMo trong đồ án chỉ là **bản demo (môi trường thử nghiệm / sandbox)**, **không trừ tiền thật**.

**Cách thử:**
1. Đăng nhập bằng tài khoản Shop.
2. Thêm món vào giỏ hàng, vào **Giỏ hàng**, rồi bấm **Thanh toán**.
3. Ở phần phương thức thanh toán, chọn **MoMo**.
4. Hệ thống chuyển sang trang thanh toán thử nghiệm của MoMo.
5. Thực hiện thanh toán theo hướng dẫn trên trang (dùng thông tin test do MoMo cung cấp tại https://developers.momo.vn).
6. Sau khi hoàn tất, hệ thống quay về website và hiển thị kết quả đơn hàng (nếu đã cấu hình email ở mục 5, bạn sẽ nhận được email xác nhận).


## 8. Áp dụng mã khuyến mãi

Mã khuyến mãi do **Admin** tạo, sau đó khách hàng nhập khi thanh toán.

### Phần Admin – Tạo mã
1. Đăng nhập Admin (`admin@comgiadinh.vn` / `12345`).
2. Ở menu bên trái, chọn **Mã khuyến mãi**.
3. Bấm **Thêm mới**, điền thông tin (mã, mức giảm, thời hạn…) rồi **Lưu**.

### Phần Shop – Dùng mã
1. Đăng nhập tài khoản Shop, thêm món vào giỏ hàng.
2. Ở trang **Giỏ hàng / Thanh toán**, nhập mã vừa tạo vào ô **Mã khuyến mãi**.
3. Bấm **Áp dụng**, tổng tiền sẽ được giảm theo mã.

