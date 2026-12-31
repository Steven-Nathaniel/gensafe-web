# GenSafe – Website Edukasi Kesetaraan Gender (SDG 5)

Website edukasi kesetaraan gender dan ruang aman publik: modul edukasi, kuis interaktif, forum diskusi, pelaporan kasus anonim, jadwal konsultasi, dan fitur SOS darurat.

Proyek kelompok (5 orang), mata kuliah **Web Design and Development**, Universitas Multimedia Nusantara, 2025.

**Demo:** [steven-nathaniel.github.io/gensafe-web](https://steven-nathaniel.github.io/gensafe-web/)

**Video demo versi asli:** [youtu.be/GKwywjvQPPw](https://youtu.be/GKwywjvQPPw)

> **Catatan:** kode asli proyek ini hilang. Repositori ini berisi versi demo yang dibangun ulang berdasarkan laporan dan desain proyek. Versi asli dibangun dengan Laravel, MySQL (17 tabel), Blade, dan Tailwind CSS. Versi demo ini dibuat dengan HTML, CSS, dan JavaScript, dan menyimpan data di browser (localStorage), sehingga bisa langsung dicoba tanpa server.

## Fitur

| Fitur | Isi |
|---|---|
| Login dan registrasi | Daftar dengan nama, email, dan password, lalu masuk ke dashboard |
| Modul edukasi | Artikel per kategori. Sebagian artikel bisa dibaca tanpa login |
| Kuis edukasi | Batas waktu, nilai minimum lulus, skor dalam persen, dan koreksi jawaban |
| Forum diskusi | Membuat diskusi, membalas, menghapus balasan, dan jumlah dilihat |
| Pelaporan kasus | Formulir laporan yang bisa dikirim secara anonim, beserta status penanganannya |
| Konsultasi | Membuat jadwal konsultasi dengan konselor |
| SOS darurat | Tombol SOS, kontak darurat dengan kontak utama, dan riwayat SOS |
| Admin | Mengubah status laporan dan konsultasi, menghapus diskusi, dan melihat pengguna |

Akun demo admin: `admin@gensafe.demo` / `admin123`

## Tampilan versi asli (dari laporan proyek)

| Dashboard | Forum diskusi |
|---|---|
| ![Dashboard](docs/asli-dashboard.png) | ![Forum](docs/asli-forum.png) |

| Buat laporan | Jadwal konsultasi |
|---|---|
| ![Buat laporan](docs/asli-buat-laporan.png) | ![Konsultasi](docs/asli-konsultasi.png) |

## Tampilan versi demo

![Beranda](docs/demo-beranda.png)

[Hasil kuis](docs/demo-hasil-kuis.png) · [Halaman SOS](docs/demo-sos.png)

## Cara menjalankan

Buka demo di link di atas, atau jalankan secara lokal:

```bash
python3 -m http.server 8000
# lalu buka http://localhost:8000
```

## Peran saya di proyek asli

Web design, wireframe, perancangan basis data, laporan, dan video demo.

## Teknologi

Versi asli: Laravel · PHP · MySQL · Blade · Tailwind CSS · Vite
Versi demo: HTML · CSS · JavaScript
