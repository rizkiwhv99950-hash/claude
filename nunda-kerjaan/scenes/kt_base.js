// kt_base.js: dasar bersama semua format tambahan. Pemeran (orang, stik, Si Hati, Si Otak, Si Koin) + alat gambar.
// Semua fungsi murni dari t (deterministik). Tidak ada teks tetap, logo, atau gambar pihak ketiga.
const KT = (() => {
  const INK = '#2b1b3d', LW = 11, rad = d => d * Math.PI / 180;
  // huruf yang dipakai kit tapi tidak dimuat mesin secara bawaan: muat sebelum frame pertama
  const HURUF = ['500 40px "Red Hat Mono"', '600 40px "Red Hat Mono"', '400 40px Pixelify Sans', '600 40px "Fraunces"', '900 40px "Fraunces"', '800 40px "Saira Condensed"', '700 40px Rubik', '800 40px Plus Jakarta Sans', '400 40px Bebas Neue'];
  try { const muat = Promise.all(HURUF.map(f => document.fonts.load(f).catch(() => {}))); if (window.READY && window.READY.then) window.READY = window.READY.then(() => muat); } catch (e) {}
  const out = (c, lw = LW, col = INK) => { c.strokeStyle = col; c.lineWidth = lw; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke(); };
  const pop = (t, t0, d = 0.3) => t < t0 ? 0 : E.outBack(clamp((t - t0) / d));          // 0 → 1 dengan pantulan
  const ease = (t, t0, d = 0.5) => E.inOutCubic(clamp((t - t0) / d));                    // 0 → 1 halus
  const lin = (t, t0, d = 0.5) => clamp((t - t0) / d);
  const T = (w, fb, from = 0) => { try { const v = wordAt(w, from, 1, fb); return isFinite(v) ? v : fb; } catch (e) { return fb; } };   // waktu sebuah kata
  const font = (c, size, o = {}) => { c.font = `${o.italic ? 'italic ' : ''}${o.weight || 900} ${size}px ${o.font || 'Rubik'}, Fallback, sans-serif`; };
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
    if (hold && !hold.nama && KT.pegang) KT.pegang.catat({ jenis: 'pegang', benda: 'lain' });
    if (hold && !hold.depan) { c.save(); c.translate(hx, hy); hold(c); c.restore(); }
    const px = hx + Math.cos(rad(a2)) * 26, py = hy + Math.sin(rad(a2)) * 26; c.beginPath(); c.arc(px, py, 36, 0, 7); c.fillStyle = skin; c.fill(); out(c, LW);
    return [hx, hy, px, py];
  }
  // benda bertanda hold.depan (mis. gelas di mulut) digambar SETELAH kepala, lalu tangannya digambar lagi di atasnya supaya gagang tetap di dalam genggaman
  const pegangDepan = (c, hold, pos, skin) => { if (!hold || !hold.depan || !pos) return; c.save(); c.translate(pos[0], pos[1]); hold(c); c.restore(); c.beginPath(); c.arc(pos[2], pos[3], 36, 0, 7); c.fillStyle = skin; c.fill(); out(c, LW); };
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
  // o: hair ('pendek'|'ikal'|'panjang'|'botak'), hairCol, skin, top, pants, shoes, look [x,y], mouth, lid, tilt, armL/armR [a1,a2], holdL/holdR(c), walk (fase), glow, acc(c),
  //    ekspresi ('gemetar' | 'degdegan' | 'ngos' | 'keringat' | 'nangis' | 'malu' | 'kaget' | 'lega' | 'marah' | 'lemas', atau { nama, kuat, t0 }, atau daftar)
  function orang(c, x, y, s, t, o = {}) {
    if (o.ekspresi && KT.ekspresi) o = KT.ekspresi.terapkan(o, t, 'orang');                      // ekspresi tubuh (lihat KT.ekspresi)
    const skin = o.skin || '#f2c9a0', top = o.top || '#2bb3a3', pants = o.pants || '#3a3f7a', br = Math.sin(t * 2.2) * 5, wk = o.walk != null ? Math.sin(o.walk) * 15 : 0;
    c.save(); c.translate(x, y + (o.__dy || 0) * s); c.scale(s, s);
    for (const sx of [-1, 1]) {
      c.save(); c.translate(sx * 58, -260); c.rotate(rad(sx * wk));
      c.beginPath(); c.rect(-24, 0, 48, 235); c.fillStyle = pants; c.fill(); out(c);
      c.beginPath(); c.ellipse(sx * 12, 246, 66, 30, 0, 0, 7); c.fillStyle = o.shoes || '#2a1f33'; c.fill(); out(c); c.restore();
    }
    c.translate(0, br + Math.abs(wk) * 0.4 + (o.__dyAtas || 0));
    const aL = o.armL || [100, 85], aR = o.armR || [80, 95];
    c.beginPath(); c.moveTo(-128, -585); c.lineTo(128, -585); c.lineTo(158, -250); c.lineTo(-158, -250); c.closePath(); c.fillStyle = top; c.fill(); out(c);
    if (o.pocket !== false) { c.beginPath(); c.roundRect(-70, -370, 140, 62, 14); c.fillStyle = 'rgba(0,0,0,0.13)'; c.fill(); out(c, 8); }
    c.beginPath(); c.ellipse(0, -585, 96, 36, 0, 0, 7); c.fillStyle = 'rgba(0,0,0,0.18)'; c.fill(); c.beginPath(); c.ellipse(0, -585, 96, 36, 0, 0, 7); out(c);
    const pL = arm(c, -118, -545, aL[0], aL[1], top, skin, o.holdL), pR = arm(c, 118, -545, aR[0], aR[1], top, skin, o.holdR);
    kepala(c, 0, -745 + br * 0.4, 1, t, o);
    pegangDepan(c, o.holdL, pL, skin); pegangDepan(c, o.holdR, pR, skin);
    if (KT.pegang) { KT.pegang.cekKepala(o.holdL, pL, [0, -745, 150]); KT.pegang.cekKepala(o.holdR, pR, [0, -745, 150]); }
    if (o.ekspresi && KT.ekspresi) KT.ekspresi.hias(c, o, t, { kepala: [0, -745 + br * 0.4, 150], mata: [[-62, -733 + br * 0.4], [62, -733 + br * 0.4]], mulut: [0, -645 + br * 0.4], tangan: [[pL[2], pL[3]], [pR[2], pR[3]]], dada: [0, -430], benda: [o.holdL && o.holdL.nama, o.holdR && o.holdR.nama] });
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

  // ════════ KAMERA 2.5D: adegan dibagi lapisan kedalaman; kamera bisa maju-mundur, berputar mengelilingi, miring, dan memfokus ════════
  // z = kedalaman lapisan: 0 = bidang utama, positif = lebih jauh (bergeser dan membesar lebih sedikit saat kamera bergerak, berkabut), negatif = lebih dekat.
  // Gambar setiap lapisan dalam ukuran yang benar untuk kamera bawaan (jarak 1000); kamera lalu memberi paralaks, perspektif, dan fokus.
  // kam = { x, y: geser (px), jarak: jarak kamera (bawaan 1000; lebih kecil = maju), putar: derajat berputar mengelilingi bidang fokus,
  //         miring: derajat menunduk/mendongak, guling: derajat memiringkan bingkai, fokus: kedalaman yang tajam, dof: kekuatan kabur (0 = mati) }
  const hlus = u => { u = Math.min(1, Math.max(0, u)); return u * u * u * (u * (u * 6 - 15) + 10); };
  const KAM0 = { x: 0, y: 0, jarak: 1000, putar: 0, miring: 0, guling: 0, fokus: 0, dof: 0 };
  // kamera(t, kunci): kamera dengan kunci gerak landai. kunci = [[t, {jarak, putar, ...}], ...]; nilai yang tidak disebut ikut kunci sebelumnya
  function kamera(t, kunci) {
    const isi = []; let akhir = Object.assign({}, KAM0); for (const [tk, v] of kunci) { akhir = Object.assign({}, akhir, v); isi.push([tk, akhir]); }
    if (!isi.length) return Object.assign({}, KAM0); if (t <= isi[0][0]) return Object.assign({}, isi[0][1]);
    for (let i = 1; i < isi.length; i++) if (t < isi[i][0]) { const u = hlus((t - isi[i - 1][0]) / (isi[i][0] - isi[i - 1][0])), a = isi[i - 1][1], b = isi[i][1], h = {}; for (const k in b) h[k] = a[k] + (b[k] - a[k]) * u; return h; }
    return Object.assign({}, isi[isi.length - 1][1]);
  }
  // genggam(t, kuat): goyang kamera genggam yang halus, tambahkan ke kam.x / kam.y / kam.guling
  const genggam = (t, kuat = 1) => ({ x: (Math.sin(t * 1.3) * 6 + Math.sin(t * 2.9 + 1) * 3) * kuat, y: (Math.cos(t * 1.1) * 5 + Math.sin(t * 2.3) * 2) * kuat, guling: Math.sin(t * 0.9) * 0.4 * kuat });
  // ruang(K, t, kam, lapisan, o): gambar lapisan dari jauh ke dekat. lapisan = [{ z, gambar(K, t), tetap: true (tidak ikut kamera, mis. langit), kabur: false (abaikan dof) }]
  // o.kabut = [r, g, b, kuat] (bawaan krem lembut): lapisan jauh makin tertutup kabut. Semua gambar memakai koordinat layar 1080×1920.
  let KANVAS_KABUR = null, KANVAS_KABUR2 = null;
  function ruang(K, t, kam, lapisan, o = {}) {
    const c = Object.assign({}, KAM0, kam), F = 1000, kb = o.kabut || [246, 238, 226, 0.22], ls = [...lapisan].sort((a, b) => b.z - a.z), zMax = Math.max(1, ...ls.filter(l => !l.tetap).map(l => l.z));
    const yaw = c.putar * Math.PI / 180, pit = c.miring * Math.PI / 180;
    const pasang = (X, L) => {                                                            // transformasi kamera untuk satu lapisan
      const d = Math.max(60, c.jarak + L.z), s = (F + L.z) / d, dz = L.z - c.fokus;   // lapisan digambar sesuai ukuran aslinya pada kamera bawaan; maju-mundur mengubah lapisan dekat lebih banyak daripada yang jauh
      const gx = -c.x * s + Math.sin(yaw) * dz * 0.9 * s, gy = -c.y * s + Math.sin(pit) * dz * 0.7 * s;
      X.translate(540, 960); X.rotate(c.guling * Math.PI / 180); X.translate(gx, gy); X.scale(s * (1 - Math.abs(Math.sin(yaw)) * 0.04 * Math.sign(dz || 1)), s * (1 - Math.abs(Math.sin(pit)) * 0.06)); X.translate(-540, -960);
      return dz;
    };
    ls.forEach((L, i) => {
      const dz = L.tetap ? 0 : L.z - c.fokus, b = (!L.tetap && c.dof > 0 && L.kabur !== false) ? Math.min(14, Math.abs(dz) / 100 * c.dof * 2.2) : 0;
      if (b > 0.6) {                                                                      // kabur cepat: gambar di kanvas kecil lalu perbesar (jauh lebih cepat daripada filter blur)
        const k = Math.max(0.05, 1 / (1 + b * 0.9)), w = Math.ceil(1080 * k), h = Math.ceil(1920 * k);
        if (!KANVAS_KABUR) KANVAS_KABUR = document.createElement('canvas');
        if (KANVAS_KABUR.width !== w || KANVAS_KABUR.height !== h) { KANVAS_KABUR.width = w; KANVAS_KABUR.height = h; }
        const X = KANVAS_KABUR.getContext('2d'); X.setTransform(1, 0, 0, 1, 0, 0); X.clearRect(0, 0, w, h); X.setTransform(k, 0, 0, k, 0, 0); X.save(); pasang(X, L); L.gambar(X, t); X.restore();
        if (!KANVAS_KABUR2) KANVAS_KABUR2 = document.createElement('canvas');                // langkah kedua: perbesar 3× dulu supaya tepinya lembut, tidak bergerigi
        const w2 = w * 3, h2 = h * 3; if (KANVAS_KABUR2.width !== w2 || KANVAS_KABUR2.height !== h2) { KANVAS_KABUR2.width = w2; KANVAS_KABUR2.height = h2; }
        const Y = KANVAS_KABUR2.getContext('2d'); Y.setTransform(1, 0, 0, 1, 0, 0); Y.clearRect(0, 0, w2, h2); Y.imageSmoothingEnabled = true; Y.imageSmoothingQuality = 'high'; Y.filter = 'blur(1px)'; Y.drawImage(KANVAS_KABUR, 0, 0, w2, h2); Y.filter = 'none';
        K.save(); K.imageSmoothingEnabled = true; K.imageSmoothingQuality = 'high'; K.drawImage(KANVAS_KABUR2, 0, 0, 1080, 1920); K.restore();
      } else { K.save(); if (!L.tetap) pasang(K, L); L.gambar(K, t); K.restore(); }
      const nxt = ls[i + 1]; if (nxt && !L.tetap && L.z > 0 && kb[3] > 0) { const a = kb[3] * Math.min(1, (L.z - Math.max(0, nxt.z)) / zMax); if (a > 0.01) { K.fillStyle = `rgba(${kb[0]},${kb[1]},${kb[2]},${a.toFixed(3)})`; K.fillRect(0, 0, 1080, 1920); } }
    });
  }

  return { kamera, genggam, ruang, INK, LW, rad, out, pop, ease, lin, T, font, txt, lines, para, jalur, aman, label, balon, stiker, limb, eye, heartPath, hati, otak, koin, kepala, orang, stik };
})();

// ════════ KT.pegang: cara memegang benda dan memakainya dengan benar ════════
// Masalah yang diselesaikan: benda melayang di samping tangan, gagang tidak di dalam genggaman, HP ditempel ke pipi terbalik, payung di bawah kepala.
// Dua bagian: (1) IK dua ruas: tangan benar-benar sampai ke sasaran (telinga, mulut, setang); (2) benda digambar DI genggaman dengan arah yang benar.
// Pakai lewat KT.orang: Object.assign({}, KT.pegang.pose('telepon'), { top: '#ff7a59' }) → armR, holdR, look, tilt sudah terisi.
// Semua benda digambar di ruang tubuh dengan (0, 0) = genggaman: y negatif = ke atas, rot = derajat searah jarum jam. Tangan digambar SESUDAH benda, jadi gagang tertutup jari.
// Benda yang dipakai di wajah (gelas, sendok, mik) diberi tanda depan: digambar setelah kepala supaya tidak tertutup muka.
KT.pegang = (() => {
  const { INK, out, rad } = KT, D = 180 / Math.PI;
  // ── ujian mutu: alat tata mengisi P.LOG = [] sebelum menggambar bingkai, lalu membacanya. Saat render biasa LOG = null: tanpa biaya. ──
  const P = { LOG: null, sengaja: 0 }, catat = e => { if (P.LOG && !(e.jenis === 'lepas' && P.sengaja)) P.LOG.push(e); };
  // sengaja(fn): gambar benda yang memang tergeletak / lepas (di meja, terlempar, di lantai) tanpa dicatat sebagai benda lepas
  const sengaja = fn => { P.sengaja++; try { return fn(); } finally { P.sengaja--; } };
  const WAJAH = new Set(['gelas', 'cangkir', 'sendok', 'mik']);                  // benda yang dipakai DI wajah: harus digambar di depan kepala
  const ARAH = { payung: 40, tas: 25, gelas: 45, cangkir: 45 };                  // batas miring (derajat) supaya tidak terbalik / tumpah
  let dalamGenggam = 0;
  const BAHU = { kanan: [118, -545], kiri: [-118, -545] }, L = 165;              // geometri KT.orang (s = 1): bahu, panjang ruas lengan
  const TITIK = { telingaKanan: [150, -735], telingaKiri: [-150, -735], mulut: [0, -640], mata: [0, -735], dada: [0, -430], pinggang: [0, -280], depanDada: [120, -420], atasKepala: [0, -960] };
  // raih(sisi, [tx, ty], tekuk): sudut [a1, a2] supaya tangan tepat di (tx, ty) ruang tubuh. tekuk 1 = siku ke luar (bawaan), -1 = siku ke dalam. Sasaran di luar jangkauan: dijepit.
  function raih(sisi, ke, tekuk = 1, bahu = BAHU, panjang = L) {
    const [sx, sy] = bahu[sisi] || bahu.kanan, dx = ke[0] - sx, dy = ke[1] - sy, jauh = Math.hypot(dx, dy) - (panjang * 2 - 2); if (jauh > 4) catat({ jenis: 'jangkau', sisi, lebih: Math.round(jauh) });
    const d = Math.min(Math.hypot(dx, dy), panjang * 2 - 2), th = Math.atan2(dy, dx), ph = Math.acos(Math.min(1, d / (2 * panjang)));
    const arah = (sisi === 'kiri' ? -1 : 1) * tekuk; return [(th - arah * ph) * D, (th + arah * ph) * D];
  }
  // ── benda di genggaman: (c, o). (0, 0) genggaman; x+ = arah lengan bawah. o.s skala, o.col ──
  const B = {
    hp(c, o = {}) { c.save(); c.rotate(rad(o.rot ?? 0)); c.beginPath(); c.roundRect(-46, -150, 92, 160, 14); c.fillStyle = INK; c.fill(); c.beginPath(); c.roundRect(-36, -138, 72, 126, 8); c.fillStyle = o.col || '#bfe8ff'; c.fill(); c.restore(); },
    gelas(c, o = {}) { const a = clamp(o.angkat || 0), top = -130 + 50 * a; c.save(); c.rotate(rad(o.rot ?? 0)); c.beginPath(); c.moveTo(-46, top); c.lineTo(46, top); c.lineTo(36, 40); c.lineTo(-36, 40); c.closePath(); c.fillStyle = o.col || '#fff'; c.fill(); out(c, 7);
      if (a < 0.6) { c.beginPath(); c.rect(-44, top + 38 * (1 - a), 88, 10); c.fillStyle = o.isi || '#6a3a1a'; c.fill(); }
      if (a > 0.05) { c.beginPath(); c.ellipse(0, 40, 36, 18 * a, 0, 0, TAU); c.fillStyle = '#e4eef6'; c.fill(); out(c, 5); c.beginPath(); c.ellipse(0, 40, 22, 10 * a, 0, 0, TAU); c.fillStyle = o.isi || '#6a3a1a'; c.globalAlpha = 0.5; c.fill(); c.globalAlpha = 1; } c.restore(); },   // dasar gelas terlihat
    cangkir(c, o = {}) { c.save(); c.rotate(rad(o.rot ?? 0)); c.beginPath(); c.roundRect(-60, -110, 120, 120, [8, 8, 30, 30]); c.fillStyle = o.col || '#fff'; c.fill(); out(c, 7); c.beginPath(); c.arc(70, -50, 30, -1.3, 1.3); out(c, 9); c.restore(); },
    payung(c, o = {}) { c.save(); c.rotate(rad(o.rot ?? 0)); c.beginPath(); c.moveTo(0, 40); c.lineTo(0, -420); c.strokeStyle = INK; c.lineWidth = 10; c.lineCap = 'round'; c.stroke(); c.beginPath(); c.arc(0, 60, 26, 0, Math.PI); c.lineWidth = 10; c.stroke();
      const g = o.geser ?? -130; c.beginPath(); c.moveTo(g - 340, -430); for (let i = 0; i < 6; i++) c.quadraticCurveTo(g - 340 + i * 113 + 56, -392, g - 340 + (i + 1) * 113, -430); c.quadraticCurveTo(g, -800, g - 340, -430); c.fillStyle = o.col || '#ff5a4f'; c.fill(); out(c, 8); c.beginPath(); c.moveTo(0, -420); c.lineTo(g, -440); c.strokeStyle = INK; c.lineWidth = 10; c.stroke(); c.restore(); },
    tas(c, o = {}) { c.save(); c.rotate(rad(o.rot ?? 0)); c.beginPath(); c.moveTo(-40, 0); c.quadraticCurveTo(0, -60, 40, 0); out(c, 9); c.beginPath(); c.roundRect(-110, 0, 220, 180, 20); c.fillStyle = o.col || '#c98f5a'; c.fill(); out(c, 8); c.beginPath(); c.rect(-110, 40, 220, 16); c.fillStyle = 'rgba(0,0,0,0.2)'; c.fill(); c.restore(); },
    pena(c, o = {}) { c.save(); c.rotate(rad(o.rot ?? 35)); c.beginPath(); c.roundRect(-20, -150, 40, 200, 12); c.fillStyle = o.col || '#2f6bff'; c.fill(); out(c, 6); c.beginPath(); c.moveTo(-14, 50); c.lineTo(0, 86); c.lineTo(14, 50); c.closePath(); c.fillStyle = '#f2c9a0'; c.fill(); out(c, 5); c.restore(); },
    sendok(c, o = {}) { c.save(); c.rotate(rad(o.rot ?? 0)); c.beginPath(); c.roundRect(-12, -40, 24, 180, 10); c.fillStyle = '#c9ccd6'; c.fill(); out(c, 5); c.beginPath(); c.ellipse(0, -80, 40, 54, 0, 0, 7); c.fillStyle = '#d9dce6'; c.fill(); out(c, 5); c.restore(); },
    mik(c, o = {}) { c.save(); c.rotate(rad(o.rot ?? 0)); c.beginPath(); c.roundRect(-26, -40, 52, 190, 20); c.fillStyle = '#2a2a33'; c.fill(); out(c, 6); c.beginPath(); c.arc(0, -90, 60, 0, 7); c.fillStyle = o.col || '#8a8a96'; c.fill(); out(c, 7); c.restore(); },
    buku(c, o = {}) { c.save(); c.rotate(rad(o.rot ?? 0)); c.beginPath(); c.roundRect(-30, -200, 260, 280, 10); c.fillStyle = o.col || '#ff9f45'; c.fill(); out(c, 8); c.beginPath(); c.rect(-30, -200, 36, 280); c.fillStyle = 'rgba(0,0,0,0.2)'; c.fill(); c.restore(); },
    uang(c, o = {}) { c.save(); c.rotate(rad(o.rot ?? 20)); for (let i = 0; i < 3; i++) { c.beginPath(); c.roundRect(-110 + i * 10, -70 - i * 12, 220, 100, 10); c.fillStyle = o.col || '#7bd67b'; c.fill(); out(c, 6); } c.beginPath(); c.arc(0, -40, 26, 0, 7); c.fillStyle = 'rgba(0,0,0,0.15)'; c.fill(); c.restore(); },
    kunci(c, o = {}) { c.save(); c.rotate(rad(o.rot ?? -40)); c.beginPath(); c.arc(0, -70, 40, 0, 7); c.fillStyle = o.col || '#ffd23f'; c.fill(); out(c, 7); c.beginPath(); c.roundRect(-14, -40, 28, 120, 8); c.fill(); out(c, 6); c.beginPath(); c.rect(14, 40, 30, 12); c.rect(14, 64, 22, 12); c.fill(); out(c, 4); c.restore(); },
    kotak(c, o = {}) { c.save(); c.rotate(rad(o.rot ?? 0)); c.beginPath(); c.rect(-40, -260, (o.lebar || 300), 240); c.fillStyle = o.col || '#d8a86a'; c.fill(); out(c, 8); c.beginPath(); c.rect(-40, -160, (o.lebar || 300), 24); c.fillStyle = 'rgba(0,0,0,0.18)'; c.fill(); c.restore(); },
    pisau(c, o = {}) { c.save(); c.rotate(rad(o.rot ?? 0)); c.beginPath(); c.roundRect(-70, -18, 110, 36, 10); c.fillStyle = '#4a2a1a'; c.fill(); out(c, 6); c.beginPath(); c.moveTo(40, -20); c.lineTo(260, -40); c.quadraticCurveTo(300, -10, 260, 22); c.lineTo(40, 22); c.closePath(); c.fillStyle = '#c8ccd6'; c.fill(); out(c, 6); c.restore(); },
    tongkat(c, o = {}) { c.save(); c.rotate(rad(o.rot ?? 0)); c.beginPath(); c.roundRect(-14, -60, 28, (o.panjang || 520), 12); c.fillStyle = o.col || '#8a5a36'; c.fill(); out(c, 6); c.restore(); },
  };
  for (const k of Object.keys(B)) { const f = B[k]; B[k] = (c, o) => { if (!dalamGenggam) catat({ jenis: 'lepas', benda: k }); return f(c, o); }; }
  // genggam(nama, o): fungsi hold untuk holdR/holdL. o.rot menimpa arah bawaan, o.col, o.s, o.sisi ('kiri' mencerminkan)
  const genggam = (nama, o = {}) => { const g = c => { const f = B[nama]; if (!f) return; if (P.LOG) { const m = c.getTransform(), rot = (o.rot ?? 0) * (o.sisi === 'kiri' ? -1 : 1), batas = ARAH[nama];
      catat({ jenis: 'pegang', benda: nama, x: Math.round(m.e), y: Math.round(m.f), rot, depan: !!o.depan });
      if (batas != null && Math.abs(rot) > batas && !(o.depan && WAJAH.has(nama))) catat({ jenis: 'arah', benda: nama, rot: Math.round(rot), batas });
      if (o.depan && (nama === 'gelas' || nama === 'cangkir') && Math.abs(rot) > 20) catat({ jenis: 'kamera', apa: 'minum', benda: nama, rot: Math.round(rot) }); }
    dalamGenggam++; c.save(); if (o.sisi === 'kiri') c.scale(-1, 1); if (o.s) c.scale(o.s, o.s); try { f(c, o); } finally { c.restore(); dalamGenggam--; } }; g.depan = !!o.depan; g.nama = nama; return g; };
  // ── pose siap pakai: mengembalikan opsi KT.orang (armR/armL, holdR/holdL, look, tilt). o.sisi 'kanan' (bawaan) | 'kiri', o.col warna benda, o.u 0..1 kemajuan gerak (minum, makan) ──
  function pose(nama, o = {}) {
    const sisi = o.sisi || 'kanan', lain = sisi === 'kanan' ? 'kiri' : 'kanan', m = sisi === 'kanan' ? 1 : -1, u = o.u ?? 1, arm = sisi === 'kanan' ? 'armR' : 'armL', hold = sisi === 'kanan' ? 'holdR' : 'holdL', armLain = sisi === 'kanan' ? 'armL' : 'armR';
    const P = {}, santai = sisi === 'kanan' ? [100, 85] : [80, 95];
    const ke = (x, y, tekuk = 1) => { P[arm] = raih(sisi, [x * m, y], tekuk); }, benda = (n, b = {}) => { P[hold] = genggam(n, Object.assign({ sisi }, b, { col: o.col || b.col, rot: b.rot == null ? undefined : b.rot * m })); };
    P[armLain] = santai;
    switch (nama) {
      case 'telepon': ke(158, -700, 1); benda('hp', { rot: 16 }); P.look = [m * 0.2, -0.1]; P.tilt = m * 6; P.mouth = o.mouth || 'senyum'; break;               // HP menempel telinga, kepala sedikit miring ke HP
      case 'lihatHp': ke(70, -520, 1); benda('hp', { rot: 160 }); P.look = [m * 0.35, 0.8]; P.tilt = m * 3; break;                                                            // HP di depan dada, mata turun ke layar
      case 'minum': { const y = -640 + (1 - u) * 180, x = 40 + (1 - u) * 80; ke(x, y, 1); benda('gelas', { rot: 0, angkat: u, depan: true }); P.look = [0, -0.3 - 0.5 * u]; P.tilt = 0; break; }   // gelas naik ke mulut lalu miring
      case 'ngopi': ke(60, -650, 1); benda('cangkir', { rot: -12, depan: true }); P.look = [0, 0.1]; P.lid = 0.4; break;
      case 'makan': ke(30, -650, 1); benda('sendok', { rot: -18, depan: true }); P.look = [0, 0.2]; P.mouth = o.mouth || 'o'; break;
      case 'payung': ke(120, -700, -1); benda('payung', { rot: 8 }); P.look = [0, 0.1]; break;                                                                                 // gagang di atas bahu, kanopi di atas kepala
      case 'tas': P[arm] = sisi === 'kanan' ? [95, 88] : [85, 92]; benda('tas', { rot: 0 }); break;                                                                             // lengan lurus ke bawah, tas menggantung dari genggaman
      case 'tunjuk': ke(330, -620, -1); P.look = [m * 0.9, -0.1]; P.tilt = m * 3; break;                                                                                         // lengan lurus ke arah yang ditunjuk, mata ikut
      case 'tulis': ke(120, -440, 1); benda('pena', { rot: 40 }); P.look = [m * 0.3, 0.85]; P.tilt = m * 6; break;
      case 'mik': ke(40, -620, 1); benda('mik', { rot: -20, depan: true }); P.look = [0, 0]; P.mouth = o.mouth || 'o'; break;
      case 'baca': ke(90, -520, 1); benda('buku', { rot: -20 }); P[armLain] = raih(lain, [-90 * m, -520], 1); P.look = [0, 0.8]; P.tilt = m * 4; break;
      case 'uang': ke(170, -600, -1); benda('uang', { rot: 20, depan: true }); P.look = [m * 0.5, 0.3]; P.mouth = o.mouth || 'senyum'; break;
      case 'kunci': ke(200, -560, -1); benda('kunci', { rot: -30, depan: true }); P.look = [m * 0.6, 0.2]; break;
      case 'angkatKotak': P.armR = raih('kanan', [140, -430], 1); P.armL = raih('kiri', [-140, -430], 1); P.holdL = genggam('kotak', { rot: 0, col: o.col, lebar: 320 }); P.look = [0, 0.3]; P.tilt = -3; break;   // dua tangan simetris di sisi kotak
      case 'setang': P.armR = raih('kanan', [150, -480], 1); P.armL = raih('kiri', [-150, -480], 1); P.look = [0, 0.1]; break;                                                   // dua tangan ke setang di depan pinggang
      case 'lambai': ke(250, -820, -1); P.look = [m * 0.4, -0.2]; P.mouth = o.mouth || 'senyum'; break;
      case 'garuk': ke(150, -900, -1); P.look = [m * 0.5, -0.6]; P.tilt = -m * 5; break;
      case 'mikir': ke(40, -620, 1); P.look = [m * 0.6, -0.7]; P.tilt = m * 7; break;                                                                                             // tangan di dagu, mata ke atas
      default: P[arm] = santai;
    }
    return P;
  }
  // cekKepala(hold, [hx, hy], [kx, ky, r]): dipanggil tokoh setelah menghitung tangan. Benda di genggaman yang jatuh di dalam lingkar kepala tapi tidak bertanda depan → tertutup muka
  function cekKepala(hold, pos, kepala) { if (!P.LOG || !hold || !pos || hold.depan) return; const d = Math.hypot(pos[0] - kepala[0], pos[1] - kepala[1]); if (hold.nama && WAJAH.has(hold.nama) && d < kepala[2] * 1.15) catat({ jenis: 'wajah', benda: hold.nama }); else if (d < kepala[2] * 0.8) catat({ jenis: 'tertutup', benda: hold.nama || 'benda' }); }
  return { raih, genggam, pose, benda: B, TITIK, BAHU, L, cekKepala, catat, sengaja, get LOG() { return P.LOG; }, set LOG(v) { P.LOG = v; } };
})();

// ════════ KT.latar: tempat-tempat yang sering disebut naskah, digambar mengikuti kartu riset di alat/latar.json ════════
// Setiap fungsi menggambar latar penuh (ruang layar 1080×1920). Lantai/trotoar di y 1560: kaki tokoh di y 1600-1720.
// Zona takarir (y 240-520) dibiarkan langit atau dinding polos. o.malam: true/false (bawaan sesuai kartu). o.nama: teks papan nama.
// Tempat yang digambar sendiri (bukan lewat fungsi ini) ditandai KT.latar.tandai('<id>') supaya ujian mutu tahu tempatnya sudah tergambar.
KT.latar = (() => {
  const { INK, out, txt, rad } = KT, LW = 9;
  const catat = id => { if (KT.pegang) KT.pegang.catat({ jenis: 'latar', id }); };
  // ── alat kecil ──
  const kotak = (K, x, y, w, h, isi, lw = LW) => { K.beginPath(); K.rect(x, y, w, h); K.fillStyle = isi; K.fill(); if (lw) out(K, lw); };
  const garisH = (K, x0, x1, y, col = 'rgba(0,0,0,0.18)', lw = 3) => { K.beginPath(); K.moveTo(x0, y); K.lineTo(x1, y); K.strokeStyle = col; K.lineWidth = lw; K.stroke(); };
  function langit(K, malam, atas, bawah) { const g = K.createLinearGradient(0, 0, 0, 1560); g.addColorStop(0, atas || (malam ? '#0d1330' : '#7cc3f0')); g.addColorStop(1, bawah || (malam ? '#2a2550' : '#d8eef8')); K.fillStyle = g; K.fillRect(0, 0, 1080, 1920);
    if (malam) { K.fillStyle = '#fff'; for (let i = 0; i < 40; i++) { K.globalAlpha = 0.3 + hash(i * 3.3) * 0.6; K.beginPath(); K.arc(hash(i) * 1080, hash(i * 7.1) * 560, 1.5 + hash(i * 2) * 2, 0, TAU); K.fill(); } K.globalAlpha = 1; } }
  function jalan(K, y = 1560, malam = true) { kotak(K, -10, y, 1100, 380, malam ? '#2a2a3a' : '#8a8a96', 0); kotak(K, -10, y, 1100, 34, malam ? '#4a4a5c' : '#b8b8c4', 0); garisH(K, -10, 1090, y, INK, 7); garisH(K, -10, 1090, y + 34, 'rgba(0,0,0,0.3)', 4); }
  function bohlam(K, x, y, t, warna = '#fff6d0', kuat = 1, panjang = 60) {
    const g = K.createRadialGradient(x, y + panjang, 6, x, y + panjang, 260 * kuat); g.addColorStop(0, warna.length === 7 ? warna + '88' : warna); g.addColorStop(1, 'rgba(255,240,200,0)');
    K.fillStyle = g; K.fillRect(x - 280, y + panjang - 280, 560, 560); K.beginPath(); K.moveTo(x, y); K.lineTo(x, y + panjang - 14); K.strokeStyle = INK; K.lineWidth = 4; K.stroke();
    K.beginPath(); K.arc(x, y + panjang, 16, 0, TAU); K.fillStyle = warna; K.fill(); out(K, 5);
  }
  // terpal(K, x0, x1, y, h, col, t): terpal melengkung dengan tepi bawah bergelombang, tali di ujung
  function terpal(K, x0, x1, y, h, col, t = 0) {
    const n = Math.max(4, Math.round((x1 - x0) / 90)), w = (x1 - x0) / n, ayun = Math.sin(t * 1.3) * 4;
    K.beginPath(); K.moveTo(x0, y); K.quadraticCurveTo((x0 + x1) / 2, y + 26, x1, y); K.lineTo(x1, y + h); for (let i = n; i > 0; i--) K.quadraticCurveTo(x0 + (i - 0.5) * w, y + h + 26 + ayun, x0 + (i - 1) * w, y + h); K.closePath(); K.fillStyle = col; K.fill(); out(K, 7);
    K.save(); K.globalAlpha = 0.18; K.fillStyle = '#000'; K.beginPath(); K.rect(x0, y + h * 0.55, x1 - x0, h * 0.45); K.fill(); K.restore();
  }
  function bangku(K, x, y, w, col = '#9a6a3e') { kotak(K, x, y, w, 22, col, 6); for (const lx of [x + 24, x + w - 44]) kotak(K, lx, y + 22, 20, 70, '#6a4a2a', 5); }
  function meja(K, x, y, w, col = '#b07a4a') { kotak(K, x, y, w, 26, col, 6); for (const lx of [x + 20, x + w - 40]) kotak(K, lx, y + 26, 20, 110, '#6a4a2a', 5); }
  const SACHET = ['#c0392b', '#6b3a1f', '#f1c40f', '#1e1e24', '#2e86de', '#e67e22', '#8e44ad', '#27ae60'];
  // renceng(K, x, y, n, t, seed): satu renceng sachet polos (tanpa merek) yang tergantung dan berayun
  function renceng(K, x, y, n, t, seed = 1) { const ay = Math.sin(t * 1.4 + seed) * 0.03; K.save(); K.translate(x, y); K.rotate(ay); K.beginPath(); K.moveTo(0, -20); K.lineTo(0, 0); K.strokeStyle = INK; K.lineWidth = 3; K.stroke();
    const col = SACHET[Math.floor(hash(seed * 7.7) * SACHET.length)], col2 = SACHET[Math.floor(hash(seed * 3.1) * SACHET.length)];
    for (let i = 0; i < n; i++) { K.beginPath(); K.roundRect(-20, i * 34, 40, 32, 3); K.fillStyle = col; K.fill(); out(K, 3); K.beginPath(); K.rect(-20, i * 34 + 10, 40, 8); K.fillStyle = col2; K.fill(); }
    K.restore(); }
  function etalase(K, x, y, w, h, isi) { kotak(K, x, y, w, h, 'rgba(210,235,250,0.35)', 7); K.save(); K.beginPath(); K.rect(x, y, w, h); K.clip(); if (isi) isi(K); K.fillStyle = 'rgba(255,255,255,0.22)'; K.beginPath(); K.moveTo(x + 20, y); K.lineTo(x + 70, y); K.lineTo(x + 10, y + h); K.lineTo(x - 40, y + h); K.fill(); K.restore(); kotak(K, x - 6, y + h, w + 12, 18, '#b0b0bc', 5); }
  const gorengan = (K, x, y, n, seed = 1) => { for (let i = 0; i < n; i++) { K.beginPath(); K.ellipse(x + (i % 4) * 46 + hash(seed + i) * 8, y - Math.floor(i / 4) * 22, 24, 14, hash(i * 3) - 0.5, 0, TAU); K.fillStyle = ['#c98a3a', '#d9a04a', '#b8742a'][i % 3]; K.fill(); out(K, 3); } };
  function gelasKopi(K, x, y, s = 1) { K.save(); K.translate(x, y); K.scale(s, s); K.beginPath(); K.moveTo(-24, -70); K.lineTo(24, -70); K.lineTo(18, 0); K.lineTo(-18, 0); K.closePath(); K.fillStyle = 'rgba(230,240,250,0.6)'; K.fill(); out(K, 4); K.beginPath(); K.moveTo(-22, -56); K.lineTo(22, -56); K.lineTo(18, -4); K.lineTo(-18, -4); K.closePath(); K.fillStyle = '#2a1608'; K.fill(); K.restore(); }
  function termos(K, x, y, col = '#d63a3a', s = 1) { K.save(); K.translate(x, y); K.scale(s, s); K.beginPath(); K.roundRect(-34, -150, 68, 150, 16); K.fillStyle = col; K.fill(); out(K, 6); K.beginPath(); K.roundRect(-22, -176, 44, 30, 8); K.fillStyle = '#eee'; K.fill(); out(K, 5); K.beginPath(); K.arc(36, -90, 26, -1.2, 1.2); out(K, 6); K.restore(); }
  function ceret(K, x, y, col = '#c8ccd6', s = 1) { K.save(); K.translate(x, y); K.scale(s, s); K.beginPath(); K.moveTo(-50, 0); K.quadraticCurveTo(-60, -90, 0, -96); K.quadraticCurveTo(60, -90, 50, 0); K.closePath(); K.fillStyle = col; K.fill(); out(K, 6); K.beginPath(); K.moveTo(46, -50); K.lineTo(90, -86); out(K, 9); K.beginPath(); K.arc(0, -96, 34, Math.PI, 0); out(K, 6); K.restore(); }
  function toples(K, x, y, isi = '#e8c06a', s = 1) { K.save(); K.translate(x, y); K.scale(s, s); K.beginPath(); K.roundRect(-36, -90, 72, 90, 10); K.fillStyle = 'rgba(230,240,250,0.5)'; K.fill(); out(K, 5); K.beginPath(); K.rect(-30, -60, 60, 56); K.fillStyle = isi; K.fill(); K.beginPath(); K.roundRect(-38, -104, 76, 18, 6); K.fillStyle = '#d63a3a'; K.fill(); out(K, 4); K.restore(); }
  // motorParkir(K, x, y, s, col, hadap): skuter tampak samping diparkir (standar samping), roda di y
  function motorParkir(K, x, y, s = 1, col = '#d63a3a', hadap = 1) { K.save(); K.translate(x, y); K.scale(s * hadap, s);                                                    // skuter matic: tameng depan tinggi, dek rendah, jok di belakang
    for (const wx of [-150, 150]) { K.beginPath(); K.arc(wx, -48, 48, 0, TAU); K.fillStyle = '#1a1a22'; K.fill(); out(K, 6); K.beginPath(); K.arc(wx, -48, 20, 0, TAU); K.fillStyle = '#9a9aa6'; K.fill(); out(K, 3); }
    K.beginPath(); K.moveTo(-210, -60); K.quadraticCurveTo(-215, -120, -170, -130); K.lineTo(-140, -300); K.lineTo(-100, -300); K.lineTo(-80, -120); K.lineTo(10, -112); K.lineTo(40, -200); K.lineTo(200, -210); K.quadraticCurveTo(235, -150, 200, -96); K.lineTo(100, -86); K.lineTo(-120, -76); K.quadraticCurveTo(-170, -70, -210, -60); K.closePath(); K.fillStyle = col; K.fill(); out(K, 6);
    K.beginPath(); K.roundRect(30, -240, 180, 40, 16); K.fillStyle = '#2a2230'; K.fill(); out(K, 5);                                                                     // jok
    K.beginPath(); K.moveTo(-130, -300); K.lineTo(-150, -350); out(K, 10); K.beginPath(); K.moveTo(-200, -352); K.lineTo(-100, -352); out(K, 12);                         // setang
    K.beginPath(); K.ellipse(-150, -270, 18, 24, -0.2, 0, TAU); K.fillStyle = '#fff4c8'; K.fill(); out(K, 4); K.beginPath(); K.rect(190, -196, 26, 18); K.fillStyle = '#e03a3a'; K.fill(); out(K, 3);
    K.beginPath(); K.moveTo(-40, -50); K.lineTo(-60, 0); out(K, 6); K.restore(); }
  function papanNama(K, x, y, w, h, teks, o = {}) { kotak(K, x, y, w, h, o.isi || '#f4e8c8', 7); txt(K, teks, x + w / 2, y + h / 2 + 4, { size: o.size || h * 0.6, color: o.warna || '#b8282a', font: o.font || 'Rubik', weight: 900, rot: o.rot || 0 }); }
  function seng(K, x, y, w, h, col = '#9aa0aa') { kotak(K, x, y, w, h, col, 7); K.strokeStyle = 'rgba(0,0,0,0.22)'; K.lineWidth = 3; for (let i = x + 14; i < x + w; i += 22) { K.beginPath(); K.moveTo(i, y); K.lineTo(i, y + h); K.stroke(); } }
  function papan(K, x, y, w, h, col = '#a8784a') { kotak(K, x, y, w, h, col, 7); K.strokeStyle = 'rgba(60,30,10,0.3)'; K.lineWidth = 3; for (let i = y + 40; i < y + h; i += 40) { K.beginPath(); K.moveTo(x, i); K.lineTo(x + w, i); K.stroke(); } }

  // ════════ 1. WARUNG KOPI ════════
  function warkop(K, t, o = {}) {
    catat('warkop'); const malam = o.malam !== false, tp = o.terpal || '#2f6fd6';
    langit(K, malam); for (const [x, w, h] of [[-40, 260, 520], [880, 260, 600]]) kotak(K, x, 1560 - h, w, h, malam ? '#262445' : '#c8b8a0', 6);    // bangunan tetangga
    papan(K, 110, 760, 860, 800, '#a8784a'); seng(K, 80, 690, 920, 80);                                                                               // dinding papan + atap seng
    papanNama(K, 330, 600, 420, 100, o.nama || 'WARKOP', { rot: -2 });
    kotak(K, 170, 900, 740, 400, malam ? '#5a3a24' : '#7a5232', 6);                                                                                    // bukaan warung (bagian dalam)
    bohlam(K, 540, 900, t, '#fff6d0', malam ? 1.3 : 0.6, 70);
    kotak(K, 200, 1060, 680, 16, '#6a4a2a', 4); for (let i = 0; i < 9; i++) kotak(K, 230 + i * 70, 1010, 50, 50, SACHET[i % SACHET.length], 4);    // rak rokok
    termos(K, 260, 1250, '#d63a3a', 0.9); ceret(K, 810, 1250, '#c8ccd6', 0.9); toples(K, 380, 1250, '#e8c06a', 0.9); toples(K, 470, 1250, '#c8a070', 0.9);
    terpal(K, 60, 1020, 820, 70, tp, t); for (const px of [80, 1000]) kotak(K, px - 8, 850, 16, 710, '#6a6a76', 5);                                  // terpal + tiang
    for (let i = 0; i < 9; i++) renceng(K, 200 + i * 84, 912, 6 + (i % 3), t, i + 1);                                                                  // renceng sachet
    meja(K, 150, 1300, 780); etalase(K, 560, 1180, 300, 120, K => gorengan(K, 590, 1290, 8, 3));                                                    // meja + etalase gorengan
    gelasKopi(K, 320, 1300, 0.9); gelasKopi(K, 420, 1300, 0.9);
    jalan(K, 1560, malam); bangku(K, 120, 1470, 360); bangku(K, 600, 1470, 360);
    if (o.motor !== false) motorParkir(K, 960, 1720, 0.9, '#2a9d4a', -1);
    if (malam) { const g = K.createRadialGradient(540, 1200, 100, 540, 1200, 900); g.addColorStop(0, 'rgba(255,240,200,0.12)'); g.addColorStop(1, 'rgba(10,10,30,0.35)'); K.fillStyle = g; K.fillRect(0, 0, 1080, 1920); }
  }
  // ════════ 2. ANGKRINGAN ════════
  function angkringan(K, t, o = {}) {
    catat('angkringan'); const tp = o.terpal || '#e8742a';
    langit(K, true, '#0a0c22', '#1c1a38'); kotak(K, -10, 900, 1100, 660, '#15142a', 0);                                                             // gelap malam
    K.beginPath(); K.arc(140, 860, 170, 0, TAU); K.arc(260, 780, 140, 0, TAU); K.fillStyle = '#0e1a18'; K.fill();                                     // siluet pohon
    const g = K.createRadialGradient(540, 1180, 40, 540, 1180, 640); g.addColorStop(0, 'rgba(255,170,80,0.55)'); g.addColorStop(1, 'rgba(255,170,80,0)'); K.fillStyle = g; K.fillRect(0, 500, 1080, 1420);   // cahaya teplok
    for (const px of [250, 830]) kotak(K, px - 8, 880, 16, 340, '#5a3a24', 5); terpal(K, 210, 870, 860, 60, tp, t);                                  // tiang + atap terpal
    kotak(K, 240, 1060, 600, 30, tp, 6); kotak(K, 240, 1090, 70, 260, tp, 6); kotak(K, 770, 1090, 70, 260, tp, 6);                                  // terpal samping
    kotak(K, 260, 1220, 560, 30, '#8a5a32', 7); papan(K, 280, 1250, 520, 190, '#6e4426');                                                           // gerobak
    for (const wx of [330, 750]) { K.beginPath(); K.arc(wx, 1470, 46, 0, TAU); K.fillStyle = '#3a2a1e'; K.fill(); out(K, 7); K.beginPath(); K.arc(wx, 1470, 14, 0, TAU); K.fillStyle = '#8a6a4a'; K.fill(); }
    kotak(K, 640, 1170, 150, 50, '#2a2a2a', 6); for (let i = 0; i < 6; i++) { K.beginPath(); K.arc(660 + i * 22, 1180, 8, 0, TAU); K.fillStyle = `rgba(255,${90 + 60 * hash(i + Math.floor(t * 6))},40,0.9)`; K.fill(); }   // anglo + bara
    for (const [cx, s] of [[665, 0.55], [715, 0.6], [765, 0.55]]) ceret(K, cx, 1170, '#c8ccd6', s);
    for (let i = 0; i < 3; i++) { const u = (t * 0.4 + i / 3) % 1; K.globalAlpha = 0.4 * (1 - u); K.beginPath(); K.ellipse(700 + i * 30 + u * 20, 1080 - u * 140, 14 + u * 20, 26, 0, 0, TAU); K.fillStyle = '#fff'; K.fill(); } K.globalAlpha = 1;   // uap
    kotak(K, 300, 1196, 300, 24, '#b8b8c4', 5); for (let i = 0; i < 7; i++) { K.save(); K.translate(320 + i * 40, 1194); K.beginPath(); K.moveTo(-16, 0); K.lineTo(0, -34); K.lineTo(16, 0); K.closePath(); K.fillStyle = i % 2 ? '#5aa04a' : '#e8e0c8'; K.fill(); out(K, 3); K.restore(); }   // nasi kucing
    for (let i = 0; i < 5; i++) { K.beginPath(); K.moveTo(470 + i * 18, 1150); K.lineTo(470 + i * 18, 1196); K.strokeStyle = '#d8c090'; K.lineWidth = 3; K.stroke(); K.beginPath(); K.arc(470 + i * 18, 1160, 8, 0, TAU); K.fillStyle = i % 2 ? '#8a4a2a' : '#f0e0b0'; K.fill(); }   // sate usus & telur puyuh
    K.beginPath(); K.moveTo(540, 880); K.lineTo(540, 940); K.strokeStyle = INK; K.lineWidth = 4; K.stroke(); K.beginPath(); K.moveTo(520, 990); K.lineTo(530, 950); K.lineTo(550, 950); K.lineTo(560, 990); K.closePath(); K.fillStyle = '#d8b060'; K.fill(); out(K, 4);   // lampu teplok
    K.beginPath(); K.ellipse(540, 930, 8, 16 + Math.sin(t * 9) * 2, 0, 0, TAU); K.fillStyle = '#ffcf5a'; K.fill();
    kotak(K, -10, 1560, 1100, 380, '#1e1a2a', 0); bangku(K, 40, 1400, 220, '#7a5232'); bangku(K, 820, 1400, 220, '#7a5232');
    K.save(); K.beginPath(); K.moveTo(200, 1600); K.lineTo(880, 1600); K.lineTo(960, 1820); K.lineTo(120, 1820); K.closePath(); K.fillStyle = '#c84a3a'; K.fill(); out(K, 6); K.clip(); K.strokeStyle = 'rgba(255,230,120,0.6)'; K.lineWidth = 10; for (let i = 0; i < 12; i++) { K.beginPath(); K.moveTo(150 + i * 70, 1600); K.lineTo(110 + i * 80, 1820); K.stroke(); } K.restore();   // tikar
  }
  // ════════ 3. WARTEG ════════
  function warteg(K, t, o = {}) {
    catat('warteg'); const malam = !!o.malam, biru = o.warna || '#2f7fd0';
    langit(K, malam); kotak(K, 60, 640, 960, 920, biru, 8); seng(K, 30, 600, 1020, 60, '#8a8f9a');
    papanNama(K, 300, 680, 480, 110, o.nama || 'WARTEG', { isi: '#fff', warna: biru });
    for (const dx of [100, 820]) { kotak(K, dx, 880, 160, 680, '#3a2a24', 7); kotak(K, dx + 14, 900, 132, 640, malam ? '#ffe9b0' : '#f2e6cc', 4); }    // dua pintu kiri-kanan
    kotak(K, 280, 880, 520, 420, malam ? '#fff2cc' : '#efe4cc', 7); bohlam(K, 540, 880, t, '#ffffff', 0.8, 40);                                    // bagian dalam
    kotak(K, 300, 960, 480, 20, '#d8c8a8', 4);                                                                                                       // rak piring
    etalase(K, 300, 1130, 480, 170, K => { const lauk = [['#3a8a3a', 0], ['#c0392b', 1], ['#a8742a', 2], ['#f1c40f', 3], ['#6b3a1f', 4], ['#e67e22', 5]];
      for (const [c, i] of lauk) { const x = 340 + (i % 3) * 150, y = 1185 + Math.floor(i / 3) * 70; K.beginPath(); K.ellipse(x + 40, y, 62, 22, 0, 0, TAU); K.fillStyle = '#fff'; K.fill(); out(K, 3); K.beginPath(); K.ellipse(x + 40, y - 6, 46, 14, 0, 0, TAU); K.fillStyle = c; K.fill(); } });
    kotak(K, 280, 1310, 520, 24, '#b07a4a', 6); bangku(K, 290, 1420, 500, '#9a6a3e');                                                             // meja panjang + bangku
    toples(K, 330, 1310, '#f0d080', 0.8); termos(K, 740, 1310, '#f0a030', 0.7);
    jalan(K, 1560, malam);
  }
  // ════════ 4. POS RONDA ════════
  function posRonda(K, t, o = {}) {
    catat('posronda'); const malam = o.malam !== false;
    langit(K, malam); for (const [x, w, h, c] of [[-60, 360, 520, '#2c2a48'], [760, 380, 560, '#2a2844']]) { kotak(K, x, 1560 - h, w, h, malam ? c : '#d8c8b0', 6); kotak(K, x + 60, 1560 - h + 120, 90, 110, malam ? '#ffd98a' : '#7fb8d8', 5); }
    K.beginPath(); K.moveTo(170, 880); K.lineTo(540, 660); K.lineTo(910, 880); K.closePath(); K.fillStyle = '#a8442e'; K.fill(); out(K); K.strokeStyle = 'rgba(0,0,0,0.25)'; K.lineWidth = 3; for (let i = 1; i < 6; i++) { K.beginPath(); K.moveTo(170 + i * 62, 880 - i * 37); K.lineTo(910 - i * 62, 880 - i * 37); K.stroke(); }   // atap genteng
    for (const px of [230, 850]) kotak(K, px - 14, 880, 28, 680, '#7a5232', 6);
    papan(K, 250, 900, 580, 260, '#c8a070');                                                                                                         // setengah dinding belakang
    kotak(K, 190, 1300, 700, 34, '#9a6a3e', 7); for (let i = 0; i < 7; i++) kotak(K, 190 + i * 100, 1300, 100, 34, i % 2 ? '#9a6a3e' : '#a8784a', 4);   // lantai papan
    for (const px of [230, 850]) kotak(K, px - 14, 1334, 28, 226, '#6a4a2a', 6);
    papanNama(K, 360, 760, 360, 80, o.nama || 'POS RONDA', { isi: '#f4e8c8' }); bohlam(K, 540, 880, t, '#ffe9a0', malam ? 1.2 : 0.4, 50);
    K.save(); K.translate(866, 1000); K.rotate(Math.sin(t * 1.1) * 0.05); K.beginPath(); K.moveTo(0, -60); K.lineTo(0, 0); K.strokeStyle = INK; K.lineWidth = 4; K.stroke(); K.beginPath(); K.roundRect(-26, 0, 52, 190, 22); K.fillStyle = '#b8864a'; K.fill(); out(K, 7); K.beginPath(); K.roundRect(-6, 40, 12, 110, 6); K.fillStyle = '#2a1a10'; K.fill(); K.restore();   // kentongan
    kotak(K, 300, 960, 200, 140, '#f4f0e4', 5); for (let i = 0; i < 5; i++) garisH(K, 320, 480, 990 + i * 22, 'rgba(0,0,0,0.4)', 3);           // papan jadwal ronda
    K.save(); K.translate(600, 1300); K.beginPath(); K.rect(-70, -16, 140, 16); K.fillStyle = '#f0e0c0'; K.fill(); out(K, 4); for (let i = 0; i < 4; i++) for (let j = 0; j < 1; j++) { K.fillStyle = (i % 2) ? '#2a2a2a' : '#f0e0c0'; K.fillRect(-70 + i * 35, -16, 35, 16); } K.restore();   // papan catur
    gelasKopi(K, 720, 1300, 0.7); jalan(K, 1560, malam);
  }
  // ════════ 5. GANG KAMPUNG ════════
  function gang(K, t, o = {}) {
    catat('gang'); const malam = !!o.malam, vx = 540, vy = 1080;
    langit(K, malam, malam ? '#141a38' : '#bfe2f2', malam ? '#262a4a' : '#e8f4f8');
    const sisi = (m) => { const xs = m < 0 ? [0, 330] : [1080, 750];                                                                               // dinding rumah-rumah petak dalam perspektif
      for (let k = 0; k < 4; k++) { const u0 = k / 4, u1 = (k + 1) / 4, x0 = lerp(xs[0], xs[1], u0), x1 = lerp(xs[0], xs[1], u1), top0 = lerp(380, 760, u0), top1 = lerp(380, 760, u1), bot0 = lerp(1920, 1280, u0), bot1 = lerp(1920, 1280, u1);
        const col = malam ? ['#3a3656', '#433d5e', '#363252', '#40405e'][k] : ['#e8b88a', '#bcd8c0', '#e8d8a8', '#d8b8c8'][k];
        K.beginPath(); K.moveTo(x0, top0); K.lineTo(x1, top1); K.lineTo(x1, bot1); K.lineTo(x0, bot0); K.closePath(); K.fillStyle = col; K.fill(); out(K, 6);
        const dx = lerp(x0, x1, 0.25), dx2 = lerp(x0, x1, 0.62), dt = lerp(top0, top1, 0.25) + (lerp(bot0, bot1, 0.25) - lerp(top0, top1, 0.25)) * 0.35, db = lerp(bot0, bot1, 0.25), dt2 = lerp(top0, top1, 0.62) + (lerp(bot0, bot1, 0.62) - lerp(top0, top1, 0.62)) * 0.35, db2 = lerp(bot0, bot1, 0.62);
        K.beginPath(); K.moveTo(dx, dt); K.lineTo(dx2, dt2); K.lineTo(dx2, db2); K.lineTo(dx, db); K.closePath(); K.fillStyle = malam ? '#ffd98a' : '#6a4a3a'; K.fill(); out(K, 5);       // pintu
        const ty0 = lerp(top0, bot0, 0.3), ty1 = lerp(top1, bot1, 0.3), lb = (x1 - x0) * 0.18 * -m; K.beginPath(); K.moveTo(x0, ty0); K.lineTo(x1, ty1); K.lineTo(x1 + lb * (1 - u1), ty1 + 30 * (1 - u1)); K.lineTo(x0 + lb * (1 - u0), ty0 + 30 * (1 - u0)); K.closePath(); K.fillStyle = malam ? '#55596a' : '#9aa0aa'; K.fill(); out(K, 4);   // teritisan seng
        const jx0 = lerp(x0, x1, 0.7), jx1 = lerp(x0, x1, 0.92), jt0 = lerp(lerp(top0, top1, 0.7), lerp(bot0, bot1, 0.7), 0.42), jb0 = lerp(lerp(top0, top1, 0.7), lerp(bot0, bot1, 0.7), 0.58), jt1 = lerp(lerp(top0, top1, 0.92), lerp(bot0, bot1, 0.92), 0.42), jb1 = lerp(lerp(top0, top1, 0.92), lerp(bot0, bot1, 0.92), 0.58);
        K.beginPath(); K.moveTo(jx0, jt0); K.lineTo(jx1, jt1); K.lineTo(jx1, jb1); K.lineTo(jx0, jb0); K.closePath(); K.fillStyle = malam ? '#ffe9a0' : '#7fb8d8'; K.fill(); out(K, 4);   // jendela
        const wy = lerp(top0, top1, 0.5) + 60 * (1 - u0); K.beginPath(); K.arc(lerp(x0, x1, 0.8), wy, 10 * (1 - u0 * 0.6), 0, TAU); K.fillStyle = malam ? '#fff3c0' : '#f0f0f0'; K.fill(); out(K, 3); } };   // bohlam dinding
    sisi(-1); sisi(1);
    K.beginPath(); K.moveTo(330, 1280); K.lineTo(750, 1280); K.lineTo(1080, 1920); K.lineTo(0, 1920); K.closePath(); K.fillStyle = malam ? '#3a3a4c' : '#a8a8b0'; K.fill(); out(K, 6);   // jalan beton
    for (const m of [-1, 1]) { K.beginPath(); K.moveTo(540 + m * 210, 1280); K.lineTo(540 + m * 470, 1920); K.strokeStyle = 'rgba(0,0,0,0.35)'; K.lineWidth = 8; K.stroke(); }                 // got
    K.strokeStyle = '#151520'; K.lineWidth = 4; for (let i = 0; i < 7; i++) { K.beginPath(); K.moveTo(0, 420 + i * 24); K.bezierCurveTo(300, 520 + i * 30 + hash(i) * 40, 760, 470 + i * 26, 1080, 430 + i * 28 + hash(i * 3) * 30); K.stroke(); }   // kabel semrawut
    for (const [y, n] of [[700, 6], [880, 5]]) { K.beginPath(); K.moveTo(lerp(0, 330, (y - 380) / 380) + 20, y); K.lineTo(lerp(1080, 750, (y - 380) / 380) - 20, y + 10); K.strokeStyle = '#eee'; K.lineWidth = 3; K.stroke();   // jemuran
      for (let i = 0; i < n; i++) { const x = lerp(lerp(0, 330, (y - 380) / 380) + 60, lerp(1080, 750, (y - 380) / 380) - 60, i / (n - 1)), ay = Math.sin(t * 1.5 + i) * 3; K.beginPath(); K.roundRect(x - 26, y + 4 + i * 1.6 + ay, 52, 70 - (y - 700) * 0.1, 6); K.fillStyle = SACHET[(i + n) % SACHET.length]; K.fill(); out(K, 3); } }
    if (o.motor !== false) motorParkir(K, 230, 1760, 0.85, '#2e86de', 1);
    K.beginPath(); K.ellipse(860, 1800, 50, 16, 0, 0, TAU); K.fillStyle = 'rgba(0,0,0,0.25)'; K.fill(); kotak(K, 820, 1680, 80, 110, '#2e86de', 6); K.beginPath(); K.arc(860, 1660, 48, Math.PI, 0); K.fillStyle = '#3a8a3a'; K.fill(); out(K, 5);   // ember + tanaman
  }
  // ════════ 6. PASAR TRADISIONAL ════════
  function pasar(K, t, o = {}) {
    catat('pasar'); langit(K, false, '#9ad0ee', '#e4f2f8');
    seng(K, -20, 560, 1120, 120, '#8a9098'); for (const px of [60, 540, 1020]) kotak(K, px - 14, 680, 28, 880, '#7a7a86', 5);                       // atap los + tiang
    kotak(K, -10, 680, 1100, 420, '#4a4552', 0); bohlam(K, 300, 680, t, '#fff6d0', 0.5, 80); bohlam(K, 780, 680, t, '#fff6d0', 0.5, 80);           // dalam los (gelap)
    const lapak = (x, w, tp, isi) => { terpal(K, x - 20, x + w + 20, 900, 60, tp, t); for (const px of [x, x + w]) kotak(K, px - 6, 940, 12, 360, '#8a6a4a', 4); kotak(K, x - 10, 1300, w + 20, 30, '#a8784a', 6); for (const lx of [x + 10, x + w - 30]) kotak(K, lx, 1330, 20, 230, '#6a4a2a', 5); isi(x, w); };
    lapak(40, 440, '#2f6fd6', (x, w) => { for (let i = 0; i < 12; i++) { K.beginPath(); K.arc(x + 40 + (i % 6) * 70, 1290 - Math.floor(i / 6) * 44, 34, 0, TAU); K.fillStyle = i % 2 ? '#5aa84a' : '#7ec46a'; K.fill(); out(K, 4); }   // kubis
      for (let i = 0; i < 8; i++) { K.beginPath(); K.ellipse(x + 60 + i * 44, 1210, 10, 24, 0.4, 0, TAU); K.fillStyle = '#e8742a'; K.fill(); out(K, 3); } });                                                                  // wortel
    lapak(600, 440, '#e8742a', (x, w) => { for (let i = 0; i < 40; i++) { K.beginPath(); K.ellipse(x + 30 + (i % 10) * 40 + hash(i) * 10, 1290 - Math.floor(i / 10) * 22, 14, 6, hash(i * 2) - 0.5, 0, TAU); K.fillStyle = '#d02a2a'; K.fill(); }   // cabai
      for (let i = 0; i < 6; i++) { K.beginPath(); K.arc(x + 60 + i * 64, 1196, 26, 0, TAU); K.fillStyle = '#e04a3a'; K.fill(); out(K, 4); } });                                                                                // tomat
    K.save(); K.translate(500, 1300); kotak(K, -60, -20, 120, 20, '#c0c0c8', 5); K.beginPath(); K.moveTo(0, -20); K.lineTo(0, -60); out(K, 6); K.beginPath(); K.ellipse(0, -66, 70, 12, 0, 0, TAU); K.fillStyle = '#d8d8e0'; K.fill(); out(K, 5); K.restore();   // timbangan
    kotak(K, -10, 1560, 1100, 380, '#6a6670', 0); garisH(K, -10, 1090, 1560, INK, 7);
    for (let i = 0; i < 5; i++) { K.beginPath(); K.ellipse(120 + i * 210 + hash(i) * 60, 1680 + hash(i * 3) * 160, 90, 18, 0, 0, TAU); K.fillStyle = 'rgba(160,190,220,0.35)'; K.fill(); }   // genangan becek
    for (const [x, c] of [[110, '#c8a060'], [960, '#b89050']]) { K.beginPath(); K.moveTo(x - 70, 1500); K.lineTo(x + 70, 1500); K.lineTo(x + 54, 1620); K.lineTo(x - 54, 1620); K.closePath(); K.fillStyle = c; K.fill(); out(K, 6); for (let k = 0; k < 4; k++) garisH(K, x - 66, x + 66, 1520 + k * 26, 'rgba(80,50,20,0.4)', 3); }   // keranjang bambu
  }
  // ════════ 7. PANGKALAN OJEK ════════
  function pangkalan(K, t, o = {}) {
    catat('pangkalan'); const malam = !!o.malam;
    langit(K, malam); for (const [x, w, h] of [[-40, 300, 560], [700, 420, 640]]) kotak(K, x, 1560 - h, w, h, malam ? '#2a2846' : '#d8c4a8', 6);
    kotak(K, 140, 760, 40, 800, '#5a3a24', 7); for (const [cx, cy, r] of [[160, 700, 200], [40, 800, 150], [300, 800, 160], [180, 560, 150]]) { K.beginPath(); K.arc(cx, cy, r, 0, TAU); K.fillStyle = malam ? '#1e3a2a' : '#4a9a4a'; K.fill(); out(K, 7); }   // pohon peneduh
    K.save(); K.translate(700, 1000); K.beginPath(); K.moveTo(0, 0); K.lineTo(0, 560); K.strokeStyle = INK; K.lineWidth = 12; K.stroke(); K.beginPath(); for (let i = 0; i <= 8; i++) { const a = Math.PI + i / 8 * Math.PI; K.lineTo(Math.cos(a) * 280, Math.sin(a) * 120); } K.closePath(); K.fillStyle = '#e8e4d8'; K.fill(); out(K, 7);
      K.save(); K.clip(); for (let i = 0; i < 8; i += 2) { K.beginPath(); K.moveTo(0, 0); K.lineTo(Math.cos(Math.PI + i / 8 * Math.PI) * 300, Math.sin(Math.PI + i / 8 * Math.PI) * 130); K.lineTo(Math.cos(Math.PI + (i + 1) / 8 * Math.PI) * 300, Math.sin(Math.PI + (i + 1) / 8 * Math.PI) * 130); K.closePath(); K.fillStyle = '#d63a3a'; K.fill(); } K.restore(); K.restore();   // payung besar bergaris
    bangku(K, 470, 1440, 460, '#9a6a3e');
    K.save(); K.translate(330, 1100); K.rotate(-0.06); kotak(K, -10, 0, 20, 460, '#6a4a2a', 5); papanNama(K, -140, -40, 280, 110, o.nama || 'OJEK', { isi: '#f4e8c8', warna: '#1e1e24' }); K.restore();   // papan OJEK
    jalan(K, 1560, malam); for (let i = 0; i < 3; i++) motorParkir(K, 160 + i * 330, 1800, 0.78, ['#1e1e24', '#2a9d4a', '#d63a3a'][i], 1);
  }
  // tandai(id): tempat digambar sendiri tapi mengikuti kartunya (alat/latar.json atau latar.md proyek)
  const tandai = id => catat(id);
  return { warkop, angkringan, warteg, posRonda, gang, pasar, pangkalan, tandai, alat: { kotak, terpal, bangku, meja, renceng, etalase, gorengan, gelasKopi, termos, ceret, toples, motorParkir, papanNama, seng, papan, bohlam, langit, jalan } };
})();

// ════════ KT.ekspresi: bahasa tubuh dan ekspresi, mengikuti kartu riset di alat/ekspresi.json ════════
// Pakai di tokoh: KT.orang(..., { ekspresi: 'gemetar' }) atau { ekspresi: { nama: 'gemetar', kuat: 0..1, t0 } } atau daftar [ 'gemetar', 'keringat' ].
//   Format Sinema: KT.sinema.tokoh(..., { ekspresi }). Ekspresi mengisi mulut/mata/arah pandang yang belum diatur adegan, menggerakkan badan, dan menambah tanda.
// Adegan sangat dekat (tangan, wajah) yang digambar sendiri memakai alatnya: getar, riak, garisGetar, denyut, tetesKeringat, lalu tandai('<id>').
KT.ekspresi = (() => {
  const { INK, out, txt } = KT;
  const catat = id => { if (KT.pegang) KT.pegang.catat({ jenis: 'ekspresi', id }); };
  const daftar = e => (Array.isArray(e) ? e : [e]).filter(Boolean).map(x => typeof x === 'string' ? { nama: x } : x);
  const kuatDari = (x, t) => x.kuat != null ? clamp(x.kuat) : x.t0 != null ? clamp((t - x.t0) / 0.3) : 1;
  // ── alat ──
  // getar(t, kuat, seed): tremor acak ±1 sekitar 10 kali per detik (8-12 Hz, tremor fisiologis yang diperkuat adrenalin); kembalikan { x, y, r } (px, px, radian) untuk kuat 1
  const getar = (t, kuat = 1, seed = 1) => ({ x: (noise1(t * 10 + seed * 13.1) * 0.7 + noise1(t * 23 + seed * 7.7) * 0.3) * 7 * kuat, y: (noise1(t * 11 + seed * 5.3) * 0.7 + noise1(t * 19 + seed * 3.9) * 0.3) * 5 * kuat, r: noise1(t * 9 + seed * 2.1) * 0.035 * kuat });
  // denyut(t, t0, bpm): degup jantung dua ketukan (lub-dub) 0..1; bpm bawaan 130 (panik)
  function denyut(t, t0 = 0, bpm = 130) { if (t < t0) return 0; const p = ((t - t0) * bpm / 60) % 1, a = Math.exp(-((p - 0.05) ** 2) / 0.0012), b = Math.exp(-((p - 0.24) ** 2) / 0.0012) * 0.6; return Math.min(1, a + b); }
  // riak(K, x, y, w, t, kuat, col): permukaan cairan yang beriak di gelas (x tengah, y permukaan, w lebar)
  function riak(K, x, y, w, t, kuat = 1, col = '#4a2a14') { K.beginPath(); for (let i = 0; i <= 16; i++) { const u = i / 16, yy = y + Math.sin(u * 9 + t * 34) * 3 * kuat + noise1(t * 12 + i) * 2.5 * kuat; i ? K.lineTo(x - w / 2 + u * w, yy) : K.moveTo(x - w / 2, yy); } K.strokeStyle = col; K.lineWidth = 4; K.stroke(); }
  // garisGetar(K, x, y, r, t): garis getar berpasangan (konvensi komik) di kiri-kanan titik (x, y), berkedip per 0,08 dtk
  function garisGetar(K, x, y, r = 60, t = 0, col = INK) { const f = Math.floor(t * 12) % 2; K.save(); K.strokeStyle = col; K.lineWidth = Math.max(3, r * 0.08); K.lineCap = 'round';
    for (const m of [-1, 1]) for (let k = 0; k < 2; k++) { const rr = r + k * r * 0.3 + f * 4; K.beginPath(); K.arc(x, y, rr, m > 0 ? -0.45 : Math.PI - 0.45, m > 0 ? 0.45 : Math.PI + 0.45); K.stroke(); } K.restore(); }
  // tetesKeringat(K, x, y, s, t, seed): tetes keringat besar meluncur turun lalu muncul lagi
  function tetesKeringat(K, x, y, s = 1, t = 0, seed = 1) { const u = (t * 0.7 + hash(seed)) % 1; K.save(); K.translate(x, y + u * 60 * s); K.scale(s, s); K.globalAlpha = u < 0.85 ? 1 : (1 - u) / 0.15;
    K.beginPath(); K.moveTo(0, -26); K.quadraticCurveTo(18, 4, 0, 14); K.quadraticCurveTo(-18, 4, 0, -26); K.fillStyle = '#9fdcff'; K.fill(); out(K, 4); K.beginPath(); K.arc(-4, 2, 4, 0, TAU); K.fillStyle = '#fff'; K.fill(); K.restore(); }
  function kepul(K, x, y, t, s = 1, arah = 1, n = 3) { for (let i = 0; i < n; i++) { const u = (t * 1.6 + i / n) % 1; K.save(); K.globalAlpha = 0.8 * (1 - u); K.beginPath(); K.arc(x + arah * u * 90 * s, y - u * 30 * s, (10 + u * 22) * s, 0, TAU); K.fillStyle = '#fff'; K.fill(); out(K, 3); K.restore(); } }
  // ── terapkan: ubah opsi tokoh (mulut, mata, lengan, badan) sesuai ekspresi. gaya: 'orang' (KT.orang) | 'sinema' ──
  function terapkan(o, t, gaya = 'orang') {
    const E = daftar(o.ekspresi); if (!E.length) return o; const n = Object.assign({}, o), w = gaya === 'sinema' ? Object.assign({}, o.wajah || {}) : null; let dy = 0, dyAtas = 0;
    const isi = (k, v) => { if (gaya === 'sinema') { if (w[k] === undefined) w[k] = v; } else if (n[k] === undefined) n[k] = v; };
    for (const x of E) { const k = kuatDari(x, t), sd = x.seed || 1; catat(x.nama);
      switch (x.nama) {
        case 'gemetar': { n.__getar = Math.max(n.__getar || 0, k); n.__seed = sd; isi(gaya === 'sinema' ? 'mood' : 'mouth', gaya === 'sinema' ? 'takut' : 'o'); if (gaya !== 'sinema') isi('lid', 0);
          if (gaya !== 'sinema') for (const [a, def, s2] of [['armL', [100, 85], 1], ['armR', [80, 95], 2]]) { const b = n[a] || def, g = getar(t, k, sd + s2); n[a] = [b[0] + g.x * 0.5, b[1] + g.y * 0.9]; }
          for (const h of ['holdL', 'holdR']) if (n[h]) { const f = n[h], g2 = getar(t - 0.02, k, sd + 9), w2 = c => { c.save(); c.translate(g2.x * 0.6, g2.y * 0.6); c.rotate(g2.r); f(c); c.restore(); }; w2.nama = f.nama; w2.depan = f.depan; n[h] = w2; }
          break; }
        case 'degdegan': { const d = denyut(t, x.t0 || 0); dyAtas -= d * 4 * k; isi(gaya === 'sinema' ? 'mood' : 'mouth', gaya === 'sinema' ? 'takut' : 'datar'); n.__denyut = d * k; break; }
        case 'ngos': { dyAtas += Math.sin(t * TAU * 1.8) * 7 * k; isi(gaya === 'sinema' ? 'mood' : 'mouth', gaya === 'sinema' ? 'kaget' : 'o'); break; }
        case 'keringat': isi(gaya === 'sinema' ? 'mood' : 'mouth', gaya === 'sinema' ? 'takut' : 'datar'); break;
        case 'nangis': { dyAtas += Math.max(0, Math.sin(t * TAU * 1.1)) * 4 * k; if (gaya === 'sinema') { isi('mood', 'sedih'); isi('airMata', true); } else { isi('mouth', 'sedih'); isi('lid', 0.45); } break; }
        case 'malu': { isi('look', [0.35, 0.8]); if (gaya === 'sinema') isi('mood', 'senyum'); else { isi('mouth', 'senyum'); isi('tilt', 6); } break; }
        case 'kaget': { const d = t - (x.t0 ?? t); if (d >= 0 && d < 1.2) dy -= (d < 0.1 ? d / 0.1 : Math.max(0, ring(d - 0.1, 3, 6))) * 45 * k; if (gaya === 'sinema') isi('mood', 'kaget'); else { isi('mouth', 'o'); isi('lid', 0); isi('look', [0, -0.2]); } break; }
        case 'lega': { dyAtas += 6 * k; if (gaya === 'sinema') isi('mood', 'senyum'); else { isi('mouth', 'senyum'); isi('lid', 0.5); } break; }
        case 'marah': isi(gaya === 'sinema' ? 'mood' : 'mouth', gaya === 'sinema' ? 'marah' : 'datar'); break;
        case 'lemas': { dyAtas += 10 * k + Math.sin(t * 1.2) * 3; if (gaya === 'sinema') isi('mood', 'sedih'); else { isi('lid', 0.55); isi('mouth', 'datar'); isi('tilt', Math.sin(t * 0.8) * 4); } break; }
      } }
    n.__dy = dy; n.__dyAtas = dyAtas; n.__E = E; if (w) n.wajah = w; return n;
  }
  // ── hias: tanda di sekitar tokoh (ruang tubuh). geo: { kepala: [x, y, r], mata: [[x, y], [x, y]], mulut: [x, y], tangan: [[x, y], [x, y]], dada: [x, y], benda: [nama kiri, nama kanan] } ──
  function hias(c, o, t, geo) {
    const E = o.__E || daftar(o.ekspresi), [kx, ky, kr] = geo.kepala, s = kr / 150, atas = geo.atas ?? ky - kr;
    for (const x of E) { const k = kuatDari(x, t); if (k <= 0.02) continue; c.save(); c.globalAlpha *= Math.min(1, k * 1.5);
      switch (x.nama) {
        case 'gemetar': (geo.tangan || []).forEach(([hx, hy], i) => { garisGetar(c, hx, hy, 46 * s, t + i * 0.04); const b = (geo.benda || [])[i];
          if (b === 'gelas' || b === 'cangkir') { const f = Math.floor(t * 3 + i), u = (t * 3 + i) % 1; if (hash(f * 7.3 + i) > 0.45) { c.beginPath(); c.ellipse(hx + 20 * s, hy + 30 * s + u * 140 * s, 7 * s, 11 * s, 0, 0, TAU); c.fillStyle = '#5a3218'; c.fill(); } } }); break;
        case 'degdegan': { const d = o.__denyut || 0, [dx, dyy] = geo.dada || [0, -430]; c.strokeStyle = '#e0304a'; c.lineWidth = 6 * s; c.lineCap = 'round'; for (const m of [-1, 1]) { c.beginPath(); c.arc(dx + m * 40 * s, dyy, (90 + d * 40) * s, m > 0 ? -0.5 : Math.PI - 0.5, m > 0 ? 0.5 : Math.PI + 0.5); c.globalAlpha = 0.4 + d * 0.6; c.stroke(); } c.globalAlpha = 1; c.save(); c.translate(dx + 50 * s, dyy - 40 * s); c.scale((0.32 + d * 0.12) * s, (0.32 + d * 0.12) * s); c.beginPath(); c.moveTo(0, 30); c.bezierCurveTo(-70, -20, -40, -80, 0, -45); c.bezierCurveTo(40, -80, 70, -20, 0, 30); c.fillStyle = '#e0304a'; c.fill(); out(c, 8); c.restore(); break; }
        case 'ngos': { const [mx, my] = geo.mulut || [kx, ky + 100 * s]; kepul(c, mx + 30 * s, my, t, s, 1, 3); tetesKeringat(c, kx - kr * 0.75, ky - kr * 0.35, 0.8 * s, t, 3); break; }
        case 'keringat': { tetesKeringat(c, kx + kr * 0.78, ky - kr * 0.3, 1.1 * s, t, 1); tetesKeringat(c, kx - kr * 0.7, ky - kr * 0.45, 0.8 * s, t, 2); c.strokeStyle = 'rgba(80,120,220,0.55)'; c.lineWidth = 5 * s; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(kx - 50 * s + i * 32 * s, ky - kr * 0.55); c.lineTo(kx - 50 * s + i * 32 * s, ky - kr * 0.25); c.stroke(); } break; }
        case 'nangis': for (const [ex, ey] of geo.mata || []) { c.beginPath(); c.moveTo(ex, ey + 20 * s); for (let i = 1; i <= 6; i++) c.lineTo(ex + Math.sin(t * 8 + i) * 3 * s, ey + 20 * s + i * 20 * s); c.strokeStyle = '#7fc4ff'; c.lineWidth = 9 * s; c.lineCap = 'round'; c.stroke(); const u = (t * 1.3) % 1; c.beginPath(); c.ellipse(ex, ey + 140 * s + u * 80 * s, 7 * s, 11 * s, 0, 0, TAU); c.fillStyle = '#7fc4ff'; c.fill(); } break;
        case 'malu': for (const m of [-1, 1]) { const bx = kx + m * 85 * s, by = ky + 60 * s; c.beginPath(); c.ellipse(bx, by, 40 * s, 22 * s, 0, 0, TAU); c.fillStyle = 'rgba(255,90,120,0.45)'; c.fill(); c.strokeStyle = 'rgba(220,40,80,0.8)'; c.lineWidth = 4 * s; for (let i = -1; i <= 1; i++) { c.beginPath(); c.moveTo(bx + i * 16 * s - 6 * s, by + 10 * s); c.lineTo(bx + i * 16 * s + 6 * s, by - 10 * s); c.stroke(); } } break;
        case 'kaget': { const d = t - (x.t0 ?? t); if (d >= 0 && d < 1.0) { const q = E_out(d); c.globalAlpha *= 1 - Math.max(0, d - 0.7) / 0.3; for (const [dx, a] of [[-60, -0.25], [0, 0], [60, 0.25]]) { c.save(); c.translate(kx + dx * s * q, atas - 60 * s); c.rotate(a); c.beginPath(); c.roundRect(-9 * s, -60 * s * q, 18 * s, 50 * s * q, 9 * s); c.fillStyle = '#ff4d6d'; c.fill(); out(c, 4 * s); c.beginPath(); c.arc(0, 8 * s, 9 * s * q, 0, TAU); c.fill(); out(c, 4 * s); c.restore(); } } break; }
        case 'lega': { const [mx, my] = geo.mulut || [kx, ky + 100 * s]; const u = (t * 0.6) % 1; c.globalAlpha *= 1 - u; c.beginPath(); c.ellipse(mx + 40 * s + u * 120 * s, my + 10 * s, (30 + u * 50) * s, (14 + u * 16) * s, 0, 0, TAU); c.fillStyle = '#fff'; c.fill(); out(c, 4 * s); break; }
        case 'marah': { c.save(); c.translate(kx + kr * 0.55, ky - kr * 0.6); c.scale(s, s); c.strokeStyle = '#e0304a'; c.lineWidth = 8; c.lineCap = 'round'; for (const [a, b] of [[0, 1], [1, 2], [2, 3], [3, 0]]) { const p = [[-14, -14], [14, -14], [14, 14], [-14, 14]], m2 = [p[a][0] * 0.3 + p[b][0] * 0.3, p[a][1] * 0.3 + p[b][1] * 0.3]; c.beginPath(); c.moveTo(p[a][0] * 1.6, p[a][1] * 1.6); c.quadraticCurveTo(m2[0], m2[1], p[b][0] * 1.6, p[b][1] * 1.6); c.stroke(); } c.restore(); kepul(c, kx - 30 * s, atas - 10 * s, t * 1.4, s, 0.4, 3); break; }
        case 'lemas': { c.strokeStyle = 'rgba(80,80,140,0.6)'; c.lineWidth = 5 * s; for (let i = 0; i < 5; i++) { c.beginPath(); const lx = kx - 70 * s + i * 35 * s; for (let j = 0; j <= 6; j++) c.lineTo(lx + Math.sin(j + t * 2 + i) * 5 * s, atas - 120 * s + j * 16 * s); c.stroke(); } break; }
      } c.restore(); }
  }
  const E_out = d => 1 - Math.pow(1 - clamp(d / 0.15), 3);
  const tandai = id => catat(id);
  return { terapkan, hias, getar, denyut, riak, garisGetar, tetesKeringat, kepul, tandai };
})();
