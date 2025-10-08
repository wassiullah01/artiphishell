import React, { useEffect, useRef, useState } from "react";
import "../styles/loader.css";
import logoUrl from "../assets/artiphishell_logo.png";

/**
 * Particle Morph Loader (Artiphishell)
 * - Samples your logo into target points
 * - Particles spawn randomly and drift into those points
 * - After settling, overlay fades out and unmounts
 * - Runs on every page load
 */

export default function Loader() {
  const [hiding, setHiding] = useState(false);
  const [unmounted, setUnmounted] = useState(false);

  const canvasRef = useRef(null);
  const stageRef = useRef(null);
  const rafRef = useRef(0);

  useEffect(() => {
    let ctx, W, H;
    let particles = [];
    let targets = [];
    let startAt = performance.now();
    let settledAt = 0;
    let done = false;

    let pageLoaded = document.readyState === "complete";
    const onLoad = () => { pageLoaded = true; };
    window.addEventListener("load", onLoad, { once: true });


    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;

    // Size canvas to stage
    const fitCanvas = () => {
      const rect = stage.getBoundingClientRect();
      canvas.width = Math.floor(rect.width * devicePixelRatio);
      canvas.height = Math.floor(rect.height * devicePixelRatio);
      canvas.style.width = rect.width + "px";
      canvas.style.height = rect.height + "px";
      ctx = canvas.getContext("2d");
      ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
      W = rect.width;
      H = rect.height;
    };

    fitCanvas();

    // Build targets by sampling the logo
    const buildTargets = async () => {
      const img = await loadImage(logoUrl);

      // Fit logo to ~60% of min(W,H), keep aspect
      const maxLogoW = Math.min(W * 0.78, 820);
      const maxLogoH = Math.min(H * 0.48, 280);
      const { dw, dh } = fitContain(img.width, img.height, maxLogoW, maxLogoH);

      // Offscreen sampling
      const off = document.createElement("canvas");
      off.width = Math.max(1, Math.floor(dw));
      off.height = Math.max(1, Math.floor(dh));
      const octx = off.getContext("2d");
      octx.drawImage(img, 0, 0, off.width, off.height);
      const data = octx.getImageData(0, 0, off.width, off.height).data;

      // Sample stride to control particle count (auto based on size)
      const stride = Math.max(3, Math.round(Math.min(off.width, off.height) / 120) + 3);

      targets = [];
      for (let y = 0; y < off.height; y += stride) {
        for (let x = 0; x < off.width; x += stride) {
          const idx = (y * off.width + x) * 4;
          const r = data[idx], g = data[idx + 1], b = data[idx + 2], a = data[idx + 3];
          // keep non-transparent, reasonably bright pixels
          if (a > 100 && (r + g + b) / 3 > 80) {
            const tx = (W - dw) / 2 + x; // center the logo
            const ty = (H - dh) / 2 + y;
            targets.push({ x: tx, y: ty });
          }
        }
      }

      // Cap targets to a sensible maximum (perf)
      const maxPts = 2600;
      if (targets.length > maxPts) {
        const step = Math.ceil(targets.length / maxPts);
        targets = targets.filter((_, i) => i % step === 0);
      }
    };

    const initParticles = () => {
      particles = targets.map(t => {
        // random spawn from a ring around center for elegance
        const angle = Math.random() * Math.PI * 2;
        const radius = Math.random() * (Math.min(W, H) * 0.45);
        const px = W / 2 + Math.cos(angle) * radius;
        const py = H / 2 + Math.sin(angle) * radius;
        return {
          x: px,
          y: py,
          vx: 0,
          vy: 0,
          tx: t.x + (Math.random() - 0.5) * 0.5, // tiny jitter
          ty: t.y + (Math.random() - 0.5) * 0.5,
          life: 0
        };
      });
    };

    const draw = (t) => {
      ctx.clearRect(0, 0, W, H);

      // subtle vignette glow on particles pass (no heavy shadows)
      ctx.globalAlpha = 1;
      ctx.fillStyle = "white";

      let allClose = true;

      // Spring-ish easing into targets
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const dx = p.tx - p.x;
        const dy = p.ty - p.y;

        // spring stiffness & damping tuned for “slow, premium” feel
        p.vx += dx * 0.020;
        p.vy += dy * 0.020;
        p.vx *= 0.90;
        p.vy *= 0.90;

        p.x += p.vx;
        p.y += p.vy;

        // proximity check
        if (Math.abs(dx) > 0.6 || Math.abs(dy) > 0.6) allClose = false;

        // particle size with slight breathing
        const size = 1.2 + Math.abs(Math.sin((t + i * 7) * 0.002)) * 0.7;
        ctx.fillRect(p.x, p.y, size, size);
      }

      // consider settled after a short time of allClose
      if (allClose && settledAt === 0) settledAt = t;
      if (settledAt && t - settledAt > 1500 && !done && pageLoaded) {
        done = true;
        // fade the overlay
        setHiding(true);
        setTimeout(() => setUnmounted(true), 900);
      }
    };

    const loop = (now) => {
      rafRef.current = requestAnimationFrame(loop);
      // small warmup delay (particles drifting in before forming)
      if (now - startAt < 200) return draw(now);
      draw(now);
    };

    const handleResize = () => {
      // Avoid expensive full resample while anim is running; keep size stable.
      // If you prefer, you can debounce and rebuild on resize.
    };

    const start = async () => {
      if (prefersReduced) {
        // minimal motion: draw logo as image, quick fade
        const ctx2 = canvas.getContext("2d");
        const rect = stage.getBoundingClientRect();
        canvas.width = Math.floor(rect.width * devicePixelRatio);
        canvas.height = Math.floor(rect.height * devicePixelRatio);
        ctx2.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);

        const img = await loadImage(logoUrl);
        const { dw, dh } = fitContain(img.width, img.height, rect.width * 0.78, rect.height * 0.48);
        ctx2.clearRect(0, 0, rect.width, rect.height);
        ctx2.drawImage(img, (rect.width - dw) / 2, (rect.height - dh) / 2, dw, dh);

        setTimeout(() => {
          setHiding(true);
          setTimeout(() => setUnmounted(true), 600);
        }, 700);
        return;
      }

      await buildTargets();
      initParticles();
      rafRef.current = requestAnimationFrame(loop);
    };

    start();
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("load", onLoad);
    };
  }, []);

  if (unmounted) return null;

  return (
    <div
      id="app-loader"
      className={`particle-logo-loader ${hiding ? "is-hiding" : ""}`}
      role="status"
      aria-live="polite"
      aria-label="Artiphishell is loading"
    >
      {/* Background ambience (your existing style) */}
      <div className="loader-bg">
        <div className="orb o1" />
        <div className="orb o2" />
        <div className="grid" />
      </div>

      {/* Stage container (sizes canvas responsively) */}
      <div className="loader-stage particle-stage" ref={stageRef}>
        <canvas ref={canvasRef} className="particle-canvas" />
      </div>
    </div>
  );
}

/* ---------- helpers ---------- */

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function fitContain(iw, ih, mw, mh) {
  const r = Math.min(mw / iw, mh / ih);
  return { dw: iw * r, dh: ih * r };
}
