// Tes kit BELAH: "Isi kepala orang yang lagi jatuh cinta: sepuluh persen logika, sembilan puluh persen, dia."
(() => {
  const B = KT.belah, { T, lin, ease, INK, out, txt } = KT, T_ISI = T('isi', 0.1), T_SEP = T('sepuluh', 2.8), T_SEM = T('sembilan', 4.4), T_DIA = T('dia', 6.0);
  cue(T_ISI + 0.3, 'whoosh', -6); cue(T_SEP, 'pop', -5); cue(T_SEM, 'pop', -5); cue(T_DIA, 'thud', -4);
  const CX = 540, CY = 1130, S = 2.5;
  SC.utama = { back(T_, K, t) {
    B.latar(K, t);
    B.belah(K, lin(t, T_ISI + 0.3, 1.3), c => KT.kepala(c, CX, CY, S, t, { hair: 'pendek', mouth: 'senyum', look: [0, -0.9], seed: 0.2 }), c => {
      c.save(); c.beginPath(); c.arc(CX, CY, 150 * S - 14, 0, 7); c.clip(); c.fillStyle = '#ffd9e2'; c.fillRect(0, 0, 1080, 1920); B.arsir(c, 0, 0, 1080, 1920, 'rgba(232,32,63,0.08)', 26);
      for (let i = 0; i < 16; i++) { const x = 250 + hash(i * 3.3) * 600, y = 800 + hash(i * 7.1) * 300, s = 22 + hash(i * 1.7) * 30, q = ease(t, T_SEM - 0.2 + hash(i) * 0.8, 0.4); if (q <= 0) continue; c.save(); c.translate(x, y + Math.sin(t * 3 + i) * 8); c.scale(q, q); KT.heartPath(c, s); c.fillStyle = '#ff4d6d'; c.fill(); out(c, 6); c.restore(); }
      c.beginPath(); c.roundRect(250, 770, 190, 160, 16); c.fillStyle = '#fff'; c.fill(); out(c, 8); KT.otak(c, 345, 850, 0.26, t, { worry: t >= T_SEM });
      c.restore(); c.beginPath(); c.arc(CX, CY, 150 * S - 14, 0, 7); c.strokeStyle = '#e2a6a0'; c.lineWidth = 26; c.stroke(); out(c, 6);
    }, { arah: 'atas', a: 740, b: 1010, x0: 120, x1: 960 });
    B.penunjuk(K, 'LOGIKA', 250, 600, 345, 800, lin(t, T_SEP, 0.6), { nomor: 1, sub: '10%', col: '#4c7dff' });
    B.penunjuk(K, 'DIA', 980, 620, 740, 900, lin(t, T_SEM + 0.2, 0.6), { nomor: 2, sub: '90%', col: '#e8203f' });
  } };
})();
