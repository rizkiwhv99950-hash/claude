// Tes kit POP-UP: "Dulu kamu kira cinta itu istana. Ternyata isinya, cicilan."
(() => {
  const U = KT.popup, { T, pop, out, txt, INK } = KT, T_KAMU = T('kamu', 0.6), T_IST = T('istana', 2.2), T_CIC = T('cicilan', 4.4);
  cue(0.2, 'whoosh', -8); cue(T_KAMU, 'pop', -6); cue(T_IST, 'pop', -3); cue(T_CIC, 'thud', -3); kick(T_CIC, 0.6, 0.6);
  const istana = c => { const m = (x, y, w, h, col) => { c.beginPath(); c.rect(x, y, w, h); c.fillStyle = col; c.fill(); out(c, 8); };
    for (const x of [-230, 150]) { m(x, -120, 80, 340, '#ff9ec4'); c.beginPath(); c.moveTo(x - 14, -120); c.lineTo(x + 40, -230); c.lineTo(x + 94, -120); c.closePath(); c.fillStyle = '#7b4bd6'; c.fill(); out(c, 8); }
    m(-150, -20, 300, 240, '#ffc2dc'); for (let i = 0; i < 5; i++) m(-150 + i * 66, -60, 36, 40, '#ffc2dc'); m(-50, -190, 100, 170, '#ff9ec4'); c.beginPath(); c.moveTo(-66, -190); c.lineTo(0, -300); c.lineTo(66, -190); c.closePath(); c.fillStyle = '#7b4bd6'; c.fill(); out(c, 8);
    c.beginPath(); c.moveTo(-45, 220); c.lineTo(-45, 120); c.arc(0, 120, 45, Math.PI, 0); c.lineTo(45, 220); c.closePath(); c.fillStyle = '#5a2d6e'; c.fill(); out(c, 8); KT.heartPath(c, 0); c.save(); c.translate(0, 40); KT.heartPath(c, 34); c.fillStyle = '#ff4d6d'; c.fill(); out(c, 7); c.restore(); };
  const papan = c => { c.beginPath(); c.rect(-12, -40, 24, 190); c.fillStyle = '#8a5a36'; c.fill(); out(c, 7); c.beginPath(); c.roundRect(-170, -150, 340, 150, 16); c.fillStyle = '#fff3c4'; c.fill(); out(c, 8); txt(c, 'CICILAN', 0, -100, { size: 62 }); txt(c, '20 TAHUN', 0, -42, { size: 44, color: '#e8203f' }); };
  SC.utama = { back(T_, K, t) {
    U.buku(K, t);
    U.lapis(K, 1182, [[74, 120], [250, 240], [430, 150], [640, 270], [840, 160], [1006, 230]], '#8fd08a', pop(t, 0.2, 0.5));
    const g = ring(t - T_CIC, 5, 6) * 0.04;
    U.berdiri(K, 520, 1250, 560, 560, pop(t, T_IST - 0.1, 0.45), istana, { miring: g });
    U.berdiri(K, 250, 1470, 330, 520, pop(t, T_KAMU - 0.1, 0.4), c => KT.orang(c, 0, 250, 0.55, t, { hair: 'panjang', hairCol: '#5a2d1a', top: '#ff7a59', mouth: t >= T_CIC ? 'o' : 'senyum', look: [0.8, t >= T_CIC ? 0.2 : -0.5], armR: t >= T_CIC ? [70, 90] : [-20, -60] }));
    U.berdiri(K, 820, 1500, 360, 320, pop(t, T_CIC - 0.05, 0.35), papan, { miring: -0.03 });
  } };
})();
