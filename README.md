# Kejutan Wadaa — Christmas story website

## Cara menjalankan di VS Code
1. Ekstrak ZIP.
2. Buka folder `kejutan-wadaa-christmas` di VS Code.
3. Masukkan tiga gambar referensi kamu ke folder `images` dan gunakan nama persis:
   - `santa.png` — karakter kamu dengan kostum Santa
   - `pohon-natal.png` — pohon Natal dengan ornamen karakter kamu
   - `hadiah-bunga.png` — karakter kamu membawa bunga
4. Jalankan `index.html` dengan ekstensi **Live Server** (klik kanan → Open with Live Server).
   Bisa juga buka `index.html` langsung di browser, tetapi Live Server lebih nyaman.

## Catatan
- Website dibuat dengan HTML, CSS, dan JavaScript biasa; tidak perlu npm atau instalasi dependency.
- Efek salju berjalan sepanjang website.
- Folder `images` sudah berisi fotomu. Untuk mengganti, pakai nama file yang sama. `santa.png` sebaiknya berlatar transparan.
- Buket 💐 adalah tambahan. Kalau `hadiah-bunga.png` barumu sudah berisi bunga, hapus `<span class="bouquet">💐</span>` di `index.html`.
- Font Google akan membutuhkan koneksi internet; jika offline, website tetap berjalan dengan font cadangan.
- Teks surat dan dialog bisa diedit langsung di `index.html`.

## Rekaman suara untuk surat
1. Taruh rekamanmu di `assets/audio/surat-santa.mp3` (nama harus persis, huruf kecil).
2. Muat ulang halaman. Suara mulai saat amplop dibuka, dan bisa di-pause, digeser, atau diputar ulang.
3. Format lain (mis. `.m4a` atau `.wav`): taruh di folder yang sama, lalu ubah `src` pada `<audio id="voice">` di `index.html`. Jangan hanya mengganti akhiran nama file. `.ogg`/`.opus` tidak selalu bisa diputar di iPhone, jadi pakai `.mp3` atau `.m4a`.

## Versi sinematik
- Adegan pintu kini ada di dalam ruang tamu (`index.html`, bagian `doorway`).
- Api perapian diatur di `fire.js`.
- Rekaman diputar saat amplop dibuka. Kalau browser menolak, tombol ▶ akan berdenyut.

## Suara ketukan pintu
Taruh file di `assets/audio/ketukan-pintu.mp3` (satu rangkaian "tok tok tok", idealnya di bawah 1,5 detik).
Kalau file tidak ada, dipakai ketukan sintetis setelah pengguna menyentuh layar.
Teks pikiran Wadaa dan jeda ketukan bisa diubah di `pintu.js`. Pintu dibuka dengan mengeklik pintunya.

## Cara bermain (versi interaktif, menggantikan petunjuk tombol lama)
Pintu → Santa (bicara) → Santa (pohon) → Santa (hadiah) → kotak hadiah → amplop 💌 → Santa (peluk).
Objek yang aktif akan berpendar atau bergerak. Klik kotak dialog untuk menampilkan seluruh teks.
Peluk aktif setelah rekaman selesai, atau paling lambat 30 detik setelah surat dibuka.
Teks dialog dan urutan tahap ada di `script.js`.

## Versi kuis pixel
Urutan: pintu → Santa → Santa (pohon) → Santa (kuis, 3 pertanyaan) → hadiah (zoom) → hadiah (buka) → amplop → ketuk surat untuk bagian berikutnya → Santa (peluk).
Pertanyaan dan jawaban benar ada di `quiz.js`. Font: Pixelify Sans dan Press Start 2P (butuh internet; offline memakai font monospace).

## Dunia pixel 16-bit
- `pixel.js`: ruangan, perapian, jendela, lampu, tekstur pintu/hadiah/amplop, frame jalan Santa, fade, dan parallax. `fire.js` sudah diganti.
- `images/santa-pixel0.png` dan `santa-pixel1.png`: sprite badan Santa dengan foto wajah asli (bukan hasil generasi AI). `santa.png` tetap disimpan.
- `images/pohon-natal.png` dan `hadiah-bunga.png` tidak diubah.
- Ubah juga `index.html` dan `room.css` (gaya).
