const projectsData = [
  {
    title: "Gojek UI Clone",
    category: "app",
    label: "Web App",
    icon: "🛵",
    desc: "Slicing tampilan layanan transportasi dan pesan-antar makanan dengan layout responsif."
  },
  {
    title: "E-Commerce Landing Page",
    category: "landing",
    label: "Landing Page",
    icon: "🛍️",
    desc: "Halaman promosi produk modern lengkap dengan katalog dan tombol ajakan bertindak."
  },
  {
    title: "Analytics Admin Dashboard",
    category: "dashboard",
    label: "Dashboard UI",
    icon: "📊",
    desc: "Antarmuka panel admin untuk memantau statistik penjualan dan data pengguna."
  },
  {
    title: "Travel & Booking Portal",
    category: "landing",
    label: "Landing Page",
    icon: "✈️",
    desc: "Website pemesanan tiket perjalanan dengan tampilan kartu destinasi wisata."
  },
  {
    title: "Task Manager Board",
    category: "app",
    label: "Web App",
    icon: "✅",
    desc: "Aplikasi manajemen tugas harian berbasis web dengan tata letak kolom terstruktur."
  },
  {
    title: "Finance Tracker UI",
    category: "dashboard",
    label: "Dashboard UI",
    icon: "💳",
    desc: "Tampilan ringkasan pemasukan dan pengeluaran bulanan yang bersih."
  }
];

const projectsGrid = document.getElementById("projects-grid");
const filterButtons = document.querySelectorAll(".filter-btn");

function renderProjects(filter = "all") {
  projectsGrid.innerHTML = "";

  const filtered = filter === "all"
    ? projectsData
    : projectsData.filter(item => item.category === filter);

  filtered.forEach(project => {
    const card = document.createElement("article");
    card.className = "project-card";
    card.innerHTML = `
      <div class="project-banner">${project.icon}</div>
      <div class="project-body">
        <span class="project-tag">${project.label}</span>
        <h3>${project.title}</h3>
        <p>${project.desc}</p>
      </div>
    `;
    projectsGrid.appendChild(card);
  });
}

filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderProjects(btn.dataset.filter);
  });
});

renderProjects();

const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("nav-menu");

hamburger.addEventListener("click", () => {
  navMenu.classList.toggle("show");
});

document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("show");
  });
});

const themeToggle = document.getElementById("theme-toggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-theme");
  const isDark = document.body.classList.contains("dark-theme");
  themeToggle.textContent = isDark ? "☀️" : "🌙";
});

const contactForm = document.getElementById("contact-form");
const formFeedback = document.getElementById("form-feedback");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const senderName = document.getElementById("name").value.trim();
  formFeedback.textContent = `Terima kasih, ${senderName}! Pesan Anda berhasil dikirim.`;
  contactForm.reset();
});

document.getElementById("year").textContent = new Date().getFullYear();
