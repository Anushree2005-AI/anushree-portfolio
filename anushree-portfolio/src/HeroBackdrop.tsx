import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "./hooks/usePrefersReducedMotion";

type Depth = 0 | 1 | 2;
type PaletteName = "olive" | "clay" | "brass" | "forest";

interface LaneConfig {
  base: number;
  amp: number;
  freq: number;
  phase: number;
  drift: number;
  depth: Depth;
  color: PaletteName;
  alpha: number;
  width: number;
  particles: number;
  speed: number;
}

interface Particle {
  t: number;
  speed: number;
  size: number;
  alpha: number;
  trail: number;
}

type Lane = Omit<LaneConfig, "particles"> & {
  particles: Particle[];
};

interface Connection {
  a: Lane;
  b: Lane;
  ta: number;
  tb: number;
  born: number;
  duration: number;
  color: PaletteName;
  bend: number;
}

const PALETTE: Record<PaletteName, string> = {
  olive: "112, 122, 84",
  clay: "188, 121, 88",
  brass: "160, 130, 84",
  forest: "48, 79, 59",
};

const LANE_CONFIGS: LaneConfig[] = [
  {
    base: 0.09,
    amp: 0.035,
    freq: 1.05,
    phase: 0.4,
    drift: 0.03,
    depth: 0,
    color: "olive",
    alpha: 0.07,
    width: 0.6,
    particles: 2,
    speed: 0.016,
  },
  {
    base: 0.15,
    amp: 0.075,
    freq: 1.25,
    phase: 2.1,
    drift: -0.05,
    depth: 2,
    color: "forest",
    alpha: 0.14,
    width: 1.15,
    particles: 3,
    speed: 0.044,
  },
  {
    base: 0.22,
    amp: 0.05,
    freq: 1.55,
    phase: 3.6,
    drift: 0.04,
    depth: 1,
    color: "clay",
    alpha: 0.105,
    width: 0.85,
    particles: 3,
    speed: 0.029,
  },
  {
    base: 0.29,
    amp: 0.03,
    freq: 0.95,
    phase: 5.2,
    drift: -0.03,
    depth: 0,
    color: "brass",
    alpha: 0.06,
    width: 0.55,
    particles: 2,
    speed: 0.018,
  },
  {
    base: 0.36,
    amp: 0.06,
    freq: 1.15,
    phase: 1.4,
    drift: 0.05,
    depth: 1,
    color: "olive",
    alpha: 0.1,
    width: 0.8,
    particles: 3,
    speed: 0.026,
  },
  {
    base: 0.42,
    amp: 0.065,
    freq: 1.4,
    phase: 4.4,
    drift: -0.04,
    depth: 2,
    color: "clay",
    alpha: 0.15,
    width: 1.1,
    particles: 3,
    speed: 0.04,
  },
  {
    base: 0.48,
    amp: 0.04,
    freq: 1.2,
    phase: 2.7,
    drift: 0.03,
    depth: 0,
    color: "forest",
    alpha: 0.065,
    width: 0.6,
    particles: 2,
    speed: 0.017,
  },
  {
    base: 0.54,
    amp: 0.05,
    freq: 1.05,
    phase: 0.9,
    drift: -0.04,
    depth: 1,
    color: "brass",
    alpha: 0.1,
    width: 0.85,
    particles: 3,
    speed: 0.031,
  },
  {
    base: 0.6,
    amp: 0.07,
    freq: 1.3,
    phase: 3.1,
    drift: 0.04,
    depth: 2,
    color: "olive",
    alpha: 0.14,
    width: 1.2,
    particles: 3,
    speed: 0.042,
  },
  {
    base: 0.66,
    amp: 0.032,
    freq: 1.35,
    phase: 5.0,
    drift: -0.03,
    depth: 0,
    color: "olive",
    alpha: 0.065,
    width: 0.55,
    particles: 2,
    speed: 0.015,
  },
  {
    base: 0.72,
    amp: 0.055,
    freq: 1.15,
    phase: 1.8,
    drift: 0.04,
    depth: 1,
    color: "clay",
    alpha: 0.105,
    width: 0.8,
    particles: 3,
    speed: 0.027,
  },
  {
    base: 0.78,
    amp: 0.06,
    freq: 1.05,
    phase: 4.9,
    drift: -0.03,
    depth: 2,
    color: "brass",
    alpha: 0.145,
    width: 1.05,
    particles: 3,
    speed: 0.038,
  },
  {
    base: 0.84,
    amp: 0.038,
    freq: 1.2,
    phase: 3.3,
    drift: 0.03,
    depth: 0,
    color: "clay",
    alpha: 0.065,
    width: 0.6,
    particles: 2,
    speed: 0.016,
  },
  {
    base: 0.9,
    amp: 0.05,
    freq: 1.3,
    phase: 0.2,
    drift: -0.04,
    depth: 1,
    color: "forest",
    alpha: 0.11,
    width: 0.9,
    particles: 3,
    speed: 0.03,
  },
  {
    base: 0.95,
    amp: 0.07,
    freq: 1.1,
    phase: 2.4,
    drift: 0.04,
    depth: 2,
    color: "olive",
    alpha: 0.13,
    width: 1.05,
    particles: 3,
    speed: 0.046,
  },
];

function seeded(seed: number) {
  const value = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return value - Math.floor(value);
}

const LANES: Lane[] = LANE_CONFIGS.map((config, laneIndex) => ({
  ...config,
  particles: Array.from({ length: config.particles }, (_, index) => {
    const seed = laneIndex * 37 + index * 19 + 11;
    const baseSize = config.depth === 2 ? 1.7 : config.depth === 1 ? 1.3 : 1;

    return {
      t: -0.06 + seeded(seed) * 1.12,
      speed: config.speed * (0.82 + seeded(seed + 1) * 0.4),
      size: baseSize + seeded(seed + 2) * 0.7,
      alpha: Math.min(
        0.62,
        0.28 + config.alpha * 1.6 + seeded(seed + 3) * 0.1,
      ),
      trail: 0.025 + seeded(seed + 4) * 0.025,
    };
  }),
}));

const LANES_BY_DEPTH: Record<Depth, Lane[]> = {
  0: LANES.filter((lane) => lane.depth === 0),
  1: LANES.filter((lane) => lane.depth === 1),
  2: LANES.filter((lane) => lane.depth === 2),
};

function laneY(lane: Lane, u: number, height: number) {
  const primary =
    Math.sin(u * Math.PI * 2 * lane.freq + lane.phase) * lane.amp;
  const secondary =
    Math.sin(
      u * Math.PI * 2 * lane.freq * 2.7 + lane.phase * 1.7,
    ) *
    lane.amp *
    0.22;

  return (
    (lane.base + lane.drift * (u - 0.5) + primary + secondary) * height
  );
}

function lanePoint(lane: Lane, u: number, width: number, height: number) {
  return { x: u * width, y: laneY(lane, u, height) };
}

function cubicPoint(
  x1: number,
  y1: number,
  c1x: number,
  c1y: number,
  c2x: number,
  c2y: number,
  x2: number,
  y2: number,
  t: number,
) {
  const inverse = 1 - t;
  const a = inverse * inverse * inverse;
  const b = 3 * inverse * inverse * t;
  const c = 3 * inverse * t * t;
  const d = t * t * t;

  return {
    x: a * x1 + b * c1x + c * c2x + d * x2,
    y: a * y1 + b * c1y + c * c2y + d * y2,
  };
}

export default function HeroBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReduced = usePrefersReducedMotion();
  const pointerTargetRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const ctx = context;
    const reduced = prefersReduced;
    const pointer = { x: 0, y: 0 };
    const connections: Connection[] = [];

    let width = 1;
    let height = 1;
    let dpr = 1;
    let frame = 0;
    let last = performance.now();
    let elapsed = 0;
    let connectionTimer = 0.9;
    let running = false;
    let onScreen = true;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const parallax = (depth: Depth) => {
      const amount = depth === 0 ? 5 : depth === 1 ? 10 : 17;
      return {
        x: -pointer.x * amount,
        y: -pointer.y * amount * 0.65,
      };
    };

    const drawBridge = (
      a: Lane,
      b: Lane,
      ta: number,
      tb: number,
      alpha: number,
      color: PaletteName,
      bend: number,
      pulse?: number,
    ) => {
      const offsetA = parallax(a.depth);
      const offsetB = parallax(b.depth);
      const pointA = lanePoint(a, ta, width, height);
      const pointB = lanePoint(b, tb, width, height);
      const x1 = pointA.x + offsetA.x;
      const y1 = pointA.y + offsetA.y;
      const x2 = pointB.x + offsetB.x;
      const y2 = pointB.y + offsetB.y;
      const controlX = (x1 + x2) / 2 + bend;
      const rgb = PALETTE[color];

      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.bezierCurveTo(controlX, y1, controlX, y2, x2, y2);
      ctx.strokeStyle = `rgba(${rgb}, ${alpha})`;
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.fillStyle = `rgba(${rgb}, ${Math.min(0.68, alpha * 1.2)})`;
      ctx.beginPath();
      ctx.arc(x1, y1, 1.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x2, y2, 1.5, 0, Math.PI * 2);
      ctx.fill();

      if (pulse !== undefined) {
        const packet = cubicPoint(
          x1,
          y1,
          controlX,
          y1,
          controlX,
          y2,
          x2,
          y2,
          Math.max(0, Math.min(1, pulse)),
        );
        ctx.beginPath();
        ctx.arc(packet.x, packet.y, 1.8, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${Math.min(0.72, alpha * 1.5)})`;
        ctx.fill();
      }
    };

    const spawnConnection = () => {
      const pick = 1 + Math.floor(Math.random() * (LANES.length - 2));
      const ta = 0.12 + Math.random() * 0.72;
      const tb = Math.max(
        0.08,
        Math.min(0.92, ta + (Math.random() - 0.5) * 0.14),
      );
      const colors: PaletteName[] = ["brass", "olive", "clay"];

      connections.push({
        a: LANES[pick],
        b: LANES[pick + 1],
        ta,
        tb,
        born: elapsed,
        duration: 3.2 + Math.random() * 1.6,
        color: colors[pick % colors.length],
        bend: 22 + Math.random() * 34,
      });
    };

    const clearCenter = () => {
      const mobile = width < 640;
      const cx = width / 2;
      const cy = height * (mobile ? 0.38 : 0.45);
      const rx = width * (mobile ? 0.44 : 0.28);
      const ry = height * (mobile ? 0.25 : 0.34);

      ctx.save();
      ctx.globalCompositeOperation = "destination-out";
      ctx.translate(cx, cy);
      ctx.scale(1, ry / rx);

      const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
      gradient.addColorStop(0, "rgba(0, 0, 0, 0.9)");
      gradient.addColorStop(0.56, "rgba(0, 0, 0, 0.82)");
      gradient.addColorStop(0.82, "rgba(0, 0, 0, 0.3)");
      gradient.addColorStop(1, "rgba(0, 0, 0, 0)");

      ctx.fillStyle = gradient;
      ctx.fillRect(-rx, -rx, rx * 2, rx * 2);
      ctx.restore();
    };

    const drawFrame = (delta: number) => {
      ctx.clearRect(0, 0, width, height);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      if (!reduced) {
        const ease = 1 - Math.exp(-delta * 2.2);
        pointer.x += (pointerTargetRef.current.x - pointer.x) * ease;
        pointer.y += (pointerTargetRef.current.y - pointer.y) * ease;

        for (const lane of LANES) {
          for (const particle of lane.particles) {
            particle.t += particle.speed * delta;
            if (particle.t > 1.1) {
              particle.t = -0.1;
            }
          }
        }

        connectionTimer -= delta;
        if (connectionTimer <= 0 && connections.length < 3) {
          spawnConnection();
          connectionTimer = 1.8 + Math.random() * 1.6;
        }

        for (let index = connections.length - 1; index >= 0; index -= 1) {
          if (elapsed - connections[index].born >= connections[index].duration) {
            connections.splice(index, 1);
          }
        }
      }

      const mobileAlpha = width < 620 ? 0.82 : 1;

      for (const depth of [0, 1, 2] as const) {
        const offset = parallax(depth);

        for (const lane of LANES_BY_DEPTH[depth]) {
          ctx.beginPath();

          for (let step = 0; step <= 42; step += 1) {
            const u = -0.08 + (step / 42) * 1.16;
            const x = u * width + offset.x;
            const y = laneY(lane, u, height) + offset.y;

            if (step === 0) {
              ctx.moveTo(x, y);
            } else {
              ctx.lineTo(x, y);
            }
          }

          ctx.strokeStyle = `rgba(${PALETTE[lane.color]}, ${
            lane.alpha * mobileAlpha
          })`;
          ctx.lineWidth = lane.width;
          ctx.stroke();
        }
      }

      if (reduced) {
        drawBridge(LANES[1], LANES[2], 0.28, 0.34, 0.24, "brass", 30);
        drawBridge(LANES[9], LANES[10], 0.62, 0.58, 0.2, "olive", -28);
      } else {
        for (const connection of connections) {
          const progress = Math.max(
            0,
            Math.min(1, (elapsed - connection.born) / connection.duration),
          );
          const envelope = Math.pow(Math.sin(Math.PI * progress), 1.5);

          drawBridge(
            connection.a,
            connection.b,
            connection.ta,
            connection.tb,
            envelope * 0.5,
            connection.color,
            connection.bend,
            Math.min(1, progress * 1.45),
          );
        }
      }

      for (const depth of [0, 1, 2] as const) {
        const offset = parallax(depth);

        for (const lane of LANES_BY_DEPTH[depth]) {
          const rgb = PALETTE[lane.color];

          for (const particle of lane.particles) {
            const head = lanePoint(lane, particle.t, width, height);
            const tail = lanePoint(
              lane,
              particle.t - particle.trail,
              width,
              height,
            );
            const radius = particle.size * (width < 620 ? 0.9 : 1);

            ctx.beginPath();
            ctx.moveTo(tail.x + offset.x, tail.y + offset.y);
            ctx.lineTo(head.x + offset.x, head.y + offset.y);
            ctx.strokeStyle = `rgba(${rgb}, ${
              particle.alpha * 0.3 * mobileAlpha
            })`;
            ctx.lineWidth = 0.9;
            ctx.stroke();

            ctx.beginPath();
            ctx.arc(
              head.x + offset.x,
              head.y + offset.y,
              radius,
              0,
              Math.PI * 2,
            );
            ctx.fillStyle = `rgba(${rgb}, ${particle.alpha * mobileAlpha})`;
            ctx.fill();
          }
        }
      }

      clearCenter();
    };

    const loop = (now: number) => {
      if (!running) return;

      const delta = Math.min((now - last) / 1000, 0.05);
      last = now;
      elapsed += delta;
      drawFrame(delta);
      frame = window.requestAnimationFrame(loop);
    };

    const start = () => {
      if (running || reduced || !onScreen || document.hidden) return;
      running = true;
      last = performance.now();
      frame = window.requestAnimationFrame(loop);
    };

    const stop = () => {
      running = false;
      window.cancelAnimationFrame(frame);
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") {
        pointerTargetRef.current = { x: 0, y: 0 };
        return;
      }

      pointerTargetRef.current = {
        x: (event.clientX / window.innerWidth - 0.5) * 2,
        y: (event.clientY / window.innerHeight - 0.5) * 2,
      };
    };

    const resetPointer = () => {
      pointerTargetRef.current = { x: 0, y: 0 };
    };

    const handleVisibility = () => {
      if (document.hidden) {
        stop();
      } else {
        start();
      }
    };

    resize();

    if (reduced) {
      drawFrame(0);
    } else {
      window.addEventListener("pointermove", handlePointerMove, {
        passive: true,
      });
      window.addEventListener("blur", resetPointer);
      document.addEventListener("visibilitychange", handleVisibility);
    }

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (reduced) {
        drawFrame(0);
      }
    });
    resizeObserver.observe(canvas);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        onScreen = entries[0]?.isIntersecting ?? true;
        if (onScreen) {
          start();
        } else {
          stop();
        }
      },
      { threshold: 0.01 },
    );
    intersectionObserver.observe(canvas);

    if (!reduced) {
      start();
    }

    return () => {
      stop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("blur", resetPointer);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [prefersReduced]);

  return (
    <div className="hero-backdrop" aria-hidden="true">
      <span className="hero-backdrop-base" />
      <canvas ref={canvasRef} className="hero-backdrop-canvas" />

      <div className="hero-backdrop-wordmark">
        <span
          className="hero-backdrop-wordmark-text"
          data-text="AI ENGINEER"
        >
          AI ENGINEER
        </span>
      </div>

      <span className="hero-backdrop-label hero-backdrop-label-left">
        INTELLIGENT DATA FLOW / 04
      </span>
      <span className="hero-backdrop-label hero-backdrop-label-right">
        INFORMATION IN MOTION / 2026
      </span>

      <svg
        className="hero-backdrop-grain"
        viewBox="0 0 400 400"
        preserveAspectRatio="none"
        focusable="false"
      >
        <filter id="hero-preview-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.85"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect
          width="400"
          height="400"
          filter="url(#hero-preview-grain)"
          opacity="0.5"
        />
      </svg>
    </div>
  );
}
