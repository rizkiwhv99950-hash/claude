// Format BALOK: dunia balok susun isometrik. Gagasan dibangun balok demi balok, lalu diuji: berdiri atau runtuh.
KT.balok = (() => {
  const { txt, INK } = KT, U = 96, OX = 540, OY = 1180;
  const iso = (gx, gy, gz = 0) => [OX + (gx - gy) * U * 0.866, OY + (gx + gy) * U * 0.5 - gz * U];
  const naung = (hex, f) => { const v = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16)); return 'rgb(' + v.map(x => Math.round(f > 0 ? x + (255 - x) * f : x * (1 + f))).join(',') + ')'; };
  function latar(K, t, a = '#bfe9ff', b = '#eaf8ff') { const g = K.createLinearGradient(0, 0, 0, 1920); g.addColorStop(0, a); g.addColorStop(1, b); K.fillStyle = g; K.fillRect(0, 0, 1080, 1920); }
  const poli = (K, P, col) => { K.beginPath(); P.forEach(([x, y], i) => i ? K.lineTo(x, y) : K.moveTo(x, y)); K.closePath(); K.fillStyle = col; K.fill(); K.strokeStyle = INK; K.lineWidth = 6; K.lineJoin = 'round'; K.stroke(); };
  // kubus(K, gx, gy, gz, w, d, h, col, {kenop, geser: [dx, dy], putar, alpha}): balok w x d x h satuan, pojok belakang di (gx, gy, gz)
  function kubus(K, gx, gy, gz, w, d, h, col, o = {}) {
    K.save(); if (o.alpha != null) K.globalAlpha = o.alpha; if (o.geser || o.putar) { const c = iso(gx + w / 2, gy + d / 2, gz + h / 2); K.translate(c[0] + (o.geser ? o.geser[0] : 0), c[1] + (o.geser ? o.geser[1] : 0)); K.rotate(o.putar || 0); K.translate(-c[0], -c[1]); }
    const A = iso(gx, gy, gz + h), B = iso(gx + w, gy, gz + h), C = iso(gx + w, gy + d, gz + h), D = iso(gx, gy + d, gz + h), C0 = iso(gx + w, gy + d, gz), D0 = iso(gx, gy + d, gz), B0 = iso(gx + w, gy, gz);
    poli(K, [D, C, C0, D0], naung(col, -0.16)); poli(K, [C, B, B0, C0], naung(col, -0.34)); poli(K, [A, B, C, D], naung(col, 0.18));
    if (o.kenop !== false) for (let i = 0; i < w; i++) for (let j = 0; j < d; j++) { const [x, y] = iso(gx + i + 0.5, gy + j + 0.5, gz + h); K.beginPath(); K.ellipse(x, y, U * 0.27, U * 0.16, 0, 0, 7); K.fillStyle = naung(col, -0.2); K.fill(); K.beginPath(); K.ellipse(x, y - 10, U * 0.27, U * 0.16, 0, 0, 7); K.fillStyle = naung(col, 0.3); K.fill(); K.strokeStyle = INK; K.lineWidth = 4; K.stroke(); }
    if (o.label) { const P = o.sisi === 'kanan' ? C : D; K.save(); K.translate(P[0], P[1]); if (o.sisi === 'kanan') K.transform(0.866, -0.5, 0, 1, 0, 0); else K.transform(0.866, 0.5, 0, 1, 0, 0); txt(K, o.label, (o.sisi === 'kanan' ? d : w) * U / 2, h * U / 2 + 2, { size: o.size || 40, color: o.teks || '#fff', maxW: (o.sisi === 'kanan' ? d : w) * U - 24, stroke: 'rgba(0,0,0,0.35)', lw: 6 }); K.restore(); }
    K.restore();
  }
  function lantai(K, n = 7, col = '#58c26a') { kubus(K, -n / 2, -n / 2, -0.22, n, n, 0.22, col, {}); }       // pelat dasar n x n berkenop
  const jatuh = (t, t0, tinggi = 7, d = 0.38) => { const u = (t - t0) / d; if (u < 0) return null; if (u < 1) return tinggi * (1 - u * u); return Math.abs(ring(t - t0 - d, 3.2, 9)) * 0.25; };   // ketinggian tambahan saat jatuh (null = belum ada)
  // susun(K, t, daftar): daftar = [{gx, gy, gz, w, d, h, col, t0, label, sisi, hilang: t, runtuh: t}], digambar urut dari belakang ke depan
  function susun(K, t, daftar) {
    [...daftar].sort((a, b) => (a.gz - b.gz) || ((a.gx + a.gy) - (b.gx + b.gy))).forEach((b, i) => {
      const z = jatuh(t, b.t0 ?? -9); if (z == null) return; const o = { label: b.label, sisi: b.sisi, size: b.size, kenop: b.kenop };
      if (b.hilang != null && t >= b.hilang) { const u = clamp((t - b.hilang) / 0.35); if (u >= 1) return; o.geser = [-900 * u * u, 0]; o.alpha = 1 - u; }
      if (b.runtuh != null && t >= b.runtuh) { const u = t - b.runtuh, s = hash(i * 3.7 + 1) - 0.5; o.geser = [s * 900 * u, -260 * u + 1500 * u * u]; o.putar = s * 5 * u; }
      kubus(K, b.gx, b.gy, b.gz + z, b.w, b.d, b.h, b.col, o);
    });
  }
  // orang(K, gx, gy, gz, t, {baju, kulit, mood}): orang balok kecil (kepala kubus berwajah)
  function orang(K, gx, gy, gz, t, o = {}) {
    const k = { kenop: false }, lo = Math.sin(t * 6) * 0.03 * (o.lompat ? 4 : 0) + (o.lompat ? Math.abs(Math.sin(t * 6)) * 0.3 : 0), z = gz + lo;
    kubus(K, gx + 0.08, gy + 0.2, z, 0.5, 0.3, 0.42, o.celana || '#3a3f7a', k); kubus(K, gx, gy + 0.15, z + 0.42, 0.66, 0.4, 0.56, o.baju || '#ff7a59', k); kubus(K, gx + 0.06, gy + 0.1, z + 0.98, 0.54, 0.5, 0.5, o.kulit || '#f2c9a0', k);
    const P = iso(gx + 0.06, gy + 0.6, z + 1.48); K.save(); K.translate(P[0], P[1]); K.transform(0.866, 0.5, 0, 1, 0, 0); K.fillStyle = INK; for (const x of [14, 36]) { K.beginPath(); K.arc(x, 18, 4.5, 0, 7); K.fill(); }
    K.beginPath(); if (o.mood === 'sedih') K.arc(25, 40, 9, Math.PI + 0.3, -0.3); else K.arc(25, 28, 9, 0.3, Math.PI - 0.3); K.strokeStyle = INK; K.lineWidth = 3.5; K.lineCap = 'round'; K.stroke(); K.restore();
  }
  function bayang(K, gx, gy, w, d, a = 0.18) { const P = [iso(gx, gy), iso(gx + w, gy), iso(gx + w, gy + d), iso(gx, gy + d)]; K.beginPath(); P.forEach(([x, y], i) => i ? K.lineTo(x + 26, y + 16) : K.moveTo(x + 26, y + 16)); K.closePath(); K.fillStyle = `rgba(0,0,0,${a})`; K.fill(); }
  return { U, iso, latar, kubus, lantai, jatuh, susun, orang, bayang, naung };
})();
