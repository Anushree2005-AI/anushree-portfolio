import { useCallback, useEffect, useRef } from "react";
import { ArrowDown } from "lucide-react";
import { usePrefersReducedMotion } from "./hooks/usePrefersReducedMotion";
import "./GreetingIntro.css";

type GreetingIntroProps = {
  active: boolean;
  onComplete: () => void;
};

const SCROLL_TRIGGER = 0.78;

function GreetingIntro({ active, onComplete }: GreetingIntroProps) {
  const reducedMotion = usePrefersReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<number | null>(null);
  const completedRef = useRef(false);

  const getMaxScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track) return 0;
    return Math.max(1, track.offsetHeight - window.innerHeight);
  }, []);

  useEffect(() => {
    if (!active) return;

    completedRef.current = false;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    stickyRef.current?.style.setProperty("--greeting-progress", "0");
    stickyRef.current?.style.setProperty("--greeting-exit", "0");

    const update = () => {
      frameRef.current = null;
      if (completedRef.current) return;

      const maxScroll = getMaxScroll();
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      const exit = Math.min(1, Math.max(0, (progress - 0.5) / 0.5));

      if (stickyRef.current && !reducedMotion) {
        stickyRef.current.style.setProperty(
          "--greeting-progress",
          progress.toFixed(4),
        );
        stickyRef.current.style.setProperty("--greeting-exit", exit.toFixed(4));
      }

      if (window.scrollY >= maxScroll * SCROLL_TRIGGER) {
        completedRef.current = true;
        onComplete();
      }
    };

    const handleScroll = () => {
      if (frameRef.current !== null) return;
      frameRef.current = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current);
        frameRef.current = null;
      }
    };
  }, [active, getMaxScroll, onComplete, reducedMotion]);

  const handleScrollCue = () => {
    window.scrollTo({
      top: getMaxScroll(),
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <div
      ref={trackRef}
      className="greeting-track"
      aria-hidden={!active || undefined}
      inert={!active || undefined}
    >
      <div ref={stickyRef} className="greeting-sticky">
        <section className="greeting-screen" aria-labelledby="greeting-title">
          <span className="greeting-wash greeting-wash-a" aria-hidden="true" />
          <span className="greeting-wash greeting-wash-b" aria-hidden="true" />
          <span className="greeting-frame" aria-hidden="true" />

          <div className="greeting-top">
            <span>ANUSHREE U. · AI/ML ENGINEER</span>
            <span>AI EXPLORER · ANUSHREE</span>
          </div>

          <div className="greeting-scene">
            <div className="greeting-scene-inner">
              <h1
                id="greeting-title"
                className="greeting-title"
                aria-label="Hi there! I'm Anushree."
              >
                <span className="greeting-title-line">Hi there!</span>
                <span className="greeting-title-line greeting-title-line-second">
                  I'm Anushree.
                </span>
              </h1>

              <p className="greeting-role">
                AI/ML Engineer and Creative Technology Enthusiast.
              </p>
            </div>
          </div>

          <div className="greeting-bottom">
            <span className="greeting-foot-note">A WARM HELLO</span>
            <button
              type="button"
              className="greeting-scroll"
              onClick={handleScrollCue}
            >
              SCROLL DOWN TO EXPLORE
              <ArrowDown size={15} strokeWidth={1.5} aria-hidden="true" />
            </button>
            <span className="greeting-foot-year">PORTFOLIO 2026</span>
          </div>
        </section>
      </div>
    </div>
  );
}

export default GreetingIntro;
