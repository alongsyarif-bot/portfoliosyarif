document.addEventListener("DOMContentLoaded", () => {
  const html = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const themeLabel = document.getElementById("theme-label");
  const menuToggle = document.getElementById("menu-toggle");
  const navLinksWrap = document.getElementById("nav-links");
  const navLinks = document.querySelectorAll(".nav-link");
  const yearEl = document.getElementById("year");

  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // --- Theme + 3D Uniform Sync ---
  const poolUniforms = {
    uLightIntensity: { value: 1.0 },
    uThemeMix: { value: 0.0 }
  };

  const applyTheme = (theme, animate3D = true) => {
    html.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio-theme", theme);
    if (themeLabel) themeLabel.textContent = theme === "dark" ? "MOON" : "SUN";

    const targetMix = theme === "dark" ? 1.0 : 0.0;
    const targetLight = theme === "dark" ? 0.45 : 1.0;
    if (window.gsap && animate3D) {
      gsap.to(poolUniforms.uThemeMix, { value: targetMix, duration: 0.7, ease: "power2.out" });
      gsap.to(poolUniforms.uLightIntensity, { value: targetLight, duration: 0.7, ease: "power2.out" });
    } else {
      poolUniforms.uThemeMix.value = targetMix;
      poolUniforms.uLightIntensity.value = targetLight;
    }
  };

  applyTheme(localStorage.getItem("portfolio-theme") || "light", false);

  themeToggle?.addEventListener("click", () => {
    applyTheme(html.getAttribute("data-theme") === "dark" ? "light" : "dark", true);
  });

  // --- Mobile Nav ---
  menuToggle?.addEventListener("click", () => {
    const open = navLinksWrap.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });
  navLinks.forEach((a) => a.addEventListener("click", () => navLinksWrap?.classList.remove("open")));

  // --- Project Filter ---
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll("#projects-grid .project-card");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const f = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle("active", b === btn));
      projectCards.forEach((card) => {
        const cats = (card.dataset.category || "").split(" ");
        card.classList.toggle("is-hidden", f !== "all" && !cats.includes(f));
      });
    });
  });

  // --- Contact Form (Mailto Fallback) ---
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");
  contactForm?.addEventListener("submit", (e) => {
    if (contactForm.getAttribute("action")) return;
    e.preventDefault();
    const to = contactForm.dataset.email || "your.email@example.com";
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const msg = document.getElementById("message").value.trim();
    window.location.href = `mailto:${to}?subject=${encodeURIComponent("[Portfolio] " + name)}&body=${encodeURIComponent(msg + "\nFrom: " + email)}`;
    if (formStatus) formStatus.textContent = "Opening email client...";
    contactForm.reset();
  });

  // --- Floating "All Jobs" Widget ---
  const JOBS = [
    { title: "Smart Culture AI", role: "Python ML Web App", date: "Dec 2026", status: "Live", url: "https://algaeai.onrender.com/" },
    { title: "Bioreactor Growth Dashboard", role: "Google Sheets & Excel", date: "Apr 2026", status: "Sheets", url: "#projects" },
    { title: "DormBrew.co", role: "UTM KL Campus Operations", date: "May 2026", status: "Ops", url: "#projects" },
    { title: "Desmodesmus maximus Workflow", role: "PhD Research · MJIIT", date: "Ongoing", status: "PhD", url: "#education" }
  ];
  const jobsToggle = document.getElementById("jobs-widget-toggle");
  const jobsPanel = document.getElementById("jobs-widget-panel");
  const jobsClose = document.getElementById("jobs-widget-close");
  const jobsList = document.getElementById("jobs-list");
  const jobsCount = document.getElementById("jobs-count");
  const jobsSearch = document.getElementById("jobs-search");

  const renderJobs = (q = "") => {
    if (!jobsList) return;
    const term = q.trim().toLowerCase();
    const items = JOBS.filter((j) => `${j.title} ${j.role} ${j.date} ${j.status}`.toLowerCase().includes(term));
    if (jobsCount) jobsCount.textContent = String(JOBS.length);
    jobsList.innerHTML = items.map((j) => {
      const statusKey = String(j.status || "").toLowerCase();
      return `
        <li class="job-entry">
          <div class="job-entry-head">
            <strong>${j.title}</strong>
            <span class="job-status" data-status="${statusKey}">${j.status}</span>
          </div>
          <div>${j.role} · ${j.date}</div>
          <a href="${j.url}" ${j.url.startsWith("http") ? 'target="_blank" rel="noopener noreferrer"' : ""}>Open →</a>
        </li>
      `;
    }).join("");
  };
  renderJobs();
  jobsToggle?.addEventListener("click", () => jobsPanel?.classList.toggle("open"));
  jobsClose?.addEventListener("click", () => jobsPanel?.classList.remove("open"));
  jobsSearch?.addEventListener("input", (e) => renderJobs(e.target.value));

  // --- Option 2: Live Sync from Published Google Sheets (CSV) ---
  const JOBS_SHEET_CSV_URL = "";    // Paste your published Jobs tab CSV URL here
  const PROFILE_SHEET_CSV_URL = ""; // Optional: paste your Profile tab CSV URL here

  const parseCSV = (text) => {
    const rows = [];
    let row = [], cell = "", inQuotes = false;
    for (let i = 0; i < text.length; i++) {
      const ch = text[i], next = text[i + 1];
      if (ch === '"') {
        if (inQuotes && next === '"') { cell += '"'; i++; } else { inQuotes = !inQuotes; }
      } else if (ch === "," && !inQuotes) {
        row.push(cell.trim()); cell = "";
      } else if ((ch === "\n" || (ch === "\r" && next === "\n")) && !inQuotes) {
        if (ch === "\r") i++;
        row.push(cell.trim());
        if (row.some((v) => v !== "")) rows.push(row);
        row = []; cell = "";
      } else {
        cell += ch;
      }
    }
    if (cell.length > 0 || row.length > 0) {
      row.push(cell.trim());
      if (row.some((v) => v !== "")) rows.push(row);
    }
    if (rows.length < 2) return [];
    const headers = rows[0].map((h) => h.toLowerCase());
    return rows.slice(1).map((r) => Object.fromEntries(headers.map((h, idx) => [h, r[idx] ?? ""])));
  };

  if (JOBS_SHEET_CSV_URL.startsWith("http")) {
    fetch(`${JOBS_SHEET_CSV_URL}&_t=${Date.now()}`)
      .then((r) => (r.ok ? r.text() : ""))
      .then((csv) => {
        const parsed = parseCSV(csv).filter((j) => j.title);
        if (parsed.length) {
          JOBS.length = 0;
          parsed.forEach((j) =>
            JOBS.push({
              title: j.title,
              role: j.role || "",
              date: j.date || "",
              status: j.status || "Live",
              url: j.url || "#projects"
            })
          );
          renderJobs(jobsSearch?.value || "");
        }
      })
      .catch(() => {});
  }

  if (PROFILE_SHEET_CSV_URL.startsWith("http")) {
    fetch(`${PROFILE_SHEET_CSV_URL}&_t=${Date.now()}`)
      .then((r) => (r.ok ? r.text() : ""))
      .then((csv) => {
        const rows = parseCSV(csv);
        const map = Object.fromEntries(rows.map((r) => [r.key, r.value]));
        if (map.name) document.querySelector(".hero-name").textContent = map.name;
        if (map.title) document.querySelector(".hero-title").textContent = map.title;
        if (map.location) document.querySelector(".hero-location").textContent = map.location;
        if (map.tagline) document.querySelector(".hero-tagline").textContent = map.tagline;
        if (map.email && contactForm) contactForm.dataset.email = map.email;
      })
      .catch(() => {});
  }

  // --- GSAP Buoyancy ---
  let poolCamera = null;
  if (window.gsap) {
    gsap.utils.toArray(".float-card").forEach((el, idx) => {
      gsap.to(el, {
        y: idx % 2 === 0 ? -7 : 7,
        rotation: idx % 2 === 0 ? 0.3 : -0.3,
        duration: 2.8 + (idx % 3) * 0.6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
    });
    if (window.ScrollToPlugin) gsap.registerPlugin(ScrollToPlugin);
    document.querySelectorAll("[data-pool-target]").forEach((trigger) => {
      trigger.addEventListener("click", (e) => {
        const id = trigger.getAttribute("data-pool-target");
        const sec = document.getElementById(id);
        if (!sec) return;
        e.preventDefault();
        gsap.to(window, { duration: 1.0, scrollTo: { y: sec, offsetY: 72 }, ease: "power3.inOut" });
        if (poolCamera) {
          gsap.to(poolCamera.position, {
            x: parseFloat(sec.dataset.cameraX || "0"),
            z: parseFloat(sec.dataset.cameraZ || "6.2"),
            duration: 1.1,
            ease: "power2.out"
          });
        }
      });
    });
  }

  // --- Three.js GPGPU Water Pool + Interactive Buoys ---
  const canvas = document.getElementById("gl");
  if (!canvas || !window.THREE) return;

  const SIM_SIZE = 128;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  const rtType = renderer.capabilities.isWebGL2 ? THREE.HalfFloatType : THREE.UnsignedByteType;
  const rtOpts = { type: rtType, format: THREE.RGBAFormat, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false, stencilBuffer: false };
  let rtRead = new THREE.WebGLRenderTarget(SIM_SIZE, SIM_SIZE, rtOpts);
  let rtWrite = new THREE.WebGLRenderTarget(SIM_SIZE, SIM_SIZE, rtOpts);

  const floorCanvas = document.createElement("canvas");
  floorCanvas.width = 1024;
  floorCanvas.height = 1024;
  const fctx = floorCanvas.getContext("2d");
  const drawFloorText = () => {
    const dark = html.getAttribute("data-theme") === "dark";
    fctx.fillStyle = dark ? "#07131f" : "#dff3f0";
    fctx.fillRect(0, 0, 1024, 1024);
    fctx.fillStyle = dark ? "rgba(16, 185, 129, 0.24)" : "rgba(15, 118, 110, 0.22)";
    fctx.font = "800 84px 'Funnel Display', sans-serif";
    fctx.textAlign = "center";
    fctx.fillText("DESMODESMUS MAXIMUS", 512, 340);
    fctx.font = "700 56px 'JetBrains Mono', monospace";
    fctx.fillText("ALGAE AI · MJIIT UTM", 512, 520);
    fctx.fillText("BIOPROCESS & ML", 512, 690);
  };
  drawFloorText();
  const floorTexture = new THREE.CanvasTexture(floorCanvas);
  floorTexture.wrapS = floorTexture.wrapT = THREE.RepeatWrapping;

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
        vec4 data = texture2D(uState, uv);
        float h = data.r;
        float v = data.g;
        float n = texture2D(uState, uv + vec2(0.0, uTexel.y)).r;
        float s = texture2D(uState, uv - vec2(0.0, uTexel.y)).r;
        float e = texture2D(uState, uv + vec2(uTexel.x, 0.0)).r;
        float w = texture2D(uState, uv - vec2(uTexel.x, 0.0)).r;
        float avg = 0.25 * (n + s + e + w);
        v += (avg - h) * 0.42;
        v *= 0.965;
        h += v;
        if (uDropStrength > 0.0001) {
          float d = length(uv - uDrop);
          h += exp(-d * d * 260.0) * uDropStrength;
        }
        gl_FragColor = vec4(h, v, 0.0, 1.0);
      }
    `
  });
  simScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), simMat));

  const scene = new THREE.Scene();
  poolCamera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
  poolCamera.position.set(0, 4.4, 6.4);
  poolCamera.lookAt(0, 0, 0);

  const waterUniforms = {
    uHeightMap: { value: rtRead.texture },
    uFloorTex: { value: floorTexture },
    uTime: { value: 0 },
    uThemeMix: poolUniforms.uThemeMix,
    uLightIntensity: poolUniforms.uLightIntensity
  };
  const waterMat = new THREE.ShaderMaterial({
    uniforms: waterUniforms,
    vertexShader: `
      uniform sampler2D uHeightMap;
      varying vec2 vUv;
      varying float vHeight;
      void main(){
        vUv = uv;
        float h = texture2D(uHeightMap, uv).r;
        vHeight = h;
        vec3 pos = position;
        pos.z += h * 0.65;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `,
    fragmentShader: `
      precision highp float;
      uniform sampler2D uHeightMap;
      uniform sampler2D uFloorTex;
      uniform float uTime;
      uniform float uThemeMix;
      uniform float uLightIntensity;
      varying vec2 vUv;
      varying float vHeight;
      void main(){
        float eps = 1.0 / 128.0;
        float hx = texture2D(uHeightMap, vUv + vec2(eps, 0.0)).r - texture2D(uHeightMap, vUv - vec2(eps, 0.0)).r;
        float hy = texture2D(uHeightMap, vUv + vec2(0.0, eps)).r - texture2D(uHeightMap, vUv - vec2(0.0, eps)).r;
        vec2 refractUv = vUv + vec2(hx, hy) * 0.28;
        vec3 floorCol = texture2D(uFloorTex, refractUv).rgb;
        vec3 lightColor = mix(vec3(0.95, 0.99, 0.98), vec3(0.12, 0.85, 0.65), uThemeMix);
        vec3 baseWater = mix(vec3(0.76, 0.92, 0.93), vec3(0.05, 0.12, 0.22), uThemeMix);
        float caustic = pow(clamp(length(vec2(hx, hy)) * 9.0, 0.0, 1.0), 1.6);
        vec3 col = mix(floorCol, baseWater, 0.45) + lightColor * caustic * 0.45 * uLightIntensity;
        col += vec3(0.06, 0.72, 0.51) * clamp(vHeight * 0.8, 0.0, 0.25);
        gl_FragColor = vec4(col, 1.0);
      }
    `
  });
  const waterMesh = new THREE.Mesh(new THREE.PlaneGeometry(16, 12, 128, 128), waterMat);
  waterMesh.rotation.x = -Math.PI * 0.5;
  scene.add(waterMesh);

  const injectDrop = (clientX, clientY, strength) => {
    simUniforms.uDrop.value.set(clientX / window.innerWidth, 1.0 - clientY / window.innerHeight);
    simUniforms.uDropStrength.value = strength;
  };

  // Interactive 3D Project Buoys
  const BUOY_SPECS = [
    { id: "algae-ai", label: "Smart Culture AI", status: "Live", cardIndex: 0, x: -3.6, z: -1.2, color: 0x10b981 },
    { id: "bioreactor-dash", label: "Bioreactor Dashboard", status: "Sheets", cardIndex: 1, x: -1.2, z: -2.0, color: 0x14b8a6 },
    { id: "desmodesmus-phd", label: "Desmodesmus maximus", status: "PhD", cardIndex: 2, x: 1.4, z: -1.6, color: 0x059669 },
    { id: "dormbrew", label: "DormBrew.co", status: "Ops", cardIndex: 3, x: 3.7, z: -0.9, color: 0x34d399 }
  ];

  const buoyMeshes = [];
  const buoyGeo = new THREE.SphereGeometry(0.32, 24, 24);
  const ringGeo = new THREE.TorusGeometry(0.46, 0.045, 12, 32);
  BUOY_SPECS.forEach((spec, idx) => {
    const mesh = new THREE.Mesh(buoyGeo, new THREE.MeshBasicMaterial({ color: spec.color }));
    mesh.position.set(spec.x, 0.35, spec.z);
    const ring = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: 0xf8fafc, transparent: true, opacity: 0.45 }));
    ring.rotation.x = Math.PI * 0.5;
    ring.position.y = -0.05;
    mesh.add(ring);
    mesh.userData = { ...spec, phase: idx * 1.35 };
    scene.add(mesh);
    buoyMeshes.push(mesh);
  });

  const buoyToast = document.createElement("div");
  buoyToast.className = "buoy-toast";
  document.body.appendChild(buoyToast);

  const buoyHoverLabel = document.createElement("div");
  buoyHoverLabel.className = "buoy-hover-label";
  buoyHoverLabel.setAttribute("aria-hidden", "true");
  document.body.appendChild(buoyHoverLabel);

  let hoveredBuoy = null, toastTimer = null, highlightTimer = null;
  const projectedBuoyPos = new THREE.Vector3();
  const raycaster = new THREE.Raycaster();
  const pointerNDC = new THREE.Vector2();

  const updateBuoyHoverLabel = () => {
    if (!hoveredBuoy) {
      buoyHoverLabel.classList.remove("visible");
      return;
    }
    projectedBuoyPos.copy(hoveredBuoy.position).project(poolCamera);
    if (projectedBuoyPos.z < -1 || projectedBuoyPos.z > 1) {
      buoyHoverLabel.classList.remove("visible");
      return;
    }
    const x = Math.min(Math.max((projectedBuoyPos.x * 0.5 + 0.5) * window.innerWidth, 12), window.innerWidth - 12);
    const y = Math.min(Math.max((-projectedBuoyPos.y * 0.5 + 0.5) * window.innerHeight - 34, 76), window.innerHeight - 16);

    const { label, status } = hoveredBuoy.userData;
    buoyHoverLabel.replaceChildren();
    const titleSpan = document.createElement("span");
    titleSpan.textContent = label;
    const statusSpan = document.createElement("span");
    statusSpan.className = "buoy-status-tag";
    statusSpan.dataset.status = String(status || "").toLowerCase();
    statusSpan.textContent = status;
    const arrowSpan = document.createElement("span");
    arrowSpan.textContent = "→";
    buoyHoverLabel.append(titleSpan, statusSpan, arrowSpan);
    buoyHoverLabel.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -100%)`;
    buoyHoverLabel.classList.add("visible");
  };

  const pickBuoy = (clientX, clientY) => {
    pointerNDC.x = (clientX / window.innerWidth) * 2 - 1;
    pointerNDC.y = -(clientY / window.innerHeight) * 2 + 1;
    raycaster.setFromCamera(pointerNDC, poolCamera);
    const hits = raycaster.intersectObjects(buoyMeshes, false);
    return hits.length > 0 ? hits[0].object : null;
  };

  let lastMove = 0;
  window.addEventListener("pointermove", (e) => {
    const now = performance.now();
    if (now - lastMove > 24) {
      injectDrop(e.clientX, e.clientY, 0.045);
      lastMove = now;
    }
    if (e.target.closest("a, button, input, textarea, form, .jobs-widget")) {
      hoveredBuoy = null;
      document.body.style.cursor = "";
      updateBuoyHoverLabel();
      return;
    }
    hoveredBuoy = pickBuoy(e.clientX, e.clientY);
    document.body.style.cursor = hoveredBuoy ? "pointer" : "";
    updateBuoyHoverLabel();
  }, { passive: true });

  window.addEventListener("pointerdown", (e) => injectDrop(e.clientX, e.clientY, 0.16), { passive: true });

  window.addEventListener("click", (e) => {
    if (e.target.closest("a, button, input, textarea, form, .jobs-widget")) return;
    const hit = pickBuoy(e.clientX, e.clientY);
    if (!hit) return;
    const spec = hit.userData;
    const cards = Array.from(document.querySelectorAll("#projects-grid .project-card"));
    const targetCard = cards[spec.cardIndex];
    if (!targetCard) return;
    if (targetCard.classList.contains("is-hidden")) {
      document.querySelector('.filter-btn[data-filter="all"]')?.click();
    }
    cards.forEach((c) => c.classList.remove("is-highlighted"));
    targetCard.classList.add("is-highlighted");
    buoyToast.textContent = `BUOY: ${spec.label} → card highlighted`;
    buoyToast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => buoyToast.classList.remove("show"), 2200);
    clearTimeout(highlightTimer);
    highlightTimer = setTimeout(() => targetCard.classList.remove("is-highlighted"), 2800);
    targetCard.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  themeToggle?.addEventListener("click", () => {
    drawFloorText();
    floorTexture.needsUpdate = true;
  });

  window.addEventListener("resize", () => {
    poolCamera.aspect = window.innerWidth / window.innerHeight;
    poolCamera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  const clock = new THREE.Clock();
  const animate = () => {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();
    waterUniforms.uTime.value = t;

    simUniforms.uState.value = rtRead.texture;
    renderer.setRenderTarget(rtWrite);
    renderer.render(simScene, simCamera);
    renderer.setRenderTarget(null);

    const tmp = rtRead; rtRead = rtWrite; rtWrite = tmp;
    simUniforms.uDropStrength.value *= 0.72;
    waterUniforms.uHeightMap.value = rtRead.texture;

    buoyMeshes.forEach((mesh) => {
      const { phase } = mesh.userData;
      mesh.position.y = 0.28 + Math.sin(t * 2.1 + phase) * 0.14;
      mesh.rotation.z = Math.sin(t * 1.4 + phase) * 0.12;
      const s = hoveredBuoy === mesh ? 1.28 : 1.0;
      mesh.scale.lerp(new THREE.Vector3(s, s, s), 0.15);
    });

    updateBuoyHoverLabel();
    renderer.render(scene, poolCamera);
  };
  animate();
});
