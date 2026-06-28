/* ===========================
   HERO NAME ANIMATION
   =========================== */
const NAME = "Nilam Ingle";

function animateName(name) {
  const container = document.getElementById("heroName");
  if (!container) return;

  let delay = 0.3;
  name.split("").forEach((char, i) => {
    if (char === " ") {
      const space = document.createElement("span");
      space.className = "space";
      container.appendChild(space);
    } else {
      const span = document.createElement("span");
      span.className = "char";
      span.textContent = char;
      span.style.animationDelay = `${delay}s`;
      container.appendChild(span);
      delay += 0.06;
    }
  });
}

animateName(NAME);

/* ===========================
   SCROLL REVEAL
   =========================== */
const revealTargets = document.querySelectorAll(
  ".about-text, .about-stats, .stat-card, .project-card, .skill-group, .contact-inner"
);

revealTargets.forEach(el => el.classList.add("reveal"));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger siblings inside same parent
        const siblings = [...entry.target.parentElement.querySelectorAll(".reveal:not(.visible)")];
        const idx = siblings.indexOf(entry.target);
        setTimeout(() => {
          entry.target.classList.add("visible");
        }, idx * 80);
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
);

revealTargets.forEach(el => observer.observe(el));

/* ===========================
   NAV SCROLL BEHAVIOUR
   =========================== */
const nav = document.querySelector(".nav");

window.addEventListener("scroll", () => {
  if (window.scrollY > 60) {
    nav.classList.add("scrolled");
  } else {
    nav.classList.remove("scrolled");
  }
}, { passive: true });

/* ===========================
   ACTIVE NAV LINK
   =========================== */
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-links a[href^='#']");

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${entry.target.id}`
          );
        });
      }
    });
  },
  { threshold: 0.45 }
);

sections.forEach(s => sectionObserver.observe(s));

/* ===========================
   HAMBURGER (mobile)
   =========================== */
const hamburger = document.querySelector(".hamburger");
const navLinksEl = document.querySelector(".nav-links");

hamburger?.addEventListener("click", () => {
  const open = navLinksEl.style.display === "flex";
  navLinksEl.style.display = open ? "none" : "flex";
  navLinksEl.style.flexDirection = "column";
  navLinksEl.style.position = "absolute";
  navLinksEl.style.top = "72px";
  navLinksEl.style.right = "24px";
  navLinksEl.style.background = "var(--surface)";
  navLinksEl.style.border = "1px solid var(--border)";
  navLinksEl.style.borderRadius = "12px";
  navLinksEl.style.padding = "16px 24px";
  navLinksEl.style.gap = "20px";
  navLinksEl.style.zIndex = "200";
});

// Close mobile menu on link click
navLinks.forEach(link => {
  link.addEventListener("click", () => {
    if (window.innerWidth <= 768) {
      navLinksEl.style.display = "none";
    }
  });
});

/* ===========================
   PILL HOVER RIPPLE (subtle)
   =========================== */
document.querySelectorAll(".pill").forEach(pill => {
  pill.addEventListener("mouseenter", () => {
    pill.style.setProperty("--glow", "rgba(124,58,237,0.3)");
  });
});