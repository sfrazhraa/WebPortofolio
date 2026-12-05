/* =====================================================
   script.js — logika website
   Data diambil dari js/data.js (profile, skillGroups, contacts, projects)
   ===================================================== */

/* ---------- 1. Tema Light / Dark (disimpan di localStorage) ---------- */
const root = document.documentElement;
const themeIcon = document.getElementById("themeIcon");

function setTheme(theme) {
  root.setAttribute("data-bs-theme", theme);
  themeIcon.className = theme === "dark" ? "bi bi-sun" : "bi bi-moon-stars";
  try { localStorage.setItem("theme", theme); } catch (e) {}
}

// Muat tema awal: pilihan tersimpan -> kalau belum ada, ikuti pengaturan perangkat
let savedTheme = null;
try { savedTheme = localStorage.getItem("theme"); } catch (e) {}
const preferDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
setTheme(savedTheme || (preferDark ? "dark" : "light"));

document.getElementById("themeToggle").addEventListener("click", () => {
  setTheme(root.getAttribute("data-bs-theme") === "dark" ? "light" : "dark");
});

/* ---------- 2. Fungsi bantu ---------- */
// Mengamankan teks sebelum dimasukkan ke HTML
function esc(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

// Teks diawali "[" dianggap placeholder -> ditampilkan miring
function fmt(text) {
  return text.startsWith("[") ? `<span class="placeholder-text">${esc(text)}</span>` : esc(text);
}

/* ---------- 3. Profil ---------- */
document.getElementById("heroNick").textContent = profile.nickname;
document.getElementById("heroName").textContent = profile.name;
if (profile.photo) {
  document.getElementById("profileFrame").innerHTML =
    `<img src="${esc(profile.photo)}" alt="Foto profil ${esc(profile.name)}">`;
}
document.getElementById("year").textContent = new Date().getFullYear();

/* ---------- 4. Skills ---------- */
document.getElementById("skillsContainer").innerHTML = skillGroups.map(group => `
  <div class="col-md-6 col-lg-4 reveal">
    <div class="card-soft skill-card h-100">
      <h3><i class="bi ${group.icon}"></i> ${esc(group.title)}</h3>
      ${group.items.map(item => `
        <div class="skill-row">
          <span>${esc(item.name)}</span>
          ${item.level
            ? `<span class="level ${item.level === "Menengah" ? "menengah" : ""}">${esc(item.level)}</span>`
            : ""}
        </div>`).join("")}
    </div>
  </div>`).join("");

/* ---------- 5. Kontak & sosial media footer ---------- */
// Hanya kontak yang url-nya sudah diisi yang ditampilkan (tidak ada tautan palsu).
const activeContacts = contacts.filter(c => c.url && c.url.trim() !== "");

// Teks tampilan: pakai c.text; jika masih "[...]", ambil dari url
function contactText(c) {
  if (c.text && !c.text.startsWith("[")) return c.text;
  return c.url.replace(/^mailto:/, "").replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
}

const contactListEl = document.getElementById("contactList");
if (activeContacts.length) {
  contactListEl.innerHTML = activeContacts.map(c => {
    const href = esc(c.url);
    const external = c.url.startsWith("mailto:") ? "" : ' target="_blank" rel="noopener"';
    return `<a class="contact-item" href="${href}"${external}>
      <span class="ci-icon"><i class="bi ${c.icon}"></i></span>
      <span><small>${esc(c.label)}</small><span class="ci-text">${esc(contactText(c))}</span></span>
    </a>`;
  }).join("");
} else {
  contactListEl.innerHTML = `<div class="card-soft text-center">
    <i class="bi bi-envelope-heart fs-2 text-accent"></i>
    <p class="mb-0 mt-2 text-muted-soft">Informasi kontak akan segera tersedia.</p>
  </div>`;
}

// Footer: ikon sosial hanya untuk kontak yang sudah diisi (email tidak ikut)
const socials = activeContacts.filter(c => !c.url.startsWith("mailto:"));
document.getElementById("footerSocial").innerHTML = socials.map(c =>
  `<a class="footer-social-link" href="${esc(c.url)}" target="_blank" rel="noopener" aria-label="${esc(c.label)}"><i class="bi ${c.icon}"></i></a>`
).join("");
if (!socials.length) document.getElementById("footerSocial").classList.add("d-none");

// Formulir pesan hanya muncul jika email sudah diisi (dikirim lewat aplikasi email pengunjung)
const emailContact = activeContacts.find(c => c.url.startsWith("mailto:"));
const contactEmail = emailContact ? emailContact.url.replace(/^mailto:/, "") : "";
if (!contactEmail) {
  document.getElementById("contactFormCol").classList.add("d-none");
  document.getElementById("contactListCol").className = "col-lg-6 mx-auto reveal";
}

/* ---------- 6. Proyek ---------- */
// Placeholder gambar (otomatis tampil jika images kosong)
function imagePlaceholder(p) {
  return `<div class="img-placeholder ${p.accent}">
            <i class="bi ${p.placeholderIcon}"></i>
            <span>${esc(p.placeholderText)}</span>
          </div>`;
}

// Gambar boleh berupa teks path atau objek { src, caption }
const imgSrc = img => (typeof img === "string" ? img : img.src);
const imgCaption = img => (typeof img === "string" ? "" : img.caption || "");

// Gambar kartu: pakai cover; kalau tidak ada, gambar pertama; kalau kosong, placeholder
function projectImage(p) {
  const src = p.cover || (p.images.length ? imgSrc(p.images[0]) : "");
  return src
    ? `<img class="project-img" src="${esc(src)}" alt="Dokumentasi ${esc(p.name)}" loading="lazy">`
    : imagePlaceholder(p);
}

function tagsHtml(p) {
  return p.tags.map(t => `<span class="tag tag-${t.kind}">${esc(t.label)}</span>`).join("");
}

// Kartu proyek: 3 kolom desktop, 2 tablet, 1 mobile
document.getElementById("projectsContainer").innerHTML = projects.map(p => `
  <div class="col-md-6 col-lg-4 reveal">
    <article class="project-card">
      ${projectImage(p)}
      <div class="project-body">
        <div>${tagsHtml(p)}</div>
        <h3>${esc(p.name)}</h3>
        <p class="project-cat">${esc(p.category)}</p>
        <p class="project-summary">${esc(p.summary)}</p>
        <p class="project-status"><i class="bi bi-check-circle"></i> ${esc(p.status)}</p>
        <button class="btn btn-main btn-sm" type="button" data-project="${p.id}">View Details</button>
      </div>
    </article>
  </div>`).join("");

/* ---------- 7. Modal detail proyek ---------- */
const modalEl = document.getElementById("projectModal");
const modal = new bootstrap.Modal(modalEl);

// Galeri "page": daftar halaman aktif + fungsi untuk menampilkan salah satunya
let currentShots = [];
let currentName = "";
function showShot(i) {
  const s = currentShots[i];
  if (!s) return;
  const img = document.getElementById("pageShotImg");
  img.src = s.src;
  img.alt = `${currentName}: ${s.caption || "halaman " + (i + 1)}`;
  document.getElementById("pageShot").scrollTop = 0;
  document.getElementById("pageShotCap").innerHTML =
    `Tampilan halaman ${esc(s.caption)} · gulir untuk melihat seluruh halaman · ` +
    `<a href="${esc(s.src)}" target="_blank" rel="noopener">buka ukuran penuh</a>`;
  document.querySelectorAll(".shot-tab").forEach((t, k) => {
    t.classList.toggle("active", k === i);
    t.setAttribute("aria-selected", k === i);
  });
}

// Klik tab halaman di modal
document.getElementById("modalBody").addEventListener("click", e => {
  const tab = e.target.closest("[data-shot]");
  if (tab) showShot(Number(tab.dataset.shot));
});

function modalGallery(p) {
  if (!p.images.length) return imagePlaceholder(p);

  // Screenshot HP (portrait): strip geser horizontal, gambar tampil utuh tanpa dipotong.
  // Klik gambar untuk membukanya dalam ukuran penuh di tab baru.
  if (p.gallery === "phone") {
    return `<div class="phone-strip" tabindex="0" aria-label="Galeri screenshot ${esc(p.name)}">
      ${p.images.map((img, i) => `
        <figure class="phone-shot">
          <a href="${esc(imgSrc(img))}" target="_blank" rel="noopener">
            <img src="${esc(imgSrc(img))}" alt="${esc(p.name)}: ${esc(imgCaption(img) || "screenshot " + (i + 1))}" loading="lazy" width="720" height="1560">
          </a>
          <figcaption>${esc(imgCaption(img))}</figcaption>
        </figure>`).join("")}
    </div>
    <p class="strip-hint"><i class="bi bi-arrow-left-right"></i> Geser untuk melihat semua screenshot</p>`;
  }

  // Screenshot halaman website penuh (tinggi): dibingkai dan bisa digulir ke bawah.
  if (p.gallery === "page") {
    currentShots = p.images.map(img => ({ src: imgSrc(img), caption: imgCaption(img) }));
    currentName = p.name;
    const tabs = p.images.length > 1
      ? `<div class="shot-tabs" role="tablist" aria-label="Halaman ${esc(p.name)}">
          ${currentShots.map((s, i) => `<button type="button" class="shot-tab ${i === 0 ? "active" : ""}" data-shot="${i}" role="tab" aria-selected="${i === 0}">${esc(s.caption || "Halaman " + (i + 1))}</button>`).join("")}
        </div>` : "";
    return `${tabs}
      <figure class="page-shot-wrap">
        <div class="page-shot" id="pageShot" tabindex="0">
          <img id="pageShotImg" src="${esc(currentShots[0].src)}" alt="${esc(p.name)}: ${esc(currentShots[0].caption || "halaman 1")}">
        </div>
        <figcaption id="pageShotCap"></figcaption>
      </figure>`;
  }

  if (p.images.length === 1) {
    return `<img class="w-100" style="border-radius:14px" src="${esc(imgSrc(p.images[0]))}" alt="Dokumentasi ${esc(p.name)}">`;
  }
  // Gambar lanskap lebih dari satu -> carousel Bootstrap
  return `<div id="gallery" class="carousel slide">
    <div class="carousel-inner">
      ${p.images.map((img, i) => `
        <div class="carousel-item ${i === 0 ? "active" : ""}">
          <img class="d-block w-100" src="${esc(imgSrc(img))}" alt="${esc(imgCaption(img) || "Dokumentasi " + p.name + " " + (i + 1))}">
          ${imgCaption(img) ? `<p class="carousel-cap">${esc(imgCaption(img))} (${i + 1}/${p.images.length})</p>` : ""}
        </div>`).join("")}
    </div>
    <button class="carousel-control-prev" type="button" data-bs-target="#gallery" data-bs-slide="prev"><span class="carousel-control-prev-icon"></span></button>
    <button class="carousel-control-next" type="button" data-bs-target="#gallery" data-bs-slide="next"><span class="carousel-control-next-icon"></span></button>
  </div>`;
}

function openProject(id) {
  const p = projects.find(item => item.id === id);
  if (!p) return;

  document.getElementById("modalTitle").textContent = p.name;
  document.getElementById("modalSubtitle").textContent = p.subtitle;

  const featuresHtml = p.features.length ? `
    <h3 class="modal-section-title">${esc(p.featuresTitle || "Fitur")}</h3>
    <ul class="feature-list">${p.features.map(f => `<li>${esc(f)}</li>`).join("")}</ul>` : "";

  // Tombol tautan hanya muncul jika url sudah diisi (tidak ada tombol palsu)
  const linksHtml = p.links.filter(l => l.url && l.url.trim() !== "").map(l =>
    `<a class="btn btn-main btn-sm" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} <i class="bi bi-box-arrow-up-right ms-1"></i></a>`
  ).join(" ");

  document.getElementById("modalBody").innerHTML = `
    ${modalGallery(p)}
    <div class="mt-3">${tagsHtml(p)}</div>
    <p class="fw-medium mb-3"><i class="bi bi-check-circle text-accent"></i> ${esc(p.status)}</p>
    ${p.description.map(t => `<p>${esc(t)}</p>`).join("")}
    ${featuresHtml}
    ${p.note ? `<div class="note-box mt-3">${esc(p.note)}</div>` : ""}
    <h3 class="modal-section-title">Informasi Proyek</h3>
    <table class="detail-table"><tbody>
      ${p.details.map(([k, v]) => `<tr><th>${esc(k)}</th><td>${fmt(v)}</td></tr>`).join("")}
    </tbody></table>
    ${linksHtml ? `<div class="mt-4 d-flex flex-wrap gap-2">${linksHtml}</div>` : ""}`;

  if (p.gallery === "page" && p.images.length) showShot(0);
  modal.show();
}

// Satu listener untuk semua tombol "View Details"
document.getElementById("projectsContainer").addEventListener("click", e => {
  const btn = e.target.closest("[data-project]");
  if (btn) openProject(btn.dataset.project);
});

/* ---------- 8. Formulir kontak (validasi di sisi klien) ---------- */
const form = document.getElementById("contactForm");
const formAlert = document.getElementById("formAlert");

form.addEventListener("submit", e => {
  e.preventDefault();
  formAlert.classList.add("d-none");

  // Validasi bawaan HTML5; kelas was-validated memunculkan pesan error Bootstrap
  if (!form.checkValidity()) {
    form.classList.add("was-validated");
    return;
  }

  // Pesan dikirim lewat aplikasi email pengunjung (mailto) ke email yang diisi di data.js
  const name = document.getElementById("cName").value.trim();
  const email = document.getElementById("cEmail").value.trim();
  const message = document.getElementById("cMessage").value.trim();
  const subject = encodeURIComponent(`Pesan dari website portfolio - ${name}`);
  const body = encodeURIComponent(`${message}\n\nDari: ${name} (${email})`);
  window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
  formAlert.textContent = `Terima kasih, ${name}! Aplikasi email Anda akan terbuka dengan pesan yang sudah terisi. Tekan kirim di sana untuk menyelesaikannya.`;
  formAlert.classList.remove("d-none");
  form.reset();
  form.classList.remove("was-validated");
});

/* ---------- 9. Animasi muncul saat scroll ---------- */
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

/* ---------- 10. Tutup menu mobile setelah link diklik ---------- */
const navMenu = document.getElementById("navMenu");
document.querySelectorAll("#navMenu .nav-link").forEach(link => {
  link.addEventListener("click", () => {
    if (navMenu.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(navMenu).hide();
    }
  });
});
