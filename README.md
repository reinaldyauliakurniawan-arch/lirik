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
- **Tambah / hapus lagu** — tombol `+` membuat lirik baru, tombol hapus pakai konfirmasi dua ketuk.
- **Impor banyak lagu** — tombol unduh di samping `+` membuka satu lembar tempel. Awali tiap lagu dengan `## Judul - Penyanyi`, lalu tempel lirik dan akornya. Ratusan lagu masuk sekaligus.
- **Lagu bawaan** — `seed.js` berisi 100 lagu (lirik + akor) yang sudah siap dibaca. Pustaka baru langsung terisi; pustaka yang sudah ada ikut mendapatkannya sekali tanpa kehilangan lagu sendiri. `impor-lagu.txt` memuat teks yang sama untuk ditempel lewat Impor.
- **Next / previous** — dua tombol panah di dock mengambang (bersama play, gulir, dan transpose) untuk pindah ke lagu sebelumnya/berikutnya, dengan posisi `3/100` dan judul lagu sebagai tooltip. Urutannya sama dengan daftar di home, jadi ikut hasil pencarian; di ujung daftar tombolnya hilang.
- **Mode terang / gelap** — tombol di header mengganti tema secara manual (tersimpan), dengan mode sistem sebagai default awal.
- **Gulir otomatis** — kecepatan 0–140 px/s, play/jeda, berhenti sendiri di akhir (tekan lagi untuk mulai dari atas).
- **Akor di atas lirik** — penanda `[Am]` menempelkan akor tepat di atas suku kata sesudahnya, bukan menyatu di dalam baris: tiap potongan jadi kolom akor + lirik, jadi tetap sejajar saat baris dilipat di layar sempit.
- **Transpose** — naik/turun hingga 11 semitone, klik angka untuk reset. Tersimpan per lagu. Akor di baris sendiri, akor inline (`[Am]Halo`), slash chord (`C/G`), dan bar line (`| C | G |`) semuanya ikut; nada dasar mol tetap ditulis mol.
- **Tersimpan otomatis** — seluruh pustaka dan pengaturan disimpan di `localStorage`, termasuk flush saat tab ditutup.
- **Keyboard** — `Spasi` mulai/jeda, `+` / `-` transpose, `Esc` kembali ke mode baca.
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
| `library.js` | Pencarian, pengurutan, dan parser impor massal (dipakai browser dan tes) |
| `seed.js` | 100 lagu bawaan (lirik + akor) yang dimuat saat aplikasi pertama dibuka |
| `impor-lagu.txt` | Teks 100 lagu bawaan dalam format Impor, untuk ditempel manual |
| `test/*.test.js` | 29 tes unit untuk transposisi akor, pencarian, dan impor |

## Tes

```bash
node --test test/chords.test.js test/library.test.js
```
