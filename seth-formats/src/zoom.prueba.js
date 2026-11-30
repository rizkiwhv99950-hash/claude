// Tes kit ZOOM: "Dompetmu. Di dalamnya ada struk. Di struk itu ada satu baris: kopi, empat puluh ribu. Setiap hari."
(() => {
  const Z = KT.zoom, { T, out, txt, pop, INK } = KT, T_STRUK = T('struk', 1.8), T_BARIS = T('baris', 3.8), T_SETIAP = T('setiap', 6.4);
  cue(T_STRUK - 0.5, 'whoosh', -5); cue(T_BARIS - 0.5, 'whoosh', -5); cue(T_SETIAP, 'thud', -4); kick(T_SETIAP, 0.6, 0.6);
  const dompet = (c, t) => { c.fillStyle = '#f6e7c8'; c.fillRect(0, 0, 1080, 1920);
    c.save(); c.translate(540, 1100); c.rotate(-0.06); c.beginPath(); c.rect(60, -330, 150, 260); c.fillStyle = '#fff'; c.fill(); out(c, 7); for (let i = 0; i < 7; i++) { c.fillStyle = 'rgba(43,27,61,0.5)'; c.fillRect(78, -306 + i * 26, 114 - (i % 3) * 22, 7); }
    c.beginPath(); c.rect(-150, -280, 180, 200); c.fillStyle = '#9be3c8'; c.fill(); out(c, 7);
    c.beginPath(); c.roundRect(-380, -180, 760, 480, 50); c.fillStyle = '#8a4b2a'; c.fill(); out(c, 12); c.beginPath(); c.roundRect(-380, -60, 760, 360, [0, 0, 50, 50]); c.fillStyle = '#a65c33'; c.fill(); out(c, 12);
    c.setLineDash([22, 16]); c.beginPath(); c.roundRect(-350, -30, 700, 300, 34); c.strokeStyle = '#f0c9a0'; c.lineWidth = 6; c.stroke(); c.setLineDash([]); c.beginPath(); c.roundRect(240, 60, 180, 110, 26); c.fillStyle = '#8a4b2a'; c.fill(); out(c, 10); c.beginPath(); c.arc(290, 115, 20, 0, 7); c.fillStyle = '#ffd23f'; c.fill(); out(c, 7); c.restore(); };
  const struk = (c, t) => { c.fillStyle = '#d9d2c4'; c.fillRect(0, 0, 1080, 1920); c.beginPath(); c.moveTo(190, 420); for (let i = 0; i <= 14; i++) c.lineTo(190 + i * 50, 420 + (i % 2) * 22); c.lineTo(890, 1760); c.lineTo(190, 1760); c.closePath(); c.fillStyle = '#fff'; c.fill(); out(c, 8);
    txt(c, 'KEDAI', 540, 620, { size: 80, font: 'IBM Plex Mono', weight: 600 }); c.fillStyle = INK; c.fillRect(240, 690, 600, 5);
    [['ROTI BAKAR', '18.000'], ['AIR MINERAL', '6.000'], ['KOPI SUSU', '40.000'], ['PARKIR', '3.000']].forEach(([a, b], i) => { const y = 790 + i * 130; if (i === 2) { c.fillStyle = '#ffe14d'; c.fillRect(215, y - 50, 650, 100); } txt(c, a, 240, y, { size: 46, font: 'IBM Plex Mono', weight: 600, align: 'left' }); txt(c, b, 840, y, { size: 46, font: 'IBM Plex Mono', weight: 600, align: 'right' }); });
    c.fillRect(240, 1340, 600, 5); txt(c, 'TOTAL', 240, 1420, { size: 54, font: 'IBM Plex Mono', weight: 600, align: 'left' }); txt(c, '67.000', 840, 1420, { size: 54, font: 'IBM Plex Mono', weight: 600, align: 'right' }); };
  const kopi = (c, t) => { c.fillStyle = '#ffe14d'; c.fillRect(0, 0, 1080, 1920); c.save(); c.translate(540, 980);
    for (let i = 0; i < 3; i++) { c.beginPath(); for (let k = 0; k <= 10; k++) c.lineTo(-70 + i * 70 + Math.sin(k * 0.9 + t * 3 + i) * 16, -230 - k * 18); c.strokeStyle = 'rgba(43,27,61,0.35)'; c.lineWidth = 12; c.lineCap = 'round'; c.stroke(); }
    c.beginPath(); c.arc(200, 20, 90, -1.2, 1.2); c.strokeStyle = INK; c.lineWidth = 34; c.stroke(); c.strokeStyle = '#fff'; c.lineWidth = 14; c.stroke(); c.beginPath(); c.moveTo(-210, -170); c.lineTo(210, -170); c.lineTo(170, 220); c.quadraticCurveTo(0, 260, -170, 220); c.closePath(); c.fillStyle = '#fff'; c.fill(); out(c, 12); c.beginPath(); c.ellipse(0, -170, 210, 44, 0, 0, 7); c.fillStyle = '#7a4a2a'; c.fill(); out(c, 12); c.restore();
    txt(c, 'KOPI SUSU', 540, 1330, { size: 84 }); txt(c, 'Rp 40.000', 540, 1440, { size: 110, color: '#e8203f' });
    const p = pop(t, T_SETIAP, 0.3); if (p > 0) { KT.label(c, '× 365 HARI', 540, 620, { fill: INK, color: '#fff', size: 66, p, rot: -4, r: 18, lw: 0 }); KT.label(c, '= Rp 14.600.000', 540, 1590, { fill: '#fff', size: 68, p: pop(t, T_SETIAP + 0.35, 0.3), rot: 2, r: 18, lw: 10 }); } };
  const D = [{ t0: 0, gambar: dompet, fokus: [664, 890, 70] }, { t0: T_STRUK - 0.5, gambar: struk, fokus: [540, 1050, 110] }, { t0: T_BARIS - 0.5, gambar: kopi }];
  SC.utama = { back(T_, K, t) { const pos = Z.tingkat(K, t, D, { durasi: 0.8 }); if (pos < 0.02 && t > 0.7) Z.incar(K, 664, 890, 70, t, pop(t, 0.7)); Z.jejak(K, ['DOMPET', 'STRUK', 'KOPI'], pos); } };
})();
