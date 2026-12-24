document.addEventListener("DOMContentLoaded", () => {
  const html = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");
  const workspace = document.getElementById("workspace");
  const caseStage = document.getElementById("case-stage");
  const caseBrand = document.getElementById("case-brand");
  const caseTabs = document.getElementById("case-tabs");
  const caseContent = document.getElementById("case-content");
  const backToPoolBtn = document.getElementById("back-to-pool");
  const homeBtn = document.getElementById("home-btn");
  const poolObjects = document.getElementById("pool-objects");
  const poolFrame = document.getElementById("pool-frame");
  const bemPill = document.getElementById("bem-pill");

  const ICONS = {
    target: `<svg viewBox="0 0 80 80" fill="none" aria-hidden="true"><circle cx="40" cy="40" r="22" stroke="#10B981" stroke-width="4"/><circle cx="40" cy="40" r="10" stroke="#34D399" stroke-width="3"/><line x1="40" y1="10" x2="40" y2="24" stroke="#10B981" stroke-width="3.5" stroke-linecap="round"/><line x1="40" y1="56" x2="40" y2="70" stroke="#10B981" stroke-width="3.5" stroke-linecap="round"/><line x1="10" y1="40" x2="24" y2="40" stroke="#10B981" stroke-width="3.5" stroke-linecap="round"/><line x1="56" y1="40" x2="70" y2="40" stroke="#10B981" stroke-width="3.5" stroke-linecap="round"/><circle cx="40" cy="40" r="3" fill="#ECFDF5"/></svg>`,
    chart: `<svg viewBox="0 0 80 80" fill="none" aria-hidden="true"><rect x="16" y="22" width="48" height="40" rx="12" fill="#0F172A"/><rect x="22" y="28" width="36" height="22" rx="6" fill="#022C22"/><path d="M27 43L35 36L42 40L52 31" stroke="#10B981" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="52" cy="31" r="3" fill="#34D399"/><rect x="30" y="54" width="20" height="4" rx="2" fill="#38BDF8"/></svg>`,
    vortex: `<svg viewBox="0 0 80 80" fill="none" aria-hidden="true"><circle cx="40" cy="40" r="24" stroke="#2DD4BF" stroke-width="3" stroke-dasharray="6 4"/><circle cx="40" cy="40" r="16" stroke="#10B981" stroke-width="3.5" stroke-dasharray="10 5"/><circle cx="40" cy="40" r="8" fill="#059669"/><circle cx="37" cy="37" r="2.5" fill="#A7F3D0"/></svg>`,
    coffee: `<svg viewBox="0 0 80 80" fill="none" aria-hidden="true"><path d="M24 30H52V52C52 58.6 46.6 64 40 64H36C29.4 64 24 58.6 24 52V30Z" fill="#78350F"/><path d="M52 35H58C61.3 35 64 37.7 64 41V46C64 49.3 61.3 52 58 52H52" stroke="#F59E0B" stroke-width="4.5" stroke-linecap="round"/><path d="M31 21C31 17 34 16 34 13" stroke="#FDE68A" stroke-width="3" stroke-linecap="round"/><path d="M43 21C43 17 46 16 46 13" stroke="#FDE68A" stroke-width="3" stroke-linecap="round"/><ellipse cx="38" cy="30" rx="14" ry="4" fill="#D97706"/></svg>`,
    star: `<svg viewBox="0 0 80 80" fill="none" aria-hidden="true"><path d="M40 14L47.5 29.5L64.5 32L52.2 44L55.1 61L40 53L24.9 61L27.8 44L15.5 32L32.5 29.5L40 14Z" stroke="#34D399" stroke-width="3.5" fill="rgba(16,185,129,0.2)"/></svg>`
  };

  // --- Background Music Controls (Play / Stop / Volume) ---
  const musicPlayBtn = document.getElementById("music-play");
  const musicStopBtn = document.getElementById("music-stop");
  const musicVol = document.getElementById("music-vol");
  const bgMusic = document.getElementById("bg-music");

  if (bgMusic && musicPlayBtn && musicStopBtn) {
    const savedVol = localStorage.getItem("portfolio-music-vol");
    const initVol = savedVol !== null ? parseFloat(savedVol) : 0.25;
    bgMusic.volume = Number.isFinite(initVol) ? initVol : 0.25;
    if (musicVol) musicVol.value = String(bgMusic.volume);

    musicVol?.addEventListener("input", () => {
      const vol = Math.min(Math.max(parseFloat(musicVol.value), 0), 1);
      bgMusic.volume = vol;
      localStorage.setItem("portfolio-music-vol", String(vol));
    });

    musicPlayBtn.addEventListener("click", async () => {
      try {
        await bgMusic.play();
        musicPlayBtn.textContent = "♪ PLAYING";
        musicPlayBtn.classList.add("is-playing");
        musicStopBtn.disabled = false;
      } catch {
        musicPlayBtn.textContent = "▶ NO MP3";
      }
    });

    musicStopBtn.addEventListener("click", () => {
      bgMusic.pause();
      bgMusic.currentTime = 0;
      musicPlayBtn.textContent = "▶ PLAY";
      musicPlayBtn.classList.remove("is-playing");
      musicStopBtn.disabled = true;
    });
  }

  // --- State Driven by site.json ---
  let CASES = {};
  let JOBS = [];
  let floorHeadline = "Hi, I'm Syarif.";
  let floorSub1 = "Chemical Process Engineering";
  let floorSub2 = "& AI Bioprocess Optimization.";
  let waterVisitorNote = "MJIIT · UTM KUALA LUMPUR";

  let dockResizeTimer = null;
  let syncPoolSize = () => {};

  const schedulePoolSync = () => {
    clearTimeout(dockResizeTimer);
    dockResizeTimer = setTimeout(() => syncPoolSize(), 580);
  };

  const renderCaseTab = (caseKey, tabIdx = 0) => {
    const data = CASES[caseKey];
    if (!data) return;
    const tab = data.tabs[tabIdx] || data.tabs[0];

    caseBrand.textContent = data.brand;
    caseTabs.innerHTML = data.tabs
      .map((t, idx) => `<button type="button" class="case-tab ${idx === tabIdx ? "active" : ""}" data-tab-idx="${idx}">${t.label}</button>`)
      .join("");

    caseContent.innerHTML = `
      <span class="case-kicker mono">${tab.kicker || ""}</span>
      <h1 class="case-title">${tab.title || ""}</h1>
      ${tab.desc ? `<p class="case-desc">${tab.desc}</p>` : ""}
      ${
        Array.isArray(tab.bullets) && tab.bullets.length
          ? `<ul class="case-list">${tab.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>`
          : ""
      }
      ${
        Array.isArray(tab.metrics) && tab.metrics.length
          ? `<div class="case-metrics">${tab.metrics
              .map((m) => `<div class="case-metric-box mono"><span>${m.label}</span><strong>${m.value}</strong></div>`)
              .join("")}</div>`
          : ""
      }
      ${
        Array.isArray(tab.links) && tab.links.length
          ? `<div class="case-actions">${tab.links
              .map(
                (l) =>
                  `<a href="${l.url}" ${l.url.startsWith("http") ? 'target="_blank" rel="noopener noreferrer"' : ""} class="${
                    l.primary ? "btn-link" : "btn-outline"
                  }">${l.label}</a>`
              )
              .join("")}</div>`
          : ""
      }
    `;

    caseTabs.querySelectorAll(".case-tab").forEach((btn) => {
      btn.addEventListener("click", () => renderCaseTab(caseKey, Number(btn.dataset.tabIdx)));
    });
  };

  const aboutPeek = document.getElementById("about-peek");
  const waterMsgBar = document.getElementById("water-message-bar");
  const waterMsgInput = document.getElementById("water-message-input");

  const openCaseStudy = (key) => {
    if (!CASES[key]) return;
    workspace.classList.add("case-active");
    caseStage.setAttribute("aria-hidden", "false");
    aboutPeek?.classList.remove("visible");
    waterMsgBar?.classList.remove("open");
    document.querySelectorAll(".pool-item").forEach((el) => {
      el.classList.toggle("active-dock", el.dataset.item === key);
    });
    renderCaseTab(key, 0);
    schedulePoolSync();
  };

  const closeCaseStudy = () => {
    workspace.classList.remove("case-active");
    caseStage.setAttribute("aria-hidden", "true");
    document.querySelectorAll(".pool-item").forEach((el) => el.classList.remove("active-dock"));
    schedulePoolSync();
  };

  backToPoolBtn?.addEventListener("click", closeCaseStudy);
  homeBtn?.addEventListener("click", closeCaseStudy);

  const aboutBtn = document.querySelector('.pool-item[data-item="about"]');
  const sayHiBtn = document.querySelector('.pool-item[data-item="sayhi"]');

  aboutBtn?.addEventListener("mouseenter", () => aboutPeek?.classList.add("visible"));
  aboutBtn?.addEventListener("mouseleave", () => aboutPeek?.classList.remove("visible"));
  aboutBtn?.addEventListener("click", () => openCaseStudy("about"));

  sayHiBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = waterMsgBar.classList.toggle("open");
    waterMsgBar.setAttribute("aria-hidden", String(!isOpen));
    if (isOpen) waterMsgInput?.focus();
  });

  // --- All Jobs Drawer ---
  const jobsBtn = document.getElementById("jobs-btn");
  const jobsDrawer = document.getElementById("jobs-drawer");
  const jobsClose = document.getElementById("jobs-close");
  const jobsList = document.getElementById("jobs-list");
  const jobsCount = document.getElementById("jobs-count");
  const jobsSearch = document.getElementById("jobs-search");

  const renderJobs = (q = "") => {
    const term = q.trim().toLowerCase();
    const filtered = JOBS.filter((j) => `${j.title} ${j.role} ${j.date} ${j.status}`.toLowerCase().includes(term));
    if (jobsCount) jobsCount.textContent = String(JOBS.length);
    if (!jobsList) return;
    jobsList.innerHTML = filtered
      .map((j) => {
        const key = String(j.status || "live").toLowerCase();
        const isInternal = j.url && j.url.startsWith("#");
        return `
          <li class="job-card">
            <div class="job-card-top">
              <strong>${j.title}</strong>
              <span class="status-pill" data-status="${key}">${j.status || "LIVE"}</span>
            </div>
            <div>${j.role || ""} · ${j.date || ""}</div>
            ${
              j.url
                ? `<a href="${j.url}" ${isInternal ? `data-open-case="${j.url.slice(1)}"` : 'target="_blank" rel="noopener noreferrer"'}>Open →</a>`
                : ""
            }
          </li>
        `;
      })
      .join("");

    jobsList.querySelectorAll("[data-open-case]").forEach((a) => {
      a.addEventListener("click", (e) => {
        e.preventDefault();
        jobsDrawer.classList.remove("open");
        openCaseStudy(a.dataset.openCase);
      });
    });
  };

  jobsBtn?.addEventListener("click", () => jobsDrawer.classList.toggle("open"));
  jobsClose?.addEventListener("click", () => jobsDrawer.classList.remove("open"));
  jobsSearch?.addEventListener("input", (e) => renderJobs(e.target.value));

  const positionDynamicButtons = () => {
    const btns = Array.from(poolObjects.querySelectorAll(".pool-item.dynamic-btn"));
    const isMobile = window.innerWidth <= 820;
    const count = btns.length;
    if (!count) return;

    btns.forEach((btn, idx) => {
      if (isMobile) {
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const rows = Math.ceil(count / 2);
        const x = col === 0 ? "28%" : "72%";
        const y = rows === 1 ? "74%" : `${61 + row * (24 / Math.max(rows - 1, 1))}%`;
        btn.style.setProperty("--x", x);
        btn.style.setProperty("--y", y);
      } else {
        const start = count <= 4 ? 26 : 16;
        const end = count <= 4 ? 86 : 88;
        const x = count === 1 ? 50 : start + (idx * (end - start)) / (count - 1);
        btn.style.setProperty("--x", `${x.toFixed(1)}%`);
        btn.style.setProperty("--y", "77%");
      }
    });
  };

  const applySiteData = (cfg) => {
    const p = cfg.profile || {};

    if (bemPill && p.bem) bemPill.textContent = p.bem;
    if (bgMusic && cfg.audio?.src) bgMusic.src = cfg.audio.src;
    if (p.floorHeadline) floorHeadline = p.floorHeadline;
    if (p.floorSub1) floorSub1 = p.floorSub1;
    if (p.floorSub2) floorSub2 = p.floorSub2;
    if (p.floorNote) waterVisitorNote = p.floorNote;

    CASES = {
      about: {
        brand: "WHO I AM",
        tabs: [
          {
            id: "bio",
            label: "PROFILE",
            kicker: p.bem || "REGISTERED GRADUATE ENGINEER",
            title: p.name || "Syarif Osa Reshky Bin Resmin",
            desc: p.summary || "",
            metrics: [
              { label: "Location", value: p.location || "Kuala Lumpur" },
              { label: "Contact", value: `${p.email || ""} · ${p.phone || ""}` },
              { label: "Languages", value: p.languages || "Malay & English" }
            ],
            links: [
              ...(p.linkedin ? [{ label: "LinkedIn", url: p.linkedin, primary: true }] : []),
              ...(p.github ? [{ label: "GitHub", url: p.github, primary: false }] : []),
              ...(p.email ? [{ label: "Email Me", url: `mailto:${p.email}`, primary: false }] : [])
            ]
          },
          {
            id: "skills",
            label: "TECH STACK",
            kicker: "TECHNICAL SKILLS",
            title: "Engineering, Lab & Digital Tools",
            desc: p.education || "",
            metrics: (cfg.skills || []).map((s) => ({ label: s.category, value: s.items })),
            links: []
          },
          {
            id: "certs",
            label: "ACHIEVEMENTS",
            kicker: "CERTIFICATIONS, AWARDS & REFEREE",
            title: "Credentials & Academic Reference",
            desc: p.reference ? `Reference: ${p.reference}` : "",
            bullets: cfg.achievements || [],
            metrics: [],
            links: []
          }
        ]
      }
    };

    poolObjects.querySelectorAll(".pool-item.dynamic-btn").forEach((n) => n.remove());
    (cfg.buttons || []).forEach((b, idx) => {
      const id = b.id || `btn_${idx}`;
      CASES[id] = {
        brand: (b.label || "PROJECT").toUpperCase(),
        tabs: [
          {
            id: "overview",
            label: "OVERVIEW",
            kicker: b.kicker || "PORTFOLIO",
            title: b.title || b.label,
            desc: b.desc || "",
            bullets: Array.isArray(b.highlights) ? b.highlights : [],
            metrics: [],
            links: b.url ? [{ label: b.urlLabel || "Open Link →", url: b.url, primary: true }] : []
          }
        ]
      };

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pool-item item-app dynamic-btn";
      btn.dataset.item = id;
      btn.style.setProperty("--delay", `${(idx * 0.35).toFixed(2)}s`);
      const iconMarkup = ICONS[b.icon] || `<span class="mono">${(b.label || "PR").slice(0, 2).toUpperCase()}</span>`;
      btn.innerHTML = `<div class="app-tile tile-${b.theme || "dark"}">${iconMarkup}</div><span class="item-label">${b.label}</span>`;

      btn.addEventListener("click", () => {
        if (b.action === "link" && b.url) {
          window.open(b.url, "_blank", "noopener,noreferrer");
        } else {
          openCaseStudy(id);
        }
      });
      poolObjects.appendChild(btn);
    });

    positionDynamicButtons();
    JOBS = Array.isArray(cfg.jobs) ? [...cfg.jobs] : [];
    renderJobs(jobsSearch?.value || "");
    syncPoolSize();
  };

  // --- Three.js GPGPU Water Pool ---
  const canvas = document.getElementById("gl");
  if (!canvas || !window.THREE) return;

  const SIM_SIZE = 128;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });

  const rtType = renderer.capabilities.isWebGL2 ? THREE.HalfFloatType : THREE.UnsignedByteType;
  const rtOpts = { type: rtType, format: THREE.RGBAFormat, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false, stencilBuffer: false };
  let rtRead = new THREE.WebGLRenderTarget(SIM_SIZE, SIM_SIZE, rtOpts);
  let rtWrite = new THREE.WebGLRenderTarget(SIM_SIZE, SIM_SIZE, rtOpts);

  const floorCanvas = document.createElement("canvas");
  const fctx = floorCanvas.getContext("2d");
  const floorTexture = new THREE.CanvasTexture(floorCanvas);
  floorTexture.minFilter = THREE.LinearFilter;

  const drawFloorText = () => {
    const w = Math.max(poolFrame.clientWidth, 320);
    const h = Math.max(poolFrame.clientHeight, 320);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    floorCanvas.width = Math.round(w * dpr);
    floorCanvas.height = Math.round(h * dpr);

    const cw = floorCanvas.width;
    const ch = floorCanvas.height;
    const isPortrait = ch > cw;

    const dark = html.getAttribute("data-theme") === "dark";
    const grad = fctx.createLinearGradient(0, 0, 0, ch);
    if (dark) {
      grad.addColorStop(0, "#0b3b4e");
      grad.addColorStop(0.5, "#15637d");
      grad.addColorStop(1, "#0d4a5e");
    } else {
      grad.addColorStop(0, "#67e8f9");
      grad.addColorStop(0.5, "#a5f3fc");
      grad.addColorStop(1, "#5eead4");
    }
    fctx.fillStyle = grad;
    fctx.fillRect(0, 0, cw, ch);

    const centerX = cw * 0.5;
    const baseY = isPortrait ? ch * 0.39 : ch * 0.48;
    const titleSize = Math.round(Math.min(cw * (isPortrait ? 0.082 : 0.054), 84));
    const subSize = Math.round(Math.min(cw * (isPortrait ? 0.034 : 0.023), 34));
    const noteSize = Math.round(Math.min(cw * (isPortrait ? 0.04 : 0.03), 44));

    fctx.fillStyle = dark ? "rgba(6, 24, 34, 0.36)" : "rgba(15, 118, 110, 0.18)";
    fctx.font = `700 ${noteSize}px 'Inter', sans-serif`;
    fctx.textAlign = "center";
    fctx.fillText(waterVisitorNote, centerX, baseY - titleSize * 1.45);

    fctx.fillStyle = dark ? "#082f3d" : "#0f766e";
    fctx.font = `700 ${titleSize}px 'Silkscreen', monospace`;
    fctx.fillText(floorHeadline, centerX, baseY);

    fctx.fillStyle = dark ? "#072834" : "#115e59";
    fctx.font = `700 ${subSize}px 'Silkscreen', monospace`;
    fctx.fillText(floorSub1, centerX, baseY + titleSize * 0.85);
    fctx.fillText(floorSub2, centerX, baseY + titleSize * 0.85 + subSize * 1.45);

    floorTexture.needsUpdate = true;
  };

  syncPoolSize = () => {
    const w = Math.max(poolFrame.clientWidth, 1);
    const h = Math.max(poolFrame.clientHeight, 1);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h, false);
    drawFloorText();
    positionDynamicButtons();
  };

  const simScene = new THREE.Scene();
  const simCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const simUniforms = {
    uState: { value: rtRead.texture },
    uTexel: { value: new THREE.Vector2(1 / SIM_SIZE, 1 / SIM_SIZE) },
    uDrop: { value: new THREE.Vector2(-10, -10) },
    uDropStrength: { value: 0.0 }
  };

  const simMat = new THREE.ShaderMaterial({
    uniforms: simUniforms,
    vertexShader: `void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }`,
    fragmentShader: `
      precision highp float;
      uniform sampler2D uState;
      uniform vec2 uTexel;
      uniform vec2 uDrop;
      uniform float uDropStrength;
      void main(){
        vec2 uv = gl_FragCoord.xy * uTexel;
        vec4 d = texture2D(uState, uv);
        float h = d.r;
        float v = d.g;
        float n = texture2D(uState, uv + vec2(0.0, uTexel.y)).r;
        float s = texture2D(uState, uv - vec2(0.0, uTexel.y)).r;
        float e = texture2D(uState, uv + vec2(uTexel.x, 0.0)).r;
        float w = texture2D(uState, uv - vec2(uTexel.x, 0.0)).r;
        v += (0.25 * (n + s + e + w) - h) * 0.42;
        v *= 0.968;
        h += v;
        if (uDropStrength > 0.0001) {
          float dist = length(uv - uDrop);
          h += exp(-dist * dist * 280.0) * uDropStrength;
        }
        gl_FragColor = vec4(h, v, 0.0, 1.0);
      }
    `
  });
  simScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), simMat));

  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const waterUniforms = {
    uHeightMap: { value: rtRead.texture },
    uFloorTex: { value: floorTexture },
    uTime: { value: 0 }
  };

  const waterMat = new THREE.ShaderMaterial({
    uniforms: waterUniforms,
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,
    fragmentShader: `
      precision highp float;
      uniform sampler2D uHeightMap;
      uniform sampler2D uFloorTex;
      uniform float uTime;
      varying vec2 vUv;

      float causticPattern(vec2 uv, float t) {
        vec2 p = uv * 7.5;
        float c1 = sin(p.x * 1.4 + t * 0.9 + sin(p.y * 1.3 - t * 0.7));
        float c2 = cos(p.y * 1.5 - t * 0.8 + cos(p.x * 1.2 + t * 0.6));
        return 1.0 - smoothstep(0.0, 0.14, abs(c1 + c2));
      }

      void main(){
        float eps = 1.0 / 128.0;
        float hx = texture2D(uHeightMap, vUv + vec2(eps, 0.0)).r - texture2D(uHeightMap, vUv - vec2(eps, 0.0)).r;
        float hy = texture2D(uHeightMap, vUv + vec2(0.0, eps)).r - texture2D(uHeightMap, vUv - vec2(0.0, eps)).r;
        vec2 refractedUv = vUv + vec2(hx, hy) * 0.24;
        vec3 floorCol = texture2D(uFloorTex, refractedUv).rgb;

        float cA = causticPattern(refractedUv, uTime);
        float cB = causticPattern(refractedUv * 1.35 + vec2(0.4, -0.3), -uTime * 0.75);
        float caustics = clamp(cA * 0.6 + cB * 0.45, 0.0, 1.0);
        float rippleSpec = clamp(length(vec2(hx, hy)) * 8.5, 0.0, 1.0);

        vec2 edge = smoothstep(vec2(0.0), vec2(0.09, 0.12), vUv) * smoothstep(vec2(0.0), vec2(0.09, 0.12), 1.0 - vUv);
        float wallShadow = mix(0.45, 1.0, edge.x * edge.y);

        vec3 col = floorCol;
        col += vec3(0.32, 0.85, 0.96) * caustics * 0.24;
        col += vec3(0.75, 0.98, 0.95) * rippleSpec * 0.42;
        col *= wallShadow;

        gl_FragColor = vec4(col, 1.0);
      }
    `
  });
  scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), waterMat));

  waterMsgBar?.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = waterMsgInput.value.trim();
    if (!val) return;
    waterVisitorNote = val;
    drawFloorText();
    waterMsgInput.value = "";
    waterMsgBar.classList.remove("open");
    simUniforms.uDrop.value.set(0.5, 0.62);
    simUniforms.uDropStrength.value = 0.28;
  });

  const applyTheme = (theme) => {
    html.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio-theme", theme);
    if (themeIcon) themeIcon.textContent = theme === "dark" ? "☾" : "☀";
    drawFloorText();
  };
  applyTheme(localStorage.getItem("portfolio-theme") || "dark");
  themeToggle?.addEventListener("click", () => applyTheme(html.getAttribute("data-theme") === "dark" ? "light" : "dark"));

  const injectPoolDrop = (clientX, clientY, strength) => {
    const rect = poolFrame.getBoundingClientRect();
    if (clientX < rect.left || clientX > rect.right || clientY < rect.top || clientY > rect.bottom) return;
    simUniforms.uDrop.value.set((clientX - rect.left) / rect.width, 1.0 - (clientY - rect.top) / rect.height);
    simUniforms.uDropStrength.value = strength;
  };

  let lastMove = 0;
  poolFrame.addEventListener("pointermove", (e) => {
    const now = performance.now();
    if (now - lastMove > 22) {
      injectPoolDrop(e.clientX, e.clientY, 0.05);
      lastMove = now;
    }
  }, { passive: true });
  poolFrame.addEventListener("pointerdown", (e) => injectPoolDrop(e.clientX, e.clientY, 0.18), { passive: true });

  syncPoolSize();
  if ("ResizeObserver" in window) {
    new ResizeObserver(() => syncPoolSize()).observe(poolFrame);
  }
  window.addEventListener("resize", syncPoolSize);

  fetch("./site.json", { cache: "no-store" })
    .then((r) => (r.ok ? r.json() : null))
    .then((cfg) => { if (cfg) applySiteData(cfg); })
    .catch(() => {});

  const clock = new THREE.Clock();
  const animate = () => {
    requestAnimationFrame(animate);
    waterUniforms.uTime.value = clock.getElapsedTime();

    simUniforms.uState.value = rtRead.texture;
    renderer.setRenderTarget(rtWrite);
    renderer.render(simScene, simCamera);
    renderer.setRenderTarget(null);

    const tmp = rtRead; rtRead = rtWrite; rtWrite = tmp;
    simUniforms.uDropStrength.value *= 0.72;
    waterUniforms.uHeightMap.value = rtRead.texture;

    renderer.render(scene, camera);
  };
  animate();
});
