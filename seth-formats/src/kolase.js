// Format KOLASE: halaman buku catatan. Stiker ditempel cepat, selotip, label sobek dan coretan spidol menyusun daftar.
KT.kolase = (() => {
  const { txt, font, out, INK, jalur, lin } = KT;
  function buku(K, t, o = {}) {                                                          // halaman buku catatan berspiral. Area tempel: y 560-1640, x 150-1040
    K.fillStyle = o.kertas || '#fbf7ec'; K.fillRect(0, 0, 1080, 1920); K.fillStyle = 'rgba(80,140,200,0.28)'; for (let y = 120; y < 1920; y += 68) K.fillRect(0, y, 1080, 3); K.fillStyle = 'rgba(230,80,90,0.4)'; K.fillRect(128, 0, 4, 1920);
    for (let y = 60; y < 1920; y += 104) { K.beginPath(); K.arc(64, y, 22, 0, 7); K.fillStyle = o.meja || '#3a3350'; K.fill(); K.strokeStyle = '#9a9aa8'; K.lineWidth = 9; K.lineCap = 'round'; K.beginPath(); K.moveTo(-10, y - 6); K.quadraticCurveTo(30, y - 30, 66, y - 4); K.stroke(); }
  }
  // tempel(K, x, y, w, h, rot, p, gambar(c)): stiker bertepi putih ditempel (p dari KT.pop); gambar dengan pusat (0,0)
  function tempel(K, x, y, w, h, rot, p, gambar, o = {}) {
    if (p <= 0) return; const q = Math.min(1, p), s = 1 + (1 - q) * 0.7; K.save(); K.translate(x, y); K.rotate(KT.rad(rot + (1 - q) * 14)); K.scale(s * (p > 1 ? p : 1), s * (p > 1 ? p : 1)); K.globalAlpha = Math.min(1, q * 2);
    K.save(); K.translate(8, 12); K.globalAlpha *= 0.2; K.fillStyle = '#000'; K.beginPath(); K.ellipse(0, h * 0.42, w * 0.46, h * 0.1, 0, 0, 7); K.fill(); K.restore(); KT.stiker(K, w, h, gambar, { border: o.tepi ?? 14 }); K.restore();
  }
  function selotip(K, x, y, w, rot, col = '#ffd23f', p = 1) {                             // selotip kertas bermotif
    if (p <= 0) return; const ww = w * Math.min(1, p); K.save(); K.translate(x, y); K.rotate(KT.rad(rot)); K.globalAlpha = 0.82; K.fillStyle = col; K.beginPath(); K.moveTo(-ww / 2, -26); for (let i = 0; i <= 4; i++) K.lineTo(ww / 2 + (i % 2 ? 8 : 0), -26 + i * 13); for (let i = 4; i >= 0; i--) K.lineTo(-ww / 2 - (i % 2 ? 8 : 0), -26 + i * 13); K.closePath(); K.fill();
    K.save(); K.clip(); K.strokeStyle = 'rgba(255,255,255,0.5)'; K.lineWidth = 8; for (let i = -w; i < w; i += 30) { K.beginPath(); K.moveTo(i, 30); K.lineTo(i + 40, -30); K.stroke(); } K.restore(); K.restore();
  }
  function labelSobek(K, s, x, y, rot, p, o = {}) {                                       // potongan kertas sobek bertulisan
    if (p <= 0) return; const size = o.size || 64; font(K, size, {}); const w = K.measureText(s).width + 80, h = size * 1.5, q = Math.min(1, p); K.save(); K.translate(x, y); K.rotate(KT.rad(rot)); K.scale(q, q);
    K.beginPath(); K.moveTo(-w / 2, -h / 2); K.lineTo(w / 2, -h / 2); for (let i = 0; i <= 8; i++) K.lineTo(w / 2 + (hash(i * 3.1) - 0.3) * 16, -h / 2 + h * i / 8); K.lineTo(-w / 2, h / 2); for (let i = 8; i >= 0; i--) K.lineTo(-w / 2 - (hash(i * 5.3) - 0.3) * 16, -h / 2 + h * i / 8); K.closePath();
    K.shadowColor = 'rgba(0,0,0,0.25)'; K.shadowBlur = 10; K.shadowOffsetY = 6; K.fillStyle = o.col || '#2b1b3d'; K.fill(); K.restore(); txt(K, s, x, y + 3, { size, color: o.teks || '#fff', rot, scale: q });
  }
  function spidol(K, s, x, y, size, p, o = {}) {                                          // tulisan spidol muncul dari kiri; o.stabilo = warna sorotan di belakang
    if (p <= 0) return; font(K, size, { weight: 800 }); const w = K.measureText(s).width, x0 = o.align === 'center' ? x - w / 2 : x; K.save(); K.translate(x0, y); K.rotate(KT.rad(o.rot || 0));
    if (o.stabilo) { K.fillStyle = o.stabilo; K.globalAlpha = 0.6; K.beginPath(); K.roundRect(-8, -size * 0.34, (w + 16) * clamp(p * 1.3), size * 0.74, 8); K.fill(); K.globalAlpha = 1; }
    K.beginPath(); K.rect(-10, -size, (w + 20) * clamp(p), size * 2); K.clip(); txt(K, s, 0, 0, { size, weight: 800, align: 'left', color: o.col || INK }); K.restore();
  }
  function nomor(K, n, x, y, p, col = '#ff3b5c') { if (p <= 0) return; K.save(); K.translate(x, y); K.scale(p, p); K.rotate(-0.1); K.beginPath(); K.arc(0, 0, 52, 0, 7); K.fillStyle = col; K.fill(); out(K, 8); K.restore(); txt(K, String(n), x, y + 3, { size: 64, color: '#fff', scale: p }); }
  function centang(K, x, y, p, col = '#2bb37a') { if (p <= 0) return; K.save(); K.strokeStyle = col; K.lineWidth = 16; K.lineCap = 'round'; K.lineJoin = 'round'; jalur(K, [[x - 30, y], [x - 6, y + 26], [x + 40, y - 34]], p); K.stroke(); K.restore(); }
  function panah(K, x0, y0, x1, y1, p, o = {}) {                                          // panah coretan melengkung
    if (p <= 0) return; const b = o.lengkung ?? 0.25, mx = (x0 + x1) / 2 - (y1 - y0) * b, my = (y0 + y1) / 2 + (x1 - x0) * b, pts = Array.from({ length: 17 }, (_, i) => { const u = i / 16; return [(1 - u) * (1 - u) * x0 + 2 * u * (1 - u) * mx + u * u * x1, (1 - u) * (1 - u) * y0 + 2 * u * (1 - u) * my + u * u * y1]; });
    K.save(); K.strokeStyle = o.col || INK; K.lineWidth = 8; K.lineCap = 'round'; K.lineJoin = 'round'; const tip = jalur(K, pts, p); K.stroke(); if (p > 0.9) { const a = tip[2]; K.beginPath(); K.moveTo(tip[0] - Math.cos(a - 0.5) * 30, tip[1] - Math.sin(a - 0.5) * 30); K.lineTo(tip[0], tip[1]); K.lineTo(tip[0] - Math.cos(a + 0.5) * 30, tip[1] - Math.sin(a + 0.5) * 30); K.stroke(); } K.restore();
  }
  return { buku, tempel, selotip, labelSobek, spidol, nomor, centang, panah };
})();
