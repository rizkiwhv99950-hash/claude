// Format MIKROSKOP: pandangan bulat lewat lensa. Sel, bakteri dan molekul berwajah memerankan apa yang terjadi di dalam tubuh.
KT.mikroskop = (() => {
  const { txt, out, INK, lin } = KT, CX = 540, CY = 1050, R = 470;
  // lensa(K, t, gambar(c), {bg: [dalam, luar], buram}): bidang pandang bulat (pusat 540,1050 r 470). gambar di koordinat layar, terpotong lingkaran.
  function lensa(K, t, gambar, o = {}) {
    K.fillStyle = '#0b0b10'; K.fillRect(0, 0, 1080, 1920);
    K.save(); K.beginPath(); K.arc(CX, CY, R, 0, 7); K.clip();
    const g = K.createRadialGradient(CX - 80, CY - 120, 60, CX, CY, R); g.addColorStop(0, (o.bg || ['#fdf1e3', '#f3c9c0'])[0]); g.addColorStop(1, (o.bg || ['#fdf1e3', '#f3c9c0'])[1]); K.fillStyle = g; K.fillRect(CX - R, CY - R, R * 2, R * 2);
    K.save(); K.translate(Math.sin(t * 0.7) * 8, Math.cos(t * 0.5) * 6); if (o.buram > 0.3) K.filter = `blur(${o.buram.toFixed(1)}px)`; gambar(K); K.restore();
    const v = K.createRadialGradient(CX, CY, R * 0.62, CX, CY, R); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(20,10,30,0.55)'); K.fillStyle = v; K.fillRect(CX - R, CY - R, R * 2, R * 2);
    K.strokeStyle = 'rgba(30,20,50,0.25)'; K.lineWidth = 2; K.beginPath(); K.moveTo(CX - R, CY); K.lineTo(CX + R, CY); K.moveTo(CX, CY - R); K.lineTo(CX, CY + R); K.stroke();
    K.restore();
    K.lineWidth = 34; K.strokeStyle = '#2a2a35'; K.beginPath(); K.arc(CX, CY, R + 17, 0, 7); K.stroke(); K.lineWidth = 6; K.strokeStyle = '#6d6d80'; K.beginPath(); K.arc(CX, CY, R + 34, 0, 7); K.stroke(); K.strokeStyle = '#111118'; K.beginPath(); K.arc(CX, CY, R, 0, 7); K.stroke();
    K.strokeStyle = '#8a8aa0'; K.lineWidth = 4; for (let i = 0; i < 60; i++) { const a = i / 60 * TAU, r0 = R + 6, r1 = R + (i % 5 ? 16 : 28); K.beginPath(); K.moveTo(CX + Math.cos(a) * r0, CY + Math.sin(a) * r0); K.lineTo(CX + Math.cos(a) * r1, CY + Math.sin(a) * r1); K.stroke(); }
  }
  const gumpal = (c, x, y, r, t, seed, amp = 0.07, n = 40) => { c.beginPath(); for (let i = 0; i <= n; i++) { const a = i / n * TAU, rr = r * (1 + amp * Math.sin(a * 3 + t * 1.6 + seed) + amp * 0.6 * Math.sin(a * 5 - t * 1.1 + seed * 2)); c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } c.closePath(); };
  function wajah(c, x, y, r, t, o = {}) {                                                // wajah kecil: o.mood 'senang'|'takut'|'tidur'|'datar', o.lihat [x, y]
    const m = o.mood || 'senang', lk = o.lihat || [0, 0], e = r * 0.2;
    for (const sx of [-1, 1]) { if (m === 'tidur') { c.beginPath(); c.arc(x + sx * r * 0.32, y - r * 0.05, e * 0.8, 0.2, Math.PI - 0.2); c.strokeStyle = INK; c.lineWidth = Math.max(3, r * 0.05); c.lineCap = 'round'; c.stroke(); continue; }
      c.beginPath(); c.arc(x + sx * r * 0.32, y - r * 0.08, e * (m === 'takut' ? 1.25 : 1), 0, 7); c.fillStyle = '#fff'; c.fill(); c.strokeStyle = INK; c.lineWidth = Math.max(2.5, r * 0.04); c.stroke(); c.beginPath(); c.arc(x + sx * r * 0.32 + lk[0] * e * 0.4, y - r * 0.08 + lk[1] * e * 0.4, e * 0.5, 0, 7); c.fillStyle = INK; c.fill(); }
    c.beginPath(); if (m === 'senang') c.arc(x, y + r * 0.18, r * 0.2, 0.15, Math.PI - 0.15); else if (m === 'takut') c.ellipse(x, y + r * 0.3, r * 0.1, r * 0.14, 0, 0, 7); else { c.moveTo(x - r * 0.14, y + r * 0.28); c.lineTo(x + r * 0.14, y + r * 0.28); } c.strokeStyle = INK; c.lineWidth = Math.max(3, r * 0.05); c.lineCap = 'round'; c.stroke();
  }
  // sel(c, x, y, r, t, {col, inti, mood, lihat, seed}): sel bergelambir dengan selaput, inti dan (bila mood) wajah
  function sel(c, x, y, r, t, o = {}) {
    const col = o.col || '#b98cf0', s = o.seed || 1; c.save(); gumpal(c, x, y, r, t, s); c.fillStyle = col; c.globalAlpha = 0.82; c.fill(); c.globalAlpha = 1; c.strokeStyle = 'rgba(60,30,90,0.55)'; c.lineWidth = Math.max(4, r * 0.06); c.stroke();
    gumpal(c, x, y, r * 0.86, t, s + 1, 0.05); c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = Math.max(2, r * 0.03); c.stroke();
    if (o.inti !== false) { gumpal(c, x + r * 0.25, y + r * 0.3, r * 0.3, t, s + 3, 0.1); c.fillStyle = 'rgba(60,30,90,0.3)'; c.fill(); }
    for (let i = 0; i < 6; i++) { c.beginPath(); c.arc(x + Math.cos(i * 2.1 + s) * r * 0.6, y + Math.sin(i * 2.1 + s) * r * 0.6 + Math.sin(t * 2 + i) * 3, r * 0.045, 0, 7); c.fillStyle = 'rgba(255,255,255,0.5)'; c.fill(); }
    if (o.mood) wajah(c, x, y - r * 0.12, r, t, o); c.restore();
  }
  function bakteri(c, x, y, len, rot, t, o = {}) {                                        // bakteri kapsul dengan ekor bergelombang
    const w = len * 0.42; c.save(); c.translate(x, y); c.rotate(rot); c.strokeStyle = 'rgba(40,80,40,0.6)'; c.lineWidth = 4; c.lineCap = 'round';
    for (const d of [-1, 1]) { c.beginPath(); for (let k = 0; k <= 12; k++) c.lineTo(-len / 2 - k * 7, d * 8 + Math.sin(k * 0.9 + t * 9 + d) * 9); c.stroke(); }
    c.beginPath(); c.roundRect(-len / 2, -w / 2, len, w, w / 2); c.fillStyle = o.col || '#8fd08a'; c.globalAlpha = 0.88; c.fill(); c.globalAlpha = 1; c.lineWidth = 5; c.stroke(); if (o.mood) wajah(c, len * 0.12, 0, w * 0.9, t, o); c.restore();
  }
  function virus(c, x, y, r, t, o = {}) {                                                // virus berduri
    c.save(); c.translate(x, y); c.rotate(t * 0.5); const col = o.col || '#ff7a7a'; c.strokeStyle = 'rgba(120,20,40,0.7)'; c.lineWidth = Math.max(4, r * 0.08);
    for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; c.beginPath(); c.moveTo(Math.cos(a) * r, Math.sin(a) * r); c.lineTo(Math.cos(a) * r * 1.38, Math.sin(a) * r * 1.38); c.stroke(); c.beginPath(); c.arc(Math.cos(a) * r * 1.45, Math.sin(a) * r * 1.45, r * 0.13, 0, 7); c.fillStyle = col; c.fill(); c.stroke(); }
    c.beginPath(); c.arc(0, 0, r, 0, 7); c.fillStyle = col; c.fill(); c.stroke(); c.rotate(-t * 0.5); if (o.mood) wajah(c, 0, 0, r, t, o); c.restore();
  }
  function molekul(c, x, y, r, t, o = {}) {                                              // molekul kecil segi enam; o.mood memberi wajah
    c.save(); c.translate(x, y); c.rotate(Math.sin(t * 3 + (o.seed || 0)) * 0.3); c.beginPath(); for (let i = 0; i < 6; i++) c.lineTo(Math.cos(i / 6 * TAU) * r, Math.sin(i / 6 * TAU) * r); c.closePath(); c.fillStyle = o.col || '#ffd23f'; c.fill(); c.strokeStyle = 'rgba(120,80,0,0.7)'; c.lineWidth = Math.max(3, r * 0.14); c.lineJoin = 'round'; c.stroke(); if (o.mood) wajah(c, 0, 0, r * 1.1, t, o); c.restore();
  }
  function partikel(c, t, n = 26, col = 'rgba(120,60,90,0.25)') { c.fillStyle = col; for (let i = 0; i < n; i++) { c.beginPath(); c.arc(CX - R + ((hash(i * 3.1) * 2 * R + t * (10 + hash(i) * 26)) % (2 * R)), CY - R + hash(i * 7.3) * 2 * R + Math.sin(t + i) * 12, 3 + hash(i * 5) * 7, 0, 7); c.fill(); } }
  function penunjuk(K, s, x, y, tx, ty, p, o = {}) {                                     // label di luar lensa dengan garis ke (tx, ty)
    if (p <= 0) return; K.save(); K.strokeStyle = o.col || '#fff'; K.lineWidth = 5; K.lineCap = 'round'; K.beginPath(); K.moveTo(tx, ty); K.lineTo(lerp(tx, x, clamp(p)), lerp(ty, y, clamp(p))); K.stroke(); K.beginPath(); K.arc(tx, ty, 9, 0, 7); K.fillStyle = o.col || '#fff'; K.fill(); K.restore();
    if (p > 0.6) KT.label(K, s, x, y, { fill: o.col || '#fff', color: o.teks || INK, size: o.size || 40, p: lin(p, 0.6, 0.4), lw: 0, r: 14 });
  }
  function ukuran(K, pembesaran, skala) {                                                // "400×" di kiri bawah dan batang skala di kanan bawah
    txt(K, pembesaran || '', 90, 1600, { size: 54, color: '#c9c9dd', align: 'left', font: 'IBM Plex Mono', weight: 600 }); K.fillStyle = '#c9c9dd'; K.fillRect(790, 1606, 200, 6); K.fillRect(790, 1592, 6, 20); K.fillRect(984, 1592, 6, 20); txt(K, skala || '', 890, 1568, { size: 34, color: '#c9c9dd', font: 'IBM Plex Mono', weight: 600 });
  }
  return { CX, CY, R, lensa, sel, bakteri, virus, molekul, partikel, wajah, penunjuk, ukuran };
})();
