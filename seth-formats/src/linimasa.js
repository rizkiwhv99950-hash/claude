// Format LINIMASA: kamera menyusuri jalan waktu. Tonggak tahun muncul satu per satu, latar berganti warna sesuai masa.
KT.linimasa = (() => {
  const { txt, out, INK, pop } = KT;
  const campur = (a, b, u) => { const h = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)), A = h(a), B = h(b); return 'rgb(' + A.map((v, i) => Math.round(lerp(v, B[i], u))).join(',') + ')'; };
  // kamera(t, kunci): posisi kamera di dunia; kunci = [[t, x], ...], bergerak halus di antara kunci
  function kamera(t, kunci) { if (t <= kunci[0][0]) return kunci[0][1]; for (let i = 1; i < kunci.length; i++) if (t < kunci[i][0]) return lerp(kunci[i - 1][1], kunci[i][1], E.inOutCubic((t - kunci[i - 1][0]) / (kunci[i][0] - kunci[i - 1][0]))); return kunci[kunci.length - 1][1]; }
  const sx = (x, cam, par = 1) => 540 + (x - cam) * par;                                 // x dunia → x layar
  // latar(K, t, cam, {masa: [[x, langit, tanah], ...], jalan}): langit, bukit paralaks, jalan (y 1500-1650). Warna berbaur antar masa.
  function latar(K, t, cam, o = {}) {
    const M = o.masa || [[0, '#8fd3ff', '#58c26a']]; let i = 0; while (i < M.length - 2 && cam > M[i + 1][0]) i++; const u = M.length > 1 ? clamp((cam - M[i][0]) / (M[i + 1][0] - M[i][0])) : 0, B = M[Math.min(i + 1, M.length - 1)];
    const langit = campur(M[i][1], B[1], u), tanah = campur(M[i][2], B[2], u);
    const g = K.createLinearGradient(0, 0, 0, 1500); g.addColorStop(0, langit); g.addColorStop(1, '#fff6e0'); K.fillStyle = g; K.fillRect(0, 0, 1080, 1920);
    K.fillStyle = 'rgba(255,255,255,0.8)'; for (let k = 0; k < 6; k++) { const x = ((k * 520 - cam * 0.12 + t * 6) % 2400 + 2400) % 2400 - 300, y = 640 + (k % 3) * 110; K.beginPath(); for (const [dx, dy, r] of [[0, 0, 44], [50, -20, 56], [108, 0, 42]]) { K.moveTo(x + dx + r, y + dy); K.arc(x + dx, y + dy, r, 0, 7); } K.fill(); }
    for (const [par, col, y0, amp, per] of [[0.25, campur(tanah, '#ffffff', 0.45), 1330, 150, 900], [0.5, campur(tanah, '#ffffff', 0.2), 1420, 110, 620]]) { K.beginPath(); K.moveTo(0, 1920); for (let x = 0; x <= 1080; x += 20) { const wx = x + cam * par; K.lineTo(x, y0 - amp * (0.5 + 0.5 * Math.sin(wx / per * TAU)) - 40 * Math.sin(wx / (per * 0.37) * TAU)); } K.lineTo(1080, 1920); K.closePath(); K.fillStyle = col; K.fill(); }
    K.fillStyle = tanah; K.fillRect(0, 1480, 1080, 440); K.fillStyle = o.jalan || '#4a4458'; K.fillRect(0, 1510, 1080, 140); K.fillStyle = INK; K.fillRect(0, 1504, 1080, 8); K.fillRect(0, 1648, 1080, 8);
    K.fillStyle = '#ffe9a8'; for (let x = -((cam % 160) + 160) % 160; x < 1080; x += 160) K.fillRect(x, 1574, 90, 12);
  }
  // tonggak(K, x, cam, p, {label, sub, col}): papan penanda di tepi jalan pada x dunia; p dari KT.pop
  function tonggak(K, x, cam, p, o = {}) {
    const X = sx(x, cam); if (p <= 0 || X < -300 || X > 1380) return; K.save(); K.translate(X, 1510); K.scale(1, Math.min(1.1, p));
    K.fillStyle = '#7a5230'; K.fillRect(-12, -470, 24, 470); K.strokeStyle = INK; K.lineWidth = 8; K.strokeRect(-12, -470, 24, 470);
    K.beginPath(); K.roundRect(-150, -640, 300, 200, 22); K.fillStyle = o.col || '#ffd23f'; K.fill(); out(K);
    txt(K, o.label || '', 0, o.sub ? -565 : -540, { size: 110 }); if (o.sub) txt(K, o.sub, 0, -482, { size: 38, weight: 800 }); K.restore();
  }
  function benda(K, x, cam, gambar, par = 1) { const X = sx(x, cam, par); if (X < -500 || X > 1580) return; K.save(); K.translate(X, 1510); gambar(K); K.restore(); }   // benda di tepi jalan; gambar dengan (0,0) di tanah
  function tahun(K, s, a = 0.16) { txt(K, s, 540, 880, { size: 420, color: '#ffffff', alpha: a, font: 'Anton', weight: 400 }); }                                   // angka besar samar di langit
  function rel(K, cam, tanda, o = {}) {                                                   // rel kecil di bawah: titik per tonggak, penanda posisi sekarang
    const x0 = tanda[0][0], x1 = tanda[tanda.length - 1][0], y = o.y || 1740, X = x => 160 + (x - x0) / (x1 - x0 || 1) * 760;
    K.fillStyle = 'rgba(43,27,61,0.35)'; K.fillRect(160, y - 4, 760, 8); for (const [x, s] of tanda) { K.beginPath(); K.arc(X(x), y, 14, 0, 7); K.fillStyle = cam >= x - 20 ? (o.col || '#ffd23f') : '#fff'; K.fill(); out(K, 6); txt(K, s, X(x), y + 44, { size: 32 }); }
    K.beginPath(); K.moveTo(X(clamp(cam, x0, x1)), y - 22); K.lineTo(X(clamp(cam, x0, x1)) - 16, y - 48); K.lineTo(X(clamp(cam, x0, x1)) + 16, y - 48); K.closePath(); K.fillStyle = '#ff3b5c'; K.fill(); out(K, 5);
  }
  return { kamera, sx, latar, tonggak, benda, tahun, rel };
})();
