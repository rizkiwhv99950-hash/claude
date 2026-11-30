// Format BELAH: potongan melintang. Benda dibelah oleh garis potong, bagian dalamnya terlihat dan diberi penunjuk bernomor.
KT.belah = (() => {
  const { txt, font, out, INK, lin } = KT;
  function latar(K, t, o = {}) {                                                          // latar teknis lembut. Area benda: y 560-1560
    const g = K.createLinearGradient(0, 0, 0, 1920); g.addColorStop(0, o.a || '#eef3f8'); g.addColorStop(1, o.b || '#d5e0ea'); K.fillStyle = g; K.fillRect(0, 0, 1080, 1920);
    K.strokeStyle = 'rgba(60,90,130,0.1)'; K.lineWidth = 2; for (let x = 0; x <= 1080; x += 60) { K.beginPath(); K.moveTo(x, 0); K.lineTo(x, 1920); K.stroke(); } for (let y = 0; y <= 1920; y += 60) { K.beginPath(); K.moveTo(0, y); K.lineTo(1080, y); K.stroke(); }
  }
  // belah(K, p, luar(c), dalam(c), {arah, a, b, x0, x1}): gambar luar, lalu bagian dalam terbuka mengikuti garis potong.
  // arah 'atas': terbuka dari y = a turun ke b. arah 'kanan': dari x = a ke kiri sampai b. p 0 → 1
  function belah(K, p, luar, dalam, o = {}) {
    luar(K); if (p <= 0) return; const arah = o.arah || 'atas', a = o.a ?? 600, b = o.b ?? 1300, v = lerp(a, b, E.inOutCubic(clamp(p)));
    K.save(); K.beginPath(); if (arah === 'atas') K.rect(0, 0, 1080, v); else K.rect(v, 0, 1080 - v, 1920); K.clip(); dalam(K); K.restore();
    if (p < 1) { K.save(); K.strokeStyle = '#e8203f'; K.lineWidth = 6; K.setLineDash([22, 14]); K.beginPath(); if (arah === 'atas') { K.moveTo(o.x0 ?? 60, v); K.lineTo(o.x1 ?? 1020, v); } else { K.moveTo(v, o.x0 ?? 500); K.lineTo(v, o.x1 ?? 1600); } K.stroke(); K.setLineDash([]);
      const [mx, my] = arah === 'atas' ? [o.x0 ?? 60, v] : [v, o.x0 ?? 500]; K.fillStyle = '#e8203f'; K.beginPath(); K.arc(mx, my, 16, 0, 7); K.fill(); K.restore(); }
  }
  function arsir(c, x, y, w, h, col = 'rgba(43,27,61,0.35)', gap = 16) { c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.strokeStyle = col; c.lineWidth = 4; for (let i = -h; i < w; i += gap) { c.beginPath(); c.moveTo(x + i, y + h); c.lineTo(x + i + h, y); c.stroke(); } c.restore(); }   // arsir bidang potong
  // penunjuk(K, s, x, y, tx, ty, p, {nomor, sub, col, kiri}): label dengan garis siku ke titik (tx, ty)
  function penunjuk(K, s, x, y, tx, ty, p, o = {}) {
    if (p <= 0) return; const col = o.col || INK, q = clamp(p / 0.6), ex = x;
    K.save(); K.strokeStyle = col; K.lineWidth = 6; K.lineCap = 'round'; K.lineJoin = 'round'; KT.jalur(K, [[tx, ty], [ex, ty], [ex, y]], q); K.stroke(); K.beginPath(); K.arc(tx, ty, 12, 0, 7); K.fillStyle = '#fff'; K.fill(); K.stroke(); K.restore();
    if (p < 0.5) return; const a = lin(p, 0.5, 0.5), size = o.size || 46; font(K, size, {}); const w = K.measureText(s).width + (o.nomor != null ? 110 : 50), h = size * 1.5 + (o.sub ? 44 : 0), bx = clamp(x - w / 2, 24, 1056 - w);
    K.save(); K.globalAlpha = a; K.beginPath(); K.roundRect(bx, y - h / 2, w, h, 18); K.fillStyle = '#fff'; K.fill(); out(K, 7, col);
    if (o.nomor != null) { K.beginPath(); K.arc(bx + 42, y - (o.sub ? 20 : 0), 28, 0, 7); K.fillStyle = col; K.fill(); txt(K, String(o.nomor), bx + 42, y - (o.sub ? 20 : 0) + 2, { size: 36, color: '#fff' }); }
    txt(K, s, bx + (o.nomor != null ? 84 : 25), y - (o.sub ? 20 : 0) + 3, { size, align: 'left', color: col }); if (o.sub) txt(K, o.sub, bx + 25, y + 34, { size: 32, weight: 700, align: 'left', color: '#6a6078' }); K.restore();
  }
  // lapis(K, x, y, r, daftar, p, {sudut}): bola berlapis dengan seperempat terbuka; daftar = [{col, f}] dari luar ke dalam (f = pecahan jari-jari)
  function lapis(K, x, y, r, daftar, p, o = {}) {
    K.beginPath(); K.arc(x, y, r, 0, 7); K.fillStyle = daftar[0].col; K.fill(); out(K); if (p <= 0) return; const a0 = o.sudut ?? -Math.PI / 2, a1 = a0 + Math.PI / 2 * clamp(p);
    daftar.forEach((d, i) => { K.beginPath(); K.moveTo(x, y); K.arc(x, y, r * d.f, a0, a1); K.closePath(); K.fillStyle = i === 0 ? KT.balok ? d.col : d.col : d.col; K.fill(); K.strokeStyle = INK; K.lineWidth = 6; K.stroke(); });
    K.save(); K.beginPath(); K.moveTo(x, y); K.arc(x, y, r, a0, a1); K.closePath(); K.clip(); K.fillStyle = 'rgba(0,0,0,0.08)'; K.fillRect(x - r, y - r, r * 2, r * 2); K.restore();
  }
  return { latar, belah, arsir, penunjuk, lapis };
})();
