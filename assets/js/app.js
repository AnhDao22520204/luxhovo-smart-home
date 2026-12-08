/* =========================================================
   Router, trạng thái và xử lý tương tác của prototype
   ========================================================= */
let APP = Object.assign(SEED(), {
  theme: localStorage.getItem('lh-theme') || 'light',
  screen: 'splash', params: {}, stack: [],
  variant: {}, form: {}, errors: {}, ui: {}, overlay: null, toast: null
});

const FLOW = {
  splash: 'Mở ứng dụng → Splash → chuyển đến Login hoặc Home tùy trạng thái đăng nhập.',
  intro: 'Mở app lần đầu → xem giới thiệu → bấm tiếp tục để sang Đăng nhập.',
  login: 'Nhập email & mật khẩu → Đăng nhập → hợp lệ thì vào Trang chủ, sai thì báo lỗi tại trường tương ứng.',
  signup: 'Nhập thông tin → Đăng ký → kiểm tra dữ liệu → gửi OTP xác minh email → Đăng ký thành công.',
  otp: 'Nhập mã 6 số đã gửi qua email → Xác thực → thành công hoặc báo sai mã.',
  forgot: 'Nhập email → Gửi OTP → xác thực → đặt mật khẩu mới.',
  resetPw: 'Nhập mật khẩu mới + xác nhận → Lưu → thông báo thành công → Đăng nhập.',
  home: 'Phase 2: xem nhà hiện tại, điện năng, phòng, thiết bị, yêu cầu chờ duyệt và tiện ích hỗ trợ. Đổi nhà bằng dropdown tên nhà.',
  devices: 'Tab Thiết bị → danh sách theo nhóm → bật/tắt hoặc chọn thiết bị để điều khiển.',
  search: 'Bấm tìm kiếm → nhập từ khóa → hiển thị kết quả, không có thì hiện empty state.',
  notifications: 'Bấm chuông → danh sách thông báo; chạm để đánh dấu đã đọc.',
  addDevice: 'Bấm “+” → chọn phương thức: Quét QR, nhập Serial hoặc thêm thiết bị khác.',
  qrScan: 'Quét QR → hệ thống kiểm tra → hợp lệ: thêm thiết bị; không hợp lệ: popup cảnh báo; đã có chủ: yêu cầu quyền truy cập.',
  serial: 'Nhập Serial → Kết nối thiết bị → kiểm tra → thành công / popup lỗi / yêu cầu quyền truy cập.',
  adding: 'Hệ thống đang liên kết thiết bị với tài khoản.',
  addSuccess: 'Đặt tên thiết bị → Hoàn tất → thiết bị xuất hiện ở Trang chủ.',
  requestAccess: 'Thiết bị đã có owner → gửi yêu cầu → thiết bị chuyển sang trạng thái chờ duyệt.',
  otherDevice: 'Nhập thông tin sản phẩm, nơi mua, bảo hành → Lưu để quản lý thiết bị ngoài hệ sinh thái.',
  otherInfo: 'Xem thông tin sản phẩm và thời hạn bảo hành của thiết bị khác.',
  control: 'Chọn thiết bị → xem trạng thái → bật/tắt khi online; mất kết nối thì khóa điều khiển. Có tab Năng lượng và Linh kiện.',
  deviceInfo: 'Từ màn điều khiển → Thông tin thiết bị: model, serial, phòng, trạng thái, bảo hành.',
  members: 'Owner vào Thành viên → xem danh sách, duyệt/từ chối yêu cầu, thêm thành viên.',
  memberDetail: 'Xem thành viên → đổi quyền Chủ sở hữu/Thành viên hoặc xóa khỏi thiết bị.',
  addMember: 'Nhập email người nhận → chọn quyền → Thêm thành viên → popup kết quả.',
  wifiGuide: 'Điều khiển → Đổi wifi → xem hướng dẫn → Cài đặt Wifi.',
  wifiPick: 'Hệ thống quét mạng khả dụng → chọn mạng.',
  wifiPassword: 'Nhập mật khẩu → Kết nối → gửi thông tin Wi-Fi đến thiết bị.',
  wifiConnecting: 'Đang gửi cấu hình → thành công hoặc báo lỗi cho phép thử lại.',
  advanced: 'Khởi động lại hoặc khôi phục cài đặt gốc, có popup xác nhận.',
  homeManage: 'Danh sách các Home người dùng sở hữu/được cấp quyền.',
  homeDetail: 'Đổi tên nhà, quản lý phòng, quản lý thiết bị hoặc xóa nhà.',
  rooms: 'Danh sách phòng → thêm phòng (tên → ảnh → thiết bị) → chọn phòng để xem thiết bị.',
  roomDetail: 'Thiết bị LUX HOVO và thiết bị khác trong phòng.',
  roomSettings: 'Đổi tên phòng hoặc xóa phòng (có xác nhận).',
  utilities: 'Tab Tiện ích → Quản lý năng lượng, hóa đơn, cài đặt chi phí.',
  energy: 'Chọn Ngày/Tuần/Tháng/Năm → xem chi phí, tỷ lệ tiêu thụ, biểu đồ cột/đường, danh sách thiết bị.',
  energyDetail: 'Chọn thiết bị → xem tiêu thụ theo mốc thời gian.',
  cost: 'Chọn giá tự nhập hoặc biểu giá EVN 6 bậc → Lưu để tính chi phí ước tính.',
  bills: 'Xem tổng chi phí theo loại hóa đơn → tạo / xem chi tiết hóa đơn.',
  billCreate: 'Chọn loại, nhập số tiền, ngày lập, ảnh hóa đơn → Lưu.',
  billFilter: 'Chọn ngày để lọc danh sách hóa đơn.',
  billDetail: 'Xem số tiền, loại, ngày lập và ảnh hóa đơn; chỉnh sửa hoặc xóa.',
  support: 'Liên hệ nhanh Hotline/Zalo/Email hoặc gửi yêu cầu hỗ trợ kèm thiết bị.',
  faq: 'Câu hỏi thường gặp dạng accordion.',
  profile: 'Tab Tôi → xem/sửa thông tin, đổi mật khẩu, bật chế độ tối, đăng xuất.',
  changePw: 'Nhập mật khẩu hiện tại, mật khẩu mới, xác nhận → Đổi mật khẩu.'
};

const $ = (s, el = document) => el.querySelector(s);
let progressTimer = null; let toastTimer = null;

/* ============ Navigation ============ */
function resetTransient() {
  APP.errors = {}; APP.ui.homeMenu = false; APP.ui.ctlMenu = false; APP.ui.cal = false; APP.ui.loading = false; APP.ui.sending = false;
  APP.overlay = null;
}
function go(name, params = {}, { replace = false } = {}) {
  if (!SCREENS[name]) return;
  if (!replace) APP.stack.push({ name: APP.screen, params: APP.params });
  if (name !== APP.screen) { APP.ui.ctab = name === 'control' ? 'control' : APP.ui.ctab; }
  if (name === 'control' && APP.screen !== 'control') APP.ui.ctab = 'control';
  if (name === 'memberDetail') APP.ui.role = null;
  if (name === 'addMember') { APP.ui.role = 'member'; APP.form.mEmail = ''; }
  resetTransient();
  APP.screen = name; APP.params = params;
  render(true);
}
function back() {
  clearInterval(progressTimer);
  const prev = APP.stack.pop();
  resetTransient();
  if (prev && SCREENS[prev.name]) { APP.screen = prev.name; APP.params = prev.params; }
  else { APP.screen = SCREENS[APP.screen].group === 0 ? 'login' : 'home'; APP.params = {}; }
  render(true);
}
function tab(name) { APP.stack = []; resetTransient(); APP.screen = name; APP.params = {}; render(true); }
function openFromSidebar(name) {
  APP.stack = SCREENS[name].group === 0 ? [] : (['home', 'devices', 'utilities', 'profile'].includes(name) ? [] : [{ name: 'home', params: {} }]);
  resetTransient(); APP.screen = name; APP.params = {};
  if (name === 'adding' || name === 'wifiConnecting') { APP.screen = name; startProgress(name === 'adding' ? () => go('addSuccess', {}, { replace: true }) : () => wifiDone(true)); }
  render(true);
  document.querySelector('.side')?.classList.remove('is-open');
}
function variantOf(name) {
  const s = SCREENS[name];
  if (s.stateIndex) return s.stateIndex(APP.params);
  return APP.variant[name] || 0;
}
function setVariant(i) {
  const s = SCREENS[APP.screen];
  APP.overlay = null; APP.errors = {};
  APP.variant[APP.screen] = i;
  if (s.onState) s.onState(i, APP.params);
  render();
}

/* ============ Overlay / toast ============ */
function openOverlay(html, kind = 'modal') { APP.overlay = { html, kind }; render(); }
function closeOverlay() { APP.overlay = null; render(); }
function toast(text, kind = 'ok') {
  APP.toast = { text, kind }; render();
  clearTimeout(toastTimer); toastTimer = setTimeout(() => { APP.toast = null; render(); }, 2400);
}

/* ============ Render ============ */
function statusBar(light) {
  return `<div class="statusbar" style="${light ? 'color:#fff' : ''}"><span>9:41</span><span class="island"></span>
    <span class="statusbar__icons">${icon('signal', 17)}${icon('wifi', 16)}${icon('battery', 24)}</span></div>`;
}
function render(newScreen = false) {
  const scr = SCREENS[APP.screen]; const v = variantOf(APP.screen);
  const out = scr.render(APP.params, v);
  const root = $('#screen');
  const prevScroll = !newScreen ? root.querySelector('.scroll')?.scrollTop : 0;
  const dark = APP.theme === 'dark';
  const lightStatus = out.splash === 'dark' || dark;
  root.className = `screen ${out.auth ? 'auth' : ''}`;
  root.innerHTML = `${statusBar(lightStatus)}
    <div class="view ${newScreen ? 'anim-in' : ''}" style="${out.splash === 'dark' ? 'background:#0a0a0a' : ''}">${out.html}</div>
    ${out.tab ? tabbar(out.tab) : ''}
    ${APP.overlay ? `<div class="overlay ${APP.overlay.kind === 'sheet' ? 'overlay--sheet' : ''}" data-overlay>${APP.overlay.html}</div>` : ''}
    ${APP.toast ? `<div class="toast toast--${APP.toast.kind}" style="${out.tab ? '' : 'bottom:110px'}">${icon(APP.toast.kind === 'ok' ? 'checkCircle' : 'xCircle', 18)} ${esc(APP.toast.text)}</div>` : ''}
    <div class="homebar" style="${lightStatus ? 'background:#fff' : ''}"></div>`;
  const sc = root.querySelector('.scroll'); if (sc && prevScroll) sc.scrollTop = prevScroll;
  renderStage(); renderSideActive();
  if (newScreen) history.replaceState(null, '', `#/${APP.screen}`);
}

function renderStage() {
  const s = SCREENS[APP.screen]; const v = variantOf(APP.screen);
  const states = s.states ? `<span class="states__label">Trạng thái:</span>${s.states.map((t, i) => `<button class="chip ${i === v ? 'is-active' : ''}" data-state="${i}">${t}</button>`).join('')}` : '';
  const demos = s.demos ? `<span class="states__label" style="margin-left:${states ? 8 : 0}px">Giả lập:</span>${s.demos.map(([t, a]) => `<button class="chip" data-demo="${a}">${t}</button>`).join('')}` : '';
  $('#states').innerHTML = states + demos;
  $('#hint').innerHTML = `<b>${s.title}</b><span class="hint__sep"> — </span>${FLOW[APP.screen] || ''}`;
}
function renderSidebar() {
  $('#side-nav').innerHTML = GROUPS.map((g, gi) => `<div class="side__group"><h3>${g}</h3>${Object.entries(SCREENS).filter(([, s]) => s.group === gi)
    .map(([k, s]) => `<button class="side__link" data-nav="${k}">${s.title}${s.states ? `<small>${s.states.length}</small>` : ''}</button>`).join('')}</div>`).join('');
  $('#count').textContent = Object.keys(SCREENS).length;
}
function renderSideActive() {
  document.querySelectorAll('.side__link').forEach((b) => b.classList.toggle('is-active', b.dataset.nav === APP.screen));
  document.querySelectorAll('[data-theme-set]').forEach((b) => b.classList.toggle('is-active', b.dataset.themeSet === APP.theme));
}
function applyTheme() { document.querySelector('.phone').setAttribute('data-theme', APP.theme); localStorage.setItem('lh-theme', APP.theme); }

/* ============ Progress flows ============ */
function startProgress(done, { fail = false } = {}) {
  clearInterval(progressTimer); APP.ui.progress = 0;
  progressTimer = setInterval(() => {
    APP.ui.progress += 10;
    if (fail && APP.ui.progress >= 60) { clearInterval(progressTimer); done(false); return; }
    if (APP.ui.progress >= 100) { clearInterval(progressTimer); done(true); return; }
    if (['adding', 'wifiConnecting'].includes(APP.screen)) render();
  }, 220);
}
function wifiDone(ok) {
  if (APP.screen !== 'wifiConnecting') return;
  if (ok) openOverlay(infoModal({ title: 'Kết nối thành công', text: 'Thiết bị đã được kết nối với mạng Wi-Fi mới.', act: 'wifiFinish' }));
  else openOverlay(`<div class="modal"><div class="warn-ico" style="width:60px;height:60px">${icon('alert', 28)}</div><p class="modal__title">Kết nối thất bại</p>
    <p class="modal__text">Không thể kết nối với thiết bị. Vui lòng chắc chắn rằng bạn đã kết nối WiFi thiết bị.</p>
    <div class="btn-row"><button class="btn btn--pill" data-act="wifiRetry">Thử lại</button><button class="btn btn--outline btn--pill" data-act="wifiFinish">Hủy</button></div></div>`);
}

/* ============ Validation helpers ============ */
const isEmail = (s) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s || '');
const strongPw = (s) => /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(s || '');

const SUBMIT = {
  login() {
    const f = APP.form; const e = {};
    if (!f.email) e.email = 'Vui lòng nhập email'; else if (!isEmail(f.email)) e.email = 'Email không hợp lệ';
    if (!f.password) e.password = 'Vui lòng nhập mật khẩu';
    APP.errors = e; if (Object.keys(e).length) return render();
    APP.ui.loading = true; render();
    setTimeout(() => { APP.ui.loading = false; tab('home'); toast('Đăng nhập thành công'); }, 800);
  },
  signup() {
    const f = APP.form; const e = {};
    if (!f.name) e.name = 'Vui lòng nhập họ và tên';
    if (!isEmail(f.email)) e.email = f.email ? 'Email không hợp lệ' : 'Vui lòng nhập email';
    if (!strongPw(f.password)) e.password = 'Mật khẩu phải có ít nhất 8 ký tự, bao gồm chữ hoa, chữ thường và số';
    if (f.password !== f.confirm || !f.confirm) e.confirm = 'Mật khẩu không trùng khớp';
    APP.errors = e; if (Object.keys(e).length) return render();
    APP.form.otp = ''; go('otp', { mode: 'signup' });
  },
  forgot() {
    if (!isEmail(APP.form.email)) { APP.errors = { email: APP.form.email ? 'Email không hợp lệ' : 'Vui lòng nhập email' }; return render(); }
    APP.form.otp = ''; go('otp', { mode: 'forgot' });
  },
  resetPw() {
    const f = APP.form; const e = {};
    if (!strongPw(f.password)) e.password = 'Mật khẩu phải có ít nhất 8 ký tự, bao gồm chữ hoa, chữ thường và số';
    if (f.password !== f.confirm || !f.confirm) e.confirm = 'Mật khẩu không trùng khớp. Vui lòng thử lại';
    APP.errors = e; if (Object.keys(e).length) return render();
    openOverlay(successSheet('Thành công!', 'Mật khẩu của bạn đã được cập nhật thành công.'), 'sheet');
  },
  serial() {
    const sn = (APP.form.sn || '').trim();
    if (!sn) { APP.errors = { sn: 'Vui lòng nhập số serial' }; return render(); }
    if (sn.includes('000')) return ACT.serialBad();
    if (sn.toUpperCase().includes('OWN')) return ACT.scanOwned();
    ACT.scanOk();
  },
  otherDevice() {
    const f = APP.form;
    if (!f.oName) { APP.errors = { oName: 'Vui lòng nhập tên sản phẩm' }; return render(); }
    APP.others.push({ id: 'o' + Date.now(), home: APP.homes[APP.homeIdx].id, name: f.oName, product: f.oName, type: f.oType || 'Khác', brand: f.oBrand || '—', room: null, dist: f.oDist || '—', where: f.oWhere || '—',
      expire: f.oExpire ? f.oExpire.split('-').reverse().join('/') : '—', contact: f.oPhone || '—', left: 365, pct: 10 });
    ['oName', 'oType', 'oBrand', 'oDist', 'oWhere', 'oExpire', 'oCName', 'oWeb', 'oPhone'].forEach((k) => delete APP.form[k]);
    openOverlay(infoModal({ title: 'Thêm thiết bị thành công', text: 'Thiết bị đã được lưu vào danh sách “Thiết bị khác”.', act: 'gotoDevices' }));
  },
  billCreate() {
    const f = APP.form; const amount = Number(String(f.bAmount || '').replace(/\D/g, ''));
    if (!amount) { APP.errors = { bAmount: 'Vui lòng nhập số tiền hợp lệ' }; return render(); }
    const type = Object.keys(BILL_META).find((k) => BILL_META[k].label === f.bType) || 'khac';
    APP.bills.unshift({ id: 'b' + Date.now(), type, amount, date: f.bDate || today() });
    ['bType', 'bAmount', 'bDate', 'bDay'].forEach((k) => delete APP.form[k]);
    back(); toast('Đã lưu hóa đơn');
  },
  support() {
    if (!APP.form.sDesc) { APP.errors = { sDesc: 'Vui lòng mô tả vấn đề cần hỗ trợ' }; return render(); }
    APP.form.sDesc = '';
    openOverlay(infoModal({ title: 'Đã gửi yêu cầu', text: 'Bộ phận CSKH LuxHovo sẽ liên hệ với bạn trong vòng 24 giờ.' }));
  },
  changePw() {
    const f = APP.form; const e = {};
    if (!f.cur) e.cur = 'Vui lòng nhập mật khẩu hiện tại';
    if (!f.np || f.np.length < 8) e.np = 'Mật khẩu phải có ít nhất 8 ký tự';
    if (f.np !== f.cf || !f.cf) e.cf = 'Mật khẩu không trùng khớp';
    APP.errors = e; if (Object.keys(e).length) { render(); return toast('Có lỗi xảy ra. Vui lòng thử lại sau', 'err'); }
    ['cur', 'np', 'cf'].forEach((k) => delete APP.form[k]); render(); toast('Đổi mật khẩu thành công');
  }
};

function successSheet(title, text, btn = 'Đăng nhập', act = 'toLogin') {
  return `<div class="sheet" style="padding:30px 24px 40px;text-align:center"><div style="width:70px;height:70px;border-radius:50%;border:2.5px solid var(--text);display:grid;place-items:center;margin:0 auto 16px">${icon('check', 34)}</div>
    <h2 style="margin:0 0 8px;font-size:22px">${title}</h2><p class="t-body" style="color:var(--text-2);margin:0 0 24px">${text}</p><button class="btn" data-act="${act}">${btn}</button></div>`;
}

/* ============ Actions ============ */
const ACT = {
  back, closeOverlay,
  toast: (arg, el) => toast(arg, el?.dataset.kind || 'ok'),
  setState: (i) => setVariant(Number(i)),
  peek: (id, el) => { const inp = document.getElementById(id); if (!inp) return; inp.type = inp.type === 'password' ? 'text' : 'password'; el.innerHTML = icon(inp.type === 'password' ? 'eyeOff' : 'eye', 18); },
  submitForm: (name) => SUBMIT[name](),
  theme: () => { APP.theme = APP.theme === 'dark' ? 'light' : 'dark'; applyTheme(); render(); },

  /* auth */
  introNext: () => { const v = variantOf('intro'); if (v < 2) { APP.variant.intro = v + 1; render(true); } else go('login'); },
  google: () => openOverlay(googleSheet(), 'sheet'),
  googlePick: () => { APP.overlay = null; tab('home'); toast('Đăng nhập bằng Google thành công'); },
  verifyOtp: () => {
    const code = [...document.querySelectorAll('[data-otp]')].map((i) => i.value).join('');
    APP.form.otp = code;
    if (code.length < 6 || code === '000000') { APP.errors = { otp: 'Mã xác thực không đúng. Vui lòng thử lại' }; return render(); }
    if (APP.params.mode === 'forgot') return go('resetPw', {}, { replace: true });
    openOverlay(successSheet('Đăng ký thành công!', 'Tài khoản của bạn đã được đăng ký thành công.'), 'sheet');
  },
  resendOtp: () => { APP.errors = {}; APP.form.otp = ''; render(); toast('Đã gửi lại mã OTP'); },
  toLogin: () => { APP.stack = []; APP.form = {}; resetTransient(); APP.screen = 'login'; render(true); },

  /* home */
  homeMenu: () => { APP.ui.homeMenu = !APP.ui.homeMenu; render(); },
  switchHome: (i) => { APP.homeIdx = Number(i); APP.ui.homeMenu = false; APP.variant.home = 0; render(); toast(`Đã chuyển sang ${APP.homes[APP.homeIdx].name}`); },
  addHome: () => {
    APP.ui.homeMenu = false; APP.form.hName = ''; APP.form.hAddr = '';
    openOverlay(sheet('Thêm nhà mới', `${field({ label: 'Tên nhà', name: 'hName', ph: 'Nhập tên nhà', req: true })}${field({ label: 'Địa chỉ', name: 'hAddr', ph: 'Nhập địa chỉ' })}
      <button class="btn" data-act="saveHome" style="margin-top:8px">Lưu</button>`), 'sheet');
  },
  saveHome: () => {
    if (!APP.form.hName) { document.querySelector('#f-hName')?.closest('.input').classList.add('is-error'); return; }
    APP.homes.push({ id: 'h' + Date.now(), name: APP.form.hName, addr: APP.form.hAddr || '—' });
    openOverlay(`<div class="modal"><div class="ok-ico">${icon('homeFill', 26)}</div><p class="modal__title">Tạo nhà thành công</p><p class="modal__text">Bạn có muốn chuyển sang nhà này không?</p>
      <div class="btn-row"><button class="btn btn--pill" data-act="switchHome" data-arg="${APP.homes.length - 1}">Chấp nhận</button><button class="btn btn--outline btn--pill" data-act="closeOverlay">Hủy</button></div></div>`);
  },
  cat: (k) => { APP.ui.cat = k; render(); },
  toggleDevice: (id) => { const d = getDev(id); if (d.status === 'dis') return; d.status = d.status === 'on' ? 'off' : 'on'; render(); },
  cancelRequest: (id) => openOverlay(confirmModal({ title: 'Hủy yêu cầu', text: `Bạn có chắc muốn hủy yêu cầu tham gia thiết bị ${esc((APP.pending.find((p) => p.id === id) || {}).name || '')} không?`, act: 'doCancelRequest', arg: id })),
  doCancelRequest: (id) => { const p = APP.pending.find((x) => x.id === id); APP.pending = APP.pending.filter((x) => x.id !== id); APP.overlay = null; toast(`Đã hủy yêu cầu tham gia thiết bị ${p ? p.name : ''}`); },

  /* search */
  clearRecent: () => { APP.recent = []; render(); },
  removeRecent: (i) => { APP.recent.splice(Number(i), 1); render(); },
  useRecent: (q) => { APP.form.q = q; render(); },
  clearSearch: () => { APP.form.q = ''; render(); setTimeout(() => $('#f-q')?.focus(), 0); },

  /* notifications */
  readNotif: (id) => { const n = APP.notifications.find((x) => x.id === id); if (n) n.read = true; render(); },
  readAll: () => { APP.notifications.forEach((n) => { n.read = true; }); render(); toast('Đã đánh dấu tất cả là đã đọc'); },

  /* add device */
  scanOk: () => { go('adding'); startProgress(() => go('addSuccess', {}, { replace: true })); },
  scanBad: () => openOverlay(`<div class="modal"><div class="warn-ico" style="width:64px;height:64px">${icon('alert', 30)}</div><p class="modal__title">Mã QR không hợp lệ</p>
    <p class="modal__text">Mã QR không hợp lệ. Vui lòng kiểm tra lại thiết bị hoặc mã QR trên bao bì.</p><div class="stack" style="gap:10px"><button class="btn btn--pill" data-act="closeOverlay">Quét lại</button>
    <button class="btn btn--outline btn--pill" data-act="toSerial">Nhập serial</button></div></div>`),
  serialBad: () => openOverlay(`<div class="modal"><div class="warn-ico" style="width:64px;height:64px">${icon('alert', 30)}</div><p class="modal__title">Serial không hợp lệ</p>
    <p class="modal__text">Serial không tồn tại hoặc thiết bị đã được thêm vào hệ thống.</p><div class="stack" style="gap:10px"><button class="btn btn--pill" data-act="closeOverlay">Thử lại</button>
    <button class="btn btn--outline btn--pill" data-act="toQr">${icon('qr', 18)} Quét mã QR</button></div></div>`),
  toSerial: () => { APP.overlay = null; go('serial', {}, { replace: APP.screen === 'qrScan' }); },
  toQr: () => { APP.overlay = null; go('qrScan', {}, { replace: APP.screen === 'serial' }); },
  scanOwned: () => go('requestAccess'),
  cancelProgress: () => { clearInterval(progressTimer); back(); },
  finishAdd: (v) => {
    if (v === '1') return toast('Đã xảy ra lỗi. Vui lòng thử lại', 'err');
    APP.devices.push({ id: 'd' + Date.now(), home: APP.homes[APP.homeIdx].id, name: APP.form.newName || 'Máy giặt', type: 'washer', room: 'r4', status: 'on', model: 'LX-2024-V2', serial: 'LH-' + Math.floor(1e6 + Math.random() * 9e6) + '-N', product: 'STELLA 09 MC', added: new Date().toISOString().slice(0, 10), warranty: '2 năm', kwh: 0, share: 0 });
    delete APP.form.newName; APP.variant.home = 0; tab('home'); toast('Đã thêm thiết bị mới');
  },
  reqOk: () => openOverlay(infoModal({ title: 'Gửi yêu cầu thành công', text: 'Yêu cầu đã được gửi. Vui lòng chờ chủ sở hữu phê duyệt.', act: 'reqDone' })),
  reqErr: () => openOverlay(`<div class="modal"><div class="warn-ico" style="width:60px;height:60px">${icon('alert', 28)}</div><p class="modal__title">Lỗi kết nối</p>
    <p class="modal__text">Không thể gửi yêu cầu do lỗi kết nối. Vui lòng kiểm tra mạng và thử lại sau</p><div class="btn-row"><button class="btn btn--pill" data-act="reqOk">Thử lại</button><button class="btn btn--outline btn--pill" data-act="closeOverlay">Hủy</button></div></div>`),
  reqDone: () => { APP.pending.push({ id: 'p' + Date.now(), name: 'Luxhovo Hub Pro v2', type: 'washer', owner: 'Phạm A', date: today() }); APP.variant.home = 0; tab('home'); },
  gotoDevices: () => { APP.variant.devices = 0; tab('devices'); },
  askDeleteOther: (id) => openOverlay(confirmModal({ title: 'Xóa thiết bị?', text: 'Thiết bị sẽ bị xóa khỏi danh sách và không thể khôi phục.', act: 'doDeleteOther', arg: id })),
  doDeleteOther: (id) => { APP.others = APP.others.filter((o) => o.id !== id); APP.variant.devices = 0; tab('devices'); toast('Đã xóa thiết bị'); },

  /* control */
  ctlMenu: () => { APP.ui.ctlMenu = !APP.ui.ctlMenu; render(); },
  ctab: (t) => { APP.ui.ctab = t; APP.ui.ctlMenu = false; render(); },
  power: (id) => {
    const d = getDev(id); if (d.status === 'dis' || APP.ui.sending) return;
    APP.ui.sending = true; render();
    setTimeout(() => {
      APP.ui.sending = false;
      if (APP.ui.failNext) { APP.ui.failNext = false; render(); return toast('Đã xảy ra lỗi. Vui lòng thử lại', 'err'); }
      d.status = d.status === 'on' ? 'off' : 'on'; render();
    }, 1100);
  },
  failCommand: () => { APP.ui.failNext = true; const d = getDev(APP.params.id); if (d.status === 'dis') d.status = 'on'; APP.ui.ctab = 'control'; render(); ACT.power(d.id); },
  resetPart: (i) => openOverlay(confirmModal({ title: 'Đặt lại linh kiện', text: `Xác nhận bạn đã thay ${APP.parts[i].name.toLowerCase()} mới?`, act: 'doResetPart', arg: i })),
  doResetPart: (i) => { const p = APP.parts[Number(i)]; p.used = 0; p.warn = ''; p.left = 'Còn khoảng 6.000 giờ'; APP.overlay = null; toast(`Đã đặt lại ${p.name}`); },
  askDeleteDevice: (id) => { APP.ui.ctlMenu = false; openOverlay(confirmModal({ title: 'Xóa thiết bị?', text: 'Thiết bị sẽ bị gỡ khỏi tài khoản của bạn. Các thành viên cũng sẽ mất quyền truy cập.', act: 'doDeleteDevice', arg: id })); },
  doDeleteDevice: (id) => { APP.devices = APP.devices.filter((d) => d.id !== id); tab('home'); toast('Đã xóa thiết bị'); },
  renameDevice: (id) => {
    const d = getDev(id); APP.form.rename = d.product;
    openOverlay(sheet('Đổi tên thiết bị', `${field({ label: 'Tên thiết bị', name: 'rename' })}<button class="btn" data-act="saveDeviceName" data-arg="${id}">Lưu</button>`), 'sheet');
  },
  saveDeviceName: (id) => { if (APP.form.rename) getDev(id).product = APP.form.rename; APP.overlay = null; toast('Đã cập nhật tên thiết bị'); },

  /* members */
  mtab: (t) => { APP.ui.mtab = t; render(); },
  role: (r) => { APP.ui.role = r; render(); },
  acceptReq: (id) => { const r = APP.requests.find((x) => x.id === id); APP.requests = APP.requests.filter((x) => x.id !== id); APP.members.push({ id: 'm' + Date.now(), name: r.name, email: '', role: 'member' }); toast(`Đã chấp nhận ${r.name}`); },
  askRejectReq: (id) => openOverlay(confirmModal({ title: 'Từ chối', text: `Bạn có chắc muốn từ chối thành viên ${esc(APP.requests.find((x) => x.id === id).name)}`, act: 'doRejectReq', arg: id })),
  doRejectReq: (id) => { APP.requests = APP.requests.filter((x) => x.id !== id); APP.overlay = null; toast('Đã từ chối yêu cầu'); },
  saveRole: (id) => { const m = APP.members.find((x) => x.id === id); m.role = APP.ui.role || m.role; back(); toast('Đã cập nhật quyền thành viên'); },
  askRemoveMember: (id) => openOverlay(confirmModal({ title: 'Xóa thành viên', text: 'Thành viên này sẽ không thể sử dụng thiết bị nữa.', act: 'doRemoveMember', arg: id })),
  doRemoveMember: (id) => { APP.members = APP.members.filter((x) => x.id !== id); back(); toast('Đã xóa thành viên'); },
  addMember: () => {
    const e = (APP.form.mEmail || '').trim();
    if (!isEmail(e)) return ACT.demoMemberInvalid();
    if (APP.members.some((m) => m.email.toLowerCase() === e.toLowerCase())) return ACT.demoMemberJoined();
    if (e.endsWith('@test.com')) return ACT.demoMemberMissing();
    APP.members.push({ id: 'm' + Date.now(), name: e.split('@')[0], email: e, role: APP.ui.role || 'member' });
    ACT.demoMemberOk();
  },
  demoMemberOk: () => openOverlay(infoModal({ title: 'Thêm thành viên thành công', act: 'memberDone' })),
  demoMemberInvalid: () => openOverlay(infoModal({ title: 'Email không hợp lệ', text: 'Vui lòng nhập đúng định dạng email', kind: 'warn' })),
  demoMemberJoined: () => openOverlay(infoModal({ title: 'Người dùng đã tham gia', text: 'Người dùng này đã được cấp quyền tham gia thiết bị', kind: 'warn' })),
  demoMemberMissing: () => openOverlay(infoModal({ title: 'Email không tồn tại', text: 'Vui lòng kiểm tra lại địa chỉ email', kind: 'warn' })),
  memberDone: () => { APP.form.mEmail = ''; back(); },

  /* wifi */
  pickWifi: (ssid) => { APP.form.ssid = ssid; APP.form.wpass = ''; go('wifiPassword', APP.params); },
  wifiConnect: () => {
    if (!APP.form.wpass) { APP.errors = { wpass: 'Vui lòng nhập mật khẩu WiFi' }; return render(); }
    go('wifiConnecting', APP.params); startProgress(wifiDone);
  },
  wifiOk: () => { APP.overlay = null; startProgress(wifiDone); render(); },
  wifiFail: () => { APP.overlay = null; startProgress(wifiDone, { fail: true }); render(); },
  wifiRetry: () => { APP.overlay = null; startProgress(wifiDone); render(); },
  wifiFinish: () => {
    APP.overlay = null; clearInterval(progressTimer);
    const idx = APP.stack.map((s) => s.name).lastIndexOf('wifiGuide');
    if (idx > 0) { const prev = APP.stack[idx - 1]; APP.stack = APP.stack.slice(0, idx - 1); APP.screen = prev.name; APP.params = prev.params; render(true); } else back();
  },

  /* advanced */
  askAdvanced: (k) => openOverlay(confirmModal({ title: k === 'restart' ? 'Khởi động lại thiết bị' : 'Khôi phục cài đặt gốc', text: k === 'restart' ? 'Bạn có chắc muốn khởi động lại thiết bị này' : 'Thiết bị sẽ mất chủ sở hữu và cần cấu hình lại. Bạn có chắc chắn?', act: 'doAdvanced', arg: k })),
  doAdvanced: (k) => { APP.overlay = null; toast(k === 'restart' ? `Đã khởi động lại thiết bị ${getDev(APP.params.id).name}` : 'Đã khôi phục cài đặt gốc'); },
  advOk: () => toast(`Đã khởi động lại thiết bị ${getDev(APP.params.id).name}`),
  advErr: () => toast('Đã xảy ra lỗi. Vui lòng thử lại', 'err'),

  /* home & rooms */
  editHome: (i) => { APP.form.hEdit = APP.homes[i].name; openOverlay(sheet('Chỉnh sửa nhà', `${field({ label: 'Tên nhà', name: 'hEdit' })}<button class="btn" data-act="saveHomeName" data-arg="${i}" style="margin-top:6px">Lưu</button>`), 'sheet'); },
  saveHomeName: (i) => { if (APP.form.hEdit) APP.homes[i].name = APP.form.hEdit; APP.overlay = null; toast('Đã lưu tên nhà'); },
  openHomeRooms: (i) => { APP.homeIdx = Number(i); go('rooms'); },
  openHomeDevices: (i) => { APP.homeIdx = Number(i); tab('devices'); },
  askDeleteHome: (i) => openOverlay(confirmModal({ title: 'Xóa nhà?', text: 'Bạn có chắc chắn muốn xóa nhà này không? Nhà sẽ bị xóa khỏi danh sách và không thể khôi phục.', act: 'doDeleteHome', arg: i })),
  doDeleteHome: (i) => {
    if (APP.homes.length <= 1) { APP.overlay = null; return toast('Cần giữ lại ít nhất một nhà', 'err'); }
    APP.homes.splice(Number(i), 1); APP.homeIdx = 0; back(); toast('Đã xóa nhà');
  },
  addRoom: () => { APP.form.rName = ''; APP.ui.rKind = 'living'; APP.ui.rDevs = []; roomStep(1); },
  roomStep: (n) => roomStep(Number(n)),
  pickRoomImg: (k) => { APP.ui.rKind = k; roomStep(2); },
  pickRoomDev: (id) => { const a = APP.ui.rDevs; APP.ui.rDevs = a.includes(id) ? a.filter((x) => x !== id) : [...a, id]; roomStep(3); },
  saveRoom: () => {
    const id = 'r' + Date.now();
    APP.rooms.push({ id, home: APP.homes[APP.homeIdx].id, name: APP.form.rName, kind: APP.ui.rKind });
    APP.ui.rDevs.forEach((d) => { const dev = APP.devices.find((x) => x.id === d); if (dev) dev.room = id; });
    APP.variant.rooms = 0;
    openOverlay(infoModal({ title: 'Thêm phòng thành công' }));
  },
  renameRoom: (id) => { APP.form.rEdit = APP.rooms.find((r) => r.id === id).name; openOverlay(sheet('Đổi tên phòng', `${field({ label: 'Tên phòng', name: 'rEdit' })}<button class="btn" data-act="saveRoomName" data-arg="${id}" style="margin-top:6px">Lưu</button>`), 'sheet'); },
  saveRoomName: (id) => { const r = APP.rooms.find((x) => x.id === id); if (APP.form.rEdit) r.name = APP.form.rEdit; APP.overlay = null; toast('Đã đổi tên phòng'); },
  askDeleteRoom: (id) => openOverlay(confirmModal({ title: 'Xóa phòng?', text: 'Bạn có chắc chắn muốn xóa phòng này không? Phòng sẽ bị xóa khỏi danh sách và không thể khôi phục.', act: 'doDeleteRoom', arg: id })),
  doDeleteRoom: (id) => {
    APP.rooms = APP.rooms.filter((r) => r.id !== id); APP.devices.forEach((d) => { if (d.room === id) d.room = null; }); APP.others.forEach((d) => { if (d.room === id) d.room = null; });
    APP.stack = [{ name: 'home', params: {} }]; resetTransient(); APP.screen = 'rooms'; APP.params = {}; render(true); toast('Đã xóa phòng');
  },

  /* utilities */
  period: (p) => { APP.ui.period = p; render(); },
  bperiod: (p) => { APP.ui.bperiod = p; render(); },
  chartType: () => { APP.ui.chart = APP.ui.chart === 'line' ? 'bar' : 'line'; render(); },
  priceMode: (m) => { APP.price.mode = m; render(); toast(m === 'evn' ? 'Đang dùng biểu giá EVN' : 'Đang dùng giá tự nhập'); },
  savePrice: () => {
    const n = Number(String(APP.form.price ?? APP.price.custom).replace(/\D/g, ''));
    if (!n) return toast('Vui lòng nhập đơn giá hợp lệ', 'err');
    APP.price.custom = n; APP.price.mode = 'custom'; render(); toast('Đã lưu đơn giá ' + vnd(n) + ' VND/kWh');
  },
  toggleCal: () => { APP.ui.cal = !APP.ui.cal; render(); },
  pickBillDate: (d) => { APP.form.bDay = Number(d); APP.form.bDate = `${String(d).padStart(2, '0')}/05/2026`; APP.ui.cal = false; render(); },
  pickFilterDate: (d) => { APP.form.fDay = Number(d); APP.ui.cal = false; render(); },
  askDeleteBill: (id) => openOverlay(confirmModal({ title: 'Xóa hóa đơn', text: 'Bạn có chắc muốn xóa hóa đơn này không?', act: 'doDeleteBill', arg: id })),
  doDeleteBill: (id) => { APP.bills = APP.bills.filter((b) => b.id !== id); back(); toast('Đã xóa hóa đơn'); },
  faq: (i) => { APP.ui.faq = APP.ui.faq === Number(i) ? null : Number(i); render(); },

  /* profile */
  editProfile: (k) => {
    APP.form.pEdit = APP.user[k];
    openOverlay(sheet(k === 'name' ? 'Sửa họ và tên' : 'Sửa số điện thoại', `${field({ label: k === 'name' ? 'Họ và tên' : 'Số điện thoại', name: 'pEdit' })}<button class="btn" data-act="saveProfile" data-arg="${k}" style="margin-top:6px">Lưu</button>`), 'sheet');
  },
  saveProfile: (k) => { if (APP.form.pEdit) APP.user[k] = APP.form.pEdit; APP.overlay = null; toast('Đã cập nhật thông tin'); },
  askLogout: () => openOverlay(confirmModal({ title: 'Đăng xuất', text: 'Bạn có chắc muốn đăng xuất khỏi tài khoản?', act: 'toLogin' }))
};

function roomStep(n) {
  const head = (t) => `<p class="center" style="font-weight:600;margin:0 0 4px">${t}</p>`;
  let body = ''; let foot = '';
  if (n === 1) {
    body = field({ label: 'Tên phòng', name: 'rName', ph: 'Nhập tên phòng' });
    foot = `<button class="btn" data-act="roomStep" data-arg="2">Tiếp tục</button>`;
  } else if (n === 2) {
    if (!APP.form.rName) { APP.form.rName = 'Phòng mới'; }
    body = `${head('Chọn ảnh')}<div class="pick-grid">${Object.keys(ROOM_ART).map((k) => `<button class="${APP.ui.rKind === k ? 'is-active' : ''}" data-act="pickRoomImg" data-arg="${k}">${roomArt(k, 84)}${APP.ui.rKind === k ? `<span class="tick">${icon('check', 14)}</span>` : ''}</button>`).join('')}</div>`;
    foot = `<button class="btn" data-act="roomStep" data-arg="3">Tiếp tục</button><button class="text-btn" style="width:100%;margin-top:10px" data-act="roomStep" data-arg="1">Trở lại</button>`;
  } else {
    body = `${head('Thêm thiết bị vào phòng')}<div class="dev-pick">${homeDevices().map((d) => `<button data-act="pickRoomDev" data-arg="${d.id}"><div class="row">${icon(DEVICE_META[d.type].icon, 20)}<span class="radio radio--red ${APP.ui.rDevs.includes(d.id) ? 'is-on' : ''}"></span></div>${esc(d.name)}-${d.serial.slice(-4)}</button>`).join('')}</div>`;
    foot = `<button class="btn" data-act="saveRoom">Tiếp tục</button><button class="text-btn" style="width:100%;margin-top:10px" data-act="roomStep" data-arg="2">Trở lại</button>`;
  }
  openOverlay(sheet('Thêm phòng', body, foot), 'sheet');
}

/* ============ Events ============ */
/* Dropdown tự vẽ: mở/đóng và chọn giá trị (không render lại màn hình) */
function closeDropdowns(except) {
  document.querySelectorAll('.dd.is-open').forEach((d) => { if (d !== except) { d.classList.remove('is-open'); d.querySelector('[data-dd-toggle]').setAttribute('aria-expanded', 'false'); } });
}
function onDropdownClick(e) {
  const opt = e.target.closest('[data-dd-opt]'); const tog = e.target.closest('[data-dd-toggle]');
  if (!opt && !tog) { closeDropdowns(); return false; }
  e.preventDefault(); e.stopPropagation();
  const dd = (opt || tog).closest('.dd');
  if (tog) {
    closeDropdowns(dd); const open = dd.classList.toggle('is-open'); tog.setAttribute('aria-expanded', String(open));
    if (open) dd.querySelector('.dd__menu').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    return true;
  }
  const val = opt.dataset.ddOpt; APP.form[dd.dataset.dd] = val;
  const out = dd.querySelector('.dd__value'); out.textContent = val; out.classList.remove('is-ph');
  dd.querySelectorAll('.dd__opt').forEach((o) => { const on = o === opt; o.classList.toggle('is-selected', on); o.setAttribute('aria-selected', String(on)); });
  dd.querySelector('.dd__btn').classList.remove('is-error');
  closeDropdowns(); dd.querySelector('[data-dd-toggle]').focus();
  return true;
}
function onClick(e) {
  if (onDropdownClick(e)) return;
  const el = e.target.closest('[data-act],[data-go],[data-tab],[data-overlay]');
  if (!el) { if (APP.ui.homeMenu || APP.ui.ctlMenu) { APP.ui.homeMenu = false; APP.ui.ctlMenu = false; render(); } return; }
  if (el.hasAttribute('data-overlay') && e.target === el) { if (!['adding'].includes(APP.screen)) closeOverlay(); return; }
  if (el.dataset.overlay !== undefined && e.target !== el) return;
  e.preventDefault(); e.stopPropagation();
  if (el.dataset.act) { const fn = ACT[el.dataset.act]; if (fn) fn(el.dataset.arg, el); return; }
  if (el.dataset.go) { APP.ui.homeMenu = false; APP.ui.ctlMenu = false; go(el.dataset.go, el.dataset.p ? JSON.parse(el.dataset.p) : {}); return; }
  if (el.dataset.tab) tab(el.dataset.tab);
}
function onInput(e) {
  const t = e.target;
  if (t.dataset.otp !== undefined) {
    t.value = t.value.replace(/\D/g, '').slice(-1);
    if (t.value && t.nextElementSibling) t.nextElementSibling.focus();
    APP.form.otp = [...document.querySelectorAll('[data-otp]')].map((i) => i.value).join('');
    if (APP.errors.otp) { APP.errors = {}; const wrap = t.closest('.otp'); wrap.classList.remove('is-error'); }
    return;
  }
  if (!t.dataset.model) return;
  APP.form[t.dataset.model] = t.type === 'checkbox' ? t.checked : t.value;
  if (t.dataset.live === 'search') {
    $('#search-results').innerHTML = searchBody();
    t.closest('.input').classList.toggle('is-error', !!APP.form.q && !searchResults().length);
  } else if (APP.errors[t.dataset.model]) {
    t.closest('.input')?.classList.remove('is-error');
  }
}
function onKey(e) {
  if (e.key === 'Escape') closeDropdowns();
  if (e.target.dataset.otp !== undefined && e.key === 'Backspace' && !e.target.value && e.target.previousElementSibling) e.target.previousElementSibling.focus();
  if (e.target.dataset.live === 'search' && e.key === 'Enter') {
    const q = (APP.form.q || '').trim(); if (q && !APP.recent.includes(q)) APP.recent.unshift(q);
  }
}
function onSubmit(e) { const f = e.target.closest('[data-submit]'); if (!f) return; e.preventDefault(); SUBMIT[f.dataset.submit](); }

/* Co khung điện thoại cho vừa chiều cao cửa sổ (laptop không phải cuộn) */
function fitPhone() {
  const phone = document.querySelector('.phone');
  if (window.innerWidth <= 430) { phone.style.zoom = ''; return; }           // điện thoại thật: full màn hình
  const reserve = window.innerWidth >= 1100 ? 48 : 196;                      // màn rộng: chip + mô tả nằm bên phải
  const scale = Math.max(0.5, Math.min(1, (window.innerHeight - reserve) / 844));
  phone.style.zoom = scale.toFixed(3);
}

function boot() {
  renderSidebar(); applyTheme();
  const screen = $('#screen');
  screen.addEventListener('click', onClick);
  screen.addEventListener('input', onInput);
  screen.addEventListener('change', onInput);
  screen.addEventListener('keydown', onKey);
  screen.addEventListener('submit', onSubmit);
  $('#side-nav').addEventListener('click', (e) => { const b = e.target.closest('[data-nav]'); if (b) openFromSidebar(b.dataset.nav); });
  $('#states').addEventListener('click', (e) => {
    const s = e.target.closest('[data-state]'); if (s) return setVariant(Number(s.dataset.state));
    const d = e.target.closest('[data-demo]'); if (d) ACT[d.dataset.demo]();
  });
  document.querySelectorAll('[data-theme-set]').forEach((b) => b.addEventListener('click', () => { APP.theme = b.dataset.themeSet; applyTheme(); render(); }));
  $('#reset').addEventListener('click', () => { const t = APP.theme; APP = Object.assign(SEED(), { theme: t, screen: 'home', params: {}, stack: [], variant: {}, form: {}, errors: {}, ui: {}, overlay: null, toast: null }); render(true); toast('Đã đặt lại dữ liệu mẫu'); });
  $('#menu-toggle').addEventListener('click', () => document.querySelector('.side').classList.toggle('is-open'));
  $('#fab-menu').addEventListener('click', () => document.querySelector('.side').classList.add('is-open'));

  fitPhone();
  window.addEventListener('resize', () => { fitPhone(); requestAnimationFrame(fitPhone); });
  if (window.ResizeObserver) new ResizeObserver(fitPhone).observe(document.documentElement);

  const hash = location.hash.replace('#/', '');
  if (hash && SCREENS[hash]) { openFromSidebar(hash); return; }
  render(true);
  setTimeout(() => { if (APP.screen === 'splash' && !APP.variant.splash) go('intro', {}, { replace: true }); }, 1800);
}
document.addEventListener('DOMContentLoaded', boot);
