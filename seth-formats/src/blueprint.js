// Format BLUEPRINT: kertas cetak biru. Sistem digambar garis putih demi garis: tangki, pipa, katup, garis ukuran.
KT.blueprint = (() => {
  const { txt, jalur, lin } = KT, GARIS = '#eaf2ff', MONO = { font: 'IBM Plex Mono', weight: 600 };
  const pena = (K, lw = 5, a = 1) => { K.strokeStyle = GARIS; K.fillStyle = GARIS; K.lineWidth = lw; K.lineCap = 'round'; K.lineJoin = 'round'; K.globalAlpha = a; };
  function kertas(K, t, o = {}) {                                                        // kertas biru bergaris kisi + bingkai. Area isi: y 560-1500
    const g = K.createLinearGradient(0, 0, 1080, 1920); g.addColorStop(0, '#2458a8'); g.addColorStop(1, '#173f84'); K.fillStyle = g; K.fillRect(0, 0, 1080, 1920);
    K.strokeStyle = GARIS; for (let x = 0; x <= 1080; x += 40) { K.globalAlpha = x % 200 === 0 ? 0.2 : 0.08; K.lineWidth = 2; K.beginPath(); K.moveTo(x, 0); K.lineTo(x, 1920); K.stroke(); }
    for (let y = 0; y <= 1920; y += 40) { K.globalAlpha = y % 200 === 0 ? 0.2 : 0.08; K.beginPath(); K.moveTo(0, y); K.lineTo(1080, y); K.stroke(); }
    K.globalAlpha = 0.8; K.lineWidth = 5; K.strokeRect(34, 34, 1012, 1852); K.lineWidth = 2; K.strokeRect(48, 48, 984, 1824); K.globalAlpha = 0.05; K.fillStyle = '#000'; K.fillRect(0, 955, 1080, 10); K.fillRect(535, 0, 10, 1920); K.globalAlpha = 1;
  }
  function garis(K, pts, p, o = {}) { if (p <= 0) return [pts[0][0], pts[0][1], 0]; K.save(); pena(K, o.lw || 5, o.a ?? 1); if (o.putus) K.setLineDash([16, 12]); const tip = jalur(K, pts, p); K.stroke(); K.restore(); return tip; }
  function kotak(K, x, y, w, h, p, o = {}) {                                             // kotak digambar bertahap; o.label, o.arsir
    garis(K, [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]], p, o);
    if (o.label && p > 0.7) txt(K, o.label, x + w / 2, y + (o.labelY ?? h / 2), Object.assign({ size: o.size || 38, color: GARIS, alpha: lin(p, 0.7, 0.3), maxW: w - 16 }, MONO));
  }
  // tangki(K, x, y, w, h, p, isi, {label, sub}): tangki dengan permukaan cairan diarsir. (x, y) = kiri atas. isi 0-1
  function tangki(K, x, y, w, h, p, isi = 0, o = {}) {
    garis(K, [[x, y], [x, y + h], [x + w, y + h], [x + w, y]], p, { lw: 6 }); if (p <= 0) return;
    const lv = h * clamp(isi); if (lv > 3) { K.save(); K.beginPath(); K.rect(x + 3, y + h - lv, w - 6, lv - 3); K.clip(); pena(K, 3, 0.55); for (let i = -h; i < w; i += 18) { K.beginPath(); K.moveTo(x + i, y + h); K.lineTo(x + i + h, y); K.stroke(); } K.restore();
      K.save(); pena(K, 4); K.beginPath(); for (let i = 0; i <= w; i += 8) K.lineTo(x + i, y + h - lv + Math.sin(i * 0.06 + o.fase || 0) * 4); K.stroke(); K.restore(); }
    if ((o.label || o.sub) && p > 0.6) { txt(K, o.label || '', x + w / 2, y - 40, Object.assign({ size: o.size || 40, color: GARIS, alpha: lin(p, 0.6, 0.4) }, MONO)); if (o.sub) txt(K, o.sub, x + w / 2, y + h + 44, Object.assign({ size: 34, color: GARIS, alpha: lin(p, 0.6, 0.4) }, MONO)); }
  }
  // pipa(K, pts, p, {alir: t}): pipa berongga; titik aliran bergerak bila o.alir diberi waktu
  function pipa(K, pts, p, o = {}) {
    if (p <= 0) return; K.save(); K.lineCap = 'butt'; K.lineJoin = 'miter'; K.strokeStyle = GARIS; K.lineWidth = 30; jalur(K, pts, p); K.stroke(); K.strokeStyle = '#1d4c97'; K.lineWidth = 20; jalur(K, pts, p); K.stroke();
    if (o.alir != null && p >= 1) { let tot = 0; for (let i = 1; i < pts.length; i++) tot += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); pena(K, 1); for (let d = (o.alir * 160) % 46; d < tot; d += 46) { const tip = jalur(K, pts, d / tot); K.beginPath(); K.arc(tip[0], tip[1], 6, 0, 7); K.fill(); } }
    K.restore();
  }
  function katup(K, x, y, p, o = {}) {                                                   // simbol katup (dasi kupu-kupu) + label
    if (p <= 0) return; K.save(); K.translate(x, y); K.scale(clamp(p), clamp(p)); pena(K, 5); K.fillStyle = '#1d4c97'; K.beginPath(); K.moveTo(-34, -24); K.lineTo(34, 24); K.lineTo(34, -24); K.lineTo(-34, 24); K.closePath(); K.fill(); K.stroke();
    K.beginPath(); K.moveTo(0, 0); K.lineTo(0, -46); K.moveTo(-22, -46); K.lineTo(22, -46); K.stroke(); K.restore(); if (o.label) txt(K, o.label, x + (o.dx ?? 0), y + (o.dy ?? 62), Object.assign({ size: 30, color: GARIS, alpha: clamp(p) }, MONO));
  }
  function dimensi(K, x0, y0, x1, y1, label, p, o = {}) {                                // garis ukuran dengan panah dan teks
    if (p <= 0) return; const a = Math.atan2(y1 - y0, x1 - x0), q = clamp(p), mx = (x0 + x1) / 2, my = (y0 + y1) / 2, ex = lerp(mx, x1, q), ey = lerp(my, y1, q), sx = lerp(mx, x0, q), sy = lerp(my, y0, q);
    K.save(); pena(K, 3); K.beginPath(); K.moveTo(sx, sy); K.lineTo(ex, ey); K.stroke();
    for (const [px, py, d] of [[sx, sy, 0], [ex, ey, Math.PI]]) { K.beginPath(); K.moveTo(px + Math.cos(a + d + 0.4) * 22, py + Math.sin(a + d + 0.4) * 22); K.lineTo(px, py); K.lineTo(px + Math.cos(a + d - 0.4) * 22, py + Math.sin(a + d - 0.4) * 22); K.stroke(); K.beginPath(); K.moveTo(px - Math.sin(a) * 18, py + Math.cos(a) * 18); K.lineTo(px + Math.sin(a) * 18, py - Math.cos(a) * 18); K.stroke(); }
    K.restore(); const off = o.off ?? 34; txt(K, label, mx + Math.sin(a) * off, my - Math.cos(a) * off, Object.assign({ size: o.size || 36, color: GARIS, alpha: q }, MONO));
  }
  function catatan(K, s, x, y, tx, ty, p, o = {}) {                                      // catatan dengan garis penunjuk ke (tx, ty)
    if (p <= 0) return; garis(K, [[tx, ty], [x, y + 26], [x + (o.kiri ? -200 : 200), y + 26]], p, { lw: 3 }); K.save(); pena(K, 1); K.beginPath(); K.arc(tx, ty, 7, 0, 7); K.fill(); K.restore();
    txt(K, s, x + (o.kiri ? -100 : 100), y, Object.assign({ size: o.size || 30, color: GARIS, alpha: lin(p, 0.5, 0.5) }, MONO));
  }
  function blokJudul(K, o = {}) {                                                        // blok judul kanan bawah
    const x = 560, y = 1700; K.save(); pena(K, 3, 0.85); K.strokeRect(x, y, 472, 172); K.beginPath(); K.moveTo(x, y + 86); K.lineTo(x + 472, y + 86); K.moveTo(x + 300, y + 86); K.lineTo(x + 300, y + 172); K.stroke(); K.restore();
    txt(K, o.judul || '', x + 236, y + 44, Object.assign({ size: 38, color: GARIS, maxW: 440 }, MONO)); txt(K, o.skala || '', x + 150, y + 130, Object.assign({ size: 28, color: GARIS, maxW: 280 }, MONO)); txt(K, o.no || '', x + 386, y + 130, Object.assign({ size: 28, color: GARIS }, MONO));
  }
  const orang = (K, x, y, s, t, o = {}) => KT.stik(K, x, y, s, t, Object.assign({ col: GARIS, lw: 6 }, o));
  return { GARIS, kertas, garis, kotak, tangki, pipa, katup, dimensi, catatan, blokJudul, orang };
})();
