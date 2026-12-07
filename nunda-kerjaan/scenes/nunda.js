// "Kenapa kita suka nunda kerjaan": layar chat. Bos nagih laporan, kamu kabur ke HP,
// Si Otak ngaku kalau nunda itu cara kabur dari rasa nggak enak, lalu nyatet "kabur = enak" dan malamnya terulang.
(() => {
  const C = KT.chat, { T, txt, ease, pop } = KT;
  // ---- waktu dari kata ----
  const T_BESOK = T('besok', 0.68), T_SCROLL = T('scroll', 3.04), T_MALEM = T('malem', 4.48);
  const T_KENAPA = T('Kenapa', 5.16), T_JAWAB = T('Jawabannya', 7.04), T_RASA0 = T('perasaan', 8.52);
  const T_PSI = T('Psikolog', 9.48), T_KABUR = T('kabur', 12.68), T_ENAK = T('enak', 13.8, T_KABUR);
  const T_BOSEN = T('bosen', 15.32), T_TAKUT = T('takut', 17.08), T_JELEK = T('jelek', 17.88);
  const T_BUKA = T('buka', 18.88), T_ILANG = T('ilang', 20.8), T_LEGA = T('lega', 22.0);
  const T_OTAK2 = T('Otak', 22.76, T_LEGA), T_NYATET = T('nyatet', 23.08, T_LEGA), T_KABUR2 = T('kabur', 23.84, T_NYATET), T_ENAK2 = T('enak', 24.68, T_KABUR2);
  const T_MAKA = T('Makanya', 25.56), T_MALEM2 = T('malem', 26.68, T_MAKA), T_ULANG = T('ulang', 27.32, T_MAKA);
  const T_LAGI = T('lagi', 27.64, T_ULANG), T_LAGI2 = T('lagi', 28.68, T_LAGI + 0.2);

  // dorongan kamera pelan per adegan + goyang kecil, supaya layar chat tidak beku
  const dorong = (K, t, t0, t1, fn) => { const u = Math.max(0, Math.min(1, (t - t0) / Math.max(0.5, t1 - t0))), z = 1 + 0.06 * KT.ease(u, 0, 1) + 0.006 * Math.sin(t * 1.3);
    K.save(); K.translate(540, 760); K.rotate(Math.sin(t * 0.9) * 0.006); K.scale(z, z); K.translate(-540, -760); fn(); K.restore(); };
  const UNGU = '#5b3fd6', PINK = '#ff5fa2', INK = '#182420';

  // ---- properti buatan sendiri ----
  // berkas laporan: lembar dengan sudut terlipat dan progres halaman
  function laporan(K, x, y, s, isi, t) {
    K.save(); K.translate(x, y); K.scale(s, s); K.rotate(Math.sin(t * 2.1) * 0.04);
    K.beginPath(); K.moveTo(-90, -120); K.lineTo(50, -120); K.lineTo(90, -80); K.lineTo(90, 120); K.lineTo(-90, 120); K.closePath();
    K.fillStyle = '#fff'; K.fill(); K.strokeStyle = INK; K.lineWidth = 8; K.lineJoin = 'round'; K.stroke();
    K.beginPath(); K.moveTo(50, -120); K.lineTo(50, -80); K.lineTo(90, -80); K.stroke();
    K.strokeStyle = '#c9c2e6'; K.lineWidth = 7; K.lineCap = 'round';
    for (let i = 0; i < 5; i++) { const w = i < isi ? 130 : 0; if (w) { K.beginPath(); K.moveTo(-60, -50 + i * 34); K.lineTo(-60 + w, -50 + i * 34); K.stroke(); } }
    txt(K, 'LAPORAN', 0, -88, { size: 30, color: UNGU, weight: 900 });
    K.restore();
  }
  // jam dinding mini: jarum mengejar jam 12
  function jam(K, x, y, r, menit, t) {
    K.save(); K.translate(x, y);
    K.beginPath(); K.arc(0, 0, r, 0, 7); K.fillStyle = '#fff'; K.fill(); K.strokeStyle = INK; K.lineWidth = 8; K.stroke();
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; K.beginPath(); K.moveTo(Math.sin(a) * r * 0.78, -Math.cos(a) * r * 0.78); K.lineTo(Math.sin(a) * r * 0.9, -Math.cos(a) * r * 0.9); K.lineWidth = 5; K.stroke(); }
    const aj = (menit / 720) * Math.PI * 2, am = (menit / 60) * Math.PI * 2;
    K.lineCap = 'round'; K.lineWidth = 10; K.beginPath(); K.moveTo(0, 0); K.lineTo(Math.sin(aj) * r * 0.5, -Math.cos(aj) * r * 0.5); K.stroke();
    K.strokeStyle = PINK; K.lineWidth = 7; K.beginPath(); K.moveTo(0, 0); K.lineTo(Math.sin(am) * r * 0.75, -Math.cos(am) * r * 0.75); K.stroke();
    K.beginPath(); K.arc(0, 0, 9, 0, 7); K.fillStyle = INK; K.fill();
    K.restore();
  }
  // HP yang memancarkan cahaya: thumbnail video berganti-ganti
  function hp(K, x, y, s, t, nyala) {
    K.save(); K.translate(x, y); K.scale(s, s); K.rotate(-0.08 + Math.sin(t * 1.7) * 0.03);
    if (nyala > 0) { const g = K.createRadialGradient(0, 0, 30, 0, 0, 260); g.addColorStop(0, `rgba(255,220,120,${0.55 * nyala})`); g.addColorStop(1, 'rgba(255,220,120,0)'); K.fillStyle = g; K.fillRect(-280, -280, 560, 560); }
    K.beginPath(); K.roundRect(-80, -150, 160, 300, 28); K.fillStyle = '#26203f'; K.fill(); K.strokeStyle = INK; K.lineWidth = 8; K.stroke();
    K.save(); K.beginPath(); K.roundRect(-66, -128, 132, 256, 16); K.clip();
    const geser = (t * 220) % 128, warna = ['#ff8a5b', '#4dd6c1', '#ffd23f', '#a78bfa', PINK];
    for (let i = 0; i < 4; i++) { const yy = -128 + i * 128 - geser, k = Math.floor((t * 220) / 128) + i; K.fillStyle = warna[((k % 5) + 5) % 5]; K.fillRect(-66, yy, 132, 124);
      K.beginPath(); K.moveTo(-14, yy + 44); K.lineTo(20, yy + 62); K.lineTo(-14, yy + 80); K.closePath(); K.fillStyle = 'rgba(255,255,255,0.9)'; K.fill(); }
    K.restore(); K.restore();
  }
  // catatan tempel di kepala Si Otak: "KABUR = ENAK" + centang
  function catatan(K, x, y, a, t) {
    if (a <= 0) return;
    const s = 0.4 + 0.6 * a;
    K.save(); K.translate(x, y); K.scale(s, s); K.rotate(-0.06 + Math.sin(t * 2.3) * 0.02); K.globalAlpha = Math.min(1, a * 1.4);
    K.fillStyle = 'rgba(0,0,0,0.18)'; K.fillRect(-300, -170, 610, 360);
    K.fillStyle = '#ffe873'; K.fillRect(-310, -185, 610, 360); K.strokeStyle = INK; K.lineWidth = 8; K.strokeRect(-310, -185, 610, 360);
    K.fillStyle = 'rgba(255,95,162,0.55)'; K.fillRect(-90, -210, 180, 50);
    K.strokeStyle = 'rgba(91,63,214,0.25)'; K.lineWidth = 4; for (let i = 0; i < 4; i++) { K.beginPath(); K.moveTo(-280, -80 + i * 70); K.lineTo(270, -80 + i * 70); K.stroke(); }
    txt(K, 'CATATAN OTAK', -5, -118, { size: 40, color: UNGU, weight: 900 });
    const tulis = Math.max(0, Math.min(1, (t - T_KABUR2) / Math.max(0.3, T_ENAK2 + 0.4 - T_KABUR2))), kal = 'KABUR = ENAK', n = Math.round(kal.length * tulis);
    txt(K, kal.slice(0, n), -5, 10, { size: 78, color: INK, weight: 900 });
    const c = pop(t, T_ENAK2 + 0.25, 0.3); if (c > 0) { K.save(); K.translate(200, 110); K.scale(c, c); K.strokeStyle = '#2bb673'; K.lineWidth = 18; K.lineCap = 'round'; K.lineJoin = 'round'; K.beginPath(); K.moveTo(-40, 0); K.lineTo(-10, 30); K.lineTo(50, -40); K.stroke(); K.restore(); }
    K.restore();
  }
  // kartu kutipan peneliti (pesan terusan)
  function kutipan(K, x, y, a, t) {
    if (a <= 0) return;
    K.save(); K.translate(x, y); const s = 0.6 + 0.4 * a; K.scale(s, s); K.globalAlpha = Math.min(1, a * 1.5);
    K.beginPath(); K.roundRect(-480, -110, 960, 220, 30); K.fillStyle = '#fff'; K.shadowColor = 'rgba(0,0,0,0.15)'; K.shadowBlur = 14; K.fill(); K.shadowColor = 'transparent';
    K.fillStyle = PINK; K.fillRect(-480, -110, 16, 220);
    txt(K, 'Diteruskan · Psikolog Tim Pychyl', -430, -58, { size: 32, weight: 700, color: '#8a938f', align: 'left' });
    txt(K, 'Nunda = kabur dari', -430, 6, { size: 54, weight: 900, color: INK, align: 'left' });
    txt(K, 'rasa nggak enak', -430, 66, { size: 54, weight: 900, color: PINK, align: 'left' });
    K.restore();
  }

  const avBos = c => KT.kepala(c, 0, 8, 0.3, 0, { hairCol: '#3a2a1a', mouth: 'datar' });
  const avOtak = t => c => KT.otak(c, 0, 18, 0.2, t, {});

  // ---- adegan 1: bos nagih, kamu kabur ke HP ----
  const D1 = [
    { t0: -1, sisi: 'dia', teks: 'Laporan buat besok pagi aman ya?', jam: '16.02' },
    { t0: 0.15, t1: T_BESOK, mengetik: true },
    { t0: T_BESOK, sisi: 'aku', teks: 'Aman, Pak! Siap', jam: '16.03', centang: 2, tDibaca: T_BESOK + 0.7 },
    { t0: T_SCROLL - 0.1, pemisah: '20.15 · scroll dikit' },
    { t0: T_MALEM - 0.05, pemisah: '23.58 · LAPORAN: 0 HALAMAN' },
  ];
  cue(T_BESOK, 'pop', -5); cue(T_BESOK + 0.7, 'tick', -8); cue(T('tapi', 1.8), 'whoosh', -10); cue(T_SCROLL - 0.1, 'whoosh', -8); cue(T_MALEM, 'stamp', -4); kick(T_MALEM, 0.45, 0.35);
  SC.bos = { back(T_, K, t) {
    dorong(K, t, 0, T_KENAPA, () => {
    C.layar(K, t); C.pesan(K, t, D1);
    // HP dan jam di sisi kanan chat saat kamu kabur
    const a = ease(t, T_SCROLL - 0.2, 0.4);
    K.save(); K.globalAlpha = ease(t, 0, 0.4); laporan(K, 520, 1060 + Math.sin(t * 3) * 6, 0.7, 0, t); K.restore();
    { const m0 = 16 * 60 + 3 + Math.max(0, t) * 40; if (a < 1) { K.save(); K.globalAlpha = (1 - a) * ease(t, 0, 0.4); jam(K, 250, 1010, 105, m0, t); K.restore(); } }
    if (a > 0) { K.save(); K.globalAlpha = a; hp(K, 820, 980 + (1 - a) * 200, 0.9, t, a);
      const menit = 20 * 60 + 15 + Math.max(0, Math.min(1, (t - T_SCROLL) / Math.max(0.3, T_MALEM - T_SCROLL))) * (3 * 60 + 43);
      jam(K, 250, 1010, 105, menit, t); K.restore(); }
    C.bingkai(K, t, { nama: 'Pak Bos', status: t < T_SCROLL ? 'online' : 'terakhir dilihat 16.03', ketik: 'Ketik pesan', avatar: avBos });
    C.notif(K, t, T_SCROLL + 0.15, { judul: 'Video baru buat kamu', teks: '10 fakta kucing yang bikin kaget', lama: 1.1 });
    });
  } };

  // ---- adegan 2: curhat ke Si Otak ----
  const D2 = [
    { t0: T_KENAPA - 0.05, sisi: 'aku', teks: 'Kenapa sih aku suka nunda?', jam: '23.59', centang: 2, tDibaca: T_KENAPA + 0.6 },
    { t0: T_KENAPA + 0.9, t1: T_JAWAB, mengetik: true },
    { t0: T_JAWAB, sisi: 'dia', teks: 'Jawabannya ada di...', jam: '23.59' },
    { t0: T_RASA0, sisi: 'dia', teks: 'PERASAAN kamu', jam: '23.59' },
    { t0: T_PSI, t1: T_PSI + 0.9, mengetik: true },
    { t0: T_BOSEN - 0.1, sisi: 'dia', teks: 'Kerjaannya bikin bosen', jam: '00.00' },
    { t0: T_TAKUT - 0.05, sisi: 'dia', teks: 'atau kamu takut hasilnya jelek', jam: '00.00' },
    { t0: T_BUKA - 0.05, sisi: 'aku', teks: '*buka HP*', jam: '00.01', centang: 2, tDibaca: T_BUKA + 0.4 },
    { t0: T_LEGA - 0.05, sisi: 'dia', teks: 'AAAH LEGA', jam: '00.01' },
  ];
  cue(T_KENAPA, 'pop', -6); cue(T_KENAPA + 0.9, 'type', -10); cue(T_JAWAB, 'pop', -7); cue(T_RASA0, 'pop', -3); kick(T_RASA0, 0.35, 0.2);
  cue(T_PSI + 0.95, 'whoosh', -8); cue(T('otak', 12.36, T_PSI) , 'tick', -9); cue(T_KABUR, 'thud', -4); kick(T_KABUR, 0.5, 0.4);
  cue(T_ENAK, 'thud', -8); cue(T('Kerjaannya', 14.52), 'swoosh', -10); cue(T_BOSEN, 'pop', -6); cue(T_TAKUT, 'pop', -6); cue(T_BUKA, 'click', -6); cue(T_BUKA + 0.15, 'whoosh', -8); cue(T_ILANG, 'shimmer', -9); kick(T_ILANG, 0.3, 0.15); cue(T_LEGA, 'shimmer', -4);
  SC.otak = { back(T_, K, t) {
    dorong(K, t, T_KENAPA, T_OTAK2, () => {
    C.layar(K, t, { warna: { bg: '#fdeef5' } });
    // Si Hati muncul di kata "perasaan", lalu minggir saat kutipan datang
    const hs = Math.min(pop(t, T_RASA0, 0.4), 1 - ease(t, T_PSI + 0.6, 0.3));
    if (hs > 0) { K.save(); K.globalAlpha = Math.min(1, hs); KT.hati(K, 720, 980, 0.5 * hs, t, { sedih: true, lx: -0.5 }); K.restore(); }
    // kutipan peneliti tampil di atas daftar selama "nunda itu cara otak kabur..."
    const q = Math.min(pop(t, T_PSI + 0.95, 0.35), 1 - ease(t, T_BOSEN - 0.35, 0.3));
    const daftar = q > 0.02 ? D2.filter(m => m.t0 < T_PSI) : D2;
    C.pesan(K, t, daftar);
    if (q > 0) { K.save(); K.fillStyle = `rgba(253,238,245,${0.85 * q})`; K.fillRect(0, 240, 1080, 1010); K.restore();
      kutipan(K, 540, 620, q, t);
      // Si Otak kabur: lari ke kanan, garis kecepatan ke kiri (berlawanan arah gerak)
      const k = ease(t, T_KABUR - 0.1, 0.9), x = 300 + k * 520;
      K.save(); K.globalAlpha = q; K.strokeStyle = 'rgba(91,63,214,0.35)'; K.lineWidth = 10; K.lineCap = 'round';
      for (let i = 0; i < 4; i++) { K.beginPath(); K.moveTo(x - 190 - i * 30, 960 + i * 50); K.lineTo(x - 320 - i * 30 - k * 80, 960 + i * 50); K.stroke(); }
      KT.otak(K, x, 1000, 0.55, t, { worry: true, sweat: true, lx: 0.6 }); K.restore(); }
    // buka HP: layar redup, HP besar bersinar sampai rasa nggak enaknya ilang
    const h = Math.min(pop(t, T_BUKA + 0.15, 0.35), 1 - ease(t, T_LEGA - 0.2, 0.25));
    if (h > 0) { K.save(); K.fillStyle = `rgba(38,32,63,${0.9 * h})`; K.fillRect(0, 240, 1080, 1010);
      K.globalAlpha = h; hp(K, 540, 760, 1.9, t, 0.4 + 0.6 * ease(t, T_ILANG - 0.2, 0.6));
      // awan kelabu "rasa nggak enak" memudar saat kata ilang
      const aw = 1 - ease(t, T_ILANG - 0.1, 0.5);
      if (aw > 0) { K.globalAlpha = h * aw; for (const [ax, ay, ar] of [[250, 450, 70], [320, 420, 90], [400, 455, 70]]) { K.beginPath(); K.arc(ax, ay - (1 - aw) * 80, ar, 0, 7); K.fillStyle = '#8a8798'; K.fill(); } }
      K.restore(); }
    // Si Otak kecil di pojok kanan: takut (alis cemas, keringat, gemetar) lalu lega (hembusan napas)
    const ot = Math.min(pop(t, T_TAKUT - 0.1, 0.3), 1 - ease(t, T_BUKA, 0.2));
    if (ot > 0) { K.save(); K.globalAlpha = ot; KT.otak(K, 880, 1080, 0.42 * ot, t, { worry: true, sweat: true, lx: -0.4 }); K.restore(); KT.ekspresi.tandai('takut'); }
    const lg = pop(t, T_LEGA - 0.05, 0.3);
    if (lg > 0) { K.save(); K.globalAlpha = Math.min(1, lg); const tr = Math.sin(Math.min(1, (t - T_LEGA) / 0.6) * Math.PI) * 14;
      KT.otak(K, 880, 1150 + tr, 0.36 * lg, t, { lx: 0, ly: 0.3 }); KT.ekspresi.kepul(K, 825, 1155 + tr, t, 1, -1, 3); K.restore(); KT.ekspresi.tandai('lega'); }
    C.bingkai(K, t, { nama: 'Si Otak', status: t > T_PSI && t < T_PSI + 1 ? 'mengetik...' : 'online', ketik: 'Curhat ke otak...', avatar: avOtak(t) });
    });
  } };

  // ---- adegan 3: Si Otak nyatet ----
  cue(T_NYATET, 'type', -6); cue(T_ENAK2 + 0.25, 'ding', -4); kick(T_ENAK2 + 0.25, 0.4, 0.25);
  SC.catat = { back(T_, K, t) {
    dorong(K, t, T_OTAK2, T_MAKA, () => {
    C.layar(K, t, { warna: { bg: '#fdeef5' } });
    KT.otak(K, 540 + Math.sin(t * 3) * 10, 1010, 0.6, t, { lx: -0.2, ly: -0.5, hold: c => { c.save(); c.rotate(-0.4); c.fillStyle = '#ffd23f'; c.fillRect(-12, -110, 24, 150); c.strokeStyle = INK; c.lineWidth = 7; c.strokeRect(-12, -110, 24, 150); c.restore(); } });
    catatan(K, 540, 560, pop(t, T_NYATET - 0.05, 0.35), t);
    C.bingkai(K, t, { nama: 'Si Otak', status: 'lagi nyatet...', ketik: 'Curhat ke otak...', avatar: avOtak(t) });
    });
  } };

  // ---- adegan 4: besok malem terulang, dan lagi ----
  const D4 = [
    { t0: -1, sisi: 'dia', teks: 'Laporannya mana?', jam: '08.05' },
    { t0: -1, sisi: 'aku', teks: 'Malam ini beres, Pak!', jam: '08.06', centang: 2, tDibaca: -0.5 },
    { t0: T_MALEM2 - 0.1, pemisah: 'BESOK, 23.58' },
    { t0: T_ULANG, sisi: 'aku', teks: '*buka HP*', jam: '23.58', centang: 1 },
    { t0: T_LAGI2 - 0.1, pemisah: 'LUSA, 23.58' },
    { t0: T_LAGI2 + 0.25, sisi: 'aku', teks: '*buka HP*', jam: '23.58', centang: 1 },
  ];
  cue(T_MALEM2, 'stamp', -5); cue(T_ULANG, 'pop', -6); cue(T_LAGI2, 'stamp', -3); kick(T_LAGI2, 0.55, 0.4);
  SC.ulang = { back(T_, K, t) {
    dorong(K, t, T_MAKA, T_LAGI2 + 0.9, () => {
    C.layar(K, t); C.pesan(K, t, D4);
    // jam kembali berputar ke tengah malam setiap kata "lagi"
    const lp = ease(t, T_LAGI - 0.2, 0.5) + ease(t, T_LAGI2 - 0.2, 0.5);
    K.save(); K.globalAlpha = ease(t, T_MAKA, 0.4); jam(K, 830, 1060, 110, 23 * 60 + 58 + lp * 720, t); laporan(K, 600, 1100, 0.6, 0, t); K.restore();
    C.bingkai(K, t, { nama: 'Pak Bos', status: 'online', ketik: 'Ketik pesan', avatar: avBos });
    });
  } };
})();
