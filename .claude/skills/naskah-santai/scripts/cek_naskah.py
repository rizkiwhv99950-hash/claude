#!/usr/bin/env python3
"""Periksa naskah lisan bahasa Indonesia: kata baku, singkatan pesan singkat, kalimat panjang.

  python3 cek_naskah.py script.txt            # tingkat santai (bawaan)
  python3 cek_naskah.py script.txt --gaul     # juga menyarankan bentuk gaul
  python3 cek_naskah.py script.txt --rapi     # hanya singkatan, kata sangat kaku, dan kalimat panjang

Alat ini hanya menandai. Ia tidak bisa menilai apakah sebuah kata cocok dengan konteksnya: itu tugas penulis.
Selalu keluar dengan kode 0.
"""
import re, sys

BAKU = {  # kata → saran santai
    'tidak': 'nggak', 'tak': 'nggak', 'sudah': 'udah', 'telah': 'udah', 'sedang': 'lagi', 'akan': 'bakal / mau', 'hanya': 'cuma', 'saja': 'aja',
    'sangat': 'banget (di belakang kata)', 'ingin': 'mau / pengin', 'seperti': 'kayak', 'bagaimana': 'gimana', 'mengapa': 'kenapa', 'apakah': 'buang, atau "emang"',
    'sebab': 'soalnya', 'tetapi': 'tapi', 'namun': 'tapi', 'jika': 'kalau', 'apabila': 'kalau', 'bila': 'kalau', 'ketika': 'pas / waktu', 'kemudian': 'terus',
    'lalu': 'terus', 'agar': 'biar', 'supaya': 'biar', 'kepada': 'ke', 'bahwa': 'buang, atau "kalau"', 'begitu': 'gitu', 'begini': 'gini', 'demikian': 'gitu',
    'saya': 'aku', 'anda': 'kamu', 'kalian': 'kamu', 'berkata': 'bilang', 'mengatakan': 'bilang', 'berbicara': 'ngomong / ngobrol', 'bercerita': 'cerita',
    'merasa': 'ngerasa', 'memikirkan': 'mikirin', 'berpikir': 'mikir', 'mengetahui': 'tahu', 'memahami': 'ngerti', 'membalas': 'bales', 'menunggu': 'nunggu',
    'membuat': 'bikin', 'memberi': 'kasih', 'memberikan': 'kasih', 'menggunakan': 'pakai', 'memakai': 'pakai', 'membeli': 'beli', 'meminta': 'minta',
    'melihat': 'lihat', 'lelah': 'capek', 'sedikit': 'dikit', 'sebentar': 'bentar', 'menabung': 'nabung', 'berutang': 'ngutang', 'merindukan': 'kangen',
    'membebani': 'ngerepotin', 'merepotkan': 'ngerepotin', 'meninggalkan': 'ninggalin', 'melupakan': 'lupain', 'mencari': 'cari / nyari',
}
RINGAN = {'saat': 'pas / waktu (boleh tetap kalau terasa pas)', 'karena': 'soalnya (boleh tetap)', 'untuk': 'buat (boleh tetap)', 'dengan': 'sama, kalau artinya "bersama"'}
KAKU = {  # hampir selalu tanda kalimat tulisan: susun ulang kalimatnya
    'merupakan', 'adapun', 'yakni', 'yaitu', 'tersebut', 'dikarenakan', 'guna', 'serta', 'maupun', 'sehingga', 'pada dasarnya', 'dalam rangka', 'oleh karena itu',
    'oleh sebab itu', 'hal ini', 'di mana', 'sang', 'para', 'adalah', 'ialah', 'terhadap', 'melainkan', 'ataupun', 'bahkan demikian', 'dirundung', 'berkontemplasi',
}
SINGKATAN = {'yg': 'yang', 'dgn': 'dengan', 'gk': 'nggak', 'ga': 'nggak', 'gak': 'nggak', 'tdk': 'nggak', 'bgt': 'banget', 'dr': 'dari', 'krn': 'karena', 'utk': 'buat',
             'jg': 'juga', 'sdh': 'udah', 'udh': 'udah', 'blm': 'belum', 'dlm': 'dalam', 'tp': 'tapi', 'sm': 'sama', 'org': 'orang', 'jd': 'jadi', 'kl': 'kalau', 'klo': 'kalau',
             'aj': 'aja', 'bs': 'bisa', 'lg': 'lagi', 'skrg': 'sekarang', 'gmn': 'gimana', 'knp': 'kenapa', 'trs': 'terus', 'bnyk': 'banyak', 'km': 'kamu', 'gw': 'gue', 'lu': 'lo'}
GAUL = {'senang': 'seneng', 'diam': 'diem', 'aku': 'gue', 'kamu': 'lo', 'kalau': 'kalo', 'kesal': 'kesel', 'cepat': 'cepet', 'benar': 'bener', 'pengin': 'pengen', 'pakai': 'pake', 'melihat': 'ngeliat'}
PARTIKEL = {'sih', 'deh', 'kok', 'lho', 'loh', 'kan', 'dong', 'nih', 'tuh', 'ya', 'yah'}
MAKS_KATA = 14


def main():
    arg = [a for a in sys.argv[1:] if not a.startswith('--')]
    if not arg:
        print(__doc__); return
    mode = 'gaul' if '--gaul' in sys.argv else 'rapi' if '--rapi' in sys.argv else 'santai'
    teks = re.sub(r'\[[^\]]*\]', ' ', open(arg[0], encoding='utf-8').read())          # buang tag suara [whispers]
    kalimat = [k.strip() for k in re.split(r'(?<=[.!?…])\s+|\n+', teks) if k.strip()]
    kata_all = re.findall(r"[A-Za-zÀ-ÿ'-]+", teks.lower())
    temuan, n_baku = [], 0
    for no, k in enumerate(kalimat, 1):
        kecil = k.lower(); kata = re.findall(r"[A-Za-zÀ-ÿ'-]+", kecil); catatan = []
        for w in kata:
            if w in SINGKATAN: catatan.append(f'singkatan "{w}" → tulis "{SINGKATAN[w]}" (mesin suara mengeja singkatan)')
            elif mode != 'rapi' and w in BAKU: catatan.append(f'baku "{w}" → {BAKU[w]}'); n_baku += 1
            elif mode != 'rapi' and w in RINGAN: catatan.append(f'cek "{w}" → {RINGAN[w]}')
            elif mode == 'gaul' and w in GAUL: catatan.append(f'gaul "{w}" → {GAUL[w]}')
        for f in sorted(KAKU):
            if re.search(r'(?<![a-z])' + re.escape(f) + r'(?![a-z])', kecil): catatan.append(f'kaku "{f}" → susun ulang kalimatnya, jangan cuma ganti kata'); n_baku += 1
        if re.search(r'\d', k): catatan.append('angka → tulis dengan huruf seperti diucapkan')
        if len(kata) > MAKS_KATA: catatan.append(f'{len(kata)} kata → pecah (maks. sekitar {MAKS_KATA} per kalimat)')
        np = [w for w in kata if w in PARTIKEL]
        if len(np) > 1: catatan.append(f'{len(np)} partikel ({", ".join(np)}) → paling banyak satu per kalimat')
        if mode == 'gaul' and {'aku', 'saya'} & set(kata) and {'gue', 'lo'} & set(kata_all): catatan.append('campur "aku/saya" dengan "gue/lo" → pilih satu')
        if catatan: temuan.append((no, k, catatan))
    print(f'naskah: {len(kalimat)} kalimat, {len(kata_all)} kata, tingkat {mode}')
    for no, k, cat in temuan:
        print(f'\n  {no}. {k}')
        for c in dict.fromkeys(cat): print(f'     - {c}')
    if not temuan: print('  tidak ada yang ditandai.')
    print(f'\nkata baku atau kaku: {n_baku}. Ingat: alat ini tidak menilai konteks. Untuk tiap kata kunci, tanyakan "kata apa yang orang ucapkan saat mengalami ini?"')


if __name__ == '__main__':
    main()
