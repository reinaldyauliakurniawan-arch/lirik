# Rumus kunci Rei

Catatan cara mencari kunci gitar yang pas untuk suara Rei. Rumusnya diturunkan dari 41 lagu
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

### 2. Geser 6 semitone

Kunci yang Rei nyanyikan = kunci rekaman + 6 semitone (sama dengan turun 6, gitar tidak membedakan).

Rumus lama menggeser sesuai tipe penyanyi (pria tinggi −6, pria biasa −4, crooner −2, wanita +2).
Waktu diuji ke 9 lagu yang Rei temukan setelahnya, cuma 2 yang kena atau beda 1 fret. Lagu Ed Sheeran,
Oasis, Keane, dan Queen ternyata Rei nyanyikan jauh lebih tinggi dari tebakan "pria biasa −4".

Geser tetap 6 semitone lebih cocok: di 41 lagu Rei, 9 tepat dan 22 kena atau beda 1 fret. Di 9 lagu baru
tadi, 4 kena atau beda 1 fret.

Sudah dicoba juga menebak dari **nada tertinggi lagu** (rentang melodi dari Hooktheory, 111 dari 145 lagu
ada datanya): anggap Rei selalu menaruh nada puncaknya di nada yang sama. Hasilnya lebih buruk (14 dari
35 kena atau beda 1 fret), jadi tidak dipakai. Kemungkinan karena data Hooktheory sering beda kunci atau
oktaf dari rekaman, dan Rei tidak selalu menyanyi di batas atas suaranya.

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

Geser 6 semitone, diuji ke 41 lagu yang kuncinya Rei temukan sendiri:

| Selisih dari pilihan Rei | Jumlah lagu |
| --- | --- |
| tepat | 9 |
| 1 semitone (1 fret) | 13 |
| 2 semitone atau lebih | 19 |

Jadi sekitar separuh tebakan kena atau cuma beda satu fret. Sisanya perlu dicoba Rei sendiri.

Batasannya:

- **Pilihan Rei memang menyebar.** Geser dari kunci rekaman ke kunci Rei berkisar 1 sampai 11 semitone.
  Tidak ada satu angka yang cocok untuk semua lagu.
- **Oktaf tidak kelihatan dari nama kunci.** Turun 6 dan naik 6 hasilnya sama di gitar.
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
dihitung dengan rumus ini untuk 104 lagu lainnya. Kalau Rei sudah mencoba sebuah lagu dan
menemukan kuncinya, pindahkan barisnya dari blok Tebakan ke blok atas.

## Cara memasukkan kunci dari Rei (untuk orang atau AI agent)

Rei biasanya mengirim tabel `Judul  Bentuk  Capo`. Untuk tiap baris:

1. Cari id lagunya di `seed.js` lewat judulnya (contoh: "Clock" → `seed-clocks-coldplay`).
2. Ubah **hanya** `key` dan `capo`. Jangan ubah `from`, karena itu milik chart, bukan milik Rei.
3. Capo `-` atau kosong artinya `0`.
4. `key` harus **sama mayor/minornya dengan `from`**. Aplikasi cuma membandingkan nada dasarnya.
   Kalau chart-nya minor (`from: 'Em'`) tapi Rei menulis bentuk mayor, pakai relatif minornya:
   E → C#m, G → Em, C → Am, D → Bm, A → F#m. Contoh: Rei menulis Clocks "E capo 2",
   dan yang disimpan `{ key: 'C#m', capo: 2, from: 'Em' }`. Begitu juga sebaliknya.
5. Pindahkan barisnya dari blok **Tebakan** ke blok atas (kunci dari Rei), lalu cek ulang
   dengan `node -e "global.window={};require('./mykey.js')"`.
6. Kalau satu lagu muncul dua kali dengan kunci berbeda (Wild World), tanyakan ke Rei, atau
   tulis pilihannya di komentar.
