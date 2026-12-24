/**
 * Interactive AI Portfolio Controller — Syarif Osa Reshky Bin Resmin
 * Handles landing-to-chat morphing, rich interactive section cards (Me, Projects,
 * Skills, Fun, Contact + Reference, Full CV & Certifications), streaming replies,
 * Apple-style project modal, one-click clipboard copy, and live customization.
 */
(function () {
  "use strict";

  let DATA = window.PORTFOLIO_DATA;
  let fluid = null;
  let currentStreamTimer = null;
  let activeSection = null;
  let quickQuestionsVisible = true;

  const els = {
    body: document.body,
    fluidCanvas: document.getElementById("fluid-canvas"),
    watermark: document.getElementById("hero-watermark"),
    heroGreeting: document.getElementById("hero-greeting"),
    heroTitle: document.getElementById("hero-title"),
    heroAvatarStage: document.getElementById("hero-avatar-stage"),
    heroAvatarImg: document.getElementById("hero-avatar-img"),
    heroForm: document.getElementById("hero-prompt-form"),
    heroInput: document.getElementById("hero-prompt-input"),
    brandMarkBtn: document.getElementById("brand-mark-btn"),
    homeReturnBtn: document.getElementById("home-return-btn"),
    topCvDownload: document.getElementById("top-cv-download"),
    statusPillText: document.getElementById("status-pill-text"),

    chatHeader: document.getElementById("chat-header"),
    chatAvatarBtn: document.getElementById("chat-avatar-btn"),
    chatAvatarImg: document.getElementById("chat-avatar-img"),
    activeQueryPill: document.getElementById("active-query-pill"),
    chatMain: document.getElementById("chat-main"),
    dockForm: document.getElementById("dock-prompt-form"),
    dockInput: document.getElementById("dock-prompt-input"),
    quickToggleBtn: document.getElementById("quick-toggle-btn"),
    quickToggleLabel: document.getElementById("quick-toggle-label"),
    quickToggleChevron: document.getElementById("quick-toggle-chevron"),
    dockQuickRow: document.getElementById("dock-quick-row"),

    projectModalBackdrop: document.getElementById("project-modal-backdrop"),
    projectModalContent: document.getElementById("project-modal-content"),
    lightboxBackdrop: document.getElementById("lightbox-backdrop"),
    lightboxImg: document.getElementById("lightbox-img"),
    infoTrigger: document.getElementById("info-trigger"),
    infoModalBackdrop: document.getElementById("info-modal-backdrop"),
    infoModalClose: document.getElementById("info-modal-close"),

    floatingMoodBtn: document.getElementById("floating-mood-btn"),
    fluidPopover: document.getElementById("fluid-popover"),
    toast: document.getElementById("toast"),
  };

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(message) {
    els.toast.textContent = message;
    els.toast.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      els.toast.classList.remove("show");
    }, 2400);
  }

  function skillIconSVG(name) {
    const map = {
      sparkles:
        '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg>',
      layout:
        '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#0171e3" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/></svg>',
      server:
        '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="8" rx="2"/><rect x="2" y="13" width="20" height="8" rx="2"/><line x1="6" y1="7" x2="6.01" y2="7"/><line x1="6" y1="17" x2="6.01" y2="17"/></svg>',
      palette:
        '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#ec4899" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-.23-.26-.38-.61-.38-.99 0-.83.67-1.5 1.5-1.5H16c3.31 0 6-2.69 6-6 0-4.96-4.49-9-10-9Z"/></svg>',
      users:
        '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    };
    return map[name] || map.sparkles;
  }

  function syncBrandUI() {
    const b = DATA.brand;
    document.title = `${b.fullName} — ${b.role} Portfolio`;
    els.heroGreeting.textContent = b.greeting;
    els.heroTitle.textContent = b.role;
    els.watermark.textContent = b.watermark;
    els.heroAvatarImg.src = b.avatar;
    els.chatAvatarImg.src = b.avatar;
  }

  /* ---------- Rich Interactive Cards ---------- */
  function buildMeCard() {
    const b = DATA.brand;
    const tagsHTML = b.tags
      .map((t) => `<span class="soft-tag">${escapeHTML(t)}</span>`)
      .join("");
    return `
      <article class="me-card">
        <div class="me-photo-wrap">
          <img class="me-photo" src="${escapeHTML(b.portrait)}" alt="Portrait of ${escapeHTML(b.fullName)}" />
        </div>
        <div>
          <h2 class="me-name">${escapeHTML(b.fullName)}</h2>
          <p class="me-meta">${escapeHTML(b.subtitle)}<br/>${escapeHTML(b.location)} • ${escapeHTML(b.bemReg)}</p>
          <p class="me-bio">${escapeHTML(b.bio)}</p>
          <div class="tag-row">${tagsHTML}</div>
        </div>
      </article>
    `;
  }

  function buildProjectsCard() {
    const cardsHTML = DATA.projects
      .map(
        (proj) => `
      <button class="project-card" type="button" data-project-id="${escapeHTML(proj.id)}" aria-label="View details for ${escapeHTML(proj.title)}">
        <img class="project-card-img" src="${escapeHTML(proj.image)}" alt="${escapeHTML(proj.title)} artwork" />
        <div class="project-card-scrim"></div>
        <div class="project-card-top">
          <span class="project-card-cat">${escapeHTML(proj.category)}</span>
          <h3 class="project-card-title">${escapeHTML(proj.title)}</h3>
        </div>
        <div class="project-card-footer">
          <span>${escapeHTML(proj.year)}</span>
          <span class="project-card-plus" aria-hidden="true">+</span>
        </div>
      </button>
    `
      )
      .join("");

    return `
      <section aria-label="Engineering Projects and Leadership">
        <div class="section-heading-row">
          <div>
            <h2 class="section-heading">Engineering Projects &amp; Work</h2>
            <p class="section-subhint">Click any card to explore experimental methods, hardware/AI stack, and impact.</p>
          </div>
          <div class="carousel-controls">
            <button class="carousel-arrow" type="button" data-carousel-dir="-1" aria-label="Scroll projects left">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
            </button>
            <button class="carousel-arrow" type="button" data-carousel-dir="1" aria-label="Scroll projects right">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
            </button>
          </div>
        </div>
        <div class="projects-track" id="projects-track">${cardsHTML}</div>
      </section>
    `;
  }

  function buildSkillsCard() {
    const groupsHTML = DATA.skills
      .map(
        (g) => `
      <div>
        <h3 class="skill-group-title">
          ${skillIconSVG(g.icon)}
          <span>${escapeHTML(g.category)}</span>
        </h3>
        <div class="skill-pills">
          ${g.items.map((item) => `<span class="skill-pill">${escapeHTML(item)}</span>`).join("")}
        </div>
      </div>
    `
      )
      .join("");

    return `
      <section class="skills-card" aria-label="Technical Skills">
        <h2 class="section-heading">Technical Skills &amp; Tools</h2>
        <div class="skills-groups">${groupsHTML}</div>
      </section>
    `;
  }

  function buildFunCard() {
    const f = DATA.fun;
    const listHTML = f.highlights
      .map((item) => `<li>${escapeHTML(item)}</li>`)
      .join("");
    return `
      <section class="fun-card" aria-label="Leadership and Highlights">
        <h2 class="section-heading">${escapeHTML(f.title)}</h2>
        <p class="section-subhint">${escapeHTML(f.subtitle)}</p>
        <div class="fun-grid">
          <button class="fun-photo-btn" type="button" data-lightbox-src="${escapeHTML(f.image)}" aria-label="Zoom highlight photo">
            <img class="fun-photo" src="${escapeHTML(f.image)}" alt="${escapeHTML(f.title)}" />
          </button>
          <div>
            <p class="me-bio" style="margin-bottom: 10px;">${escapeHTML(f.story)}</p>
            <ul class="fun-list">${listHTML}</ul>
          </div>
        </div>
      </section>
    `;
  }

  function buildContactCard() {
    const c = DATA.contact;
    const ref = c.reference;
    const socialsHTML = c.socials
      .map(
        (s) => `
      <a class="social-link-card" href="${escapeHTML(s.url)}" target="_blank" rel="noopener noreferrer">
        <div>
          <span class="social-name">${escapeHTML(s.name)}</span>
          <span class="social-handle">${escapeHTML(s.handle)}</span>
        </div>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M7 17 17 7"/><path d="M7 7h10v10"/>
        </svg>
      </a>
    `
      )
      .join("");

    return `
      <section class="contact-card" aria-label="Contact information">
        <div class="contact-top">
          <div>
            <h2 class="section-heading">Let's Connect</h2>
            <p class="section-subhint">${escapeHTML(c.location)} • ${escapeHTML(c.responseTime)}</p>
          </div>
          <span class="availability-tag">
            <span class="availability-dot"></span>
            ${escapeHTML(DATA.brand.availability)}
          </span>
        </div>

        <div class="email-copy-row">
          <div>
            <div class="email-address">${escapeHTML(c.email)}</div>
            <div style="font-size: 0.86rem; color: var(--ink-muted); margin-top: 2px;">Phone: ${escapeHTML(c.phone)}</div>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button class="copy-btn" type="button" data-copy-text="${escapeHTML(c.email)}" data-copy-label="Copy Email">
              <span>Copy Email</span>
            </button>
            <button class="btn-secondary" style="border-radius:9999px; padding:9px 14px; font-size:0.84rem;" type="button" data-copy-text="${escapeHTML(c.phone)}" data-copy-label="Copy Phone">
              <span>Copy Phone</span>
            </button>
          </div>
        </div>

        <div class="socials-grid">${socialsHTML}</div>

        <div class="timeline-item" style="margin-top: 16px;">
          <p class="modal-label" style="margin-bottom: 6px;">Academic Reference</p>
          <div class="timeline-role">${escapeHTML(ref.name)}</div>
          <div class="timeline-company">${escapeHTML(ref.title)} — ${escapeHTML(ref.institution)}</div>
          <p class="timeline-desc">${escapeHTML(ref.address)}</p>
        </div>
      </section>
    `;
  }

  function buildResumeCard() {
    const r = DATA.resume;
    const ref = DATA.contact.reference;

    const expHTML = r.experience
      .map(
        (e) => `
      <div class="timeline-item">
        <div class="timeline-top">
          <span class="timeline-role">${escapeHTML(e.role)}</span>
          <span class="timeline-period">${escapeHTML(e.period)}</span>
        </div>
        <div class="timeline-company">${escapeHTML(e.company)}</div>
        <p class="timeline-desc">${escapeHTML(e.details)}</p>
      </div>
    `
      )
      .join("");

    const leadHTML = r.leadership
      .map(
        (l) => `
      <div class="timeline-item">
        <div class="timeline-top">
          <span class="timeline-role">${escapeHTML(l.role)}</span>
          <span class="timeline-period">${escapeHTML(l.period)}</span>
        </div>
        <div class="timeline-company">${escapeHTML(l.organization)}</div>
        <p class="timeline-desc">${escapeHTML(l.details)}</p>
      </div>
    `
      )
      .join("");

    const eduHTML = r.education
      .map(
        (ed) => `
      <div class="timeline-item">
        <div class="timeline-top">
          <span class="timeline-role">${escapeHTML(ed.degree)}</span>
          <span class="timeline-period">${escapeHTML(ed.period)}</span>
        </div>
        <div class="timeline-company">${escapeHTML(ed.school)}</div>
      </div>
    `
      )
      .join("");

    const certsHTML = r.certifications
      .map((cert) => `<li>${escapeHTML(cert)}</li>`)
      .join("");

    const langsHTML = r.languages
      .map((lg) => `<span class="soft-tag">${escapeHTML(lg.name)} — ${escapeHTML(lg.level)}</span>`)
      .join("");

    return `
      <section class="resume-card" aria-label="Full CV, Experience, Education and Certifications">
        <div class="section-heading-row" style="margin-bottom: 10px;">
          <div>
            <h2 class="section-heading">CV, Experience &amp; Certifications</h2>
            <p class="section-subhint">${escapeHTML(r.summary)}</p>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <a class="copy-btn" href="${escapeHTML(DATA.brand.cvUrl)}" download="${escapeHTML(DATA.brand.cvFilename)}">Download CV (PDF)</a>
            <button class="btn-secondary" style="border-radius:9999px; padding:9px 14px; font-size:0.84rem; white-space:nowrap;" type="button" id="print-resume-btn">Print</button>
          </div>
        </div>

        <p class="modal-label" style="margin-top: 18px;">Professional &amp; Work Experience</p>
        <div class="timeline-list" style="margin-top: 8px;">${expHTML}</div>

        <p class="modal-label" style="margin-top: 22px;">Leadership &amp; Extracurricular</p>
        <div class="timeline-list" style="margin-top: 8px;">${leadHTML}</div>

        <p class="modal-label" style="margin-top: 22px;">Education</p>
        <div class="timeline-list" style="margin-top: 8px;">${eduHTML}</div>

        <p class="modal-label" style="margin-top: 22px;">Achievements &amp; Certifications</p>
        <div class="timeline-item" style="margin-top: 8px;">
          <ul class="modal-highlights" style="margin-bottom: 0;">${certsHTML}</ul>
        </div>

        <p class="modal-label" style="margin-top: 22px;">Languages</p>
        <div class="tag-row" style="margin-top: 8px;">${langsHTML}</div>

        <p class="modal-label" style="margin-top: 22px;">Academic Reference</p>
        <div class="timeline-item" style="margin-top: 8px;">
          <div class="timeline-role">${escapeHTML(ref.name)}</div>
          <div class="timeline-company">${escapeHTML(ref.title)} • ${escapeHTML(ref.institution)}</div>
          <p class="timeline-desc">${escapeHTML(ref.address)}</p>
        </div>
      </section>
    `;
  }

  /* ---------- Conversational AI Router (CV + GitHub Aware) ---------- */
  function resolveResponse(query, forcedSection = null) {
    const q = (query || "").toLowerCase().trim();
    const b = DATA.brand;

    let matchedProject = null;
    if (!forcedSection) {
      if (/(algae|desmodesmus|pineapple|biomass|harvest|research assistant|microalgae|render)/.test(q)) {
        matchedProject = DATA.projects.find((p) => p.id === "algae-ai-optimization");
      } else if (/(uv|microplastic|arduino|pms5003|mh-z19b|photodiode|fyp|final year|285|320)/.test(q)) {
        matchedProject = DATA.projects.find((p) => p.id === "uv-microplastic-sensor");
      } else if (/(bilik|gerakan|health|dengue|leaflet|chart\.js|dashboard)/.test(q)) {
        matchedProject = DATA.projects.find((p) => p.id === "bilik-gerakan-dashboard");
      } else if (/(dormbrew|flask|pos|inventory|ordering|cafe|kafe)/.test(q)) {
        matchedProject = DATA.projects.find((p) => p.id === "dormbrew-system");
      } else if (/(revlogi|ghs|propanol|dilution|c1v1|quotation|intern|puchong)/.test(q)) {
        matchedProject = DATA.projects.find((p) => p.id === "revlogi-chemical-ops");
      } else if (/(nasic|director|sustainability|planning department|leadership)/.test(q)) {
        matchedProject = DATA.projects.find((p) => p.id === "nasic-sustainability");
      }
    }

    let intent = forcedSection;
    if (!intent) {
      if (matchedProject) {
        intent = "project_detail";
      } else if (/(who are you|about you|yourself|bio|introduce|\bme\b|summary|profile)/.test(q)) {
        intent = "me";
      } else if (/(project|work|built|portfolio|experiment|sensor|model|github|repo|demo)/.test(q)) {
        intent = "projects";
      } else if (/(skill|stack|software|matlab|autocad|unisim|simulink|python|c\+\+|javascript|excel|tool|lab|instrument)/.test(q)) {
        intent = "skills";
      } else if (/(fun|hobby|mcdonald|mccafe|kota kinabalu|award|story|outside|best seller)/.test(q)) {
        intent = "fun";
      } else if (/(contact|email|phone|number|call|linkedin|reach|hire|reference|nurfatehah|advisor|mjiit|setapak)/.test(q)) {
        intent = "contact";
      } else if (/(resume|cv|pdf|download|experience|education|utm|utmkl|labuan|matriculation|cert|bem|g1271221a|osh|iadc|roustabout|centexs|muet|dean|language)/.test(q)) {
        intent = "resume";
      } else {
        intent = "general";
      }
    }

    if (intent === "me") {
      return {
        section: "me",
        cardHTML: buildMeCard(),
        proseBlocks: [
          `Hey! I'm <strong>${escapeHTML(b.fullName)}</strong> — a <strong>Bachelor of Chemical Process Engineering (Hons)</strong> graduate from <strong>MJIIT, UTMKL</strong> and a registered <strong>BEM Graduate Engineer (Chemical, Reg. G1271221A)</strong>.`,
          `I'm actively seeking a <strong>Graduate Chemical Engineer</strong> or <strong>Graduate Process Engineer</strong> role where I can apply my industrial GHS &amp; dilution experience, laboratory instrumentation skills, and Python/AI web dashboards.`,
        ],
        followups: [
          "Show me your Algae AI & GitHub projects",
          "Tell me about your UV Microplastic Sensor FYP",
          "Download CV & view BEM/OSH certs",
        ],
      };
    }

    if (intent === "projects") {
      return {
        section: "projects",
        cardHTML: buildProjectsCard(),
        proseBlocks: [
          `Here are all <strong>${DATA.projects.length} engineering, research, and GitHub software projects</strong> — scroll the carousel and click any card for live demos, GitHub repositories, and technical specs:`,
          `<ul>${DATA.projects.map((p) => `<li><strong>${escapeHTML(p.title)}</strong> — ${escapeHTML(p.shortDesc)}</li>`).join("")}</ul>`,
        ],
        followups: [
          "Tell me about Bilik Gerakan Dashboard",
          "How does DormBrew Café System work?",
          "Explain the Arduino UV sensor setup",
        ],
      };
    }

    if (intent === "project_detail" && matchedProject) {
      return {
        section: "projects",
        cardHTML: buildProjectsCard(),
        openProjectId: matchedProject.id,
        proseBlocks: [
          `<strong>${escapeHTML(matchedProject.title)}</strong> (${escapeHTML(matchedProject.year)}) — ${escapeHTML(matchedProject.description)}`,
          `<ul>${matchedProject.highlights.map((h) => `<li>${escapeHTML(h)}</li>`).join("")}</ul>`,
        ],
        followups: ["Show all technical skills", "View full CV & certifications", "How can I contact you?"],
      };
    }

    if (intent === "skills") {
      return {
        section: "skills",
        cardHTML: buildSkillsCard(),
        proseBlocks: [
          `My toolkit spans hands-on <strong>Chemical &amp; Process Engineering</strong> (solution dilutions via <code>C1V1 = C2V2</code>, GHS hazard compliance, process design), <strong>Laboratory Instrumentation</strong> (Arduino, UV-LED/photodiode, OD &amp; pH), engineering simulation (<strong>MATLAB, Simulink, AutoCAD, UniSim</strong>), and <strong>Python/ML predictive analytics</strong>.`,
        ],
        followups: [
          "Show your engineering projects",
          "View certifications (BEM, OSH, IADC)",
          "How can I reach you?",
        ],
      };
    }

    if (intent === "fun") {
      return {
        section: "fun",
        cardHTML: buildFunCard(),
        proseBlocks: [
          `Whether it's leading a national student sustainability challenge (<strong>NaSIC'24</strong>), earning <strong>Best Seller of McCafé</strong> and highest single-day sales in Kota Kinabalu, or completing <strong>OSH Coordinator</strong> and <strong>IADC / Roustabout</strong> safety qualifications—I bring full commitment to every team I join.`,
        ],
        followups: ["View full CV & certifications", "Explore engineering projects", "Let's connect"],
      };
    }

    if (intent === "contact") {
      return {
        section: "contact",
        cardHTML: buildContactCard(),
        proseBlocks: [
          `I'm based in <strong>Setapak, Kuala Lumpur</strong> and open to <strong>Graduate Chemical Engineer</strong> and <strong>Graduate Process Engineer</strong> opportunities. Copy my email (<strong>alongsyarif@gmail.com</strong>) or phone (<strong>011 74321619</strong>) above, or connect directly on LinkedIn!`,
        ],
        followups: ["View full CV & certifications", "Tell me about your Revlogi internship"],
      };
    }

    if (intent === "resume") {
      return {
        section: "resume",
        cardHTML: buildResumeCard(),
        proseBlocks: [
          `Above is my complete 2026 CV—including my <strong>UTMKL Research Assistant</strong> work, <strong>Revlogi Materials Solutions</strong> industrial internship, <strong>NaSIC'23 &amp; '24</strong> leadership, education at <strong>UTMKL</strong> and <strong>Kolej Matrikulasi Labuan</strong>, all 6 certifications (including <strong>BEM G1271221A</strong>, <strong>OSH Coordinator</strong>, <strong>Roustabout</strong>, and <strong>IADC</strong>), and my academic reference at <strong>MJIIT</strong>.`,
        ],
        followups: ["How can I contact you?", "Show your engineering projects", "Show your technical skills"],
      };
    }

    return {
      section: null,
      cardHTML: "",
      proseBlocks: [
        `Thanks for asking: <em>"${escapeHTML(query)}"</em>! I'm <strong>${escapeHTML(b.fullName)}</strong>'s interactive portfolio assistant.`,
        `You can ask me specifically about my <strong>Arduino UV Microplastic Sensor FYP</strong>, <strong>AI-Based Algae Biomass Optimization</strong>, <strong>Revlogi GHS &amp; dilution internship</strong>, <strong>BEM / OSH / IADC certifications</strong>, or tap any quick section below.`,
      ],
      followups: [
        "Tell me about your Final Year Project",
        "Show your algae AI research",
        "View certifications & BEM registration",
        "How can I contact you?",
      ],
    };
  }

  /* ---------- Streaming Word-by-Word Prose Renderer ---------- */
  function streamProse(container, htmlBlocks, followups, onDone) {
    clearInterval(currentStreamTimer);
    const fullHTML = htmlBlocks.map((b) => (b.startsWith("<ul") ? b : `<p>${b}</p>`)).join("");
    const tokens = fullHTML.match(/(<[^>]+>|[^<\s]+\s*)/g) || [];
    let idx = 0;
    let acc = "";

    currentStreamTimer = setInterval(() => {
      const step = Math.min(idx + 3, tokens.length);
      for (; idx < step; idx++) {
        acc += tokens[idx];
      }
      container.innerHTML = acc;

      if (idx >= tokens.length) {
        clearInterval(currentStreamTimer);
        if (followups && followups.length) {
          const row = document.createElement("div");
          row.className = "followups-row";
          followups.forEach((text) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "followup-chip";
            btn.textContent = text;
            btn.addEventListener("click", () => askQuestion(text));
            row.appendChild(btn);
          });
          container.appendChild(row);
        }
        if (onDone) onDone();
      }
    }, 22);
  }

  /* ---------- Navigation & Question Flow ---------- */
  const SECTION_PROMPTS = {
    me: "Who are you? Tell me about your engineering background.",
    projects: "Show me your engineering projects and research work.",
    skills: "What are your chemical engineering, lab, and software skills?",
    fun: "Tell me about your leadership, awards, and highlights.",
    contact: "How can I contact you or reach your academic reference?",
    resume: "Show me your full CV, work experience, education, and certifications.",
  };

  function setActiveDockButton(sectionKey) {
    activeSection = sectionKey;
    document.querySelectorAll(".dock-quick-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.section === sectionKey);
    });
  }

  function enterChatMode() {
    if (!els.body.classList.contains("is-chat")) {
      els.body.classList.add("is-chat");
      if (fluid) fluid.burst();
    }
  }

  function returnToHome() {
    clearInterval(currentStreamTimer);
    els.body.classList.remove("is-chat");
    els.chatHeader.classList.remove("is-thinking");
    els.chatMain.innerHTML = "";
    setActiveDockButton(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (fluid) fluid.burst();
  }

  function askQuestion(rawQuery, forcedSection = null) {
    const query = (rawQuery || SECTION_PROMPTS[forcedSection] || "").trim();
    if (!query) return;

    enterChatMode();
    clearInterval(currentStreamTimer);
    window.scrollTo({ top: 0, behavior: "smooth" });

    els.activeQueryPill.textContent = query;
    els.chatHeader.classList.add("is-thinking");

    els.chatMain.innerHTML = `
      <div class="chat-turn" style="display:flex; justify-content:center; padding-top: 38px;">
        <div class="thinking-dots" aria-label="Thinking">
          <span></span><span></span><span></span>
        </div>
      </div>
    `;

    const response = resolveResponse(query, forcedSection);
    setActiveDockButton(response.section);

    setTimeout(() => {
      els.chatHeader.classList.remove("is-thinking");

      const turn = document.createElement("div");
      turn.className = "chat-turn";

      turn.innerHTML = `
        <div class="turn-user-bubble-wrap">
          <span class="turn-user-bubble">${escapeHTML(query)}</span>
        </div>
        ${response.cardHTML}
        <div class="ai-prose" id="current-ai-prose"></div>
      `;

      els.chatMain.innerHTML = "";
      els.chatMain.appendChild(turn);
      bindDynamicCardEvents(turn);

      const proseEl = turn.querySelector("#current-ai-prose");
      streamProse(proseEl, response.proseBlocks, response.followups);

      if (response.openProjectId) {
        setTimeout(() => openProjectModal(response.openProjectId), 350);
      }
    }, 420);
  }

  function bindDynamicCardEvents(root) {
    root.querySelectorAll("[data-project-id]").forEach((btn) => {
      btn.addEventListener("click", () => openProjectModal(btn.dataset.projectId));
    });

    const track = root.querySelector("#projects-track");
    if (track) {
      root.querySelectorAll("[data-carousel-dir]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const dir = Number(btn.dataset.carouselDir || 1);
          track.scrollBy({ left: dir * 265, behavior: "smooth" });
        });
      });
    }

    root.querySelectorAll("[data-lightbox-src]").forEach((btn) => {
      btn.addEventListener("click", () => {
        els.lightboxImg.src = btn.dataset.lightboxSrc;
        els.lightboxBackdrop.classList.add("open");
        els.lightboxBackdrop.setAttribute("aria-hidden", "false");
      });
    });

    root.querySelectorAll("[data-copy-text]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const val = btn.dataset.copyText;
        const origLabel = btn.dataset.copyLabel || "Copy";
        try {
          await navigator.clipboard.writeText(val);
        } catch {}
        const span = btn.querySelector("span");
        if (span) span.textContent = "Copied!";
        showToast(`Copied ${val}`);
        setTimeout(() => {
          if (span) span.textContent = origLabel;
        }, 1800);
      });
    });

    const printBtn = root.querySelector("#print-resume-btn");
    if (printBtn) {
      printBtn.addEventListener("click", () => window.print());
    }
  }

  function openProjectModal(projectId) {
    const p = DATA.projects.find((item) => item.id === projectId);
    if (!p) return;

    const techHTML = p.technologies
      .map((t) => `<span class="skill-pill">${escapeHTML(t)}</span>`)
      .join("");
    const highlightsHTML = p.highlights
      .map((h) => `<li>${escapeHTML(h)}</li>`)
      .join("");
    const linksHTML = (p.links || [])
      .map(
        (l) => `
      <a class="modal-link-pill" href="${escapeHTML(l.url)}" target="_blank" rel="noopener noreferrer">
        <span>${escapeHTML(l.label)}</span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>
      </a>
    `
      )
      .join("");

    const galleryItems = (p.gallery || [])
      .map((item) => (typeof item === "string" ? { src: item, caption: "" } : item))
      .filter((item) => item && item.src);

    const galleryHTML = galleryItems.length
      ? `
        <div class="modal-gallery-section">
          <p class="modal-label">Project Gallery (${galleryItems.length})</p>
          <div class="modal-gallery-grid">
            ${galleryItems
              .map(
                (g, i) => `
              <button class="modal-gallery-item" type="button" data-modal-zoom="${escapeHTML(g.src)}" aria-label="Zoom project photo ${i + 1}">
                <img src="${escapeHTML(g.src)}" alt="${escapeHTML(g.caption || p.title + ' photo ' + (i + 1))}" />
                ${g.caption ? `<div class="modal-gallery-caption">${escapeHTML(g.caption)}</div>` : ""}
              </button>
            `
              )
              .join("")}
          </div>
        </div>
      `
      : "";

    els.projectModalContent.innerHTML = `
      <button id="project-modal-close" class="modal-close-btn" type="button" aria-label="Close project details">✕</button>
      <span class="modal-category">${escapeHTML(p.category)}</span>
      <h2 class="modal-title">${escapeHTML(p.title)}</h2>
      <div class="modal-soft-box">
        <div class="modal-year">${escapeHTML(p.year)}</div>
        <p class="modal-desc">${escapeHTML(p.description)}</p>
        <p class="modal-label">Key Contributions &amp; Findings</p>
        <ul class="modal-highlights">${highlightsHTML}</ul>
        <p class="modal-label">Tools &amp; Methods</p>
        <div class="skill-pills">${techHTML}</div>
      </div>
      <div class="modal-links">${linksHTML}</div>
      <img class="modal-hero-img" data-modal-zoom="${escapeHTML(p.image)}" src="${escapeHTML(p.image)}" alt="${escapeHTML(p.title)} showcase" />
      ${galleryHTML}
    `;

    els.projectModalBackdrop.classList.add("open");
    els.projectModalBackdrop.setAttribute("aria-hidden", "false");
    document.getElementById("project-modal-close").addEventListener("click", closeAllModals);
    els.projectModalContent.querySelectorAll("[data-modal-zoom]").forEach((el) => {
      el.addEventListener("click", () => {
        els.lightboxImg.src = el.dataset.modalZoom;
        els.lightboxBackdrop.classList.add("open");
        els.lightboxBackdrop.setAttribute("aria-hidden", "false");
      });
    });
  }

  function closeAllModals() {
    [els.projectModalBackdrop, els.lightboxBackdrop, els.infoModalBackdrop].forEach((m) => {
      m.classList.remove("open");
      m.setAttribute("aria-hidden", "true");
    });
  }

  async function loadLivePortfolioData() {
    // Support instant owner preview from Admin Studio (?preview=draft)
    const params = new URLSearchParams(window.location.search);
    if (params.get("preview") === "draft") {
      try {
        const draft = localStorage.getItem("syarif_portfolio_admin_draft");
        if (draft) {
          DATA = JSON.parse(draft);
          syncBrandUI();
          showToast("Previewing Admin draft (not yet published)");
          return;
        }
      } catch {}
    }

    // Fetch live portfolio-data.json published by Owner Admin Studio / Sveltia CMS
    try {
      const res = await fetch("portfolio-data.json?t=" + Date.now(), { cache: "no-store" });
      if (res.ok) {
        const json = await res.json();
        if (json && json.brand) {
          DATA = json;
          syncBrandUI();
        }
      }
    } catch {
      // Fallback gracefully to portfolio-data.js when opened directly via file://
    }
  }

  function initAvatarParallax() {
    window.addEventListener(
      "pointermove",
      (e) => {
        if (els.body.classList.contains("is-chat")) return;
        const rx = (e.clientX / window.innerWidth - 0.5) * 14;
        const ry = (e.clientY / window.innerHeight - 0.5) * 10;
        els.heroAvatarStage.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      },
      { passive: true }
    );
  }

  function init() {
    syncBrandUI();
    if (els.topCvDownload && DATA.brand.cvUrl) {
      els.topCvDownload.href = DATA.brand.cvUrl;
      els.topCvDownload.download = DATA.brand.cvFilename || "CV.pdf";
    }
    if (els.statusPillText && DATA.brand.availability) {
      els.statusPillText.textContent = DATA.brand.availability;
    }
    loadLivePortfolioData().then(() => {
      if (els.topCvDownload && DATA.brand.cvUrl) {
        els.topCvDownload.href = DATA.brand.cvUrl;
        els.topCvDownload.download = DATA.brand.cvFilename || "CV.pdf";
      }
      if (els.statusPillText && DATA.brand.availability) {
        els.statusPillText.textContent = DATA.brand.availability;
      }
    });

    if (window.FluidBackground) {
      fluid = new window.FluidBackground(els.fluidCanvas);
    }
    initAvatarParallax();

    els.heroForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const q = els.heroInput.value.trim();
      if (!q) return;
      els.heroInput.value = "";
      askQuestion(q);
    });

    els.dockForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const q = els.dockInput.value.trim();
      if (!q) return;
      els.dockInput.value = "";
      askQuestion(q);
    });

    document.querySelectorAll("[data-section]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const sec = btn.dataset.section;
        askQuestion(SECTION_PROMPTS[sec], sec);
      });
    });

    els.heroAvatarStage.addEventListener("click", () => askQuestion(SECTION_PROMPTS.me, "me"));
    els.heroAvatarStage.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        askQuestion(SECTION_PROMPTS.me, "me");
      }
    });
    els.chatAvatarBtn.addEventListener("click", returnToHome);
    els.homeReturnBtn.addEventListener("click", returnToHome);
    els.brandMarkBtn.addEventListener("click", () => {
      if (fluid) fluid.burst();
    });

    els.quickToggleBtn.addEventListener("click", () => {
      quickQuestionsVisible = !quickQuestionsVisible;
      els.dockQuickRow.classList.toggle("collapsed", !quickQuestionsVisible);
      els.quickToggleBtn.setAttribute("aria-expanded", String(quickQuestionsVisible));
      els.quickToggleLabel.textContent = quickQuestionsVisible
        ? "Hide quick questions"
        : "Show quick questions";
      els.quickToggleChevron.style.transform = quickQuestionsVisible
        ? "rotate(0deg)"
        : "rotate(180deg)";
    });

    els.infoTrigger.addEventListener("click", () => {
      els.infoModalBackdrop.classList.add("open");
      els.infoModalBackdrop.setAttribute("aria-hidden", "false");
    });
    els.infoModalClose.addEventListener("click", closeAllModals);

    [els.projectModalBackdrop, els.lightboxBackdrop, els.infoModalBackdrop].forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) closeAllModals();
      });
    });

    els.floatingMoodBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      els.fluidPopover.classList.toggle("open");
      if (fluid) fluid.burst();
    });

    document.querySelectorAll("[data-fluid-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.dataset.fluidMode;
        document
          .querySelectorAll("[data-fluid-mode]")
          .forEach((b) => b.classList.toggle("active", b === btn));
        if (fluid) fluid.setMode(mode);
        els.fluidPopover.classList.remove("open");
      });
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".floating-mood-wrap")) {
        els.fluidPopover.classList.remove("open");
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeAllModals();
        els.fluidPopover.classList.remove("open");
      } else if (
        e.key === "/" &&
        document.activeElement.tagName !== "INPUT" &&
        document.activeElement.tagName !== "TEXTAREA"
      ) {
        e.preventDefault();
        if (els.body.classList.contains("is-chat")) {
          els.dockInput.focus();
        } else {
          els.heroInput.focus();
        }
      }
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
