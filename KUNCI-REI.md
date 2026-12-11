# Rumus kunci Rei

Catatan cara mencari kunci gitar yang pas untuk suara Rei. Rumusnya diturunkan dari 32 lagu
yang kuncinya Rei temukan sendiri (Desember 2026). Datanya ada di `mykey.js`.

## Istilah

- **Bentuk kunci**: chord yang dipegang di gitar (G, C, A, D, Em, ...).
- **Kunci yang dinyanyikan** = bentuk kunci + capo. Contoh: G capo 3 = Bb.
- **Kunci rekaman**: kunci lagu aslinya.

## Rumus

### 1. Cari kunci rekaman

Ambil dari chord yang tertulis di chart, lalu tambahkan capo chart-nya.

Jangan percaya baris `Key:` di chart. Isinya tidak konsisten:

- kadang bentuk chord (Hey There Delilah: `Key: C`, capo 2, chord-nya bentuk C)
- kadang kunci yang terdengar (Photograph: `Key: E`, capo 2, chord-nya bentuk D)
- kadang salah (Wonderwall: `Key: F`, padahal Em capo 2, terdengar F#m)

Beberapa rekaman ditala turun setengah nada, jadi chart-nya 1 semitone lebih tinggi dari
rekamannya (More Than Words, I'm Yours).

### 2. Geser sesuai tipe penyanyi

| Penyanyi asli | Geser | Contoh dari lagu yang Rei temukan |
| --- | --- | --- |
| Pria suara tinggi (Bruno Mars, Westlife, Air Supply, Maroon 5, Bryan Adams, Sam Smith, Ne-Yo) | turun 6 | Grenade Dm → Abm, Uptown Girl E → Bb |
| Pria suara biasa (Ed Sheeran, Beatles, Queen, Backstreet Boys, MLTR, Keane) | turun 4 | Photograph E → C, Somebody to Love Ab → E |
| Crooner atau bariton (Sinatra, Bublé, Lennon, Coldplay, Armstrong) | turun 2 | Imagine C → Bb, Viva La Vida Ab → Gb |
| Wanita | naik 2 (sekitar satu oktaf di bawahnya) | Reflection Ab → Bb, I Will Survive Am → Bm |

Kunci yang Rei nyanyikan paling sering jatuh di sekitar **G sampai B**, terutama A dan Bb.
Kemungkinan besar suaranya bariton.

### 3. Pilih bentuk chord, lalu hitung capo

Bentuk yang Rei suka: **G, C, A, D**. Untuk lagu minor: **Em, Am, Bm**.

capo = kunci yang dinyanyikan − bentuk kunci

Urutan pilihan: pakai G kalau capo-nya 0–4, kalau tidak pakai C, lalu D. Lagu minor: Em, lalu
Am, lalu Bm.

| Mau nyanyi di | Bentuk |
| --- | --- |
| G, Ab, A, Bb, B | G capo 0–4 |
| C, Db, D, Eb, E | C capo 0–4 |
| F, Gb | D capo 3–4 |
| Em sampai G#m | Em capo 0–4 |
| Am sampai C#m | Am capo 0–4 |
| Dm, D#m | Bm capo 3–4 |

### 4. Tes di chorus yang paling tinggi

- Terlalu tinggi: turunkan capo 1 fret.
- Terlalu rendah: naikkan capo 1 fret.
- Capo sudah 0 tapi masih terlalu tinggi: ganti bentuk chord (G tanpa capo → D capo 4,
  1 semitone lebih rendah).
- Capo sampai fret 6 ke atas: bunyinya tipis, ganti bentuk (G capo 6 = C capo 1).

Bentuk chord di aplikasi tidak berubah kalau capo digeser, jadi cukup pindah capo-nya.

## Seberapa tepat

Rumus ini diuji balik ke 32 lagu yang kuncinya Rei temukan sendiri:

| Selisih dari pilihan Rei | Jumlah lagu |
| --- | --- |
| tepat | 16 |
| 1 semitone (1 fret) | 12 |
| 3 semitone | 2 (When I Was Your Man, In My Life) |
| 4 semitone | 1 (Careless Whisper) |
| 5 semitone | 1 (Somewhere Over the Rainbow) |

Jadi 28 dari 32 lagu kena atau cuma beda satu fret.

Batasannya:

- **Lagu penyanyi wanita paling lemah datanya.** Contohnya baru 4, dan Over the Rainbow
  justru turun 5, bukan naik.
- **Tipe penyanyi itu penilaian, bukan ukuran.** Salah tipe bisa membuat tebakan meleset
  sekitar 2 semitone.
- **Oktaf tidak kelihatan dari nama kunci.** Turun 6 dan naik 6 hasilnya sama di gitar.
  Rumus ini menganggap Rei selalu menyanyi di bawah penyanyi tenor.
- **Chart belum tentu di kunci rekaman.** Contohnya Wild World di aplikasi ini versi Mr. Big,
  bukan versi Cat Stevens.

## Di aplikasi

Mode **Rei's Key** membaca `mykey.js`. Tiap lagu punya satu baris:

```js
'seed-photograph-ed-sheeran': { key: 'A', capo: 3, from: 'D' },
```

- `key`: bentuk kunci yang Rei pegang.
- `capo`: fret capo Rei (0 = tanpa capo).
- `from`: bentuk kunci chord yang tertulis di chart (bukan baris `Key:`).
  Aplikasi menggeser chord sebanyak `key − from`.

`mykey.js` punya dua blok: lagu yang kuncinya Rei temukan sendiri, dan blok **Tebakan** yang
dihitung dengan rumus ini untuk 113 lagu lainnya. Kalau Rei sudah mencoba sebuah lagu dan
menemukan kuncinya, pindahkan barisnya dari blok Tebakan ke blok atas.
