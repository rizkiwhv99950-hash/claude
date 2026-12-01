// Tes kit TERMINAL: "Otakmu itu komputer. Overthinking cuma satu program, yang lupa kamu tutup."
(() => {
  const M = KT.terminal, { T, lin } = KT, T_OTAK = T('otakmu', 0.1), T_OVER = T('overthinking', 2.0), T_PROG = T('program', 3.4), T_LUPA = T('lupa', 4.4), T_TUTUP = T('tutup', 5.2);
  cue(T_OVER, 'tick', -6); cue(T_LUPA, 'thud', -5); cue(T_TUTUP + 0.3, 'stamp', -5);
  const D = [
    { t0: 0.1, awalan: '> ', s: 'cek otak --malam', ketik: 22 },
    { t0: T_OTAK + 1.0, s: 'memindai proses...', col: 'redup' },
    { t0: T_OVER, s: 'overthinking.exe     AKTIF', col: 'kuning' },
    { t0: T_OVER + 0.3, s: t => 'CPU ' + M.bar(0.97 * lin(t, T_OVER + 0.3, 0.9), 14), col: 'merah' },
    { t0: T_PROG, s: 'tidur.exe            MENUNGGU', col: 'redup' },
    { t0: T_LUPA, s: 'dibuka sejak: 3 tahun lalu', col: 'kuning' },
    { t0: T_TUTUP - 0.7, awalan: '> ', s: 'tutup overthinking.exe', ketik: 30 },
    { t0: T_TUTUP + 0.3, s: 'GAGAL: kamu belum siap.', col: 'merah' },
  ];
  SC.utama = { back(T_, K, t) {
    M.layar(K, t, { judul: 'OTAK v1.0', kanan: '02:14' }); M.baris(K, t, D, { y: 600 });
    M.wajah(K, 540, 1330, 150, t >= T_TUTUP + 0.3 ? 'sedih' : t >= T_OVER ? 'panik' : 'datar', t, { col: t >= T_OVER ? 'kuning' : 'hijau', label: 'KAMU' });
    M.glitch(K, t, T_TUTUP + 0.3); M.garisLayar(K, t);
  } };
})();
