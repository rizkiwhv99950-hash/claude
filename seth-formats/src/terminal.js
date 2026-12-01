// Format TERMINAL: layar komputer tua. Cerita diketik sebagai perintah dan keluaran, dengan wajah ASCII yang bereaksi.
KT.terminal = (() => {
  const { txt, font } = KT, WARNA = { hijau: '#5dff8a', redup: '#2f9a54', merah: '#ff6a5a', kuning: '#ffe27a', putih: '#eafff0', biru: '#7fd0ff' }, MONO = { font: 'VT323', weight: 400 };
  const col = c => WARNA[c] || c || WARNA.hijau;
  function layar(K, t, o = {}) {                                                         // layar tabung: latar. Panggil garisLayar di akhir. Area teks: y 560-1500
    K.fillStyle = '#04070a'; K.fillRect(0, 0, 1080, 1920); const g = K.createRadialGradient(540, 960, 100, 540, 960, 1150); g.addColorStop(0, 'rgba(40,120,70,0.28)'); g.addColorStop(1, 'rgba(0,0,0,0)'); K.fillStyle = g; K.fillRect(0, 0, 1080, 1920);
    if (o.judul) { K.fillStyle = col('redup'); K.fillRect(40, 196, 1000, 4); txt(K, o.judul, 50, 160, Object.assign({ size: 44, color: col('redup'), align: 'left' }, MONO)); txt(K, o.kanan || '', 1030, 160, Object.assign({ size: 44, color: col('redup'), align: 'right' }, MONO)); }
  }
  function garisLayar(K, t) {                                                            // garis pindai + kedip + sudut gelap; panggil paling akhir
    K.fillStyle = 'rgba(0,0,0,0.22)'; for (let y = 0; y < 1920; y += 6) K.fillRect(0, y, 1080, 2);
    K.fillStyle = `rgba(120,255,170,${0.03 + 0.015 * Math.sin(t * 50)})`; K.fillRect(0, (t * 300) % 2200 - 140, 1080, 140);
    const g = K.createRadialGradient(540, 960, 600, 540, 960, 1250); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.7)'); K.fillStyle = g; K.fillRect(0, 0, 1080, 1920);
  }
  // baris(K, t, daftar, {y, size, maks}): daftar = [{t0, s | s(t), col, ketik: huruf per detik (0 = langsung), awalan}]. Menggulung sendiri.
  function baris(K, t, daftar, o = {}) {
    const size = o.size || 58, lh = size * 1.12, y0 = o.y ?? 590, maks = o.maks || 13, L = daftar.filter(d => t >= d.t0), mulai = Math.max(0, L.length - maks);
    K.save(); K.shadowColor = 'rgba(93,255,138,0.6)'; K.shadowBlur = 12;
    L.slice(mulai).forEach((d, i) => { let s = (d.awalan ?? '') + (typeof d.s === 'function' ? d.s(t) : d.s), akhir = i === L.length - mulai - 1;
      if (d.ketik) { const n = Math.floor((d.awalan || '').length + (t - d.t0) * d.ketik); if (n < s.length) { s = s.slice(0, n); akhir = true; } }
      K.shadowColor = col(d.col); txt(K, s + (akhir && Math.floor(t * 3) % 2 ? '█' : ''), o.x ?? 60, y0 + i * lh, Object.assign({ size, color: col(d.col), align: 'left' }, MONO)); });
    K.restore();
  }
  const bar = (p, n = 16) => '[' + '#'.repeat(Math.round(clamp(p) * n)) + '.'.repeat(n - Math.round(clamp(p) * n)) + '] ' + String(Math.round(clamp(p) * 100)).padStart(3) + '%';
  const WAJAH = { datar: '(o_o)', panik: '(O_O;)', tidur: '(-_-) zZ', senang: '(^_^)', marah: '(>_<)', sedih: '(;_;)', curiga: '(¬_¬)' };
  function wajah(K, x, y, size, mood, t, o = {}) {                                       // wajah ASCII besar dalam bingkai
    const s = WAJAH[mood] || mood, c = col(o.col); font(K, size, MONO); const w = K.measureText(s).width + 80, h = size * 1.3, j = mood === 'panik' ? Math.sin(t * 40) * 4 : 0;
    K.save(); K.translate(x + j, y + Math.sin(t * 2) * 5); K.strokeStyle = c; K.lineWidth = 5; K.shadowColor = c; K.shadowBlur = 18; K.strokeRect(-w / 2, -h / 2, w, h); K.fillStyle = 'rgba(4,7,10,0.85)'; K.fillRect(-w / 2, -h / 2, w, h); txt(K, s, 0, 4, Object.assign({ size, color: c }, MONO)); if (o.label) txt(K, o.label, -w / 2 + 14, -h / 2 - 26, Object.assign({ size: size * 0.36, color: c, align: 'left' }, MONO)); K.restore();
  }
  function jendela(K, x, y, w, h, judul, p = 1, o = {}) {                                // jendela berbingkai dengan judul
    if (p <= 0) return; const c = col(o.col); K.save(); K.translate(x + w / 2, y + h / 2); K.scale(Math.min(1, p), Math.min(1, p)); K.translate(-w / 2, -h / 2); K.fillStyle = 'rgba(4,7,10,0.92)'; K.fillRect(0, 0, w, h); K.strokeStyle = c; K.lineWidth = 5; K.strokeRect(0, 0, w, h); K.fillStyle = c; K.fillRect(0, 0, w, 56); txt(K, judul || '', 18, 30, Object.assign({ size: 44, color: '#04070a', align: 'left' }, MONO)); K.restore();
  }
  function glitch(K, t, t0, d = 0.35) {                                                  // gangguan gambar sesaat; panggil setelah semua digambar
    const u = t - t0; if (u < 0 || u > d) return; for (let i = 0; i < 7; i++) { const y = Math.floor(hash(i * 3 + Math.floor(t * 30)) * 1800), h = 20 + hash(i * 7 + Math.floor(t * 30)) * 90, dx = (hash(i + Math.floor(t * 30) * 5) - 0.5) * 160; K.drawImage(K.canvas, 0, y, 1080, h, dx, y, 1080, h); }
  }
  return { WARNA, WAJAH, layar, garisLayar, baris, bar, wajah, jendela, glitch };
})();
