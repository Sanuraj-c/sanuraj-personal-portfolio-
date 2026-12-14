window.PortfolioModules = window.PortfolioModules || {};

const PROJECT_DETAILS = {
  roadwatch: {
    badge: "ONGOING AI PROJECT",
    title: "RoadWatch — AI Pothole Detection & Reporting App",
    description:
      "Citizens (no login required) upload or capture a road photo. A YOLOv8 model detects potholes and cracks, while a severity module rates each detection as Low, Medium, or High based on bounding-box size and confidence.",
    highlights: [
      "GPS extraction from photo EXIF metadata with browser geolocation and manual lat/long fallbacks",
      "Reports stored in SQLite and visualized on a Folium map using severity-coloured markers and a heatmap",
      "Admin dashboard (password-protected via Streamlit secrets) for Municipality/PWD staff to update status (Reported, In progress, Fixed), review stats, and send complaint emails via Gmail SMTP",
      "Planned enhancements: video input support and deployment on Streamlit Cloud"
    ]
  },
  "portfolio-site": {
    badge: "WEB & BCA",
    title: "Personal Portfolio Website",
    description:
      "A responsive personal portfolio styled after a modern high-contrast editorial template with amber-gold, studio gray, white, and charcoal tones.",
    highlights: [
      "Built using semantic HTML5, modern CSS Grid/Flexbox, and modular capsule files",
      "Interactive category filter tabs, sticky sidebar + floating icon rail, and modal previews",
      "Zero external framework dependencies for fast loading and easy GitHub Pages hosting"
    ]
  },
  "ai-training": {
    badge: "AI & DATA",
    title: "AI/ML & Data Analytics Practice",
    description:
      "Practical learning notebooks and exercises completed during my 4-week AI & ML internship (Edunet Foundation & ASAP Kerala) and 30-day Data Analytics Master Class (NoviTech R&D Private Limited).",
    highlights: [
      "Hands-on Python workflows for data preprocessing, exploration, and analytics",
      "Foundational machine learning concepts applied toward computer vision projects",
      "Version-controlled practice repositories maintained with Git and GitHub"
    ]
  },
  "video-edits": {
    badge: "VIDEO EDIT",
    title: "Short-Form Reels & Tech Edits",
    description:
      "Creative editing projects focused on engaging short-form Instagram Reels, YouTube Shorts, and concise tech/tutorial cuts.",
    highlights: [
      "Tight jump-cut pacing and removal of dead air for clear viewer retention",
      "Beat-synced transitions, background music balancing, and voice clarity",
      "Clean on-screen titles and readable subtitle overlays"
    ]
  }
};

window.PortfolioModules.setupProjectFilters = function setupProjectFilters() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectItems = document.querySelectorAll(".featured-project, .project-card");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;

      filterButtons.forEach((btn) => {
        const isActive = btn === button;
        btn.classList.toggle("active", isActive);
        btn.setAttribute("aria-selected", String(isActive));
      });

      projectItems.forEach((item) => {
        const matches = filter === "all" || item.dataset.category === filter;
        item.hidden = !matches;
      });
    });
  });
};

window.PortfolioModules.setupProjectModal = function setupProjectModal() {
  const modal = document.getElementById("projectModal");
  const modalClose = document.getElementById("modalClose");
  const modalCta = document.getElementById("modalCta");
  const modalBadge = document.getElementById("modalBadge");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const modalHighlights = document.getElementById("modalHighlights");
  const triggers = document.querySelectorAll(".text-action-btn[data-project]");

  if (!modal) return;

  const closeModal = () => {
    modal.hidden = true;
  };

  triggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const item = PROJECT_DETAILS[trigger.dataset.project];
      if (!item) return;

      modalBadge.textContent = item.badge;
      modalTitle.textContent = item.title;
      modalDesc.textContent = item.description;

      modalHighlights.innerHTML = "";
      item.highlights.forEach((point) => {
        const li = document.createElement("li");
        li.textContent = point;
        modalHighlights.appendChild(li);
      });

      modal.hidden = false;
    });
  });

  modalClose?.addEventListener("click", closeModal);
  modalCta?.addEventListener("click", closeModal);
  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) closeModal();
  });
};
