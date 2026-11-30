// Format ANALOGI: layar dibagi dua. Hal yang rumit di atas, padanan sehari-hari di bawah, bergerak serempak dengan tanda "=".
KT.analogi = (() => {
  const { txt, out, INK, lin, pop, ease } = KT, ATAS = { x: 40, y: 540, w: 1000, h: 540 }, BAWAH = { x: 40, y: 1120, w: 1000, h: 540 };
  // belah(K, t, atas, bawah, {p}): dua panel. atas/bawah = {col, label, labelCol, gambar(c, w, h, t), t0}. gambar di koordinat panel (0,0 kiri atas)
  function belah(K, t, atas, bawah, o = {}) {
    K.fillStyle = o.latar || '#2b1b3d'; K.fillRect(0, 0, 1080, 1920);
    [[ATAS, atas, -1], [BAWAH, bawah, 1]].forEach(([R, d, arah]) => { const p = ease(t, d.t0 ?? 0, 0.45); if (p <= 0) return; K.save(); K.translate(arah * (1 - p) * 1100, 0);
      K.save(); K.beginPath(); K.roundRect(R.x, R.y, R.w, R.h, 36); K.clip(); K.fillStyle = d.col || '#fff'; K.fillRect(R.x, R.y, R.w, R.h); K.translate(R.x, R.y); d.gambar(K, R.w, R.h, t); K.restore();
      K.beginPath(); K.roundRect(R.x, R.y, R.w, R.h, 36); out(K, 10, '#fff'); if (d.label) KT.label(K, d.label, R.x + 40 + 0, R.y + 4, { fill: d.labelCol || '#ffe14d', size: 40, lw: 0, r: 14, pad: 50 }); K.restore(); });
  }
  function labelKiri(K, s, R, col = '#ffe14d') { KT.font(K, 40, {}); const w = K.measureText(s).width + 50; K.beginPath(); K.roundRect(R.x + 30, R.y - 26, w, 60, 14); K.fillStyle = col; K.fill(); txt(K, s, R.x + 30 + w / 2, R.y + 6, { size: 40 }); }
  function sama(K, s, p, o = {}) {                                                          // lencana di tengah antara dua panel ("=", "SEPERTI")
    if (p <= 0) return; const big = s.length <= 2; K.save(); K.translate(540, 1100); K.scale(p, p); K.rotate(KT.rad(o.rot ?? -4)); K.beginPath(); if (big) K.arc(0, 0, 74, 0, 7); else K.roundRect(-150, -52, 300, 104, 52); K.fillStyle = o.col || '#ff3b5c'; K.fill(); out(K, 9, '#fff'); K.restore();
    txt(K, s, 540, 1100 + (big ? -4 : 3), { size: big ? 110 : 52, color: '#fff', scale: p, rot: o.rot ?? -4 });
  }
  function tautan(K, x0, y0, x1, y1, p, col = '#fff') {                                     // garis putus-putus penghubung dua hal yang sepadan (koordinat layar)
    if (p <= 0) return; K.save(); K.strokeStyle = col; K.lineWidth = 8; K.lineCap = 'round'; K.setLineDash([4, 22]); K.beginPath(); K.moveTo(x0, y0); K.lineTo(lerp(x0, x1, clamp(p)), lerp(y0, y1, clamp(p))); K.stroke(); K.setLineDash([]); for (const [x, y, on] of [[x0, y0, true], [x1, y1, p >= 1]]) if (on) { K.beginPath(); K.arc(x, y, 14, 0, 7); K.fillStyle = col; K.fill(); out(K, 6); } K.restore();
  }
  function meter(c, x, y, w, nilai, o = {}) {                                               // batang ukur di dalam panel: label di atas, nilai 0-1
    c.beginPath(); c.roundRect(x, y, w, 44, 22); c.fillStyle = 'rgba(43,27,61,0.15)'; c.fill(); if (nilai > 0.01) { c.beginPath(); c.roundRect(x, y, Math.max(44, w * clamp(nilai)), 44, 22); c.fillStyle = o.col || '#2bb37a'; c.fill(); } c.beginPath(); c.roundRect(x, y, w, 44, 22); out(c, 7);
    if (o.label) txt(c, o.label, x, y - 30, { size: 34, align: 'left' }); if (o.nilai) txt(c, o.nilai, x + w, y - 30, { size: 38, align: 'right', color: o.col || INK });
  }
  return { ATAS, BAWAH, belah, labelKiri, sama, tautan, meter };
})();
