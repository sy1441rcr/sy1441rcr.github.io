/* ==========================================================================
   Survey 1441, Raichur — Hub page main.js
   Navigation, scroll effects. (No timeline/documents on this page.)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  AOS.init({ duration: 700, once: true, offset: 80, easing: "ease-out-cubic" });
  initNav();
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});

function initNav() {
  const header = document.getElementById("siteHeader");
  const toggle = document.getElementById("navToggle");
  const links = document.getElementById("navLinks");
  const backdrop = document.getElementById("navBackdrop");
  const icon = toggle.querySelector("i");

  window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 40);
  });

  function setMenu(open) {
    links.classList.toggle("open", open);
    backdrop.classList.toggle("open", open);
    document.body.classList.toggle("menu-open", open);
    icon.classList.toggle("fa-bars", !open);
    icon.classList.toggle("fa-xmark", open);
  }

  toggle.addEventListener("click", () => setMenu(!links.classList.contains("open")));
  backdrop.addEventListener("click", () => setMenu(false));
  links.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setMenu(false)));
}
