// Tes kit KARTU: "Jam dua pagi. Si Otak: logika sembilan puluh. Si Hati: nekat sembilan puluh sembilan. Tebak, siapa yang menang."
(() => {
  const C = KT.kartu, { T, pop, lin, ease } = KT, T_OTAK = T('otak', 1.2), T_HATI = T('hati', 3.4), T_MENANG = T('menang', 6.4);
  cue(T_OTAK, 'whoosh', -6); cue(T_HATI, 'whoosh', -6); cue(T_HATI + 0.5, 'thud', -5); cue(T_MENANG, 'stamp', -3); kick(T_MENANG, 0.7, 0.7);
  SC.utama = { back(T_, K, t) {
    C.meja(K, t); const w = ease(t, T_MENANG, 0.4);
    C.sinarMenang(K, 770, 1060, 520, t, pop(t, T_MENANG, 0.4));
    C.kartu(K, 290 - 40 * w, 1060 + 30 * w, 450 - 60 * w, pop(t, T_OTAK - 0.1), { warna: '#4c7dff', nama: 'SI OTAK', tipe: 'L', bg: '#cfe3ff', rot: -4 - 6 * w, balik: lin(t, T_OTAK, 0.4), redup: w,
      gambar: c => KT.otak(c, 0, 20, 0.5, t, { worry: w > 0.5, sweat: w > 0.5 }), stat: [['LOGIKA', 90], ['NEKAT', 12], ['TIDUR', 80]], pStat: lin(t, T_OTAK + 0.4, 0.6), kutipan: '"Besok kerja."' });
    C.kartu(K, 790 - 20 * w, 1060 - 20 * w, 450 + 70 * w, pop(t, T_HATI - 0.1), { warna: '#ff4d6d', nama: 'SI HATI', tipe: 'N', bg: '#ffd9e2', rot: 4 - 2 * w, balik: lin(t, T_HATI, 0.4), kilau: t,
      gambar: c => KT.hati(c, 0, 0, 0.5, t, { love: w > 0.5, reach: w > 0.5 ? [[-200, -160], [200, -160]] : null }), stat: [['LOGIKA', 8], ['NEKAT', 99], ['TIDUR', 3]], pStat: lin(t, T_HATI + 0.4, 0.6), kutipan: '"Chat aja dulu."' });
    C.vs(K, 'VS', 540, 1060, pop(t, T_HATI + 0.5) * (1 - w));
    C.pita(K, 'MENANG', 770, 640, pop(t, T_MENANG + 0.15));
  } };
})();
