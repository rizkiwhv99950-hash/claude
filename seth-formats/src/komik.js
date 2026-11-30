// Format KOMIK: halaman komik. Panel muncul satu per satu dengan garis tebal, raster titik, kata aksi dan kotak narasi.
KT.komik = (() => {
  const { INK, out, txt, font, lines, pop } = KT;
  function halaman(K, t, col = '#f6efe0') {                                              // kertas komik. Area panel: y 560-1720
    K.fillStyle = col; K.fillRect(0, 0, 1080, 1920); K.fillStyle = 'rgba(43,27,61,0.05)'; for (let j = 0; j < 107; j++) for (let i = 0; i < 61; i++) { K.beginPath(); K.arc(i * 18 + (j % 2) * 9, j * 18, 2, 0, 7); K.fill(); }
  }
  function titik(c, x, y, w, h, col, o = {}) {                                           // raster titik bergradasi (besar di bawah / atas)
    const g = o.gap || 22; c.fillStyle = col; for (let j = 0; j * g < h; j++) for (let i = 0; i * g < w + g; i++) { const u = o.balik ? 1 - j * g / h : j * g / h, r = (o.r || 9) * u; if (r < 0.6) continue; c.beginPath(); c.arc(x + i * g + (j % 2) * g / 2, y + j * g, r, 0, 7); c.fill(); }
  }
  function garisCepat(c, cx, cy, R, col, t = 0, n = 34) {                                // garis kecepatan memusat
    c.fillStyle = col; for (let i = 0; i < n; i++) { const a = i / n * TAU + hash(i) * 0.1, w = 0.02 + hash(i * 3.3) * 0.035, r0 = R * (0.28 + hash(i * 7 + Math.floor(t * 8)) * 0.2); c.beginPath(); c.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); c.lineTo(cx + Math.cos(a - w) * R * 1.6, cy + Math.sin(a - w) * R * 1.6); c.lineTo(cx + Math.cos(a + w) * R * 1.6, cy + Math.sin(a + w) * R * 1.6); c.fill(); }
  }
  // panel(K, x, y, w, h, p, gambar(c, w, h), {bg, rot}): panel membentur masuk (p dari KT.pop). gambar: koordinat panel, 0,0 = kiri atas
  function panel(K, x, y, w, h, p, gambar, o = {}) {
    if (p <= 0) return; K.save(); K.translate(x + w / 2, y + h / 2); K.rotate(KT.rad((o.rot || 0) + (1 - Math.min(1, p)) * 8)); K.scale(p, p); K.translate(-w / 2, -h / 2);
    K.fillStyle = 'rgba(43,27,61,0.9)'; K.fillRect(12, 14, w, h); K.save(); K.beginPath(); K.rect(0, 0, w, h); K.clip(); K.fillStyle = o.bg || '#fff'; K.fillRect(0, 0, w, h); gambar(K, w, h); K.restore();
    K.strokeStyle = INK; K.lineWidth = 12; K.lineJoin = 'miter'; K.strokeRect(0, 0, w, h); K.restore();
  }
  // dor(K, s, x, y, p, {col, teks, size, rot, duri}): kata aksi dalam ledakan bergerigi
  function dor(K, s, x, y, p, o = {}) {
    if (p <= 0) return; const size = o.size || 110, n = o.duri || 14; font(K, size, {}); const R = K.measureText(s).width * 0.62 + 40;
    K.save(); K.translate(x, y); K.rotate(KT.rad(o.rot ?? -8)); K.scale(p, p);
    K.beginPath(); for (let i = 0; i < n * 2; i++) { const a = i / (n * 2) * TAU, r = i % 2 ? R * 0.72 : R * (1 + hash(i) * 0.18); K.lineTo(Math.cos(a) * r, Math.sin(a) * r * 0.7); } K.closePath(); K.fillStyle = o.col || '#ffd23f'; K.fill(); out(K, 11);
    K.restore(); txt(K, s, x, y + 4, { size, color: o.teks || '#ff3b5c', stroke: INK, lw: 16, rot: o.rot ?? -8, scale: p });
  }
  function narasi(K, s, x, y, w, p, o = {}) {                                            // kotak narasi (x, y = kiri atas)
    if (p <= 0) return; const size = o.size || 40; font(K, size, { weight: 800 }); const L = lines(K, s, w - 40), h = L.length * size * 1.25 + 28;
    K.save(); K.translate(x, y); K.scale(Math.min(1, p), 1); K.fillStyle = o.col || '#ffe14d'; K.fillRect(0, 0, w, h); K.strokeStyle = INK; K.lineWidth = 7; K.strokeRect(0, 0, w, h); K.restore();
    if (p > 0.7) L.forEach((l, i) => txt(K, l, x + 20, y + 14 + size * 0.62 + i * size * 1.25, { size, weight: 800, align: 'left' }));
  }
  function pikir(K, s, x, y, p, o = {}) {                                                // balon pikiran berawan
    if (p <= 0) return; const size = o.size || 46; font(K, size, {}); const w = K.measureText(s).width / 2 + 50, d = o.dir || 1;
    K.save(); K.translate(x, y); K.scale(p, p); const B = [[-w * 0.6, 0, 52], [-w * 0.2, -22, 62], [w * 0.25, -20, 60], [w * 0.62, 0, 50], [0, 20, 58], [-w * 0.35, 24, 46], [w * 0.38, 24, 46]];
    for (const pass of [1, 0]) { K.beginPath(); for (const [bx, by, br] of B) { K.moveTo(bx + br + pass * 9, by); K.arc(bx, by, br + pass * 9, 0, 7); } K.fillStyle = pass ? INK : '#fff'; K.fill(); }
    for (const [dx, dy, r] of [[d * w * 0.4, 86, 18], [d * w * 0.55, 124, 11]]) { K.beginPath(); K.arc(dx, dy, r, 0, 7); K.fillStyle = '#fff'; K.fill(); out(K, 7); } K.restore();
    txt(K, s, x, y + 2, { size, scale: p });
  }
  return { halaman, titik, garisCepat, panel, dor, narasi, pikir };
})();
