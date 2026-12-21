import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { ArrowUpRight } from "lucide-react";
import WelcomeAnnotations, {
  type WelcomeAnnotation,
} from "./WelcomeAnnotations";
import WelcomeBackdrop from "./WelcomeBackdrop";
import WelcomeBrain from "./WelcomeBrain";
import { profile } from "./data/profile";
import { usePrefersReducedMotion } from "./hooks/usePrefersReducedMotion";
import "./WelcomeScreen.css";

const EXIT_DURATION = 860;
const HANDLE_PARTS = profile.handle.split(".");

type WelcomeScreenProps = {
  onEnter: () => void;
};

function WelcomeScreen({ onEnter }: WelcomeScreenProps) {
  const reducedMotion = usePrefersReducedMotion();
  const [isReady, setIsReady] = useState(false);
  const [isLeaving, setIsLeaving] = useState(false);
  const [annotation, setAnnotation] = useState<WelcomeAnnotation | null>(null);
  const [burstKey, setBurstKey] = useState(0);
  const [isBursting, setIsBursting] = useState(false);
  const [brainPulse, setBrainPulse] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const enterRef = useRef<HTMLButtonElement>(null);
  const enterInnerRef = useRef<HTMLSpanElement>(null);
  const timerRef = useRef<number | null>(null);
  const burstTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setIsReady(true));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const { body, documentElement } = document;
    const scrollbar = window.innerWidth - documentElement.clientWidth;
    const previousOverflow = body.style.overflow;
    const previousPadding = body.style.paddingRight;

    body.style.overflow = "hidden";
    if (scrollbar > 0) {
      body.style.paddingRight = `${scrollbar}px`;
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });

    return () => {
      body.style.overflow = previousOverflow;
      body.style.paddingRight = previousPadding;
    };
  }, []);

  useEffect(() => {
    enterRef.current?.focus();
  }, []);

  useEffect(
    () => () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      if (burstTimerRef.current !== null) {
        window.clearTimeout(burstTimerRef.current);
      }
    },
    [],
  );

  const triggerBurst = useCallback(() => {
    setBurstKey((value) => value + 1);
    setIsBursting(true);

    if (burstTimerRef.current !== null) {
      window.clearTimeout(burstTimerRef.current);
    }

    burstTimerRef.current = window.setTimeout(
      () => setIsBursting(false),
      950,
    );
  }, []);

  const handleAnnotationHover = useCallback(
    (next: WelcomeAnnotation | null) => {
      setAnnotation(next);
      if (next) {
        setBrainPulse((value) => value + 1);
      }
    },
    [],
  );

  const handleAnnotationActivate = useCallback(() => {
    setBrainPulse((value) => value + 1);
    triggerBurst();
  }, [triggerBurst]);

  const handlePointerMove = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      if (reducedMotion || event.pointerType === "touch") return;

      rootRef.current?.style.setProperty(
        "--welcome-mx",
        `${(event.clientX / window.innerWidth) * 100}%`,
      );
      rootRef.current?.style.setProperty(
        "--welcome-my",
        `${(event.clientY / window.innerHeight) * 100}%`,
      );
      rootRef.current?.style.setProperty(
        "--welcome-px",
        `${(event.clientX / window.innerWidth - 0.5) * 2}`,
      );
      rootRef.current?.style.setProperty(
        "--welcome-py",
        `${(event.clientY / window.innerHeight - 0.5) * 2}`,
      );
    },
    [reducedMotion],
  );

  const handleEnterMagnet = (event: ReactPointerEvent<HTMLButtonElement>) => {
    if (reducedMotion) return;

    const inner = enterInnerRef.current;
    if (!inner) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - (rect.left + rect.width / 2)) / rect.width) * 12;
    const y = ((event.clientY - (rect.top + rect.height / 2)) / rect.height) * 8;

    inner.style.transform = `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px)`;
  };

  const resetEnterMagnet = () => {
    if (enterInnerRef.current) {
      enterInnerRef.current.style.transform = "";
    }
  };

  const handleEnter = useCallback(() => {
    if (isLeaving) return;

    resetEnterMagnet();
    setIsLeaving(true);
    timerRef.current = window.setTimeout(
      onEnter,
      reducedMotion ? 0 : EXIT_DURATION,
    );
  }, [isLeaving, onEnter, reducedMotion]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        handleEnter();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleEnter]);

  return (
    <div
      ref={rootRef}
      className={[
        "welcome-screen",
        isReady ? "is-ready" : "",
        isLeaving ? "is-leaving" : "",
        isBursting ? "is-bursting" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-title"
      onPointerMove={handlePointerMove}
    >
      <span
        className="welcome-colorfield welcome-colorfield-a"
        aria-hidden="true"
      />
      <span
        className="welcome-colorfield welcome-colorfield-b"
        aria-hidden="true"
      />
      <span
        className="welcome-colorfield welcome-colorfield-c"
        aria-hidden="true"
      />
      <WelcomeBackdrop />
      <span className="welcome-glow" aria-hidden="true" />
      <span className="welcome-frame" aria-hidden="true" />

      <div className="welcome-top">
        <span>
          {profile.name} · {profile.role}
        </span>
        <span>{profile.contentIdentity.toUpperCase()} · PORTFOLIO 2026</span>
      </div>

      <div className="welcome-body">
        <div className="welcome-copy">
          <p className="welcome-eyebrow">
            {profile.contentIdentity.toUpperCase()} · A LIVING ARCHIVE
          </p>

          <h1 id="welcome-title">
            <span className="welcome-kicker">Welcome to</span>
            <span className="welcome-wordmark">
              <span className="welcome-handle-line">
                {HANDLE_PARTS[0]}
                <span className="welcome-dot">.</span>
                {HANDLE_PARTS[1]}
                <span className="welcome-dot">.</span>
              </span>
              <span className="welcome-handle-line">{HANDLE_PARTS[2]}</span>
            </span>
          </h1>

          <p className="welcome-sub">
            Every model begins as a question. This is a living map of the ones
            I turned into work: machine learning, visual intelligence and
            generative systems, wired together with purpose.
          </p>

          <button
            ref={enterRef}
            type="button"
            className="welcome-enter"
            onClick={handleEnter}
            onPointerMove={handleEnterMagnet}
            onPointerLeave={resetEnterMagnet}
            onBlur={resetEnterMagnet}
            disabled={isLeaving}
          >
            <span ref={enterInnerRef} className="welcome-enter-inner">
              ENTER PORTFOLIO
              <ArrowUpRight size={17} strokeWidth={1.6} />
            </span>
          </button>
        </div>

        <div className="welcome-visual">
          <WelcomeBrain
            reducedMotion={reducedMotion}
            pulseSignal={brainPulse}
            onPulse={triggerBurst}
          />
          <WelcomeAnnotations
            reducedMotion={reducedMotion}
            burstKey={burstKey}
            onHover={handleAnnotationHover}
            onActivate={handleAnnotationActivate}
          />
          <span
            className={[
              "welcome-visual-caption",
              annotation ? "is-active" : "",
            ]
              .filter(Boolean)
              .join(" ")}
          >
            {annotation
              ? `${annotation.name} / ${annotation.gloss}`
              : "NEURAL SCULPTURE · DRAG TO ROTATE"}
          </span>
        </div>
      </div>

      <div className="welcome-bottom">
        <span>MACHINE LEARNING · COMPUTER VISION · GENERATIVE AI</span>
        <span>DRAG · HOVER · PULSE</span>
      </div>
    </div>
  );
}

export default WelcomeScreen;
