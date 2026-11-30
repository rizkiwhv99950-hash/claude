// Format LAB: meja percobaan dilihat dari atas. Tangan menaruh benda ke cawan, strip indikator bergerak, hasilnya dicap.
KT.lab = (() => {
  const { txt, font, out, INK, lin, pop, jalur } = KT;
  function meja(K, t, o = {}) {                                                           // meja lab dari atas + alas ukur. Area kerja: y 560-1600
    K.fillStyle = o.meja || '#dfe6ec'; K.fillRect(0, 0, 1080, 1920); K.fillStyle = o.alas || '#2f7a6b'; K.beginPath(); K.roundRect(50, 540, 980, 1120, 30); K.fill(); out(K, 8);
    K.strokeStyle = 'rgba(255,255,255,0.16)'; K.lineWidth = 2; for (let x = 110; x < 1030; x += 60) { K.beginPath(); K.moveTo(x, 540); K.lineTo(x, 1660); K.stroke(); } for (let y = 600; y < 1660; y += 60) { K.beginPath(); K.moveTo(50, y); K.lineTo(1030, y); K.stroke(); }
    K.fillStyle = '#f2d98a'; K.fillRect(0, 1700, 1080, 70); K.strokeStyle = INK; K.lineWidth = 6; K.strokeRect(-10, 1700, 1100, 70); K.lineWidth = 3; for (let i = 0; i < 55; i++) { K.beginPath(); K.moveTo(i * 20 + 10, 1700); K.lineTo(i * 20 + 10, 1700 + (i % 5 ? 16 : 32)); K.stroke(); }
  }
  // tangan(K, x, y, rot, {kulit, lengan, jepit}): tangan dari atas; (x, y) = ujung jari; lengan memanjang ke bawah (putar dengan rot derajat)
  function tangan(K, x, y, rot = 0, o = {}) {
    const kulit = o.kulit || '#f2c9a0'; K.save(); K.translate(x, y); K.rotate(KT.rad(rot));
    K.beginPath(); K.roundRect(-95, 250, 190, 1500, 40); K.fillStyle = o.lengan || '#ffffff'; K.fill(); out(K, 9); K.beginPath(); K.roundRect(-104, 250, 208, 70, 20); K.fillStyle = '#e6edf2'; K.fill(); out(K, 9);
    K.beginPath(); K.roundRect(-84, 90, 168, 190, 60); K.fillStyle = kulit; K.fill(); out(K, 9);
    const jp = o.jepit ? 1 : 0; for (const [fx, len, a] of [[-62, 120, -0.1 + jp * 0.25], [-22, 150, -0.03 + jp * 0.08], [20, 145, 0.04 - jp * 0.06], [58, 118, 0.12 - jp * 0.2]]) { K.save(); K.translate(fx, 120); K.rotate(a); K.beginPath(); K.roundRect(-19, -len, 38, len + 20, 19); K.fillStyle = kulit; K.fill(); out(K, 8); K.restore(); }
    K.save(); K.translate(-84, 190); K.rotate(-0.9 + jp * 0.5); K.beginPath(); K.roundRect(-20, -100, 40, 120, 20); K.fillStyle = kulit; K.fill(); out(K, 8); K.restore(); K.restore();
  }
  // bawa(t, t0, dari, ke, d): gerak tangan mengantar benda: tiba di `ke` saat t0, lalu mundur. Kembalikan {x, y, pegang, ada}
  function bawa(t, t0, dari, ke, d = 0.45) {
    if (t < t0 - d || t > t0 + 0.15 + d) return { x: dari[0], y: dari[1], pegang: t < t0, ada: false };
    const u = t <= t0 ? E.outCubic((t - (t0 - d)) / d) : 1 - E.inCubic(clamp((t - t0 - 0.15) / d)); return { x: lerp(dari[0], ke[0], u), y: lerp(dari[1], ke[1], u), pegang: t < t0, ada: true };
  }
  function cawan(K, x, y, r, o = {}) {                                                     // cawan petri dari atas; o.isi warna, o.label
    K.beginPath(); K.arc(x + 10, y + 14, r, 0, 7); K.fillStyle = 'rgba(0,0,0,0.22)'; K.fill(); K.beginPath(); K.arc(x, y, r, 0, 7); K.fillStyle = 'rgba(255,255,255,0.35)'; K.fill(); out(K, 9);
    K.beginPath(); K.arc(x, y, r * 0.86, 0, 7); K.fillStyle = o.isi || 'rgba(255,255,255,0.55)'; K.fill(); out(K, 5); K.beginPath(); K.arc(x - r * 0.3, y - r * 0.3, r * 0.5, 3.4, 4.6); K.strokeStyle = 'rgba(255,255,255,0.8)'; K.lineWidth = 10; K.lineCap = 'round'; K.stroke();
    if (o.label) KT.label(K, o.label, x, y + r + 52, { fill: '#fff', size: 38, lw: 6, r: 10, rot: o.rot || 0 });
  }
  function gelas(K, x, y, r, isi, col, t, o = {}) {                                         // gelas kimia dari atas; isi 0-1 = lebar permukaan cairan
    K.beginPath(); K.arc(x + 10, y + 14, r, 0, 7); K.fillStyle = 'rgba(0,0,0,0.22)'; K.fill(); K.beginPath(); K.arc(x, y, r, 0, 7); K.fillStyle = 'rgba(255,255,255,0.4)'; K.fill(); out(K, 9); K.beginPath(); K.moveTo(x + r - 6, y - 26); K.lineTo(x + r + 26, y); K.lineTo(x + r - 6, y + 26); K.fillStyle = 'rgba(255,255,255,0.6)'; K.fill(); out(K, 7);
    if (isi > 0.02) { K.beginPath(); K.arc(x, y, r * 0.88 * Math.sqrt(clamp(isi)), 0, 7); K.fillStyle = col; K.fill(); out(K, 5); for (let i = 0; i < 6; i++) { const a = hash(i * 3.1) * TAU, d = hash(i * 7) * r * 0.6 * Math.sqrt(clamp(isi)), ph = (t * 0.8 + hash(i)) % 1; K.beginPath(); K.arc(x + Math.cos(a) * d, y + Math.sin(a) * d, 4 + ph * 10, 0, 7); K.strokeStyle = `rgba(255,255,255,${0.8 * (1 - ph)})`; K.lineWidth = 4; K.stroke(); } }
    if (o.label) KT.label(K, o.label, x, y + r + 52, { fill: '#fff', size: 38, lw: 6, r: 10 });
  }
  function kartu(K, s, x, y, rot, p, o = {}) {                                              // kartu catatan; o.judul kecil di atasnya
    if (p <= 0) return; const size = o.size || 52; font(K, size, {}); const w = Math.max(K.measureText(s).width + 70, o.w || 0), h = size * 1.5 + (o.judul ? 50 : 0), q = Math.min(1, p);
    K.save(); K.translate(x, y); K.rotate(KT.rad(rot)); K.scale(q, q); K.beginPath(); K.rect(-w / 2 + 8, -h / 2 + 10, w, h); K.fillStyle = 'rgba(0,0,0,0.22)'; K.fill(); K.beginPath(); K.rect(-w / 2, -h / 2, w, h); K.fillStyle = o.col || '#fffdf4'; K.fill(); out(K, 7);
    if (o.judul) { K.fillStyle = '#e8203f'; K.fillRect(-w / 2, -h / 2 + 44, w, 4); txt(K, o.judul, -w / 2 + 20, -h / 2 + 24, { size: 28, weight: 800, align: 'left', color: '#e8203f' }); } txt(K, s, 0, (o.judul ? 24 : 0) + 3, { size }); K.restore();
  }
  // strip(K, x, y, w, nilai, {kiri, kanan, label}): strip indikator berwarna dengan penanda yang bergeser (nilai 0-1)
  function strip(K, x, y, w, nilai, o = {}) {
    const g = K.createLinearGradient(x, 0, x + w, 0); for (const [u, c] of [[0, '#6f86ff'], [0.35, '#7fe0c0'], [0.7, '#ffe14d'], [1, '#ff6a5a']]) g.addColorStop(u, c); K.beginPath(); K.roundRect(x, y - 30, w, 60, 16); K.fillStyle = g; K.fill(); out(K, 8);
    for (let i = 1; i < 10; i++) { K.fillStyle = 'rgba(43,27,61,0.35)'; K.fillRect(x + w * i / 10 - 2, y - 30, 4, i % 5 ? 18 : 30); }
    const mx = x + w * clamp(nilai); K.beginPath(); K.moveTo(mx, y - 34); K.lineTo(mx - 24, y - 78); K.lineTo(mx + 24, y - 78); K.closePath(); K.fillStyle = '#fff'; K.fill(); out(K, 7);
    if (o.label) txt(K, o.label, x + w / 2, y - 118, { size: 40, color: '#fff' }); txt(K, o.kiri || '', x, y + 62, { size: 30, color: '#fff', align: 'left' }); txt(K, o.kanan || '', x + w, y + 62, { size: 30, color: '#fff', align: 'right' });
  }
  function hasil(K, x, y, r, ok, p, o = {}) {                                               // cap hasil bundar: centang (ok true), silang (false) atau tanda tanya (null)
    if (p <= 0) return; const q = Math.min(1, p), col = ok === true ? '#2bb37a' : ok === false ? '#e8203f' : '#ffb300'; K.save(); K.translate(x, y); K.rotate(KT.rad(o.rot ?? -10)); K.scale(1 + (1 - q) * 1.2, 1 + (1 - q) * 1.2); K.globalAlpha = q;
    K.beginPath(); K.arc(0, 0, r, 0, 7); K.fillStyle = '#fff'; K.fill(); out(K, 12, col); K.strokeStyle = col; K.lineWidth = r * 0.2; K.lineCap = 'round'; K.lineJoin = 'round'; K.beginPath();
    if (ok === true) { K.moveTo(-r * 0.45, 0); K.lineTo(-r * 0.12, r * 0.34); K.lineTo(r * 0.48, -r * 0.36); } else if (ok === false) { K.moveTo(-r * 0.4, -r * 0.4); K.lineTo(r * 0.4, r * 0.4); K.moveTo(r * 0.4, -r * 0.4); K.lineTo(-r * 0.4, r * 0.4); } K.stroke(); if (ok == null) txt(K, '?', 0, 6, { size: r * 1.3, color: col }); K.restore();
  }
  function riak(K, x, y, dt, col = '#fff') { if (dt < 0 || dt > 0.6) return; for (let i = 0; i < 2; i++) { const u = clamp(dt / 0.6 - i * 0.2); if (u <= 0) continue; K.beginPath(); K.arc(x, y, 30 + u * 120, 0, 7); K.strokeStyle = col; K.globalAlpha = 0.8 * (1 - u); K.lineWidth = 8; K.stroke(); } K.globalAlpha = 1; }   // riak saat benda mendarat
  return { meja, tangan, bawa, cawan, gelas, kartu, strip, hasil, riak };
})();
