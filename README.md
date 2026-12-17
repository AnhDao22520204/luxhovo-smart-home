# LUX HOVO Smart Home

<p align="center">
  <a href="https://anhdao22520204.github.io/luxhovo-smart-home/"><img src="docs/images/bia.png" alt="LUX HOVO Smart Home: màn Điều khiển thiết bị, Trang chủ và Quản lý năng lượng" width="900"></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/M%C3%A0n%20h%C3%ACnh-46-BE2629?style=flat" alt="Màn hình: 46">
  <img src="https://img.shields.io/badge/Giao%20di%E1%BB%87n-S%C3%A1ng%20%2F%20T%E1%BB%91i-0A0A0A?style=flat" alt="Giao diện: Sáng / Tối">
  <img src="https://img.shields.io/badge/HTML%20%C2%B7%20CSS%20%C2%B7%20JS-kh%C3%B4ng%20c%E1%BA%A7n%20build-4C4C4C?style=flat" alt="HTML, CSS, JS: không cần build">
  <img src="https://img.shields.io/badge/Lo%E1%BA%A1i-Prototype-4C4C4C?style=flat" alt="Loại: Prototype">
</p>

<p align="center">
  <b>Prototype bấm được của ứng dụng nhà thông minh LuxHovo.</b>
  <br>
  Thêm thiết bị, điều khiển từ xa, theo dõi điện năng và quản lý hóa đơn trong nhà.
</p>

<p align="center">
  <a href="https://anhdao22520204.github.io/luxhovo-smart-home/"><b>Xem trực tiếp</b></a> &nbsp;&middot;&nbsp;
  <a href="#ứng-dụng-làm-được-gì"><b>Tính năng</b></a> &nbsp;&middot;&nbsp;
  <a href="#design-system"><b>Design System</b></a> &nbsp;&middot;&nbsp;
  <a href="#chạy-trên-máy"><b>Chạy trên máy</b></a>
</p>

---

Prototype được dựng lại từ thiết kế Figma trong báo cáo thực tập UX/UI Designer Intern tại Công ty TNHH Tập đoàn Rita Võ. Thiết kế: **Phạm Thị Anh Đào**.

- **Bấm thử như app thật.** Đi từ màn này sang màn khác ngay trong khung điện thoại, không chỉ xem ảnh tĩnh.
- **Có cả trường hợp lỗi.** Mất kết nối, sai OTP, danh sách trống, đang tải. Bấm nút Trạng thái hoặc Giả lập để xem từng trường hợp.
- **Mỗi màn có mô tả luồng.** Phần chữ dưới khung điện thoại cho biết người dùng đi đến màn này thế nào và làm gì tiếp.

> Đây là prototype để minh họa thiết kế. Dữ liệu là dữ liệu mẫu, không kết nối với thiết bị thật.

## Ứng dụng làm được gì

### Thêm và điều khiển thiết bị

<p align="center">
  <img src="docs/images/thiet-bi.png" alt="Các màn Quét mã QR, Thêm thiết bị thành công, Điều khiển thiết bị, Quản lý phòng" width="860">
</p>

Quét mã QR hoặc nhập serial để thêm thiết bị, đặt tên rồi bật tắt từ xa. Thiết bị xếp theo từng phòng. Khi mất kết nối, nút điều khiển bị khóa để người dùng không bấm nhầm.

Mỗi thiết bị có thể chia sẻ cho người trong nhà, với hai quyền: Chủ sở hữu và Thành viên.

<p align="center">
  <img src="docs/images/them-thiet-bi.svg" alt="Luồng thêm thiết bị: quét QR hoặc nhập serial, hệ thống kiểm tra, rồi thành công, xin quyền truy cập hoặc báo lỗi" width="860">
</p>

Thiết bị không phải của LUX HOVO cũng thêm được, để lưu thông tin mua hàng và thời hạn bảo hành.

### Theo dõi điện và hóa đơn

<p align="center">
  <img src="docs/images/tien-ich.png" alt="Các màn Tiện ích, Quản lý năng lượng, Quản lý hóa đơn" width="860">
</p>

Xem thiết bị nào tốn điện nhất theo ngày, tuần, tháng, năm. Chi phí ước tính theo giá tự nhập hoặc biểu giá bậc thang EVN. Hóa đơn điện, nước, internet được lưu và lọc theo ngày.

### Giao diện sáng và tối

<p align="center">
  <img src="docs/images/sang-toi.png" alt="Trang chủ và Quản lý năng lượng ở giao diện sáng và tối" width="860">
</p>

Đổi bằng nút Sáng / Tối ở thanh bên.

## 46 màn hình, 8 nhóm

| Nhóm | Số màn | Gồm có |
|---|---|---|
| Khởi động & tài khoản | 7 | Splash, giới thiệu, đăng nhập, đăng ký, OTP, quên và đặt lại mật khẩu |
| Trang chính | 2 | Trang chủ, danh sách thiết bị |
| Tìm kiếm & thông báo | 2 | Tìm thiết bị, danh sách thông báo |
| Thêm thiết bị | 8 | Quét QR, nhập serial, thành công, xin quyền truy cập, thiết bị khác |
| Điều khiển thiết bị | 10 | Bật tắt, thông tin, thành viên, đổi Wi-Fi, cài đặt nâng cao |
| Nhà & phòng | 5 | Quản lý nhà, quản lý phòng, thiết bị trong phòng |
| Tiện ích | 8 | Năng lượng, cài đặt chi phí, tạo, lọc và xem hóa đơn |
| Hỗ trợ & cá nhân | 4 | Yêu cầu dịch vụ, câu hỏi thường gặp, hồ sơ, đổi mật khẩu |

## Cách xem prototype

1. Mở **https://anhdao22520204.github.io/luxhovo-smart-home/**
2. Bấm trực tiếp trong khung điện thoại, hoặc chọn màn bất kỳ ở thanh bên trái.
3. Dùng các nút phía trên khung để đổi trạng thái của màn đang xem.
4. Bấm **Reset** nếu muốn quay về dữ liệu mẫu ban đầu.

Muốn gửi ai đó đúng một màn thì thêm tên màn vào link:

```text
https://anhdao22520204.github.io/luxhovo-smart-home/#/control    Điều khiển thiết bị
https://anhdao22520204.github.io/luxhovo-smart-home/#/energy     Quản lý năng lượng
https://anhdao22520204.github.io/luxhovo-smart-home/#/bills      Quản lý hóa đơn
https://anhdao22520204.github.io/luxhovo-smart-home/#/login      Đăng nhập
```

Mở bằng điện thoại thì app hiện toàn màn hình, danh sách màn nằm trong nút ☰.

## Design System

| | Token | Giá trị |
|---|---|---|
| ![](https://img.shields.io/badge/%20-%20-BE2629?style=flat-square) | Lux Hovo Red | `#BE2629` |
| ![](https://img.shields.io/badge/%20-%20-0A0A0A?style=flat-square) | Space Black | `#0A0A0A` |
| ![](https://img.shields.io/badge/%20-%20-4C4C4C?style=flat-square) | Steel Grey | `#4C4C4C` |
| ![](https://img.shields.io/badge/%20-%20-FAFAFA?style=flat-square) | Jade White | `#FAFAFA` |

- **Font:** Lexend (Google Fonts).
- **Bo góc:** 8, 16 và 24 px.
- **Icon:** [Lucide](https://lucide.dev), nét 24 px, bo tròn đầu nét (ISC License).

## Chạy trên máy

Không cần cài đặt gì. Tải repo về rồi mở `index.html` bằng trình duyệt:

```bash
git clone https://github.com/AnhDao22520204/luxhovo-smart-home.git
```

## Cấu trúc

```text
index.html              Khung showcase và điện thoại
assets/css/style.css    Token, component, dark mode, responsive
assets/js/icons.js      Bộ icon SVG và minh họa phòng
assets/js/data.js       Dữ liệu mẫu: nhà, phòng, thiết bị, hóa đơn, năng lượng
assets/js/ui.js         Component dùng chung: card, toggle, modal, biểu đồ SVG
assets/js/screens.js    Định nghĩa 46 màn hình
assets/js/app.js        State, điều hướng, xử lý sự kiện, mô tả luồng
assets/img/             Logo, ảnh thiết bị, tem serial
docs/images/            Ảnh dùng trong README
```
