// Tes kit ARSIP: "Rahasia orang yang uangnya selalu cukup: mereka tahu, ke mana uangnya pergi."
(() => {
  const A = KT.arsip, { T, lin, pop } = KT, T_RAH = T('rahasia', 0.1), T_ORANG = T('orang', 0.9), T_TAHU = T('tahu', 3.4), T_PERGI = T('pergi', 4.8);
  cue(0.2, 'whoosh', -6); cue(T_ORANG, 'tick', -8); cue(T_TAHU, 'whoosh', -6); cue(T_PERGI + 0.3, 'stamp', -2); kick(T_PERGI + 0.3, 0.6, 0.6);
  SC.utama = { back(T_, K, t) {
    A.meja(K, t); A.map(K, lin(t, 0, 0.5), { label: 'BERKAS 017' });
    A.dokumen(K, 520, 1120, 860, 1000, -2, lin(t, 0.25, 0.6), (c, w) => {
      A.kop(c, w, { judul: 'LAPORAN PENGAMATAN', no: 'No. 017 / DOMPET', tingkat: 'RAHASIA' });
      A.ketik(c, 'SUBJEK :', 50, 260, t, T_ORANG - 0.2, { tebal: true }); A.ketik(c, 'orang yang uangnya', 250, 260, t, T_ORANG); A.ketik(c, 'selalu cukup.', 250, 310, t, T_ORANG + 0.6);
      A.ketik(c, 'GAJI   :', 50, 400, t, T_ORANG + 1.1, { tebal: true }); A.ketik(c, 'biasa saja.', 250, 400, t, T_ORANG + 1.3);
      A.ketik(c, 'METODE :', 50, 490, t, T_TAHU - 0.9, { tebal: true }); A.ketik(c, 'MENCATAT', 250, 490, t, 0, { cps: 0, tebal: true, size: 44 }); A.ketik(c, 'PENGELUARAN', 250, 548, t, 0, { cps: 0, tebal: true, size: 44 });
      A.sensor(c, 240, 462, 420, 112, lin(t, T_TAHU, 0.6));
      for (let i = 0; i < 5; i++) { c.fillStyle = 'rgba(28,26,23,0.45)'; c.fillRect(50, 680 + i * 46, 760 - (i === 4 ? 300 : 0), 8); } c.fillStyle = '#111'; c.fillRect(50, 930, 340, 34);
    });
    A.foto(K, 790, 1330, 330, 6, lin(t, T_ORANG + 0.8, 0.4), c => KT.kepala(c, 0, 20, 0.78, t, { hair: 'pendek', mouth: 'senyum', look: [-0.4, 0.3] }), 'subjek, tgl 25');
    A.cap(K, 'TERBONGKAR', 470, 1420, pop(t, T_PERGI + 0.3, 0.2), { rot: -12, size: 110 });
  } };
})();
