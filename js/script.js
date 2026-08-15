// ============================================================
// Alvin Supeeti — Portfolio interactions
// ============================================================

document.addEventListener("DOMContentLoaded", () => {
  /* ---------- Mobile nav toggle ---------- */
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- Typing effect in hero ---------- */
  const typeTarget = document.getElementById("typeTarget");
  if (typeTarget) {
    const roles = [
      "who_am_i: python developer_",
      "who_am_i: c++ / java engineer_",
      "who_am_i: web developer_",
      "who_am_i: cybersecurity enthusiast_",
    ];
    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function tick() {
      const current = roles[roleIndex];

      if (!deleting) {
        charIndex++;
        typeTarget.textContent = current.slice(0, charIndex);
        if (charIndex === current.length) {
          deleting = true;
          setTimeout(tick, 1400);
          return;
        }
      } else {
        charIndex--;
        typeTarget.textContent = current.slice(0, charIndex);
        if (charIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
        }
      }
      setTimeout(tick, deleting ? 35 : 55);
    }
    tick();
  }

  /* ---------- Reveal skill bars when in view ---------- */
  const barRows = document.querySelectorAll(".bar-row");
  if (barRows.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
          }
        });
      },
      { threshold: 0.3 },
    );
    barRows.forEach((row) => observer.observe(row));
  }

  /* ---------- Active nav link highlight ---------- */
  const path = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach((link) => {
    const href = link.getAttribute("href").split("#")[0] || "index.html";
    if (href === path) link.classList.add("active");
  });

  /* ---------- Project filter (projects.html) ---------- */
  const filterRow = document.getElementById("filterRow");
  const grid = document.getElementById("projectsGrid");
  if (filterRow && grid) {
    const cards = grid.querySelectorAll(".card");
    filterRow.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;

      filterRow
        .querySelectorAll(".filter-btn")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.dataset.filter;
      cards.forEach((card) => {
        const tags = card.dataset.tags || "";
        const show = filter === "all" || tags.includes(filter);
        card.style.display = show ? "" : "none";
      });
    });
  }

  /* ---------- Graceful fallback if profile photo is missing ---------- */
  const profileImg = document.getElementById("profileImg");
  if (profileImg) {
    profileImg.addEventListener("error", () => {
      profileImg.removeAttribute("src");
      profileImg.alt = "Portrait placeholder";
      profileImg.style.objectFit = "cover";
    });
  }
});
