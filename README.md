# LUX HOVO Smart Home – Prototype HTML

Prototype tương tác (HTML/CSS/JS thuần, không cần build) của ứng dụng **Smart Home LuxHovo**, dựng lại từ thiết kế Figma trong báo cáo thực tập UX/UI Designer Intern – Công ty TNHH Tập đoàn Rita Võ.

👉 **Xem trực tiếp:** https://anhdao22520204.github.io/luxhovo-smart-home/

Thiết kế: **Phạm Thị Anh Đào**

## Tính năng

- **46 màn hình**, chia 8 nhóm theo các module trong báo cáo:
  - **Xác thực:** Splash, Giới thiệu, Đăng nhập, Đăng ký, OTP, Quên mật khẩu, Đặt lại mật khẩu.
  - **Trang chủ & thiết bị:** Trang chủ (có / chưa có thiết bị), Danh sách thiết bị.
  - **Tìm kiếm & thông báo.**
  - **Thêm thiết bị:** quét QR, nhập serial, đang thêm, thành công, xin quyền truy cập, thiết bị khác.
  - **Điều khiển thiết bị:** bật/tắt, năng lượng, linh kiện, thông tin, thành viên, kết nối Wi-Fi, cài đặt nâng cao.
  - **Nhà & phòng:** quản lý nhà, phòng, thêm phòng 3 bước.
  - **Tiện ích:** quản lý năng lượng, cài đặt chi phí (biểu giá bậc thang EVN), hóa đơn (tạo, lọc, chi tiết).
  - **Hỗ trợ & hồ sơ:** FAQ, hồ sơ, đổi mật khẩu.
- Có thể đi theo flow ngay trong khung điện thoại, hoặc chọn màn hình bất kỳ ở thanh bên.
- Mỗi màn hình có các nút **Trạng thái** (mặc định, trống, lỗi, loading…) và **Giả lập** (mất kết nối, OTP sai…). Bên dưới khung là mô tả flow lấy từ báo cáo.
- Giao diện **Sáng / Tối**, nút **Reset** dữ liệu mẫu.
- Link sâu theo hash, ví dụ `index.html#/control`, `#/bills`, `#/login`.
- Responsive: trên điện thoại, app hiển thị toàn màn hình, danh sách màn hình mở bằng nút ☰.

## Design System

| Token | Giá trị |
|---|---|
| Lux Hovo Red | `#BE2629` |
| Space Black | `#0A0A0A` |
| Steel Grey | `#4C4C4C` |
| Jade White | `#FAFAFA` |
| Font | Lexend (Google Fonts) |
| Bo góc | 8 / 16 / 24 px |
| Icon | [Lucide](https://lucide.dev) – bộ icon nét 24px, bo tròn đầu nét (ISC License) |

## Cấu trúc

```
index.html              Khung showcase + điện thoại
assets/css/style.css    Token, component, dark mode, responsive
assets/js/icons.js      Bộ icon SVG + minh họa phòng
assets/js/data.js       Dữ liệu mẫu (nhà, phòng, thiết bị, hóa đơn, năng lượng…)
assets/js/ui.js         Component dùng chung (card, toggle, modal, biểu đồ SVG…)
assets/js/screens.js    Định nghĩa 46 màn hình
assets/js/app.js        State, điều hướng, xử lý sự kiện, mô tả flow
assets/img/             Ảnh thiết bị, avatar, tem serial
```

## Chạy trên máy

Mở thẳng `index.html` bằng trình duyệt là được. Hoặc chạy một server tĩnh:

```bash
python -m http.server 5178
# mở http://localhost:5178
```

## Đưa lên GitHub Pages

1. Tạo repo mới trên GitHub, ví dụ `luxhovo-smart-home`.
2. Trong thư mục này, chạy:
   ```bash
   git remote add origin https://github.com/<username>/luxhovo-smart-home.git
   git branch -M main
   git push -u origin main
   ```
3. Trên GitHub, vào **Settings → Pages**. Ở **Source**, chọn **Deploy from a branch**, nhánh `main`, thư mục `/ (root)`, rồi bấm **Save**.
4. Sau khoảng 1–2 phút, trang sẽ có ở `https://<username>.github.io/luxhovo-smart-home/`.
