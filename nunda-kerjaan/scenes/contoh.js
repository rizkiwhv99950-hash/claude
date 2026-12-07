// Tes kit CHAT: "Dia bilang, lima menit lagi. Itu tiga jam yang lalu."
(() => {
  const C = KT.chat, { T } = KT, T_LIMA = T('lima', 0.9), T_TIGA = T('tiga', 2.8), T_LALU = T('lalu', 3.8, T_TIGA);
  const D = [
    { t0: -1, sisi: 'aku', teks: 'Udah di mana?', jam: '19.02', centang: 2, tDibaca: 0.25 },
    { t0: 0.3, t1: T_LIMA, mengetik: true },
    { t0: T_LIMA, sisi: 'dia', teks: '5 menit lagi yaa', jam: '19.03' },
    { t0: T_TIGA - 0.15, pemisah: '3 JAM KEMUDIAN' },
    { t0: T_TIGA + 0.3, sisi: 'aku', teks: 'Halo?', jam: '22.07', centang: 1 },
    { t0: T_LALU, sisi: 'aku', teks: 'Ini 5 menit versi planet mana?', jam: '22.08', centang: 1 },
  ];
  cue(T_LIMA, 'pop', -4); cue(T_TIGA + 0.3, 'pop', -6); cue(T_LALU, 'pop', -4);
  SC.utama = { back(T_, K, t) {
    C.layar(K, t); C.pesan(K, t, D);
    C.bingkai(K, t, { nama: 'Dia', status: t < T_TIGA ? 'online' : 'terakhir dilihat 19.03', ketik: 'Ketik pesan', avatar: c => KT.kepala(c, 0, 6, 0.3, t, { hair: 'panjang', hairCol: '#5a2d1a', mouth: 'senyum' }) });
  } };
})();
