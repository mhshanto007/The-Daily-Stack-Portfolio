const PROJECTS = [

  // index 0 ─ Academic: Diabetic Retinopathy
  {
    title    : "Hybrid Diabetic Retinopathy Classification",
    subtitle : "Hybrid Deep Learning & Transformer-based Ensemble for Diabetic Retinopathy Classification",
    tags     : [
      { label: "ML",     bgColor: "#888d97", textColor: "#fff" },
      { label: "Python", bgColor: "#0a0a0a", textColor: "#fff" },
      { label: "PyTorch",bgColor: "#35B9E8", textColor: "#0a0a0a" },

    ],
    cover    : "assets/Project/DR.webp",
    overview : "Diabetic Retinopathy (DR) is a leading cause of vision loss worldwide. Early detection is crucial but manually diagnosing retinal images is time-consuming. This study proposes a hybrid framework using VGG19, MobileViTv2, Vision Transformer (ViT), and Swin Transformer to extract features from retinal fundus images (EyePACS 2015 & APTOS 2019 datasets). These features are then fused using a Random Forest meta-classifier, achieving a remarkable 99.46% accuracy.",
    stats    : [
      { number: "99.46%", label: "Accuracy" },
      { number: "5",     label: "DR Stages" },
      { number: "Ensemble",   label: "Architecture" },
      { number: "EyePACS 2015 and APTOS 2019", label: "Dataset" },
    ],
    role  : "Authors: Md. Mahedi Hassan & Ratri Molla. Languages: Python. Frameworks: PyTorch, Scikit-learn, Hugging Face Transformers. Data preprocessing, model architecture design and evaluation with F1-score and AUC-ROC.",
    link  : "https://github.com/mhshanto007/DR-Classification-Thesis",
  },

  // index 1 ─── API: Contact Management
  {
    title    : "Contact Management REST API",
    subtitle : "Full-stack Contact Management app built with MERN stack.",
    tags     : [
      { label: "Node.js",  bgColor: "#35B9E8", textColor: "#0a0a0a" },
      { label: "Express",  bgColor: "#91811a", textColor: "#fff"    },
      { label: "MongoDB",  bgColor: "#0a0a0a", textColor: "#fff"    },
    ],
    cover    : "assets/Project/CMRA.png",
    overview : "A simple full-stack Contact Management application built with Node.js, Express, MongoDB, and Vanilla JavaScript. This project includes user authentication (JWT), protected routes, and a fully functional CRUD system with search and pagination.",
    stats    : [
      { number: "REST",   label: "API Type"    },
      { number: "CRUD",   label: "Operations"  },
      { number: "JWT",    label: "Auth"         },
      { number: "MVC",    label: "Pattern"      },
    ],
    role  : "Full-stack developer. Designed API endpoints, MongoDB schema, and Vanilla JS frontend.",
    link  : "https://github.com/mhshanto007/Contact-Management-REST-API-MERN-Stack",
  },

  // index 2 ─── API: Exercise Tracker
  {
    title    : "Exercise Tracker",
    subtitle : "Track workouts with user accounts, exercise logs, and date filters.",
    tags     : [
      { label: "Node.js",  bgColor: "#35B9E8", textColor: "#0a0a0a" },
      { label: "MongoDB",  bgColor: "#0a0a0a", textColor: "#fff"    },
    ],
    cover    : "assets/Project/ET.png",
    overview : "A full-stack Exercise Tracker application built with Node.js, Express, MongoDB, and Mongoose. Users can create accounts, add exercises, and retrieve exercise logs with optional filters.",
    stats    : [
      { number: "REST",  label: "API"      },
      { number: "Filter", label: "Date Range" },
      { number: "Log",   label: "History"  },
      { number: "fCC",   label: "Project"  },
    ],
    role  : "Built with Node.js, Express, MongoDB, and Mongoose. freeCodeCamp Backend certification project.",
    link  : "https://github.com/mhshanto007/",
  },

  // index 3 ─── API: URL Shortener
  {
    title    : "URL Shortener Microservice",

    subtitle : "POST a URL, get a short code back. Simple and fast.",
    tags     : [
      { label: "Node.js",   bgColor: "#35B9E8", textColor: "#0a0a0a" },
      { label: "Express.js", bgColor: "#0a0a0a", textColor: "#fff"   },
    ],
    cover    : "assets/Project/USM.png",
    overview : "A URL Shortener Microservice that accepts a POST request with a URL, validates it via DNS lookup, stores it, and returns a short URL code. GET request to the short URL redirects to the original.",
    stats    : [
      { number: "DNS",    label: "Validation" },
      { number: "POST",   label: "Create"     },
      { number: "GET",    label: "Redirect"   },
      { number: "FCC",    label: "Project"    },
    ],
    role  : "Node.js + Express. freeCodeCamp Backend certification project.",
    link  : "https://github.com/mhshanto007/URL-Shortener-Microservice",
  },

  // index 4 ─── SAAS: StyleBook
  {
    title    : "StyleBook",
    subtitle : "From 'I hate this system' to 'Can we show other salons?'",
    tags     : [
      { label: "SAAS",           bgColor: "#333",  textColor: "#fff"    },
      { label: "TRANSFORMATION", bgColor: "#fff",  textColor: "#0a0a0a" },
    ],
    cover    : "✂️",
    overview : "StyleBook's salon management platform was losing customers. Core users described it as 'a nightmare'. Rebuilt booking, inventory, and client management from scratch.",
    stats    : [
      { number: "62%",  label: "Fewer tickets"  },
      { number: "4.8★", label: "App Store"       },
      { number: "28%",  label: "Revenue up"      },
      { number: "6wk",  label: "Design to launch"},
    ],
    role  : "Lead product designer. 2-week design sprint, 4 user types mapped, onboarding redesigned.",
    link  : "https://github.com/mhshanto007/",
  },

  // index 5 ─── SAAS: DeskFlow
  {
    title    : "DeskFlow",
    subtitle : "Turning scattered team rituals into one calm, shared rhythm.",
    tags     : [
      { label: "PRODUCTIVITY", bgColor: "#333",  textColor: "#fff"    },
      { label: "B2B",          bgColor: "#fff",  textColor: "#0a0a0a" },
    ],
    cover    : "🗂️",
    overview : "DeskFlow consolidated standups, async updates, and check-ins into one space — cutting meeting time by 30%.",
    stats    : [
      { number: "30%",  label: "Meetings cut"   },
      { number: "91%",  label: "Team adoption"  },
      { number: "4.6★", label: "G2 rating"      },
      { number: "50+",  label: "Teams onboarded"},
    ],
    role  : "Embedded product designer. Information architecture, async notification model, onboarding funnel.",
    link  : "https://github.com/mhshanto007/",
  },

];



const SECTION_CONFIG = [
  { sectionId: "pj-section-0", cardCount: 1 }, 
  { sectionId: "pj-section-1", cardCount: 3 }, 
  { sectionId: "pj-section-2", cardCount: 2 }, 
];

function getViewportHeight() {
  return window.visualViewport?.height || window.innerHeight;
}

function syncProjectSpacers() {
  const viewportHeight = getViewportHeight();

  SECTION_CONFIG.forEach(({ sectionId, cardCount }) => {
    const section = document.getElementById(sectionId);
    const spacer = section?.querySelector(".pj-spacer");
    if (!spacer) return;

    spacer.style.height = `${Math.max(0, cardCount - 1) * viewportHeight}px`;
  });
}


//  SCROLL ENGINE

function getCardId(sectionId, cardIndex) {
  // e.g. "pj-section-1--card-2"
  return `${sectionId}--card-${cardIndex}`;
}

function updateSectionDisplay(sectionId, cardCount, progress) {
  const activeIndex = Math.min(
    Math.floor(progress * cardCount),
    cardCount - 1
  );

  for (let i = 0; i < cardCount; i++) {
    const card = document.getElementById(getCardId(sectionId, i));
    if (!card) continue;
    card.classList.remove("pj-card--active", "pj-card--hidden", "pj-card--gone");
    if (i < activeIndex) card.classList.add("pj-card--gone");
    else if (i === activeIndex) card.classList.add("pj-card--active");
    else  card.classList.add("pj-card--hidden");
  }


  const sectionNum = sectionId.replace("pj-section-", "");
  const countEl = document.getElementById(`pj-count-${sectionNum}`);
  if (countEl) {
    countEl.textContent = `■ PROJECT ${String(activeIndex + 1).padStart(2, "0")}`;
  }

  // Dots update
  const dotsEl = document.getElementById(`pj-dots-${sectionNum}`);
  if (dotsEl) {
    dotsEl.querySelectorAll(".pj-dot").forEach((dot, i) => {
      dot.classList.toggle("pj-dot--active", i === activeIndex);
    });
  }
}

function onScroll() {
  const viewportHeight = getViewportHeight();

  SECTION_CONFIG.forEach(({ sectionId, cardCount }) => {
    const section = document.getElementById(sectionId);
    if (!section) return;

    const rect   = section.getBoundingClientRect();
    const totalH = section.offsetHeight;
    const budget = totalH - viewportHeight; 

    if (budget <= 0) {
      updateSectionDisplay(sectionId, cardCount, 0);
      return;
    }

    const scrolled = Math.max(0, -rect.top);
    const progress = Math.min(1, scrolled / budget);
    updateSectionDisplay(sectionId, cardCount, progress);
  });
}

syncProjectSpacers();
window.addEventListener("scroll", onScroll, { passive: true });
window.addEventListener("resize", () => {
  syncProjectSpacers();
  onScroll();
});

window.visualViewport?.addEventListener("resize", () => {
  syncProjectSpacers();
  onScroll();
});
onScroll();

//  MODAL
function openProjectModal(projectIndex) {
  const p = PROJECTS[projectIndex];
  if (!p) { console.warn("Project not found:", projectIndex); return; }

  document.getElementById("pj-modal-title").textContent    = p.title;
  document.getElementById("pj-modal-date").textContent     = p.date || "PROJECT RECORD";
  document.getElementById("pj-modal-subtitle").textContent = p.subtitle;
  document.getElementById("pj-modal-overview").textContent = p.overview;
  document.getElementById("pj-modal-role").textContent     = p.role;
  document.getElementById("pj-modal-link").href            = p.link || "#";

  // Tags
  document.getElementById("pj-modal-tags").innerHTML = p.tags
    .map(t => `<span class="pj-modal__tag" style="background:${t.bgColor};color:${t.textColor}">${t.label}</span>`)
    .join("");

  // local image
  const coverEl = document.getElementById("pj-modal-cover");
  const isEmoji = /^\p{Emoji}/u.test(p.cover);
  if (isEmoji) {
    coverEl.textContent = p.cover;
    coverEl.style.backgroundImage = "";
  } else {
    coverEl.textContent = "";
    coverEl.style.backgroundImage = `url("${p.cover}")`;
    coverEl.style.backgroundSize  = "cover";
    coverEl.style.backgroundPosition = "center";
  }

  // Stats
  document.getElementById("pj-modal-stats").innerHTML = p.stats
    .map(s => `
      <div class="pj-modal__stat">
        <div class="pj-modal__stat-num">${s.number}</div>
        <div class="pj-modal__stat-label">${s.label}</div>
      </div>`)
    .join("");

  document.getElementById("pj-modal-overlay").classList.add("pj-modal--open");
  document.body.style.overflow = "hidden";
  document.body.classList.add("modal-open");
}

function closeProjectModalBtn() {
  document.getElementById("pj-modal-overlay").classList.remove("pj-modal--open");
  document.body.style.overflow = "";
  document.body.classList.remove("modal-open");
}

function closeProjectModal(event) {
  if (event.target === document.getElementById("pj-modal-overlay")) {
    closeProjectModalBtn();
    document.body.classList.remove("modal-open");
  }
}

document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeProjectModalBtn();
});
