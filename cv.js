const projects = [
  [
    "NeuroVerse AI",
    "development automation",
    "fa-brain",
    "Projet IA & santé",
    "Plateforme de suivi neuropédiatrique adaptée au contexte africain.",
    "Node.js,PostgreSQL,Mistral AI",
  ],

  [
    "ImmoScraper CI",
    "development data",
    "fa-building",
    "Collecte de données",
    "Collecte automatisée d’annonces immobilières du marché ivoirien.",
    "FastAPI,MongoDB,React,Scraping",
  ],

  [
    "Universitas",
    "development data",
    "fa-graduation-cap",
    "Data & éducation",
    "Plateforme universitaire avec traitement de données volumineuses.",
    "Scala,Akka HTTP,PostgreSQL,Apache Spark",
  ],
  [
    "GareConnect",
    "development",
    "fa-bus",
    "Mobilité intelligente",
    "Réservation de billets et anticipation de la congestion grâce à l’IA.",
    "Angular,Spring Boot,Gemini API,Supabase",
  ],
  [
    "CODIX",
    "automation",
    "fa-robot",
    "Agent autonome",
    "Agent IA connecté à une mémoire externe et supervisé en continu.",
    "OpenClaw,Mistral AI,Make.com,n8n",
  ],
  [
    "Market AI",
    "automation",
    "fa-chart-line",
    "Marketing augmenté",
    "Base de connaissances RAG et assistant marketing automatisé.",
    "Make.com,RAG,Google Sheets,Telegram",
  ],

  [
    "Chocolatine",
    "design",
    "fa-bullhorn",
    "Campagne publicitaire",
    "Campagnes publicitaires, storyboard et contenus sociaux.",
    "Direction artistique,Storyboard,Vidéo IA",
  ],

  [
    "Application de pointage",
    "development",
    "fa-calendar-check",
    "Application web",
    "Suivi de présence et analyse des données étudiantes.",
    "Application web",
  ],

  [
    "MenuFlash CI",
    "development automation",
    "fa-qrcode",
    "Menu digital",
    "Plateforme de menu digital par QR code pour restaurants et maquis.",
    "Python,Docker,MongoDB,JavaScript",
  ],
  [
    "Eshop",
    "development",
    "fa-cart-shopping",
    "E-commerce",
    "Catalogue e-commerce avec rôles vendeur et administrateur.",
    "MongoDB,MVC,Apache",
  ],
  [
    "CuisinePlus",
    "development",
    "fa-utensils",
    "Recettes",
    "Plateforme de recettes à l’esthétique éditoriale.",
    "MongoDB,CRUD",
  ],
  [
    "Concours anonyme",
    "development",
    "fa-user-secret",
    "Examens",
    "Système de gestion d’examens avec anonymat des copies.",
    "MySQL,JSON",
  ],
  [
    "Zero Gravity",
    "design",
    "fa-user-astronaut",
    "Vidéo IA",
    "Concept de spot publicitaire de science-fiction cinématographique.",
    "Vidéo IA,Storyboard,Post-production",
  ],
];
const grid = document.querySelector("#projects-grid");
const labels = {
  development: "Développement",
  automation: "Automatisation",
  data: "Data",
  design: "Design",
};
const details = {
  "NeuroVerse AI":
    "Les familles répondent par WhatsApp, des agents IA synthétisent les données et les neurologues valident sur un tableau de bord.",
  CIRC: "Audit d’une base de code et validation du build Vite de production.",
  "ImmoScraper CI":
    "Amélioration du scraper, de son planificateur, des accès concurrents et de la gestion des images frontend.",
  CODIX:
    "Connecteurs Google Sheets et Firestore, heartbeat et alertes Telegram/email.",
  "Market AI":
    "Base RAG sur Google Sheets et scénario Make.com testé via Telegram.",
};
function card([title, category, icon, label, intro, tech]) {
  const tags = tech
    .split(",")
    .slice(0, 3)
    .map((item) => `<span>${item}</span>`)
    .join("");
  const categories = category
    .split(" ")
    .map((item) => labels[item] || item)
    .join(" · ");
  return `<article class="project-card reveal" data-category="${category}" data-title="${title}" data-detail="${details[title] || intro}" data-tech="${tech}"><div class="project-content"><div class="project-topline"><span>${categories}</span><i class="fas fa-arrow-up-right-from-square" aria-hidden="true"></i></div><h3>${title}</h3><p>${intro}</p><div class="chips">${tags}</div></div></article>`;
}
if (grid) grid.innerHTML = projects.map(card).join("");

const menu = document.querySelector("#site-menu");
document.querySelector(".menu-toggle")?.addEventListener("click", (event) => {
  const button = event.currentTarget;
  const open = button.getAttribute("aria-expanded") === "true";
  button.setAttribute("aria-expanded", String(!open));
  menu.classList.toggle("open", !open);
});
document
  .querySelectorAll(".nav-link")
  .forEach((link) =>
    link.addEventListener("click", () => menu?.classList.remove("open")),
  );
document.querySelectorAll(".filter-button").forEach((button) =>
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-button").forEach((item) => {
      item.classList.toggle("active", item === button);
      item.setAttribute("aria-selected", String(item === button));
    });
    document.querySelectorAll(".project-card").forEach((item) => {
      item.hidden =
        button.dataset.filter !== "all" &&
        !item.dataset.category.split(" ").includes(button.dataset.filter);
    });
  }),
);

const orbit = {
  angle: 0,
  items: [],
  paused: false,
  hoverPaused: false,
  resumeTimer: null,
  touchX: 0,
};
const orbitGrid = document.querySelector("#projects-grid");
const orbitToggle = document.querySelector("#orbit-toggle");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function updateOrbit() {
  if (!orbitGrid || !orbit.items.length) return;
  const count = orbit.items.length;
  const compact = window.innerWidth <= 560;
  const tablet = window.innerWidth <= 850;
  const radiusX = compact
    ? Math.min(155, window.innerWidth * 0.39)
    : tablet
      ? 245
      : 390;
  const radiusY = compact ? 128 : tablet ? 185 : 235;
  const depth = compact ? 70 : 125;
  let frontIndex = 0;
  let frontDepth = -1;

  orbit.items.forEach((cardElement, index) => {
    const theta = (index / count) * Math.PI * 2 + orbit.angle;
    const sin = Math.sin(theta);
    const cos = Math.cos(theta);
    const visibility = (sin + 1) / 2;
    const scale = 0.68 + visibility * 0.32;
    const opacity = 0.35 + visibility * 0.65;
    if (visibility > frontDepth) {
      frontDepth = visibility;
      frontIndex = index;
    }
    cardElement.hidden = false;
    cardElement.style.opacity = opacity.toFixed(3);
    cardElement.style.zIndex = String(Math.round(visibility * depth));
    cardElement.style.filter = `blur(${((1 - visibility) * 1.2).toFixed(2)}px)`;
    cardElement.style.transform = `translate3d(calc(-50% + ${(cos * radiusX).toFixed(1)}px), calc(-50% + ${(sin * radiusY).toFixed(1)}px), ${(sin * depth).toFixed(1)}px) scale(${scale.toFixed(3)}) rotateY(${(-cos * 7).toFixed(2)}deg)`;
    cardElement.classList.toggle("is-orbit-active", index === frontIndex);
  });
}

function setOrbitFilter(filter) {
  document.querySelectorAll(".project-card").forEach((item) => {
    item.hidden =
      filter !== "all" && !item.dataset.category.split(" ").includes(filter);
  });
}

function moveOrbit(direction) {
  if (!orbit.items.length) return;
  orbit.angle += direction * ((Math.PI * 2) / orbit.items.length);
  updateOrbit();
}

document
  .querySelector("#orbit-previous")
  ?.addEventListener("click", () => moveOrbit(-1));
document
  .querySelector("#orbit-next")
  ?.addEventListener("click", () => moveOrbit(1));
orbitToggle?.addEventListener("click", () => {
  orbit.paused = !orbit.paused;
  orbitToggle.setAttribute("aria-pressed", String(orbit.paused));
  orbitToggle.innerHTML = `<i class="fas fa-${orbit.paused ? "play" : "pause"}" aria-hidden="true"></i><span>${orbit.paused ? "Reprendre" : "Pause"}</span>`;
});
orbitGrid?.addEventListener("mouseenter", () => {
  orbit.hoverPaused = true;
  clearTimeout(orbit.resumeTimer);
});
orbitGrid?.addEventListener("mouseleave", () => {
  clearTimeout(orbit.resumeTimer);
  orbit.resumeTimer = setTimeout(() => {
    orbit.hoverPaused = false;
  }, 1800);
});
orbitGrid?.addEventListener(
  "touchstart",
  (event) => {
    orbit.touchX = event.touches[0]?.clientX || 0;
    orbit.hoverPaused = true;
    clearTimeout(orbit.resumeTimer);
  },
  { passive: true },
);
orbitGrid?.addEventListener(
  "touchend",
  (event) => {
    const endX = event.changedTouches[0]?.clientX || orbit.touchX;
    if (Math.abs(endX - orbit.touchX) > 35)
      moveOrbit(endX < orbit.touchX ? 1 : -1);
    clearTimeout(orbit.resumeTimer);
    orbit.resumeTimer = setTimeout(() => {
      orbit.hoverPaused = false;
    }, 1800);
  },
  { passive: true },
);
window.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") moveOrbit(-1);
  if (event.key === "ArrowRight") moveOrbit(1);
  if (
    event.key === " " &&
    !document.activeElement?.matches("input, textarea, button")
  ) {
    event.preventDefault();
    orbitToggle?.click();
  }
});
window.addEventListener("resize", updateOrbit, { passive: true });
setOrbitFilter("all");

let lastOrbitTime = performance.now();
function orbitFrame(now) {
  const elapsed = now - lastOrbitTime;
  lastOrbitTime = now;
  if (!orbit.paused && !orbit.hoverPaused && !reducedMotion.matches) {
    orbit.angle += (elapsed / 1000) * 0.075;
    updateOrbit();
  }
  requestAnimationFrame(orbitFrame);
}
requestAnimationFrame(orbitFrame);

const modal = document.querySelector("#project-modal");
document.addEventListener("click", (event) => {
  const button = event.target.closest(".project-details");
  if (!button || !modal) return;
  const cardElement = button.closest(".project-card");
  document.querySelector("#modal-title").textContent =
    cardElement.dataset.title;
  document.querySelector("#modal-detail").textContent =
    cardElement.dataset.detail;
  document.querySelector("#modal-tech").textContent = cardElement.dataset.tech
    .split(",")
    .join("  ·  ");
  modal.showModal();
});
document
  .querySelector(".modal-close")
  ?.addEventListener("click", () => modal.close());
modal?.addEventListener("click", (event) => {
  if (event.target === modal) modal.close();
});

const themeButton = document.querySelector(".theme-toggle");
themeButton?.addEventListener("click", () => {
  const light = document.body.classList.toggle("light-theme");
  localStorage.setItem("portfolio-theme", light ? "light" : "dark");
  themeButton.innerHTML = `<i class="fas fa-${light ? "moon" : "sun"}"></i>`;
});
const observer = new IntersectionObserver(
  (entries) =>
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    }),
  { threshold: 0.12 },
);
document.querySelectorAll(".reveal").forEach((item) => observer.observe(item));
const navObserver = new IntersectionObserver(
  (entries) =>
    entries.forEach((entry) => {
      if (entry.isIntersecting)
        document
          .querySelectorAll(".nav-link")
          .forEach((link) =>
            link.classList.toggle(
              "active",
              link.getAttribute("href") === `#${entry.target.id}`,
            ),
          );
    }),
  { rootMargin: "-35% 0px -55% 0px" },
);
document
  .querySelectorAll("header[id], section[id]")
  .forEach((section) => navObserver.observe(section));
window.addEventListener(
  "scroll",
  () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    document.querySelector(".scroll-progress").style.transform =
      `scaleX(${max ? scrollY / max : 0})`;
  },
  { passive: true },
);
document.querySelector("#current-year").textContent = new Date().getFullYear();
document.querySelector(".contact-form")?.addEventListener("submit", (event) => {
  if (!event.currentTarget.checkValidity()) {
    event.preventDefault();
    document.querySelector(".form-status").textContent =
      "Veuillez vérifier les champs obligatoires.";
  }
});
