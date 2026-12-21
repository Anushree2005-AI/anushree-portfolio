import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

export type WelcomeAnnotation = {
  name: string;
  gloss: string;
};

type AnnotationSpec = {
  name: string;
  gloss: string;
  content: ReactNode;
  word?: boolean;
  slug: string;
};

const ANNOTATIONS: AnnotationSpec[] = [
  {
    name: "ATTENTION",
    gloss: "where the model looks",
    content: "attention(Q, K, V)",
    slug: "attention",
  },
  {
    name: "SOFTMAX",
    gloss: "scores become certainty",
    content: "softmax(z)",
    slug: "softmax",
  },
  {
    name: "ACTIVATION",
    gloss: "a weighted signal fires",
    content: "σ(Wx + b)",
    slug: "activation",
  },
  {
    name: "GRADIENT",
    gloss: "the direction of learning",
    content: "∇θ L",
    slug: "gradient",
  },
  {
    name: "PERCEPTION",
    gloss: "signal becomes meaning",
    content: "perception",
    word: true,
    slug: "perception",
  },
  {
    name: "MEMORY",
    gloss: "context persists",
    content: "memory",
    word: true,
    slug: "memory",
  },
  {
    name: "INFERENCE",
    gloss: "a distribution over answers",
    content: "p(y | x; θ)",
    slug: "inference",
  },
  {
    name: "ARGMAX",
    gloss: "the chosen answer",
    content: "argmax",
    slug: "argmax",
  },
];

const TAU = Math.PI * 2;
const BURST_SECONDS = 1.9;

type WelcomeAnnotationsProps = {
  reducedMotion: boolean;
  burstKey: number;
  onHover: (annotation: WelcomeAnnotation | null) => void;
  onActivate: () => void;
};

export default function WelcomeAnnotations({
  reducedMotion,
  burstKey,
  onHover,
  onActivate,
}: WelcomeAnnotationsProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const labelsRef = useRef<Array<HTMLSpanElement | null>>([]);
  const hoveredRef = useRef<number | null>(null);
  const visibleRef = useRef<number[]>([]);
  const sizeRef = useRef({
    width: 0,
    height: 0,
    maxLabelWidth: 160,
    maxLabelHeight: 26,
  });
  const burstStartRef = useRef(-Infinity);
  const [hovered, setHovered] = useState<number | null>(null);

  useEffect(() => {
    if (burstKey <= 0) return;
    burstStartRef.current = performance.now();
  }, [burstKey]);

  const measure = useCallback(() => {
    const root = rootRef.current;
    if (!root) return;

    const rect = root.getBoundingClientRect();
    const visible: number[] = [];
    let maxLabelWidth = 0;
    let maxLabelHeight = 0;

    labelsRef.current.forEach((label, index) => {
      if (!label) return;

      const width = label.offsetWidth;
      const height = label.offsetHeight;

      if (width > 0 && height > 0) {
        visible.push(index);
        maxLabelWidth = Math.max(maxLabelWidth, width);
        maxLabelHeight = Math.max(maxLabelHeight, height);
      }
    });

    sizeRef.current = {
      width: rect.width,
      height: rect.height,
      maxLabelWidth: maxLabelWidth || 160,
      maxLabelHeight: maxLabelHeight || 26,
    };
    visibleRef.current = visible;
  }, []);

  const applyPositions = useCallback((rotation: number) => {
    const { width, height, maxLabelWidth, maxLabelHeight } = sizeRef.current;
    if (!width || !height) return;

    const visible = visibleRef.current;
    const visibleCount = visible.length || ANNOTATIONS.length;
    const radiusX = Math.max(
      28,
      Math.min(width * 0.37, width / 2 - maxLabelWidth / 2 - 10),
    );
    const radiusY = Math.max(
      24,
      Math.min(height * 0.4, height / 2 - maxLabelHeight / 2 - 26),
    );

    labelsRef.current.forEach((label, index) => {
      if (!label) return;

      const rank = visible.indexOf(index);
      const baseAngle =
        rank === -1 ? 0 : (rank / visibleCount) * TAU - Math.PI / 2;
      const angle = rotation + baseAngle;
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      const shape = 0.72;
      const x = Math.sign(cos) * Math.abs(cos) ** shape * radiusX;
      const y = Math.sign(sin) * Math.abs(sin) ** shape * radiusY;
      const depth = (sin + 1) / 2;
      const isHovered = hoveredRef.current === index;
      const scale = 0.9 + depth * 0.14 + (isHovered ? 0.09 : 0);
      const opacity = isHovered ? 1 : 0.62 + depth * 0.33;

      label.style.transform = `translate3d(calc(-50% + ${x.toFixed(
        2,
      )}px), calc(-50% + ${y.toFixed(2)}px), 0) scale(${scale.toFixed(3)})`;
      label.style.opacity = opacity.toFixed(3);
      label.style.zIndex = String(
        Math.round(depth * 10) + (isHovered ? 20 : 0),
      );
    });
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(root);
    labelsRef.current.forEach((label) => {
      if (label) observer.observe(label);
    });

    document.fonts?.ready.then(measure).catch(() => undefined);

    return () => observer.disconnect();
  }, [measure]);

  useEffect(() => {
    if (reducedMotion) {
      applyPositions(0);

      const reapply = () => {
        measure();
        applyPositions(0);
      };

      const timer = window.setTimeout(reapply, 320);
      const onResize = () => reapply();

      window.addEventListener("resize", onResize);
      document.fonts?.ready.then(reapply).catch(() => undefined);

      return () => {
        window.clearTimeout(timer);
        window.removeEventListener("resize", onResize);
      };
    }

    let frame = 0;
    let rotation = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const delta = Math.min((now - last) / 1000, 0.05);
      last = now;

      const burstAge = (now - burstStartRef.current) / 1000;
      const burst =
        burstAge >= 0 && burstAge < BURST_SECONDS
          ? (1 - burstAge / BURST_SECONDS) ** 2
          : 0;
      const hoverDamping = hoveredRef.current === null ? 1 : 0.28;
      const speed = 0.14 * hoverDamping * (1 + burst * 6.5);

      rotation += speed * delta;
      applyPositions(rotation);
      frame = window.requestAnimationFrame(tick);
    };

    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [applyPositions, measure, reducedMotion]);

  const handleEnter = (index: number) => {
    hoveredRef.current = index;
    setHovered(index);
    onHover({
      name: ANNOTATIONS[index].name,
      gloss: ANNOTATIONS[index].gloss,
    });
  };

  const handleLeave = () => {
    hoveredRef.current = null;
    setHovered(null);
    onHover(null);
  };

  return (
    <div ref={rootRef} className="welcome-annotations" aria-hidden="true">
      {ANNOTATIONS.map((annotation, index) => (
        <span
          key={annotation.slug}
          ref={(node) => {
            labelsRef.current[index] = node;
          }}
          className={[
            "welcome-formula",
            annotation.word ? "welcome-word" : "",
            `welcome-annotation-${annotation.slug}`,
            hovered === index ? "is-hovered" : "",
          ]
            .filter(Boolean)
            .join(" ")}
          onPointerEnter={() => handleEnter(index)}
          onPointerLeave={handleLeave}
          onClick={onActivate}
        >
          {annotation.content}
        </span>
      ))}
    </div>
  );
}
