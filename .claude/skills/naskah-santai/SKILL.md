---
name: naskah-santai
description: Menulis, menulis ulang, dan memeriksa naskah video pendek (reel, short, TikTok), hook, dan caption dalam bahasa Indonesia sehari-hari yang tidak baku, dengan pilihan kata yang sesuai konteks dan benar-benar dipakai orang. Pakai skill ini setiap kali menulis atau mengubah naskah, voice over, hook, atau teks di layar berbahasa Indonesia, termasuk saat bekerja dengan skill seth-scorer, dan setiap kali pengguna menyebut naskah, script, skrip, bahasa santai, bahasa sehari-hari, tidak baku, nggak kaku, kayak ngobrol, terlalu formal, atau mengeluh ada kata yang kurang pas atau tidak sesuai konteks, walaupun mereka tidak menyebut nama skill ini.
---

# Naskah santai

Naskah video pendek itu didengar, bukan dibaca. Bahasa baku terdengar seperti pembaca berita atau hasil terjemahan, dan penonton menggulir lewat. Tugas skill ini: menulis naskah bahasa Indonesia yang terdengar seperti orang sungguhan bercerita ke temannya, dengan kata yang memang dipakai orang dalam situasi itu.

Ada dua hal yang dijaga, dan keduanya sama penting:

1. **Tidak baku.** Kata dan susunan kalimatnya lisan: "nggak", "udah", "lagi", "banget", "soalnya".
2. **Sesuai konteks.** Kata kuncinya adalah kata yang orang ucapkan saat mengalami hal itu. Kiasan yang indah tapi tidak pernah diucapkan orang adalah kesalahan, walaupun tidak baku.

Contoh nyata dari proyek ini. Naskah awal berakhir dengan "Jadi diamnya bukan tenang. Diamnya, penuh." Kata "penuh" itu kiasan penulis. Orang yang sedang banyak masalah tidak bilang "aku penuh". Mereka bilang "aku lagi stres", "lagi banyak pikiran", atau "lagi mikir". Jadi yang benar: "Dia bukan lagi tenang. Dia lagi stres."

## Kapan tidak mengubah apa-apa

Kalau naskahnya milik pengguna (mereka menempelkannya atau merekamnya sendiri), pakai apa adanya. Kata-kata mereka adalah milik mereka. Skill ini hanya untuk naskah yang kamu tulis, atau saat mereka meminta naskahnya dirapikan.

## Tingkat bahasa

Tanyakan sekali kalau belum jelas, lalu ingat untuk channel itu. Kalau pengguna tidak memilih, pakai **santai**.

| Tingkat | Ciri | Contoh |
|---|---|---|
| **santai** (bawaan) | Lisan tapi netral, aman untuk semua umur dan daerah. "aku/kamu", "nggak", "udah", "lagi", "banget". Vokal tetap standar: senang, diam. | "Kalau lagi senang, dia cerita terus." |
| **gaul** | Gaya Jakarta. "gue/lo", "seneng", "diem", "bete", "baper". Hanya kalau pengguna atau channel-nya memang begitu. | "Kalau lagi seneng, dia cerita mulu." |
| **rapi** | Tetap lisan, tapi tanpa partikel dan tanpa slang. Untuk brand atau topik serius. | "Saat senang, dia banyak bercerita." |

Jangan mencampur tingkat dalam satu naskah. "Gue" di kalimat pertama dan "saya" di kalimat ketiga terdengar seperti dua orang.

## Cara kerja

1. **Tentukan siapa bicara ke siapa.** Bawaannya satu orang bercerita ke satu teman: "kamu", bukan "kalian" atau "Anda". Menyapa satu orang terasa lebih dekat daripada berpidato.
2. **Tulis dulu seperti bicara.** Bayangkan menjelaskan idenya ke teman lewat pesan suara. Tulis kalimat itu, baru rapikan. Jangan menulis versi baku lalu "diterjemahkan": struktur bakunya akan tertinggal.
3. **Ganti kata baku.** Daftar padanan ada di `references/kata.md`. Yang paling sering lolos: tidak, sudah, sedang, hanya, sangat, ingin, seperti, karena, ketika, tetapi, namun, akan, untuk, dengan, agar.
4. **Periksa konteks tiap kata kunci.** Untuk kata benda, kata sifat, dan kata kerja yang membawa makna (biasanya 3 sampai 6 kata per naskah), tanyakan: *kalau orang sedang mengalami ini, kata apa yang keluar dari mulutnya?* Tulis dua atau tiga kandidat dan pilih yang paling sering diucapkan. Bagian "Kata menurut situasi" di `references/kata.md` membantu untuk cinta, psikologi, dan uang.
5. **Uji kiasan.** Kiasan boleh, asal orang langsung paham tanpa dijelaskan dan memang lazim ("makan gaji buta", "dompet tipis"). Kiasan buatan sendiri yang butuh sedetik untuk dicerna ("diamnya penuh", "hatinya berkabut") diganti dengan kata biasa.
6. **Baca keras.** Kalimat lebih dari sekitar 14 kata dipecah. Kalau lidah tersandung, ubah. Tiap kalimat harus bisa diucapkan dalam satu napas.
7. **Jalankan pemeriksa**: `python3 scripts/cek_naskah.py <script.txt>` (tambahkan `--gaul` atau `--rapi` sesuai tingkat). Alat ini menandai kata baku, singkatan, dan kalimat panjang. Ia tidak bisa menilai konteks: langkah 4 dan 5 tetap kamu kerjakan sendiri.
8. **Tunjukkan ke pengguna.** Beri naskahnya, lalu untuk satu atau dua kata kunci yang paling menentukan (biasanya di kalimat penutup), beri dua pilihan lain dalam satu baris. Mereka paling tahu cara penontonnya bicara.

## Aturan penulisan untuk suara

Naskah ini dibacakan mesin suara atau orang, jadi ejaannya harus menghasilkan ucapan yang benar.

- Tulis kata lisan secara utuh: "nggak", "udah", "banget", "yang". Jangan pakai singkatan pesan singkat seperti "gk", "yg", "bgt", "dgn", karena mesin suara mengejanya huruf demi huruf.
- Angka ditulis dengan huruf seperti diucapkan: "tiga puluh persen", "jam dua pagi".
- Partikel (sih, deh, kok, lho, kan, dong, ya) membuat kalimat hidup, tapi paling banyak satu per kalimat dan tidak di setiap kalimat. Terlalu banyak terdengar dibuat-buat.
- Kata asing yang memang dipakai sehari-hari boleh: stres, overthinking, chat, move on, ghosting. Istilah ilmiah diganti padanan sehari-hari; kalau istilahnya penting, sebut sekali lalu jelaskan dengan kata biasa.
- Tidak kasar. Santai bukan berarti memaki atau merendahkan.

## Yang tidak berubah walaupun santai

- **Fakta, angka, dan sumber.** Menyantaikan bahasa tidak boleh mengubah isi. "Sekitar enam puluh persen" tidak menjadi "hampir semua".
- **Menjelaskan, bukan menasihati**, untuk kesehatan dan uang: "begini cara kerjanya", bukan "kamu harus".
- **Tidak menggeneralisasi orang.** "Banyak orang" atau "dia", bukan "semua wanita" atau "semua pria".

## Teks di layar ikut naskah

Kata yang muncul di layar (judul, label, cap, takarir) harus kata yang sama dengan yang diucapkan. Kalau suaranya bilang "stres", layarnya menulis "STRES", bukan sinonim yang lebih puitis. Setelah naskah berubah, periksa lagi teks di adegan.

## Bersama skill seth-scorer

Skill ini menggantikan gaya bahasa di langkah naskah seth-scorer, bukan langkahnya. Urutannya tetap: tulis `script.txt`, `hooks.md` (sepuluh hook, tiga ditandai `*`), dan `sources.md`, jalankan `guion.py`, lalu jalankan `cek_naskah.py`. Tunjukkan naskah dan biaya suara sebelum membuat suara. Kalau naskah berubah setelah suara dibuat, suaranya harus dibuat ulang dan kreditnya terpotong lagi: katakan itu sebelum mengubah.

## Contoh

**Sebelum** (kaku, satu kiasan yang tidak dipakai orang):
> Saat masalah menumpuk, kepalanya penuh, dan dia takut jadi beban. Jadi diamnya bukan tenang. Diamnya, penuh.

**Sesudah, tingkat santai:**
> Tapi kalau lagi banyak masalah, dia stres, dan takut ngerepotin kamu. Jadi diamnya itu bukan lagi tenang. Dia lagi stres.

Pilihan lain untuk kata penutup: "lagi banyak pikiran" · "lagi merenung".

**Sebelum:** "Mengapa uang gaji selalu habis sebelum akhir bulan?"
**Sesudah:** "Kenapa gaji selalu udah habis, padahal bulannya belum?"

**Sebelum:** "Dia tidak membalas pesanmu karena sedang sibuk."
**Sesudah:** "Dia nggak bales chat kamu soalnya lagi sibuk." Atau, kalau maksudnya menyindir: "Chat kamu cuma di-read."
