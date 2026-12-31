// Data awal (seed) untuk versi demo GenSafe
const SEED = {
  artikel: [
    { id: 1, judul: "Mengenal Kesetaraan Gender dan SDG 5", kategori: "Konsep Dasar", publik: true, tanggal: "2025-10-02", penulis: "Tim GenSafe",
      ringkasan: "Apa itu kesetaraan gender dan mengapa menjadi salah satu Tujuan Pembangunan Berkelanjutan.",
      isi: "Kesetaraan gender berarti setiap orang, apa pun gendernya, memiliki hak, tanggung jawab, dan kesempatan yang sama. Tujuan Pembangunan Berkelanjutan (SDG) nomor 5 menargetkan penghapusan diskriminasi dan kekerasan berbasis gender, serta partisipasi yang setara dalam kehidupan sosial, ekonomi, dan politik.\n\nKesetaraan tidak berarti semua orang harus diperlakukan persis sama, tetapi setiap orang mendapat akses dan kesempatan yang adil sesuai kebutuhannya." },
    { id: 2, judul: "Stereotip Gender di Sekitar Kita", kategori: "Konsep Dasar", publik: true, tanggal: "2025-10-05", penulis: "Tim GenSafe",
      ringkasan: "Mengenali anggapan umum tentang peran laki-laki dan perempuan yang membatasi pilihan seseorang.",
      isi: "Stereotip gender adalah anggapan umum tentang sifat atau peran yang dianggap pantas untuk gender tertentu, misalnya \"laki-laki tidak boleh menangis\" atau \"perempuan tidak cocok menjadi pemimpin\".\n\nStereotip seperti ini dapat membatasi pilihan pendidikan, pekerjaan, dan cara seseorang mengekspresikan diri. Langkah awal mengatasinya adalah menyadari dan mempertanyakan anggapan tersebut." },
    { id: 3, judul: "Mengenali Bentuk-Bentuk Pelecehan di Ruang Publik", kategori: "Pencegahan Kekerasan", publik: true, tanggal: "2025-10-09", penulis: "Tim GenSafe",
      ringkasan: "Pelecehan tidak selalu berupa kontak fisik. Kenali bentuknya agar bisa bertindak.",
      isi: "Pelecehan di ruang publik bisa berupa komentar bernada seksual, siulan, tatapan yang mengintimidasi, mengikuti seseorang, hingga sentuhan tanpa persetujuan.\n\nJika mengalami atau menyaksikannya, utamakan keselamatan, cari tempat yang ramai, dan minta bantuan orang di sekitar. Catat waktu, lokasi, dan ciri pelaku untuk keperluan pelaporan." },
    { id: 4, judul: "Cara Menjadi Saksi yang Membantu (Bystander)", kategori: "Pencegahan Kekerasan", publik: false, tanggal: "2025-10-14", penulis: "Tim GenSafe",
      ringkasan: "Lima langkah sederhana yang bisa dilakukan saat menyaksikan pelecehan.",
      isi: "Saat menyaksikan pelecehan, Anda bisa: (1) mengalihkan perhatian pelaku, (2) meminta bantuan petugas atau orang lain, (3) mendokumentasikan kejadian dari jarak aman, (4) menanyakan kondisi korban setelah kejadian, dan (5) menegur pelaku secara langsung bila situasi aman.\n\nPilih cara yang paling aman untuk Anda dan korban." },
    { id: 5, judul: "Menjaga Kesehatan Mental Setelah Mengalami Kekerasan", kategori: "Kesehatan Mental", publik: false, tanggal: "2025-10-20", penulis: "Tim GenSafe",
      ringkasan: "Reaksi setelah peristiwa traumatis itu wajar. Dukungan dapat membantu pemulihan.",
      isi: "Setelah mengalami kekerasan, wajar jika muncul rasa takut, sedih, marah, atau sulit tidur. Bicarakan dengan orang yang dipercaya, jaga rutinitas sederhana, dan jangan ragu mencari bantuan profesional seperti psikolog atau konselor.\n\nPemulihan setiap orang berbeda, dan meminta bantuan adalah langkah yang berani." },
    { id: 6, judul: "Hak-Hak Korban dalam Proses Pelaporan", kategori: "Hukum dan Hak", publik: false, tanggal: "2025-10-27", penulis: "Tim GenSafe",
      ringkasan: "Korban berhak atas rasa aman, kerahasiaan, dan pendampingan.",
      isi: "Korban kekerasan berhak mendapatkan perlindungan, kerahasiaan identitas, pendampingan, serta informasi mengenai perkembangan laporannya.\n\nLembaga layanan dan unit perlindungan perempuan dan anak dapat membantu korban memahami langkah yang bisa ditempuh. Untuk kepastian hukum, konsultasikan dengan pendamping atau penasihat hukum." }
  ],
  kuis: [
    { id: 1, judul: "Dasar-Dasar Kesetaraan Gender", kategori: "Konsep Dasar", level: "Mudah", minLulus: 60, menit: 5,
      deskripsi: "Uji pemahaman awal tentang konsep kesetaraan gender dan SDG 5.",
      soal: [
        { q: "SDG nomor berapa yang membahas kesetaraan gender?", o: ["SDG 3", "SDG 5", "SDG 10", "SDG 13"], a: 1 },
        { q: "Kesetaraan gender berarti...", o: ["Semua orang diperlakukan persis sama tanpa melihat kebutuhan", "Setiap orang memiliki hak dan kesempatan yang adil", "Satu gender diprioritaskan", "Peran ditentukan sejak lahir"], a: 1 },
        { q: "Contoh stereotip gender adalah...", o: ["Semua orang berhak sekolah", "Laki-laki tidak boleh menangis", "Setiap orang boleh memilih pekerjaan", "Pekerjaan rumah bisa dibagi bersama"], a: 1 },
        { q: "Partisipasi setara dalam pengambilan keputusan termasuk target dari...", o: ["Kesetaraan gender", "Ketahanan pangan", "Energi bersih", "Kehidupan bawah laut"], a: 0 }
      ] },
    { id: 2, judul: "Mengenali dan Mencegah Pelecehan", kategori: "Pencegahan Kekerasan", level: "Sedang", minLulus: 70, menit: 6,
      deskripsi: "Pahami bentuk pelecehan dan langkah aman saat menyaksikannya.",
      soal: [
        { q: "Manakah yang termasuk pelecehan verbal?", o: ["Memberi salam sopan", "Komentar bernada seksual kepada orang asing", "Bertanya arah jalan", "Mengucapkan terima kasih"], a: 1 },
        { q: "Saat menyaksikan pelecehan, langkah yang paling aman adalah...", o: ["Diam dan pergi", "Merekam lalu menyebarkan wajah korban", "Meminta bantuan petugas atau orang sekitar", "Menyalahkan korban"], a: 2 },
        { q: "Informasi apa yang berguna dicatat untuk laporan?", o: ["Waktu, lokasi, dan ciri pelaku", "Warna baju saksi", "Cuaca hari itu", "Nama hewan peliharaan korban"], a: 0 },
        { q: "Persetujuan (consent) harus...", o: ["Diasumsikan", "Diberikan dengan jelas dan sukarela", "Dipaksa", "Tidak diperlukan"], a: 1 },
        { q: "Pelecehan bisa terjadi tanpa kontak fisik.", o: ["Benar", "Salah"], a: 0 }
      ] }
  ],
  forum: [
    { id: 1, judul: "Bagaimana cara menegur teman yang suka bercanda seksis?", kategori: "Diskusi Umum", penulis: "Nadia", waktu: "2025-11-02T10:12", dilihat: 42,
      isi: "Teman satu kelompokku sering bercanda yang merendahkan perempuan. Aku ingin menegur tanpa membuat suasana canggung. Ada saran?",
      balasan: [ { penulis: "Rafi", isi: "Coba ajak bicara berdua dulu, jelaskan kenapa candaannya tidak lucu bagimu.", waktu: "2025-11-02T11:40" } ] },
    { id: 2, judul: "Pengalaman membagi pekerjaan rumah secara adil", kategori: "Keluarga", penulis: "Bima", waktu: "2025-11-05T19:03", dilihat: 27,
      isi: "Di rumahku sekarang kami membuat jadwal piket bersama untuk semua anggota keluarga. Ternyata semua jadi lebih ringan. Ada yang punya pengalaman serupa?",
      balasan: [] }
  ],
  konselor: ["Psikolog Klinis", "Konselor Pendamping Korban", "Konsultan Hukum"]
};
