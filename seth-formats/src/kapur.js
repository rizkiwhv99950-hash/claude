// Format KAPUR: papan tulis hijau. Semua digambar garis kapur yang muncul bertahap, seperti guru menjelaskan.
KT.kapur = (() => {
  const { txt, jalur, font } = KT, PUTIH = '#f4f1e6', WARNA = { putih: PUTIH, kuning: '#ffe27a', merah: '#ff9a8f', biru: '#9fd8ff', hijau: '#b6f0a8' };
  const col = c => WARNA[c] || c || PUTIH;
  function papan(K, t, o = {}) {                                                         // papan: x 40-1040, y 90-1660. Area isi: y 560-1560
    K.fillStyle = o.dinding || '#d9c9a8'; K.fillRect(0, 0, 1080, 1920);
    K.fillStyle = '#7a4f2a'; K.beginPath(); K.roundRect(20, 70, 1040, 1620, 18); K.fill(); K.fillStyle = 'rgba(0,0,0,0.18)'; K.fillRect(20, 1650, 1040, 40);
    const g = K.createLinearGradient(0, 100, 1080, 1650); g.addColorStop(0, '#2c5247'); g.addColorStop(1, '#1f3f37'); K.fillStyle = g; K.fillRect(52, 102, 976, 1530);
    for (let i = 0; i < 14; i++) { const x = 120 + hash(i * 3.1) * 840, y = 200 + hash(i * 7.7) * 1340; K.save(); K.translate(x, y); K.rotate((hash(i) - 0.5) * 0.5); K.fillStyle = `rgba(255,255,255,${0.018 + hash(i * 1.3) * 0.02})`; K.beginPath(); K.ellipse(0, 0, 220 + hash(i * 5) * 160, 50 + hash(i * 2) * 50, 0, 0, 7); K.fill(); K.restore(); }
    K.fillStyle = '#8a5c33'; K.fillRect(40, 1690, 1000, 34); K.fillStyle = 'rgba(0,0,0,0.25)'; K.fillRect(40, 1724, 1000, 10);
    for (const [x, c, w] of [[140, PUTIH, 90], [250, WARNA.kuning, 70], [820, WARNA.merah, 60]]) { K.fillStyle = c; K.beginPath(); K.roundRect(x, 1670, w, 20, 6); K.fill(); }
    K.fillStyle = '#3d3d44'; K.beginPath(); K.roundRect(560, 1648, 170, 42, 8); K.fill(); K.fillStyle = '#c9b38a'; K.fillRect(560, 1648, 170, 14);
  }
  const gaya = (K, c, lw) => { K.strokeStyle = col(c); K.fillStyle = col(c); K.lineWidth = lw; K.lineCap = 'round'; K.lineJoin = 'round'; };
  function gores(K, pts, p, o = {}) {                                                    // garis kapur bertahap; o.col, o.lw
    if (p <= 0) return [pts[0][0], pts[0][1], 0]; const lw = o.lw || 9; K.save(); gaya(K, o.col, lw); K.setLineDash([lw * 2.4, 2.5, lw * 1.1, 1.5]); const tip = jalur(K, pts, p); K.stroke();
    K.globalAlpha = 0.3; K.setLineDash([]); K.lineWidth = lw * 0.5; K.translate(2, 2.5); jalur(K, pts, p); K.stroke(); K.restore(); return tip;
  }
  function tulis(K, s, x, y, p, o = {}) {                                                // tulisan kapur muncul dari kiri ke kanan
    if (p <= 0) return 0; const size = o.size || 80; font(K, size, { weight: o.weight || 800 }); const w = K.measureText(s).width, x0 = o.align === 'left' ? x : o.align === 'right' ? x - w : x - w / 2;
    K.save(); K.beginPath(); K.rect(x0 - 10, y - size, (w + 20) * Math.min(1, p), size * 2); K.clip();
    txt(K, s, x0, y, { size, weight: o.weight || 800, align: 'left', color: col(o.col), rot: 0 }); K.globalAlpha = 0.25; txt(K, s, x0 + 3, y + 3, { size, weight: o.weight || 800, align: 'left', color: col(o.col) }); K.restore(); return w;
  }
  const elips = (x, y, rx, ry, n = 44, lebih = 1.08) => Array.from({ length: n + 1 }, (_, i) => { const a = -2.2 + i / n * TAU * lebih; return [x + Math.cos(a) * rx * (1 + i / n * 0.05), y + Math.sin(a) * ry]; });
  const lingkar = (K, x, y, rx, ry, p, o) => gores(K, elips(x, y, rx, ry), p, o);
  const kotak = (K, x, y, w, h, p, o) => gores(K, [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y - 4]], p, o);
  function panah(K, x0, y0, x1, y1, p, o = {}) {                                         // panah melengkung; o.lengkung
    const b = o.lengkung ?? 0.2, mx = (x0 + x1) / 2 - (y1 - y0) * b, my = (y0 + y1) / 2 + (x1 - x0) * b, pts = Array.from({ length: 21 }, (_, i) => { const u = i / 20; return [(1 - u) * (1 - u) * x0 + 2 * u * (1 - u) * mx + u * u * x1, (1 - u) * (1 - u) * y0 + 2 * u * (1 - u) * my + u * u * y1]; });
    const tip = gores(K, pts, p, o); if (p > 0.92) { const a = tip[2]; gores(K, [[tip[0] - Math.cos(a - 0.5) * 36, tip[1] - Math.sin(a - 0.5) * 36], [tip[0], tip[1]], [tip[0] - Math.cos(a + 0.5) * 36, tip[1] - Math.sin(a + 0.5) * 36]], 1, o); }
  }
  function batang(K, x, y, w, h, p, o = {}) {                                            // batang diarsir kapur, tumbuh dari bawah (x, y) = kiri bawah
    const hh = h * clamp(p); if (hh <= 2) return; kotak(K, x, y - hh, w, hh, 1, o); K.save(); K.beginPath(); K.rect(x, y - hh, w, hh); K.clip(); gaya(K, o.col, 5); K.globalAlpha = 0.55; K.setLineDash([18, 3, 7, 2]);
    for (let i = -h; i < w; i += 22) { K.beginPath(); K.moveTo(x + i, y); K.lineTo(x + i + h, y - h); K.stroke(); } K.restore();
  }
  function orang(K, x, y, s, t, o = {}) {                                                // orang garis kapur
    K.save(); K.setLineDash([20, 2.5, 9, 2]); KT.stik(K, x, y, s, t, Object.assign({ col: col(o.col), lw: 9 }, o, { col: col(o.col) })); K.restore();
  }
  function hapus(K, x, y, w, h, p) {                                                     // bekas penghapus
    if (p <= 0) return; K.save(); K.beginPath(); K.rect(x, y, w * clamp(p), h); K.clip(); K.fillStyle = '#284a40'; K.fillRect(x, y, w, h);
    for (let i = 0; i < 9; i++) { K.fillStyle = `rgba(255,255,255,${0.03 + hash(i * 2.3) * 0.05})`; K.fillRect(x, y + i * h / 9, w, h / 14); } K.restore();
  }
  function debu(K, x, y, dt, n = 9) {                                                    // debu kapur jatuh setelah goresan (dt = t - t0)
    if (dt < 0 || dt > 0.9) return; K.fillStyle = PUTIH; for (let i = 0; i < n; i++) { K.globalAlpha = (1 - dt / 0.9) * 0.7; K.beginPath(); K.arc(x + (hash(i * 3.3) - 0.5) * 120, y + dt * dt * 260 * (0.5 + hash(i)) + hash(i * 9) * 20, 2 + hash(i * 5) * 3, 0, 7); K.fill(); } K.globalAlpha = 1;
  }
  return { WARNA, papan, gores, tulis, lingkar, kotak, panah, batang, orang, hapus, debu };
})();
