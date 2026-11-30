// kt_base.js: dasar bersama semua format tambahan. Pemeran (orang, stik, Si Hati, Si Otak, Si Koin) + alat gambar.
// Semua fungsi murni dari t (deterministik). Tidak ada teks tetap, logo, atau gambar pihak ketiga.
const KT = (() => {
  const INK = '#2b1b3d', LW = 11, rad = d => d * Math.PI / 180;
  // huruf yang dipakai kit tapi tidak dimuat mesin secara bawaan: muat sebelum frame pertama
  const HURUF = ['500 40px "IBM Plex Mono"', '600 40px "IBM Plex Mono"', '400 40px VT323', '600 40px "Playfair Display"', '900 40px "Playfair Display"', '800 40px "Barlow Condensed"', '700 40px Nunito', '800 40px Figtree', '400 40px Anton'];
  try { const muat = Promise.all(HURUF.map(f => document.fonts.load(f).catch(() => {}))); if (window.READY && window.READY.then) window.READY = window.READY.then(() => muat); } catch (e) {}
  const out = (c, lw = LW, col = INK) => { c.strokeStyle = col; c.lineWidth = lw; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke(); };
  const pop = (t, t0, d = 0.3) => t < t0 ? 0 : E.outBack(clamp((t - t0) / d));          // 0 → 1 dengan pantulan
  const ease = (t, t0, d = 0.5) => E.inOutCubic(clamp((t - t0) / d));                    // 0 → 1 halus
  const lin = (t, t0, d = 0.5) => clamp((t - t0) / d);
  const T = (w, fb, from = 0) => { try { const v = wordAt(w, from, 1, fb); return isFinite(v) ? v : fb; } catch (e) { return fb; } };   // waktu sebuah kata
  const font = (c, size, o = {}) => { c.font = `${o.italic ? 'italic ' : ''}${o.weight || 900} ${size}px ${o.font || 'Nunito'}, Fallback, sans-serif`; };
  function txt(c, s, x, y, o = {}) {
    c.save(); c.translate(x, y); if (o.rot) c.rotate(rad(o.rot)); if (o.scale != null) c.scale(o.scale, o.scale); if (o.alpha != null) c.globalAlpha *= o.alpha;
    font(c, o.size || 48, o); c.textAlign = o.align || 'center'; c.textBaseline = o.base || 'middle';
    if (o.maxW) { const w = c.measureText(s).width; if (w > o.maxW) c.scale(o.maxW / w, o.maxW / w); }
    if (o.glow) { c.shadowColor = o.glow; c.shadowBlur = o.blur || 24; }
    if (o.stroke) { c.strokeStyle = o.stroke; c.lineWidth = o.lw || 12; c.lineJoin = 'round'; c.strokeText(s, 0, 0); }
    c.fillStyle = o.color || INK; c.fillText(s, 0, 0); c.restore();
  }
  function lines(c, s, maxW) {                                                            // pecah teks jadi baris (font sudah diset)
    const L = []; let cur = '';
    for (const w of String(s).split(' ')) { const n = cur ? cur + ' ' + w : w; if (cur && c.measureText(n).width > maxW) { L.push(cur); cur = w; } else cur = n; }
    if (cur) L.push(cur); return L;
  }
  function para(c, s, x, y, maxW, o = {}) { font(c, o.size || 40, o); const L = lines(c, s, maxW), lh = (o.lh || 1.25) * (o.size || 40); L.forEach((l, i) => txt(c, l, x, y + i * lh, o)); return L.length * lh; }
  function jalur(c, pts, p) {                                                             // garis bertahap: path sampai pecahan p; kembalikan ujung [x, y, sudut]
    const seg = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); tot += d; }
    let left = tot * clamp(p), tip = [pts[0][0], pts[0][1], 0]; c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length && left > 0; i++) { const d = seg[i - 1] || 1, f = Math.min(1, left / d), x = lerp(pts[i - 1][0], pts[i][0], f), y = lerp(pts[i - 1][1], pts[i][1], f); c.lineTo(x, y); tip = [x, y, Math.atan2(pts[i][1] - pts[i - 1][1], pts[i][0] - pts[i - 1][0])]; left -= d; }
    return tip;
  }
  const aman = (K, fn) => { K.save(); K.translate(540, 1920); K.scale(0.88, 0.88); K.translate(-540, -1920); fn(); K.restore(); };   // zona aman Instagram
  function label(c, s, x, y, o = {}) {                                                    // pil berlabel
    c.save(); c.translate(x, y); c.rotate(rad(o.rot || 0)); if (o.p != null) c.scale(o.p, o.p);
    font(c, o.size || 44, o); const w = c.measureText(s).width + (o.pad || 44), h = (o.size || 44) * 1.55;
    if (o.fill) { c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, o.r ?? h / 2); c.fillStyle = o.fill; c.fill(); if (o.lw !== 0) out(c, o.lw || 8, o.edge || INK); }
    c.restore(); txt(c, s, x, y + 3, { size: o.size || 44, color: o.color || INK, rot: o.rot, scale: o.p, font: o.font, weight: o.weight });
  }
  function balon(c, s, x, y, o = {}) {                                                    // balon ucapan dengan ekor
    c.save(); c.translate(x, y); c.rotate(rad(o.rot || 0)); c.scale(o.p ?? 1, o.p ?? 1);
    font(c, o.size || 50, o); const w = c.measureText(s).width + 64, h = (o.size || 50) * 1.7, d = o.dir || 1;
    c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, 26); c.moveTo(d * 20, h / 2 - 4); c.lineTo(d * 62, h / 2 + 44); c.lineTo(d * 66, h / 2 - 4); c.fillStyle = o.fill || '#fff'; c.fill(); out(c, 9, o.edge || INK);
    c.beginPath(); c.roundRect(-w / 2 + 6, -h / 2 + 6, w - 12, h - 12, 20); c.fill(); c.restore();
    txt(c, s, x, y + 3, { size: o.size || 50, color: o.color || INK, rot: o.rot, scale: o.p ?? 1, font: o.font });
  }
  let SCR = null;
  function stiker(K, w, h, draw, o = {}) {                                                // gambar draw(c) (pusat 0,0) sebagai stiker bertepi putih
    const b = o.border ?? 14, m = b + 8; if (!SCR) SCR = document.createElement('canvas');
    SCR.width = w + m * 2; SCR.height = h + m * 2; const c = SCR.getContext('2d'); c.translate(m + w / 2, m + h / 2); draw(c);
    K.save(); K.translate(-w / 2 - m, -h / 2 - m); K.shadowColor = o.col || '#ffffff'; K.shadowBlur = 0;
    for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; K.shadowOffsetX = Math.cos(a) * b; K.shadowOffsetY = Math.sin(a) * b; K.drawImage(SCR, 0, 0); }
    K.shadowColor = 'transparent'; K.shadowOffsetX = K.shadowOffsetY = 0; K.drawImage(SCR, 0, 0); K.restore();
  }
  // ── pemeran ──
  const limb = (c, x0, y0, x1, y1, bend, o = {}) => {
    const mx = (x0 + x1) / 2 - (y1 - y0) * bend, my = (y0 + y1) / 2 + (x1 - x0) * bend;
    c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(mx, my, x1, y1); c.strokeStyle = INK; c.lineWidth = 15; c.lineCap = 'round'; c.stroke();
    if (o.hand) { c.beginPath(); c.arc(x1, y1, 25, 0, 7); c.fillStyle = '#fff'; c.fill(); out(c, 9); }
    if (o.shoe) { c.beginPath(); c.ellipse(x1 + o.shoe * 20, y1 + 6, 42, 24, 0, 0, 7); c.fillStyle = o.shoeCol || '#fff'; c.fill(); out(c, 9); }
  };
  const eye = (c, x, y, r, lx, ly) => {
    c.beginPath(); c.ellipse(x, y, r, r * 1.2, 0, 0, 7); c.fillStyle = '#fff'; c.fill(); out(c, 8);
    c.beginPath(); c.arc(x + lx * r * 0.4, y + ly * r * 0.5, r * 0.48, 0, 7); c.fillStyle = INK; c.fill();
    c.beginPath(); c.arc(x + lx * r * 0.4 - r * 0.15, y + ly * r * 0.5 - r * 0.18, r * 0.16, 0, 7); c.fillStyle = '#fff'; c.fill();
  };
  const heartPath = (c, s) => {
    c.beginPath(); c.moveTo(0, s * 0.92);
    c.bezierCurveTo(-s * 1.35, s * 0.1, -s * 1.05, -s * 0.95, -s * 0.5, -s * 0.95); c.bezierCurveTo(-s * 0.2, -s * 0.95, 0, -s * 0.72, 0, -s * 0.5);
    c.bezierCurveTo(0, -s * 0.72, s * 0.2, -s * 0.95, s * 0.5, -s * 0.95); c.bezierCurveTo(s * 1.05, -s * 0.95, s * 1.35, s * 0.1, 0, s * 0.92); c.closePath();
  };
  // SI HATI: impulsif. o.love (mata hati), o.reach [[x,y],[x,y]] target tangan, o.lx/o.ly arah pandang, o.sedih
  function hati(c, x, y, s, t, o = {}) {
    const bob = Math.sin(t * 7) * 10, sq = 1 + Math.sin(t * 7) * 0.03;
    c.save(); c.translate(x, y + bob); c.scale(s, s);
    limb(c, -55, 150, -75, 300 - bob, 0.1, { shoe: -1, shoeCol: '#ffe14d' }); limb(c, 55, 150, 85, 292 - bob, -0.1, { shoe: 1, shoeCol: '#ffe14d' });
    const r = o.reach || [[-230, 60], [230, 60]];
    limb(c, -150, -20, r[0][0], r[0][1], -0.18, { hand: 1 }); limb(c, 150, -20, r[1][0], r[1][1], 0.18, { hand: 1 });
    c.save(); c.scale(sq, 2 - sq);
    heartPath(c, 190); c.fillStyle = o.col || '#ff4d6d'; c.fill(); out(c);
    c.save(); heartPath(c, 190); c.clip();
    c.beginPath(); c.ellipse(70, 120, 190, 150, 0, 0, 7); c.fillStyle = 'rgba(160,0,60,0.22)'; c.fill();
    c.beginPath(); c.ellipse(-95, -110, 48, 26, -0.6, 0, 7); c.fillStyle = 'rgba(255,255,255,0.55)'; c.fill(); c.restore();
    for (const sx of [-1, 1]) {
      if (o.love) { c.save(); c.translate(sx * 68, -45); const p = 1 + Math.sin(t * 9 + sx) * 0.12; c.scale(p, p); heartPath(c, 38); c.fillStyle = '#fff'; c.fill(); out(c, 8); heartPath(c, 20); c.fillStyle = '#ff4d6d'; c.fill(); c.restore(); }
      else eye(c, sx * 68, -45, 34, o.lx || 0, o.ly || 0);
      c.beginPath(); c.ellipse(sx * 118, 22, 30, 18, 0, 0, 7); c.fillStyle = 'rgba(255,200,215,0.9)'; c.fill();
    }
    if (o.sedih) { c.beginPath(); c.moveTo(-40, 90); c.quadraticCurveTo(0, 50, 40, 90); out(c, 9); }
    else { c.beginPath(); c.moveTo(-50, 35); c.quadraticCurveTo(0, 130, 50, 35); c.closePath(); c.fillStyle = '#7a0f2e'; c.fill(); out(c, 8); c.beginPath(); c.ellipse(0, 76, 22, 13, 0, 0, 7); c.fillStyle = '#ff8fa3'; c.fill(); }
    c.restore(); c.restore();
  }
  // SI OTAK: logis dan cemas. o.worry, o.sweat, o.hold(c) benda di tangan kiri, o.lx/o.ly
  function otak(c, x, y, s, t, o = {}) {
    const sh = Math.sin(t * 23) * (o.worry ? 3 : 0);
    c.save(); c.translate(x + sh, y); c.scale(s, s);
    limb(c, -60, 130, -70, 290, 0.05, { shoe: -1, shoeCol: '#4dd6c1' }); limb(c, 60, 130, 70, 290, -0.05, { shoe: 1, shoeCol: '#4dd6c1' });
    limb(c, 175, 30, 250, o.worry ? -70 : 110, 0.25, { hand: 1 });
    const B = [[-110, -70, 105], [0, -110, 115], [115, -65, 100], [-150, 30, 90], [150, 40, 88], [-60, 80, 100], [70, 85, 98], [0, 0, 120]];
    c.beginPath(); for (const [bx, by, br] of B) { c.moveTo(bx + br + LW / 2, by); c.arc(bx, by, br + LW / 2, 0, 7); } c.fillStyle = INK; c.fill();
    c.beginPath(); for (const [bx, by, br] of B) { c.moveTo(bx + br, by); c.arc(bx, by, br - LW / 2, 0, 7); } c.fillStyle = o.col || '#ffa8d4'; c.fill();
    c.strokeStyle = '#e06aa8'; c.lineWidth = 9; c.lineCap = 'round';
    for (const [a, b, d, e, f, g] of [[-190, -40, -150, -110, -90, -70], [-40, -200, -10, -140, -60, -110], [60, -190, 100, -150, 70, -105], [170, -90, 200, -30, 160, 10], [-200, 70, -150, 100, -160, 150], [130, 120, 180, 100, 200, 60]]) { c.beginPath(); c.moveTo(a, b); c.quadraticCurveTo(d, e, f, g); c.stroke(); }
    c.beginPath(); c.moveTo(0, -215); c.quadraticCurveTo(22, -160, -6, -120); c.stroke();
    eye(c, -62, -10, 36, o.lx || 0, o.ly || 0); eye(c, 62, -10, 36, o.lx || 0, o.ly || 0);
    for (const sx of [-1, 1]) { c.beginPath(); c.arc(sx * 62, -10, 56, 0, 7); out(c, 9); }
    c.beginPath(); c.moveTo(-6, -14); c.lineTo(6, -14); out(c, 9);
    c.beginPath(); c.moveTo(-112, -92); c.lineTo(-30, -70 - (o.worry ? 26 : 0)); out(c, 10); c.beginPath(); c.moveTo(112, -92); c.lineTo(30, -70 - (o.worry ? 26 : 0)); out(c, 10);
    c.beginPath(); if (o.worry) { c.moveTo(-40, 95); for (let i = 1; i <= 6; i++) c.lineTo(-40 + i * 13.3, 95 + (i % 2 ? -10 : 8)); } else { c.moveTo(-34, 88); c.quadraticCurveTo(0, 112, 34, 88); } out(c, 8);
    if (o.sweat) for (const [dx, dy, ph] of [[-185, -150, 0], [215, -160, 0.5]]) {
      const p = (t * 0.9 + ph) % 1; c.save(); c.translate(dx, dy + p * 70); c.globalAlpha = 1 - p;
      c.beginPath(); c.moveTo(0, -26); c.quadraticCurveTo(22, 8, 0, 18); c.quadraticCurveTo(-22, 8, 0, -26); c.fillStyle = '#7fd8ff'; c.fill(); out(c, 7); c.restore();
    }
    limb(c, -175, 40, -235, 110, -0.2, {});
    if (o.hold) { c.save(); c.translate(-260, 60); c.rotate(-0.14 + Math.sin(t * 5) * 0.03); o.hold(c); c.restore(); }
    c.beginPath(); c.arc(-232, 118, 25, 0, 7); c.fillStyle = '#fff'; c.fill(); out(c, 9);
    c.restore();
  }
  // SI KOIN: uangnya. o.scared (gemetar), o.senang, o.tanda (teks di badan, mis. 'Rp')
  function koin(c, x, y, s, t, o = {}) {
    const sh = o.scared ? Math.sin(t * 41) * 5 : 0;
    c.save(); c.translate(x + sh, y + (o.senang ? -Math.abs(Math.sin(t * 6)) * 18 : 0)); c.scale(s, s);
    limb(c, -40, 110, -52, 205, 0.1, { shoe: -1, shoeCol: '#ff4d6d' }); limb(c, 40, 110, 52, 205, -0.1, { shoe: 1, shoeCol: '#ff4d6d' });
    if (o.scared) { limb(c, -120, 10, -105, -95, 0.4, { hand: 1 }); limb(c, 120, 10, 105, -95, -0.4, { hand: 1 }); }
    else { limb(c, -120, 10, -190, o.senang ? -90 : 70, 0.2, { hand: 1 }); limb(c, 120, 10, 190, o.senang ? -90 : 70, -0.2, { hand: 1 }); }
    c.beginPath(); c.arc(10, 8, 130, 0, 7); c.fillStyle = '#c98a00'; c.fill(); out(c);
    c.beginPath(); c.arc(0, 0, 130, 0, 7); c.fillStyle = '#ffc93c'; c.fill(); out(c);
    c.beginPath(); c.arc(0, 0, 100, 0, 7); c.strokeStyle = '#e09f00'; c.lineWidth = 8; c.setLineDash([16, 14]); c.stroke(); c.setLineDash([]);
    c.beginPath(); c.ellipse(-55, -78, 30, 14, -0.7, 0, 7); c.fillStyle = 'rgba(255,255,255,0.7)'; c.fill();
    eye(c, -40, -22, 26, 0, o.scared ? -0.6 : 0); eye(c, 40, -22, 26, 0, o.scared ? -0.6 : 0);
    c.beginPath(); if (o.senang) { c.moveTo(-30, 26); c.quadraticCurveTo(0, 70, 30, 26); c.closePath(); c.fillStyle = '#7a4a00'; c.fill(); } else { c.ellipse(0, 36, 18, o.scared ? 22 : 9, 0, 0, 7); c.fillStyle = '#7a4a00'; c.fill(); } out(c, 7);
    if (o.tanda) txt(c, o.tanda, 0, 92, { size: 40, color: '#b87400' });
    if (o.scared) { c.strokeStyle = INK; c.lineWidth = 7; c.lineCap = 'round'; for (const sx of [-1, 1]) for (let i = 0; i < 2; i++) { c.beginPath(); c.arc(sx * (175 + i * 24), 0, 40, sx > 0 ? -0.5 : Math.PI - 0.5, sx > 0 ? 0.5 : Math.PI + 0.5); c.stroke(); } }
    c.restore();
  }
  // ── manusia gaya stik tebal ──
  const seg = (c, pts, w, col) => { for (const [lw, st] of [[w + LW * 2, INK], [w, col]]) { c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.strokeStyle = st; c.lineWidth = lw; c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke(); } };
  function arm(c, sx, sy, a1, a2, col, skin, hold) {
    const L = 165, ex = sx + Math.cos(rad(a1)) * L, ey = sy + Math.sin(rad(a1)) * L, hx = ex + Math.cos(rad(a2)) * L, hy = ey + Math.sin(rad(a2)) * L;
    seg(c, [[sx, sy], [ex, ey], [hx, hy]], 62, col);
    if (hold) { c.save(); c.translate(hx, hy); hold(c); c.restore(); }
    c.beginPath(); c.arc(hx + Math.cos(rad(a2)) * 26, hy + Math.sin(rad(a2)) * 26, 36, 0, 7); c.fillStyle = skin; c.fill(); out(c, LW);
  }
  function rambut(c, style, col, depan) {
    c.fillStyle = col;
    if (!depan) { if (style === 'panjang') { c.beginPath(); c.moveTo(-150, -40); c.quadraticCurveTo(-215, 150, -150, 250); c.lineTo(150, 250); c.quadraticCurveTo(215, 150, 150, -40); c.closePath(); c.fill(); out(c); } return; }
    if (style === 'botak') return;
    if (style === 'ikal') {
      const B = []; for (let i = 0; i <= 8; i++) { const a = Math.PI * (1.0 + i / 8); B.push([Math.cos(a) * 128, Math.sin(a) * 128 - 6, 50]); }
      for (let i = 0; i < 5; i++) B.push([-88 + i * 44, -92 + (i % 2) * 14, 42]); B.push([0, -120, 80]);
      c.beginPath(); for (const [bx, by, br] of B) { c.moveTo(bx + br + 6, by); c.arc(bx, by, br + 6, 0, 7); } c.fillStyle = INK; c.fill();
      c.beginPath(); for (const [bx, by, br] of B) { c.moveTo(bx + br - 5, by); c.arc(bx, by, br - 5, 0, 7); } c.fillStyle = col; c.fill(); return;
    }
    c.beginPath();
    if (style === 'panjang') { c.arc(0, 0, 158, Math.PI * 1.02, Math.PI * 1.98); c.quadraticCurveTo(110, -70, 40, -60); c.quadraticCurveTo(10, -120, -30, -62); c.quadraticCurveTo(-100, -70, -157, -8); }
    else { c.arc(0, 0, 158, Math.PI * 1.05, Math.PI * 1.95); c.lineTo(120, -78); c.lineTo(84, -40); c.lineTo(50, -84); c.lineTo(10, -44); c.lineTo(-34, -86); c.lineTo(-76, -46); c.lineTo(-122, -80); }
    c.closePath(); c.fill(); out(c);
  }
  // kepala saja (pusat 0,0, r 150): avatar, potret kartu, potongan
  function kepala(c, x, y, s, t, o = {}) {
    const skin = o.skin || '#f2c9a0', hc = o.hairCol || '#2a1f33', look = o.look || [0, 0], blink = (t * 0.31 + (o.seed || 0)) % 1 > 0.965;
    c.save(); c.translate(x, y); c.scale(s, s); c.rotate(rad(o.tilt || 0));
    rambut(c, o.hair, hc, false);
    for (const sx of [-1, 1]) { c.beginPath(); c.ellipse(sx * 150, 12, 24, 36, 0, 0, 7); c.fillStyle = skin; c.fill(); out(c); }
    c.beginPath(); c.arc(0, 0, 150, 0, 7); c.fillStyle = skin; c.fill(); out(c);
    if (o.glow) { c.save(); c.beginPath(); c.arc(0, 0, 144, 0, 7); c.clip(); const g = c.createRadialGradient(o.glow[0], o.glow[1], 20, o.glow[0], o.glow[1], 300); g.addColorStop(0, 'rgba(150,220,255,0.55)'); g.addColorStop(1, 'rgba(150,220,255,0)'); c.fillStyle = g; c.fillRect(-160, -160, 320, 320); c.restore(); }
    rambut(c, o.hair, hc, true);
    for (const sx of [-1, 1]) {
      const ex = sx * 62, ey = 12;
      if (blink || o.tutup) { c.beginPath(); c.moveTo(ex - 36, ey); c.lineTo(ex + 36, ey); out(c, 10); continue; }
      c.beginPath(); c.arc(ex, ey, 44, 0, 7); c.fillStyle = '#fff'; c.fill(); out(c, 10);
      c.beginPath(); c.arc(ex + look[0] * 20, ey + look[1] * 20, 15, 0, 7); c.fillStyle = INK; c.fill();
      c.beginPath(); c.arc(ex + look[0] * 20 + 5, ey + look[1] * 20 - 5, 5, 0, 7); c.fillStyle = '#fff'; c.fill();
      if (o.lid) { c.save(); c.beginPath(); c.arc(ex, ey, 44, 0, 7); c.clip(); c.fillStyle = skin; c.fillRect(ex - 50, ey - 50, 100, 50 * o.lid + 6); c.restore(); c.beginPath(); c.moveTo(ex - 42, ey - 44 + 50 * o.lid); c.lineTo(ex + 42, ey - 44 + 50 * o.lid); out(c, 9); }
    }
    c.beginPath(); c.moveTo(-9, 64); c.lineTo(9, 64); c.strokeStyle = 'rgba(120,60,40,0.55)'; c.lineWidth = 8; c.lineCap = 'round'; c.stroke();
    const m = o.mouth || 'datar'; c.beginPath();
    if (m === 'o') { c.ellipse(0, 102, 15, 19, 0, 0, 7); c.fillStyle = '#5a1a2e'; c.fill(); }
    else if (m === 'senyum') { c.moveTo(-30, 94); c.quadraticCurveTo(0, 124, 30, 94); }
    else if (m === 'tawa') { c.moveTo(-34, 90); c.quadraticCurveTo(0, 150, 34, 90); c.closePath(); c.fillStyle = '#5a1a2e'; c.fill(); }
    else if (m === 'sedih') { c.moveTo(-28, 110); c.quadraticCurveTo(0, 88, 28, 110); }
    else { c.moveTo(-22, 102); c.lineTo(22, 102); }
    out(c, 9);
    if (o.acc) o.acc(c);                                                                  // aksesori di kepala (topi, mahkota), koordinat kepala
    c.restore();
  }
  // KT.orang(c, x, y, s, t, o): (x, y) = telapak kaki, tinggi ≈ 900 px pada s = 1. Sudut lengan: 90 = ke bawah, 0 = ke kanan, -90 = ke atas.
  // o: hair ('pendek'|'ikal'|'panjang'|'botak'), hairCol, skin, top, pants, shoes, look [x,y], mouth, lid, tilt, armL/armR [a1,a2], holdL/holdR(c), walk (fase), glow, acc(c)
  function orang(c, x, y, s, t, o = {}) {
    const skin = o.skin || '#f2c9a0', top = o.top || '#2bb3a3', pants = o.pants || '#3a3f7a', br = Math.sin(t * 2.2) * 5, wk = o.walk != null ? Math.sin(o.walk) * 15 : 0;
    c.save(); c.translate(x, y); c.scale(s, s);
    for (const sx of [-1, 1]) {
      c.save(); c.translate(sx * 58, -260); c.rotate(rad(sx * wk));
      c.beginPath(); c.rect(-24, 0, 48, 235); c.fillStyle = pants; c.fill(); out(c);
      c.beginPath(); c.ellipse(sx * 12, 246, 66, 30, 0, 0, 7); c.fillStyle = o.shoes || '#2a1f33'; c.fill(); out(c); c.restore();
    }
    c.translate(0, br + Math.abs(wk) * 0.4);
    const aL = o.armL || [100, 85], aR = o.armR || [80, 95];
    c.beginPath(); c.moveTo(-128, -585); c.lineTo(128, -585); c.lineTo(158, -250); c.lineTo(-158, -250); c.closePath(); c.fillStyle = top; c.fill(); out(c);
    if (o.pocket !== false) { c.beginPath(); c.roundRect(-70, -370, 140, 62, 14); c.fillStyle = 'rgba(0,0,0,0.13)'; c.fill(); out(c, 8); }
    c.beginPath(); c.ellipse(0, -585, 96, 36, 0, 0, 7); c.fillStyle = 'rgba(0,0,0,0.18)'; c.fill(); c.beginPath(); c.ellipse(0, -585, 96, 36, 0, 0, 7); out(c);
    arm(c, -118, -545, aL[0], aL[1], top, skin, o.holdL); arm(c, 118, -545, aR[0], aR[1], top, skin, o.holdR);
    kepala(c, 0, -745 + br * 0.4, 1, t, o);
    c.restore();
  }
  // KT.stik(c, x, y, s, t, o): orang garis (untuk kapur, neon, cetak biru). Tinggi ≈ 550 px. o: col, lw, armL/armR, look, mouth, walk, fill
  function stik(c, x, y, s, t, o = {}) {
    const col = o.col || '#fff', A = (a1, a2, L = 95) => { const ex = Math.cos(rad(a1)) * L, ey = -375 + Math.sin(rad(a1)) * L; return [[0, -375], [ex, ey], [ex + Math.cos(rad(a2)) * L, ey + Math.sin(rad(a2)) * L]]; };
    const wk = o.walk != null ? Math.sin(o.walk) * 22 : 0, aL = o.armL || [110, 95], aR = o.armR || [70, 85], lk = o.look || [0, 0], m = o.mouth || 'datar';
    c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = col; c.fillStyle = col; c.lineWidth = o.lw || 9; c.lineCap = 'round'; c.lineJoin = 'round';
    const P = pts => { c.beginPath(); pts.forEach(([px, py], i) => i ? c.lineTo(px, py) : c.moveTo(px, py)); c.stroke(); };
    P([[0, -215], [-38 - wk * 1.6, -105], [-44 - wk * 2.6, 0]]); P([[0, -215], [38 + wk * 1.6, -105], [44 + wk * 2.6, 0]]);
    P([[0, -215], [0, -395]]); P(A(aL[0], aL[1])); P(A(aR[0], aR[1]));
    c.beginPath(); c.arc(0, -470, 76, 0, 7); if (o.fill) { c.save(); c.fillStyle = o.fill; c.fill(); c.restore(); } c.stroke();
    for (const sx of [-1, 1]) { c.beginPath(); c.arc(sx * 28 + lk[0] * 10, -482 + lk[1] * 10, 9, 0, 7); c.fill(); }
    c.beginPath(); if (m === 'senyum') { c.moveTo(-22, -448); c.quadraticCurveTo(0, -422, 22, -448); } else if (m === 'sedih') { c.moveTo(-20, -432); c.quadraticCurveTo(0, -452, 20, -432); } else if (m === 'o') c.arc(0, -438, 10, 0, 7); else { c.moveTo(-16, -440); c.lineTo(16, -440); } c.stroke();
    c.restore();
  }
  return { INK, LW, rad, out, pop, ease, lin, T, font, txt, lines, para, jalur, aman, label, balon, stiker, limb, eye, heartPath, hati, otak, koin, kepala, orang, stik };
})();
