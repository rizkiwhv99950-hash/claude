// Format ARSIP: map berkas di meja gelap. Dokumen ketikan, batang sensor yang tergeser, foto dijepit, dan cap karet.
KT.arsip = (() => {
  const { txt, font, out, ease, lin } = KT, MONO = { font: 'IBM Plex Mono', weight: 500 }, HITAM = '#1c1a17';
  function meja(K, t) {                                                                  // meja gelap + sorot lampu. Area berkas: y 560-1640
    K.fillStyle = '#1b1712'; K.fillRect(0, 0, 1080, 1920); for (let i = 0; i < 24; i++) { K.fillStyle = `rgba(255,255,255,${0.008 + hash(i * 3.3) * 0.014})`; K.fillRect(0, i * 82 + hash(i) * 30, 1080, 10 + hash(i * 5) * 20); }
    const g = K.createRadialGradient(420, 1000, 120, 420, 1000, 1000); g.addColorStop(0, 'rgba(255,214,150,0.26)'); g.addColorStop(1, 'rgba(0,0,0,0.5)'); K.fillStyle = g; K.fillRect(0, 0, 1080, 1920);
  }
  function map(K, p, o = {}) {                                                           // map manila terbuka; o.label di telinga map
    if (p <= 0) return; K.save(); K.translate(540, 1110 + (1 - ease(p, 0, 1)) * 900); K.rotate(-0.025); K.shadowColor = 'rgba(0,0,0,0.5)'; K.shadowBlur = 40; K.shadowOffsetY = 16;
    K.fillStyle = '#c9a66b'; K.beginPath(); K.moveTo(-500, -560); K.lineTo(-480, -610); K.lineTo(-220, -610); K.lineTo(-200, -560); K.lineTo(500, -560); K.lineTo(500, 560); K.lineTo(-500, 560); K.closePath(); K.fill(); K.shadowColor = 'transparent';
    K.fillStyle = 'rgba(0,0,0,0.07)'; K.fillRect(-500, -560, 1000, 14); txt(K, o.label || '', -340, -584, Object.assign({ size: 30, color: HITAM }, MONO, { weight: 600 })); K.restore();
  }
  // dokumen(K, x, y, w, h, rot, p, isi(c)): kertas ketikan meluncur masuk; isi di koordinat kertas (0,0 kiri atas)
  function dokumen(K, x, y, w, h, rot, p, isi) {
    if (p <= 0) return; const q = E.outCubic(clamp(p)); K.save(); K.translate(x, y + (1 - q) * 1300); K.rotate(KT.rad(rot + (1 - q) * 8)); K.translate(-w / 2, -h / 2);
    K.shadowColor = 'rgba(0,0,0,0.4)'; K.shadowBlur = 24; K.shadowOffsetY = 10; K.fillStyle = '#f3ecdc'; K.fillRect(0, 0, w, h); K.shadowColor = 'transparent'; K.save(); K.beginPath(); K.rect(0, 0, w, h); K.clip(); isi(K, w, h); K.restore(); K.restore();
  }
  function kop(c, w, o = {}) {                                                           // kepala dokumen: judul, nomor, tingkat kerahasiaan. Tinggi 190
    txt(c, o.judul || '', 50, 70, Object.assign({ size: 50, color: HITAM, align: 'left' }, MONO, { weight: 600 })); c.fillStyle = HITAM; c.fillRect(50, 112, w - 100, 4); c.fillRect(50, 122, w - 100, 2);
    txt(c, o.no || '', 50, 158, Object.assign({ size: 28, color: HITAM, align: 'left' }, MONO)); txt(c, o.tingkat || '', w - 50, 158, Object.assign({ size: 28, color: '#b3261e', align: 'right' }, MONO, { weight: 600 }));
  }
  function ketik(c, s, x, y, t, t0, o = {}) {                                            // teks mesin ketik, muncul per huruf (o.cps huruf per detik); kembalikan lebar penuh
    const size = o.size || 36, st = Object.assign({ size, color: o.col || HITAM, align: 'left' }, MONO, o.tebal ? { weight: 600 } : {}); font(c, size, st); const w = c.measureText(s).width; if (t < t0) return w;
    const n = o.cps === 0 ? s.length : Math.floor((t - t0) * (o.cps || 30)); txt(c, s.slice(0, n), x, y, st); return w;
  }
  function sensor(c, x, y, w, h, p) {                                                     // batang sensor hitam; p 0 = menutup penuh, 1 = tergeser habis ke kanan
    if (p >= 1) return; c.save(); c.fillStyle = '#111'; c.beginPath(); const x0 = x + w * E.inOutCubic(clamp(p)); c.moveTo(x0, y - 2); for (let i = 0; i <= 6; i++) c.lineTo(x0 + (x + w - x0) * i / 6, y - 3 + hash(i) * 4); for (let i = 6; i >= 0; i--) c.lineTo(x0 + (x + w - x0) * i / 6, y + h + hash(i * 3) * 4); c.closePath(); c.fill(); c.restore();
  }
  function cap(K, s, x, y, p, o = {}) {                                                   // cap karet membentur; o.col, o.rot, o.size
    if (p <= 0) return; const size = o.size || 96, col = o.col || '#b3261e', q = Math.min(1, p), sc = 1 + (1 - q) * 1.4; font(K, size, { font: 'Barlow Condensed', weight: 800 }); const w = K.measureText(s).width + 70, h = size * 1.3;
    K.save(); K.translate(x, y); K.rotate(KT.rad(o.rot ?? -10)); K.scale(sc, sc); K.globalAlpha = 0.88 * q; K.strokeStyle = col; K.lineWidth = 10; K.strokeRect(-w / 2, -h / 2, w, h); K.lineWidth = 3; K.strokeRect(-w / 2 + 14, -h / 2 + 14, w - 28, h - 28);
    txt(K, s, 0, 4, { size, font: 'Barlow Condensed', weight: 800, color: col }); K.globalCompositeOperation = 'destination-out'; K.restore();
    K.save(); K.globalCompositeOperation = 'source-over'; K.restore();
  }
  // foto(K, x, y, w, rot, p, gambar(c), ket): foto instan hitam-putih berjepit kertas; gambar dengan pusat (0,0)
  function foto(K, x, y, w, rot, p, gambar, ket) {
    if (p <= 0) return; const q = E.outBack(clamp(p)), h = w * 1.18; K.save(); K.translate(x, y); K.rotate(KT.rad(rot)); K.scale(q, q); K.shadowColor = 'rgba(0,0,0,0.4)'; K.shadowBlur = 20; K.shadowOffsetY = 8; K.fillStyle = '#fbf8f0'; K.fillRect(-w / 2, -h / 2, w, h); K.shadowColor = 'transparent';
    K.save(); K.beginPath(); K.rect(-w / 2 + 18, -h / 2 + 18, w - 36, w - 36); K.clip(); K.fillStyle = '#b9b3a6'; K.fillRect(-w / 2, -h / 2, w, w); K.filter = 'grayscale(1) contrast(1.1)'; K.translate(0, -h / 2 + w / 2); gambar(K); K.filter = 'none'; K.restore();
    if (ket) txt(K, ket, 0, h / 2 - 34, Object.assign({ size: 26, color: HITAM, maxW: w - 30 }, MONO));
    K.strokeStyle = '#8f96a3'; K.lineWidth = 7; K.lineCap = 'round'; K.beginPath(); K.moveTo(-w / 2 + 50, -h / 2 + 40); K.lineTo(-w / 2 + 50, -h / 2 - 26); K.arc(-w / 2 + 66, -h / 2 - 26, 16, Math.PI, 0); K.lineTo(-w / 2 + 82, -h / 2 + 60); K.stroke(); K.restore();
  }
  return { meja, map, dokumen, kop, ketik, sensor, cap, foto };
})();
