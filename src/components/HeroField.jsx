import { useEffect, useRef, useState } from "react";

/**
 * The hero figure: a cloud of points that turns in 3D and morphs between shapes. It tilts
 * toward the pointer, points scatter away from the cursor, and a click bursts it into the
 * next shape. Plain canvas, no libraries. It pauses off screen and in background tabs, and
 * draws one still frame when the visitor prefers reduced motion.
 */

const COUNT = 1600;
const SHAPE_SECONDS = 6;
const TAU = Math.PI * 2;

/** Deterministic noise in [0, 1) so the server and every visit draw the same shapes. */
function hash(i) {
  const s = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
  return s - Math.floor(s);
}

const SHAPES = [
  {
    name: "sphere",
    point(i) {
      const y = 1 - ((i + 0.5) / COUNT) * 2;
      const r = Math.sqrt(1 - y * y);
      const t = i * 2.399963;
      return [Math.cos(t) * r, y, Math.sin(t) * r];
    },
  },
  {
    name: "galaxy",
    point(i) {
      const arm = i % 3;
      const d = Math.pow(hash(i), 0.7);
      const a = d * 7 + (arm * TAU) / 3 + (hash(i + 7) - 0.5) * 0.5;
      const spread = (hash(i + 3) - 0.5) * 0.18 * (1.2 - d);
      return [Math.cos(a) * d * 1.1, spread, Math.sin(a) * d * 1.1];
    },
  },
  {
    name: "torus",
    point(i) {
      const ring = 64;
      const u = ((i % ring) / ring) * TAU;
      const v = (Math.floor(i / ring) / (COUNT / ring)) * TAU;
      const R = 0.72;
      const r = 0.3;
      return [(R + r * Math.cos(v)) * Math.cos(u), r * Math.sin(v), (R + r * Math.cos(v)) * Math.sin(u)];
    },
  },
  {
    name: "double helix",
    point(i) {
      const strandPoints = 1200;
      if (i < strandPoints) {
        const strand = i % 2;
        const t = Math.floor(i / 2) / (strandPoints / 2);
        const a = t * TAU * 2.2 + strand * Math.PI;
        return [Math.cos(a) * 0.45, t * 2 - 1, Math.sin(a) * 0.45];
      }
      const k = i - strandPoints;
      const rungs = 20;
      const perRung = (COUNT - strandPoints) / rungs;
      const rung = Math.floor(k / perRung);
      const f = (k % perRung) / (perRung - 1);
      const t = (rung + 0.5) / rungs;
      const a = t * TAU * 2.2;
      const x0 = Math.cos(a) * 0.45;
      const z0 = Math.sin(a) * 0.45;
      return [x0 - 2 * x0 * f, t * 2 - 1, z0 - 2 * z0 * f];
    },
  },
  {
    name: "wave",
    point(i) {
      const side = 40;
      const gx = (i % side) / (side - 1);
      const gz = Math.floor(i / side) / (COUNT / side - 1);
      const x = gx * 2 - 1;
      const z = gz * 2 - 1;
      const r = Math.sqrt(x * x + z * z);
      return [x * 0.95, Math.cos(r * 6) * 0.16 * (1.3 - r), z * 0.95];
    },
  },
];

const TARGETS = SHAPES.map((shape) => {
  const out = new Float32Array(COUNT * 3);
  for (let i = 0; i < COUNT; i += 1) out.set(shape.point(i), i * 3);
  return out;
});

/** Turns any CSS colour into [r, g, b] by letting the canvas normalise it. */
function toRgb(ctx, value, fallback) {
  ctx.fillStyle = fallback;
  ctx.fillStyle = value.trim() || fallback;
  const hex = ctx.fillStyle;
  if (!hex.startsWith("#")) return [167, 139, 250];
  return [1, 3, 5].map((p) => parseInt(hex.slice(p, p + 2), 16));
}

function prefersReducedMotion() {
  try {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return true;
  }
}

export function HeroField() {
  const canvasRef = useRef(null);
  const nextRef = useRef(() => {});
  const [shapeIndex, setShapeIndex] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return undefined;

    const still = prefersReducedMotion();
    const pos = new Float32Array(TARGETS[0]);
    const speed = new Float32Array(COUNT);
    for (let i = 0; i < COUNT; i += 1) speed[i] = 0.035 + hash(i + 11) * 0.05;

    let shape = 0;
    let shapeStartedAt = performance.now();
    let width = 0;
    let height = 0;
    let dpr = 1;
    let spin = 0.6;
    let tiltX = 0;
    let tiltY = 0;
    let aimX = 0;
    let aimY = 0;
    let pointer = null;
    let burst = 0;
    let palette = [];
    let additive = false;
    let visible = true;
    let frame = 0;
    let last = performance.now();

    const readColours = () => {
      const styles = getComputedStyle(canvas);
      const a = toRgb(ctx, styles.getPropertyValue("--color-accent"), "#A78BFA");
      const b = toRgb(ctx, styles.getPropertyValue("--field-alt"), "#F472B6");
      palette = Array.from({ length: 12 }, (_, k) => {
        const f = k / 11;
        return `rgb(${a.map((c, j) => Math.round(c + (b[j] - c) * f)).join(",")})`;
      });
      additive = document.documentElement.getAttribute("data-theme") !== "light";
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    };

    const goTo = (index) => {
      shape = index % SHAPES.length;
      shapeStartedAt = performance.now();
      setShapeIndex(shape);
      if (still) pos.set(TARGETS[shape]);
    };

    nextRef.current = () => {
      burst = 1;
      goTo(shape + 1);
      if (still) draw(performance.now());
    };

    function draw(now) {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      if (!still) {
        if (now - shapeStartedAt > SHAPE_SECONDS * 1000) goTo(shape + 1);
        const target = TARGETS[shape];
        for (let k = 0; k < COUNT * 3; k += 1) {
          pos[k] += (target[k] - pos[k]) * speed[(k / 3) | 0] * (dt * 60);
        }
        spin += dt * 0.35;
        tiltX += (aimX - tiltX) * 0.05;
        tiltY += (aimY - tiltY) * 0.05;
        burst *= 0.92;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = additive ? "lighter" : "source-over";

      const cy = Math.cos(spin + tiltY);
      const sy = Math.sin(spin + tiltY);
      const ax = -0.35 + tiltX;
      const cx = Math.cos(ax);
      const sx = Math.sin(ax);
      const scale = Math.min(width, height) * 0.45 * (1 + burst * 0.18);
      const midX = width / 2;
      const midY = height / 2;
      const breathe = now / 1000;

      for (let i = 0; i < COUNT; i += 1) {
        let x = pos[i * 3];
        let y = pos[i * 3 + 1];
        let z = pos[i * 3 + 2];
        if (!still) {
          const wobble = 0.012 * Math.sin(breathe * 1.3 + i * 0.37);
          x += wobble;
          y += wobble * 0.6;
        }
        const x1 = x * cy - z * sy;
        const z1 = x * sy + z * cy;
        const y2 = y * cx - z1 * sx;
        const z2 = y * sx + z1 * cx;

        const persp = 2.8 / (2.8 + z2);
        let px = midX + x1 * scale * persp;
        let py = midY + y2 * scale * persp;

        if (pointer) {
          const dx = px - pointer.x;
          const dy = py - pointer.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 4900 && d2 > 0.01) {
            const d = Math.sqrt(d2);
            const push = (1 - d / 70) * 22;
            px += (dx / d) * push;
            py += (dy / d) * push;
          }
        }

        const depth = (1 - z2) / 2;
        ctx.globalAlpha = 0.18 + depth * 0.75;
        ctx.fillStyle = palette[Math.max(0, Math.min(11, Math.round(((y + 1) / 2) * 11)))];
        const size = 0.7 + depth * 1.5;
        ctx.beginPath();
        ctx.arc(px, py, size, 0, TAU);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
    }

    const loop = (now) => {
      frame = 0;
      if (!visible || document.hidden) return;
      draw(now);
      frame = requestAnimationFrame(loop);
    };
    const start = () => {
      if (still || frame) return;
      last = performance.now();
      frame = requestAnimationFrame(loop);
    };

    readColours();
    resize();
    draw(performance.now());

    const onMove = (event) => {
      const box = canvas.getBoundingClientRect();
      pointer = { x: event.clientX - box.left, y: event.clientY - box.top };
      aimY = (pointer.x / box.width - 0.5) * 0.8;
      aimX = (pointer.y / box.height - 0.5) * 0.6;
    };
    const onLeave = () => {
      pointer = null;
      aimX = 0;
      aimY = 0;
    };
    const onClick = () => nextRef.current();

    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);
    canvas.addEventListener("click", onClick);

    const sizeObserver = new ResizeObserver(() => {
      resize();
      if (still || !frame) draw(performance.now());
    });
    sizeObserver.observe(canvas);

    const themeObserver = new MutationObserver(() => {
      readColours();
      if (still || !frame) draw(performance.now());
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    const viewObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });
    viewObserver.observe(canvas);

    const onVisibility = () => {
      if (!document.hidden) start();
    };
    document.addEventListener("visibilitychange", onVisibility);
    start();

    return () => {
      cancelAnimationFrame(frame);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      canvas.removeEventListener("click", onClick);
      sizeObserver.disconnect();
      themeObserver.disconnect();
      viewObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  const next = SHAPES[(shapeIndex + 1) % SHAPES.length].name;
  return (
    <div className="hero-field">
      <canvas ref={canvasRef} className="hero-field-canvas" aria-hidden="true" />
      <button type="button" className="hero-field-hint" onClick={() => nextRef.current()}>
        <span className="hero-field-shape">{SHAPES[shapeIndex].name}</span>
        <span aria-hidden="true"> · </span>
        click to morph into {next}
      </button>
    </div>
  );
}

export default HeroField;
