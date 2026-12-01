// Format CAT AIR: kertas cat air. Warna merembes membentuk gambar, garis tinta tipis menyusul, tulisan muncul seperti tinta basah.
KT.catair = (() => {
  const { jalur, font, txt } = KT, TINTA = '#2a2433';
  function kertas(K, t, col = '#f7f1e3') {                                               // kertas bertekstur. Area lukis: y 560-1600
    K.fillStyle = col; K.fillRect(0, 0, 1080, 1920); for (let i = 0; i < 70; i++) { K.fillStyle = `rgba(150,120,80,${0.012 + hash(i * 3.3) * 0.022})`; K.beginPath(); K.ellipse(hash(i) * 1080, hash(i * 5.1) * 1920, 60 + hash(i * 7) * 200, 30 + hash(i * 2) * 120, hash(i * 9) * 3, 0, 7); K.fill(); }
    K.fillStyle = 'rgba(120,100,70,0.05)'; for (let i = 0; i < 1400; i++) K.fillRect(hash(i * 1.7) * 1080, hash(i * 9.1) * 1920, 2, 2);
  }
  const gumpal = (K, x, y, r, seed, amp = 0.16, n = 36) => { K.beginPath(); for (let i = 0; i <= n; i++) { const a = i / n * TAU, rr = r * (1 + amp * Math.sin(a * 3 + seed) + amp * 0.7 * Math.sin(a * 7 + seed * 2.3) + amp * 0.4 * Math.sin(a * 11 + seed * 4)); K.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } K.closePath(); };
  // noda(K, x, y, r, col, p, seed, {sy, a}): noda cat air yang merembes keluar (p 0 → 1); tepi lebih gelap
  function noda(K, x, y, r, col, p, seed = 1, o = {}) {
    if (p <= 0) return; const q = E.outCubic(clamp(p)); K.save(); K.globalCompositeOperation = 'multiply'; K.translate(x, y); K.scale(1, o.sy || 1); K.fillStyle = col;
    for (let k = 0; k < 5; k++) { K.globalAlpha = (o.a || 0.16) * (0.6 + 0.4 * clamp(p * 1.5)); gumpal(K, (hash(seed * 3 + k) - 0.5) * r * 0.3, (hash(seed * 7 + k) - 0.5) * r * 0.3, r * q * (0.62 + k * 0.095), seed + k * 1.7); K.fill(); }
    K.globalAlpha = 0.2; K.strokeStyle = col; K.lineWidth = 5; gumpal(K, 0, 0, r * q * 1.0, seed + 6.8); K.stroke(); K.restore();
  }
  // sapuan(K, x0, y0, x1, y1, w, col, p, seed): sapuan kuas bertahap dengan tepi tak rata
  function sapuan(K, x0, y0, x1, y1, w, col, p, seed = 1) {
    if (p <= 0) return; const n = Math.max(6, Math.round(Math.hypot(x1 - x0, y1 - y0) / (w * 0.35))), a = Math.atan2(y1 - y0, x1 - x0); K.save(); K.globalCompositeOperation = 'multiply'; K.fillStyle = col;
    for (let i = 0; i <= n * clamp(p); i++) { const u = i / n; K.globalAlpha = 0.13 + 0.05 * hash(seed + i); K.beginPath(); K.ellipse(lerp(x0, x1, u) + (hash(seed * 3 + i) - 0.5) * w * 0.12, lerp(y0, y1, u) + (hash(seed * 5 + i) - 0.5) * w * 0.12, w * (0.5 + 0.12 * hash(seed * 7 + i)) * (1 - u * 0.25), w * (0.38 + 0.1 * hash(seed + i * 3)), a, 0, 7); K.fill(); }
    K.restore();
  }
  function tinta(K, pts, p, o = {}) { if (p <= 0) return; K.save(); K.strokeStyle = o.col || TINTA; K.lineCap = 'round'; K.lineJoin = 'round'; K.lineWidth = o.lw || 4; K.globalAlpha = 0.85; jalur(K, pts, p); K.stroke(); K.globalAlpha = 0.3; K.lineWidth = (o.lw || 4) * 2.2; jalur(K, pts, p * 0.6); K.stroke(); K.restore(); }   // garis tinta tipis
  function percik(K, x, y, col, p, seed = 1, n = 14, R = 160) { if (p <= 0) return; K.save(); K.globalCompositeOperation = 'multiply'; K.fillStyle = col; for (let i = 0; i < n * clamp(p); i++) { const a = hash(seed + i * 2.3) * TAU, d = Math.pow(hash(seed * 3 + i), 0.6) * R; K.globalAlpha = 0.3 + 0.3 * hash(i); K.beginPath(); K.arc(x + Math.cos(a) * d, y + Math.sin(a) * d, 3 + hash(seed * 5 + i) * 10, 0, 7); K.fill(); } K.restore(); }
  function tulis(K, s, x, y, size, p, o = {}) {                                          // tulisan tinta muncul perlahan, sedikit merembes
    if (p <= 0) return; const st = { size, font: 'Playfair Display', weight: o.weight || 600, italic: o.italic !== false, color: o.col || TINTA, align: o.align || 'center' };
    K.save(); K.globalAlpha = clamp(p) * 0.25; K.filter = `blur(${(6 * (1 - clamp(p)) + 3).toFixed(1)}px)`; txt(K, s, x, y, st); K.filter = 'none'; K.globalAlpha = clamp(p); txt(K, s, x, y, st); K.restore();
  }
  // sosok(K, x, y, s, col, p, {payung, tunduk}): siluet orang dari sapuan cat (kaki di x, y), tanpa garis tepi
  function sosok(K, x, y, s, col, p, o = {}) {
    if (p <= 0) return; noda(K, x + (o.tunduk ? 14 * s : 0), y - 330 * s, 62 * s, col, p, 3 + x, { a: 0.2 }); noda(K, x, y - 150 * s, 120 * s, col, p, 5 + x, { sy: 1.5, a: 0.18 }); sapuan(K, x - 30 * s, y - 60 * s, x - 36 * s, y, 40 * s, col, p, 7); sapuan(K, x + 30 * s, y - 60 * s, x + 36 * s, y, 40 * s, col, p, 9);
    if (o.payung) { const py = y - 470 * s; K.save(); K.globalCompositeOperation = 'multiply'; K.globalAlpha = 0.55 * clamp(p); K.fillStyle = o.payung; K.beginPath(); K.arc(x + 40 * s, py + 40 * s, 190 * s, Math.PI, 0); K.closePath(); K.fill(); K.restore(); tinta(K, [[x + 40 * s, py + 40 * s], [x + 40 * s, y - 200 * s]], p, { lw: 5 }); }
  }
  function hujan(K, t, col = '#5b7fa6', n = 60, y0 = 560, y1 = 1500) { K.save(); K.strokeStyle = col; K.lineCap = 'round'; for (let i = 0; i < n; i++) { const x = hash(i * 3.1) * 1160 - 40, sp = 700 + hash(i) * 500, y = y0 + ((hash(i * 7.7) * (y1 - y0) + t * sp) % (y1 - y0)); K.globalAlpha = 0.18 + 0.25 * hash(i * 5); K.lineWidth = 3 + hash(i * 2) * 3; K.beginPath(); K.moveTo(x, y); K.lineTo(x - 14, y + 46 + hash(i * 9) * 40); K.stroke(); } K.restore(); }
  return { TINTA, kertas, noda, sapuan, tinta, percik, tulis, sosok, hujan };
})();
