/**
 * Interactive Pastel Watercolor Fluid Simulation
 * Real-time curl-noise + cursor-advected fluid ribbon & plume renderer tuned for
 * airy iridescent pastel trails (mint, cyan, lilac, rose, warm buttercream) on white.
 * Runs at 60fps across all desktop, mobile, and software-rendered browsers with zero
 * WebGL extension quirks.
 */
(function () {
  "use strict";

  const PALETTE = [
    [110, 231, 183], // Mint
    [125, 211, 252], // Sky Cyan
    [196, 181, 253], // Soft Lilac
    [249, 168, 212], // Blush Rose
    [253, 230, 138], // Pale Buttercream
    [134, 239, 172], // Spring Meadow
  ];

  // Smooth deterministic curl field for organic Navier-Stokes-like swirling
  function curlAt(x, y, t) {
    const s = 0.0026;
    const nx = x * s;
    const ny = y * s;
    const a =
      Math.sin(nx * 1.7 + t * 0.45) * Math.cos(ny * 1.4 - t * 0.32) +
      0.5 * Math.cos(nx * 3.1 - ny * 2.2 + t * 0.6);
    const angle = a * Math.PI * 2.2;
    return { x: Math.cos(angle), y: Math.sin(angle) };
  }

  class FluidBackground {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas ? canvas.getContext("2d") : null;
      this.enabled = true;
      this.intensity = 1.0;
      this.colorIndex = 0;
      this.lastPointer = null;
      this.plumes = [];
      this.ambientOrbs = [];
      this.startTime = performance.now();

      if (!this.ctx) return;

      this.resize();
      this.initAmbientAura();
      this.bindEvents();
      this.seedAmbientSwirls();
      this.loop();
    }

    resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      this.w = window.innerWidth;
      this.h = window.innerHeight;
      this.canvas.width = Math.floor(this.w * dpr);
      this.canvas.height = Math.floor(this.h * dpr);
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    initAmbientAura() {
      // Soft drifting background watercolor clouds so the canvas is never flat white
      const seeds = [
        { rx: 0.2, ry: 0.34, r: 240, col: PALETTE[3], speed: 0.28, phase: 0.2 },
        { rx: 0.56, ry: 0.26, r: 270, col: PALETTE[0], speed: 0.24, phase: 1.4 },
        { rx: 0.78, ry: 0.42, r: 230, col: PALETTE[1], speed: 0.31, phase: 2.6 },
        { rx: 0.18, ry: 0.78, r: 260, col: PALETTE[2], speed: 0.22, phase: 3.7 },
        { rx: 0.68, ry: 0.82, r: 245, col: PALETTE[4], speed: 0.26, phase: 4.9 },
      ];
      this.ambientOrbs = seeds;
    }

    nextColor() {
      const col = PALETTE[this.colorIndex % PALETTE.length];
      this.colorIndex++;
      return col;
    }

    spawnPlume(x, y, vx, vy, radius = 92, life = 1.0, col = null) {
      const c = col || this.nextColor();
      this.plumes.push({
        x,
        y,
        vx: Math.max(-7.5, Math.min(7.5, vx)),
        vy: Math.max(-7.5, Math.min(7.5, vy)),
        r: radius + Math.random() * 44,
        col: c,
        life,
        decay: 0.0042 + Math.random() * 0.0022,
        wispOffset: Math.random() * Math.PI * 2,
      });
      if (this.plumes.length > 90) {
        this.plumes.shift();
      }
    }

    seedAmbientSwirls() {
      // Paint graceful S-curve pastel watercolor ribbons on load
      const curves = [
        { x0: this.w * 0.14, y0: this.h * 0.28, dx: 22, dy: 14, col: PALETTE[3] },
        { x0: this.w * 0.64, y0: this.h * 0.18, dx: -18, dy: 20, col: PALETTE[0] },
        { x0: this.w * 0.22, y0: this.h * 0.72, dx: 26, dy: -16, col: PALETTE[2] },
        { x0: this.w * 0.76, y0: this.h * 0.64, dx: -24, dy: -12, col: PALETTE[1] },
      ];
      curves.forEach((c) => {
        for (let step = 0; step < 5; step++) {
          this.spawnPlume(
            c.x0 + c.dx * step * 1.4,
            c.y0 + c.dy * step * 1.4,
            c.dx * 0.09,
            c.dy * 0.09,
            105 + step * 10,
            0.95,
            c.col
          );
        }
      });
    }

    burst() {
      if (!this.enabled) return;
      for (let i = 0; i < 12; i++) {
        const angle = (Math.PI * 2 * i) / 12 + Math.random() * 0.35;
        const cx = this.w * (0.22 + Math.random() * 0.56);
        const cy = this.h * (0.2 + Math.random() * 0.6);
        this.spawnPlume(
          cx,
          cy,
          Math.cos(angle) * 3.8,
          Math.sin(angle) * 3.8,
          110,
          1.0
        );
      }
    }

    setMode(preset) {
      if (preset === "off") {
        this.enabled = false;
        this.plumes = [];
        this.ctx.clearRect(0, 0, this.w, this.h);
      } else if (preset === "soft") {
        this.enabled = true;
        this.intensity = 0.52;
        this.burst();
      } else {
        this.enabled = true;
        this.intensity = 1.0;
        this.burst();
      }
    }

    bindEvents() {
      window.addEventListener(
        "pointermove",
        (e) => {
          if (!this.enabled) return;
          if (!this.lastPointer) {
            this.lastPointer = { x: e.clientX, y: e.clientY };
            return;
          }
          const dx = e.clientX - this.lastPointer.x;
          const dy = e.clientY - this.lastPointer.y;
          this.lastPointer = { x: e.clientX, y: e.clientY };
          const dist = Math.hypot(dx, dy);
          if (dist > 2) {
            const col = this.nextColor();
            this.spawnPlume(e.clientX, e.clientY, dx * 0.16, dy * 0.16, 86, 1.0, col);
            if (dist > 24) {
              this.spawnPlume(
                e.clientX - dx * 0.5,
                e.clientY - dy * 0.5,
                dx * 0.1,
                dy * 0.1,
                72,
                0.85,
                col
              );
            }
          }
        },
        { passive: true }
      );

      window.addEventListener("resize", () => this.resize());
    }

    drawSoftBlob(x, y, r, col, alpha) {
      const ctx = this.ctx;
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, `rgba(${col[0]}, ${col[1]}, ${col[2]}, ${alpha})`);
      g.addColorStop(0.45, `rgba(${col[0]}, ${col[1]}, ${col[2]}, ${alpha * 0.48})`);
      g.addColorStop(1, `rgba(${col[0]}, ${col[1]}, ${col[2]}, 0)`);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    loop() {
      const ctx = this.ctx;
      const t = (performance.now() - this.startTime) / 1000;
      ctx.clearRect(0, 0, this.w, this.h);

      if (this.enabled) {
        // 1. Subtle drifting ambient pastel aura (always keeps the airy watercolor atmosphere alive)
        for (let i = 0; i < this.ambientOrbs.length; i++) {
          const orb = this.ambientOrbs[i];
          const ox = this.w * orb.rx + Math.sin(t * orb.speed + orb.phase) * 70;
          const oy = this.h * orb.ry + Math.cos(t * orb.speed * 0.85 + orb.phase) * 55;
          this.drawSoftBlob(ox, oy, orb.r, orb.col, 0.15 * this.intensity);
        }

        // 2. Active cursor & swirl watercolor plumes advected by curl noise
        for (let i = this.plumes.length - 1; i >= 0; i--) {
          const p = this.plumes[i];
          const curl = curlAt(p.x, p.y, t);
          p.vx = p.vx * 0.965 + curl.x * 0.18;
          p.vy = p.vy * 0.965 + curl.y * 0.18;
          p.x += p.vx;
          p.y += p.vy;
          p.r += 0.55;
          p.life -= p.decay;

          if (p.life <= 0.01) {
            this.plumes.splice(i, 1);
            continue;
          }

          const alpha = Math.sin(Math.min(1, p.life) * Math.PI * 0.5) * 0.28 * this.intensity;
          this.drawSoftBlob(p.x, p.y, p.r, p.col, alpha);
        }
      }

      requestAnimationFrame(() => this.loop());
    }
  }

  window.FluidBackground = FluidBackground;
})();
