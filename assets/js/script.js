/* --- THEME TOGGLE (switch) --- */
const themeToggle = document.getElementById("themeToggle");
const body = document.body;
const themeToggleText = document.getElementById("themeToggleText");

function applyTheme(theme, persist) {
  const isLight = theme === "light";
  body.classList.toggle("light-mode", isLight);
  if (themeToggle) {
    themeToggle.setAttribute("aria-pressed", String(isLight));
    themeToggle.setAttribute("aria-label", isLight ? "Ganti ke mode gelap" : "Ganti ke mode terang");
    themeToggle.setAttribute("title", isLight ? "Ganti ke mode gelap" : "Ganti ke mode terang");
  }
  if (themeToggleText) themeToggleText.textContent = isLight ? "Light" : "Dark";
  if (persist) localStorage.setItem("theme", theme);
}

const savedTheme = localStorage.getItem("theme");
applyTheme(savedTheme === "light" ? "light" : "dark", false);

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const next = body.classList.contains("light-mode") ? "dark" : "light";
    applyTheme(next, true);
  });
}

/* --- TESTIMONIAL CAROUSEL LOGIC --- */
let currentSlide = 0;
const cards = document.querySelectorAll(".testimonial-card");
const dots = document.querySelectorAll(".dot");

function showSlide(index) {
  if (index >= cards.length) currentSlide = 0;
  else if (index < 0) currentSlide = cards.length - 1;
  else currentSlide = index;

  cards.forEach((card) => card.classList.remove("active"));
  dots.forEach((dot) => dot.classList.remove("active"));

  cards[currentSlide].classList.add("active");
  dots[currentSlide].classList.add("active");
}

function moveTestimonial(direction) {
  showSlide(currentSlide + direction);
}

function currentTestimonial(index) {
  showSlide(index);
}

document.addEventListener("DOMContentLoaded", () => {
  showSlide(0);
});

/* --- NAVIGATION ACTIVE LINK --- */
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", function () {
    document
      .querySelectorAll(".nav-links a")
      .forEach((l) => l.classList.remove("active"));
    this.classList.add("active");
  });
});

/* --- APP STORE PLACEHOLDER (Toast, match landingpagehris) --- */
const appStoreLink = document.getElementById("appStoreLink");
if (appStoreLink) {
  appStoreLink.addEventListener("click", (e) => {
    e.preventDefault();
    const msg = "Aplikasi HRIS Mobile untuk App Store segera hadir. Nantikan ya.";
    let toast = document.getElementById("toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "toast";
      toast.className = "toast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      toast.setAttribute("aria-atomic", "true");
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  });
}

/* --- SCROLL REVEAL (fast) --- */
(function () {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const targets = Array.from(
    document.querySelectorAll(
      ".card-box, .project-card, .process-step, .skill-category, .gallery-item, .video-slider-wrapper, .contact-grid .card-box, .testimonial-full-wrapper, .timeline-item"
    )
  );

  targets.forEach((el) => {
    el.classList.add("reveal");
  });

  if (reduceMotion || !("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("show"));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.01, rootMargin: "0px 0px 12% 0px" }
  );

  targets.forEach((el) => io.observe(el));
})();

/* ============================================================
   MODAL GALLERY
   ============================================================ */

// Data Gallery Utama
const galleryData = [
  {
    id: 0,
    image: "assets/images/fsl/1.jpeg",
    title: "Implementasi HRIS pada PT. Fajar Saudara Lestari",
    description:
      "Sesi implementasi dan pelatihan penggunaan HRIS untuk tim SDM PT. Fajar Saudara Lestari, termasuk pengaturan modul, manajemen data karyawan, dan pelaporan.",
    date: "15 Januari 2024",
    duration: "4 Hari",
    participants: "350+ Peserta",
    tags: ["HRIS", "Flutter", "Android", "WEB"],
    // 5 extra images untuk tema ini
    extraImages: [
      "assets/images/fsl/2.jpeg",
      "assets/images/fsl/3.jpeg",
      "assets/images/fsl/4.jpeg",
      "assets/images/fsl/5.jpeg",
      "assets/images/fsl/6.jpeg",
    ],
  },
  {
    id: 1,
    image: "assets/images/msl/1.jpeg",
    title: "Implementasi HRIS pada PT. Mitra Saudara Lestari",
    description:
      "Sesi implementasi dan pelatihan penggunaan HRIS untuk tim SDM PT. Mitra Saudara Lestari, termasuk pengaturan modul, manajemen data karyawan, dan pelaporan.",
    date: "14 Februari 2025",
    duration: "4 Hari",
    participants: "270+ Peserta",
    tags: ["HRIS", "Flutter", "Android", "WEB"],
    extraImages: [
      "assets/images/msl/2.jpeg",
      "assets/images/msl/3.jpeg",
      "assets/images/msl/4.jpeg",
      "assets/images/msl/5.jpeg",
      "assets/images/msl/6.jpeg",
    ],
  },
  {
    id: 2,
    image: "assets/images/ksk/1.jpeg",
    title: "Implementasi HRIS pada PT. Kalimantan Sawit Kusuma",
    description:
      "Sesi implementasi dan pelatihan penggunaan HRIS untuk tim SDM PT. Kalimantan Sawit Kusuma, termasuk pengaturan modul, manajemen data karyawan, dan pelaporan.",
    date: "10 Februari 2026",
    duration: "7 Hari",
    participants: "3017+ Peserta",
    tags: ["HRIS", "Android", "IOS", "WEB"],
    extraImages: [
      "assets/images/ksk/2.jpeg",
      "assets/images/ksk/3.jpeg",
      "assets/images/ksk/4.jpeg",
      "assets/images/ksk/5.jpeg",
      "assets/images/ksk/6.jpeg",
    ],
  },
  {
    id: 3,
    image: "assets/images/fak/1.jpeg",
    title: "Implementasi HRIS pada PT. Agro Mandiri Terindak",
    description:
      "Sesi implementasi dan pelatihan penggunaan HRIS untuk tim SDM PT. Agro Mandiri Terindak, termasuk pengaturan modul, manajemen data karyawan, dan pelaporan.",
    date: "12 Februari 2026",
    duration: "3 Jam",
    participants: "300+ Peserta",
    tags: ["HRIS", "Android", "IOS", "WEB"],
    extraImages: [
      "assets/images/fak/2.jpeg",
      "assets/images/fak/3.jpeg",
      "assets/images/fak/4.jpeg",
      "assets/images/fak/5.jpeg",
      "assets/images/fak/6.jpeg",
    ],
  },
  {
    id: 4,
    image: "assets/images/meeting/1.jpeg",
    title: "Meeting Persiapan Penerapan HRIS Mobile",
    description:
      "Meeting bersama jajaran Direksi PT. Kalimantan Sawit Kusuma dalam penerapan Aplikasi HRIS Mobile untuk meningkatkan efisiensi manajemen SDM perusahaan. Diskusi mencakup integrasi sistem, keamanan data, dan user experience.",
    date: "1 Maret 2024",
    duration: "48 Jam",
    participants: "50+ Peserta",
    tags: ["HRIS", "HRIS Desktop", "HRIS Mobile", "HRIS WEB"],
    extraImages: [
      "assets/images/meeting/2.jpeg",
      "assets/images/meeting/3.jpeg",
      "assets/images/meeting/4.jpeg",
      "assets/images/meeting/5.jpeg",
      "assets/images/meeting/6.jpeg",
    ],
  },
  {
    id: 5,
    image: "assets/images/simakda/1.jpg",
    title: "Serah Terima dan Implementasi SIMAKDA",
    description:
      "Implementasi dan Serah terima project SIMAKDA (Sistem Informasi Manajemen Keuangan Daerah) yang telah dikembangkan untuk meningkatkan efisiensi pengelolaan keuangan daerah. Acara ini dihadiri oleh berbagai pihak terkait, termasuk tim pengembang, pejabat daerah, dan stakeholder lainnya.",
    date: "06 September 2015",
    duration: "2 Jam",
    participants: "50+ Peserta",
    tags: ["Simakda", "VB6", "Foxpro", "Impementasi"],
    extraImages: [
      "assets/images/simakda/1.jpg",
      "assets/images/simakda/2.jpg",
      "assets/images/simakda/3.jpg",
      "assets/images/simakda/4.jpg",
      "assets/images/simakda/5.jpg",
    ],
  },
];

let currentImageIndex = 0;
const modal = document.getElementById("modalGallery");
const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalDate = document.getElementById("modalDate");
const modalDuration = document.getElementById("modalDuration");
const modalParticipants = document.getElementById("modalParticipants");
const modalTags = document.getElementById("modalTags");
const modalDotsContainer = document.getElementById("modalDots");
const extraGalleryGrid = document.getElementById("extraGalleryGrid");

// Fungsi untuk membuka modal dengan data gallery
function openModal(index) {
  currentImageIndex = index;
  updateModalContent(index);
  modal.classList.add("active");
  document.body.style.overflow = "hidden";
  generateDots();
  generateExtraGallery(index);
}

// Fungsi untuk menutup modal
function closeModal() {
  modal.classList.remove("active");
  document.body.style.overflow = "auto";
}

// Fungsi untuk update konten modal
function updateModalContent(index) {
  const data = galleryData[index];
  if (!data) return;

  modalImage.src = data.image;
  modalImage.alt = data.title;
  modalTitle.textContent = data.title;
  modalDescription.textContent = data.description;
  modalDate.textContent = data.date;
  modalDuration.textContent = data.duration;
  modalParticipants.textContent = data.participants;

  // Update tags
  modalTags.innerHTML = data.tags
    .map((tag) => `<span class="tag">${tag}</span>`)
    .join("");

  // Update dots
  const dots = document.querySelectorAll(".modal-dot");
  dots.forEach((dot, i) => {
    dot.classList.toggle("active", i === index);
  });

  // Update extra gallery
  generateExtraGallery(index);
}

// Fungsi untuk generate extra gallery (5 gambar tambahan)
function generateExtraGallery(index) {
  const data = galleryData[index];
  if (!data || !data.extraImages) return;

  extraGalleryGrid.innerHTML = data.extraImages
    .map(
      (img, i) => `
        <div class="extra-thumb" onclick="changeMainImage('${img}', this)">
          <img src="${img}" alt="Extra ${i + 1}" />
        </div>
      `,
    )
    .join("");
}

// Fungsi untuk mengganti gambar utama saat thumbnail diklik
function changeMainImage(imgSrc, element) {
  modalImage.src = imgSrc;

  // Reset semua border thumbnail
  document.querySelectorAll(".extra-thumb").forEach((thumb) => {
    thumb.style.borderColor = "var(--border-color)";
  });

  // Highlight thumbnail yang aktif
  if (element) {
    element.style.borderColor = "var(--accent-cyan)";
  }
}

// Fungsi untuk generate dots
function generateDots() {
  modalDotsContainer.innerHTML = galleryData
    .map(
      (_, i) =>
        `<span class="modal-dot ${i === currentImageIndex ? "active" : ""}" onclick="changeImage(${i - currentImageIndex})"></span>`,
    )
    .join("");
}

// Fungsi untuk navigasi gambar
function changeImage(direction) {
  const newIndex = currentImageIndex + direction;
  if (newIndex >= 0 && newIndex < galleryData.length) {
    currentImageIndex = newIndex;
    updateModalContent(currentImageIndex);
  }
}

// Event listener untuk klik gallery item
document.querySelectorAll(".gallery-item").forEach((item) => {
  item.addEventListener("click", () => {
    const index = parseInt(item.getAttribute("data-index"));
    if (!isNaN(index)) {
      openModal(index);
    }
  });
});

// Close modal dengan keyboard ESC
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeModal();
  }
  if (e.key === "ArrowLeft") {
    changeImage(-1);
  }
  if (e.key === "ArrowRight") {
    changeImage(1);
  }
});

// Close modal dengan klik di luar konten
document.querySelector(".modal-overlay").addEventListener("click", closeModal);

/* ============================================================
   VIDEO SLIDER
   ============================================================ */
let currentVideoIndex = 0;
const videoSlides = document.querySelectorAll(".video-slide");
const videoDots = document.querySelectorAll(".video-dot");

function showVideo(index) {
  if (index >= videoSlides.length) currentVideoIndex = 0;
  else if (index < 0) currentVideoIndex = videoSlides.length - 1;
  else currentVideoIndex = index;

  videoSlides.forEach((slide, i) => {
    slide.classList.toggle("active", i === currentVideoIndex);
    // Pause all videos except the active one
    const video = slide.querySelector("video");
    if (video) {
      if (i === currentVideoIndex) {
        // Optionally auto-play when slide becomes active
        // video.play().catch(() => {});
      } else {
        video.pause();
      }
    }
  });

  videoDots.forEach((dot, i) => {
    dot.classList.toggle("active", i === currentVideoIndex);
  });
}

function moveVideo(direction) {
  showVideo(currentVideoIndex + direction);
}

function currentVideo(index) {
  showVideo(index);
}

// Auto-play next video when current video ends
document.querySelectorAll(".video-slide video").forEach((video, index) => {
  video.addEventListener("ended", () => {
    // Uncomment to auto-advance
    // moveVideo(1);
  });
});

// Inisialisasi video slider
document.addEventListener("DOMContentLoaded", () => {
  showVideo(0);
});

// Keyboard navigation for videos
document.addEventListener("keydown", (e) => {
  const modal = document.getElementById("modalGallery");
  // Only if video slider is visible (not in modal)
  if (!modal || !modal.classList.contains("active")) {
    const videoSlider = document.querySelector(".video-slider-container");
    if (videoSlider && videoSlider.isConnected) {
      if (e.key === "ArrowLeft") moveVideo(-1);
      if (e.key === "ArrowRight") moveVideo(1);
    }
  }
});

/* ============================================================
   DEMO ALERT - Dengan SweetAlert2 (Support Dark/Light Mode)
   ============================================================ */
function showDemoAlert() {
  const isDarkMode = document.body.classList.contains("light-mode")
    ? false
    : true;

  Swal.fire({
    icon: "info",
    title: "🚀 Akses Demo",
    text: "Silahkan hubungi Developer untuk melakukan akses demo.",
    confirmButtonColor: "#06b6d4",
    confirmButtonText: "📞 Hubungi Developer",
    showCancelButton: true,
    cancelButtonColor: "#6b7280",
    cancelButtonText: "Tutup",
    backdrop: "rgba(0,0,0,0.7)",
    background: isDarkMode ? "#111827" : "#ffffff",
    color: isDarkMode ? "#f3f4f6" : "#111827",
    iconColor: "#06b6d4",
  }).then((result) => {
    if (result.isConfirmed) {
      // Arahkan ke kontak
      window.location.href = "#contact";
      // Atau buka WhatsApp (uncomment jika mau)
      // window.open('https://wa.me/6281234567890', '_blank');
    }
  });
}
