// ================= MENÚ RESPONSIVE =================
const toggle = document.querySelector('.nav-toggle');
const menu = document.querySelector('.menu');

if (toggle && menu) {
  toggle.addEventListener('click', () => {
    menu.classList.toggle('open');
  });
}

// ================= AÑO DINÁMICO EN FOOTER =================
const yearSpan = document.getElementById('year');
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}
