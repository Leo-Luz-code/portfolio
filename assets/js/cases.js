const CASE_STUDIES = {
  sga: {
    eyebrow: "Legacy Modernization · Municipal Production Track · 2026",
    title: "SGA Modernization & Analytics Decoupling",
    intro:
      "Replaced a critically slow, unusable analytics module in a legacy PHP 5.4 municipal service system by architecting a dedicated NestJS and Quasar service over the existing database, now expanding into a full modular migration.",
    context:
      "The municipal General Service Management System (Sistema Geral de Atendimentos, SGA) runs on legacy PHP 5.4. Its statistics and reporting module suffered from severe query latency and tight coupling, making operational metrics effectively unusable for daily decision-making.",
    decision:
      "Instead of proposing a risky big-bang rewrite that would halt daily public services, I architected SGA Estatísticas as a dedicated modern service (NestJS + Quasar/Vue 3) reading directly from the existing production database. After broad user approval in testing and production readiness, I initiated the incremental expansion of this stack to gradually migrate the remaining SGA modules.",
    tradeoff:
      "Reusing the legacy database schema required carefully mapping older table structures and optimizing read queries rather than redesigning the schema from scratch. That deliberate trade-off eliminated migration downtime and accelerated stakeholder validation.",
    impact:
      "Restored reliable, fast access to operational statistics, improved data security posture on a modern TypeScript and NestJS stack, and established a repeatable Strangler Fig path to retire the remaining PHP 5.4 modules.",
    diagramSrc: "assets/img/diagrams/sga-architecture.svg",
    diagramAlt:
      "Before and after Strangler Fig architecture diagram for SGA Modernization",
    diagramCaption: "Strangler Fig migration over the existing production database",
    repos: [],
    confidential:
      "Internal institutional system (Prefeitura Municipal de Vitória da Conquista). Production screenshots, internal URLs, and source code are omitted due to confidentiality and data protection (LGPD).",
  },

  univc: {
    eyebrow: "Full-Stack & Applied AI · Code4City Hackathon · 2026",
    title: "UniVC / SIUNI: Corporate LMS & AI Assistant",
    intro:
      "Authorial full-stack learning and talent platform built for the Code4City hackathon, featuring structured learning paths, gamification, cryptographically verified certificates, executive dashboards, and a RAG/LLM assistant.",
    context:
      "Built as an authorial project for the Code4City hackathon, UniVC / SIUNI explores how a public-sector organization can structure continuous employee training, verify certificates securely, and surface clear analytics for leadership.",
    decision:
      "Co-authored the product concept and designed a decoupled full-stack architecture using NestJS, Quasar (Vue 3), and PostgreSQL. The platform includes learning paths, gamification mechanics, cryptographic hash verification for issued certificates, executive dashboards, and an initial RAG/LLM assistant.",
    tradeoff:
      "Scoped the first RAG/LLM assistant to domain-specific training content instead of broad autonomous workflows, keeping retrieval predictable and maintaining clean boundaries between the core LMS API and AI capabilities.",
    impact:
      "Delivered a complete, open-source proof of concept demonstrating product vision, relational modeling, tamper-evident certificate validation, and practical AI integration.",
    diagramSrc: "assets/img/diagrams/univc-architecture.svg",
    diagramAlt:
      "Full-stack architecture diagram for UniVC / SIUNI showing Quasar SPA, NestJS modular API, PostgreSQL, and RAG LLM assistant",
    diagramCaption: "Decoupled Quasar SPA, NestJS API, PostgreSQL, and RAG pipeline",
    repos: [
      {
        label: "Backend Repository",
        url: "https://github.com/Leo-Luz-code/avaunivc-backend",
      },
      {
        label: "Frontend Repository",
        url: "https://github.com/Leo-Luz-code/avaunivc-frontend",
      },
    ],
    confidential: null,
  },

  agv: {
    eyebrow: "System Architecture & Agile Leadership · Bahia Innovate Summit Finalist",
    title: "AGV Software Architecture & Fleet Telemetry",
    intro:
      "Led a multidisciplinary team under Scrum as Tech Lead and pitch presenter. Designed the software architecture and shortest-path spatial localization algorithm integrated with a real-time web telemetry dashboard (agv-dashboard).",
    context:
      "During the CEPEDI Embarcatech residency, our multidisciplinary team built an Autonomous Guided Vehicle (AGV) solution that required deterministic spatial localization, clear software modularity, and real-time operational visibility.",
    decision:
      "Serving as Tech Lead and pitch presenter, I organized the team under Scrum (managed in Airtable with structured sprints, backlog refinement, and code reviews). On the technical side, I designed the software architecture and the shortest-path spatial localization algorithm, integrating it with a real-time web telemetry dashboard (agv-dashboard).",
    tradeoff:
      "Decoupled spatial path computation and telemetry presentation into distinct layers so the web dashboard could monitor vehicle state and routes cleanly without tightly binding UI logic to vehicle-side execution.",
    impact:
      "Recognized as a Finalist at the Bahia Innovate Summit, demonstrating end-to-end execution across architecture design, algorithmic problem solving, agile team leadership, and technical pitching.",
    diagramSrc: "assets/img/diagrams/agv-architecture.svg",
    diagramAlt:
      "AGV spatial graph shortest-path localization and real-time web telemetry architecture diagram",
    diagramCaption: "Shortest-path spatial localization streaming live telemetry to agv-dashboard",
    repos: [
      {
        label: "GitHub Repository (agv-dashboard)",
        url: "https://github.com/Leo-Luz-code/agv-dashboard",
      },
    ],
    confidential: null,
  },
};

function openDiagramLightbox(src, alt) {
  const lightbox = document.createElement("div");
  lightbox.className = "diagram-lightbox";
  lightbox.setAttribute("role", "dialog");
  lightbox.setAttribute("aria-modal", "true");
  lightbox.setAttribute("aria-label", alt);

  const img = document.createElement("img");
  img.src = src;
  img.alt = alt;
  lightbox.append(img);

  const close = () => {
    lightbox.classList.remove("is-open");
    document.removeEventListener("keydown", onKey);
    setTimeout(() => lightbox.remove(), 240);
  };

  const onKey = (event) => {
    if (event.key === "Escape") {
      event.stopPropagation();
      close();
    }
  };

  lightbox.addEventListener("click", close);
  document.addEventListener("keydown", onKey, true);
  document.body.append(lightbox);

  requestAnimationFrame(() => lightbox.classList.add("is-open"));
}

export function initCases() {
  // 1. Category Filter Pills
  const filters = [...document.querySelectorAll("[data-filter]")];
  const grid = document.querySelector(".cases-grid");
  const cards = [...document.querySelectorAll(".case-card[data-category]")];

  filters.forEach((button) => {
    button.addEventListener("click", () => {
      const selected = button.dataset.filter;

      filters.forEach((btn) =>
        btn.classList.toggle("is-active", btn === button)
      );

      grid?.classList.toggle("is-all-view", selected === "all");

      cards.forEach((card) => {
        const match = selected === "all" || card.dataset.category === selected;
        card.hidden = !match;
      });
    });
  });

  // 2. Interactive Architecture Breakdown Modal
  const modal = document.querySelector("[data-case-modal]");
  const dialog = modal?.querySelector(".modal-dialog");
  const modalBody = document.querySelector("[data-modal-body]");
  const modalTitle = document.querySelector("#modal-title");
  const modalEyebrow = document.querySelector("#modal-eyebrow");
  const closeBtn = document.querySelector("[data-close-modal]");
  if (!modal || !dialog || !modalBody || !modalTitle || !modalEyebrow) return;

  let lastTrigger = null;
  let closeTimer = null;

  const renderCase = (key) => {
    const item = CASE_STUDIES[key];
    if (!item) return;

    modalEyebrow.textContent = item.eyebrow;
    modalTitle.textContent = item.title;

    let idx = 0;
    const introMarkup = item.intro
      ? `<p class="modal-intro" style="--stagger: ${idx++}">${item.intro}</p>`
      : "";

    modalBody.innerHTML = `
      ${introMarkup}
      <div class="modal-block" style="--stagger: ${idx++}">
        <p class="modal-section-label">Context &amp; Bottleneck</p>
        <p>${item.context}</p>
      </div>
      <div class="modal-block" style="--stagger: ${idx++}">
        <p class="modal-section-label">Architecture Diagram</p>
        <figure class="modal-diagram-figure">
          <button class="modal-diagram-zoom" type="button" data-zoom-diagram aria-label="Expand architecture diagram">
            <img src="${item.diagramSrc}" alt="${item.diagramAlt}" width="880" height="440">
          </button>
          <figcaption class="modal-diagram-caption">
            <span>${item.diagramCaption} · click diagram to zoom</span>
            <a href="${item.diagramSrc}" target="_blank" rel="noopener noreferrer">Open SVG ↗</a>
          </figcaption>
        </figure>
      </div>
      <div class="modal-block" style="--stagger: ${idx++}">
        <p class="modal-section-label">Architecture Decision</p>
        <p>${item.decision}</p>
      </div>
      <div class="modal-block" style="--stagger: ${idx++}">
        <p class="modal-section-label">Key Trade-off</p>
        <p>${item.tradeoff}</p>
      </div>
      <div class="modal-block" style="--stagger: ${idx++}">
        <p class="modal-section-label">Outcome &amp; Impact</p>
        <p>${item.impact}</p>
      </div>
      ${
        item.repos && item.repos.length
          ? `<div class="modal-block" style="--stagger: ${idx++}">
               <p class="modal-section-label">Source Code</p>
               <div class="modal-repos">
                 ${item.repos
                   .map(
                     (repo) => `
                     <a class="button button-sm" href="${repo.url}" target="_blank" rel="noopener noreferrer">
                       <svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true">
                         <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                       </svg>
                       ${repo.label}
                     </a>`
                   )
                   .join("")}
               </div>
             </div>`
          : ""
      }
      ${
        item.confidential
          ? `<div class="modal-confidential" style="--stagger: ${idx++}">
               <svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true" style="margin-top:2px">
                 <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                 <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
               </svg>
               <span>${item.confidential}</span>
             </div>`
          : ""
      }
    `;

    const zoomTrigger = modalBody.querySelector("[data-zoom-diagram]");
    zoomTrigger?.addEventListener("click", () => {
      openDiagramLightbox(item.diagramSrc, item.diagramAlt);
    });
  };

  const setOriginFromTrigger = (trigger) => {
    const source = trigger?.closest(".case-card") || trigger;
    if (!source) {
      dialog.style.setProperty("--origin-x", "0px");
      dialog.style.setProperty("--origin-y", "28px");
      return;
    }
    const rect = source.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    // Clamp offset so the modal glides smoothly from the card direction without jumping too far
    const dx = Math.max(-90, Math.min(90, (cx - window.innerWidth / 2) * 0.28));
    const dy = Math.max(-70, Math.min(70, (cy - window.innerHeight / 2) * 0.24));
    dialog.style.setProperty("--origin-x", `${dx.toFixed(0)}px`);
    dialog.style.setProperty("--origin-y", `${dy.toFixed(0)}px`);
  };

  const openModal = (key, trigger) => {
    clearTimeout(closeTimer);
    lastTrigger = trigger;
    setOriginFromTrigger(trigger);
    renderCase(key);
    modal.classList.remove("is-closing");
    modal.hidden = false;
    dialog.scrollTop = 0;
    document.body.style.overflow = "hidden";

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        modal.classList.add("is-open");
        closeBtn?.focus({ preventScroll: true });
      });
    });
  };

  const closeModal = () => {
    if (modal.hidden) return;
    modal.classList.add("is-closing");
    modal.classList.remove("is-open");
    document.body.style.overflow = "";
    closeTimer = setTimeout(() => {
      modal.hidden = true;
      modal.classList.remove("is-closing");
      lastTrigger?.focus();
    }, 230);
  };

  document.querySelectorAll("[data-open-case]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      openModal(trigger.dataset.openCase, trigger);
    });
    if (trigger.tagName !== "BUTTON") {
      trigger.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openModal(trigger.dataset.openCase, trigger);
        }
      });
    }
  });

  closeBtn?.addEventListener("click", closeModal);

  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) closeModal();
  });
}
