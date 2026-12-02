/* =========================================================
   Tất cả màn hình của prototype.
   Mỗi màn hình: { title, group, states?, demos?, onState?, render(params, stateIndex) }
   render trả về { html, tab?, auth?, splash? }
   ========================================================= */
const GROUPS = [
  'Khởi động & tài khoản', 'Trang chính', 'Tìm kiếm & thông báo', 'Thêm thiết bị',
  'Điều khiển thiết bị', 'Nhà & phòng', 'Tiện ích', 'Hỗ trợ & cá nhân'
];

const homeDevices = () => APP.devices.filter((d) => d.home === APP.homes[APP.homeIdx].id);
const homeOthers = () => APP.others.filter((d) => d.home === APP.homes[APP.homeIdx].id);
const homeRooms = () => APP.rooms.filter((r) => r.home === APP.homes[APP.homeIdx].id);
const getDev = (id) => APP.devices.find((d) => d.id === id) || APP.devices[0];

const SCREENS = {
  /* ------------------------------------------------ AUTH */
  splash: {
    title: 'Splash', group: 0, states: ['Logo nền tối', 'Logo nền sáng'],
    render: (p, v) => ({
      splash: v === 0 ? 'dark' : 'light',
      html: `<div class="splash ${v === 0 ? 'splash--dark' : ''}" data-go="intro" style="cursor:pointer">
        ${v === 0 ? '<div class="lh-mark" style="width:64px;height:64px;font-size:28px">LH</div>' : '<div class="brand-logo" style="font-size:40px">LUX HOVO</div>'}
      </div>`
    })
  },

  intro: {
    title: 'Intro', group: 0, states: ['Slide 1', 'Slide 2', 'Slide 3'],
    render: (p, v) => {
      const slides = [
        ['Chào mừng đến với<br>LUX HOVO', 'Trải nghiệm ngôi nhà thông minh với khả năng điều khiển thiết bị từ xa, tiết kiệm năng lượng và an toàn tuyệt đối.', introArt1()],
        ['Quản lý năng lượng<br>thông minh', 'Theo dõi điện năng tiêu thụ theo thời gian thực, nhận cảnh báo và tối ưu hóa chi phí.', introArt2()],
        ['Chia sẻ thiết bị cùng<br>gia đình', 'Dễ dàng thêm thành viên, phân quyền quản lý để cả nhà cùng sử dụng.', introArt3()]
      ];
      const [t, d, art] = slides[v];
      return {
        auth: true,
        html: `<div class="view" style="padding:0 24px 34px">
          <div style="text-align:right;padding:6px 0"><button class="text-btn" data-go="login">Bỏ qua</button></div>
          <div class="intro-art">${art}</div>
          <h1 class="center red" style="font-size:28px;line-height:1.25;margin:10px 0 12px">${t}</h1>
          <p class="center" style="font-size:14px;line-height:1.55;color:var(--text-2);margin:0 0 34px">${d}</p>
          <div class="row row--between"><div class="dots">${[0, 1, 2].map((i) => `<i class="${i === v ? 'is-active' : ''}"></i>`).join('')}</div>
          <button class="square-btn" data-act="introNext" aria-label="Tiếp tục">${icon('arrowR', 22)}</button></div></div>`
      };
    }
  },

  login: {
    title: 'Đăng nhập', group: 0, states: ['Mặc định', 'Lỗi bỏ trống', 'Sai thông tin', 'Đăng nhập Google'],
    onState: (i) => {
      APP.errors = i === 1 ? { email: 'Vui lòng nhập email', password: 'Vui lòng nhập mật khẩu' }
        : i === 2 ? { email: 'Email không hợp lệ', password: 'Mật khẩu không đúng' } : {};
      if (i === 2) Object.assign(APP.form, { email: 'andasjkdfaskldjf', password: '12345678' });
      if (i === 0 || i === 1) Object.assign(APP.form, { email: '', password: '' });
      if (i === 3) openOverlay(googleSheet(), 'sheet');
    },
    render: () => ({
      auth: true,
      html: `<div class="scroll scroll--flush"><div class="auth__logo"><span class="brand-logo">LUX HOVO</span></div>
        <form class="auth__card" data-submit="login" novalidate>
          <h1 class="auth__title">Đăng nhập</h1>
          <p class="auth__sub">Bạn chưa có tài khoản? <button type="button" class="link" data-go="signup">Đăng ký</button></p>
          ${field({ label: 'Email', name: 'email', type: 'email', req: true, err: APP.errors.email })}
          ${field({ label: 'Mật khẩu', name: 'password', type: 'password', req: true, err: APP.errors.password, eye: true })}
          <div class="row row--between"><label class="check"><input type="checkbox" checked> Ghi nhớ thông tin đăng nhập</label>
          <button type="button" class="link" style="font-size:13px" data-go="forgot">Quên mật khẩu?</button></div>
          <button class="btn" type="submit">${APP.ui.loading ? `${icon('refresh', 18, 'class="spin"')} Đang xử lý...` : 'Đăng nhập'}</button>
          <div class="or">Hoặc</div>
          <button type="button" class="btn btn--outline" data-act="google">${icon('google', 18)} Đăng nhập bằng Google</button>
        </form></div>`
    })
  },

  signup: {
    title: 'Đăng ký', group: 0, states: ['Mặc định', 'Lỗi nhập liệu'],
    onState: (i) => {
      APP.errors = i === 1 ? { name: 'Vui lòng nhập họ và tên', email: 'Email không hợp lệ', password: 'Mật khẩu phải có ít nhất 8 ký tự, bao gồm chữ hoa, chữ thường và số', confirm: 'Mật khẩu không trùng khớp' } : {};
    },
    render: () => ({
      auth: true,
      html: `<div class="scroll scroll--flush"><div class="auth__logo" style="padding:22px 0 20px"><span class="brand-logo">LUX HOVO</span></div>
        <form class="auth__card" data-submit="signup" novalidate>
          <h1 class="auth__title">Đăng ký</h1>
          <p class="auth__sub">Bạn đã có tài khoản? <button type="button" class="link" data-go="login">Đăng nhập</button></p>
          ${field({ label: 'Họ và tên', name: 'name', req: true, err: APP.errors.name })}
          ${field({ label: 'Email', name: 'email', type: 'email', req: true, err: APP.errors.email })}
          ${field({ label: 'Mật khẩu', name: 'password', type: 'password', req: true, err: APP.errors.password, eye: true })}
          ${field({ label: 'Nhập lại mật khẩu', name: 'confirm', type: 'password', req: true, err: APP.errors.confirm, eye: true })}
          <label class="check" style="align-items:flex-start"><input type="checkbox" checked data-model="terms" style="margin-top:2px">
            <span style="font-size:12px;line-height:1.45">Bằng việc đăng ký với Luxhovo, bạn đồng ý với <span class="red">Điều khoản và chính sách bảo mật</span> của chúng tôi</span></label>
          <button class="btn" type="submit">Đăng ký</button>
        </form><div style="height:20px"></div></div>`
    })
  },

  otp: {
    title: 'Mã xác minh (OTP)', group: 0, states: ['Nhập mã', 'Sai mã'],
    onState: (i) => { APP.errors = i === 1 ? { otp: 'Mã xác thực không đúng. Vui lòng thử lại' } : {}; APP.form.otp = i === 1 ? '000000' : ''; },
    render: (p) => {
      const code = (APP.form.otp || '').padEnd(6, ' ');
      return {
        auth: true,
        html: `<div class="view">${navbar('')}
        <div class="scroll"><div class="badge-ico">${icon('checkCircle', 46, 'stroke-width="1.4"')}</div>
        <div class="auth__card" style="margin:0">
          <h1 class="auth__title" style="font-size:22px">Mã xác minh</h1>
          <p class="auth__sub" style="margin-top:-4px">Chúng tôi đã gửi mã xác thực 6 số đến email của bạn</p>
          <div class="field"><label>Nhập mã xác thực</label>
          <div class="otp ${APP.errors.otp ? 'is-error' : ''}">${[0, 1, 2, 3, 4, 5].map((i) => `<input inputmode="numeric" maxlength="1" value="${code[i].trim()}" data-otp="${i}" aria-label="Số ${i + 1}">`).join('')}</div></div>
          ${APP.errors.otp ? `<span class="field__err center">${APP.errors.otp}</span>` : '<p class="t-cap center" style="margin:0">Thời gian còn lại 00:59</p>'}
          <button class="btn" data-act="verifyOtp" ${APP.errors.otp ? 'disabled' : ''}>Xác thực</button>
          <button class="link center" style="font-size:13px" data-act="resendOtp">Gửi lại mã OTP</button>
        </div><p class="kbd-hint">Gợi ý demo: nhập 6 số bất kỳ (trừ 000000)</p></div></div>`
      };
    }
  },

  forgot: {
    title: 'Quên mật khẩu', group: 0, states: ['Mặc định', 'Email không hợp lệ'],
    onState: (i) => { APP.errors = i === 1 ? { email: 'Email không hợp lệ' } : {}; if (i === 1) APP.form.email = 'usergmail.com'; },
    render: () => ({
      auth: true,
      html: `<div class="view">${navbar('')}<div class="scroll"><div class="badge-ico">${icon('lock', 44, 'stroke-width="1.4"')}</div>
        <form class="auth__card" style="margin:0" data-submit="forgot" novalidate>
          <h1 class="auth__title" style="font-size:22px">Quên mật khẩu</h1>
          <p class="auth__sub" style="margin-top:-4px">Đừng lo lắng! Hãy nhập email liên kết với tài khoản của bạn để đặt lại mật khẩu.</p>
          ${field({ label: 'Email', name: 'email', type: 'email', req: true, err: APP.errors.email })}
          <button class="btn" type="submit">Gửi OTP</button>
          <p class="auth__sub" style="margin:0">Bạn đã có tài khoản? <button type="button" class="link" data-go="login">Đăng nhập</button></p>
        </form></div></div>`
    })
  },

  resetPw: {
    title: 'Đặt mật khẩu mới', group: 0, states: ['Mặc định', 'Lỗi'],
    onState: (i) => { APP.errors = i === 1 ? { password: 'Mật khẩu phải có ít nhất 8 ký tự, bao gồm chữ hoa, chữ thường và số', confirm: 'Mật khẩu không trùng khớp. Vui lòng thử lại' } : {}; },
    render: () => ({
      auth: true,
      html: `<div class="view">${navbar('')}<div class="scroll"><div class="badge-ico">${icon('lock', 44, 'stroke-width="1.4"')}</div>
        <form class="auth__card" style="margin:0" data-submit="resetPw" novalidate>
          <h1 class="auth__title" style="font-size:22px">Đặt mật khẩu mới</h1>
          <p class="auth__sub" style="margin-top:-4px">Tạo mật khẩu mạnh để bảo vệ tài khoản của bạn.</p>
          ${field({ label: 'Mật khẩu mới', name: 'password', type: 'password', req: true, err: APP.errors.password, eye: true })}
          ${field({ label: 'Nhập lại mật khẩu', name: 'confirm', type: 'password', req: true, err: APP.errors.confirm, eye: true })}
          <button class="btn" type="submit">Lưu mật khẩu</button>
        </form></div></div>`
    })
  },

  /* ------------------------------------------------ MAIN */
  home: {
    title: 'Trang chủ', group: 1, states: ['Có thiết bị', 'Chưa có thiết bị'],
    render: (p, v) => {
      const empty = v === 1; const devs = empty ? [] : homeDevices();
      const cat = APP.ui.cat || 'all';
      const list = cat === 'all' ? devs : devs.filter((d) => d.type === cat);
      const h = APP.homes[APP.homeIdx];
      const pend = empty ? [] : APP.pending;
      return {
        tab: 'home',
        html: `<div class="topbar" style="padding-bottom:6px"><span class="brand-logo">LUX HOVO</span>${topActions()}</div>
        <div class="scroll">
          <div style="position:relative">
            <button class="home-switch" data-act="homeMenu">${esc(h.name)} ${icon('chevD', 18, 'stroke-width="2.6"')}</button>
            <div class="loc">${icon('pin', 14)} ${esc(h.addr)}</div>
            ${APP.ui.homeMenu ? `<div class="dropdown" style="top:30px;left:0">
              ${APP.homes.map((x, i) => `<button class="${i === APP.homeIdx ? 'is-current' : ''}" data-act="switchHome" data-arg="${i}"><span class="grow">${esc(x.name)}</span>${i === APP.homeIdx ? icon('checkCircle', 16) : ''}</button>`).join('')}
              <hr><button class="red" data-act="addHome">${icon('homePlus', 18)} Thêm nhà mới</button>
              <button class="red" data-go="homeManage">${icon('gear', 18)} Quản lý nhà</button></div>` : ''}
          </div>
          <div class="energy-hero" style="margin-top:14px">
            <div class="row row--between" style="position:relative;z-index:1"><button style="color:#fff;font-weight:600;font-size:14px;display:flex;align-items:center;gap:2px" data-go="energy">Điện năng tiêu thụ ${icon('chevR', 16)}</button><span style="font-size:12px;color:#bdbdbd">${today()}</span></div>
            <div class="row" style="margin-top:14px;gap:28px;position:relative;z-index:1">
              <div class="energy-hero__stat"><span class="hero-ico">${icon('bolt', 16)}</span><div><div class="energy-hero__val">${empty ? 0 : 48} kWh</div><div class="energy-hero__lbl">Tháng này</div></div></div>
              <div class="energy-hero__stat"><span class="hero-ico">${icon('dollar', 16, 'stroke-width="2.4"')}</span><div><div class="energy-hero__val">${empty ? '0đ' : '130.000đ'}</div><div class="energy-hero__lbl">Chi phí ước tính</div></div></div>
            </div>
          </div>
          <div class="section-head"><h2 class="h-section">Quản lý phòng</h2><button data-go="rooms" aria-label="Quản lý phòng">${icon('menu', 20)}</button></div>
          ${empty ? '' : `<div class="rooms-strip">${homeRooms().map((r) => {
            const n = APP.devices.filter((d) => d.room === r.id).length + APP.others.filter((d) => d.room === r.id).length;
            return `<button class="room-mini" data-go="roomDetail" data-p='${attr({ id: r.id })}'><div class="room-mini__img">${roomArt(r.kind, 70)}</div>
              <div class="room-mini__body"><div><div class="room-mini__name">${esc(r.name)}</div><div class="t-cap">${n} thiết bị</div></div><span class="red">${icon('arrowR', 16)}</span></div></button>`;
          }).join('')}</div>`}
          <div class="section-head"><h2 class="h-section">Thiết bị của bạn</h2><button class="see-all" data-tab="devices">Xem tất cả</button></div>
          ${empty ? emptyCard('Chưa có thiết bị nào', 'Nhấn nút + để thêm thiết bị mới', true) : `
          <div class="cat-row">${[['all', 'filter'], ['washer', 'washer'], ['fridge', 'fridge'], ['oven', 'oven'], ['hood', 'hood']].map(([k, ic]) =>
            `<button class="cat-chip ${cat === k ? 'is-active' : ''}" data-act="cat" data-arg="${k}" aria-label="${k}">${icon(ic, 18)}</button>`).join('')}</div>
          <div class="dev-grid">${list.map(devCard).join('') || '<p class="t-cap">Không có thiết bị thuộc loại này.</p>'}</div>`}
          <div class="section-head"><h2 class="h-section">Thiết bị đang chờ duyệt</h2></div>
          ${pend.length ? `<div class="stack">${pend.map(pendingCard).join('')}</div>` : emptyCard('Chưa có thiết bị nào', 'Bạn chưa gửi yêu cầu truy cập thiết bị nào.')}
          <div class="section-head"><h2 class="h-section">Phục vụ tự động</h2></div>
          <div class="quick-grid">
            <button class="quick-card" data-go="support">${icon('hand', 20)}Yêu cầu dịch vụ</button>
            <button class="quick-card" data-go="faq">${icon('help', 20)}Câu hỏi thường gặp</button>
          </div>
        </div>`
      };
    }
  },

  home1: {
    title: 'Trang chủ (phase 1)', group: 1, states: ['Có thiết bị', 'Chưa có thiết bị'],
    render: (p, v) => {
      const empty = v === 1;
      return {
        tab: 'home',
        html: `<div class="topbar"><h1 class="h-page">Trang chủ</h1>${topActions()}</div>
        <div class="scroll">
          <div class="energy-hero"><div class="row row--between" style="position:relative;z-index:1"><span style="font-weight:600;display:flex;gap:6px;align-items:center"><span class="red">${icon('bolt', 16)}</span>Tổng điện năng hôm nay</span><span style="font-size:12px;color:#bdbdbd">${today()}</span></div>
          <div class="row row--between" style="margin-top:10px;position:relative;z-index:1"><span style="font-size:30px;font-weight:700">${empty ? 0 : 12.4} <small style="font-size:14px;font-weight:400;color:#bdbdbd">kWh</small></span>
          <button class="btn-red-pill" data-go="energy">Xem chi tiết ${icon('arrowR', 14)}</button></div></div>
          <div class="section-head"><h2 class="h-section">Thiết bị của bạn</h2><button class="see-all" data-tab="devices">Xem tất cả</button></div>
          ${empty ? emptyCard('Chưa có thiết bị nào', 'Nhấn nút + để thêm thiết bị mới', true) : `<div class="dev-grid">${homeDevices().map(devCard).join('')}</div>`}
          <div class="section-head"><h2 class="h-section">Thiết bị đang chờ duyệt</h2></div>
          ${!empty && APP.pending.length ? `<div class="stack">${APP.pending.map(pendingCard).join('')}</div>` : emptyCard('Chưa có thiết bị nào', 'Bạn chưa gửi yêu cầu truy cập thiết bị nào.')}
        </div>`
      };
    }
  },

  devices: {
    title: 'Danh sách thiết bị', group: 1, states: ['Có thiết bị', 'Chưa có thiết bị', 'Đang tải', 'Lỗi tải dữ liệu'],
    render: (p, v) => {
      let body;
      if (v === 2) body = `<div class="stack" style="margin-top:8px">${[1, 2, 3, 4].map(() => '<div class="skel" style="height:78px"></div>').join('')}</div>`;
      else if (v === 3) body = `<div style="margin-top:30px" class="empty">${errBox('Không thể tải danh sách thiết bị', 'Đã có lỗi xảy ra khi tải dữ liệu. Vui lòng kiểm tra kết nối mạng và thử lại.')}
        <button class="btn btn--sm" style="margin-top:16px" data-act="setState" data-arg="0">Thử lại</button></div>`;
      else {
        const empty = v === 1;
        body = `<div class="section-head" style="margin-top:6px"><h2 class="h-section">Thiết bị LUX HOVO</h2><span class="t-cap">${empty ? 0 : homeDevices().length} thiết bị</span></div>
        ${empty ? emptyCard('Chưa có thiết bị nào', 'Nhấn nút + để thêm thiết bị mới', true) : `<div class="stack">${homeDevices().map(devRow).join('')}</div>`}
        ${empty ? '' : `<div class="section-head"><h2 class="h-section">Thiết bị khác</h2><button class="see-all" data-go="otherDevice">+ Thêm</button></div>
        <div class="stack">${homeOthers().map((o) => `<button class="list-item" data-go="otherInfo" data-p='${attr({ id: o.id })}'>
          <span class="dev-icon">${icon('robot', 22)}</span><div class="grow"><div class="list-item__title">${esc(o.product)}</div><div class="list-item__sub">${esc(o.brand)} · ${esc(roomName(o.room))}</div></div><span class="chev">${icon('chevR', 18)}</span></button>`).join('')}</div>`}
        <div class="section-head"><h2 class="h-section">Thiết bị đang chờ duyệt</h2></div>
        ${!empty && APP.pending.length ? `<div class="stack">${APP.pending.map(pendingCard).join('')}</div>` : emptyCard('Chưa có thiết bị nào', 'Bạn chưa gửi yêu cầu truy cập thiết bị nào.')}`;
      }
      return { tab: 'devices', html: `<div class="topbar"><h1 class="h-page">Thiết bị</h1>${topActions()}</div><div class="scroll">${body}</div>` };
    }
  },

  /* ------------------------------------------------ SEARCH & NOTIF */
  search: {
    title: 'Tìm kiếm thiết bị', group: 2, states: ['Tìm kiếm gần đây', 'Có kết quả', 'Không tìm thấy'],
    onState: (i) => { APP.form.q = ['', 'Máy giặt', 'AIR'][i]; },
    render: () => ({
      tab: 'home',
      html: `<div class="row" style="padding:6px 16px 12px;gap:6px"><button class="icon-btn" data-act="back" aria-label="Quay lại">${icon('back', 22)}</button>
        <div class="input grow ${APP.form.q && !searchResults().length ? 'is-error' : ''}" style="height:46px">${icon('search', 18, 'style="color:var(--text-3)"')}
        <input id="f-q" placeholder="Tìm kiếm thiết bị.." value="${esc(APP.form.q || '')}" data-model="q" data-live="search" autocomplete="off"></div></div>
        <div class="scroll" id="search-results">${searchBody()}</div>`
    })
  },

  notifications: {
    title: 'Thông báo', group: 2, states: ['Có thông báo', 'Trống'],
    render: (p, v) => {
      const list = v === 1 ? [] : APP.notifications;
      return {
        html: `${navbar('Thông báo', { right: list.some((n) => !n.read) ? `<button class="icon-btn" data-act="readAll" aria-label="Đánh dấu đã đọc tất cả">${icon('check', 20)}</button>` : '' })}
        <div class="scroll">${list.length ? `<div class="stack">${list.map((n) => `<button class="notif ${n.read ? 'is-read' : ''}" data-act="readNotif" data-arg="${n.id}" style="text-align:left">
          <span>${esc(n.text)}</span><span class="notif__time">${n.time}</span></button>`).join('')}</div>`
          : '<p class="center t-body" style="color:var(--text-2);margin-top:20px">Chưa có thông báo nào</p>'}</div>`
      };
    }
  },

  /* ------------------------------------------------ ADD DEVICE */
  addDevice: {
    title: 'Chọn cách thêm thiết bị', group: 3,
    render: () => ({
      html: `${navbar('Thêm thiết bị')}<div class="scroll">
        <div class="center" style="padding:18px 0 22px"><div class="add-blob" style="width:76px;height:76px;margin-bottom:16px">${icon('plus', 34, 'stroke-width="2.4"')}</div>
        <h2 style="font-size:21px;margin:0 0 6px">Thêm thiết bị mới</h2><p class="t-body" style="color:var(--text-3);margin:0">Chọn cách bạn muốn kết nối thiết bị</p></div>
        <h3 class="h-section" style="font-size:15px;margin:6px 0 12px">Thiết bị LUX HOVO</h3>
        <div class="stack">
          <button class="list-item list-item--opt" data-go="qrScan"><span class="red">${icon('scan', 22)}</span><div class="grow"><div class="list-item__title">Quét mã QR</div><div class="list-item__sub">Sử dụng camera để quét mã thiết bị</div></div><span class="chev">${icon('chevR', 18)}</span></button>
          <button class="list-item list-item--opt" data-go="serial"><span class="red">${icon('keypad', 22)}</span><div class="grow"><div class="list-item__title">Thiết lập thủ công</div><div class="list-item__sub">Nhập số serial</div></div><span class="chev">${icon('chevR', 18)}</span></button>
        </div>
        <h3 class="h-section" style="font-size:15px;margin:24px 0 12px">Thiết bị khác</h3>
        <button class="list-item list-item--opt" data-go="otherDevice"><span>${icon('robot', 22)}</span><div class="grow"><div class="list-item__title">Thêm thủ công</div><div class="list-item__sub">Lưu thông tin & bảo hành thiết bị ngoài hệ sinh thái</div></div><span class="chev">${icon('chevR', 18)}</span></button>
      </div>`
    })
  },

  qrScan: {
    title: 'Quét mã QR', group: 3, states: ['Đang quét', 'Lỗi quyền camera'],
    demos: [['Quét hợp lệ', 'scanOk'], ['QR không hợp lệ', 'scanBad'], ['Thiết bị đã có chủ', 'scanOwned']],
    render: (p, v) => ({
      html: `${navbar('Quét mã QR')}<div class="scroll">${v === 1 ? `
        <div class="center" style="padding-top:110px"><div style="color:var(--text-3)">${icon('cameraOff', 46, 'stroke-width="1.4"')}</div>
        <h2 style="font-size:18px;margin:18px 0 10px">Lỗi Truy Cập</h2>
        <p class="t-body" style="color:var(--text-3);margin:0 10px 26px">Không thể truy cập camera. Vui lòng kiểm tra quyền ứng dụng trong cài đặt hoặc nhập serial thủ công.</p>
        <button class="btn" data-go="serial">Nhập serial thủ công</button><button class="btn btn--ghost" style="margin-top:10px" data-act="toast" data-arg="Đã mở Cài đặt (mô phỏng)">Đi tới Cài đặt</button></div>` : `
        <button class="qr-frame" data-act="scanOk" aria-label="Quét mã"></button>
        <p class="center" style="font-weight:600;margin:0 0 8px">Đặt mã QR vào trong khung để quét</p>
        <p class="center t-cap" style="margin:0 0 26px">Tính năng quét sẽ tự động thực hiện khi mã được phát hiện.</p>
        <button class="btn" data-go="serial">Nhập serial thủ công</button>
        <p class="kbd-hint">Chạm vào khung để giả lập quét thành công</p>`}</div>`
    })
  },

  serial: {
    title: 'Nhập số Serial', group: 3, states: ['Mặc định', 'Bỏ trống'],
    demos: [['Serial hợp lệ', 'scanOk'], ['Serial không hợp lệ', 'serialBad'], ['Thiết bị đã có chủ', 'scanOwned']],
    onState: (i) => { APP.errors = i === 1 ? { sn: 'Vui lòng nhập số serial' } : {}; },
    render: () => ({
      html: `${navbar('Nhập số Serial')}<div class="scroll"><form data-submit="serial" novalidate class="stack" style="gap:16px">
        <p class="t-body" style="color:var(--text-2);margin:4px 0 0">Vui lòng nhập số serial gồm 12 chữ số được tìm thấy ở mặt sau hoặc đáy của thiết bị Luxhovo.</p>
        ${field({ label: 'Số Serial', name: 'sn', ph: 'e.g. SH-9823-X20', err: APP.errors.sn })}
        <div class="field"><label>Nơi tìm số serial</label><div style="border-radius:14px;overflow:hidden;position:relative">
          <img src="assets/img/serial-tag.png" alt="Tem serial trên thiết bị" style="width:100%;display:block;filter:grayscale(.2)">
          <span style="position:absolute;left:10px;bottom:8px;font-size:11px;color:#fff;display:flex;gap:4px;align-items:center">${icon('info', 13)} Hãy tìm nhãn</span></div></div>
        <p class="kbd-hint" style="margin:0">Demo: nhập “000” để thử serial sai, “OWN” để thử thiết bị đã có chủ</p>
        <button type="submit" id="serial-submit" hidden></button></form></div>
        <div class="footer-cta"><button class="btn" data-act="submitForm" data-arg="serial">Kết nối thiết bị</button><button class="text-btn" data-go="qrScan">Quét mã QR</button></div>`
    })
  },

  adding: {
    title: 'Đang thêm thiết bị', group: 3,
    render: () => ({
      html: `${navbar('Thêm thiết bị', { back: false })}<div class="scroll center">
        ${progressRing(APP.ui.progress || 0)}<h2 style="font-size:22px;margin:0 0 10px">Đang thêm thiết bị..</h2>
        <p class="t-body" style="color:var(--text-2);margin:0 30px">Vui lòng không đóng ứng dụng trong lúc thêm thiết bị.</p></div>
        <div class="footer-cta"><button class="btn" data-act="cancelProgress">Hủy</button></div>`
    })
  },

  addSuccess: {
    title: 'Thêm thiết bị thành công', group: 3, states: ['Thành công', 'Lỗi khi lưu'],
    render: (p, v) => ({
      html: `${navbar('', { back: false })}<div class="scroll">
        <div class="center" style="padding:20px 0 26px"><div style="width:78px;height:78px;border-radius:50%;border:3px solid var(--lh-red);color:var(--lh-red);display:grid;place-items:center;margin:0 auto 18px">${icon('check', 38, 'stroke-width="2.6"')}</div>
        <h2 style="font-size:20px;margin:0 0 8px">Thêm thiết bị thành công!</h2><p class="t-body" style="color:var(--text-2);margin:0">Thiết bị của bạn đã được kết nối và sẵn sàng sử dụng.</p></div>
        <div class="card card--pad stack"><div class="row"><span class="dev-icon dev-icon--lg"><img src="assets/img/washer.png" alt="" style="height:48px;mix-blend-mode:multiply"></span><div><div class="t-cap">Loại thiết bị</div><b>Máy giặt</b></div></div>
        ${field({ label: 'Tên thiết bị', name: 'newName', value: APP.form.newName ?? 'Máy giặt phòng giặt' })}</div></div>
        <div class="footer-cta"><button class="btn" data-act="finishAdd" data-arg="${v}">Hoàn tất</button></div>`
    })
  },

  requestAccess: {
    title: 'Yêu cầu quyền truy cập', group: 3,
    demos: [['Gửi thành công', 'reqOk'], ['Lỗi kết nối', 'reqErr']],
    render: () => ({
      html: `${navbar('Yêu cầu quyền truy cập')}<div class="scroll center">
        <div style="width:120px;height:120px;border-radius:50%;background:var(--lh-red-soft);border:4px solid var(--lh-red-tint);color:var(--lh-red);display:grid;place-items:center;margin:26px auto 22px">${icon('lockUser', 46, 'stroke-width="1.6"')}</div>
        <h2 style="font-size:18px;margin:0 0 10px">Thiết bị đã có chủ sở hữu</h2>
        <p class="t-body" style="color:var(--text-2);margin:0 20px 24px">Vui lòng yêu cầu quyền truy cập để điều khiển thiết bị này.</p>
        <div class="list-item" style="text-align:left"><span class="dev-icon dev-icon--lg" style="border-radius:12px"><img src="assets/img/washer.png" alt="" style="height:46px;mix-blend-mode:multiply"></span>
        <div><div class="list-item__title" style="font-weight:600">Luxhovo Hub Pro v2</div><div class="list-item__sub">LUX-8821-X9</div></div></div></div>
        <div class="footer-cta"><button class="btn" data-act="reqOk">Gửi yêu cầu</button></div>`
    })
  },

  otherDevice: {
    title: 'Thêm thiết bị khác', group: 3, states: ['Mặc định', 'Thiếu thông tin'],
    onState: (i) => { APP.errors = i === 1 ? { oName: 'Vui lòng nhập tên sản phẩm' } : {}; },
    render: () => ({
      html: `${navbar('Thêm thiết bị khác')}<div class="scroll"><form class="stack" style="gap:14px" data-submit="otherDevice" novalidate>
        ${field({ label: 'Tên sản phẩm', name: 'oName', ph: 'Ví dụ: Tủ lạnh SamSung', req: true, err: APP.errors.oName })}
        ${selectField({ label: 'Loại thiết bị', name: 'oType', options: ['Tủ lạnh', 'Máy giặt', 'Điều hòa', 'Đèn', 'Tivi', 'Khác'], ph: 'Chọn loại thiết bị' })}
        ${selectField({ label: 'Hãng', name: 'oBrand', options: ['SamSung', 'LG', 'Panasonic', 'Sony', 'Electrolux', 'Khác'], ph: 'Chọn hãng' })}
        ${field({ label: 'Nhà phân phối', name: 'oDist', ph: 'Tên công ty nhập khẩu' })}
        ${field({ label: 'Nơi mua', name: 'oWhere', ph: 'Tên cửa hàng hoặc địa chỉ' })}
        <div class="card card--pad stack" style="gap:12px"><div class="row" style="gap:8px"><span class="red">${icon('shield', 20)}</span><b>Thông tin bảo hành</b></div>
          ${field({ label: 'Ngày hết hạn bảo hành', name: 'oExpire', type: 'date', grey: true })}
          <div class="field"><label>Thông tin liên hệ bảo hành</label>
          <div class="input input--grey">${icon('user', 16)}<b style="font-size:13px;width:62px">Tên</b><input data-model="oCName" placeholder="AnhDao" value="${esc(APP.form.oCName || '')}"></div>
          <div class="input input--grey">${icon('globe', 16)}<b style="font-size:13px;width:62px">Website</b><input data-model="oWeb" placeholder="http.." value="${esc(APP.form.oWeb || '')}"></div>
          <div class="input input--grey">${icon('phone', 16)}<b style="font-size:13px;width:62px">SĐT</b><input data-model="oPhone" placeholder="0987213216" inputmode="tel" value="${esc(APP.form.oPhone || '')}"></div></div>
        </div><button type="submit" hidden></button></form></div>
        <div class="footer-cta"><button class="btn" data-act="submitForm" data-arg="otherDevice">Thêm thiết bị</button></div>`
    })
  },

  otherInfo: {
    title: 'Thông tin thiết bị khác', group: 3,
    render: (p) => {
      const o = APP.others.find((x) => x.id === p.id) || APP.others[0];
      const segs = Array.from({ length: 10 }, (_, i) => ({ v: 1, color: i < Math.round(o.pct / 10) ? 'var(--lh-red)' : 'var(--lh-red-tint)' }));
      return {
        html: `${navbar('Thông tin thiết bị')}<div class="scroll">
        <div class="card">${[['Tên sản phẩm', o.product], ['Loại sản phẩm', o.type], ['Hãng', o.brand], ['Nhà phân phối', o.dist], ['Nơi mua', o.where], ['Phòng', roomName(o.room)]].map(([k, val]) => `<div class="kv"><span class="kv__k">${k}</span><span class="kv__v">${esc(val)}</span></div>`).join('')}</div>
        <div class="card card--pad" style="margin-top:14px"><p class="center" style="margin:0 0 12px;font-weight:500">Thông tin bảo hành</p>
          <div class="warranty">${donut(segs, `<b style="font-size:16px">${o.pct}%</b>`, { size: 96, stroke: 13, gap: 3 })}<b style="font-size:18px">Còn ${o.left} ngày bảo hành</b></div>
          <div class="contact-split"><div class="row" style="align-items:flex-start;gap:8px">${icon('clock', 22)}<div><div class="t-body">Ngày hết hạn bảo hành</div><div class="t-cap">${o.expire}</div></div></div>
          <div class="row" style="align-items:flex-start;gap:8px">${icon('phone', 20)}<div><div class="t-body">Thông tin liên hệ</div><div class="t-cap">${o.contact}</div></div></div></div></div></div>
        <div class="footer-cta"><button class="btn" data-act="toast" data-arg="Đã lưu chỉnh sửa (mô phỏng)">Chỉnh sửa</button>
        <button class="btn" data-act="askDeleteOther" data-arg="${o.id}">Xóa thiết bị</button></div>`
      };
    }
  },

  /* ------------------------------------------------ DEVICE CONTROL */
  control: {
    title: 'Điều khiển thiết bị', group: 4, states: ['Bật (Online)', 'Tắt (Offline)', 'Mất kết nối'],
    demos: [['Gửi lệnh bị lỗi', 'failCommand']],
    stateIndex: (p) => { const d = getDev(p.id); return d.status === 'on' ? 0 : d.status === 'off' ? 1 : 2; },
    onState: (i, p) => { getDev(p.id).status = ['on', 'off', 'dis'][i]; },
    render: (p) => {
      const d = getDev(p.id); const tab = APP.ui.ctab || 'control';
      const label = d.status === 'on' ? ['ONLINE', 'var(--success)'] : d.status === 'off' ? ['OFFLINE', 'var(--g45)'] : ['DISCONNECT', 'var(--g45)'];
      const product = `<div class="product">${d.type === 'washer' ? '<img src="assets/img/washer.png" alt="Máy giặt Luxhovo">' : `<span style="color:var(--text-3)">${icon(DEVICE_META[d.type].icon, 110, 'stroke-width="1"')}</span>`}
        <span class="tag chip-status" style="color:${label[1]}">● ${label[0]}</span></div>
        <div class="center" style="margin-top:16px"><div style="font-size:20px;font-weight:700">LUX HOVO ${esc(d.name)}</div>
        <div class="t-cap" style="margin-top:4px;line-height:1.5">Model: ${d.model}<br>S/N: ${d.serial}</div></div>`;
      let body = '';
      if (tab === 'control') {
        body = `${product}<div class="power-wrap" style="padding-top:6px">
          <button class="power ${d.status === 'on' ? 'is-on' : 'is-off'}" style="width:110px;height:110px;margin-top:22px" ${d.status === 'dis' || APP.ui.sending ? 'disabled' : ''} data-act="power" data-arg="${d.id}" aria-label="Bật/tắt">${icon('power', 44, 'stroke-width="2.6"')}</button>
          ${APP.ui.sending ? `<p class="t-cap row" style="gap:6px;margin-top:16px">${icon('refresh', 14, 'class="spin"')} Đang kết nối...</p>` : ''}
          ${d.status === 'dis' ? `<p class="t-body center" style="color:var(--text-2);margin:18px 12px 12px">Thiết bị đang mất kết nối. Hãy kiểm tra nguồn điện và Wi-Fi của thiết bị rồi thử lại.</p>
            <button class="btn btn--outline btn--sm" style="width:auto;padding:0 18px" data-go="wifiGuide" data-p='${attr({ id: d.id })}'>${icon('wifi', 18)} Cấu hình lại Wi-Fi</button>` : ''}</div>`;
      } else if (tab === 'energy') {
        body = energyDeviceBlock(d);
      } else {
        body = `${product}<div class="stack" style="margin-top:18px">${APP.parts.map((pt, i) => {
          const c = pt.used >= 90 ? 'var(--lh-red)' : pt.used >= 75 ? 'var(--warning)' : 'var(--text)';
          return `<div class="card part"><div class="row row--between"><div class="row" style="gap:10px"><span class="part__ico">${icon(pt.ico, 20)}</span><span class="part__name">${pt.name}</span></div>
            <button class="icon-btn" style="width:34px;height:34px" data-act="resetPart" data-arg="${i}" aria-label="Đặt lại">${icon('refresh', 18)}</button></div>
            <div class="progress" style="margin:12px 0 8px"><i style="width:${pt.used}%;background:${c}"></i></div>
            <div style="font-size:12.5px;color:${c === 'var(--text)' ? 'var(--text)' : c}">${pt.used}% đã dùng</div>
            ${pt.warn ? `<div class="row t-cap" style="gap:6px;color:var(--text);margin-top:4px"><span style="color:var(--warning)">${icon('alert', 15)}</span>${pt.warn}</div>` : ''}
            <div class="row t-cap" style="gap:6px;margin-top:4px"><span class="red">${icon('clock', 14)}</span>${pt.left}</div></div>`;
        }).join('')}</div>`;
      }
      return {
        html: `<div style="position:relative">${navbar('Điều khiển thiết bị', { right: `<button class="icon-btn" data-act="ctlMenu" aria-label="Tùy chọn">${icon('moreV', 22)}</button>` })}
        ${APP.ui.ctlMenu ? `<div class="dropdown menu-pop">
          <button data-go="deviceInfo" data-p='${attr({ id: d.id })}'>${icon('info', 18)} Thông tin thiết bị</button>
          <button data-go="members" data-p='${attr({ id: d.id })}'>${icon('users', 18)} Thành viên thiết bị</button>
          <button data-go="wifiGuide" data-p='${attr({ id: d.id })}'>${icon('wifi', 18)} Đổi wifi thiết bị</button>
          <button data-go="advanced" data-p='${attr({ id: d.id })}'>${icon('gears', 18)} Cài đặt nâng cao</button>
          <button data-act="askDeleteDevice" data-arg="${d.id}">${icon('trash', 18)} Xóa thiết bị</button></div>` : ''}</div>
        ${tabsHTML([['control', 'Điều khiển'], ['energy', 'Năng lượng'], ['parts', 'Linh kiện']], tab, 'ctab')}
        <div class="scroll" style="padding-top:16px">${body}</div>`
      };
    }
  },

  deviceInfo: {
    title: 'Thông tin chi tiết thiết bị', group: 4,
    render: (p) => {
      const d = getDev(p.id);
      return {
        html: `${navbar('Thông tin thiết bị')}<div class="scroll">
        <div class="product" style="background:var(--surface-3)">${d.type === 'washer' ? '<img src="assets/img/washer.png" alt="">' : `<span style="color:var(--text-3)">${icon(DEVICE_META[d.type].icon, 110, 'stroke-width="1"')}</span>`}
        <span class="tag chip-status ${statusCls(d.status)}">● ${statusLabel(d.status)}</span></div>
        <div class="row row--between" style="margin:18px 0 12px"><h2 style="margin:0;font-size:22px;text-transform:uppercase">${esc(d.product)}</h2><button class="icon-btn" data-act="renameDevice" data-arg="${d.id}" aria-label="Đổi tên">${icon('pencil', 20)}</button></div>
        <div class="card">${[['Tên thiết bị', d.name], ['Tên model', d.model], ['Số serial', d.serial], ['Loại sản phẩm', DEVICE_META[d.type].label], ['Phòng', roomName(d.room)],
          ['Trạng thái', d.status === 'dis' ? '<span class="muted">● Mất kết nối</span>' : '<span style="color:var(--success)">● Online</span>'], ['Ngày thêm', d.added], ['Thời gian bảo hành', d.warranty]]
          .map(([k, val]) => `<div class="kv"><span class="kv__k">${k}</span><span class="kv__v">${k === 'Trạng thái' ? val : esc(val)}</span></div>`).join('')}</div>
        <button class="list-item" style="margin-top:14px" data-act="toast" data-arg="Đang mở hướng dẫn sử dụng (mô phỏng)"><span class="tile-ico tile-ico--round">${icon('book', 20)}</span><span class="grow">Hướng dẫn sử dụng</span><span class="chev">${icon('chevR', 18)}</span></button>
        <button class="list-item" style="margin-top:10px" data-go="energyDetail" data-p='${attr({ id: d.id })}'><span class="tile-ico tile-ico--round">${icon('bolt', 18)}</span><span class="grow">Chi tiết năng lượng</span><span class="chev">${icon('chevR', 18)}</span></button></div>`
      };
    }
  },

  members: {
    title: 'Thành viên thiết bị', group: 4, states: ['Thành viên', 'Chờ duyệt (có yêu cầu)', 'Chờ duyệt (trống)'],
    onState: (i) => { APP.ui.mtab = i === 0 ? 'members' : 'pending'; APP.ui.noReq = i === 2; },
    stateIndex: () => APP.ui.mtab === 'pending' ? (APP.ui.noReq ? 2 : 1) : 0,
    render: () => {
      const tab = APP.ui.mtab || 'members'; const reqs = APP.ui.noReq ? [] : APP.requests;
      const body = tab === 'members'
        ? `<div class="t-cap" style="margin:4px 0 10px">Tất cả thành viên (${APP.members.length})</div><div class="stack">${APP.members.map((m) => `
          <button class="list-item" data-go="memberDetail" data-p='${attr({ id: m.id })}'><img class="avatar ${m.role === 'owner' ? 'avatar--owner' : ''}" src="${m.avatar}" alt="">
          <div class="grow"><div class="list-item__title">${esc(m.name)} ${m.me ? '<span class="badge badge--soft">BẠN</span>' : ''}</div><div class="list-item__sub">${m.role === 'owner' ? 'Chủ sở hữu' : 'Thành viên'}</div></div><span class="chev">${icon('chevR', 18)}</span></button>`).join('')}</div>`
        : `<div class="row row--between t-cap" style="margin:4px 0 10px"><span>Yêu cầu truy cập</span><span>${reqs.length} yêu cầu</span></div>
          ${reqs.length ? `<div class="stack">${reqs.map((r) => `<div class="card card--pad"><div class="row"><img class="avatar" src="${r.avatar}" alt=""><b class="grow" style="font-weight:500">${esc(r.name)}</b><span class="t-cap">${r.time}</span></div>
          <div class="btn-row" style="margin:12px 0 0 56px"><button class="btn btn--sm" data-act="acceptReq" data-arg="${r.id}">Chấp nhận</button><button class="btn btn--outline btn--sm red" data-act="askRejectReq" data-arg="${r.id}">Từ chối</button></div></div>`).join('')}</div>`
          : '<p class="center t-body" style="color:var(--text-2);margin-top:20px">Chưa có yêu cầu nào đang chờ duyệt</p>'}`;
      return {
        html: `${navbar('Thành viên thiết bị')}${tabsHTML([['members', 'Thành viên'], ['pending', 'Đang chờ duyệt']], tab, 'mtab')}
        <div class="scroll" style="padding-top:12px">${body}</div>${tab === 'members' ? `<div class="footer-cta"><button class="btn" data-go="addMember">${icon('userPlus', 20)} Thêm thành viên</button></div>` : ''}`
      };
    }
  },

  memberDetail: {
    title: 'Chi tiết & phân quyền thành viên', group: 4,
    render: (p) => {
      const m = APP.members.find((x) => x.id === p.id) || APP.members[1];
      const role = APP.ui.role || m.role;
      return {
        html: `${navbar('Thành viên thiết bị')}<div class="scroll">
        <div class="card card--pad center"><img class="avatar avatar--xl ${m.role === 'owner' ? 'avatar--owner' : ''}" src="${m.avatar}" alt="" style="margin:4px auto 10px;display:block">
        <b style="font-weight:500">${esc(m.name)}</b><div class="t-cap" style="margin-top:2px">${esc(m.email)}</div></div>
        ${m.me ? '<div class="card card--pad center t-body" style="margin-top:14px">Bạn đang là chủ sở hữu của thiết bị này</div>' : `
        <h3 style="font-size:13px;letter-spacing:.06em;color:var(--text-2);margin:22px 0 10px">CHỌN QUYỀN</h3>${roleCards(role)}`}</div>
        ${m.me ? '' : `<div class="footer-cta"><button class="btn" data-act="saveRole" data-arg="${m.id}">Lưu</button><button class="btn" data-act="askRemoveMember" data-arg="${m.id}">Xóa thành viên</button></div>`}`
      };
    }
  },

  addMember: {
    title: 'Thêm thành viên', group: 4,
    demos: [['Thành công', 'demoMemberOk'], ['Email không hợp lệ', 'demoMemberInvalid'], ['Người dùng đã tham gia', 'demoMemberJoined'], ['Email không tồn tại', 'demoMemberMissing']],
    render: () => ({
      html: `${navbar('Thêm thành viên')}<div class="scroll">
        <h3 style="font-size:13px;letter-spacing:.06em;margin:6px 0 10px">NGƯỜI NHẬN</h3>
        <div class="input">${icon('at', 18, 'style="color:var(--text-3)"')}<input type="email" placeholder="Nhập email" data-model="mEmail" value="${esc(APP.form.mEmail || '')}"></div>
        <h3 style="font-size:13px;letter-spacing:.06em;margin:22px 0 10px">CHỌN QUYỀN</h3>${roleCards(APP.ui.role || 'member')}</div>
        <div class="footer-cta"><button class="btn" data-act="addMember">Thêm thành viên</button></div>`
    })
  },

  wifiGuide: {
    title: 'Cấu hình Wi-Fi – hướng dẫn', group: 4,
    render: (p) => ({
      html: `${navbar('Cấu hình Wifi')}<div class="scroll">
        <h2 style="font-size:21px;margin:4px 0 8px">Kết nối thiết bị LUX HOVO</h2><p class="t-body" style="color:var(--text-2);margin:0 0 18px">Thực hiện theo các bước sau để kết nối với thiết bị của bạn.</p>
        <div class="card card--pad row" style="justify-content:space-around;padding:26px 12px">
          <div class="center"><span class="tile-ico tile-ico--grey" style="width:52px;height:52px;margin:0 auto 8px">${icon('phoneLine', 26)}</span><span class="t-cap">Điện thoại của bạn</span></div>
          <div style="flex:1;height:2px;background:linear-gradient(90deg,transparent,var(--lh-red),transparent);margin:0 8px 22px"></div>
          <div class="center"><span style="width:52px;height:52px;border-radius:50%;background:var(--lh-red);color:#fff;display:grid;place-items:center;margin:0 auto 8px">${icon('wifi', 26)}</span><span class="t-cap red">Wifi Luxhovo</span></div></div>
        <div class="steps" style="margin-top:24px">${['Kiểm tra thông tin WiFi trên thiết bị, xem tên WiFi (SSID) và mật khẩu được in trên tem của sản phẩm.', 'Mở Cài đặt Wi-Fi trên điện thoại.',
          'Kết nối với mạng có tên <span class="red">LUXHOVO_DEVICE_XXXX</span>', 'Quay lại ứng dụng này sau khi đã kết nối.'].map((t, i) => `<div class="step"><span class="step__n">${i + 1}</span><span>${t}</span></div>`).join('')}</div></div>
        <div class="footer-cta"><button class="btn" data-go="wifiPick" data-p='${attr(p)}'>Cài đặt Wifi</button></div>`
    })
  },

  wifiPick: {
    title: 'Chọn mạng Wi-Fi', group: 4,
    render: (p) => ({
      html: `${navbar('Chọn mạng WiFi')}<div class="scroll"><p class="t-cap" style="margin:0 0 18px">Vui lòng chọn mạng WiFi bạn muốn kết nối</p>
        <b style="font-size:14px;font-weight:500">Mạng khả dụng</b><div class="stack" style="margin-top:12px">
        ${APP.wifi.map((w) => `<button class="wifi-item ${APP.form.ssid === w.ssid ? 'is-active' : ''}" data-act="pickWifi" data-arg="${w.ssid}">
          <span class="tile-ico ${APP.form.ssid === w.ssid ? '' : 'tile-ico--grey'}">${icon(['wifi1', 'wifi2', 'wifi'][w.level - 1], 18)}</span>${w.ssid}
          ${w.level === 1 ? '' : `<span style="margin-left:auto;color:var(--text-3)">${icon('lock', 16)}</span>`}</button>`).join('')}</div>
        <button class="btn btn--ghost" style="margin-top:12px" data-act="toast" data-arg="Đang quét lại mạng...">${icon('refresh', 16)} Quét lại</button></div>`
    })
  },

  wifiPassword: {
    title: 'Nhập mật khẩu Wi-Fi', group: 4, states: ['Mặc định', 'Bỏ trống mật khẩu'],
    onState: (i) => { APP.errors = i === 1 ? { wpass: 'Vui lòng nhập mật khẩu WiFi' } : {}; APP.form.ssid = APP.form.ssid || 'Home_Ultra_5G'; },
    render: () => ({
      html: `${navbar('Kết nối WiFi')}<div class="scroll"><p class="t-cap" style="margin:0 0 18px">Vui lòng nhập mật khẩu để kết nối wifi</p>
        <b style="font-size:14px;font-weight:500">Tên WiFi</b>
        <div class="wifi-item is-active" style="margin:10px 0 18px"><span class="tile-ico">${icon('wifi', 18)}</span>${esc(APP.form.ssid || 'Home_Ultra_5G')}<span class="pill-sel" style="margin-left:auto">Selected</span></div>
        ${field({ label: 'Mật khẩu WiFi', name: 'wpass', type: 'password', ph: 'WiFi Password', icon: 'lock', eye: true, err: APP.errors.wpass })}</div>
        <div class="footer-cta"><button class="btn" data-act="wifiConnect">Kết nối</button></div>`
    })
  },

  wifiConnecting: {
    title: 'Đang kết nối Wi-Fi', group: 4,
    demos: [['Kết nối thành công', 'wifiOk'], ['Kết nối thất bại', 'wifiFail']],
    render: () => ({
      html: `${navbar('Cấu hình Wifi', { back: false })}<div class="scroll center">${progressRing(APP.ui.progress || 0)}
        <h2 style="font-size:22px;margin:0 0 10px">Đang kết nối..</h2><p class="t-body" style="color:var(--text-2);margin:0 24px 26px">Vui lòng giữ điện thoại gần thiết bị và đảm bảo Wi-Fi của bạn ổn định.</p>
        <div class="list-item" style="text-align:left"><span class="dev-icon"><img src="assets/img/washer.png" alt="" style="height:30px;mix-blend-mode:multiply"></span><div><div class="list-item__title" style="font-weight:600">Luxhovo Pro v2</div><div class="list-item__sub">Đang kết nối..</div></div></div></div>
        <div class="footer-cta"><button class="btn" data-act="cancelProgress">Hủy</button></div>`
    })
  },

  advanced: {
    title: 'Cài đặt nâng cao', group: 4,
    demos: [['Thao tác thành công', 'advOk'], ['Thao tác lỗi', 'advErr']],
    render: (p) => ({
      html: `${navbar('Cài đặt nâng cao')}<div class="scroll"><div class="stack" style="gap:14px">
        <div class="card card--pad"><div class="row" style="align-items:flex-start"><span class="tile-ico">${icon('refresh', 20)}</span><div><b>Khởi động lại thiết bị</b>
        <p class="t-body" style="color:var(--text-2);margin:6px 0 14px;font-size:13px">Thiết bị sẽ xóa Wi-Fi hiện tại và chuyển về chế độ phát Wi-Fi để kết nối lại. Quyền sở hữu và thành viên không thay đổi.</p></div></div>
        <button class="btn btn--sm" data-act="askAdvanced" data-arg="restart">Khởi động lại</button></div>
        <div class="card card--pad"><div class="row" style="align-items:flex-start"><span class="tile-ico">${icon('gears', 20)}</span><div><b>Khôi phục cài đặt gốc</b>
        <p class="t-body" style="color:var(--text-2);margin:6px 0 14px;font-size:13px">Thao tác này sẽ xóa quyền truy cập và WiFi hiện tại. Sau khi thực hiện, thiết bị sẽ không còn chủ sở hữu và cần được cấu hình lại.</p></div></div>
        <button class="btn btn--sm" data-act="askAdvanced" data-arg="reset">Khôi phục</button></div></div></div>`
    })
  },

  /* ------------------------------------------------ HOME & ROOM */
  homeManage: {
    title: 'Quản lý nhà', group: 5,
    render: () => ({
      html: `${navbar('Quản lý nhà', { right: `<button class="icon-btn" data-act="addHome" aria-label="Thêm nhà">${icon('plus', 22)}</button>` })}<div class="scroll"><div class="stack">
        ${APP.homes.map((h, i) => {
          const rc = APP.rooms.filter((r) => r.home === h.id).length; const dc = APP.devices.filter((d) => d.home === h.id).length + APP.others.filter((d) => d.home === h.id).length;
          return `<button class="list-item" data-go="homeDetail" data-p='${attr({ i })}'><span class="tile-ico">${icon('homeFill', 18)}</span><div class="grow"><div class="list-item__title">${esc(h.name)} ${i === APP.homeIdx ? '<span class="badge badge--soft">Đang dùng</span>' : ''}</div>
            <div class="list-item__sub">${rc} phòng | ${dc} thiết bị</div></div><span class="chev">${icon('chevR', 18)}</span></button>`;
        }).join('')}</div></div>`
    })
  },

  homeDetail: {
    title: 'Chi tiết nhà', group: 5,
    render: (p) => {
      const i = p.i ?? APP.homeIdx; const h = APP.homes[i] || APP.homes[0];
      const rc = APP.rooms.filter((r) => r.home === h.id).length; const dc = APP.devices.filter((d) => d.home === h.id).length + APP.others.filter((d) => d.home === h.id).length;
      return {
        html: `${navbar('Quản lý nhà')}<div class="scroll"><b style="font-weight:500">${esc(h.name)}</b><div class="t-cap" style="margin:2px 0 16px">${rc} phòng | ${dc} thiết bị</div>
        <div class="stack"><button class="list-item" data-act="editHome" data-arg="${i}"><span class="grow">Tên nhà</span><span class="t-cap">${esc(h.name)}</span><span class="chev">${icon('chevR', 18)}</span></button>
        <button class="list-item" data-act="openHomeRooms" data-arg="${i}"><span class="grow">Quản lý phòng</span><span class="chev">${icon('chevR', 18)}</span></button>
        <button class="list-item" data-act="openHomeDevices" data-arg="${i}"><span class="grow">Quản lý thiết bị</span><span class="chev">${icon('chevR', 18)}</span></button></div></div>
        <div class="footer-cta"><button class="btn" data-act="askDeleteHome" data-arg="${i}">Xóa nhà</button></div>`
      };
    }
  },

  rooms: {
    title: 'Quản lý phòng', group: 5, states: ['Có phòng', 'Chưa có phòng'],
    render: (p, v) => {
      const rooms = v === 1 ? [] : homeRooms();
      return {
        html: `${navbar('Quản lý phòng', { right: `<button class="icon-btn" data-act="addRoom" aria-label="Thêm phòng"><span style="width:26px;height:26px;border-radius:50%;background:var(--text);color:var(--bg);display:grid;place-items:center">${icon('plus', 16, 'stroke-width="2.6"')}</span></button>` })}
        <div class="scroll">${rooms.length ? `<div class="stack">${rooms.map(roomCard).join('')}</div>` : emptyCard('Chưa có phòng nào', 'Nhấn + ở góc trên để tạo phòng đầu tiên cho ngôi nhà của bạn.')}</div>`
      };
    }
  },

  roomDetail: {
    title: 'Thiết bị trong phòng', group: 5, states: ['Có thiết bị', 'Phòng trống'],
    render: (p, v) => {
      const r = APP.rooms.find((x) => x.id === p.id) || homeRooms()[0] || APP.rooms[0];
      const devs = v === 1 ? [] : APP.devices.filter((d) => d.room === r.id); const oth = v === 1 ? [] : APP.others.filter((d) => d.room === r.id);
      const on = devs.filter((d) => d.status === 'on').length;
      return {
        html: `${navbar(esc(r.name), { right: `<button class="icon-btn" data-go="roomSettings" data-p='${attr({ id: r.id })}' aria-label="Cài đặt phòng">${icon('gear', 20)}</button>` })}<div class="scroll">
        <div class="room-card" style="margin-bottom:4px"><div class="room-card__img">${roomArt(r.kind, 130)}<div class="room-card__label"><b>${esc(r.name)}</b><span>${on}/${devs.length} đang ON</span></div></div></div>
        ${!devs.length && !oth.length ? `<div style="margin-top:16px">${emptyCard('Chưa có thiết bị nào', 'Bạn chưa thêm thiết bị nào vào phòng.')}</div>` : ''}
        ${devs.length ? `<div class="section-head"><h2 class="h-section">Thiết bị LUX HOVO</h2></div><div class="dev-grid">${devs.map(devCard).join('')}</div>` : ''}
        ${oth.length ? `<div class="section-head"><h2 class="h-section">Thiết bị khác</h2></div><div class="dev-grid">${oth.map((o) => `<div class="dev-card" style="min-height:120px" data-go="otherInfo" data-p='${attr({ id: o.id })}'>
          <span class="dev-card__more">${icon('moreH', 20)}</span><span class="tile-ico tile-ico--grey">${icon('robot', 20)}</span><div class="dev-card__name">${esc(o.name)}</div><div class="dev-card__room">${esc(o.brand)}</div></div>`).join('')}</div>` : ''}</div>`
      };
    }
  },

  roomSettings: {
    title: 'Đổi tên / xóa phòng', group: 5,
    render: (p) => {
      const r = APP.rooms.find((x) => x.id === p.id) || APP.rooms[0];
      return {
        html: `${navbar(esc(r.name))}<div class="scroll"><div class="room-card"><div class="room-card__img">${roomArt(r.kind, 120)}</div></div>
        <button class="list-item" style="margin-top:14px" data-act="renameRoom" data-arg="${r.id}"><b class="grow" style="font-weight:500">Tên phòng</b><span class="t-body">${esc(r.name)}</span>${icon('pencil', 18)}</button></div>
        <div class="footer-cta"><button class="btn" data-act="askDeleteRoom" data-arg="${r.id}">Xóa phòng</button></div>`
      };
    }
  },

  /* ------------------------------------------------ UTILITIES */
  utilities: {
    title: 'Tiện ích', group: 6,
    render: () => ({
      tab: 'utilities',
      html: `<div class="topbar"><h1 class="h-page">Tiện ích</h1></div><div class="scroll"><div class="stack" style="gap:14px">
        ${[['energy', 'bolt', 'Quản lý năng lượng', 'Theo dõi mức tiêu thụ điện, xem biểu đồ, phân tích và tối ưu hóa sử dụng năng lượng'],
          ['bills', 'dollar', 'Quản lý hóa đơn', 'Tải hóa đơn, xem hóa đơn và chi tiết thanh toán'],
          ['cost', 'edit', 'Cài đặt chi phí', 'Thiết lập đơn giá điện tự nhập hoặc theo biểu giá bậc thang EVN']].map(([go, ic, t, d]) =>
          `<button class="list-item" style="padding:20px 18px;border-radius:20px;align-items:center" data-go="${go}"><span class="tile-ico tile-ico--round">${icon(ic, 20, ic === 'dollar' ? 'stroke-width="2.2"' : '')}</span>
          <div class="grow"><div style="font-weight:600;font-size:17px">${t}</div><div class="t-body" style="color:var(--text-2);margin-top:4px;font-size:13.5px">${d}</div></div><span class="chev">${icon('chevR', 18)}</span></button>`).join('')}
        </div></div>`
    })
  },

  energy: {
    title: 'Quản lý năng lượng', group: 6, states: ['Có dữ liệu', 'Chưa có dữ liệu', 'Lỗi tải dữ liệu'],
    render: (p, v) => {
      const per = APP.ui.period || 'Ngày'; const set = ENERGY[per]; const devs = homeDevices().filter((d) => d.kwh > 0);
      const costCard = `<div class="card card--pad" style="position:relative;overflow:hidden"><div class="row row--between"><span class="tile-ico tile-ico--round tile-ico--grey" style="width:34px;height:34px">${icon('dollar', 16, 'stroke-width="2.4"')}</span>
        <b>Chi phí điện năng</b><button class="icon-btn" style="width:34px;height:34px" data-go="cost" aria-label="Cài đặt chi phí">${icon('moreH', 20)}</button></div>
        ${v === 2 ? `<div style="margin-top:8px">${errBox('Không thể tải dữ liệu', '')}</div>` : `<div class="center" style="font-size:36px;font-weight:700;margin-top:8px">${v === 1 ? 0 : set.cost} <span style="font-size:18px;font-weight:500">VND</span></div>`}</div>`;
      const ratio = `<div class="card card--pad"><b>Tỷ lệ tiêu thụ điện</b><div style="margin-top:16px">${v === 2 ? errBox() : v === 1
        ? `${donut([], `<div><div class="t-cap" style="color:var(--text)">${set.ringLbl}</div><b style="font-size:22px">0</b> <small>kWh</small></div>`)}<div class="nodata" style="margin-top:18px">Chưa có dữ liệu tiêu thụ</div>`
        : `${donut([{ v: 45, color: 'var(--g80)' }, { v: 20, color: 'var(--g15)' }, { v: 20, color: 'var(--space-black)' }, { v: 15, color: 'var(--lh-red)' }],
          `<div><div class="t-cap" style="color:var(--text)">${set.ringLbl}</div><b style="font-size:24px">${set.ring}</b> <small>kWh</small></div>`)}
          <div class="legend"><span><i style="background:var(--space-black)"></i>Máy giặt<b>45%</b></span><span><i style="background:var(--g80)"></i>Tủ lạnh<b>20%</b></span>
          <span><i style="background:var(--lh-red)"></i>Lò nướng<b>20%</b></span><span><i style="background:var(--g15)"></i>Máy hút mùi<b>15%</b></span></div>`}</div></div>`;
      const chart = `<div class="card card--pad"><div class="chart-head"><div><b style="font-weight:500">${set.title}</b><div class="big-num">${v ? 0 : set.total}<small>kWh</small></div></div>
        <button class="select-sm" data-act="chartType">${APP.ui.chart === 'line' ? 'Đường' : 'Cột'} ${icon('chevD', 14)}</button></div>
        <div style="margin-top:12px">${v === 2 ? errBox() : v === 1 ? '<div class="nodata">Chưa có dữ liệu tiêu thụ</div>' : (APP.ui.chart === 'line' ? areaChart(set) : barChart(set))}</div></div>`;
      const list = v === 2 ? `<div class="empty">${errBox()}</div>` : v === 1 ? emptyCard('Chưa có thiết bị nào', 'Bạn chưa có thiết bị nào phát sinh điện năng.') :
        `<div class="stack">${devs.map((d) => `<button class="card usage-row" style="text-align:left;width:100%" data-go="energyDetail" data-p='${attr({ id: d.id })}'>
          <div class="row">${devIcon(d)}<div class="grow"><b style="font-size:13.5px">${esc(d.name)} ${esc(roomName(d.room).toLowerCase())}</b><div class="t-cap ${d.status === 'on' ? 'red' : ''}">${statusLabel(d.status)}</div></div><b>${d.kwh} kWh</b></div>
          <div class="progress" style="margin-top:12px"><i style="width:${d.share}%"></i></div><div class="usage-row__meta"><span>TỈ LỆ TIÊU THỤ</span><span>${d.share}%</span></div></button>`).join('')}</div>`;
      return {
        tab: 'utilities',
        html: `${navbar('Quản lý năng lượng', { right: `<button class="icon-btn" data-act="toast" data-arg="Chọn khoảng thời gian (mô phỏng)" aria-label="Lịch">${icon('calendar', 20)}</button>` })}
        <div class="scroll"><div class="stack" style="gap:14px">${segmentHTML(['Ngày', 'Tuần', 'Tháng', 'Năm'], per, 'period')}${costCard}${ratio}${chart}
        <div class="section-head" style="margin:6px 0 0"><h2 class="h-section" style="font-size:15px">Danh sách thiết bị</h2><button data-act="toast" data-arg="Đã sắp xếp theo mức tiêu thụ" aria-label="Sắp xếp">${icon('sort', 20)}</button></div>${list}</div></div>`
      };
    }
  },

  energyDetail: {
    title: 'Chi tiết năng lượng', group: 6,
    render: (p) => {
      const d = getDev(p.id);
      return { html: `${navbar('Chi tiết năng lượng', { right: `<button class="icon-btn" data-act="toast" data-arg="Chọn khoảng thời gian (mô phỏng)" aria-label="Lịch">${icon('calendar', 20)}</button>` })}<div class="scroll">${energyDeviceBlock(d)}</div>` };
    }
  },

  cost: {
    title: 'Cài đặt chi phí', group: 6,
    render: () => {
      const m = APP.price.mode;
      return {
        html: `${navbar('Cài đặt chi phí')}<div class="scroll"><div class="stack" style="gap:16px">
        <div class="card card--pad" style="border:1.5px solid ${m === 'custom' ? 'var(--lh-red)' : 'transparent'}"><button class="row" style="width:100%;text-align:left;align-items:flex-start" data-act="priceMode" data-arg="custom">
          <span class="tile-ico tile-ico--grey">${icon('edit', 20)}</span><div class="grow"><b style="font-weight:500">Giá tự nhập</b><div class="t-cap">Thiết lập một mức giá tùy chỉnh</div></div><span class="radio radio--red ${m === 'custom' ? 'is-on' : ''}"></span></button>
          <div class="row" style="margin-top:14px;gap:10px"><div class="input input--grey grow"><input inputmode="numeric" data-model="price" value="${esc(APP.form.price ?? APP.price.custom)}"><span class="t-cap">(VND/kWh)</span></div>
          <button class="btn" style="width:76px" data-act="savePrice">Lưu</button></div></div>
        <div class="card card--pad" style="border:1.5px solid ${m === 'evn' ? 'var(--lh-red)' : 'transparent'}"><button class="row" style="width:100%;text-align:left;align-items:flex-start" data-act="priceMode" data-arg="evn">
          <span class="tile-ico">${icon('bolt', 20)}</span><div class="grow"><b style="font-weight:500">Hệ thống mặc định</b><div class="t-cap">Biểu giá điện bậc thang 6 bậc theo EVN</div></div><span class="radio radio--red ${m === 'evn' ? 'is-on' : ''}"></span></button>
          <div style="background:var(--surface-2);border-radius:12px;margin-top:14px;overflow:hidden"><div class="kv" style="font-weight:500"><span>Khoảng bậc (kWh)</span><span>Giá (VND)</span></div>
          ${EVN_TIERS.map(([a, b]) => `<div class="kv"><span>${a}</span><span>${b}</span></div>`).join('')}</div></div></div></div>`
      };
    }
  },

  bills: {
    title: 'Quản lý hóa đơn', group: 6, states: ['Có hóa đơn', 'Chưa có hóa đơn'],
    render: (p, v) => {
      const list = v === 1 ? [] : APP.bills; const total = list.reduce((a, b) => a + b.amount, 0);
      const by = (t) => list.filter((b) => b.type === t).reduce((a, b) => a + b.amount, 0);
      return {
        tab: 'utilities',
        html: `${navbar('Quản lý hóa đơn', { right: `<button class="icon-btn" data-go="billFilter" aria-label="Lọc theo ngày">${icon('calendar', 20)}</button>` })}
        <div class="scroll"><div class="stack" style="gap:14px">${segmentHTML(['Ngày', 'Tuần', 'Tháng', 'Năm'], APP.ui.bperiod || 'Ngày', 'bperiod')}
        <div style="padding:6px 0">${donut(list.length ? Object.keys(BILL_META).map((k) => ({ v: by(k), color: BILL_META[k].color })) : [],
          `<div><div class="t-body">Tổng</div><b style="font-size:20px">${vnd(total)}</b> <small>Vnđ</small></div>`, { size: 180, stroke: 34, gap: 0 })}</div>
        <div class="card card--pad legend" style="margin:0">${Object.keys(BILL_META).map((k) => `<span style="align-items:flex-start"><i style="background:${BILL_META[k].color};margin-top:5px"></i><span style="display:block">${BILL_META[k].short}<br><span class="t-cap">${vnd(by(k))}Vnđ</span></span></span>`).join('')}</div>
        <div class="row row--between"><h2 class="h-section" style="font-size:15px">Danh sách hóa đơn</h2><button class="btn-red-pill" style="height:30px;padding:0 12px;font-size:12px" data-go="billCreate">${icon('plus', 14)} Tạo hóa đơn</button></div>
        ${list.length ? `<div class="stack" style="gap:10px">${list.map(billRow).join('')}</div>` : emptyCard('Chưa có hóa đơn nào', 'Nhấn “Tạo hóa đơn” để lưu hóa đơn điện, nước, internet của gia đình.')}</div></div>`
      };
    }
  },

  billCreate: {
    title: 'Tạo hóa đơn', group: 6, states: ['Mặc định', 'Chọn ngày'],
    onState: (i) => { APP.ui.cal = i === 1; },
    render: () => ({
      tab: 'utilities',
      html: `${navbar('Tạo hóa đơn')}<div class="scroll"><form class="stack" style="gap:14px" data-submit="billCreate" novalidate>
        ${selectField({ label: 'Loại hóa đơn', name: 'bType', options: Object.values(BILL_META).map((b) => b.label), ph: 'Chọn loại hóa đơn' })}
        ${field({ label: 'Số tiền (Vnđ)', name: 'bAmount', ph: '350.000', err: APP.errors.bAmount })}
        <div class="field"><label>Ngày lập hóa đơn</label><button type="button" class="input" data-act="toggleCal" style="justify-content:space-between"><span class="${APP.form.bDate ? '' : 'muted'}" style="font-size:14px">${APP.form.bDate || 'dd/mm/yyyy'}</span>${icon('calendar', 18)}</button></div>
        ${APP.ui.cal ? calendarHTML(APP.form.bDay ? [APP.form.bDay] : [18], 'pickBillDate') : ''}
        <div class="field"><label>Tải hình ảnh hóa đơn</label><button type="button" class="upload" data-act="toast" data-arg="Đã đính kèm ảnh hóa đơn (mô phỏng)"><span class="tile-ico tile-ico--round" style="margin:0 auto 10px">${icon('cameraPlus', 20)}</span>
        <b style="font-weight:500">Chạm để chụp ảnh hóa đơn</b><div class="t-cap" style="margin-top:4px">Hỗ trợ JPG, PNG, dung lượng tối đa 10MB</div></button></div><button type="submit" hidden></button></form></div>
        <div class="footer-cta"><button class="btn" data-act="submitForm" data-arg="billCreate">Lưu</button></div>`
    })
  },

  billFilter: {
    title: 'Lọc hóa đơn theo ngày', group: 6,
    render: () => ({
      tab: 'utilities',
      html: `${navbar('Quản lý hóa đơn')}<div class="scroll"><div class="field"><label>Chọn ngày</label><button class="input" data-act="toggleCal" style="justify-content:space-between"><span style="font-size:14px" class="${APP.form.fDay ? '' : 'muted'}">${APP.form.fDay ? `${String(APP.form.fDay).padStart(2, '0')}/05/2026` : 'dd/mm/yyyy'}</span>${icon('calendar', 18)}</button></div>
        <div style="margin-top:12px">${APP.ui.cal ? calendarHTML(APP.form.fDay ? [APP.form.fDay, APP.form.fDay + 1, APP.form.fDay + 2] : [], 'pickFilterDate') : `<div class="stack" style="gap:10px">${APP.bills.filter((b) => b.type === 'dien').map(billRow).join('')}${billRow({ id: 'b9', type: 'dien', amount: 500000, date: '15/04/2026' })}</div>`}</div></div>`
    })
  },

  billDetail: {
    title: 'Chi tiết hóa đơn', group: 6,
    render: (p) => {
      const b = APP.bills.find((x) => x.id === p.id) || APP.bills[0];
      return {
        tab: 'utilities',
        html: `${navbar('Chi tiết hóa đơn')}<div class="scroll"><div class="card card--pad center"><div class="t-body">${icon('dollar', 16, 'stroke-width="2.4" style="vertical-align:-3px"')} Số tiền (Vnđ)</div><div style="font-size:30px;font-weight:700;color:var(--lh-red);margin-top:4px">${vnd(b.amount)}</div></div>
        <div class="dev-grid" style="margin-top:12px"><div class="card card--pad">${icon('layers', 18)}<div class="t-cap" style="margin-top:12px">Loại hóa đơn</div><b style="font-weight:500;font-size:13.5px">${BILL_META[b.type].label}</b></div>
        <div class="card card--pad">${icon('calendar', 18)}<div class="t-cap" style="margin-top:12px">Ngày lập hóa đơn</div><b style="font-weight:500;font-size:13.5px">${b.date}</b></div></div>
        <div class="row row--between" style="margin:16px 0 10px"><b style="font-weight:500;font-size:14px">Hình ảnh hóa đơn</b><button class="red t-cap row" style="gap:4px;color:var(--lh-red)" data-act="toast" data-arg="Phóng to ảnh (mô phỏng)">${icon('search', 14)} Phóng to</button></div>
        <div class="receipt"><div class="receipt__paper"><b style="font-size:9px;text-align:center">LUX HOVO · ${BILL_META[b.type].short.toUpperCase()}</b>${'<i></i>'.repeat(4)}<i style="width:60%"></i>${'<i></i>'.repeat(5)}<i style="width:40%;margin-left:auto;background:#999"></i></div></div></div>
        <div class="footer-cta"><button class="btn" data-act="toast" data-arg="Đã mở chế độ chỉnh sửa (mô phỏng)">Chỉnh sửa</button><button class="btn" data-act="askDeleteBill" data-arg="${b.id}">Xóa hóa đơn</button></div>`
      };
    }
  },

  /* ------------------------------------------------ SUPPORT & PROFILE */
  support: {
    title: 'Yêu cầu dịch vụ', group: 7,
    render: () => ({
      html: `${navbar('Yêu cầu dịch vụ')}<div class="scroll"><h2 class="h-section" style="margin:4px 0 12px">Liên hệ nhanh</h2><div class="stack">
        ${[['phone', 'Hotline', '0234896513'], ['zalo', 'Zalo', '0132155465'], ['mail', 'Email', 'luxhovo@gmail.com']].map(([ic, t, v]) =>
          `<button class="list-item" data-act="toast" data-arg="Đang mở ${t}..."><span class="tile-ico tile-ico--round">${icon(ic, 20)}</span><div class="grow"><div class="red" style="font-size:14px">${t}</div><div style="font-size:14px;margin-top:2px">${v}</div></div><span class="red">${icon('chevR', 18)}</span></button>`).join('')}</div>
        <h2 class="h-section" style="margin:24px 0 12px">Gửi yêu cầu hỗ trợ</h2>
        <form class="stack" style="gap:14px" data-submit="support" novalidate>
          ${selectField({ label: 'Loại yêu cầu', name: 'sType', options: ['Bảo trì / bảo dưỡng', 'Sửa chữa thiết bị', 'Lắp đặt', 'Lỗi kết nối ứng dụng', 'Khác'], ph: 'Chọn loại yêu cầu' })}
          ${selectField({ label: 'Thiết bị liên quan', name: 'sDev', options: APP.devices.map((d) => `${d.name} – ${roomName(d.room)}`), ph: 'Chọn thiết bị (không bắt buộc)' })}
          <div class="field"><label>Mô tả vấn đề <span class="req">*</span></label><div class="input textarea ${APP.errors.sDesc ? 'is-error' : ''}"><textarea data-model="sDesc" placeholder="Mô tả chi tiết vấn đề bạn gặp phải...">${esc(APP.form.sDesc || '')}</textarea></div>${APP.errors.sDesc ? `<span class="field__err">${APP.errors.sDesc}</span>` : ''}</div>
          <button class="btn" type="submit">Gửi yêu cầu</button></form>
        <button class="list-item" style="margin-top:14px" data-go="faq"><span class="tile-ico tile-ico--round tile-ico--grey">${icon('help', 20)}</span><span class="grow">Câu hỏi thường gặp</span><span class="chev">${icon('chevR', 18)}</span></button></div>`
    })
  },

  faq: {
    title: 'Câu hỏi thường gặp', group: 7,
    render: () => ({
      html: `${navbar('Câu hỏi thường gặp')}<div class="scroll"><h2 class="h-section" style="margin:4px 0 12px">Câu hỏi thường gặp</h2><div class="stack">
        ${FAQ.map(([q, a], i) => `<div class="acc ${APP.ui.faq === i ? 'is-open' : ''}"><button class="acc__q" data-act="faq" data-arg="${i}"><span>${q}</span>${icon('chevD', 20)}</button>${APP.ui.faq === i ? `<div class="acc__a">${a}</div>` : ''}</div>`).join('')}</div></div>`
    })
  },

  profile: {
    title: 'Thông tin cá nhân', group: 7, states: ['Mặc định', 'Cập nhật thành công', 'Cập nhật lỗi'],
    onState: (i) => { if (i === 1) toast('Đã cập nhật thông tin', 'ok'); if (i === 2) toast('Có lỗi xảy ra. Vui lòng thử lại sau', 'err'); },
    render: () => {
      const u = APP.user;
      return {
        tab: 'profile',
        html: `<div class="topbar"><h1 style="margin:0;font-size:22px">Thông tin cá nhân</h1></div><div class="scroll">
        <div class="avatar-wrap"><img class="avatar avatar--xl" src="${u.avatar}" alt="Ảnh đại diện"><button class="avatar-edit" data-act="toast" data-arg="Chọn ảnh đại diện (mô phỏng)" aria-label="Đổi ảnh">${icon('pencil', 13)}</button></div>
        <p class="center" style="margin:10px 0 18px;font-size:17px">${esc(u.name)}</p>
        <div class="card card--pad"><div class="row" style="gap:8px;margin-bottom:14px"><span class="red">${icon('user', 20)}</span><b>Thông tin tài khoản</b></div>
          ${[['Họ và tên', u.name, 'name', 'pencil'], ['Email', u.email, '', ''], ['Số điện thoại', u.phone, 'phone', 'pencil'], ['Mật khẩu', '••••••••', 'pw', 'chevR']].map(([k, val, key, ic]) =>
            `<div class="row row--between" style="padding:7px 0"><div><div style="font-size:13px">${k}</div><div style="font-size:13.5px;color:var(--text-2)">${esc(val)}</div></div>
            ${ic ? `<button class="icon-btn red" style="width:34px;height:34px;color:var(--lh-red)" ${key === 'pw' ? 'data-go="changePw"' : `data-act="editProfile" data-arg="${key}"`} aria-label="Sửa ${k}">${icon(ic, 18)}</button>` : ''}</div>`).join('')}</div>
        <div class="card card--pad" style="margin-top:14px"><div class="row" style="gap:8px;margin-bottom:14px"><span class="red">${icon('gear', 20)}</span><b>Cài đặt chung</b></div>
          <div class="row row--between" style="padding:6px 0"><div><div style="font-size:13px">Ngôn ngữ</div><div class="t-cap">Tiếng Việt (Vn)</div></div>${icon('globe', 20)}</div>
          <div class="row row--between" style="padding:6px 0"><div style="font-size:13px">Chế độ tối</div><button class="toggle toggle--sm ${APP.theme === 'dark' ? 'is-on' : ''}" data-act="theme" aria-label="Chế độ tối"></button></div></div>
        <div class="stack" style="margin-top:16px"><button class="btn" data-act="toast" data-arg="Đã cập nhật thông tin" data-kind="ok">Lưu</button><button class="btn" data-act="askLogout">Đăng xuất</button></div></div>`
      };
    }
  },

  changePw: {
    title: 'Đổi mật khẩu', group: 7, states: ['Mặc định', 'Lỗi nhập liệu'],
    onState: (i) => { APP.errors = i === 1 ? { cur: 'Mật khẩu hiện tại không đúng', np: 'Mật khẩu phải có ít nhất 8 ký tự', cf: 'Mật khẩu không trùng khớp' } : {}; },
    render: () => ({
      tab: 'profile',
      html: `${navbar('Đổi mật khẩu')}<div class="scroll"><img class="avatar avatar--xl" src="${APP.user.avatar}" alt="" style="display:block;margin:4px auto 8px"><p class="center" style="margin:0 0 16px">${esc(APP.user.name)}</p>
        <form class="stack" style="gap:14px" data-submit="changePw" novalidate>
        ${field({ label: 'Mật khẩu hiện tại', name: 'cur', type: 'password', ph: 'Nhập mật khẩu hiện tại', err: APP.errors.cur, eye: true })}
        ${field({ label: 'Mật khẩu mới', name: 'np', type: 'password', ph: 'Nhập mật khẩu mới', err: APP.errors.np, eye: true })}
        ${field({ label: 'Xác nhận mật khẩu mới', name: 'cf', type: 'password', ph: 'Nhập lại mật khẩu mới', err: APP.errors.cf, eye: true })}
        <button class="btn" type="submit" style="margin-top:14px">Đổi mật khẩu</button></form></div>`
    })
  }
};

/* ============ Shared sub-renders ============ */
function energyDeviceBlock(d) {
  const per = APP.ui.period || 'Ngày'; const set = ENERGY[per];
  return `<div class="card card--pad row">${devIcon({ ...d, status: 'on' }, 'dev-icon--lg')}<div><b style="font-size:16px">${esc(d.name)} ${esc(roomName(d.room).toLowerCase())}</b><div class="${d.status === 'on' ? 'red' : 'muted'}" style="font-size:13px">${statusLabel(d.status)}</div></div></div>
  <div style="margin:14px 0">${segmentHTML(['Ngày', 'Tuần', 'Tháng', 'Năm'], per, 'period')}</div>
  <div class="card card--pad"><div class="chart-head"><div><span>${set.title.replace('Tổng điện năng', 'Tổng tiêu thụ')}</span><div class="big-num">${set.total}<small>kWh</small></div></div>
  <button class="select-sm" data-act="chartType">${APP.ui.chart === 'line' ? 'Đường' : 'Cột'} ${icon('chevD', 14)}</button></div>
  <hr class="divider" style="margin:12px 0">${APP.ui.chart === 'line' ? areaChart(set) : barChart(set)}</div>`;
}

function roleCards(role) {
  return `<div class="stack" style="gap:10px">${[['owner', 'Chủ sở hữu', 'Toàn quyền kiểm soát tất cả thiết bị, thành viên và cài đặt'], ['member', 'Thành viên', 'Quyền truy cập tiêu chuẩn vào hầu hết thiết bị và kịch bản tự động hóa']].map(([k, t, d]) =>
    `<button class="radio-card ${role === k ? 'is-active' : ''}" data-act="role" data-arg="${k}"><div class="grow"><b style="font-size:14px">${t}</b><div style="font-size:12.5px;color:var(--text-2);margin-top:2px;line-height:1.4">${d}</div></div><span class="radio ${role === k ? 'is-on' : ''}"></span></button>`).join('')}</div>`;
}

function roomCard(r) {
  const devs = APP.devices.filter((d) => d.room === r.id); const oth = APP.others.filter((d) => d.room === r.id);
  const on = devs.filter((d) => d.status === 'on').length;
  return `<button class="room-card" data-go="roomDetail" data-p='${attr({ id: r.id })}'><div class="room-card__img">${roomArt(r.kind, 104)}<div class="room-card__label"><b>${esc(r.name)}</b><span>${on}/${devs.length} đang ON</span></div></div>
    <div class="room-card__foot">${devs.map((d) => `<span class="mini-ico">${icon(DEVICE_META[d.type].icon, 15)}</span>`).join('')}${oth.map(() => `<span class="mini-ico">${icon('robot', 15)}</span>`).join('')}
    ${!devs.length && !oth.length ? '<span class="t-cap">Chưa có thiết bị</span>' : ''}<span class="arrow-red">${icon('arrowR', 14)}</span></div></button>`;
}

function billRow(b) {
  const m = BILL_META[b.type];
  return `<button class="bill-row" data-go="billDetail" data-p='${attr({ id: b.id })}'><span class="tile-ico" style="width:34px;height:34px;border-radius:10px">${icon(m.icon, 16)}</span>
    <div class="grow"><b style="font-size:13.5px;font-weight:500">${m.label}</b><div class="t-cap">${b.date}</div></div><b style="font-size:13.5px">${vnd(b.amount)}Vnđ</b>${icon('chevR', 16)}</button>`;
}

function searchResults() {
  const q = (APP.form.q || '').trim().toLowerCase();
  if (!q) return [];
  return APP.devices.map((d) => ({ ...d, full: `${d.name} ${roomName(d.room).toLowerCase()}` })).filter((d) => d.full.toLowerCase().includes(q));
}
function searchBody() {
  const q = (APP.form.q || '').trim();
  if (!q) {
    return `<div class="row row--between" style="margin:6px 0 12px"><b style="font-size:15px">Tìm kiếm gần đây</b>${APP.recent.length ? '<button class="t-cap" data-act="clearRecent">Xóa tất cả</button>' : ''}</div>
      ${APP.recent.length ? APP.recent.map((r, i) => `<div class="row" style="padding:9px 0;gap:10px;color:var(--text-2)">${icon('clock', 18)}<button class="grow" style="text-align:left;font-size:14px;color:var(--text)" data-act="useRecent" data-arg="${esc(r)}">${esc(r)}</button><button data-act="removeRecent" data-arg="${i}" aria-label="Xóa">${icon('x', 16)}</button></div>`).join('')
        : '<p class="center t-body" style="color:var(--text-2)">Chưa có tìm kiếm nào</p>'}`;
  }
  const res = searchResults();
  if (!res.length) {
    return `<div class="center" style="padding-top:60px"><div style="width:120px;height:120px;border-radius:50%;background:var(--surface-3);display:grid;place-items:center;margin:0 auto 26px;color:var(--text-3)">${icon('search', 56, 'stroke-width="1.4"')}</div>
      <h2 style="font-size:18px;margin:0 0 12px">Không tìm thấy thiết bị nào</h2><p class="t-body" style="color:var(--text-2);margin:0 10px 26px">Chúng tôi không tìm thấy thiết bị nào phù hợp với tìm kiếm của bạn. Vui lòng kiểm tra lại chính tả hoặc thử từ khóa khác.</p>
      <button class="btn" data-act="clearSearch">Thử lại</button><button class="btn btn--ghost" style="margin-top:8px" data-go="addDevice">Thêm thiết bị mới</button></div>`;
  }
  return `<b style="font-size:15px;display:block;margin:6px 0 12px">Thiết bị tìm thấy (${res.length})</b><div class="stack">${res.map((d) => `<button class="list-item" data-go="control" data-p='${attr({ id: d.id })}'>
    ${devIcon(d)}<b class="grow" style="font-size:13.5px">${esc(d.name)} ${esc(roomName(d.room).toLowerCase())}</b>
    <span class="badge ${d.status === 'on' ? 'badge--green' : ''}" style="${d.status === 'on' ? '' : 'background:var(--surface-3);color:var(--text-3)'};height:22px;font-size:11px">${statusLabel(d.status)}</span></button>`).join('')}</div>`;
}

function googleSheet() {
  return sheet('Chọn tài khoản', `<p class="t-cap center" style="margin:-4px 0 4px">để tiếp tục sử dụng SmartHome Luxhovo</p>
    ${[['Nguyễn A', 'alkdn@gmail.com'], ['Anh Đào', 'anhdao@gmail.com']].map(([n, e]) => `<button class="row" style="padding:8px 0;text-align:left" data-act="googlePick"><span style="width:34px;height:34px;border-radius:50%;background:#7b1fa2;color:#fff;display:grid;place-items:center;font-weight:600">${n[0]}</span>
    <div class="grow"><div style="font-size:14px">${n}</div><div class="t-cap">${e}</div></div></button>`).join('<hr class="divider">')}
    <hr class="divider"><button class="row" style="padding:8px 0;gap:12px;font-size:14px" data-act="googlePick">${icon('user', 22)} Thêm tài khoản khác</button>
    <p class="t-cap" style="line-height:1.5">Để tiếp tục, Google sẽ chia sẻ tên, địa chỉ email và ảnh hồ sơ của bạn với SmartHome Luxhovo. Trước khi sử dụng ứng dụng này, hãy xem lại <span class="red">Điều khoản và chính sách bảo mật</span> của ứng dụng.</p>`);
}

/* Intro illustrations */
function introArt1() {
  return `<div style="position:relative;width:250px;height:280px">
    <div style="position:absolute;left:8px;top:16px;width:140px;height:250px;border-radius:24px;background:#111;padding:7px;transform:rotate(-10deg);box-shadow:0 18px 30px rgba(0,0,0,.25)">
      <div style="background:#eff2f6;border-radius:18px;height:100%;padding:12px 9px;display:flex;flex-direction:column;gap:6px">
        <span class="brand-logo" style="font-size:11px">LUX HOVO</span><b style="font-size:9px;color:#0a0a0a">Nhà của Anh Đào</b>
        <div style="background:#0a0a0a;border-radius:8px;height:32px"></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:5px">${'<div style="background:#fff;border-radius:7px;height:44px"></div>'.repeat(4)}</div></div></div>
    <div style="position:absolute;right:4px;top:52px;width:130px;height:230px;border-radius:24px;background:#111;padding:7px;transform:rotate(8deg);box-shadow:0 18px 30px rgba(0,0,0,.25)">
      <div style="background:#eff2f6;border-radius:18px;height:100%;padding:12px 9px;display:flex;flex-direction:column;gap:7px;align-items:center">
        <b style="font-size:8px;color:#0a0a0a">Thêm thiết bị</b><span class="lh-mark" style="width:30px;height:30px;font-size:13px;box-shadow:0 0 0 1px #eee">LH</span>
        <div style="background:#0a0a0a;border-radius:7px;height:22px;width:100%"></div><div style="background:#fff;border-radius:7px;height:22px;width:100%"></div><div style="background:#fff;border-radius:7px;height:40px;width:100%;margin-top:6px"></div></div></div></div>`;
}
function introArt2() {
  return `<div style="position:relative;width:290px"><div class="card card--pad" style="border-radius:20px"><div class="row row--between"><div><div class="t-cap" style="letter-spacing:.06em">ENERGY USAGE</div><b style="font-size:22px">24.5 kWh</b></div>
    <span style="width:34px;height:34px;border-radius:50%;background:var(--lh-red);color:#fff;display:grid;place-items:center">${icon('bolt', 16)}</span></div>
    <div style="margin-top:8px">${barChart({ labels: ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'], bars: [600, 520, 680, 785.48, 860, 880], hi: 3 }, { h: 170 })}</div>
    <div class="t-cap" style="margin-top:4px">Real-time optimization<br>active</div></div>
    <div class="card" style="position:absolute;right:-14px;bottom:-30px;padding:10px;border-radius:16px">${donut([{ v: 35, color: 'var(--g70)' }, { v: 25, color: 'var(--g15)' }, { v: 25, color: 'var(--space-black)' }, { v: 15, color: 'var(--lh-red)' }], '<div style="font-size:8px">HÔM NAY<br><b style="font-size:12px">2,450</b></div>', { size: 92, stroke: 11 })}</div></div>`;
}
function introArt3() {
  const b = (ic, x, y, s) => `<span style="position:absolute;left:${x}px;top:${y}px;width:${s}px;height:${s}px;border-radius:50%;background:var(--surface);display:grid;place-items:center;box-shadow:var(--shadow-card)">${icon(ic, s * 0.42)}</span>`;
  return `<div style="position:relative;width:290px;height:300px">
    <span style="position:absolute;left:80px;top:80px;width:130px;height:130px;border-radius:50%;background:var(--surface);display:grid;place-items:center;font-family:var(--font-brand);color:var(--lh-red);font-size:52px;letter-spacing:-3px;box-shadow:var(--shadow-card)">LH</span>
    ${b('home', 40, 10, 62)}${b('share', 145, 0, 50)}${b('users', 222, 30, 66)}${b('userPlus', 6, 116, 46)}${b('wifi', 236, 130, 50)}${b('phoneLine', 22, 190, 72)}${b('lock', 178, 222, 64)}</div>`;
}
