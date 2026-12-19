# AKSARELA — Accessible Learning Ecosystem
Akses setara, belajar tanpa batas. Purwarupa privat untuk Basolang National Essay Competition 2026, subtema Pendidikan dan Kebudayaan yang Berkelanjutan. Jadwal, materi, dan kasus merupakan data demonstrasi; identitas profil mengikuti masukan pengguna; tidak berafiliasi dengan perguruan tinggi, SIKULI, SAIRA, atau ULD nyata.

## Jalankan
1. Ekstrak ZIP dan buka folder AKSARELA dengan VS Code (File > Open Folder).
2. Klik kanan index.html > Open with Live Server. Alternatif: jalankan `python -m http.server 8000` dari folder ini, kemudian buka http://localhost:8000.
3. Jangan menggunakan file:// jika ingin mencoba pemindaian PDF karena pemrosesan modul/worker membutuhkan server HTTP.
4. Beranda mahasiswa terbuka langsung; tidak perlu akun. Pilih peran di header. Nama relawan dapat diganti pada header relawan.
5. Publikasi ke GitHub Pages hanya setelah memastikan aturan panitia memperbolehkannya. Unggah isi folder ke root repo dan pilih Pages > Deploy from a branch > main / root.

## Skenario demonstrasi
- Beranda mahasiswa langsung memakai navigasi audio permanen, tanpa tombol aktivasi atau pengalih mode. Ketuk teks, judul, angka, kartu informasi, ikon berlabel atau tombol untuk mendengarkan isinya. Ketuk lagi kontrol yang sama untuk membuka atau menjalankan, tanpa pesan instruksi tambahan. Ketukan pada teks nonaksi tidak membuka halaman. Pilihan native (misalnya pemilih peran) dibuka pada ketukan kedua dan pilihan dapat dibuat dengan mekanisme perangkat. Keyboard/aktivasi aksesibilitas native tetap berfungsi langsung. Dosen, relawan, dan ULD menggunakan navigasi standar tanpa asisten suara, tombol dengarkan, pengaturan aksesibilitas atau getaran. Menu Profil Pengguna menggantikannya. Perubahan peran menutup panel suara dan menghentikan pembacaan. Identitas peran Mahasiswa Disabilitas Netra dan penjelasan navigasi ditampilkan pada beranda. Logo Akademi Basolang menggunakan berkas yang diberikan pengguna pada penanda lomba, bukan klaim afiliasi resmi.
- Browser dapat membatasi suara sebelum interaksi pengguna; ketukan pertama memicu ucapan tanpa tombol aktivasi. Audio eksplorasi merupakan simulasi aplikasi, bukan pengganti TalkBack/VoiceOver. Jeda setelah eksplorasi menyimpan posisi perkiraan ucapan dari kejadian boundary yang didukung mesin suara; lanjut memulai lagi dari posisi tersimpan (atau awal apabila boundary tidak tersedia).

- Mata Kuliah: enam mata kuliah dengan total 48 materi singkat sintetis. Pilih mata kuliah, lalu materi. Pada dokumen siap baca, baca per bagian, maju/mundur, ulang, jeda, lanjut, unduh, ringkasan, latihan sederhana. Posisi bacaan disimpan di browser. Materi bukan kurikulum lengkap.
- Ajukan Bantuan: Pemrosesan Bahasa Alami > Word2Vec > Ajukan/pantau > Konfirmasi. Identitas, hambatan, tenggat, dan skor otomatis; tidak perlu isi form. Permintaan ganda ditolak.
- ULD: Prioritas Adaptasi > Tinjau Word2Vec > Pencocokan Relawan > pilih relawan (contoh Rafi: deskripsi visual).
- Relawan: pilih profil yang sama dengan penugasan, buka Ruang Adaptasi, tinjau teks yang sudah tersedia, kirim hasil. Dosen juga dapat memperbaiki materi.
- ULD: Verifikasi Materi, centang tiga kriteria dan setujui atau kembalikan revisi.
- Mahasiswa: Status Bantuan > Buka materi. Deskripsi diagram Word2Vec dapat dibacakan dari hasil adaptasi. Pengaturan > Mulai ulang simulasi menghapus perubahan sesi dan progres bacaan.

## AKSARA Haptic
Menu AKSARA Haptic memungkinkan mengaktifkan getaran, mengatur durasi, memilih kategori, dan menguji pola.
| Pola | Arti | Durasi / jeda (ms) |
|---|---|---|
| 1 pendek | pemilihan elemen | 80 |
| 2 pendek | berhasil | 100,100,100 |
| 3 pendek | informasi/notifikasi | 100,100,100,100,100 |
| 1 panjang | kesalahan | 600 |
| pendek+panjang | peringatan | 100,150,450 |
| panjang+2 pendek | materi siap | 400,120,100,120,100 |

Pola diusulkan, bukan hasil uji persepsi pengguna. Vibration API memerlukan aktivasi pengguna dan dukungan browser/perangkat. Chrome Android biasanya mendukung; Safari iOS tidak. Jika tidak didukung, suara dan teks tetap tersedia. Status uji 'pola diminta' bukan bukti motor fisik bergetar. Getaran navigasi otomatis hanya pada mahasiswa; ketuk ulang kontrol yang sama tidak harus cepat. Interaksi nyata TalkBack/VoiceOver/NVDA belum diuji; pembacaan ganda dapat terjadi tergantung perangkat. Tidak meniru seluruh gestur pembaca layar asli.

## Teknologi dan batasan
HTML/CSS/JS; Manrope dan Lucide lokal. PDF.js membaca lapisan teks maksimal 15 halaman awal. Tesseract.js memakai unduhan mesin/model bahasa dari internet; gambar membutuhkan pengujian aktual. Gunakan sampel TXT/PDF pada folder samples, atau tombol contoh simulasi; hasil contoh tidak berasal dari OCR nyata. OCR tidak menyertifikasi aksesibilitas. Asisten berbasis aturan, bukan model AI generatif. SpeechSynthesis bergantung suara perangkat, pengenalan suara bergantung browser dan izin mikrofon. Audio dapat diproses layanan browser. Jangan memasukkan data sensitif.

Skor usulan = 20 × tingkat hambatan (0–3) + maks(0, 40 − tenggat jam). Pencocokan menggunakan aturan kompetensi dan waktu, bukan optimasi tervalidasi empiris. ULD tetap mengonfirmasi penugasan. Peninjauan materi dilakukan manusia. Latihan dalam versi ini adalah contoh sederhana mengenai kebiasaan belajar, bukan bank soal akademik. Deskripsi visual tersedia pada kasus contoh; tidak mengklaim menghasilkan deskripsi gambar otomatis. Satu profil mahasiswa utama, empat peran, lima profil relawan. Data sesi hilang saat reload, preferensi dan posisi baca disimpan lokal. Tidak ada server autentikasi, database, integrasi LMS, atau pengiriman notifikasi nyata di luar aplikasi.

## Pemeriksaan ulang
`node --check app.js`, `node --check seed.js`, dan `node test-flow.cjs` memeriksa sintaks, render string dengan DOM tiruan, data, logika ucapan elemen, pemisahan peran, ketukan ganda, kontrol native tiruan, pola navigator.vibrate tiruan, pengajuan otomatis, perpindahan bagian, alur antarperan dan validasi. Lihat TEST-RESULTS.txt. Pemeriksaan ini bukan pengujian browser nyata: executable Chromium tidak terpasang pada lingkungan pengembangan. Pengujian audio, getaran fisik, OCR, visual responsif, dan pembaca layar harus dilakukan pada perangkat pengguna sebelum klaim kepatuhan WCAG atau finalisasi publikasi.

## Revisi tampilan akhir
Logo, ilustrasi ruang, dan dua ilustrasi pemberitahuan menggunakan empat berkas gambar asli dari pengguna. Teks pemberitahuan tetap berupa HTML sehingga dapat dibaca dan dinavigasi. Profil mahasiswa berisi data demonstrasi yang diberikan pengguna. Hindari menerbitkan data pribadi tanpa izin.
