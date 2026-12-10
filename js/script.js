// Tahun footer mengikuti tahun perangkat pengguna.
document.getElementById("year").textContent = new Date().getFullYear();

// Tutup menu navigasi mobile setelah salah satu tautan dipilih.
const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
const navbarCollapse = document.querySelector(".navbar-collapse");

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (navbarCollapse.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(navbarCollapse).hide();
    }
  });
});

// Form kontak menyusun email melalui aplikasi email pengguna.
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !subject || !message) {
    return;
  }

  const recipient = "yehezkiel72gar@gmail.com";
  const body = `Nama: ${name}\nEmail: ${email}\n\nPesan:\n${message}`;
  const mailtoLink = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  document.getElementById("formNotice").textContent =
    "Aplikasi email sedang dibuka. Periksa kembali pesan sebelum mengirim.";
  window.location.href = mailtoLink;
});
