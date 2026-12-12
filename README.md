# Bài tập Lập trình Web – CSE122 (Bài 18 → 24)

## Giới thiệu

Kho bài làm môn **CSE122 – Lập trình Web**, gồm 7 bài tập HTML/CSS/JavaScript liên tiếp từ bài 18 đến bài 24. Mỗi bài nằm trong một thư mục riêng, phần HTML và CSS tách thành hai tệp độc lập, không dùng thư viện hay framework bên ngoài.

## Tác giả

| Thông tin | Nội dung |
| --- | --- |
| Họ và tên | (cập nhật họ tên trước khi nộp) |
| MSSV | 00000000 |
| Lớp | (cập nhật lớp trước khi nộp) |
| Môn học | CSE122 – Lập trình Web |

> Trước khi nộp: đổi tên thư mục gốc `cse122-00000000` thành `cse122-<MSSV>` và điền đầy đủ thông tin cá nhân ở bảng trên.

## Cấu trúc thư mục

```
cse122-00000000/
├── ex18/                 # Bài 18 – Bài viết "Bông điên điển"
├── ex19/                 # Bài 19 – Trang địa danh Mũi Né
├── ex20/                 # Bài 20 – Phòng thí nghiệm hiệu ứng ảnh
├── ex21/                 # Bài 21 – Cổng thông tin 4 vùng
├── ex22/                 # Bài 22 – Chuyển giao diện Tối / Sáng
├── ex23/                 # Bài 23 – Thư viện ảnh hover zoom
├── ex24/                 # Bài 24 – Bảng giá khoá học
├── docs/
│   └── preview.png       # Ảnh chụp giao diện tổng hợp
├── README.md
└── .gitignore
```

Mỗi thư mục `exNN` gồm `index.html`, `css/style.css` và thư mục `images/` chứa ảnh minh hoạ (riêng ex22 có thêm `js/script.js`).

## Danh sách bài và kỹ thuật chính

| Bài | Nội dung | Kỹ thuật chính |
| --- | --- | --- |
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

## Ảnh chụp giao diện

![Demo](docs/preview.png)

## Ghi chú

- Bảng màu của từng bài được khai báo tập trung trong `:root` bằng CSS Variables, dễ đổi theme và bảo trì.
- Tất cả ảnh đều có thuộc tính `width`/`height` gốc để hạn chế layout shift (CLS).
- Bố cục dùng thẻ ngữ nghĩa (`header`, `main`, `nav`, `aside`, `figure`); mỗi trang có duy nhất một `h1` và heading tăng dần theo cấp.
- Các thành phần được đề bài đặt tên riêng giữ đúng selector trong bảng mô tả: `.cot-bai`, `.khung-anh`, `.thanh-nut`, `#song`, vùng `qc`, `body.toi` với bộ biến `--nen`/`--chu`/`--the`/`--vien`/`--nhan`, `.o-anh`, `.lop-phu`, `.goi.hot`; các thành phần phụ dùng tên tiếng Anh. Nội dung hiển thị là tiếng Việt bám sát đề.
- Ảnh minh hoạ luôn được đặt `height: auto` (kèm `max-width` khi cần) để giữ đúng tỉ lệ gốc, không bị kéo dài hay đẩy nội dung xuống.
- Cả 7 bài đều có media query cho màn hình nhỏ (điện thoại) và bố cục chuyển về một cột khi cần.
- Nội dung các bài 18, 19, 22, 24 được giới hạn bề rộng và canh giữa để dòng chữ, thẻ giá không bị kéo dài trên màn hình lớn; bài 21 giữ dạng cổng thông tin toàn màn hình theo đề.
- Các liên kết `href="#"` trong menu, banner quảng cáo và nút bảng giá là liên kết minh hoạ theo yêu cầu bài tập, không có trang đích thực tế.
