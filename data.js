/* =====================================================
   data.js — SEMUA KONTEN WEBSITE ADA DI SINI
   Untuk mengganti placeholder, cukup edit file ini.
   Cari tanda "[" (Ctrl+F) untuk menemukan placeholder.
   ===================================================== */

// ---------- Profil ----------
const profile = {
  name: "Nenden Safira Azzahra",
  nickname: "Fira",
  role: "Mahasiswa S1 Sistem Informasi",
  campus: "Universitas Pamulang Kampus Kota Serang",
  // Isi dengan path foto, contoh: "assets/img/profile/profile.jpg"
  // Kosongkan ("") untuk menampilkan placeholder foto profil.
  photo: "assets/img/profile/profile.png"
};

// ---------- Skills (tanpa persentase) ----------
// level: "Pemula" | "Menengah" | null (null = belum dikonfirmasi)
const skillGroups = [
  {
    title: "Web",
    icon: "bi-globe2",
    items: [
      { name: "HTML", level: "Pemula" },
      { name: "CSS", level: "Pemula" },
      { name: "JavaScript", level: "Pemula" }
    ]
  },
  {
    title: "Pemrograman & Data",
    icon: "bi-code-slash",
    items: [
      { name: "Flutter", level: "Pemula" },
      { name: "Python", level: "Pemula" },
      { name: "SQL", level: "Pemula" }
    ]
  },
  {
    title: "Office",
    icon: "bi-file-earmark-text",
    items: [
      { name: "Microsoft Word", level: "Pemula" },
      { name: "Microsoft Excel", level: "Pemula" }
    ]
  }
];

// ---------- Kontak ----------
// Item dengan url kosong TIDAK ditampilkan. Isi "url" untuk memunculkannya, contoh:
//   Email    : "mailto:nama@email.com"   (mengaktifkan juga formulir pesan)
//   GitHub   : "https://github.com/username"
//   WhatsApp : "https://wa.me/628xxxxxxxxxx"
// "text" = tulisan yang tampil. Biarkan "[...]" agar otomatis diambil dari url.
const contacts = [
  { label: "Email",     icon: "bi-envelope",  text: "sfrazhraa2@gmail.com", url: "mailto:sfrazhraa2@gmail.com" },
  { label: "GitHub",    icon: "bi-github",    text: "github.com/sfrazhraa",  url: "https://github.com/sfrazhraa" },
  { label: "Instagram", icon: "bi-instagram", text: "@sfraaz.n",             url: "https://www.instagram.com/sfraaz.n/" },
  { label: "LinkedIn",  icon: "bi-linkedin",  text: "[LINKEDIN]",  url: "" },
  { label: "WhatsApp",  icon: "bi-whatsapp",  text: "083822477489",          url: "https://wa.me/6283822477489" }
];

// ---------- Proyek ----------
// cover : (opsional) gambar kartu rasio 16:9. Jika kosong, dipakai gambar pertama di images.
// images: daftar gambar galeri di modal, berupa { src: "path", caption: "keterangan" }.
//         Kosong [] = placeholder otomatis. (Teks "path" saja juga boleh.)
// gallery: (opsional) "phone" = screenshot HP (portrait), strip geser utuh.
//          "page"  = screenshot halaman website penuh (tinggi), bisa digulir di modal.
// links: url kosong ("") = tombol disembunyikan. Isi url untuk memunculkannya.
// details: baris info di modal. Nilai yang diawali "[" tampil sebagai placeholder.
const projects = [
  {
    id: "dreamscape",
    name: "Dreamscape",
    subtitle: "Your Personal Reading Universe",
    category: "Mobile Application / Reading Tracker",
    tags: [
      { label: "Aplikasi Mobile", kind: "app" },
      { label: "Individu", kind: "solo" }
    ],
    status: "Selesai — Version 1.0.0",
    summary: "Aplikasi Reading Tracker untuk mencatat, mengelola, dan memantau progres bacaan dalam satu tempat.",
    description: [
      "Dreamscape merupakan aplikasi Reading Tracker yang dikembangkan untuk membantu pengguna mencatat, mengelola, dan memantau progres bacaan dalam satu tempat. Ide pengembangannya berawal dari pengalaman pribadi saya yang memiliki banyak daftar bacaan sehingga cukup kesulitan dalam mencatat dan memantau perkembangan membaca.",
      "Aplikasi ini memungkinkan pengguna mengelola berbagai jenis bacaan, seperti manhwa, manga, webnovel, novel, dan anime.",
      "Dreamscape dikembangkan menggunakan Flutter sebagai teknologi aplikasi, PHP untuk backend dan API, serta MySQL sebagai database. Proyek ini dikerjakan secara mandiri dan telah mencapai versi 1.0.0."
    ],
    features: [
      "Login dan registrasi",
      "Penambahan data bacaan",
      "Pencarian, filter, dan pengurutan",
      "Pengaturan status membaca",
      "Daftar favorit",
      "Pengelolaan data bacaan",
      "Statistik perkembangan membaca"
    ],
    note: "Rencana ke depan: pengembangan ke versi 2 dengan penyempurnaan dan penambahan fitur. Versi tersebut belum mulai dikerjakan karena kesibukan perkuliahan.",
    details: [
      ["Jenis Proyek", "Tugas Ujian Akhir Semester 4"],
      ["Pengerjaan", "Individu"],
      ["Teknologi", "Flutter, PHP, MySQL"],
      ["Peran & Kontribusi", "Dikerjakan secara mandiri"],
      ["Tujuan", "Membantu pengguna mencatat, mengelola, dan memantau progres bacaan"]
    ],
    // cover = gambar kartu (16:9). images = galeri di modal (screenshot portrait ditampilkan utuh).
    cover: "assets/img/projects/dreamscape/dreamscape-cover.jpg",
    gallery: "phone",
    images: [
      { src: "assets/img/projects/dreamscape/dreamscape-01-login.jpg", caption: "Login" },
      { src: "assets/img/projects/dreamscape/dreamscape-02-registrasi.jpg", caption: "Registrasi" },
      { src: "assets/img/projects/dreamscape/dreamscape-03-beranda-grid.jpg", caption: "Beranda (tampilan grid)" },
      { src: "assets/img/projects/dreamscape/dreamscape-04-beranda-daftar.jpg", caption: "Beranda (tampilan daftar)" },
      { src: "assets/img/projects/dreamscape/dreamscape-05-tambah-bacaan.jpg", caption: "Tambah bacaan" },
      { src: "assets/img/projects/dreamscape/dreamscape-06-detail-bacaan.jpg", caption: "Detail bacaan" },
      { src: "assets/img/projects/dreamscape/dreamscape-07-filter-pengurutan.jpg", caption: "Filter & pengurutan" },
      { src: "assets/img/projects/dreamscape/dreamscape-08-pilih-banyak.jpg", caption: "Pilih banyak bacaan" },
      { src: "assets/img/projects/dreamscape/dreamscape-09-edit-banyak.jpg", caption: "Edit banyak" },
      { src: "assets/img/projects/dreamscape/dreamscape-10-statistik.jpg", caption: "Statistik" },
      { src: "assets/img/projects/dreamscape/dreamscape-11-profil.jpg", caption: "Profil" },
      { src: "assets/img/projects/dreamscape/dreamscape-12-favorit.jpg", caption: "Favorit (dengan cover bacaan)" }
    ],
    placeholderText: "Screenshot aplikasi akan ditambahkan",
    placeholderIcon: "bi-book-half",
    accent: "blue",
    links: [{ label: "Repository GitHub", url: "https://github.com/sfrazhraa/Dreamscape-Reading-Tracker" }]
  },
  {
    id: "libra",
    name: "LIBRA",
    subtitle: "Digital Library & Institutional Repository",
    category: "UI/UX Design / Website Design",
    tags: [
      { label: "UI/UX Design", kind: "design" },
      { label: "Kelompok (2 orang)", kind: "team" }
    ],
    status: "Perancangan selesai — Prototype Figma",
    summary: "Perancangan antarmuka website perpustakaan digital dan institutional repository.",
    description: [
      "LIBRA merupakan proyek perancangan antarmuka website perpustakaan digital dan institutional repository yang dikembangkan sebagai tugas kelompok mata kuliah Interaksi Manusia dan Komputer.",
      "Proyek ini bertujuan merancang platform digital yang dapat menjadi pusat akses informasi akademik, seperti koleksi buku, jurnal, publikasi ilmiah, penelitian, dan informasi akademik lainnya.",
      "Dalam pengerjaannya, saya berkolaborasi dengan Hafirah sebagai rekan satu tim dengan kontribusi dan tanggung jawab yang setara. Kami bersama-sama merancang tampilan dan struktur antarmuka website menggunakan Figma.",
      "Website LIBRA memiliki tujuh halaman: Beranda, Perpustakaan, Publikasi, Berita Akademik, Kampus & Riset, Layanan Perpustakaan, dan Masuk (Login).",
      "Perancangannya berfokus pada tampilan yang modern, navigasi yang terstruktur, serta kemudahan pengguna dalam menemukan informasi. Hasil akhir berupa desain antarmuka dan prototype Figma; website ini belum memasuki tahap implementasi coding."
    ],
    features: ["Beranda", "Perpustakaan", "Publikasi", "Berita Akademik", "Kampus & Riset", "Layanan Perpustakaan", "Masuk (Login)"],
    featuresTitle: "Halaman",
    note: "",
    details: [
      ["Mata Kuliah", "Interaksi Manusia dan Komputer"],
      ["Jenis Proyek", "Tugas Kelompok (2 orang)"],
      ["Kolaborator", "Hafirah (kontribusi setara)"],
      ["Tools", "Figma"],
      ["Tujuan", "Merancang pusat akses informasi akademik digital"]
    ],
    cover: "assets/img/projects/libra/libra-cover.jpg",
    gallery: "page", // "page" = screenshot halaman website penuh, bisa digulir di modal
    images: [
      { src: "assets/img/projects/libra/libra-beranda.jpg", caption: "Beranda" },
      { src: "assets/img/projects/libra/libra-02-perpustakaan.jpg", caption: "Perpustakaan" },
      { src: "assets/img/projects/libra/libra-03-publikasi.jpg", caption: "Publikasi" },
      { src: "assets/img/projects/libra/libra-04-berita-akademik.jpg", caption: "Berita Akademik" },
      { src: "assets/img/projects/libra/libra-05-kampus-riset.jpg", caption: "Kampus & Riset" },
      { src: "assets/img/projects/libra/libra-06-layanan-perpustakaan.jpg", caption: "Layanan Perpustakaan" },
      { src: "assets/img/projects/libra/libra-07-masuk.jpg", caption: "Masuk (Login)" }
    ],
    placeholderText: "Dokumentasi desain akan ditambahkan",
    placeholderIcon: "bi-bank",
    accent: "pink",
    links: [{ label: "Prototype Figma", url: "" }]
  },
  {
    id: "kalkulator-mbg",
    name: "Kalkulator Dana MBG",
    subtitle: "",
    category: "Mobile Application",
    tags: [
      { label: "Aplikasi Mobile", kind: "app" },
      { label: "Individu", kind: "solo" }
    ],
    status: "Selesai",
    summary: "Aplikasi sederhana untuk menghitung estimasi durasi penggunaan sejumlah dana berdasarkan anggaran harian MBG.",
    description: [
      "Kalkulator Dana MBG merupakan aplikasi sederhana yang dibuat sebagai tugas Ujian Tengah Semester (UTS) mata kuliah Mobile Programming pada semester 4. Ide aplikasi ini muncul setelah saya menemukan konsep serupa di internet. Saya tertarik mencoba membuatnya sendiri karena konsepnya unik, lucu, sekaligus memiliki unsur satir.",
      "Aplikasi ini digunakan untuk menghitung estimasi durasi penggunaan sejumlah dana berdasarkan patokan anggaran MBG sebesar Rp1,2 triliun per hari. Pengguna memasukkan nominal uang, lalu aplikasi menampilkan hasil konversi dalam bentuk hari, jam, menit, dan detik."
    ],
    features: [
      "Input nominal uang",
      "Hasil konversi dalam hari, jam, menit, dan detik",
      "Fitur reset",
      "Pilihan tampilan terang dan gelap"
    ],
    note: "",
    details: [
      ["Kegiatan", "Tugas UTS Mobile Programming, Semester 4"],
      ["Pengerjaan", "Individu"],
      ["Tools", "Visual Studio Code (VS Code)"],
      ["Tujuan", "Menghitung estimasi durasi penggunaan dana berdasarkan anggaran harian MBG"]
    ],
    cover: "assets/img/projects/kalkulator-mbg/kalkulator-mbg-cover.jpg",
    gallery: "phone",
    images: [
      { src: "assets/img/projects/kalkulator-mbg/kalkulator-mbg-01-awal.jpg", caption: "Tampilan awal (mode terang)" },
      { src: "assets/img/projects/kalkulator-mbg/kalkulator-mbg-02-hasil-terang.jpg", caption: "Hasil konversi (mode terang)" },
      { src: "assets/img/projects/kalkulator-mbg/kalkulator-mbg-03-hasil-gelap.jpg", caption: "Hasil konversi (mode gelap)" }
    ],
    placeholderText: "Screenshot aplikasi akan ditambahkan",
    placeholderIcon: "bi-calculator",
    accent: "blue",
    links: [{ label: "GitHub / Demo", url: "" }]
  },
  {
    id: "veltron-motors",
    name: "VELTRON MOTORS",
    subtitle: "Website Bengkel Motor Premium",
    category: "Website Development",
    tags: [{ label: "Website Development", kind: "web" }],
    status: "Selesai — Proyek UAS Pemrograman Web",
    summary: "Website bengkel motor premium untuk menampilkan layanan perawatan dan servis berbagai jenis motor eksklusif.",
    description: [
      "Website bengkel motor premium yang dirancang untuk menampilkan layanan perawatan dan servis berbagai jenis motor eksklusif dengan tampilan elegan, modern, dan profesional."
    ],
    features: [],
    note: "",
    details: [
      ["Kategori", "Website Development"],
      ["Jenis Proyek", "Website Bengkel Motor Premium"],
      ["Teknologi", "HTML, CSS, JavaScript, Bootstrap 5"],
      ["Kegiatan", "Proyek UAS Pemrograman Web"]
    ],
    // Dokumentasi: tampilan penuh halaman (desktop dan mobile), dibuka sebagai tab di modal
    cover: "assets/img/projects/veltron-motors/veltron-cover.jpg",
    gallery: "page",
    images: [
      { src: "assets/img/projects/veltron-motors/veltron-01-home-desktop.jpg", caption: "Home (Desktop)" },
      { src: "assets/img/projects/veltron-motors/veltron-02-booking-desktop.jpg", caption: "Booking (Desktop)" },
      { src: "assets/img/projects/veltron-motors/veltron-03-garage-desktop.jpg", caption: "Garage (Desktop)" },
      { src: "assets/img/projects/veltron-motors/veltron-04-home-mobile.jpg", caption: "Home (Mobile)" },
      { src: "assets/img/projects/veltron-motors/veltron-05-booking-mobile.jpg", caption: "Booking (Mobile)" },
      { src: "assets/img/projects/veltron-motors/veltron-06-garage-mobile.jpg", caption: "Garage (Mobile)" }
    ],
    placeholderText: "Dokumentasi belum tersedia",
    placeholderIcon: "bi-gear-wide-connected",
    accent: "pink",
    links: [{ label: "Repository GitHub", url: "" }]
  },
  {
    id: "sonora",
    name: "SONORA",
    subtitle: "Music Discovery Platform · Discover Your Sound.",
    category: "UI/UX Design / Website Prototype",
    tags: [
      { label: "UI/UX Design", kind: "design" },
      { label: "Proyek Dummy", kind: "dummy" }
    ],
    status: "Proyek dummy — Prototipe visual untuk kebutuhan portfolio",
    summary: "Konsep website eksplorasi musik untuk menemukan musik baru, menjelajahi genre, mengenal artis, dan mengelola playlist.",
    description: [
      "Konsep website eksplorasi musik yang dirancang untuk membantu pengguna menemukan musik baru, menjelajahi berbagai genre, mengenal artis, dan mengelola playlist pribadi.",
      "Konsep desainnya menggunakan dark navy, ungu, dan aksen lavender dengan gaya modern dan sedikit futuristik."
    ],
    features: ["Home", "Explore", "Artist Detail", "My Playlist"],
    featuresTitle: "Tampilan yang didokumentasikan",
    note: "SONORA adalah proyek dummy berupa prototipe visual untuk kebutuhan portfolio, bukan website yang sudah dikembangkan atau memiliki fitur yang berjalan.",
    details: [
      ["Kategori", "UI/UX Design / Website Prototype"],
      ["Jenis Proyek", "Prototipe Website Eksplorasi Musik"],
      ["Konsep Desain", "Dark navy, ungu, dan aksen lavender; modern dan sedikit futuristik"]
    ],
    cover: "assets/img/projects/sonora/sonora-cover.jpg",
    images: [
      { src: "assets/img/projects/sonora/sonora-01-home.jpg", caption: "Home" },
      { src: "assets/img/projects/sonora/sonora-02-explore.jpg", caption: "Explore" },
      { src: "assets/img/projects/sonora/sonora-03-artist-detail.jpg", caption: "Artist Detail" },
      { src: "assets/img/projects/sonora/sonora-04-my-playlist.jpg", caption: "My Playlist" }
    ],
    placeholderText: "Dokumentasi belum tersedia",
    placeholderIcon: "bi-music-note-beamed",
    accent: "blue",
    links: []
  }
];
