// Tes kit KAPUR: "Rumus kecewa itu sederhana: harapan, dikurangi kenyataan."
(() => {
  const P = KT.kapur, { T, lin } = KT, T_KEC = T('kecewa', 0.4), T_HAR = T('harapan', 2.2), T_KUR = T('dikurangi', 3.0), T_NYA = T('kenyataan', 3.6);
  cue(T_KEC, 'tick', -6); cue(T_HAR, 'whoosh', -8); cue(T_NYA, 'thud', -6);
  SC.utama = { back(T_, K, t) {
    P.papan(K, t);
    P.tulis(K, 'KECEWA =', 540, 640, lin(t, T_KEC - 0.1, 0.5), { size: 110, col: 'kuning' }); P.gores(K, [[250, 712], [830, 706]], lin(t, T_KEC + 0.4, 0.3), { col: 'kuning', lw: 7 });
    P.gores(K, [[120, 1420], [960, 1420]], lin(t, T_HAR - 0.5, 0.4));
    P.batang(K, 170, 1420, 190, 560, E.outCubic(lin(t, T_HAR, 0.6)), { col: 'biru' }); P.tulis(K, 'HARAPAN', 265, 1480, lin(t, T_HAR + 0.2, 0.4), { size: 46, col: 'biru' });
    P.tulis(K, '−', 455, 1180, lin(t, T_KUR, 0.2), { size: 130 });
    P.batang(K, 540, 1420, 190, 150, E.outCubic(lin(t, T_NYA, 0.4)), { col: 'hijau' }); P.tulis(K, 'KENYATAAN', 635, 1480, lin(t, T_NYA + 0.2, 0.4), { size: 46, col: 'hijau' });
    const g = lin(t, T_NYA + 0.5, 0.5); P.gores(K, [[760, 866], [800, 866], [800, 1266], [760, 1266]], g, { col: 'merah', lw: 7 }); P.panah(K, 930, 1010, 815, 1066, lin(t, T_NYA + 0.8, 0.3), { col: 'merah', lengkung: -0.3 });
    P.lingkar(K, 455, 640, 270, 100, lin(t, T_NYA + 1.0, 0.4), { col: 'merah', lw: 7 });
    P.orang(K, 930, 1420, 0.62, t, { mouth: t > T_NYA ? 'sedih' : 'datar', look: [-0.8, t > T_NYA ? 0.6 : -0.6], armL: t > T_NYA ? [120, 100] : [200, 230] }); P.debu(K, 635, 1280, t - T_NYA);
  } };
})();
