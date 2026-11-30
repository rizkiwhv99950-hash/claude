// Format NEON: dinding bata malam hari. Semua bentuk adalah tabung neon yang berkedip menyala saat katanya diucapkan.
KT.neon = (() => {
  const { jalur, font } = KT, WARNA = { pink: '#ff4fa3', biru: '#4fd8ff', kuning: '#ffe14d', hijau: '#6dff9a', ungu: '#b97bff', merah: '#ff5a4f', putih: '#fff6e6' };
  const col = c => WARNA[c] || c || WARNA.pink;
  function dinding(K, t, o = {}) {                                                       // dinding bata gelap + lantai basah. Area isi: y 560-1500
    K.fillStyle = '#14101f'; K.fillRect(0, 0, 1080, 1920);
    for (let j = 0; j < 30; j++) for (let i = -1; i < 7; i++) { const x = i * 180 + (j % 2) * 90, y = j * 54; K.fillStyle = `rgba(${70 + hash(i * 3 + j * 11) * 30},${40 + hash(i + j * 5) * 16},${70 + hash(i * 7 + j) * 30},0.5)`; K.fillRect(x + 4, y + 4, 172, 46); }
    const g = K.createLinearGradient(0, 1560, 0, 1920); g.addColorStop(0, '#0b0814'); g.addColorStop(1, '#1b1430'); K.fillStyle = g; K.fillRect(0, 1600, 1080, 320);
    K.fillStyle = 'rgba(0,0,0,0.45)'; K.fillRect(0, 0, 1080, 1920);
  }
  // kedip(t, t0, seed): 0 → 1 dengan kedipan khas neon saat menyala; sesudahnya sesekali berkedip halus
  function kedip(t, t0, seed = 1) { const d = t - t0; if (d < 0) return 0; if (d < 0.5) return [1, 0.1, 0.9, 0.2, 1, 0.6, 1][Math.min(6, Math.floor(d / 0.07))]; return 0.92 + 0.08 * Math.sin(t * 31 + seed * 5) * (hash(Math.floor(t * 6) + seed) > 0.8 ? 1 : 0.2); }
  function nyala(K, c, on, lw, gambar) {                                                 // gambar jalur neon: tabung mati, pendar, inti putih
    K.save(); K.lineCap = 'round'; K.lineJoin = 'round'; K.strokeStyle = 'rgba(255,255,255,0.12)'; K.lineWidth = lw; gambar(); K.stroke();
    if (on > 0.02) { K.globalAlpha = on; K.shadowColor = col(c); K.strokeStyle = col(c); K.shadowBlur = 60; K.lineWidth = lw; gambar(); K.stroke(); K.shadowBlur = 24; gambar(); K.stroke(); K.shadowBlur = 0; K.strokeStyle = 'rgba(255,255,255,0.85)'; K.lineWidth = lw * 0.36; gambar(); K.stroke(); }
    K.restore();
  }
  const tabung = (K, pts, c, on, o = {}) => nyala(K, c, on, o.lw || 14, () => { K.beginPath(); pts.forEach(([x, y], i) => i ? K.lineTo(x, y) : K.moveTo(x, y)); if (o.tutup) K.closePath(); });
  const lingkar = (K, x, y, r, c, on, o = {}) => nyala(K, c, on, o.lw || 14, () => { K.beginPath(); K.arc(x, y, r, o.a0 ?? 0, o.a1 ?? TAU); });
  const hati = (K, x, y, s, c, on, o = {}) => nyala(K, c, on, o.lw || 14, () => { K.save(); K.translate(x, y); KT.heartPath(K, s); K.restore(); });
  function teks(K, s, x, y, size, c, on, o = {}) {                                       // tulisan neon (garis tepi huruf menyala)
    K.save(); font(K, size, { font: o.font || 'Nunito', weight: o.weight || 800 }); K.textAlign = o.align || 'center'; K.textBaseline = 'middle'; K.lineJoin = 'round'; K.lineWidth = o.lw || size * 0.07; K.strokeStyle = 'rgba(255,255,255,0.14)'; K.strokeText(s, x, y);
    if (on > 0.02) { K.globalAlpha = on; K.shadowColor = col(c); K.strokeStyle = col(c); K.shadowBlur = 50; K.strokeText(s, x, y); K.shadowBlur = 18; K.strokeText(s, x, y); K.shadowBlur = 0; K.strokeStyle = 'rgba(255,255,255,0.8)'; K.lineWidth = (o.lw || size * 0.07) * 0.35; K.strokeText(s, x, y); }
    K.restore();
  }
  function bingkai(K, x, y, w, h, c, on, o = {}) { nyala(K, c, on, o.lw || 12, () => { K.beginPath(); K.roundRect(x, y, w, h, o.r ?? 40); }); }
  function pantulan(K, x, y, w, c, on) {                                                  // pantulan warna di lantai basah
    if (on <= 0) return; const g = K.createRadialGradient(x, y, 10, x, y, w); g.addColorStop(0, col(c)); g.addColorStop(1, 'rgba(0,0,0,0)'); K.save(); K.globalAlpha = 0.22 * on; K.translate(0, y); K.scale(1, 0.25); K.translate(0, -y); K.fillStyle = g; K.fillRect(x - w, y - w, w * 2, w * 2); K.restore();
  }
  function orang(K, x, y, s, t, c, on, o = {}) {                                         // orang garis neon
    K.save(); K.globalAlpha = 0.14; KT.stik(K, x, y, s, t, Object.assign({}, o, { col: '#fff', lw: 12 })); K.restore(); if (on <= 0.02) return;
    K.save(); K.globalAlpha = on; K.shadowColor = col(c); K.shadowBlur = 40; KT.stik(K, x, y, s, t, Object.assign({}, o, { col: col(c), lw: 12 })); K.shadowBlur = 0; KT.stik(K, x, y, s, t, Object.assign({}, o, { col: 'rgba(255,255,255,0.85)', lw: 4 })); K.restore();
  }
  return { WARNA, dinding, kedip, tabung, lingkar, hati, teks, bingkai, pantulan, orang };
})();
