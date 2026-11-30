// Format POP-UP: buku terbuka di atas meja. Potongan kertas berdiri dari halaman saat katanya diucapkan.
KT.popup = (() => {
  const { out, pop, ease, INK } = KT, HAL_ATAS = [[110, 600], [970, 600], [1012, 1180], [68, 1180]], HAL_BAWAH = [[68, 1180], [1012, 1180], [1072, 1640], [8, 1640]];
  const poli = (K, P) => { K.beginPath(); P.forEach(([x, y], i) => i ? K.lineTo(x, y) : K.moveTo(x, y)); K.closePath(); };
  // buku(K, t, {meja, sampul, atas, bawah}): meja + buku terbuka. Engsel di y 1180. Potongan berdiri di y 1180-1560.
  function buku(K, t, o = {}) {
    K.fillStyle = o.meja || '#8a5a36'; K.fillRect(0, 0, 1080, 1920); for (let i = 0; i < 22; i++) { K.fillStyle = `rgba(0,0,0,${0.04 + hash(i * 2.1) * 0.07})`; K.fillRect(0, i * 92 + hash(i) * 40, 1080, 8 + hash(i * 5) * 16); }
    K.fillStyle = 'rgba(0,0,0,0.28)'; K.beginPath(); K.ellipse(540, 1660, 600, 60, 0, 0, 7); K.fill();
    K.fillStyle = o.sampul || '#a3283a'; poli(K, [[86, 578], [994, 578], [1040, 1180], [1100, 1668], [-20, 1668], [40, 1180]]); K.fill(); out(K, 8);
    for (let i = 3; i >= 1; i--) { K.fillStyle = '#e9dcc0'; poli(K, HAL_BAWAH.map(([x, y], k) => [x + (k === 2 ? i * 6 : k === 3 ? -i * 6 : 0), y + (k > 1 ? i * 7 : 0)])); K.fill(); K.strokeStyle = 'rgba(0,0,0,0.25)'; K.lineWidth = 2; K.stroke(); }
    let g = K.createLinearGradient(0, 600, 0, 1180); g.addColorStop(0, o.atas || '#bfe6ff'); g.addColorStop(1, '#fff7e6'); K.fillStyle = g; poli(K, HAL_ATAS); K.fill(); out(K, 6);
    g = K.createLinearGradient(0, 1180, 0, 1640); g.addColorStop(0, '#d9cfb6'); g.addColorStop(0.12, o.bawah || '#b9e59a'); g.addColorStop(1, o.bawah || '#b9e59a'); K.fillStyle = g; poli(K, HAL_BAWAH); K.fill(); out(K, 6);
    K.strokeStyle = 'rgba(0,0,0,0.3)'; K.lineWidth = 5; K.beginPath(); K.moveTo(68, 1180); K.lineTo(1012, 1180); K.stroke();
  }
  // berdiri(K, x, y, w, h, p, gambar(c), {miring}): potongan kertas w x h berdiri di alas (x, y); p dari KT.pop. gambar: pusat (0,0), alas di +h/2
  function berdiri(K, x, y, w, h, p, gambar, o = {}) {
    if (p <= 0) return; const q = Math.min(1.12, p);
    K.fillStyle = 'rgba(0,0,0,0.2)'; K.beginPath(); K.ellipse(x + 14, y + 10, w * 0.5, 26 * Math.min(1, q) + 6, 0, 0, 7); K.fill();
    K.fillStyle = '#fff'; K.strokeStyle = 'rgba(0,0,0,0.3)'; K.lineWidth = 3; K.beginPath(); K.moveTo(x - 46, y); K.lineTo(x + 46, y); K.lineTo(x + 34, y + 30); K.lineTo(x - 34, y + 30); K.closePath(); K.fill(); K.stroke();
    K.save(); K.translate(x, y); K.transform(1, 0, (1 - Math.min(1, q)) * 0.5 + (o.miring || 0), q, 0, 0); K.translate(0, -h / 2); KT.stiker(K, w, h, gambar, { border: o.tepi ?? 12 }); K.restore();
  }
  // lapis(K, y, puncak, col, p): bentang kertas selebar buku (bukit, gedung). puncak = [[x, tinggi], ...] dari kiri ke kanan
  function lapis(K, y, puncak, col, p) {
    if (p <= 0) return; const q = Math.min(1.08, p); K.save(); K.translate(0, y); K.scale(1, q);
    for (const pass of [1, 0]) { K.beginPath(); K.moveTo(74, 0); for (const [x, h] of puncak) K.lineTo(x, -h - pass * 10); K.lineTo(1006, 0); K.closePath(); K.fillStyle = pass ? '#fff' : col; K.fill(); if (pass) { K.strokeStyle = 'rgba(0,0,0,0.22)'; K.lineWidth = 3; K.stroke(); } }
    K.restore();
  }
  // balik(K, p, col): halaman dibalik dari bawah ke atas (p 0 → 1) untuk mengosongkan panggung
  function balik(K, p, col = '#fff7e6') {
    if (p <= 0 || p >= 1) return; const a = Math.cos(p * Math.PI); K.save(); K.translate(0, 1180); K.scale(1, a); K.translate(0, -1180);
    K.fillStyle = col; poli(K, HAL_BAWAH); K.fill(); out(K, 6); K.fillStyle = `rgba(0,0,0,${0.25 * (1 - Math.abs(a))})`; poli(K, HAL_BAWAH); K.fill(); K.restore();
  }
  const kedalaman = d => ({ y: 1180 + d * 360, s: 0.72 + d * 0.4 });                    // d 0 (belakang, di engsel) → 1 (depan)
  return { buku, berdiri, lapis, balik, kedalaman };
})();
