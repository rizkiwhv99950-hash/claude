// Tes kit KOMIK: "Tanggal satu: sultan. Tanggal dua puluh: mie instan. Lagi."
(() => {
  const M = KT.komik, { T, pop, out, INK } = KT, T_SUL = T('sultan', 1.0), T_DUA = T('dua', 2.0, T_SUL), T_MIE = T('mie', 3.2), T_LAGI = T('lagi', 4.4);
  cue(0.05, 'thud', -5); cue(T_DUA, 'thud', -5); cue(T_MIE, 'pop', -5); cue(T_LAGI, 'stamp', -3); kick(T_LAGI, 0.7, 0.7);
  const mahkota = c => { c.beginPath(); c.moveTo(-90, -120); c.lineTo(-100, -230); c.lineTo(-48, -175); c.lineTo(0, -250); c.lineTo(48, -175); c.lineTo(100, -230); c.lineTo(90, -120); c.closePath(); c.fillStyle = '#ffd23f'; c.fill(); out(c); };
  const mangkuk = (c, x, y, s, t) => { c.save(); c.translate(x, y); c.scale(s, s); for (let i = 0; i < 3; i++) { c.beginPath(); for (let k = 0; k <= 10; k++) c.lineTo(-60 + i * 60 + Math.sin(k * 0.9 + t * 3 + i) * 14, -70 - k * 16); c.strokeStyle = 'rgba(255,255,255,0.75)'; c.lineWidth = 9; c.lineCap = 'round'; c.stroke(); }
    c.beginPath(); c.ellipse(0, -40, 150, 34, 0, 0, 7); c.fillStyle = '#ffe9a8'; c.fill(); out(c); c.strokeStyle = '#e0a020'; c.lineWidth = 7; for (let i = 0; i < 5; i++) { c.beginPath(); c.arc(-80 + i * 40, -40, 26, 0.2, 2.9); c.stroke(); }
    c.beginPath(); c.moveTo(-150, -40); c.quadraticCurveTo(-130, 110, 0, 110); c.quadraticCurveTo(130, 110, 150, -40); c.closePath(); c.fillStyle = '#ff5c5c'; c.fill(); out(c); c.restore(); };
  SC.utama = { back(T_, K, t) {
    M.halaman(K, t);
    M.panel(K, 50, 570, 980, 520, pop(t, 0.05), (c, w, h) => { M.garisCepat(c, w / 2, h * 0.55, 420, '#ffb300', t); KT.orang(c, w / 2, h + 330, 0.9, t, { hair: 'pendek', top: '#7b4bd6', mouth: 'tawa', armL: [200, 250], armR: [-20, -70], look: [0, -0.3], acc: mahkota });
      for (let i = 0; i < 5; i++) KT.koin(c, 110 + i * 190, 110 + ((t * 260 + i * 130) % 520), 0.28, t + i, { senang: true }); }, { bg: '#ffd23f', rot: -1 });
    M.narasi(K, 'TANGGAL 1', 70, 590, 300, pop(t, 0.3));
    M.dor(K, 'SULTAN!', 800, 985, pop(t, T_SUL - 0.05), { size: 78 });
    M.panel(K, 50, 1120, 560, 600, pop(t, T_DUA - 0.1), (c, w, h) => { M.titik(c, 0, 0, w, h, 'rgba(255,255,255,0.12)', { r: 10 }); KT.orang(c, w / 2 - 20, h + 420, 0.9, t, { hair: 'pendek', top: '#7b4bd6', mouth: 'sedih', lid: 0.45, look: [0.5, 0.8], armL: [100, 60], armR: [80, 120] }); }, { bg: '#5f6f9c', rot: 1 });
    M.narasi(K, 'TANGGAL 20', 70, 1140, 320, pop(t, T_DUA + 0.1));
    M.panel(K, 640, 1120, 390, 600, pop(t, T_MIE - 0.1), (c, w, h) => { M.titik(c, 0, 0, w, h, 'rgba(255,255,255,0.35)', { r: 11, balik: true }); mangkuk(c, w / 2, h * 0.62, 1.05, t); }, { bg: '#ff9a3c', rot: -1.5 });
    M.dor(K, 'LAGI?!', 835, 1215, pop(t, T_LAGI - 0.05) * (1 + ring(t - T_LAGI, 4, 7) * 0.2), { size: 84, col: '#fff', rot: 6 });
  } };
})();
