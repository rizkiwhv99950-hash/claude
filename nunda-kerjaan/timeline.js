// Format chat: kt_base.js (pemeran + alat), chat.js (kit), lalu adegan.
SCENE_FILES = ['scenes/kt_base.js', 'scenes/chat.js', 'scenes/nunda.js'];
TIMELINE = () => {
  const K1 = wordAt('Kenapa', 0, 1, 5.16) - 0.1;
  const lega = wordAt('lega', 0, 1, 22.0);
  const K3 = wordAt('Otak', lega, 1, 22.76) - 0.1;
  const K4 = wordAt('Makanya', 0, 1, 25.56) - 0.1;
  return [['bos', 0], ['otak', K1], ['catat', K3], ['ulang', K4]];
};
PHRASES = null;
READOUT = null;
