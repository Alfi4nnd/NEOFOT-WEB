NEOFOT — WEBSITE PROFILE
========================

CARA MENJALANKAN
1. Extract ZIP ini.
2. Buka folder NEOFOT-Website.
3. Klik dua kali index.html, atau jalankan dengan Live Server di VS Code.
4. Website siap dilihat. Internet diperlukan untuk memuat Google Fonts.

ISI FOLDER
- index.html : struktur halaman dan konten
- style.css  : warna, layout, animasi, responsive design
- script.js  : menu, dark/light mode, terjemahan, cursor, tahun copyright
- assets/images/ : tempat logo dan foto
- assets/videos/ : tempat video

MENGGANTI LOGO
Di index.html cari komentar "Ganti isi .logo-frame". Ganti bagian .logo-frame menjadi:
<div class="logo-frame"><img src="assets/images/logo.png" alt="Logo NEOFOT"></div>
Logo ditampilkan dalam frame 1:1.

MENGGANTI 5 FOTO PORTOFOLIO
Cari setiap blok <div class="media-placeholder"> di index.html, lalu ganti dengan:
<div class="media-placeholder"><img src="assets/images/portfolio-01.jpg" alt="Project 01"></div>
Ubah nama file untuk slot 02 sampai 05. Tambahkan CSS berikut di akhir style.css:
.media-placeholder img { width:100%; height:100%; object-fit:cover; position:absolute; inset:0; }

MENGGANTI 3 VIDEO
Cari setiap blok <div class="video-placeholder">, lalu ganti dengan:
<div class="video-placeholder"><video controls playsinline preload="metadata"><source src="assets/videos/video-01.mp4" type="video/mp4"></video></div>
Ubah nama file untuk slot 02 dan 03. Tambahkan CSS berikut di akhir style.css:
.video-placeholder video { width:100%; height:100%; object-fit:cover; position:absolute; inset:0; }

KUSTOMISASI
- Warna utama dapat diubah di bagian :root pada style.css.
- Pilihan bahasa dan teks terjemahan berada di objek translations pada script.js.
- Mode tema tersimpan di browser pengunjung.
- Menu hamburger tetap menempel di kanan atas saat halaman di-scroll.
- Untuk mengubah alamat email kontak, edit href="mailto:hello@neofot.com" di index.html.

Catatan: alamat email dan nama proyek adalah contoh yang bisa kamu ubah. Placeholder foto/video sengaja dibuat kosong agar kamu dapat memasukkan karya sendiri.
