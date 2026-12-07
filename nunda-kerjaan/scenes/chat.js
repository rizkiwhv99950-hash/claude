// Format CHAT: seluruh layar adalah aplikasi pesan. Cerita berjalan lewat gelembung yang muncul, indikator mengetik dan centang dibaca.
KT.chat = (() => {
  const { INK, out, txt, font, lines, ease, pop } = KT;
  const WARNA = { bg: '#f1ecf9', kepala: '#5b3fd6', aku: '#e3dafc', dia: '#ffffff', bawah: '#2d1f73', biru: '#ff5fa2' };
  let Wn = WARNA;
  // layar(K, t, {nama, status, avatar(c), warna}): wallpaper, kepala, kolom ketik. Area pesan: y 250-1250. Takarir: y 1400-1600 di panel bawah.
  function layar(K, t, o = {}) {
    Wn = Object.assign({}, WARNA, o.warna); K.fillStyle = Wn.bg; K.fillRect(0, 0, 1080, 1920);
    K.strokeStyle = 'rgba(0,0,0,0.045)'; K.lineWidth = 5; K.lineCap = 'round';
    for (let j = 0; j < 9; j++) for (let i = 0; i < 6; i++) { const x = 90 + i * 190 + (j % 2) * 95, y = 300 + j * 130, k = (i * 7 + j * 3) % 3; K.beginPath(); if (k === 0) K.arc(x, y, 18, 0, 7); else if (k === 1) { K.moveTo(x - 18, y); K.lineTo(x - 6, y - 14); K.lineTo(x + 6, y + 14); K.lineTo(x + 18, y); } else { KT.heartPath(K, 0); K.save(); K.translate(x, y); KT.heartPath(K, 18); K.restore(); } K.stroke(); }
  }
  function bingkai(K, t, o = {}) {                                                       // digambar SETELAH pesan: kepala dan panel bawah menutupi gulungan
    K.fillStyle = Wn.kepala; K.fillRect(0, 0, 1080, 240);
    K.beginPath(); K.moveTo(78, 122); K.lineTo(50, 150); K.lineTo(78, 178); K.strokeStyle = '#fff'; K.lineWidth = 9; K.lineCap = 'round'; K.lineJoin = 'round'; K.stroke();
    K.save(); K.beginPath(); K.arc(170, 150, 56, 0, 7); K.fillStyle = '#fff'; K.fill(); K.clip(); if (o.avatar) { K.translate(170, 150); o.avatar(K); } K.restore();
    txt(K, o.nama || '', 250, 128, { size: 50, color: '#fff', align: 'left' }); txt(K, o.status || '', 250, 184, { size: 32, weight: 700, color: 'rgba(255,255,255,0.8)', align: 'left' });
    for (let i = 0; i < 3; i++) { K.beginPath(); K.arc(1010, 124 + i * 26, 6, 0, 7); K.fillStyle = '#fff'; K.fill(); }
    K.fillStyle = Wn.bawah; K.fillRect(0, 1250, 1080, 670);
    K.beginPath(); K.roundRect(30, 1272, 880, 96, 48); K.fillStyle = '#fff'; K.fill(); txt(K, o.ketik || '', 80, 1322, { size: 38, weight: 600, color: '#9aa39f', align: 'left' });
    K.beginPath(); K.arc(985, 1320, 50, 0, 7); K.fillStyle = Wn.biru; K.fill(); K.beginPath(); K.moveTo(968, 1300); K.lineTo(1008, 1320); K.lineTo(968, 1340); K.closePath(); K.fillStyle = '#fff'; K.fill();
  }
  const centang = (c, x, y, n, biru) => { c.strokeStyle = biru ? Wn.biru : '#9aa39f'; c.lineWidth = 5; c.lineCap = 'round'; c.lineJoin = 'round'; for (let i = 0; i < n; i++) { c.beginPath(); c.moveTo(x + i * 13, y); c.lineTo(x + 9 + i * 13, y + 9); c.lineTo(x + 25 + i * 13, y - 11); c.stroke(); } };
  // pesan(K, t, daftar): daftar = [{t0, sisi: 'aku'|'dia', teks, jam, centang: 0|1|2, tDibaca}, {t0, pemisah: 'TEKS'}, {t0, t1, mengetik: true}]
  function pesan(K, t, daftar, o = {}) {
    const y0 = 280, y1 = 1230, size = o.size || 46, maxW = 620; font(K, size, { weight: 700 });
    const it = daftar.filter(m => t >= m.t0 && !(m.mengetik && t >= m.t1)).map(m => {
      const a = ease(t, m.t0, 0.22), L = m.teks ? lines(K, m.teks, maxW) : [];
      const h = m.pemisah ? 70 : m.mengetik ? 96 : L.length * size * 1.22 + 74;
      return { m, a, L, h, w: m.teks ? Math.max(...L.map(l => K.measureText(l).width), 150) + 56 : 0 };
    });
    const tot = it.reduce((s, q) => s + (q.h + 22) * q.a, 0); let y = y0 - Math.max(0, tot - (y1 - y0));
    K.save(); K.beginPath(); K.rect(0, 240, 1080, 1010); K.clip();
    for (const q of it) {
      const { m, a, L, h, w } = q;
      if (m.pemisah) { K.globalAlpha = a; KT.label(K, m.pemisah, 540, y + 35, { fill: 'rgba(91,63,214,0.16)', lw: 0, size: 30, color: '#3a2a8c', weight: 800 }); K.globalAlpha = 1; }
      else { const aku = m.sisi === 'aku', bw = m.mengetik ? 150 : w, x = aku ? 1040 - bw : 40, s = 0.6 + 0.4 * pop(t, m.t0, 0.25);
        K.save(); K.translate(aku ? 1040 : 40, y + h); K.scale(s, s); K.translate(-(aku ? 1040 : 40), -(y + h)); K.globalAlpha = Math.min(1, a * 1.5);
        K.beginPath(); K.roundRect(x, y, bw, h, 30); K.fillStyle = aku ? Wn.aku : Wn.dia; K.shadowColor = 'rgba(0,0,0,0.12)'; K.shadowBlur = 8; K.shadowOffsetY = 3; K.fill(); K.shadowColor = 'transparent';
        if (m.mengetik) for (let i = 0; i < 3; i++) { K.beginPath(); K.arc(x + 45 + i * 30, y + 48 - Math.max(0, Math.sin(t * 9 - i * 0.9)) * 12, 9, 0, 7); K.fillStyle = '#8a938f'; K.fill(); }
        else { L.forEach((l, i) => txt(K, l, x + 28, y + 26 + size * 0.5 + i * size * 1.22, { size, weight: 700, align: 'left', color: '#182420' }));
          txt(K, m.jam || '', x + bw - (aku ? 66 : 24), y + h - 26, { size: 26, weight: 600, color: '#8a938f', align: 'right' });
          if (aku && m.centang) centang(K, x + bw - 56, y + h - 26, m.centang, m.tDibaca != null && t >= m.tDibaca); }
        K.restore(); }
      y += (h + 22) * a;
    }
    K.restore();
  }
  // notif(K, t, t0, {judul, teks, lama}): spanduk notifikasi turun dari atas
  function notif(K, t, t0, o = {}) {
    const d = o.lama || 2.2, a = Math.min(pop(t, t0, 0.3), 1 - ease(t, t0 + d, 0.25)); if (a <= 0) return;
    K.save(); K.translate(0, -260 * (1 - a)); K.beginPath(); K.roundRect(30, 40, 1020, 170, 34); K.fillStyle = '#fff'; K.shadowColor = 'rgba(0,0,0,0.3)'; K.shadowBlur = 30; K.shadowOffsetY = 10; K.fill(); K.shadowColor = 'transparent';
    K.beginPath(); K.roundRect(60, 78, 94, 94, 24); K.fillStyle = Wn.kepala; K.fill(); txt(K, o.judul || '', 184, 100, { size: 40, align: 'left' }); txt(K, o.teks || '', 184, 154, { size: 36, weight: 600, align: 'left', color: '#555' }); K.restore();
  }
  return { WARNA, layar, bingkai, pesan, notif };
})();
