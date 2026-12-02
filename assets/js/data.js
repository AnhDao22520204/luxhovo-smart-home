/* Dữ liệu mẫu cho prototype (mô phỏng cấu trúc User → Home → Room → Device) */
const SEED = () => ({
  user: { name: 'Nguyễn A', email: 'alkdn@gmail.com', phone: '8147452245', avatar: 'assets/img/avatar-a.png' },
  homeIdx: 0,
  homes: [
    { id: 'h1', name: 'Nhà của Anh Đào', addr: 'Phường An Khánh, TP.HCM' },
    { id: 'h2', name: 'Nhà của Mai', addr: 'Quận 3, TP.HCM' },
    { id: 'h3', name: 'Nhà của Hùng', addr: 'Thủ Đức, TP.HCM' }
  ],
  rooms: [
    { id: 'r1', home: 'h1', name: 'Phòng khách', kind: 'living' },
    { id: 'r2', home: 'h1', name: 'Phòng ngủ', kind: 'bedroom' },
    { id: 'r3', home: 'h1', name: 'Phòng bếp', kind: 'kitchen' },
    { id: 'r4', home: 'h1', name: 'Phòng giặt', kind: 'laundry' },
    { id: 'r5', home: 'h1', name: 'Phòng ăn', kind: 'dining' }
  ],
  devices: [
    { id: 'd1', home: 'h1', name: 'Máy giặt', type: 'washer', room: 'r1', status: 'on', model: 'LX-2024-V1', serial: 'LH-9928374-B', product: 'STELLA 08 MC', added: '2023-10-15', warranty: '2 năm', kwh: 72.4, share: 58 },
    { id: 'd2', home: 'h1', name: 'Tủ lạnh', type: 'fridge', room: 'r3', status: 'off', model: 'LX-FR-550', serial: 'LH-5521093-F', product: 'FROSTA 550', added: '2024-01-08', warranty: '3 năm', kwh: 33.9, share: 27 },
    { id: 'd3', home: 'h1', name: 'Lò nướng', type: 'oven', room: 'r3', status: 'dis', model: 'LX-OV-60', serial: 'LH-6604421-O', product: 'FORNO 60', added: '2024-03-21', warranty: '2 năm', kwh: 0, share: 0 },
    { id: 'd4', home: 'h1', name: 'Máy hút mùi', type: 'hood', room: 'r3', status: 'on', model: 'LX-HD-90', serial: 'LH-9031177-H', product: 'AERA 90', added: '2024-05-02', warranty: '2 năm', kwh: 18.2, share: 15 }
  ],
  others: [
    { id: 'o1', home: 'h1', name: 'Điều hòa', product: 'Điều hòa SamSung', type: 'Điều hòa', brand: 'SamSung', room: 'r1', dist: 'Công ty TNHH Samsung', where: 'Quận 1, TP.HCM', expire: '20/10/2029', contact: '0987841236', left: 250, pct: 30 },
    { id: 'o2', home: 'h1', name: 'Đèn', product: 'Đèn LED LG', type: 'Đèn', brand: 'LG', room: 'r1', dist: 'LG Electronics VN', where: 'Quận 7, TP.HCM', expire: '01/06/2027', contact: '1800 1503', left: 540, pct: 55 },
    { id: 'o3', home: 'h1', name: 'Tủ lạnh SamSung', product: 'Tủ lạnh SamSung', type: 'Tủ lạnh', brand: 'SamSung', room: null, dist: 'Công ty TNHH Samsung', where: 'Quận 1, TP.HCM', expire: '20/10/2029', contact: '0987841236', left: 250, pct: 30 }
  ],
  pending: [
    { id: 'p1', name: 'Lò nướng', type: 'oven', owner: 'Phạm A', date: '25/10/2026' }
  ],
  members: [
    { id: 'm1', name: 'Nguyễn A', email: 'NguyenA@gmail.com', role: 'owner', me: true, avatar: 'assets/img/avatar-c.png' },
    { id: 'm2', name: 'Phạm B', email: 'PhamB@gmail.com', role: 'member', avatar: 'assets/img/avatar-b.png' },
    { id: 'm3', name: 'Trần C', email: 'TranC@gmail.com', role: 'member', avatar: 'assets/img/avatar-b.png' },
    { id: 'm4', name: 'Lê D', email: 'LeD@gmail.com', role: 'member', avatar: 'assets/img/avatar-b.png' }
  ],
  requests: [
    { id: 'q1', name: 'Nguyễn A', time: '2h ago', avatar: 'assets/img/avatar-a.png' },
    { id: 'q2', name: 'Hoàng E', time: '03/02/2026', avatar: 'assets/img/avatar-a.png' },
    { id: 'q3', name: 'Võ F', time: '11/1/2026', avatar: 'assets/img/avatar-a.png' }
  ],
  notifications: [
    { id: 'n1', text: 'Phạm A đã gửi yêu cầu tham gia thiết bị Tủ lạnh', time: '2m ago', read: false },
    { id: 'n2', text: 'Lò nướng phòng bếp đã mất kết nối', time: '1h ago', read: false },
    { id: 'n3', text: 'Nguyễn B đã gửi yêu cầu tham gia thiết bị Lò nướng', time: '3d ago', read: true },
    { id: 'n4', text: 'Nguyễn B đã hủy yêu cầu tham gia thiết bị Máy giặt', time: '5d ago', read: true }
  ],
  bills: [
    { id: 'b1', type: 'dien', amount: 500000, date: '13/04/2026' },
    { id: 'b2', type: 'nuoc', amount: 250000, date: '10/04/2026' },
    { id: 'b3', type: 'internet', amount: 150000, date: '05/04/2026' },
    { id: 'b4', type: 'khac', amount: 250000, date: '02/04/2026' }
  ],
  parts: [
    { name: 'Bơm xả', used: 70, left: 'Còn khoảng 5.800 giờ', ico: 'fan' },
    { name: 'Lọc xơ vải', used: 80, left: 'Còn khoảng 5.800 giờ', ico: 'layers' },
    { name: 'Vòng bi', used: 95, left: 'Còn khoảng 80 giờ', ico: 'gears', warn: 'Cần thay thế sớm' }
  ],
  wifi: [
    { ssid: 'Home_Ultra_5G', level: 3 },
    { ssid: 'Office_Guest', level: 2 },
    { ssid: 'Starbucks_WiFi', level: 1 }
  ],
  recent: ['Máy giặt phòng khách', 'Tủ lạnh'],
  price: { mode: 'evn', custom: 2000 }
});

const DEVICE_META = {
  washer: { label: 'Máy giặt', icon: 'washer' },
  fridge: { label: 'Tủ lạnh', icon: 'fridge' },
  oven: { label: 'Lò nướng', icon: 'oven' },
  hood: { label: 'Máy hút mùi', icon: 'hood' }
};

const BILL_META = {
  dien: { label: 'Hóa đơn điện', short: 'Điện', icon: 'bolt', color: '#5a1214' },
  nuoc: { label: 'Hóa đơn nước', short: 'Nước', icon: 'droplet', color: '#e06b6d' },
  internet: { label: 'Hóa đơn internet', short: 'Internet', icon: 'wifi', color: '#f4b9ba' },
  khac: { label: 'Hóa đơn khác', short: 'Khác', icon: 'receipt', color: '#8b8b8b' }
};

const EVN_TIERS = [['0 - 50', '1,806'], ['51 - 100', '1,866'], ['101 - 200', '2,167'], ['201 - 300', '2,729'], ['301 - 400', '3,050'], ['401+', '3,151']];

const ENERGY = {
  'Ngày': { labels: ['00:00', '06:00', '12:00', '18:00', '23:59'], bars: [620, 520, 700, 785.48, 860], hi: 3, total: '12.4', ring: '2,450', ringLbl: 'HÔM NAY', cost: '1.240.000', title: 'Tổng điện năng hôm nay' },
  'Tuần': { labels: ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'], bars: [62, 54, 70, 58, 80, 92, 74], hi: 5, total: '86.7', ring: '86.7', ringLbl: 'TUẦN NÀY', cost: '8.520.000', title: 'Tổng điện năng tuần này' },
  'Tháng': { labels: ['Tuần 1', 'Tuần 2', 'Tuần 3', 'Tuần 4'], bars: [310, 280, 355, 330], hi: 2, total: '348', ring: '348', ringLbl: 'THÁNG NÀY', cost: '32.400.000', title: 'Tổng điện năng theo tháng' },
  'Năm': { labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'], bars: [57, 78, 60, 88, 66, 50, 55], hi: 3, total: '4,180', ring: '4,180', ringLbl: 'NĂM NAY', cost: '398.000.000', title: 'Tổng điện năng năm nay' }
};

const FAQ = [
  ['Làm thế nào để thêm một thiết bị không phải của LUX HOVO vào ứng dụng?', 'Bạn chọn icon “+” (Thêm thiết bị) → chọn “Thêm thiết bị khác”. Một form hiện ra, bạn nhập đầy đủ thông tin: tên sản phẩm, loại, hãng, nhà phân phối, nơi mua, ngày hết hạn bảo hành và thông tin liên hệ bảo hành. Sau khi lưu, thiết bị sẽ xuất hiện trong danh sách “Thiết bị khác” (theo từng phòng). Bạn có thể xem chi tiết, sửa hoặc xóa thiết bị bất kỳ lúc nào.'],
  ['Làm sao để bật/tắt nhiều thiết bị cùng lúc trong một phòng?', 'Vào Trang chủ → Quản lý phòng → chọn phòng. Tại đây bạn có thể xem toàn bộ thiết bị trong phòng và bật/tắt nhanh từng thiết bị bằng toggle trên thẻ thiết bị.'],
  ['Tôi đã xóa một phòng, các thiết bị trong phòng đó sẽ thế nào?', 'Các thiết bị không bị xóa khỏi tài khoản. Chúng được chuyển sang mục “Thiết bị chưa phân loại” để bạn gán lại vào phòng khác.'],
  ['Làm cách nào để theo dõi tuổi thọ linh kiện của thiết bị?', 'Mở màn hình Điều khiển thiết bị → tab “Linh kiện”. Mỗi linh kiện hiển thị phần trăm đã dùng, thời gian còn lại và cảnh báo khi cần thay thế.']
];
