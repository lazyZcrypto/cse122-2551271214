# Bài tập Lập trình Web – CSE122 (Bài 12 → 24)

## Giới thiệu

Kho bài làm môn **CSE122 – Lập trình Web**, gồm 13 bài tập HTML/CSS/JavaScript liên tiếp từ bài 12 đến bài 24. Mỗi bài nằm trong một thư mục riêng `exNN`, phần HTML, CSS và JavaScript (nếu đề yêu cầu) được tách thành các tệp độc lập, không dùng thư viện hay framework bên ngoài.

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
2. Môi trường: chỉ cần trình duyệt hiện đại (Chrome, Edge, Firefox, Safari). Không cần cài Node.js, không cần `npm install`, không dùng Bootstrap hay thư viện ngoài.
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
├── docs/
│   └── preview.png       # Ảnh chụp giao diện tổng hợp
├── README.md
└── .gitignore
```

Mỗi thư mục `exNN` luôn có `index.html` và `css/style.css`. Các bài 12 → 17 (và bài 22) có thêm `js/script.js` được nhúng trước thẻ đóng `</body>`; các bài 12, 13, 14 có thêm thư mục `images/` riêng.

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

## Cách chạy

1. Mở trực tiếp tệp `exNN/index.html` bằng trình duyệt (Chrome, Edge, Firefox…).
2. Hoặc mở thư mục bằng VS Code, chuột phải vào `index.html` → **Open with Live Server**.
3. Không cần cài đặt thêm thư viện: toàn bộ bài làm là HTML/CSS/JS thuần, chạy offline.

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
