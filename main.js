(function () {
  const projects = [
    {
      title: "WIVAI Fact Verification",
      description:
        "Realtime fact-checking platform combining OCR ingestion, AI-driven claim extraction, and external verification APIs to flag misinformation in social clips.",
      stack: ["OCR", "Node.js", "AI APIs", "Realtime DB"],
      role: "Creator · Full-stack",
      link: "https://wivai.onrender.com",
      year: 2025,
    },
    {
      title: "Pulse Analytics",
      description:
        "Realtime analytics workspace with live collaboration, multi-dimensional charts, and a design system built for scale.",
      stack: ["Next.js", "WebSockets", "D3.js"],
      role: "Lead Frontend Engineer",
      link: "https://example.com/pulse",
      year: 2024,
    },
    {
      title: "Northstar Design System",
      description:
        "Cross-platform design system powering a suite of fintech apps. Delivered tokens, documentation, and accessibility tooling.",
      stack: ["React", "Storybook", "Figma Tokens"],
      role: "Design Engineer",
      link: "https://example.com/northstar",
      year: 2023,
    },
    {
      title: "Breaking Orbit",
      description:
        "Immersive marketing funnel for an emerging brand with scroll-driven storytelling, GSAP microcopy, and lead-gen automation connecting to CRM.",
      stack: ["GSAP", "WordPress", "Zapier"],
      role: "Creative Developer",
      link: "https://example.com/breakingorbit",
      year: 2022,
    },
  ];

  function renderProjects() {
    const container = document.getElementById("projectsGrid");
    if (!container) return;
    container.innerHTML = "";
    projects.forEach((project) => {
      const card = document.createElement("article");
      card.className = "project-card reveal";
      card.innerHTML = `
        <div class="project-head">
          <p class="label">${project.year}</p>
          <h3>${project.title}</h3>
          <p>${project.description}</p>
        </div>
        <div class="project-meta">
          ${project.stack.map((tech) => `<span class="chip">${tech}</span>`).join("")}
        </div>
        <div class="project-links">
          <span>${project.role}</span>
          <a href="${project.link}" class="project-visit">Visit ↗</a>
        </div>
      `;
      container.appendChild(card);
    });
  }

  function initNav() {
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach((link) => {
      link.addEventListener("click", (event) => {
        const targetId = link.getAttribute("href");
        if (!targetId || targetId === "#") return;
        const target = document.querySelector(targetId);
        if (!target) return;
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  function initStickyHeader() {
    const header = document.querySelector(".site-header");
    if (!header) return;
    const isLight = () => document.body.getAttribute("data-theme") === "light";
    const getColors = () =>
      isLight()
        ? {
            bgTransparent: "rgba(247,249,252,0)",
            bgSolid: "rgba(247,249,252,0.85)",
            borderTransparent: "1px solid transparent",
            borderSolid: "1px solid rgba(12,15,21,0.12)",
          }
        : {
            bgTransparent: "rgba(5,6,8,0)",
            bgSolid: "rgba(5,6,8,0.8)",
            borderTransparent: "1px solid transparent",
            borderSolid: "1px solid rgba(255,255,255,0.08)",
          };

    const toggleClass = () => {
      const offset = window.scrollY;
      const colors = getColors();
      header.style.backgroundColor = offset > 10 ? colors.bgSolid : colors.bgTransparent;
      header.style.borderBottom = offset > 10 ? colors.borderSolid : colors.borderTransparent;
    };

    toggleClass();
    window.addEventListener("scroll", toggleClass);
    window.addEventListener("themechange", toggleClass);
  }

  function initContactForm() {
    const form = document.getElementById("contactForm");
    if (!form) return;
    const status = form.querySelector(".form-status");

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const formData = new FormData(form);
      const name = formData.get("name");
      status.textContent = "Sending...";
      setTimeout(() => {
        status.textContent = `Thanks ${name || "friend"} — your message is on its way!`;
        form.reset();
      }, 800);
    });
  }

  function initFooterYear() {
    const target = document.getElementById("footerYear");
    if (target) target.textContent = new Date().getFullYear();
  }

  function init() {
    renderProjects();
    initNav();
    initStickyHeader();
    initContactForm();
    initFooterYear();

    if (window.AppAnimations) {
      window.AppAnimations.initHeroMotion();
      window.AppAnimations.initScrollReveal();
      window.AppAnimations.initParallax();
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();

