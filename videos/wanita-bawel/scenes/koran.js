// Format KORAN: halaman koran tua berputar masuk di atas meja. Judul besar, foto raster, kolom teks, coretan pena merah.
KT.koran = (() => {
  const { txt, font, lines, jalur, ease } = KT, TINTA = '#1d1a16', KERTAS = '#efe6d0';
  const SERIF = { font: 'Playfair Display', weight: 900 };
  function meja(K, t) {                                                                  // meja kayu gelap
    K.fillStyle = '#3a2618'; K.fillRect(0, 0, 1080, 1920); for (let i = 0; i < 26; i++) { K.fillStyle = `rgba(0,0,0,${0.05 + hash(i * 1.7) * 0.1})`; K.fillRect(0, i * 78 + hash(i) * 30, 1080, 6 + hash(i * 3) * 14); }
    const g = K.createRadialGradient(540, 900, 200, 540, 900, 1100); g.addColorStop(0, 'rgba(255,220,160,0.14)'); g.addColorStop(1, 'rgba(0,0,0,0.45)'); K.fillStyle = g; K.fillRect(0, 0, 1080, 1920);
  }
  // halaman(K, t, t0, isi(c), {miring}): kertas 940 x 1330 berputar masuk mulai t0, lalu diam sedikit miring. isi digambar di koordinat kertas (0,0 = kiri atas).
  function halaman(K, t, t0, isi, o = {}) {
    const p = ease(t, t0, 0.7); if (p <= 0) return; const s = 0.08 + 0.92 * p, rot = (1 - p) * TAU * 2 + (o.miring ?? -0.025);
    K.save(); K.translate(540, 1190 + Math.sin(t * 0.6) * 3); K.rotate(rot); K.scale(s, s); K.translate(-470, -665);
    K.shadowColor = 'rgba(0,0,0,0.5)'; K.shadowBlur = 40; K.shadowOffsetY = 18; K.fillStyle = KERTAS; K.fillRect(0, 0, 940, 1330); K.shadowColor = 'transparent';
    for (let i = 0; i < 40; i++) { K.fillStyle = `rgba(120,90,40,${0.02 + hash(i * 2.9) * 0.04})`; K.beginPath(); K.ellipse(hash(i) * 940, hash(i * 5.3) * 1330, 40 + hash(i * 7) * 120, 20 + hash(i * 4) * 60, hash(i * 9) * 3, 0, 7); K.fill(); }
    K.save(); K.beginPath(); K.rect(0, 0, 940, 1330); K.clip(); isi(K); K.restore();
    K.fillStyle = 'rgba(0,0,0,0.06)'; K.fillRect(0, 660, 940, 5); K.restore();
  }
  function kepala(c, o = {}) {                                                           // kop koran: nama, tanggal, edisi. Tinggi 190
    txt(c, o.nama || '', 470, 82, Object.assign({ size: 104, color: TINTA, maxW: 860 }, SERIF));
    c.fillStyle = TINTA; c.fillRect(40, 148, 860, 6); c.fillRect(40, 160, 860, 2); c.fillRect(40, 196, 860, 2);
    txt(c, o.tanggal || '', 44, 180, { size: 24, font: 'Playfair Display', weight: 600, align: 'left', color: TINTA }); txt(c, o.edisi || '', 896, 180, { size: 24, font: 'Playfair Display', weight: 600, align: 'right', color: TINTA });
  }
  function judul(c, baris, y, p, o = {}) {                                               // judul besar, tiap baris membentur masuk
    const size = o.size || 118; baris.forEach((b, i) => { const q = KT.pop(p, i * 0.25, 0.3); if (q > 0) txt(c, b, 470, y + i * size * 1.04, Object.assign({ size, color: o.col || TINTA, scale: q, maxW: 860 }, SERIF)); }); return baris.length * size * 1.04;
  }
  function kolom(c, x, y, w, h, seed = 1) {                                              // kolom teks (garis abu-abu), paragraf acak
    c.fillStyle = 'rgba(29,26,22,0.55)'; let i = 0; for (let yy = y; yy < y + h - 8; yy += 19, i++) { const akhir = hash(seed * 13 + i * 1.7) > 0.86; c.fillRect(x + (hash(seed * 7 + i) > 0.9 ? 22 : 0), yy, w * (akhir ? 0.4 + hash(i) * 0.3 : 1) - (hash(seed * 7 + i) > 0.9 ? 22 : 0), 7); if (akhir) yy += 8; }
  }
  function foto(c, x, y, w, h, gambar, o = {}) {                                         // foto hitam-putih raster; gambar(c) dengan pusat (0,0) di tengah foto
    c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.fillStyle = o.bg || '#cfc6b2'; c.fillRect(x, y, w, h);
    c.filter = 'grayscale(1) contrast(1.15)'; c.translate(x + w / 2, y + h / 2); gambar(c); c.filter = 'none'; c.translate(-x - w / 2, -y - h / 2);
    c.fillStyle = 'rgba(239,230,208,0.34)'; for (let j = 0; j < h / 9; j++) for (let i = 0; i < w / 9; i++) { c.beginPath(); c.arc(x + i * 9 + (j % 2) * 4.5, y + j * 9, 2.2, 0, 7); c.fill(); }
    c.restore(); c.strokeStyle = TINTA; c.lineWidth = 4; c.strokeRect(x, y, w, h);
    if (o.ket) txt(c, o.ket, x + 4, y + h + 26, { size: 24, font: 'Playfair Display', weight: 500, italic: true, align: 'left', color: TINTA, maxW: w - 8 });
  }
  function pena(c, pts, p, o = {}) { if (p <= 0) return; c.save(); c.strokeStyle = o.col || '#d3202c'; c.lineWidth = o.lw || 9; c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 0.9; jalur(c, pts, p); c.stroke(); c.restore(); }
  const lingkarMerah = (c, x, y, rx, ry, p, o) => pena(c, Array.from({ length: 46 }, (_, i) => { const a = -2 + i / 45 * TAU * 1.1; return [x + Math.cos(a) * rx * (1 + i * 0.0015), y + Math.sin(a) * ry + i * 0.2]; }), p, o);
  const garisBawah = (c, x, y, w, p, o) => pena(c, [[x, y], [x + w * 0.5, y + 6], [x + w, y - 2], [x + w * 0.2, y + 14]], p, o);
  const sekat = (c, x, y, h) => { c.fillStyle = TINTA; c.fillRect(x, y, 2, h); };
  return { TINTA, KERTAS, meja, halaman, kepala, judul, kolom, foto, pena, lingkarMerah, garisBawah, sekat };
})();
