# WebPortofolio
Personal portfolio website of Nenden Safira Azzahra (Fira), an Information Systems student. Showcasing personal profile, skills, academic projects, and web development work. Built with HTML, CSS, JavaScript, and Bootstrap 5.

# Personal Portfolio Website: Nenden Safira Azzahra

Website portofolio pribadi untuk mata kuliah Pemrograman Web 1.
Teknologi: HTML5, CSS3, JavaScript, Bootstrap 5. Konsep desain: Soft Blue & Blush Pink, dengan Light dan Dark Mode.

## 1. Daftar File dan Struktur Folder

```
portfolio-website/
├── index.html                 Halaman utama (semua section)
├── README.md                  Panduan ini
├── css/
│   └── style.css              Seluruh gaya: warna, layout, dark mode
├── js/
│   ├── data.js                SEMUA konten: profil, skills, kontak, proyek
│   └── script.js              Logika: tema, kartu proyek, modal, form, animasi
└── assets/img/
    ├── decor/
    ├── profile/               Taruh foto profil di sini
    └── projects/
        ├── dreamscape/        12 screenshot + dreamscape-cover.jpg
        ├── libra/             7 halaman desain + libra-cover.jpg
        ├── kalkulator-mbg/    3 screenshot + kalkulator-mbg-cover.jpg
        ├── veltron-motors/    6 screenshot (desktop + mobile) + veltron-cover.jpg
        └── sonora/            4 tampilan prototipe (Home, Explore, Artist Detail, My Playlist)
```

Section di halaman: Home, About, Skills, Experience, Projects (5 proyek), Contact, Footer.

## 2. Cara Menjalankan

1. Ekstrak ZIP, lalu klik dua kali `index.html` untuk membukanya di browser.
2. Butuh internet karena Bootstrap, Bootstrap Icons, dan font Poppins dimuat lewat CDN.
3. Opsional: di VS Code, pasang ekstensi **Live Server**, klik kanan `index.html`, pilih *Open with Live Server*.

## 3. Mengganti Foto Profil

1. Siapkan foto persegi (minimal 500x500 px), simpan sebagai `assets/img/profile/profile.jpg`.
2. Buka `js/data.js`, cari bagian `profile`, lalu ubah:
   ```js
   photo: ""
   ```
   menjadi
   ```js
   photo: "assets/img/profile/profile.jpg"
   ```
3. Simpan dan muat ulang halaman. Selama `photo` kosong, yang tampil adalah placeholder "Foto Profil".

## 4. Mengisi Informasi Kontak

Buka `js/data.js`, cari `const contacts`. Isi `url` untuk kontak yang ingin ditampilkan. **Kontak dengan `url` kosong otomatis disembunyikan**, jadi tidak ada tautan palsu.

```js
{ label: "Email",     icon: "bi-envelope",  text: "[EMAIL]",     url: "mailto:emailanda@contoh.com" },
{ label: "GitHub",    icon: "bi-github",    text: "[GITHUB]",    url: "https://github.com/username" },
{ label: "Instagram", icon: "bi-instagram", text: "[INSTAGRAM]", url: "https://instagram.com/username" },
{ label: "LinkedIn",  icon: "bi-linkedin",  text: "[LINKEDIN]",  url: "https://www.linkedin.com/in/username" },
{ label: "WhatsApp",  icon: "bi-whatsapp",  text: "[WHATSAPP]",  url: "https://wa.me/628xxxxxxxxxx" }
```

- Biarkan `text` berisi `"[...]"` agar tulisan yang tampil diambil otomatis dari `url`, atau ganti dengan teks sendiri.
- Saat **Email** diisi, formulir pesan di bagian Contact otomatis muncul. Pesan dikirim lewat aplikasi email pengunjung (mailto). Jika email kosong, formulir disembunyikan.
- Ikon sosial di footer juga muncul otomatis untuk kontak yang diisi (selain email).
- Nomor WhatsApp: tulis dengan kode negara tanpa tanda `+` dan tanpa angka 0 di depan (contoh `628123456789`).

## 5. Mengisi Bagian Lain

- **Link proyek (GitHub/demo/Figma):** di `data.js`, pada tiap proyek isi `url` di `links`. Tombol hanya muncul jika `url` terisi.
- **Nama madrasah dan periode kerja:** di `index.html`, cari bagian Experience.
- **Skills:** di `data.js`, bagian `skillGroups`. Tingkat yang dipakai: `"Pemula"` atau `"Menengah"`.
- **Menambah screenshot proyek:** simpan gambar di folder proyek, lalu tambahkan baris `{ src: "...", caption: "..." }` di `images`.
  - `gallery: "phone"` untuk screenshot HP (strip geser), `gallery: "page"` untuk screenshot halaman website penuh (tampil sebagai tab per halaman, tiap gambar bisa digulir). Tanpa `gallery`, gambar lanskap tampil sebagai carousel.
  - `cover` adalah gambar kartu (rasio 16:9).

## 6. Mengunggah ke GitHub dan GitHub Pages

**A. Buat repository**
1. Daftar atau masuk di https://github.com, lalu klik **New repository**.
2. Nama contoh: `portfolio-website`. Pilih **Public**. Klik **Create repository**.

**B. Unggah file (pilih salah satu)**

*Tanpa Git (paling mudah):*
1. Di halaman repository, klik **uploading an existing file** atau **Add file > Upload files**.
2. Seret **isi** folder `portfolio-website` (`index.html`, `css`, `js`, `assets`, `README.md`), bukan folder induknya.
3. Klik **Commit changes**.

*Dengan Git:*
```bash
cd portfolio-website
git init
git add .
git commit -m "Website portfolio final"
git branch -M main
git remote add origin https://github.com/USERNAME/portfolio-website.git
git push -u origin main
```

**C. Aktifkan GitHub Pages**
1. Buka repository, lalu **Settings > Pages**.
2. Pada *Build and deployment*, Source: **Deploy from a branch**.
3. Branch: **main**, folder: **/ (root)**, klik **Save**.
4. Tunggu 1-3 menit. Alamat website: `https://USERNAME.github.io/portfolio-website/`.

**D. Memperbarui website**: ubah file di komputer, lalu unggah ulang (atau `git add . && git commit -m "update" && git push`). GitHub Pages memperbarui otomatis.

Catatan: `index.html` harus berada di akar repository (bukan di dalam subfolder lain), dan nama folder/file bersifat huruf besar-kecil.
