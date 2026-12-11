# Lirik

Pustaka lirik + akor yang simpel: simpan banyak lagu, cari dengan cepat, baca dengan nyaman, gulir otomatis, dan transposisi akor.

## Jalankan

Buka `index.html` langsung di browser, atau jalankan server lokal:

```bash
python -m http.server 8080
# lalu buka http://localhost:8080
```

Tanpa build step, tanpa dependensi.

## Fitur

- **Home + pencarian** — daftar lagu (judul, penyanyi, cuplikan lirik) dengan pencarian yang mencocokkan judul, penyanyi, dan isi lirik. Judul yang cocok muncul lebih dulu; daftar tetap rapi untuk ratusan lagu.
- **Urut abjad** — daftar diurutkan judul A–Z memakai kolasi Indonesia: `2` sebelum `10`, huruf besar/kecil dan tanda diakritik diabaikan, dan lagu tanpa judul turun ke paling bawah. Saat mencari, urutan tetap menurut relevansi, dengan judul sebagai penentu saat nilainya sama.
- **Paginasi** — 20 lagu per halaman dengan nomor halaman (`1 … 4 5 6 … 12`), tombol sebelumnya/berikutnya, dan ringkasan `21–40 dari 145`. Mencari atau menghapus pencarian kembali ke halaman pertama, dan membuka lagu mengingat halamannya supaya tombol kembali mendarat di daftar yang sama. Paginasi hilang saat hasilnya cuma satu halaman.
- **Tambah / hapus lagu** — tombol `+` membuat lirik baru, tombol hapus pakai konfirmasi dua ketuk.
- **Impor banyak lagu** — tombol unduh di samping `+` membuka satu lembar tempel. Awali tiap lagu dengan `## Judul - Penyanyi`, lalu tempel lirik dan akornya. Ratusan lagu masuk sekaligus.
- **Lagu bawaan** — `seed.js` berisi 145 lagu (lirik + akor) yang sudah siap dibaca. Pustaka baru langsung terisi; pustaka yang sudah ada ikut mendapatkannya sekali tanpa kehilangan lagu sendiri. `impor-lagu.txt` memuat teks yang sama untuk ditempel lewat Impor.
- **Next / previous** — dua tombol panah di dock mengambang (bersama play, gulir, dan transpose) untuk pindah ke lagu sebelumnya/berikutnya, dengan posisi `3/145` dan judul lagu sebagai tooltip. Urutannya sama dengan daftar di home, jadi ikut hasil pencarian; di ujung daftar tombolnya hilang.
- **Mode terang / gelap** — tombol di header mengganti tema secara manual (tersimpan), dengan mode sistem sebagai default awal.
- **Gulir otomatis** — kecepatan 21 level (0–20, 7 px/s per level, maksimal 140 px/s) lewat stepper `−` / angka / `+` di dock. Tahan tombol untuk mengulang cepat (mulai 400 ms, lalu tiap 100 ms), ketuk angkanya untuk reset ke level 5 (35 px/s), dan perubahan langsung terasa saat sedang berjalan. Play/jeda tersedia, gulir berhenti sendiri di akhir (tekan lagi untuk mulai dari atas).
- **Akor di atas lirik** — penanda `[Am]` menempelkan akor tepat di atas suku kata sesudahnya, bukan menyatu di dalam baris: tiap potongan jadi kolom akor + lirik, jadi tetap sejajar saat baris dilipat di layar sempit.
- **Mode Rei's Key** — tab di samping Original yang menampilkan lagu dalam bentuk kunci dan capo Rei dari `mykey.js`, dengan Key dan Capo Rei di header. Lagu yang punya entri langsung terbuka di mode ini; transpose manual disembunyikan di sini. Cara mencari kuncinya ada di [KUNCI-REI.md](KUNCI-REI.md).
- **Mode Reharm** — tab di antara Rei's Key dan Editor yang menampilkan saran reharmonisasi level 4 (dari video "Turn ANY Song Into JAZZ"): akor jadi seventh, ii–V sebelum akor tujuan, tritone substitution, passing diminished dan chromatic, serta turnaround 3–6–2–5–1 di akhir. Akor sisipan tampil redup dan miring, dihubungkan dengan `-`; teks lagu tidak berubah. Kunci dideteksi otomatis dan bisa digeser lewat tombol kunci.
- **Transpose** — naik/turun hingga 11 semitone, klik angka untuk reset. Tersimpan per lagu. Akor di baris sendiri, akor inline (`[Am]Halo`), slash chord (`C/G`), dan bar line (`| C | G |`) semuanya ikut; nada dasar mol tetap ditulis mol.
- **Tersimpan otomatis** — seluruh pustaka dan pengaturan disimpan di `localStorage`, termasuk flush saat tab ditutup.
- **Keyboard** — `Spasi` mulai/jeda, `+` / `-` transpose, `[` / `]` memperlambat / mempercepat gulir satu level, `Esc` kembali dari Editor ke mode baca.
- **Desain** — mengikuti skill Apple Design: chrome translusen dengan `backdrop-filter`, tepi material yang menangkap cahaya, tipografi system dengan tracking per ukuran, feedback tekan instan, kontrol tersegmentasi dengan thumb yang meluncur. Mendukung `prefers-reduced-motion`, `prefers-reduced-transparency`, dan `prefers-contrast`.

## Akor yang dikenali

`C`, `Am`, `F#m7b5`, `Bbmaj7`, `Csus4`, `Cadd9`, `C/G` — termasuk bar line `|`, repeat `||: :||`, dan penanda `x2`.
Baris dianggap baris akor hanya jika seluruh isinya akor/penanda; kata di lirik tidak pernah ikut ditranspose.

## Struktur

| File | Isi |
| --- | --- |
| `index.html` | Markup: header, home/pustaka, halaman lagu, dock kontrol |
| `styles.css` | Desain, material, tema terang/gelap, gerak, dan media query aksesibilitas |
| `app.js` | Routing, render, pencarian, autoscroll, transpose, persistensi, shortcut |
| `chords.js` | Parsing & transposisi akor (dipakai browser dan tes) |
| `reharm.js` | Aturan reharmonisasi level 4 dan deteksi kunci (dipakai browser dan tes) |
| `library.js` | Pencarian, pengurutan, paginasi, dan parser impor massal (dipakai browser dan tes) |
| `mykey.js` | Kunci dan capo Rei per lagu untuk mode Rei's Key (lihat `KUNCI-REI.md`) |
| `seed.js` | 145 lagu bawaan (lirik + akor) yang dimuat saat aplikasi pertama dibuka |
| `impor-lagu.txt` | Teks 145 lagu bawaan dalam format Impor, untuk ditempel manual |
| `test/*.test.js` | 53 tes unit untuk transposisi akor, pencarian, pengurutan, paginasi, dan impor |

## Tes

```bash
node --test test/chords.test.js test/library.test.js test/reharm.test.js
```
