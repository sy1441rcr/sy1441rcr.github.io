/* ==========================================================================
   SBH Colony Public Park — main.js
   Navigation, scroll effects, animated counters, timeline + documents render.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  AOS.init({ duration: 700, once: true, offset: 80, easing: "ease-out-cubic" });

  initNav();
  initCounters();
  renderTimeline();
  renderDocuments();
  renderVideos();
  document.getElementById("year").textContent = new Date().getFullYear();
});

/* ---------------- Navigation ---------------- */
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

/* ---------------- Animated stat counters ---------------- */
function initCounters() {
  const nums = document.querySelectorAll(".stat-num");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      animateCount(entry.target);
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.4 });
  nums.forEach(n => observer.observe(n));
}

function animateCount(el) {
  const target = parseInt(el.dataset.count, 10);
  const duration = 1400;
  const start = performance.now();
  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(eased * target);
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

/* ---------------- Timeline render ---------------- */
function renderTimeline() {
  const container = document.getElementById("timelineList");
  const typeMeta = {
    win:    { icon: "fa-trophy",            cls: "tl-win"    },
    bad:    { icon: "fa-triangle-exclamation", cls: "tl-bad" },
    crisis: { icon: "fa-building-circle-exclamation", cls: "tl-crisis" },
    fact:   { icon: "fa-circle-info",       cls: "tl-fact"   },
  };

  container.innerHTML = TIMELINE.map((item, i) => {
    const meta = typeMeta[item.type] || typeMeta.fact;
    const side = i % 2 === 0 ? "left" : "right";
    const docLink = item.doc
      ? `<a class="tl-doc" href="documents/${item.doc}" target="_blank" rel="noopener"><i class="fa-solid fa-file-pdf"></i> View source document</a>`
      : "";
    return `
      <div class="tl-item tl-${side}" data-aos="fade-${side === "left" ? "right" : "left"}">
        <div class="tl-card ${meta.cls}">
          <span class="tl-date">${item.date}</span>
          <h3>${item.title}</h3>
          <p>${item.text}</p>
          ${docLink}
        </div>
        <div class="tl-dot"><i class="fa-solid ${meta.icon}"></i></div>
      </div>`;
  }).join("");
}

/* ---------------- Documents grid + filter ---------------- */
function renderDocuments(filter = "all") {
  const grid = document.getElementById("docGrid");
  const list = filter === "all" ? DOCUMENTS : DOCUMENTS.filter(d => d.cat === filter);
  const statusMeta = {
    submitted: { label: "Submitted", cls: "doc-status-submitted", icon: "fa-check" },
    pending:   { label: "Pending Submission", cls: "doc-status-pending", icon: "fa-clock" },
    reference: { label: "Reference", cls: "doc-status-reference", icon: "fa-info" },
  };

  grid.innerHTML = list.map(d => {
    const s = statusMeta[d.status];
    const badge = s ? `<span class="doc-status ${s.cls}"><i class="fa-solid ${s.icon}"></i> ${s.label}</span>` : "";
    return `
    <a class="doc-card" href="documents/${d.file}" target="_blank" rel="noopener" data-aos="fade-up">
      <div class="doc-icon"><i class="fa-solid ${d.icon}"></i></div>
      ${badge}
      <h3>${d.title}</h3>
      <p>${d.desc}</p>
      <span class="doc-link">View PDF <i class="fa-solid fa-arrow-up-right-from-square"></i></span>
    </a>`;
  }).join("");

  AOS.refreshHard();
}

/* ---------------- Video evidence render ---------------- */
function renderVideos() {
  const grid = document.getElementById("videoGrid");
  if (!grid || typeof VIDEOS === "undefined") return;

  grid.innerHTML = VIDEOS.map(v => `
    <div class="video-card" data-aos="fade-up">
      <video controls playsinline preload="metadata" poster="${v.poster}">
        <source src="${v.src}" type="video/mp4">
        Your browser does not support embedded video. <a href="${v.src}">Download the video</a> instead.
      </video>
      <div class="video-caption">
        <span class="video-date">${v.date}</span>
        <h3>${v.title}</h3>
        <p>${v.desc}</p>
      </div>
    </div>`).join("");

  AOS.refreshHard();
}

document.addEventListener("click", (e) => {
  const tab = e.target.closest(".doc-tab");
  if (!tab) return;
  document.querySelectorAll(".doc-tab").forEach(t => t.classList.remove("active"));
  tab.classList.add("active");
  renderDocuments(tab.dataset.filter);
});
