// Format Guntingan Kertas (papel). Kerangka awal: ganti adegannya dengan cerita naskah Anda. Semua diberi isyarat pada kata (build/word_index.txt).
// kt_base.js = alat bersama, paper_kit.js = kit kertas (PK), kertas_plus.js = pemeran channel versi kertas (KT.kertas).
SCENE_FILES = ['scenes/kt_base.js', 'scenes/paper_kit.js', 'scenes/kertas_plus.js', 'scenes/awal.js'];
const CUT_B = sentenceAfter(Math.max(1.6, frac(0.3))) - 0.05;
TIMELINE = () => [['muda', 0], ['tua', CUT_B]];
PHRASES = null; READOUT = null;
cue(CUT_B - 0.12, 'swoosh', -8);
