// Tes kit KOLASE: "Tiga tanda kamu butuh istirahat: gampang marah, susah fokus, dan lupa caranya senang."
(() => {
  const L = KT.kolase, { T, pop, lin } = KT, T_TIGA = T('tiga', 0.1), T_MARAH = T('marah', 2.6), T_FOKUS = T('fokus', 3.8), T_LUPA = T('lupa', 4.8);
  cue(T_TIGA + 0.2, 'thud', -6); cue(T_MARAH - 0.3, 'pop', -4); cue(T_FOKUS - 0.3, 'pop', -4); cue(T_LUPA, 'pop', -4);
  const muka = (o, bg) => c => { c.beginPath(); c.arc(0, 0, 170, 0, 7); c.fillStyle = bg; c.fill(); KT.out(c, 10); KT.kepala(c, 0, 14, 0.82, 0, o); };
  SC.utama = { back(T_, K, t) {
    L.buku(K, t);
    L.labelSobek(K, 'BUTUH ISTIRAHAT?', 590, 640, -3, pop(t, T_TIGA + 0.2), { size: 62 }); L.selotip(K, 300, 588, 170, -24, '#ffd23f', lin(t, T_TIGA + 0.4, 0.2)); L.selotip(K, 900, 690, 150, 18, '#7fd8c8', lin(t, T_TIGA + 0.5, 0.2));
    const A = [[330, 900, -6, T_MARAH - 0.3, 'GAMPANG MARAH', '#ffd0d0', { hair: 'pendek', mouth: 'sedih', lid: 0.45, look: [0, 0.2] }, '#ff9a9a'], [790, 1190, 5, T_FOKUS - 0.3, 'SUSAH FOKUS', '#d0e4ff', { hair: 'ikal', mouth: 'o', look: [0.9, -0.7] }, '#9fd0ff'], [330, 1470, -4, T_LUPA, 'LUPA SENANG', '#e4d8ff', { hair: 'panjang', hairCol: '#5a2d1a', mouth: 'datar', lid: 0.3, look: [0, 0.6] }, '#d9c2ff']];
    A.forEach(([x, y, r, t0, s, bg, o, st], i) => { const kanan = i % 2 === 0;
      L.tempel(K, x, y, 360, 360, r, pop(t, t0), muka(o, bg)); L.nomor(K, i + 1, x - 150, y - 150, pop(t, t0 + 0.15));
      L.spidol(K, s.split(' ')[0], kanan ? x + 350 : x - 350, y - 30, 62, lin(t, t0 + 0.25, 0.3), { stabilo: st, align: 'center', rot: -2 }); L.spidol(K, s.split(' ')[1], kanan ? x + 350 : x - 350, y + 44, 62, lin(t, t0 + 0.4, 0.3), { stabilo: st, align: 'center', rot: -2 }); });
  } };
})();
