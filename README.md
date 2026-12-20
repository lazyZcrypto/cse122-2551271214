# Bài tập Lập trình Web – CSE122 (Bài 12 → 30)

## Giới thiệu

Kho bài làm môn **CSE122 – Lập trình Web**, gồm 19 bài tập liên tiếp từ bài 12 đến bài 30. Mỗi bài nằm trong một thư mục riêng `exNN`, phần HTML, CSS và JavaScript (nếu đề yêu cầu) được tách thành các tệp độc lập. Các bài 12 → 24 và 26 viết bằng HTML/CSS/JS thuần; các bài 25 → 30 dùng **Bootstrap 6.0.0-alpha.2** nạp qua CDN.

## Tác giả

| Thông tin | Nội dung |
| --- | --- |
| Họ và tên | Nguyễn Thị Tâm |
| MSSV | 2551271214 |
| Lớp | 67ANM1 |
| Môn học | CSE122 – Lập trình Web |

## Installation

1. Tải mã nguồn: bấm **Code → Download ZIP** trên GitHub rồi giải nén, hoặc chạy lệnh:
   ```bash
   git clone https://github.com/lazyZcrypto/cse122-2551271214.git
   ```
2. Môi trường: chỉ cần trình duyệt hiện đại (Chrome, Edge, Firefox, Safari). Không cần cài Node.js, không cần `npm install`, không dùng Bundler. Các bài 25 → 30 nạp Bootstrap 6.0.0-alpha.2 từ jsDelivr CDN nên cần kết nối Internet khi mở.
3. (Tuỳ chọn) Cài tiện ích **Live Server** trong VS Code nếu muốn trang tự tải lại khi sửa code.

## Cấu trúc thư mục

```
cse122-2551271214/
├── ex12/                 # Bài 12 – Lịch tờ (index.html, css/style.css, js/script.js, images/Nen.gif)
├── ex13/                 # Bài 13 – Đồng hồ số (index.html, css/style.css, js/script.js, images/00.gif…09.gif, haicham.gif)
├── ex14/                 # Bài 14 – 6 kỳ quan thiên nhiên (index.html, css/style.css, js/script.js, images/*.jpg)
├── ex15/                 # Bài 15 – Máy tính bỏ túi (index.html, css/style.css, js/script.js)
├── ex16/                 # Bài 16 – Danh sách việc cần làm (index.html, css/style.css, js/script.js)
├── ex17/                 # Bài 17 – Kiểm tra biểu mẫu đăng ký (index.html, css/style.css, js/script.js)
├── ex18/                 # Bài 18 – Bài viết "Bông điên điển"
├── ex19/                 # Bài 19 – Trang địa danh Mũi Né
├── ex20/                 # Bài 20 – Phòng thí nghiệm hiệu ứng ảnh
├── ex21/                 # Bài 21 – Cổng thông tin 4 vùng
├── ex22/                 # Bài 22 – Chuyển giao diện Tối / Sáng (có thêm js/script.js)
├── ex23/                 # Bài 23 – Thư viện ảnh hover zoom
├── ex24/                 # Bài 24 – Bảng giá khoá học
├── ex25/                 # Bài 25 – CSE.TLU Travel: navbar drawer + lưới 12 cột (Bootstrap 6, images/*.jpg)
├── ex26/                 # Bài 26 – Form đăng ký CLB Lập trình Web (Bootstrap 6, js/script.js)
├── ex27/                 # Bài 27 – Danh lam thắng cảnh: card, dialog, accordion (Bootstrap 6, images/*.jpg, script module nội tuyến)
├── ex28/                 # Bài 28 – Carousel overlay & nav-pills tabs (Bootstrap 6, images/*.jpg)
├── ex29/                 # Bài 29 – Bảng kết quả học tập & phân trang (Bootstrap 6, script module nội tuyến)
├── ex30/                 # Bài 30 – Admin Dashboard: sidebar, thẻ chỉ số, progress, list-group (Bootstrap 6)
├── docs/
│   └── preview.png       # Ảnh chụp giao diện tổng hợp
├── README.md
└── .gitignore
```

Mỗi thư mục `exNN` luôn có `index.html` và `css/style.css`. Các bài 12 → 17, 22 và 26 có thêm `js/script.js` được nhúng trước thẻ đóng `</body>`; các bài 12, 13, 14, 25, 27, 28 có thư mục `images/` riêng. Các bài 25 → 30 nạp Bootstrap 6.0.0-alpha.2 từ CDN (CSS trong `<head>`, bundle JS dạng `<script type="module">` trước `</body>`); bài 27 và 29 có thêm đoạn `<script type="module">` nội tuyến theo yêu cầu đề.

## Danh sách bài và kỹ thuật chính

| Bài | Nội dung | Kỹ thuật chính |
| --- | --- | --- |
| 12 | Lịch tờ – xem thứ, ngày, tháng, năm | `Intl.DateTimeFormat`, form `submit` + `preventDefault()`, kiểm tra ngày hợp lệ, `setInterval` cập nhật lời chào |
| 13 | Đồng hồ số 7 đoạn | Ảnh GIF `00.gif`–`09.gif`, `setInterval` 1 giây, tách hàng chục/hàng đơn vị, lời chào theo giờ |
| 14 | 6 kỳ quan thiên nhiên Việt Nam | Sinh thẻ từ mảng dữ liệu bằng JS, CSS Grid 3 cột responsive, `object-fit: cover` |
| 15 | Máy tính bỏ túi | Tính biểu thức theo thứ tự ưu tiên (ngoặc, nhân chia, cộng trừ, phần trăm, số âm), dùng chuột hoặc bàn phím |
| 16 | Danh sách việc cần làm | Thêm/xoá/đánh dấu hoàn thành, event delegation, đếm việc còn lại, trạng thái danh sách trống |
| 17 | Kiểm tra biểu mẫu đăng ký | Kiểm tra họ tên, email (regex), mật khẩu, xác nhận mật khẩu; class `loi`/`ok` và thông báo từng ô |
| 18 | Bông điên điển – món ngon mùa nước nổi | CSS Grid 2 cột, drop cap `::first-letter`, multi-column cho danh sách |
| 19 | Mũi Né – Huyền bí và quyến rũ | Grid 2 cột, chữ tiêu đề nổi 3D bằng `text-shadow`, hộp viền đứt |
| 20 | Phòng thí nghiệm hiệu ứng ảnh | 13 hiệu ứng `filter`/`transform`, SVG filter `feTurbulence`, mask, chuyển cảnh |
| 21 | Hệ thống bài tập Lập trình Web | `grid-template-areas` 4 vùng, banner nền ảnh, media query cho mobile |
| 22 | Chế độ Tối / Sáng | CSS Variables trong `:root`, ghi đè bằng `.toi`, JavaScript bật/tắt |
| 23 | Thư viện ảnh – hiệu ứng hover | CSS Grid responsive, `transform: scale` khi hover, lớp phủ gradient |
| 24 | Bảng giá khoá học | Grid 3 gói, làm nổi bật gói phổ biến, media query 1 cột |
| 25 | CSE.TLU Travel – khám phá Việt Nam | Bootstrap 6: `navbar lg:navbar-expand`, `drawer drawer-end` trên `<dialog>`, `md:col-4`, `card` + `btn-outline theme-primary` |
| 26 | Form đăng ký CLB Lập trình Web | Bootstrap 6: `form-control`, `radio`/`check`, `data-bs-validate`, `alert theme-success`; JS kiểm tra và hiển thị kết quả |
| 27 | Danh lam thắng cảnh | Bootstrap 6: `card` 3 cột, `dialog` + sự kiện `show.bs.dialog` đổ dữ liệu `data-*`, `accordion` trên `<details name="ac">` |
| 28 | Khám phá điểm đến – Carousel & Tabs | Bootstrap 6: `carousel carousel-overlay` tự chạy, `carousel-indicators`, `nav-pills` + `data-bs-toggle="tab"` |
| 29 | Bảng kết quả học tập & Phân trang | Bootstrap 6: `table-responsive`, `table-striped table-hover align-middle`, `thead data-bs-theme="dark"`, `badge theme-*`, `pagination` + module chuyển `.active` |
| 30 | Admin Dashboard CSE.TLU | Bootstrap 6: `container-fluid` + `row g-0 min-vh-100`, `sidebar bg-inverse`, `md:col-3`, `progress` (`--bs-progress-height: 6px`), `list-group-flush` |

## Cách chạy

1. Mở trực tiếp tệp `exNN/index.html` bằng trình duyệt (Chrome, Edge, Firefox…).
2. Hoặc mở thư mục bằng VS Code, chuột phải vào `index.html` → **Open with Live Server**.
3. Không cần cài đặt thêm thư viện: các bài 12 → 24, 26 chạy hoàn toàn offline; các bài 25 → 30 cần Internet để tải Bootstrap 6 từ CDN.

## Code snippet

Một số đoạn mã tiêu biểu (trích từ bài làm):

**CSS – biến `:root`, Grid 3 cột và làm nổi bật gói Pro** (`ex24/css/style.css`):

```css
:root {
  --primary: #4f46e5;
  --shadow-featured: rgba(79, 70, 229, 0.22);
}

.pricing {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.goi.hot {
  border: 2px solid var(--primary);
  transform: translateY(-10px);
  box-shadow: 0 20px 40px var(--shadow-featured);
}
```

**JavaScript – tạo ngày và in thứ tiếng Việt** (`ex12/js/script.js`):

```js
const dinhDangThu = new Intl.DateTimeFormat('vi-VN', { weekday: 'long' });

function inLich(ngay, thang, nam) {
  const ngayDate = new Date(nam, thang - 1, ngay);
  const thu = dinhDangThu.format(ngayDate);
  document.getElementById('thu').textContent = thu.charAt(0).toUpperCase() + thu.slice(1);
}
```

**JavaScript – đồng hồ số cập nhật mỗi giây** (`ex13/js/script.js`):

```js
function duongDanSo(n) {
  return 'images/' + (n < 10 ? '0' + n : String(n)) + '.gif';
}

function datHaiSo(so, elChuc, elDonVi) {
  elChuc.src = duongDanSo(Math.floor(so / 10));
  elDonVi.src = duongDanSo(so % 10);
}

capNhat();
setInterval(capNhat, 1000);
```

**JavaScript – phản hồi hợp lệ / lỗi trên biểu mẫu** (`ex17/js/script.js`):

```js
function hienThiKetQua(oNhap, oThongBao, ketQua) {
  oNhap.classList.toggle('loi', !ketQua.hopLe);
  oNhap.classList.toggle('ok', ketQua.hopLe);
  oNhap.setAttribute('aria-invalid', ketQua.hopLe ? 'false' : 'true');
  oThongBao.textContent = (ketQua.hopLe ? '✓ ' : '✗ ') + ketQua.thongDiep;
}
```

**HTML – nạp Bootstrap 6 từ CDN, JS ở dạng module ES** (`ex29/index.html`):

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/css/bootstrap.min.css">
<link rel="stylesheet" href="css/style.css">
...
<script type="module" src="https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/js/bootstrap.bundle.min.js"></script>
```

**CSS – biến `:root` và ghi đè Bootstrap 6 không cần `!important`** (`ex30/css/style.css`):

```css
:root {
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --motion-fast: 0.2s;
  --card-shadow-hover: 0 16px 30px -18px rgba(15, 23, 42, 0.28);
}

.sidebar {
  width: 230px;
}

.progress {
  --bs-progress-height: 6px;
}

/* Bootstrap 6 nằm trong @layer nên quy tắc không layer luôn thắng tiện ích */
.stat-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--card-shadow-hover);
}
```

**JavaScript – chuyển trang phân trang bằng module ES** (`ex29/index.html`):

```js
const pagination = document.querySelector('.pagination');

pagination.addEventListener('click', (event) => {
  const link = event.target.closest('a.page-link');
  if (!link) return;
  event.preventDefault();
  if (!/^\d+$/.test(link.textContent.trim())) return;

  pagination.querySelectorAll('.page-item').forEach((item) => item.classList.remove('active'));
  pagination.querySelectorAll('.page-link[aria-current]').forEach((item) => item.removeAttribute('aria-current'));
  link.closest('.page-item').classList.add('active');
  link.setAttribute('aria-current', 'page');
});
```

## Ảnh chụp giao diện

![Demo](docs/preview.png)

## Ghi chú

- Các bài 12 → 17 bám đúng yêu cầu từng đề: đúng tên class/id/selector trong bảng mô tả (`.khung-bai`, `.to-lich`, `#ket-qua`, `.nam/.thang/.ngay/.thu`, `#loi-chao`, `#form-lich`; `#dong-ho` với `00.gif`–`09.gif` và `haicham.gif`; `.dan-nhap`, `.luoi-ky-quan`, `article.the`; `.may-tinh`, `.man-hinh`, `.phep-tinh`, `.ket-qua`, `.nut-khong`; `.ung-dung`, `.thanh-nhap`, `.o-kiem`, `.ten-viec`, `.nut-xoa`, `.chan-trang`, `li.done`; `.the-dk`, `input.loi`, `input.ok`, `.tb.loi`, `.tb.ok`) và không dùng Bootstrap hay thư viện ngoài vì đề yêu cầu CSS/JS thuần.
- Ảnh đồng hồ số, nền lịch tờ được tạo sẵn trong `images/` để trang chạy offline không cần mạng.
- Bảng màu của từng bài được khai báo tập trung trong `:root` bằng CSS Variables, dễ đổi theme và bảo trì.
- Tất cả ảnh đều có thuộc tính `width`/`height` gốc để hạn chế layout shift (CLS).
- Bố cục dùng thẻ ngữ nghĩa (`header`, `main`, `nav`, `aside`, `figure`); mỗi trang có duy nhất một `h1` và heading tăng dần theo cấp.
- Các thành phần được đề bài 18 → 24 đặt tên riêng giữ đúng selector: `.cot-bai`, `.khung-anh`, `.thanh-nut`, `#song`, vùng `qc`, `body.toi` với bộ biến `--nen`/`--chu`/`--the`/`--vien`/`--nhan`, `.o-anh`, `.lop-phu`, `.goi.hot`; các thành phần phụ dùng tên tiếng Anh. Nội dung hiển thị là tiếng Việt bám sát đề.
- Ảnh minh hoạ luôn được đặt `height: auto` (kèm `max-width` khi cần) để giữ đúng tỉ lệ gốc, không bị kéo dài hay đẩy nội dung xuống.
- Cả 13 bài đều có media query cho màn hình nhỏ (điện thoại) và bố cục chuyển về một cột khi cần.
- Nội dung các bài 18, 19, 22, 24 được giới hạn bề rộng và canh giữa để dòng chữ, thẻ giá không bị kéo dài trên màn hình lớn; bài 21 giữ dạng cổng thông tin toàn màn hình theo đề.
- Các liên kết `href="#"` trong menu, banner quảng cáo và nút bảng giá là liên kết minh hoạ theo yêu cầu bài tập, không có trang đích thực tế; các nút gói trong bài 24 có thêm `aria-label` mô tả hành động để trình đọc màn hình đọc rõ.
- Khả năng tiếp cận (accessibility): nút biểu tượng của máy tính bỏ túi và liên kết hành động đều có `aria-label`; vùng cập nhật động (lịch, đồng hồ, danh sách việc, kết quả máy tính, thông báo biểu mẫu) dùng `aria-live="polite"`; ô nhập của bài 17 có `aria-describedby` trỏ tới dòng thông báo và cập nhật `aria-invalid`; ô đánh dấu việc trong bài 16 thao tác được bằng bàn phím (Tab + Space/Enter); các nút có trạng thái `:focus-visible` rõ ràng.
- Hiệu ứng chuyển động: thẻ gói bài 24 và các khối giao diện bài 12 → 17 có animation xuất hiện nhẹ, hover nhấc lên/đổi màu; tất cả được tắt tự động khi người dùng bật `prefers-reduced-motion`.
- Các bài 25 → 30 dùng đúng cú pháp Bootstrap 6.0.0-alpha.2: `thead data-bs-theme="dark"` thay `.table-dark`, `theme-*` thay `text-bg-*`/`btn-primary`, `bg-1`/`bg-inverse`/`fg-*` thay `bg-dark`/`text-white`, thang khoảng cách 0–12 (`p-7`, `mb-7`, `g-7`), lưới `md:col-3`, `md:col-4`, `sm:col-6`, `lg:col-4`; không còn lớp nào của Bootstrap 5.
- CSS riêng của bài 25 → 30 khai báo biến trong `:root`, có animation xuất hiện (stagger bằng `animation-delay`, dùng `backwards` để hover không bị khoá), hover nhấc thẻ/đổi màu và tắt toàn bộ khi `prefers-reduced-motion: reduce`.
- Khả năng tiếp cận cho bài 25 → 30: menu drawer và hộp thoại dùng `<dialog>`, điều hướng có `aria-label`/`aria-current`, nút chỉ có biểu tượng có `visually-hidden`, thanh tiến độ có `role="progressbar"` + `aria-valuenow`, bảng có `caption.visually-hidden`, liên kết phân trang có `aria-label="Trang N"`.
- Bài 29 dùng `.table-responsive` nên ở màn hình 375px bảng xuất hiện thanh cuộn ngang; bài 25 và 30 tự chuyển bố cục gọn trên màn hình nhỏ (drawer cho menu, sidebar xếp lên trên).
