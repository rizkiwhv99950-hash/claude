// Tes kit CAT AIR: "Rindu itu seperti hujan. Datangnya pelan-pelan, lalu semuanya basah."
(() => {
  const A = KT.catair, { T, lin } = KT, T_RINDU = T('rindu', 0.1), T_HUJAN = T('hujan', 1.6), T_PELAN = T('pelan-pelan', 3.0), T_BASAH = T('basah', 4.8);
  cue(T_HUJAN, 'whoosh', -10);
  SC.utama = { back(T_, K, t) {
    A.kertas(K, t);
    A.noda(K, 540, 800, 520, '#8fa9c9', lin(t, 0.1, 2.2), 2, { sy: 0.6 }); A.noda(K, 300, 720, 300, '#6f86ad', lin(t, T_HUJAN - 0.3, 2.0), 5, { sy: 0.55 }); A.noda(K, 800, 760, 320, '#7d93b8', lin(t, T_HUJAN, 2.0), 8, { sy: 0.5 });
    A.sapuan(K, 60, 1450, 1020, 1440, 110, '#9ab39a', lin(t, 0.4, 1.4), 3); A.tinta(K, [[80, 1392], [400, 1386], [700, 1394], [1000, 1388]], lin(t, 1.0, 1.2));
    A.sosok(K, 250, 1400, 0.95, '#4a4266', lin(t, T_RINDU + 0.3, 1.2), { tunduk: true }); A.sosok(K, 850, 1400, 0.8, '#6a5a7a', lin(t, T_RINDU + 0.9, 1.2), { payung: '#d8454f' });
    if (t >= T_HUJAN - 0.2) { K.save(); K.globalAlpha = lin(t, T_HUJAN - 0.2, 1.2) * (0.4 + 0.6 * lin(t, T_PELAN, 1.5)); A.hujan(K, t, '#4f6f96', 70); K.restore(); }
    A.noda(K, 300, 1500, 260, '#7f9cc0', lin(t, T_BASAH - 0.3, 1.6), 11, { sy: 0.22, a: 0.2 }); A.noda(K, 760, 1530, 320, '#7f9cc0', lin(t, T_BASAH, 1.6), 13, { sy: 0.2, a: 0.2 }); A.percik(K, 300, 1480, '#5b7fa6', lin(t, T_BASAH, 0.8), 4);
    A.tulis(K, 'rindu', 250, 960, 110, lin(t, T_RINDU + 0.4, 1.4));
  } };
})();
