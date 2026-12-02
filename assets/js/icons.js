/* Bộ icon outline 2D – nét đồng nhất, bo tròn đầu nét (theo icon style LuxHovo) */
const ICON_PATHS = {
  home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9v11h5v-6h4v6h5V9"/>',
  grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/>',
  sparkles: '<path d="M10 3.5 11.6 8.4 16.5 10 11.6 11.6 10 16.5 8.4 11.6 3.5 10 8.4 8.4Z"/><path d="M18 14.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8Z"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  bell: '<path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15Z"/><path d="M10 21h4"/>',
  back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  chevR: '<path d="m9 6 6 6-6 6"/>',
  chevL: '<path d="m15 6-6 6 6 6"/>',
  chevD: '<path d="m6 9 6 6 6-6"/>',
  arrowR: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  moreV: '<circle cx="12" cy="5" r="1.2" fill="currentColor"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/><circle cx="12" cy="19" r="1.2" fill="currentColor"/>',
  moreH: '<circle cx="5" cy="12" r="1.2" fill="currentColor"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/><circle cx="19" cy="12" r="1.2" fill="currentColor"/>',
  bolt: '<path d="M13 2 4.5 13.5H12L11 22l8.5-11.5H12Z" fill="currentColor" stroke="none"/>',
  dollar: '<path d="M12 3v18"/><path d="M16.5 7.5c-.8-1.4-2.5-2-4.5-2-2.5 0-4.3 1.3-4.3 3.2 0 4.3 8.8 2.4 8.8 6.9 0 2-1.9 3.4-4.5 3.4-2.2 0-3.9-.8-4.8-2.4"/>',
  washer: '<rect x="4" y="3" width="16" height="18" rx="2.5"/><path d="M4 7.5h16"/><circle cx="12" cy="14" r="4"/><path d="M10 14.6c.9.7 2.6.7 4-.6"/><circle cx="7" cy="5.3" r=".6" fill="currentColor"/><circle cx="9" cy="5.3" r=".6" fill="currentColor"/>',
  fridge: '<rect x="6" y="2.5" width="12" height="19" rx="2"/><path d="M6 10h12M9 5.5v2M9 12.5v3"/>',
  oven: '<rect x="3.5" y="3.5" width="17" height="17" rx="2"/><path d="M3.5 8h17"/><rect x="7" y="11" width="10" height="6.5" rx="1"/><circle cx="7" cy="5.8" r=".6" fill="currentColor"/><circle cx="10" cy="5.8" r=".6" fill="currentColor"/>',
  hood: '<path d="M9 3h6v6l5.5 6.5h-17L9 9Z"/><path d="M3.5 15.5h17V18h-17Z"/><path d="M8 20h.01M12 20h.01M16 20h.01"/>',
  aircon: '<rect x="2.5" y="5" width="19" height="8" rx="2"/><path d="M6 10h12M7 16.5c0 1.2-1 1.5-1 2.5M12 16.5V20M17 16.5c0 1.2 1 1.5 1 2.5"/>',
  bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3Z"/>',
  robot: '<rect x="5" y="7" width="14" height="12" rx="3"/><path d="M12 3v4M9 12h.01M15 12h.01M9.5 15.5c1.5 1 3.5 1 5 0"/><path d="M2.5 12v3M21.5 12v3"/>',
  power: '<path d="M12 3v8"/><path d="M6.6 6.6a8 8 0 1 0 10.8 0"/>',
  wifi: '<path d="M2.5 9a14 14 0 0 1 19 0"/><path d="M5.5 12.5a9.5 9.5 0 0 1 13 0"/><path d="M8.7 16a5 5 0 0 1 6.6 0"/><circle cx="12" cy="19.2" r="1" fill="currentColor"/>',
  wifi2: '<path d="M5.5 12.5a9.5 9.5 0 0 1 13 0"/><path d="M8.7 16a5 5 0 0 1 6.6 0"/><circle cx="12" cy="19.2" r="1" fill="currentColor"/>',
  wifi1: '<circle cx="12" cy="19.2" r="1.2" fill="currentColor"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.5h.01"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14.5c2.2.7 3.5 2.7 3.5 5.5"/>',
  userPlus: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><path d="M19 8v6M16 11h6"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/>',
  gears: '<circle cx="9" cy="9" r="2.2"/><path d="M9 3.5v1.6M9 12.9v1.6M3.5 9h1.6M12.9 9h1.6M5.1 5.1l1.1 1.1M11.8 11.8l1.1 1.1M5.1 12.9l1.1-1.1M11.8 6.2l1.1-1.1"/><circle cx="16.5" cy="16.5" r="1.8"/><path d="M16.5 12.5v1.3M16.5 19.2v1.3M12.5 16.5h1.3M19.2 16.5h1.3"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6"/><path d="M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
  eyeOff: '<path d="M3 3l18 18"/><path d="M10.6 5.1A10 10 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3 3.8M6.6 6.6C3.7 8.4 2 12 2 12s3.6 7 10 7a9.6 9.6 0 0 0 5.4-1.6"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
  lock: '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>',
  lockUser: '<path d="M14 21H6a2 2 0 0 1-2-2v-6.5a2 2 0 0 1 2-2h12a2 2 0 0 1 1 .3"/><path d="M7.5 10.5V7.5a4.5 4.5 0 0 1 9 0v3"/><circle cx="18" cy="17" r="4"/><circle cx="18" cy="16" r="1.2"/><path d="M15.8 19.4c.6-.9 1.3-1.2 2.2-1.2s1.6.3 2.2 1.2"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  checkCircle: '<circle cx="12" cy="12" r="9"/><path d="m8 12.5 3 3 5-6"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  xCircle: '<circle cx="12" cy="12" r="9"/><path d="m9 9 6 6M15 9l-6 6"/>',
  alert: '<path d="M10.3 3.9 2.6 17.5A2 2 0 0 0 4.3 20.5h15.4a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" fill="currentColor" stroke="currentColor"/><path d="M12 9v4.5" stroke="#fff"/><circle cx="12" cy="16.8" r="1" fill="#fff" stroke="none"/>',
  alertLine: '<path d="M10.3 3.9 2.6 17.5A2 2 0 0 0 4.3 20.5h15.4a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4.5M12 17h.01"/>',
  qr: '<rect x="3.5" y="3.5" width="6.5" height="6.5" rx="1"/><rect x="14" y="3.5" width="6.5" height="6.5" rx="1"/><rect x="3.5" y="14" width="6.5" height="6.5" rx="1"/><path d="M14 14h2.5v2.5H14ZM18 18h2.5v2.5H18ZM14 19h1.5M19.5 14v2"/>',
  scan: '<path d="M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16"/><path d="M8 8h3v3H8ZM13 13h3v3h-3ZM13 8h3M8 16h3"/>',
  keypad: '<rect x="2.5" y="5.5" width="19" height="13" rx="2"/><path d="M6.5 10v4M10 10h2.2v2h-2.2v2h2.2M15.5 10h2.2v4h-2.2M15.5 12h2.2"/>',
  cameraOff: '<path d="M3 3l18 18"/><path d="M8.5 5.5 9.8 4h4.4l1.5 2H19a2 2 0 0 1 2 2v9.5M18 19H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h1"/><path d="M9.6 10.2A3.5 3.5 0 0 0 14 15"/>',
  camera: '<path d="M4 7.5h3l1.6-2.5h6.8L17 7.5h3a1 1 0 0 1 1 1V19a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8.5a1 1 0 0 1 1-1Z"/><circle cx="12" cy="13" r="3.5"/>',
  phone: '<path d="M5 3.5h3.5l1.8 4.5-2.3 1.4a11 11 0 0 0 6.6 6.6l1.4-2.3 4.5 1.8V19a1.5 1.5 0 0 1-1.6 1.5A16.5 16.5 0 0 1 3.5 5.1 1.5 1.5 0 0 1 5 3.5Z" fill="currentColor"/>',
  phoneLine: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/>',
  at: '<circle cx="12" cy="12" r="4"/><path d="M16 8v5a2.5 2.5 0 0 0 5 0v-1a9 9 0 1 0-3.5 7.1"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.3a2.6 2.6 0 0 1 5 .9c0 1.7-2.5 2.2-2.5 3.8M12 17h.01"/>',
  headset: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="13" width="4" height="6" rx="1.5"/><rect x="17" y="13" width="4" height="6" rx="1.5"/><path d="M19 19c0 1.5-1.5 2.5-4 2.5h-2"/>',
  hand: '<path d="M7 11.5V6.5a1.5 1.5 0 0 1 3 0v4M10 10V5a1.5 1.5 0 0 1 3 0v5M13 10V6a1.5 1.5 0 0 1 3 0v6"/><path d="M16 9.5a1.5 1.5 0 0 1 3 0V14a7 7 0 0 1-7 7h-.6a6 6 0 0 1-4.6-2.2L4 15.4a1.5 1.5 0 0 1 2.2-2L7 14.3"/>',
  pencil: '<path d="M4 20h4L19 9a2.1 2.1 0 0 0-3-3L5 17Z"/><path d="m14 7 3 3"/>',
  refresh: '<path d="M4 12a8 8 0 1 0 2.5-5.8"/><path d="M4 4v4.5h4.5"/>',
  reset: '<path d="M20 12a8 8 0 1 1-2.5-5.8"/><path d="M20 4v4.5h-4.5"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5Z"/><path d="m3 13 9 5 9-5"/>',
  pin: '<path d="M12 21s-6.5-5.4-6.5-11a6.5 6.5 0 0 1 13 0C18.5 15.6 12 21 12 21Z"/><circle cx="12" cy="10" r="2.3"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  sort: '<path d="M8 4v16M4.5 7.5 8 4l3.5 3.5M16 20V4M12.5 16.5 16 20l3.5-3.5"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.8"/><path d="m21 16-5-5-9 9"/>',
  cameraPlus: '<path d="M4 7.5h3l1.6-2.5h6.8L17 7.5h3a1 1 0 0 1 1 1V19a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8.5a1 1 0 0 1 1-1Z"/><circle cx="12" cy="13" r="3.5"/><path d="M19 3v3M17.5 4.5h3"/>',
  shield: '<path d="M12 3 4.5 6v5.5c0 4.5 3.2 8.2 7.5 9.5 4.3-1.3 7.5-5 7.5-9.5V6Z" fill="currentColor"/><path d="m9 12 2.2 2.2L15.5 10" stroke="#fff"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  droplet: '<path d="M12 3s6.5 7 6.5 11.5a6.5 6.5 0 0 1-13 0C5.5 10 12 3 12 3Z" fill="currentColor"/>',
  receipt: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2Z" fill="currentColor"/><path d="M9 8h6M9 12h6" stroke="#fff"/>',
  homeFill: '<path d="M3 11 12 3.5 21 11v9.5H3Z" fill="currentColor"/><rect x="10" y="14" width="4" height="6.5" fill="#fff" stroke="none"/>',
  homePlus: '<path d="M3 11 12 3.5 21 11v9.5H3Z" fill="currentColor"/><path d="M12 11.5v6M9 14.5h6" stroke="#fff"/>',
  book: '<path d="M3 5.5c3-1 6-1 9 1 3-2 6-2 9-1v14c-3-1-6-1-9 1-3-2-6-2-9-1Z"/><path d="M12 6.5v14"/>',
  edit: '<path d="M4 6h10M4 11h10M4 16h6"/><path d="m14 20 6.5-6.5a1.5 1.5 0 0 0-2-2L12 18v2Z" fill="currentColor"/>',
  gauge: '<path d="M4 18a8.5 8.5 0 1 1 16 0"/><path d="m12 14 4-5"/>',
  fan: '<circle cx="12" cy="12" r="2"/><path d="M12 10c0-4 1.5-6.5 4-6.5 2 0 2.5 3-1 5M14 12c4 0 6.5 1.5 6.5 4 0 2-3 2.5-5-1M12 14c0 4-1.5 6.5-4 6.5-2 0-2.5-3 1-5M10 12c-4 0-6.5-1.5-6.5-4 0-2 3-2.5 5 1"/>',
  filter: '<rect x="4" y="5" width="16" height="14" rx="3"/><path d="M8 10h8M9.5 14h5"/>',
  zalo: '<rect x="3" y="4" width="18" height="16" rx="4"/><path d="M7 9h4l-4 5h4M13.5 9.5v4.5M17.5 11.7a1.8 1.8 0 1 1 0 .1"/>',
  logout: '<path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4M10 16l-4-4 4-4M6 12h10"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z"/>',
  share: '<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="m8.2 10.8 7.6-3.6M8.2 13.2l7.6 3.6"/>',
  signal: '<path d="M4 18h2v2H4ZM9 14h2v6H9ZM14 10h2v10h-2ZM19 6h2v14h-2Z" fill="currentColor" stroke="none"/>',
  battery: '<rect x="2.5" y="7" width="17" height="10" rx="2.5"/><rect x="4.5" y="9" width="13" height="6" rx="1" fill="currentColor" stroke="none"/><path d="M21.5 10.5v3"/>',
  google: ''
};

function icon(name, size = 22, extra = '') {
  if (name === 'google') {
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" ${extra}><path fill="#4285F4" d="M22.5 12.2c0-.8-.1-1.4-.2-2.1H12v4h5.9a5.1 5.1 0 0 1-2.2 3.3v2.7h3.6c2-1.9 3.2-4.7 3.2-7.9Z"/><path fill="#34A853" d="M12 23c3 0 5.5-1 7.3-2.7l-3.6-2.8c-1 .7-2.2 1-3.7 1-2.9 0-5.3-1.9-6.2-4.5H2.1v2.9A11 11 0 0 0 12 23Z"/><path fill="#FBBC05" d="M5.8 14c-.2-.7-.4-1.4-.4-2s.1-1.4.4-2V7.1H2.1a11 11 0 0 0 0 9.8Z"/><path fill="#EA4335" d="M12 5.4c1.6 0 3.1.6 4.2 1.7l3.2-3.2A11 11 0 0 0 2.1 7.1L5.8 10c.9-2.7 3.3-4.6 6.2-4.6Z"/></svg>`;
  }
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${ICON_PATHS[name] || ''}</svg>`;
}

/* Ảnh phòng minh họa bằng SVG (gradient + nội thất tối giản) */
const ROOM_ART = {
  living: { bg: ['#d9d2c6', '#efe9df'], floor: '#b9a58a', art: '<rect x="70" y="58" width="120" height="34" rx="6" fill="#4a4f57"/><rect x="62" y="70" width="18" height="30" rx="5" fill="#3d4148"/><rect x="180" y="70" width="18" height="30" rx="5" fill="#3d4148"/><rect x="92" y="60" width="22" height="16" rx="4" fill="#e8e1d4"/><rect x="146" y="60" width="22" height="16" rx="4" fill="#e8e1d4"/><path d="M226 30v60M226 30l-16 8" stroke="#2d2d2d" stroke-width="3" fill="none"/><circle cx="208" cy="40" r="8" fill="#2d2d2d"/><path d="M34 92c0-18 4-40 14-50M40 70c-8-4-14-12-14-22M44 60c8-6 10-14 10-22" stroke="#6d7b55" stroke-width="3" fill="none"/><rect x="30" y="88" width="20" height="14" rx="3" fill="#8a7357"/>' },
  bedroom: { bg: ['#3d342f', '#7b6553'], floor: '#4a3a30', art: '<rect x="20" y="18" width="70" height="56" rx="3" fill="#c9b79e" opacity=".55"/><path d="M20 46h70M55 18v56" stroke="#3d342f" stroke-width="2"/><rect x="120" y="44" width="120" height="44" rx="6" fill="#efe5d8"/><rect x="120" y="30" width="16" height="58" rx="4" fill="#6b4f3a"/><rect x="138" y="48" width="34" height="14" rx="5" fill="#fff"/><rect x="176" y="48" width="34" height="14" rx="5" fill="#fff"/><rect x="120" y="70" width="120" height="20" rx="4" fill="#b8a48d"/><circle cx="104" cy="58" r="8" fill="#f3c77a" opacity=".9"/><rect x="98" y="66" width="12" height="22" rx="2" fill="#6b4f3a"/>' },
  dining: { bg: ['#9fc2a8', '#e3ede4'], floor: '#cbb89f', art: '<rect x="0" y="62" width="260" height="10" fill="#3d4148"/><path d="M60 0v20M130 0v24M200 0v20" stroke="#8a6b4a" stroke-width="2"/><ellipse cx="60" cy="24" rx="16" ry="8" fill="#b48a5a"/><ellipse cx="130" cy="28" rx="18" ry="9" fill="#b48a5a"/><ellipse cx="200" cy="24" rx="16" ry="8" fill="#b48a5a"/><rect x="50" y="78" width="160" height="8" rx="3" fill="#8a6b4a"/><rect x="62" y="86" width="6" height="22" fill="#6b4f3a"/><rect x="192" y="86" width="6" height="22" fill="#6b4f3a"/><circle cx="110" cy="72" r="6" fill="#e07a3c"/><rect x="140" y="64" width="6" height="14" rx="2" fill="#d8d0c4"/>' },
  kitchen: { bg: ['#e9e6e1', '#f7f5f2'], floor: '#d1c7b8', art: '<rect x="20" y="20" width="220" height="22" rx="3" fill="#ffffff" stroke="#cfc8bd"/><rect x="20" y="56" width="220" height="38" rx="3" fill="#ffffff" stroke="#cfc8bd"/><path d="M75 56v38M130 56v38M185 56v38" stroke="#cfc8bd"/><rect x="140" y="60" width="38" height="30" rx="4" fill="#e8e8e8" stroke="#bbb"/><circle cx="159" cy="75" r="10" fill="#9aa1ab"/><rect x="40" y="44" width="10" height="12" rx="2" fill="#6d7b55"/>' },
  laundry: { bg: ['#dfe3e8', '#f4f6f8'], floor: '#c9cdd3', art: '<rect x="80" y="26" width="56" height="70" rx="6" fill="#fff" stroke="#bfc4cc"/><circle cx="108" cy="66" r="18" fill="#cfd5dd" stroke="#6b7280" stroke-width="3"/><rect x="142" y="26" width="56" height="70" rx="6" fill="#fff" stroke="#bfc4cc"/><circle cx="170" cy="66" r="18" fill="#cfd5dd" stroke="#6b7280" stroke-width="3"/><rect x="30" y="20" width="34" height="40" rx="3" fill="#e9dcc7"/>' },
  office: { bg: ['#c8ccd3', '#eceef1'], floor: '#9aa0a8', art: '<rect x="50" y="62" width="160" height="8" rx="2" fill="#5b4636"/><rect x="60" y="70" width="6" height="30" fill="#5b4636"/><rect x="194" y="70" width="6" height="30" fill="#5b4636"/><rect x="100" y="30" width="62" height="34" rx="3" fill="#1f2328"/><rect x="128" y="64" width="6" height="6" fill="#1f2328"/><circle cx="220" cy="40" r="12" fill="#6d7b55"/>' }
};
function roomArt(kind = 'living', h = 104) {
  const r = ROOM_ART[kind] || ROOM_ART.living;
  const id = 'g' + Math.random().toString(36).slice(2, 8);
  return `<svg viewBox="0 0 260 108" width="100%" height="${h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${r.bg[0]}"/><stop offset="1" stop-color="${r.bg[1]}"/></linearGradient>
    <linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".38"/><stop offset=".55" stop-color="#000" stop-opacity="0"/></linearGradient></defs>
    <rect width="260" height="108" fill="url(#${id})"/><rect y="90" width="260" height="18" fill="${r.floor}"/>${r.art}
    <rect width="260" height="108" fill="url(#${id}s)"/></svg>`;
}
