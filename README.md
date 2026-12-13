# Situs Leap 15.0 untuk Pemula (tema kameleon) - Kelompok 4

## Struktur dan bahasa
| File | Bahasa | Fungsi |
|---|---|---|
| index.html, profil.html, sistem-operasi.html, instalasi.html, tutorial.html, rekomendasi.html, tentang.html | HTML | Isi tiap halaman (7 bagian wajib + Tentang) |
| style.css | CSS | Gaya netral abu-putih; warna aksen hanya dari variabel --aksen |
| script.js | JavaScript | Navbar, footer, kameleon (SVG) dan warnanya, grid arsitektur, instalasi, tutorial |
| assets/ | gambar | Tangkapan layar asli milikmu |
| vercel.json | JSON | Opsional, URL bersih saat deploy |

## Peta 7 bagian wajib
Beranda=index, Profil=profil, Arsitektur=sistem-operasi, Instalasi=instalasi, Paket+Pengguna+Perintah=tutorial (6 materi), Kelebihan/Kekurangan=rekomendasi. Tentang wajib untuk keterangan bantuan AI dan kredit gambar.

## Yang harus kamu isi
1. Gambar instalasi (instal-01 sampai instal-30.png) sudah terisi dari demo kelompok, lihat assets/PETA-GAMBAR.txt. Yang masih perlu kamu ambil: paket-01, paket-02, pengguna-01, sudo-01, proses-01, proses-02 (.png). Slot kosong tampil sebagai kotak putus-putus.
2. Teks bertanda "Draf" (Profil, Rekomendasi, Tentang, spek minimum): tulis ulang dengan bahasamu.
3. Kolom "Jelaskan output milikmu" di script.js (array materi): ganti dengan output asli dari mesinmu.
4. Perbarui daftar bantuan AI di tentang.html sesuai kenyataan.

## Menjalankan dan deploy
Live Server di VS Code. Deploy: push ke GitHub, import di Vercel (tanpa build command), atau jalankan vercel --prod.
