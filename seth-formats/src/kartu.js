// Format KARTU: kartu koleksi di meja beludru. Tiap tokoh atau konsep jadi kartu dengan angka kekuatan, lalu diadu.
KT.kartu = (() => {
  const { txt, out, INK, font } = KT;
  function meja(K, t, col = '#1d5c52') {                                                 // meja beludru dengan sorot lampu. Area kartu: y 560-1560
    K.fillStyle = col; K.fillRect(0, 0, 1080, 1920); K.fillStyle = 'rgba(0,0,0,0.06)'; for (let i = 0; i < 900; i++) K.fillRect(hash(i * 1.3) * 1080, hash(i * 7.7) * 1920, 3, 3);
    const g = K.createRadialGradient(540, 1000, 150, 540, 1000, 1100); g.addColorStop(0, 'rgba(255,240,200,0.2)'); g.addColorStop(1, 'rgba(0,0,0,0.55)'); K.fillStyle = g; K.fillRect(0, 0, 1080, 1920);
  }
  // kartu(K, x, y, w, p, o): kartu berpusat di (x, y), tinggi 1.45 w. p dari KT.pop.
  // o: warna, nama, tipe (huruf lencana), level, gambar(c) (pusat 0,0 di jendela gambar), bg, stat [[label, nilai 0-100]], pStat 0-1, kutipan, rot, balik 0-1 (0 punggung, 1 muka), kilau t, redup 0-1
  function kartu(K, x, y, w, p, o = {}) {
    if (p <= 0) return; const h = w * 1.45, u = w / 440, b = o.balik ?? 1, fx = Math.cos((1 - b) * Math.PI), col = o.warna || '#4c7dff';
    K.save(); K.translate(x, y); K.rotate(KT.rad(o.rot || 0)); K.scale(p * Math.max(0.02, Math.abs(fx)), p); K.scale(u, u);
    K.shadowColor = 'rgba(0,0,0,0.45)'; K.shadowBlur = 30; K.shadowOffsetY = 14; K.beginPath(); K.roundRect(-220, -319, 440, 638, 30); K.fillStyle = col; K.fill(); K.shadowColor = 'transparent'; out(K, 9);
    if (fx < 0) { K.save(); K.beginPath(); K.roundRect(-196, -295, 392, 590, 18); K.clip(); K.fillStyle = 'rgba(0,0,0,0.25)'; K.fillRect(-220, -320, 440, 640); K.strokeStyle = 'rgba(255,255,255,0.35)'; K.lineWidth = 6; for (let i = -12; i < 12; i++) { K.beginPath(); K.moveTo(i * 60, -320); K.lineTo(i * 60 + 640, 320); K.moveTo(i * 60, 320); K.lineTo(i * 60 + 640, -320); K.stroke(); } K.restore(); KT.heartPath(K, 0); K.restore(); return; }
    K.beginPath(); K.roundRect(-196, -295, 392, 590, 18); K.fillStyle = '#fff8e8'; K.fill(); out(K, 6);
    K.beginPath(); K.roundRect(-196, -295, 392, 76, [18, 18, 0, 0]); K.fillStyle = col; K.fill(); txt(K, o.nama || '', -176, -255, { size: 44, color: '#fff', align: 'left', maxW: 270 });
    if (o.tipe) { K.beginPath(); K.arc(150, -257, 30, 0, 7); K.fillStyle = '#fff'; K.fill(); out(K, 5); txt(K, o.tipe, 150, -255, { size: 34, color: col }); }
    K.save(); K.beginPath(); K.roundRect(-176, -205, 352, 262, 12); K.fillStyle = o.bg || '#ffe9a8'; K.fill(); K.clip(); if (o.gambar) { K.translate(0, -74); o.gambar(K); } K.restore(); K.beginPath(); K.roundRect(-176, -205, 352, 262, 12); out(K, 6);
    (o.stat || []).forEach(([lb, v], i) => { const yy = 96 + i * 62, q = clamp(v / 100) * (o.pStat ?? 1); txt(K, lb, -176, yy, { size: 30, align: 'left', weight: 800 }); K.beginPath(); K.roundRect(-30, yy - 15, 150, 30, 15); K.fillStyle = '#e6dcc6'; K.fill(); if (q > 0.02) { K.beginPath(); K.roundRect(-30, yy - 15, Math.max(30, 150 * q), 30, 15); K.fillStyle = col; K.fill(); } txt(K, String(Math.round(v * (o.pStat ?? 1))), 176, yy + 2, { size: 38, align: 'right' }); });
    if (o.kutipan) txt(K, o.kutipan, 0, 262, { size: 24, weight: 700, italic: true, color: '#7a6f5a', maxW: 350 });
    if (o.kilau != null) { K.save(); K.beginPath(); K.roundRect(-220, -319, 440, 638, 30); K.clip(); const s = ((o.kilau * 0.45) % 1.6) * 1100 - 700; const g = K.createLinearGradient(s, -320, s + 260, 320); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.5, 'rgba(255,255,255,0.45)'); g.addColorStop(1, 'rgba(255,255,255,0)'); K.fillStyle = g; K.fillRect(-220, -320, 440, 640); K.restore(); }
    if (o.redup) { K.beginPath(); K.roundRect(-220, -319, 440, 638, 30); K.fillStyle = `rgba(10,20,20,${0.6 * o.redup})`; K.fill(); }
    K.restore();
  }
  function vs(K, s, x, y, p, o = {}) {                                                   // lencana "VS" bergerigi
    if (p <= 0) return; K.save(); K.translate(x, y); K.scale(p, p); K.rotate(KT.rad(o.rot ?? -6)); K.beginPath(); for (let i = 0; i < 24; i++) { const a = i / 24 * TAU, r = i % 2 ? 78 : 104; K.lineTo(Math.cos(a) * r, Math.sin(a) * r); } K.closePath(); K.fillStyle = o.col || '#ff3b5c'; K.fill(); out(K, 9); K.restore(); txt(K, s, x, y + 4, { size: 76, color: '#fff', stroke: INK, lw: 12, scale: p, rot: o.rot ?? -6 });
  }
  function sinarMenang(K, x, y, r, t, p, col = '#ffe14d') {                                // sinar berputar di belakang kartu pemenang
    if (p <= 0) return; K.save(); K.translate(x, y); K.rotate(t * 0.6); K.globalAlpha = 0.55 * Math.min(1, p); K.fillStyle = col; for (let i = 0; i < 14; i++) { K.beginPath(); K.moveTo(0, 0); K.arc(0, 0, r * Math.min(1, p), i / 14 * TAU, i / 14 * TAU + 0.2); K.closePath(); K.fill(); } K.restore();
  }
  const pita = (K, s, x, y, p, o = {}) => { if (p > 0) KT.label(K, s, x, y, { fill: o.col || '#ffe14d', size: o.size || 56, p, rot: o.rot ?? -4, r: 14, lw: 9 }); };   // pita teks (mis. pemenang)
  return { meja, kartu, vs, sinarMenang, pita };
})();
