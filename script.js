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

  // --- Case Study Content Data (matches Screenshot 2 layout) ---
  const CASES = {
    about: {
      brand: "WHO I AM",
      tabs: [
        {
          id: "bio",
          label: "BIO & RESEARCH",
          kicker: "REGISTERED GRADUATE ENGINEER (BEM)",
          title: "Syarif Osa Reshky Bin Resmin",
          desc: "Chemical Process Engineering graduate and PhD researcher at the Malaysia-Japan International Institute of Technology (MJIIT), Universiti Teknologi Malaysia (UTM) Kuala Lumpur — bridging microalgae bioprocessing, ISO 9001 / Six Sigma quality systems, and Python machine learning.",
          metrics: [
            { label: "Location", value: "Kuala Lumpur, Malaysia" },
            { label: "Institution", value: "MJIIT, UTM KL" },
            { label: "Credential", value: "Board of Engineers Malaysia" }
          ],
          links: [
            { label: "GitHub Profile", url: "https://github.com/alongsyarif-bot", primary: true },
            { label: "LinkedIn", url: "https://www.linkedin.com/in/YOUR_LINKEDIN_USERNAME", primary: false },
            { label: "Email Me", url: "mailto:your.email@example.com", primary: false }
          ]
        },
        {
          id: "skills",
          label: "ENGINEERING STACK",
          kicker: "CORE COMPETENCIES",
          title: "Bioprocess, Quality & AI Prototyping",
          desc: "Bioreactor monitoring, Desmodesmus maximus cultivation, mass/energy optimization, ISO 9001:2015 QMS, Six Sigma (DMAIC), GRC, Python ML modeling, Google Sheets/Excel telemetry, and Render/GitHub deployment.",
          metrics: [
            { label: "Bioprocess", value: "Cultivation & Settling" },
            { label: "Quality", value: "ISO 9001:2015 · Six Sigma" },
            { label: "Digital & AI", value: "Python · ML · Dashboards" }
          ],
          links: []
        },
        {
          id: "education",
          label: "CREDENTIALS",
          kicker: "EDUCATION & CERTIFICATIONS",
          title: "Academic & Professional Track",
          desc: "Ongoing PhD in Chemical / Environmental Engineering Research at MJIIT, UTM Kuala Lumpur; Graduate Engineer registered with BEM; Coursera Certificate in ISO 9001:2015, Six Sigma (DMAIC), GRC & Cloud/Digital Transformation (Dec 2026).",
          metrics: [
            { label: "PhD Research", value: "Ongoing · MJIIT UTM" },
            { label: "Certification", value: "QMS & Six Sigma (Dec 2026)" },
            { label: "Registration", value: "BEM Graduate Engineer" }
          ],
          links: []
        }
      ]
    },
    algaeai: {
      brand: "SMART CULTURE AI",
      tabs: [
        {
          id: "origin",
          label: "OVERVIEW",
          kicker: "BIOPROCESS ML WEB APP",
          title: "Predictive microalgae harvest intelligence.",
          desc: "Built and deployed on Render & GitHub using Python and machine learning. Predicts microalgae Dry Cell Weight (DCW) and optimizes harvest timing from OD680, pH, temperature, nitrate, and culture volume across multiple strains and pineapple-waste substrates.",
          metrics: [
            { label: "ML Tournament", value: "4 Models (RF, SVR, GB, ANN)" },
            { label: "Forecast Horizon", value: "14-Day Growth Trajectory" },
            { label: "Substrates", value: "Multi-Strain & Fruit Waste" }
          ],
          links: [
            { label: "Launch Live App →", url: "https://algaeai.onrender.com/", primary: true },
            { label: "GitHub Repo", url: "https://github.com/alongsyarif-bot", primary: false }
          ]
        },
        {
          id: "inputs",
          label: "TELEMETRY",
          kicker: "PROCESS PARAMETERS",
          title: "Triplicate bioreactor inputs to DCW output.",
          desc: "Processes optical density (OD680), triplicate pH readings, nitrate concentration, temperature, and reactor volume to estimate real-time biomass concentration and flag optimal low-cost harvest windows.",
          metrics: [
            { label: "Optical Signal", value: "OD680 Calibration" },
            { label: "Chemistry", value: "Triplicate pH & Nitrate" },
            { label: "Deployment", value: "Python · GitHub · Render" }
          ],
          links: [{ label: "Open algaeai.onrender.com", url: "https://algaeai.onrender.com/", primary: true }]
        }
      ]
    },
    dashboard: {
      brand: "BIOREACTOR DASH",
      tabs: [
        {
          id: "overview",
          label: "AUTOMATION",
          kicker: "GOOGLE SHEETS & EXCEL",
          title: "Automated twice-weekly bioreactor telemetry.",
          desc: "Structured laboratory workbook built in Google Sheets and Microsoft Excel to track OD680, pH, nitrates, biomass yield, specific growth rates (μ), and remaining solution volume across twice-weekly sampling cycles.",
          metrics: [
            { label: "Sampling Cadence", value: "Twice-Weekly Cycles" },
            { label: "Calculated KPIs", value: "DCW, Yield & Growth Rate" },
            { label: "Platform", value: "Google Sheets & Excel" }
          ],
          links: []
        }
      ]
    },
    desmodesmus: {
      brand: "DESMODESMUS PHD",
      tabs: [
        {
          id: "research",
          label: "CULTIVATION",
          kicker: "PHD RESEARCH · MJIIT, UTM KL",
          title: "Low-energy microalgae cultivation & harvesting.",
          desc: "Doctoral research at MJIIT, UTM KL investigating CO2-assisted cultivation of Desmodesmus maximus using ceramic diffusers and optimizing high-volume harvesting via gravity settling and siphoning to eliminate energy-intensive centrifugation bottlenecks.",
          metrics: [
            { label: "Species", value: "Desmodesmus maximus" },
            { label: "Mass Transfer", value: "Ceramic CO₂ Diffusers" },
            { label: "Downstream", value: "Settling & Siphoning" }
          ],
          links: []
        }
      ]
    },
    dormbrew: {
      brand: "DORMBREW.CO",
      tabs: [
        {
          id: "ops",
          label: "OPERATIONS",
          kicker: "CAMPUS MICRO-ENTERPRISE",
          title: "End-to-end student mini-cafe execution.",
          desc: "Led proposal drafting, institutional approval, cost control, inventory budgeting, and evening operations for DormBrew.co at Kolej Siswa Jaya, UTM Kuala Lumpur.",
          metrics: [
            { label: "Location", value: "Kolej Siswa Jaya, UTM KL" },
            { label: "Scope", value: "Proposal to Daily Ops" },
            { label: "Focus", value: "Cost Control & Leadership" }
          ],
          links: []
        }
      ]
    }
  };

  let activeCaseKey = null;

  const renderCaseTab = (caseKey, tabIdx = 0) => {
    const data = CASES[caseKey];
    if (!data) return;
    const tab = data.tabs[tabIdx] || data.tabs[0];

    caseBrand.textContent = data.brand;
    caseTabs.innerHTML = data.tabs
      .map((t, idx) => `<button type="button" class="case-tab ${idx === tabIdx ? "active" : ""}" data-tab-idx="${idx}">${t.label}</button>`)
      .join("");

    caseContent.innerHTML = `
      <span class="case-kicker mono">${tab.kicker}</span>
      <h1 class="case-title">${tab.title}</h1>
      <p class="case-desc">${tab.desc}</p>
      <div class="case-metrics">
        ${tab.metrics.map((m) => `<div class="case-metric-box mono"><span>${m.label}</span><strong>${m.value}</strong></div>`).join("")}
      </div>
      ${
        tab.links.length
          ? `<div class="case-actions">
              ${tab.links
                .map(
                  (l) =>
                    `<a href="${l.url}" ${l.url.startsWith("http") ? 'target="_blank" rel="noopener noreferrer"' : ""} class="${
                      l.primary ? "btn-link" : "btn-outline"
                    }">${l.label}</a>`
                )
                .join("")}
            </div>`
          : ""
      }
    `;

    caseTabs.querySelectorAll(".case-tab").forEach((btn) => {
      btn.addEventListener("click", () => renderCaseTab(caseKey, Number(btn.dataset.tabIdx)));
    });
  };

  const openCaseStudy = (key) => {
    if (!CASES[key]) return;
    activeCaseKey = key;
    workspace.classList.add("case-active");
    caseStage.setAttribute("aria-hidden", "false");
    document.querySelectorAll(".pool-item").forEach((el) => {
      el.classList.toggle("active-dock", el.dataset.item === key);
    });
    renderCaseTab(key, 0);
    setTimeout(() => window.dispatchEvent(new Event("resize")), 60);
  };

  const closeCaseStudy = () => {
    activeCaseKey = null;
    workspace.classList.remove("case-active");
    caseStage.setAttribute("aria-hidden", "true");
    document.querySelectorAll(".pool-item").forEach((el) => el.classList.remove("active-dock"));
    setTimeout(() => window.dispatchEvent(new Event("resize")), 60);
  };

  backToPoolBtn?.addEventListener("click", closeCaseStudy);
  homeBtn?.addEventListener("click", closeCaseStudy);

  // Pool Floating Object Interactions
  const aboutBtn = document.querySelector('.pool-item[data-item="about"]');
  const aboutPeek = document.getElementById("about-peek");
  const sayHiBtn = document.querySelector('.pool-item[data-item="sayhi"]');
  const waterMsgBar = document.getElementById("water-message-bar");
  const waterMsgInput = document.getElementById("water-message-input");

  aboutBtn?.addEventListener("mouseenter", () => aboutPeek?.classList.add("visible"));
  aboutBtn?.addEventListener("mouseleave", () => aboutPeek?.classList.remove("visible"));

  sayHiBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = waterMsgBar.classList.toggle("open");
    waterMsgBar.setAttribute("aria-hidden", String(!isOpen));
    if (isOpen) waterMsgInput?.focus();
  });

  document.querySelectorAll(".pool-item").forEach((btn) => {
    const key = btn.dataset.item;
    if (key === "sayhi") return;
    btn.addEventListener("click", () => openCaseStudy(key));
  });

  // --- All Jobs Drawer + Optional Google Sheets Live Sync ---
  const JOBS = [
    { title: "Smart Culture AI", role: "Python ML Web App", date: "Dec 2026", status: "Live", url: "https://algaeai.onrender.com/" },
    { title: "Bioreactor Growth Dashboard", role: "Google Sheets & Excel", date: "Apr 2026", status: "Sheets", url: "#dashboard" },
    { title: "DormBrew.co", role: "UTM KL Campus Operations", date: "May 2026", status: "Ops", url: "#dormbrew" },
    { title: "Desmodesmus maximus Workflow", role: "PhD Research · MJIIT", date: "Ongoing", status: "PhD", url: "#desmodesmus" }
  ];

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
        const key = String(j.status || "").toLowerCase();
        const isInternal = j.url && j.url.startsWith("#");
        return `
          <li class="job-card">
            <div class="job-card-top">
              <strong>${j.title}</strong>
              <span class="status-pill" data-status="${key}">${j.status}</span>
            </div>
            <div>${j.role} · ${j.date}</div>
            <a href="${j.url}" ${isInternal ? `data-open-case="${j.url.slice(1)}"` : 'target="_blank" rel="noopener noreferrer"'}>Open →</a>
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
  renderJobs();

  jobsBtn?.addEventListener("click", () => jobsDrawer.classList.toggle("open"));
  jobsClose?.addEventListener("click", () => jobsDrawer.classList.remove("open"));
  jobsSearch?.addEventListener("input", (e) => renderJobs(e.target.value));

  // Optional Google Sheets CSV URL (File -> Share -> Publish to web -> CSV)
  const JOBS_SHEET_CSV_URL = "";
  if (JOBS_SHEET_CSV_URL.startsWith("http")) {
    fetch(`${JOBS_SHEET_CSV_URL}&_t=${Date.now()}`)
      .then((r) => (r.ok ? r.text() : ""))
      .then((csv) => {
        const lines = csv.trim().split(/\r?\n/).map((l) => l.split(",").map((c) => c.replace(/^"|"$/g, "").trim()));
        if (lines.length > 1) {
          const headers = lines[0].map((h) => h.toLowerCase());
          JOBS.length = 0;
          lines.slice(1).forEach((r) => {
            const obj = Object.fromEntries(headers.map((h, i) => [h, r[i] || ""]));
            if (obj.title) JOBS.push(obj);
          });
          renderJobs(jobsSearch?.value || "");
        }
      })
      .catch(() => {});
  }

  // --- Three.js GPGPU Water Pool + Underwater Floor Typography ---
  const canvas = document.getElementById("gl");
  const poolFrame = document.getElementById("pool-frame");
  if (!canvas || !window.THREE) return;

  const SIM_SIZE = 128;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(poolFrame.clientWidth, poolFrame.clientHeight);

  const rtType = renderer.capabilities.isWebGL2 ? THREE.HalfFloatType : THREE.UnsignedByteType;
  const rtOpts = { type: rtType, format: THREE.RGBAFormat, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false, stencilBuffer: false };
  let rtRead = new THREE.WebGLRenderTarget(SIM_SIZE, SIM_SIZE, rtOpts);
  let rtWrite = new THREE.WebGLRenderTarget(SIM_SIZE, SIM_SIZE, rtOpts);

  // Dynamic Floor Texture (Hero Pixel Typography + Guestbook Water Line)
  const floorCanvas = document.createElement("canvas");
  floorCanvas.width = 1400;
  floorCanvas.height = 900;
  const fctx = floorCanvas.getContext("2d");
  let waterVisitorNote = "MJIIT · UTM KUALA LUMPUR";

  const drawFloorText = () => {
    const dark = html.getAttribute("data-theme") === "dark";
    const grad = fctx.createLinearGradient(0, 0, 0, 900);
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
    fctx.fillRect(0, 0, 1400, 900);

    // Subtle underwater visitor note (matches Screenshot 3 "ada yang indo ga" background text)
    fctx.fillStyle = dark ? "rgba(6, 24, 34, 0.34)" : "rgba(15, 118, 110, 0.16)";
    fctx.font = "700 44px 'Inter', sans-serif";
    fctx.textAlign = "center";
    fctx.fillText(waterVisitorNote, 700, 315);

    // Pixel-style Hero Name on Pool Floor (matches Screenshot 1)
    fctx.fillStyle = dark ? "#0b3a4a" : "#0f766e";
    fctx.font = "700 72px 'Silkscreen', monospace";
    fctx.fillText("Hi, I'm Syarif.", 700, 445);

    // Subtitle on Pool Floor
    fctx.fillStyle = dark ? "#093240" : "#115e59";
    fctx.font = "700 32px 'Silkscreen', monospace";
    fctx.fillText("Engineering microalgae bioprocesses", 700, 520);
    fctx.fillText("& AI for sustainable biomass.", 700, 565);
  };
  drawFloorText();

  const floorTexture = new THREE.CanvasTexture(floorCanvas);
  floorTexture.minFilter = THREE.LinearFilter;

  // "Leave a line on the water..." updates the underwater pool floor + triggers ripple
  waterMsgBar?.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = waterMsgInput.value.trim();
    if (!val) return;
    waterVisitorNote = val;
    drawFloorText();
    floorTexture.needsUpdate = true;
    waterMsgInput.value = "";
    waterMsgBar.classList.remove("open");
    simUniforms.uDrop.value.set(0.5, 0.62);
    simUniforms.uDropStrength.value = 0.28;
  });

  // Theme Toggle Sync
  const applyTheme = (theme) => {
    html.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio-theme", theme);
    if (themeIcon) themeIcon.textContent = theme === "dark" ? "☾" : "☀";
    drawFloorText();
    floorTexture.needsUpdate = true;
  };
  applyTheme(localStorage.getItem("portfolio-theme") || "dark");

  themeToggle?.addEventListener("click", () => {
    applyTheme(html.getAttribute("data-theme") === "dark" ? "light" : "dark");
  });

  // GPGPU Ripple Simulation Shader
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

  // Water Surface Shader (Refraction + Swimming Pool Caustic Grid)
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const waterUniforms = {
    uHeightMap: { value: rtRead.texture },
    uFloorTex: { value: floorTexture },
    uTime: { value: 0 }
  };

  const waterMat = new THREE.ShaderMaterial({
    uniforms: waterUniforms,
    vertexShader: `
      varying vec2 vUv;
      void main(){
        vUv = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `,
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
        float line = 1.0 - smoothstep(0.0, 0.14, abs(c1 + c2));
        return line;
      }

      void main(){
        float eps = 1.0 / 128.0;
        float hx = texture2D(uHeightMap, vUv + vec2(eps, 0.0)).r - texture2D(uHeightMap, vUv - vec2(eps, 0.0)).r;
        float hy = texture2D(uHeightMap, vUv + vec2(0.0, eps)).r - texture2D(uHeightMap, vUv - vec2(0.0, eps)).r;

        vec2 refractedUv = vUv + vec2(hx, hy) * 0.24;
        vec3 floorCol = texture2D(uFloorTex, refractedUv).rgb;

        // Animated swimming pool caustic lines + ripple specular
        float cA = causticPattern(refractedUv, uTime);
        float cB = causticPattern(refractedUv * 1.35 + vec2(0.4, -0.3), -uTime * 0.75);
        float caustics = clamp(cA * 0.6 + cB * 0.45, 0.0, 1.0);

        float rippleSpec = clamp(length(vec2(hx, hy)) * 8.5, 0.0, 1.0);

        // Pool wall vignette (gives recessed pool depth)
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

  // Pointer Ripple Injection inside Pool Frame
  const injectPoolDrop = (clientX, clientY, strength) => {
    const rect = poolFrame.getBoundingClientRect();
    if (clientX < rect.left || clientX > rect.right || clientY < rect.top || clientY > rect.bottom) return;
    const u = (clientX - rect.left) / rect.width;
    const v = 1.0 - (clientY - rect.top) / rect.height;
    simUniforms.uDrop.value.set(u, v);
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

  poolFrame.addEventListener("pointerdown", (e) => {
    injectPoolDrop(e.clientX, e.clientY, 0.18);
  }, { passive: true });

  window.addEventListener("resize", () => {
    renderer.setSize(poolFrame.clientWidth, poolFrame.clientHeight);
  });

  const clock = new THREE.Clock();
  const animate = () => {
    requestAnimationFrame(animate);
    waterUniforms.uTime.value = clock.getElapsedTime();

    simUniforms.uState.value = rtRead.texture;
    renderer.setRenderTarget(rtWrite);
    renderer.render(simScene, simCamera);
    renderer.setRenderTarget(null);

    const tmp = rtRead;
    rtRead = rtWrite;
    rtWrite = tmp;
    simUniforms.uDropStrength.value *= 0.72;
    waterUniforms.uHeightMap.value = rtRead.texture;

    renderer.render(scene, camera);
  };
  animate();
});
