/* ============ Helpers ============ */
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const vnd = (n) => Number(n).toLocaleString('vi-VN').replace(/,/g, '.');
const today = () => { const d = new Date(); return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`; };
const attr = (o) => esc(JSON.stringify(o));

/* ============ Layout pieces ============ */
function navbar(title, { back = true, right = '' } = {}) {
  return `<div class="navbar">
    ${back ? `<button class="icon-btn" data-act="back" aria-label="Quay lại">${icon('back', 22)}</button>` : '<span></span>'}
    <div class="navbar__title">${title}</div>
    <div style="display:grid;place-items:center">${right}</div>
  </div>`;
}

function tabbar(active) {
  const items = [['home', 'home', 'Trang chủ'], ['devices', 'grid', 'Thiết bị'], ['utilities', 'sparkles', 'Tiện ích'], ['profile', 'user', 'Tôi']];
  return `<nav class="tabbar">${items.map(([k, ic, l]) =>
    `<button class="${active === k ? 'is-active' : ''}" data-tab="${k}">${icon(ic, 24)}<span>${l}</span></button>`).join('')}</nav>`;
}

function topActions() {
  const unread = APP.notifications.some((n) => !n.read);
  return `<div class="topbar__actions">
    <button class="circle-btn" data-go="search" aria-label="Tìm kiếm">${icon('search', 20)}</button>
    <button class="circle-btn" data-go="addDevice" aria-label="Thêm thiết bị">${icon('plus', 20)}</button>
    <button class="circle-btn" data-go="notifications" aria-label="Thông báo">${icon('bell', 20)}${unread ? '<i class="dot"></i>' : ''}</button>
  </div>`;
}

/* ============ Device helpers ============ */
const devIcon = (d, cls = '') => {
  const meta = DEVICE_META[d.type] || { icon: 'robot' };
  return `<span class="dev-icon ${d.status === 'on' ? 'dev-icon--on' : ''} ${cls}">${icon(meta.icon, cls.includes('lg') ? 30 : 22)}</span>`;
};
const roomName = (id) => (APP.rooms.find((r) => r.id === id) || {}).name || 'Chưa phân loại';
const statusLabel = (s, long = false) => s === 'on' ? 'ON' : s === 'off' ? 'OFF' : (long ? 'DISCONNECTED' : 'DISCONNECT');
const statusCls = (s) => s === 'on' ? 'status--on' : s === 'off' ? 'status--off' : 'status--dis';

function toggleHTML(d, small = false) {
  return `<button class="toggle ${small ? 'toggle--sm' : ''} ${d.status === 'on' ? 'is-on' : ''}" ${d.status === 'dis' ? 'disabled' : ''}
    data-act="toggleDevice" data-arg="${d.id}" aria-label="Bật/tắt ${esc(d.name)}"></button>`;
}

function devCard(d) {
  return `<div class="dev-card" data-go="control" data-p='${attr({ id: d.id })}'>
    <button class="dev-card__more" data-go="deviceInfo" data-p='${attr({ id: d.id })}' aria-label="Thêm">${icon('moreH', 20)}</button>
    ${devIcon(d)}
    <div class="dev-card__name">${esc(d.name)}</div>
    <div class="dev-card__room">${esc(roomName(d.room))}</div>
    <div class="dev-card__foot">
      <span class="status status--plain ${statusCls(d.status)}">${statusLabel(d.status, true)}</span>
      ${d.status === 'dis' ? '' : toggleHTML(d)}
    </div>
  </div>`;
}

function devRow(d) {
  return `<div class="dev-row" data-go="control" data-p='${attr({ id: d.id })}'>
    ${devIcon(d)}
    <div class="dev-row__name">${esc(d.name)}<div class="dev-row__room">${esc(roomName(d.room))}</div></div>
    <span></span>
    <span class="status dev-row__status ${statusCls(d.status)}" style="font-size:12px">${statusLabel(d.status)}</span>
    ${toggleHTML(d, true)}
  </div>`;
}

function pendingCard(p) {
  return `<div class="card card--pad">
    <div class="row" style="align-items:flex-start">
      <span class="dev-icon">${icon((DEVICE_META[p.type] || {}).icon || 'robot', 22)}</span>
      <div class="grow">
        <div class="row row--between"><b style="font-size:15px">${esc(p.name)}</b><span class="badge">Chờ duyệt</span></div>
        <div class="t-cap" style="margin-top:4px;color:var(--text-2)">Chủ sở hữu: ${esc(p.owner)}<br>Ngày gửi: ${esc(p.date)}</div>
      </div>
    </div>
    <button class="btn btn--outline btn--sm" style="margin-top:14px" data-act="cancelRequest" data-arg="${p.id}">Hủy yêu cầu</button>
  </div>`;
}

function emptyCard(title, text, withAdd = false) {
  return `<div class="empty">${withAdd ? `<button class="add-blob" data-go="addDevice" aria-label="Thêm thiết bị">${icon('plus', 44)}</button>` : ''}
    <p class="empty__title">${title}</p><p class="empty__text">${text}</p></div>`;
}
function errBox(title = 'Không thể tải dữ liệu', text = 'Có lỗi xảy ra khi tải thông tin năng lượng. Vui lòng kiểm tra kết nối mạng.') {
  return `<div class="err-box"><div class="warn-ico">${icon('alert', 24)}</div><p class="err-box__title">${title}</p><p class="err-box__text">${text}</p></div>`;
}

/* ============ Overlays ============ */
function confirmModal({ title, text, ok = 'Xác nhận', cancel = 'Hủy', act, arg = '', kind = 'warn' }) {
  const ico = kind === 'ok' ? `<div class="ok-ico">${icon('check', 28)}</div>` : `<div class="warn-ico" style="width:60px;height:60px">${icon('alert', 28)}</div>`;
  return `<div class="modal">${ico}<p class="modal__title">${title}</p>${text ? `<p class="modal__text">${text}</p>` : '<div style="height:12px"></div>'}
    <div class="btn-row">${act ? `<button class="btn btn--pill" data-act="${act}" data-arg="${esc(arg)}">${ok}</button>` : ''}
    ${cancel ? `<button class="btn btn--outline btn--pill" data-act="closeOverlay">${cancel}</button>` : ''}</div></div>`;
}
function infoModal({ title, text = '', kind = 'ok', btn = 'Đóng', act = 'closeOverlay', arg = '' }) {
  const ico = kind === 'ok' ? `<div class="ok-ico">${icon('check', 28)}</div>` : `<div class="warn-ico" style="width:60px;height:60px">${icon('alert', 28)}</div>`;
  return `<div class="modal">${ico}<p class="modal__title">${title}</p>${text ? `<p class="modal__text">${text}</p>` : '<div style="height:12px"></div>'}
    <button class="btn btn--pill" data-act="${act}" data-arg="${esc(arg)}">${btn}</button></div>`;
}
function sheet(title, body, footer = '') {
  return `<div class="sheet"><div class="sheet__head"><span></span><div class="sheet__title">${title}</div>
    <button class="icon-btn" style="width:40px;height:40px" data-act="closeOverlay" aria-label="Đóng">${icon('xCircle', 22)}</button></div>
    <div class="sheet__body">${body}</div>${footer ? `<div style="padding:0 20px">${footer}</div>` : ''}</div>`;
}

/* ============ Form fields ============ */
function field({ label, name, type = 'text', ph = '', req = false, err = '', icon: ic = '', eye = false, grey = false, value }) {
  const v = value ?? (APP.form[name] ?? '');
  return `<div class="field">${label ? `<label for="f-${name}">${label}${req ? ' <span class="req">*</span>' : ''}</label>` : ''}
    <div class="input ${err ? 'is-error' : ''} ${grey ? 'input--grey' : ''}">${ic ? icon(ic, 18, 'style="color:var(--text-3)"') : ''}
      <input id="f-${name}" name="${name}" type="${type}" placeholder="${esc(ph)}" value="${esc(v)}" data-model="${name}" autocomplete="off">
      ${eye ? `<button type="button" data-act="peek" data-arg="f-${name}" aria-label="Hiện mật khẩu" style="color:var(--text-3)">${icon('eyeOff', 18)}</button>` : ''}
    </div>${err ? `<span class="field__err">${err}</span>` : ''}</div>`;
}
/* Dropdown tự vẽ (không dùng <select> gốc) – xử lý mở/chọn ở app.js (data-dd-*) */
function selectField({ label, name, options, ph = '' }) {
  const v = APP.form[name] ?? '';
  return `<div class="field"><label>${label}</label><div class="dd" data-dd="${name}">
    <button type="button" class="input dd__btn" data-dd-toggle aria-haspopup="listbox" aria-expanded="false">
      <span class="dd__value ${v ? '' : 'is-ph'}" data-ph="${esc(ph)}">${esc(v || ph)}</span>${icon('chevD', 18)}</button>
    <div class="dd__menu" role="listbox">${options.map((o) => `<button type="button" class="dd__opt ${o === v ? 'is-selected' : ''}" role="option" aria-selected="${o === v}" data-dd-opt="${esc(o)}"><span>${esc(o)}</span>${icon('check', 16)}</button>`).join('')}</div>
  </div></div>`;
}

/* ============ Charts (SVG) ============ */
function barChart(set, { w = 300, h = 190 } = {}) {
  const max = Math.max(...set.bars) * 1.08;
  const n = set.bars.length; const gap = n > 5 ? 10 : 18; const bw = (w - gap * (n - 1)) / n;
  const top = 34; const ch = h - top - 24;
  let out = '';
  set.bars.forEach((v, i) => {
    const bh = Math.max(8, (v / max) * ch); const x = i * (bw + gap); const y = top + ch - bh;
    const hi = i === set.hi;
    out += `<rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="6" fill="${hi ? 'var(--lh-red)' : 'var(--g30)'}" ${hi ? '' : 'opacity=".9"'}/>`;
    out += `<text x="${x + bw / 2}" y="${h - 4}" text-anchor="middle" font-size="10.5" fill="${hi ? 'var(--text)' : 'var(--text-3)'}" font-weight="${hi ? 600 : 400}">${set.labels[i]}</text>`;
    if (hi) {
      const cx = x + bw / 2; const cy = Math.max(22, y - 26);
      out += `<g><path d="M${cx - 5} ${cy + 19} L${cx} ${cy + 26} L${cx + 5} ${cy + 19}Z" fill="var(--lh-red)"/>
        <circle cx="${cx}" cy="${cy}" r="21" fill="var(--surface)" stroke="var(--lh-red)" stroke-width="3"/>
        <text x="${cx}" y="${cy + 1}" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text)">${v}</text>
        <text x="${cx}" y="${cy + 11}" text-anchor="middle" font-size="7" fill="var(--text-3)">kWh</text></g>`;
    }
  });
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="Biểu đồ cột điện năng">${out}</svg>`;
}

function areaChart(set, { w = 300, h = 200 } = {}) {
  const left = 46; const top = 16; const bottom = 26; const cw = w - left - 10; const ch = h - top - bottom;
  const max = 100; const vals = set.bars.map((v) => Math.min(95, (v / Math.max(...set.bars)) * 88));
  const pts = vals.map((v, i) => [left + (cw / (vals.length - 1)) * i, top + ch - (v / max) * ch]);
  const line = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ');
  const area = `${line} L${pts[pts.length - 1][0]} ${top + ch} L${pts[0][0]} ${top + ch}Z`;
  const grid = [25, 50, 75, 100].map((g) => `<text x="0" y="${top + ch - (g / max) * ch + 4}" font-size="10" fill="var(--text-2)">${g} kWh</text>`).join('');
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="Biểu đồ đường điện năng">
    <defs><linearGradient id="ag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--g45)" stop-opacity=".9"/><stop offset="1" stop-color="var(--g30)" stop-opacity=".25"/></linearGradient></defs>
    ${grid}<path d="${area}" fill="url(#ag)"/><path d="${line}" fill="none" stroke="var(--lh-red)" stroke-width="1.8"/>
    ${pts.map((p) => `<circle cx="${p[0]}" cy="${p[1]}" r="2.6" fill="var(--lh-red)"/>`).join('')}
    ${set.labels.map((l, i) => `<text x="${pts[i][0]}" y="${h - 6}" text-anchor="middle" font-size="10" fill="var(--text-2)">${l}</text>`).join('')}</svg>`;
}

function donut(segs, center, { size = 190, stroke = 22, gap = 2 } = {}) {
  const r = (size - stroke) / 2; const c = 2 * Math.PI * r; const total = segs.reduce((a, s) => a + s.v, 0) || 1;
  let off = 0; let arcs = '';
  segs.forEach((s) => {
    const len = (s.v / total) * c;
    arcs += `<circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${s.color}" stroke-width="${stroke}"
      stroke-dasharray="${Math.max(0, len - gap)} ${c}" stroke-dashoffset="${-off}" stroke-linecap="${s.round ? 'round' : 'butt'}"/>`;
    off += len;
  });
  return `<div style="position:relative;width:${size}px;height:${size}px;margin:0 auto">
    <svg width="${size}" height="${size}" style="transform:rotate(-90deg)">${segs.length ? arcs : `<circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="var(--surface-3)" stroke-width="${stroke}"/>`}</svg>
    <div style="position:absolute;inset:0;display:grid;place-items:center;text-align:center"><div style="max-width:${Math.round(size - stroke * 2 - 14)}px;line-height:1.25">${center}</div></div></div>`;
}

function progressRing(pct, size = 190) {
  const stroke = 10; const r = (size - stroke) / 2; const c = 2 * Math.PI * r;
  return `<div class="ring" style="width:${size}px;height:${size}px"><svg width="${size}" height="${size}" style="transform:rotate(-90deg)">
    <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="var(--lh-red-soft)" stroke-width="${stroke}"/>
    <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="var(--lh-red)" stroke-width="${stroke}" stroke-linecap="round"
      stroke-dasharray="${(pct / 100) * c} ${c}" style="transition:stroke-dasharray .3s"/></svg>
    <div class="ring__val">${Math.round(pct)}%</div></div>`;
}

function segmentHTML(items, active, act) {
  return `<div class="segment">${items.map((t) => `<button class="${t === active ? 'is-active' : ''}" data-act="${act}" data-arg="${t}">${t}</button>`).join('')}</div>`;
}
function tabsHTML(items, active, act) {
  return `<div class="tabs">${items.map(([k, l]) => `<button class="${k === active ? 'is-active' : ''}" data-act="${act}" data-arg="${k}">${l}</button>`).join('')}</div>`;
}

function calendarHTML(selected = [18], act = 'pickDate') {
  const dows = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
  let cells = dows.map((d) => `<span class="dow">${d}</span>`).join('');
  for (let d = 1; d <= 35; d++) {
    const day = d <= 31 ? d : d - 31;
    const muted = d > 31;
    cells += `<span class="${muted ? 'muted' : ''} ${!muted && selected.includes(day) ? 'sel' : ''}" ${muted ? '' : `data-act="${act}" data-arg="${day}" style="cursor:pointer"`}>${day}</span>`;
  }
  return `<div class="cal"><div class="row row--between" style="margin-bottom:10px"><b>May 2026</b><span class="row" style="gap:6px;color:var(--text-3)">${icon('chevL', 18)}${icon('chevR', 18)}</span></div>
    <div class="cal__grid">${cells}</div></div>`;
}

/* Avatar dạng icon (không dùng ảnh người) */
function avatarIcon(cls = '', style = '') {
  const xl = /avatar--xl/.test(cls);
  return `<span class="avatar avatar--icon ${cls}"${style ? ` style="${style}"` : ''} aria-hidden="true">${icon('user', xl ? 46 : 22)}</span>`;
}

/* Logo chính thức: logo chữ (LUXHOVO) và logo hình (app icon LH) */
function logoWord(h = 18, extra = '') { return `<img class="logo-word" src="assets/img/logo-wordmark.svg" alt="LUX HOVO" style="height:${h}px;${extra}">`; }
function logoApp(size = 64, extra = '') { return `<img class="logo-app" src="assets/img/logo-app.svg" alt="LUX HOVO" style="width:${size}px;height:${size}px;${extra}">`; }
