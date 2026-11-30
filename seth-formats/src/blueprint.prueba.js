// Tes kit BLUEPRINT: "Rancangan menabung: gaji masuk, sisihkan dulu, sisanya baru belanja."
(() => {
  const B = KT.blueprint, { T, lin } = KT, T_GAJI = T('gaji', 1.4), T_SISIH = T('sisihkan', 2.6), T_BEL = T('belanja', 4.6);
  cue(T_GAJI, 'tick', -6); cue(T_SISIH, 'pop', -6); cue(T_BEL, 'pop', -6);
  SC.utama = { back(T_, K, t) {
    B.kertas(K, t);
    B.tangki(K, 400, 640, 280, 220, lin(t, T_GAJI - 0.5, 0.5), 0.9 - 0.75 * lin(t, T_SISIH + 0.4, 2.6), { label: 'GAJI', fase: t * 3 });
    B.pipa(K, [[540, 860], [540, 1000]], lin(t, T_GAJI + 0.2, 0.3), { alir: t }); B.katup(K, 540, 1010, lin(t, T_SISIH - 0.3, 0.25), { label: 'ATUR DULU', dx: 170, dy: 8 });
    B.pipa(K, [[540, 1036], [540, 1110], [250, 1110], [250, 1200]], lin(t, T_SISIH, 0.4), { alir: t });
    B.tangki(K, 130, 1200, 240, 260, lin(t, T_SISIH - 0.1, 0.4), 0.8 * lin(t, T_SISIH + 0.4, 1.2), { label: '', sub: 'TABUNGAN', fase: t * 3 });
    B.pipa(K, [[540, 1110], [830, 1110], [830, 1200]], lin(t, T_BEL - 0.5, 0.4), { alir: t });
    B.tangki(K, 710, 1200, 240, 260, lin(t, T_BEL - 0.6, 0.4), 0.55 * lin(t, T_BEL, 1.0), { label: '', sub: 'BELANJA', fase: t * 3 + 2 });
    B.dimensi(K, 100, 1200, 100, 1460, '1', lin(t, T_SISIH + 0.5, 0.4), { off: -30 }); B.dimensi(K, 980, 1200, 980, 1460, '2', lin(t, T_BEL + 0.2, 0.4), { off: 30 });
    B.catatan(K, 'masuk di sini', 700, 600, 680, 700, lin(t, T_GAJI, 0.5)); B.blokJudul(K, { judul: 'ALUR GAJI', skala: 'SKALA 1 : 1 BULAN', no: 'No. 01' });
  } };
})();
