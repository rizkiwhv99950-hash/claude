// Tes kit ANALOGI: "Inflasi itu seperti es batu di tanganmu. Tidak kamu apa-apakan pun, tetap habis."
(() => {
  const A = KT.analogi, { T, lin, pop, out, txt, INK } = KT, T_INF = T('inflasi', 0.1), T_SEP = T('seperti', 1.2), T_ES = T('es', 1.8), T_TIDAK = T('tidak', 3.4), T_HABIS = T('habis', 6.0);
  cue(T_INF, 'whoosh', -6); cue(T_ES - 0.2, 'whoosh', -6); cue(T_SEP, 'pop', -4); cue(T_HABIS, 'thud', -5);
  SC.utama = { back(T_, K, t) {
    const q = lin(t, T_TIDAK - 0.2, Math.max(1.5, T_HABIS - T_TIDAK + 0.6)), sisa = 1 - 0.72 * q;
    A.belah(K, t, { t0: T_INF - 0.1, col: '#d9f5e3', gambar: (c, w, h) => {
      c.save(); c.translate(330, 290); c.rotate(-0.06); c.beginPath(); c.roundRect(-250, -130, 500, 260, 22); c.fillStyle = '#7fd0a0'; c.fill(); out(c, 10); c.beginPath(); c.roundRect(-222, -102, 444, 204, 12); c.strokeStyle = '#2f8a5a'; c.lineWidth = 6; c.stroke(); c.beginPath(); c.arc(0, 0, 74, 0, 7); c.fillStyle = '#d9f5e3'; c.fill(); out(c, 7); txt(c, 'Rp', 0, 4, { size: 64, color: '#2f8a5a' }); txt(c, '100', -165, -62, { size: 40, color: '#1f5c3c' }); txt(c, '100', 165, 66, { size: 40, color: '#1f5c3c' }); c.restore();
      A.meter(c, 620, 250, 330, sisa, { label: 'DAYA BELI', nilai: Math.round(sisa * 100) + '%', col: sisa < 0.5 ? '#e8203f' : '#2bb37a' }); txt(c, 'TAHUN KE-' + Math.round(q * 20), 785, 380, { size: 42 }); } },
    { t0: T_ES - 0.3, col: '#d6ecff', gambar: (c, w, h, tt) => {
      c.beginPath(); c.ellipse(500, 330, 330, 150, 0, 0, 7); c.fillStyle = '#f2c9a0'; c.fill(); out(c, 10); for (let i = 0; i < 4; i++) { c.beginPath(); c.roundRect(700 + i * 8, 170 + i * 62, 240, 58, 29); c.fillStyle = '#f2c9a0'; c.fill(); out(c, 9); }
      c.beginPath(); c.ellipse(470, 370, 60 + 220 * q, 20 + 70 * q, 0, 0, 7); c.fillStyle = 'rgba(120,190,255,0.75)'; c.fill();
      const s = 170 * (1 - 0.8 * q); c.save(); c.translate(470, 300 + 60 * q); c.rotate(0.1); c.beginPath(); c.roundRect(-s / 2, -s / 2, s, s, s * 0.18); c.fillStyle = 'rgba(190,230,255,0.92)'; c.fill(); out(c, 9); c.beginPath(); c.moveTo(-s * 0.28, -s * 0.2); c.lineTo(-s * 0.05, -s * 0.3); c.strokeStyle = '#fff'; c.lineWidth = 10; c.lineCap = 'round'; c.stroke(); c.restore();
      for (let i = 0; i < 3; i++) { const ph = (tt * 0.9 + i * 0.33) % 1; if (q > 0.02) { c.beginPath(); c.arc(380 + i * 90, 400 + ph * 120, 10, 0, 7); c.fillStyle = `rgba(90,170,255,${1 - ph})`; c.fill(); } } } });
    A.labelKiri(K, 'UANG DIAM', A.ATAS, '#9be3c8'); if (t >= T_ES - 0.3) A.labelKiri(K, 'ES BATU', A.BAWAH, '#9fd8ff');
    A.sama(K, '=', pop(t, T_SEP));
  } };
})();
