// Tes kit WAYANG KULIT: "Dulu, tiap malam dia cerita terus. Sekarang, dia cuma duduk diam. Bukan nggak sayang. Dia lagi capek."
(() => {
  const Wy = KT.wayang, { T, ease, lin, pop } = KT, T_CER = T('cerita', 1.4), T_SEK = T('sekarang', 2.8), T_DIAM = T('diam', 4.2), T_SAY = T('sayang', 5.6), T_CAP = T('capek', 7.0);
  cue(0.1, 'whoosh', -8); cue(T_SEK, 'whoosh', -10); cue(T_SAY, 'pop', -8); cue(T_CAP, 'thud', -8);
  SC.utama = { back(T_, K, t) {
    const diam = ease(t, T_SEK, Math.max(0.8, T_DIAM - T_SEK)), capek = ease(t, T_CAP - 0.2, 0.8), cerita = t >= T_CER - 0.4 && t < T_SEK;
    Wy.kelir(K, t, { redup: 0.5 * capek });
    Wy.gunungan(K, Wy.tancap(t, 0, 540, 150, 0.8), 1650, 0.8, t, { jarak: 0.25 * (1 - ease(t, 0, 0.8)) + 0.12, miring: -4 * ease(t, 0, 0.8) }); Wy.pohon(K, 960, 1650, 0.62, t, { jarak: 0.3 });
    Wy.orang(K, Wy.tancap(t, 0.5, 1400, 760), 1650, 1.12, t, { hadap: -1, rambut: 'pendek', busana: 'celana', seed: 3, lenganDepan: [70 - 30 * capek, 20 - 14 * capek], tunduk: 0 });
    Wy.orang(K, Wy.tancap(t, 0.3, -300, 370), 1650, 1.08, t, { hadap: 1, rambut: 'sanggul', busana: 'rok', seed: 1, jarak: 0.5 * diam,
      lenganDepan: cerita ? [40 + Math.sin(t * 7) * 22, -30 + Math.sin(t * 9) * 26] : [lerp(60, 92, diam), lerp(10, 86, diam)], lenganBelakang: cerita ? [120, 20 + Math.sin(t * 6) * 20] : [102, 92], tunduk: 16 * diam + 10 * capek });
    if (cerita) Wy.ucap(K, 480, 870, t, T_CER - 0.4, 1);
    if (t >= T_SAY - 0.1) Wy.hati(K, 575, 1650 + (1 - pop(t, T_SAY - 0.1, 0.4)) * 700, 0.7, t, { tinggi: 560, jarak: 0.15 });
    Wy.bingkai(K, t);
  } };
})();
