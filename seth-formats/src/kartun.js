// Format KARTUN: tokoh stik tebal dan maskot di ruang berwarna datar. KT.kartun = latar dan properti.
KT.kartun = (() => {
  const { INK, out, txt, pop } = KT;
  function sinar(K, t, a = '#ffd23f', b = '#ffc21a') {                                   // latar sinar kartun berputar pelan
    K.fillStyle = a; K.fillRect(0, 0, 1080, 1920);
    K.save(); K.translate(540, 1000); K.rotate(t * 0.05);
    for (let i = 0; i < 16; i++) { K.beginPath(); K.moveTo(0, 0); K.arc(0, 0, 1700, i * Math.PI / 8, i * Math.PI / 8 + Math.PI / 16); K.closePath(); K.fillStyle = b; K.fill(); }
    K.restore();
    K.fillStyle = 'rgba(255,255,255,0.28)'; for (let j = 0; j < 9; j++) for (let i = 0; i < 12; i++) { K.beginPath(); K.arc(50 + i * 92 + (j % 2) * 46, 40 + j * 62, 9 * (1 - j / 9), 0, 7); K.fill(); }
  }
  function lantai(K, y = 1520, col = '#7b4bd6') {                                        // lantai melengkung
    K.beginPath(); K.moveTo(0, y); K.quadraticCurveTo(540, y - 80, 1080, y); K.lineTo(1080, 1920); K.lineTo(0, 1920); K.closePath(); K.fillStyle = col; K.fill(); out(K);
    K.fillStyle = 'rgba(255,255,255,0.12)'; for (let i = 0; i < 7; i++) { K.beginPath(); K.ellipse(90 + i * 160, y + 120 + (i % 2) * 110, 60, 14, 0, 0, 7); K.fill(); }
  }
  function kamar(K, t, o = {}) {                                                         // kamar: o.malam, o.dinding, o.lantai, o.jendela [x, y]
    const malam = o.malam !== false, [jx, jy] = o.jendela || [50, 640];
    K.fillStyle = o.dinding || (malam ? '#27306b' : '#bfe3f2'); K.fillRect(0, 0, 1080, 1920);
    K.fillStyle = 'rgba(255,255,255,0.035)'; for (let i = 0; i < 9; i++) K.fillRect(i * 130 + 30, 0, 50, 1560);
    K.fillStyle = o.lantai || (malam ? '#3b2a5c' : '#c98f5a'); K.fillRect(0, 1560, 1080, 360); K.beginPath(); K.moveTo(0, 1560); K.lineTo(1080, 1560); out(K);
    K.fillStyle = 'rgba(0,0,0,0.25)'; K.fillRect(0, 1520, 1080, 40); K.beginPath(); K.moveTo(0, 1520); K.lineTo(1080, 1520); out(K, 8);
    K.beginPath(); K.roundRect(jx, jy, 250, 330, 16); K.fillStyle = malam ? '#101638' : '#7fd0ff'; K.fill(); out(K);
    K.save(); K.beginPath(); K.roundRect(jx, jy, 250, 330, 16); K.clip();
    if (malam) { K.beginPath(); K.arc(jx + 160, jy + 100, 52, 0, 7); K.fillStyle = '#ffe9a8'; K.fill(); K.beginPath(); K.arc(jx + 182, jy + 86, 46, 0, 7); K.fillStyle = '#101638'; K.fill();
      for (const [sx, sy, ph] of [[40, 60, 0], [80, 210, 1], [200, 240, 2], [50, 290, 3], [140, 20, 4]]) { K.globalAlpha = 0.5 + 0.5 * Math.sin(t * 3 + ph); K.beginPath(); K.arc(jx + sx, jy + sy, 5, 0, 7); K.fillStyle = '#fff'; K.fill(); } }
    else { K.beginPath(); K.arc(jx + 170, jy + 90, 46, 0, 7); K.fillStyle = '#ffd23f'; K.fill(); K.fillStyle = '#fff'; for (const [cx, cy] of [[60 + (t * 12) % 300 - 60, 190], [180 - (t * 8) % 300 + 100, 260]]) { K.beginPath(); K.ellipse(jx + cx, jy + cy, 60, 22, 0, 0, 7); K.fill(); } }
    K.restore(); K.globalAlpha = 1;
    K.beginPath(); K.moveTo(jx + 125, jy); K.lineTo(jx + 125, jy + 330); K.moveTo(jx, jy + 165); K.lineTo(jx + 250, jy + 165); out(K, 8);
    K.beginPath(); K.roundRect(jx - 20, jy + 330, 290, 28, 10); K.fillStyle = malam ? '#6a4a8c' : '#fff'; K.fill(); out(K, 9);
    K.beginPath(); K.ellipse(540, 1770, 430, 70, 0, 0, 7); K.fillStyle = malam ? '#56407f' : '#e86a5c'; K.fill(); out(K, 9);
  }
  function taman(K, t) {                                                                 // luar ruangan siang
    const g = K.createLinearGradient(0, 0, 0, 1500); g.addColorStop(0, '#6cc7ff'); g.addColorStop(1, '#d6f3ff'); K.fillStyle = g; K.fillRect(0, 0, 1080, 1920);
    K.beginPath(); K.arc(860, 700, 90, 0, 7); K.fillStyle = '#ffd23f'; K.fill(); out(K);
    for (const [cx, cy, sp, s] of [[200, 640, 14, 1], [700, 880, 9, 0.8]]) { const x = (cx + t * sp) % 1300 - 110; K.beginPath(); for (const [dx, dy, r] of [[0, 0, 50], [55, -22, 62], [118, 0, 48], [58, 16, 56]]) { K.moveTo(x + dx * s + r * s, cy + dy * s); K.arc(x + dx * s, cy + dy * s, r * s, 0, 7); } K.fillStyle = '#fff'; K.fill(); }
    K.beginPath(); K.moveTo(0, 1500); K.quadraticCurveTo(300, 1300, 620, 1470); K.quadraticCurveTo(860, 1340, 1080, 1460); K.lineTo(1080, 1920); K.lineTo(0, 1920); K.closePath(); K.fillStyle = '#58c26a'; K.fill(); out(K);
    K.beginPath(); K.moveTo(0, 1640); K.quadraticCurveTo(540, 1540, 1080, 1640); K.lineTo(1080, 1920); K.lineTo(0, 1920); K.closePath(); K.fillStyle = '#3fa457'; K.fill(); out(K);
  }
  function hp(c) {                                                                       // HP kecil di tangan (pakai sebagai holdR)
    c.save(); c.rotate(-0.25); c.beginPath(); c.roundRect(-46, -150, 92, 160, 16); c.fillStyle = INK; c.fill(); c.beginPath(); c.roundRect(-36, -138, 72, 132, 8); c.fillStyle = '#bfe8ff'; c.fill(); c.restore();
  }
  // layar chat diperbesar. o: nama, status, pesan, cap, pCap (0-1), ekor [dx, dy] ujung ekor relatif pusat, getar
  function layarChat(K, x, y, p, o = {}) {
    if (p <= 0) return; const [ex, ey] = o.ekor || [250, 350];
    K.save(); K.translate(x + (o.getar || 0), y); K.rotate(0.03); K.scale(p, p);
    K.beginPath(); K.moveTo(20, 150); K.lineTo(ex, ey); K.lineTo(130, 150); K.fillStyle = '#fff'; K.fill(); out(K);
    K.beginPath(); K.roundRect(-330, -170, 660, 330, 36); K.fillStyle = '#fff'; K.fill(); out(K);
    K.beginPath(); K.roundRect(-322, -162, 644, 80, [30, 30, 0, 0]); K.fillStyle = '#efe9f7'; K.fill();
    K.beginPath(); K.arc(-270, -122, 26, 0, 7); K.fillStyle = '#ff8fb1'; K.fill(); out(K, 7);
    txt(K, o.nama || '', -228, -120, { size: 38, align: 'left' }); K.font = '900 38px Nunito'; const nw = K.measureText(o.nama || '').width;
    txt(K, o.status || '', -214 + nw, -118, { size: 24, weight: 800, color: '#35b36b', align: 'left' });
    K.font = '800 40px Nunito'; const bw = K.measureText(o.pesan || '').width + 60;
    K.beginPath(); K.roundRect(300 - bw, -50, bw, 86, 26); K.fillStyle = '#4c7dff'; K.fill(); out(K, 8); txt(K, o.pesan || '', 270, -5, { size: 40, weight: 800, color: '#fff', align: 'right' });
    if (o.cap && o.pCap > 0) KT.label(K, o.cap, 190, 98, { fill: '#ffd23f', size: 46, rot: -3, p: o.pCap, r: 20, lw: 9 });
    K.restore();
  }
  function jamDigital(K, x, y, s, str, t, kedut = 0) {                                    // meja kecil + jam digital menyala; (x, y) = kaki meja
    K.save(); K.translate(x, y); K.scale(s, s);
    K.beginPath(); K.roundRect(-110, -190, 220, 190, 12); K.fillStyle = '#7a5230'; K.fill(); out(K);
    K.beginPath(); K.roundRect(-84, -120, 168, 70, 10); K.fillStyle = '#5c3c22'; K.fill(); out(K, 8); K.beginPath(); K.arc(0, -85, 9, 0, 7); K.fillStyle = '#ffd23f'; K.fill();
    K.translate(0, -190); K.scale(1 + kedut, 1 + kedut);
    K.beginPath(); K.roundRect(-100, -96, 200, 96, 18); K.fillStyle = '#15161f'; K.fill(); out(K);
    txt(K, Math.floor(t * 2) % 2 ? str : str.replace(':', ' '), 0, -46, { size: 62, color: '#ff4d6d', glow: '#ff4d6d', blur: 18 }); K.restore();
  }
  return { sinar, lantai, kamar, taman, hp, layarChat, jamDigital };
})();
