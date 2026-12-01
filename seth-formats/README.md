# Format tambahan untuk Seth Scorer

21 format baru untuk skill **seth-scorer**, digabung dengan 10 format bawaannya (total 31).
Semua digambar dengan kode di mesin `canvas2d`: tanpa gambar, tanpa layanan berbayar, tanpa tokoh pihak ketiga.

## Memasang

Skill seth-scorer harus sudah terpasang lebih dulu (di `~/.claude/skills/seth-scorer`).

```
node seth-formats/pasang.mjs                 # pasang ke ~/.claude/skills/seth-scorer
node seth-formats/pasang.mjs <folder-skill>  # atau ke folder skill lain
node ~/.claude/skills/seth-scorer/tools/reel.mjs formats   # cek: 31 format, semuanya "kit ready"
```

Pemasang menyalin kit ke `kits/formatos/<id>/`, panduan ke `guides/formatos/<id>.md`, gambar ke `catalogo/img/`,
dan mendaftarkan format di `catalogo/formatos.json`, halaman katalog dan tabel `SKILL.md`. Aman dijalankan ulang.

## Isi

| File | Isi |
|---|---|
| `src/kt_base.js` | Dasar bersama (`KT`): pemeran dan alat gambar, dipakai semua format |
| `src/<id>.js` | Kit format: latar dan properti khas format itu (`KT.<nama>`) |
| `src/<id>.prueba.js` | Adegan tes pendek tanpa suara, jadi titik awal proyek baru |
| `src/<id>.json` | Data katalog, gaya takarir, panduan dan aturan format |
| `img/<id>.jpg` | Satu frame dari adegan tes |
| `uji.sh`, `uji-semua.sh` | Membuat proyek dari format lalu merender frame untuk memeriksa kit |

## Pemeran (ada di semua format)

- `KT.orang`: manusia gaya stik tebal (kepala bulat, mata bulat besar). Rambut `pendek`, `ikal`, `panjang`, `botak`; warna baju, ekspresi, pose lengan, berjalan.
- `KT.stik`: orang garis, untuk papan tulis, neon dan cetak biru.
- `KT.hati`, `KT.otak`, `KT.koin`: Si Hati (impulsif), Si Otak (logis, cemas), Si Koin (uangnya).

## Daftar format

| id | Nama | Cocok untuk |
|---|---|---|
| `kartun` | Kartun stickman | Cinta, psikologi, uang lewat situasi sehari-hari |
| `chat` | Chat | Drama, salah paham, cerita sebagai percakapan |
| `kapur` | Papan tulis kapur | Pelajaran, rumus, penjelasan bertahap |
| `koran` | Koran tua | Sejarah, peristiwa, fakta sebagai berita |
| `blueprint` | Blueprint | Cara kerja sistem, rencana, alur uang |
| `komik` | Komik | Situasi lucu, sebelum dan sesudah |
| `neon` | Neon | Pikiran malam, cinta, sepi |
| `popup` | Buku pop-up | Dongeng, harapan lawan kenyataan |
| `terminal` | Terminal | Pikiran sebagai komputer, kebiasaan sebagai program |
| `mikroskop` | Mikroskop | Biologi, hormon, emosi di dalam tubuh |
| `linimasa` | Garis waktu | Sejarah, hidup bertahap, perubahan dari masa ke masa |
| `kartu` | Kartu koleksi | Perbandingan, dua pilihan diadu |
| `balok` | Balok susun | Fondasi, prioritas, membangun rencana |
| `cat-air` | Cat air | Perasaan, rindu, renungan pelan |
| `arsip` | Dokumen rahasia | Fakta jarang diketahui, mitos dibongkar |
| `kolase` | Stiker kolase | Daftar, tanda-tanda, 3 sampai 5 poin |
| `belah` | Potongan melintang | Isi di dalam sesuatu dan pembagiannya |
| `alir` | Diagram alir | Keputusan, sebab-akibat |
| `zoom` | Zoom bertingkat | Skala dan detail, dari besar ke kecil |
| `lab` | Meja percobaan | Mitos lawan fakta, menguji keyakinan |
| `analogi` | Analogi berdampingan | Gagasan abstrak dengan padanan sehari-hari |

## 10 format bawaan: nama baru dan tambahan

Pemasang juga menambal 10 format bawaan di tempat (file kit aslinya tidak disalin ke repo ini):

| id | Nama baru | Nama asli |
|---|---|---|
| `papel` | Guntingan Kertas | Paper cut-out |
| `maqueta` | Maket Mini | 3D model world |
| `viaje-3d` | Jelajah 3D | 3D journey |
| `numeros` | Angka Melesat | Growing numbers |
| `pantalla-dividida` | Layar Kembar | Split screen |
| `plastilina` | Plastisin | Clay |
| `wayang` | Wayang Kulit | Shadow theater (`sombras`), diganti kit baru buatan sendiri |
| `mapa` | Peta Tua | Old map |
| `retro` | Game Jadul | Retro video game |
| `tablero` | Papan Detektif | Investigation board |

- Nama dan uraian di katalog berbahasa Indonesia (`nama-format.json`). `id` tidak berubah.
- Pemeran bersama (`KT.orang`, `KT.hati`, `KT.otak`, `KT.koin`) ikut dimuat di lima format 2D: `papel`, `numeros`, `mapa`, `retro`, `tablero`.
- Format `wayang` (Wayang Kulit, wayang berbentuk orang) menggantikan `sombras` di katalog. Kit lama tetap ada di folder skill, hanya tidak lagi terdaftar.
- Guntingan Kertas (`papel`) mendapat `kertas_plus.js` (`KT.kertas`): pria dan wanita dewasa, Si Hati dan Si Koin dalam gaya kertas sobek; latar kamar, kafe, kantor dan layar HP dengan gelembung chat; properti HP, dompet, kalender, amplop gaji, uang, kopi, meja dan balon ucapan; elemen origami bertepi lurus (bangau, perahu, pesawat kertas, kupu-kupu, hati lipat, gunung dan matahari lipat, lembar yang membuka lipatannya, lipatan pada baju tokoh); serta adegan awal berbahasa Indonesia. Sumbernya di `tambahan/papel/`.
- Panduan tiap format mendapat catatan: naskah Indonesia mengikuti skill `naskah-santai`.

Lisensi seth-scorer mengizinkan mengubah skill untuk pemakaian sendiri, tetapi melarang membagikan file-filenya atau menaruhnya di repositori. Karena itu repo ini hanya berisi tambahan buatan sendiri, bukan salinan skill.

## Identitas baru Guntingan Kertas (`papel`)

| Bagian | Sebelumnya | Sekarang |
|---|---|---|
| Huruf | Figtree, Nunito | **Fredoka** (semua teks kit) dan **Caveat Brush** (coretan tangan) |
| Warna | merah muda, biru tua, kuning | tinta indigo, koral, toska, mustar, lila di atas krem hangat |
| Takarir | potongan kertas sobek, kata kunci di kertas berwarna | **pita kertas lipat** yang terbuka per kata, ujung terlipat ke belakang; kata kunci di **label lipat dua nada** |
| Dinding | kertas polos dengan tambalan sobek | **kertas akordeon** (lipatan vertikal terang-gelap) dengan kilau cahaya |
| Lantai | satu lembar | **strip kertas lipat** bertingkat |
| Judul | plat kertas | **lembar yang membuka lipatannya** |
| Pergantian adegan | potongan langsung | **transisi lipat**: lembar berpola lipatan dengan bangau menutup layar lalu terlipat keluar |
| Catatan | tidak ada | **coretan spidol** dan **kertas tempel** bersudut lipat |

Huruf Fredoka dan Caveat Brush berlisensi SIL OFL 1.1 (teks lisensi di `fonts/`). Pemasang menyalinnya ke folder huruf skill dan mendaftarkannya di `fonts.css`.
Gambar katalog lama disimpan sebagai `catalogo/img/papel-asli.jpg`.

## Membuat video dengan format baru

```
node ~/.claude/skills/seth-scorer/tools/reel.mjs new videos/<judul> --format <id> --lang id
```

Proyek baru langsung berisi kit dan adegan tes yang berjalan. Ganti `script.txt`, buat suara, lalu tulis ulang `scenes/prueba.js` untuk topik Anda.
Petunjuk tiap format ada di `kits/formatos/<id>/LEEME.md` setelah dipasang.

## Catatan jujur

- Tiap format baru teruji dengan satu adegan pendek tanpa suara. Belum ada yang dipakai untuk video penuh, kecuali `kartun` (satu tes 8 detik bersuara).
- Format `balok` dan `popup` terlihat tiga dimensi tetapi digambar dua dimensi.
