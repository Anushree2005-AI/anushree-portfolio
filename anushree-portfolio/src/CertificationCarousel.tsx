import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FocusEvent as ReactFocusEvent,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  FileText,
  Pause,
  Play,
  RotateCcw,
  X,
} from "lucide-react";
import {
  certifications,
  type Certification,
} from "./data/credentials";
import { usePrefersReducedMotion } from "./hooks/usePrefersReducedMotion";
import "./CertificationCarousel.css";

const AUTOPLAY_DELAY = 6500;

type CertificateStyle = CSSProperties & {
  "--offset": number;
  "--scale": string;
  "--opacity": number;
  "--z": number;
  "--blur": string;
};

function hasProof(certification: Certification) {
  return Boolean(certification.proofImage || certification.proofUrl);
}

function circularOffset(index: number, activeIndex: number, total: number) {
  let offset = index - activeIndex;
  if (offset > total / 2) offset -= total;
  if (offset < -total / 2) offset += total;
  return offset;
}

export default function CertificationCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [flippedIndex, setFlippedIndex] = useState<number | null>(null);
  const [proof, setProof] = useState<Certification | null>(null);
  const [isUserPaused, setIsUserPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [hasFocusWithin, setHasFocusWithin] = useState(false);

  const carouselRef = useRef<HTMLDivElement>(null);
  const proofRef = useRef<HTMLDivElement>(null);
  const proofCloseRef = useRef<HTMLButtonElement>(null);
  const proofTriggerRef = useRef<HTMLButtonElement | null>(null);
  const proofWasOpenRef = useRef(false);
  const prefersReducedMotion = usePrefersReducedMotion();

  const total = certifications.length;
  const autoplayPaused =
    prefersReducedMotion ||
    isUserPaused ||
    isHovered ||
    hasFocusWithin ||
    proof !== null ||
    flippedIndex !== null;

  const move = useCallback(
    (direction: number) => {
      if (!total) return;
      setFlippedIndex(null);
      setActiveIndex((currentIndex) => {
        const nextIndex = currentIndex + direction;
        if (nextIndex < 0) return total - 1;
        if (nextIndex >= total) return 0;
        return nextIndex;
      });
    },
    [total],
  );

  const closeProof = useCallback(() => {
    setProof(null);
  }, []);

  useEffect(() => {
    if (!total || autoplayPaused) return;

    const timer = window.setTimeout(() => {
      setFlippedIndex(null);
      setActiveIndex((currentIndex) => (currentIndex + 1) % total);
    }, AUTOPLAY_DELAY);

    return () => window.clearTimeout(timer);
  }, [activeIndex, autoplayPaused, total]);

  useEffect(() => {
    if (proof) {
      proofWasOpenRef.current = true;
      return;
    }
    if (!proofWasOpenRef.current) return;
    proofWasOpenRef.current = false;

    const frame = window.requestAnimationFrame(() => {
      proofTriggerRef.current?.focus({ preventScroll: true });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [proof]);

  useEffect(() => {
    if (!proof) return;

    const body = document.body;
    const previousOverflow = body.style.overflow;
    const previousPadding = body.style.paddingRight;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;

    body.style.overflow = "hidden";
    if (scrollbar > 0) {
      body.style.paddingRight = `${scrollbar}px`;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeProof();
      }
    };

    window.addEventListener("keydown", onKeyDown);

    const timer = window.setTimeout(() => {
      proofCloseRef.current?.focus({ preventScroll: true });
    }, 70);

    return () => {
      body.style.overflow = previousOverflow;
      body.style.paddingRight = previousPadding;
      window.removeEventListener("keydown", onKeyDown);
      window.clearTimeout(timer);
    };
  }, [closeProof, proof]);

  const handleProofKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Tab" || !proofRef.current) return;

    const focusable = Array.from(
      proofRef.current.querySelectorAll<HTMLElement>(
        "button:not([disabled]), a[href]",
      ),
    ).filter((element) => element.offsetParent !== null);

    if (!focusable.length) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const handleCarouselKeyDown = (
    event: ReactKeyboardEvent<HTMLDivElement>,
  ) => {
    if (proof) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      move(-1);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      move(1);
    }
  };

  const handleCarouselBlur = (event: ReactFocusEvent<HTMLElement>) => {
    if (
      !event.currentTarget.contains(event.relatedTarget as Node | null)
    ) {
      setHasFocusWithin(false);
    }
  };

  if (!total) {
  return (
    <section
      className="certification-carousel"
      aria-labelledby="certification-rail-title"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setHasFocusWithin(true)}
      onBlurCapture={handleCarouselBlur}
    >
        <div className="certification-rail-head">
          <div>
            <span className="certification-kicker">
              CERTIFICATIONS / PROOF RAIL
            </span>
            <h3 id="certification-rail-title">
              Certificates, held to proof.
            </h3>
          </div>
          <span className="certification-count">00 FILES</span>
        </div>

        <div className="certification-empty">
          <span className="placeholder-tag">PROOF PENDING</span>
          <p>
            The horizontal certificate rail is ready. Add certificate images,
            credential links and issue dates to populate it with inspectable
            proof.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      className="certification-carousel"
      aria-labelledby="certification-rail-title"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setHasFocusWithin(true)}
      onBlurCapture={handleCarouselBlur}
    >
      <div className="certification-rail-head">
        <div>
          <span className="certification-kicker">
            CERTIFICATIONS / PROOF RAIL
          </span>
          <h3 id="certification-rail-title">Certificates, held to proof.</h3>
        </div>
        <span className="certification-count">
          {String(total).padStart(2, "0")} FILES
        </span>
      </div>

      <div
        ref={carouselRef}
        className="certification-rail"
        role="region"
        aria-roledescription="carousel"
        aria-label="Certifications"
        onKeyDown={handleCarouselKeyDown}
      >
        {certifications.map((certification, index) => {
          const offset = circularOffset(index, activeIndex, total);
          const distance = Math.abs(offset);
          const isActive = index === activeIndex;
          const isFlipped = index === flippedIndex;
          const style: CertificateStyle = {
            "--offset": offset,
            "--scale": String(Math.max(0.8, 1 - distance * 0.055)),
            "--opacity": Math.max(0.24, 1 - distance * 0.22),
            "--z": Math.max(1, 20 - distance),
            "--blur": distance
              ? `${Math.min(2.4, distance * 0.65).toFixed(2)}px`
              : "0px",
          };

          return (
            <article
              key={certification.id}
              className={`certification-card ${
                isActive ? "is-active" : ""
              } ${isFlipped ? "is-flipped" : ""} ${
                certification.title.length > 36 ? "is-long-title" : ""
              }`}
              style={style}
              aria-hidden={distance > 2 || undefined}
              aria-label={`${certification.title}, certificate ${
                index + 1
              } of ${total}`}
            >
              <div className="certification-card-inner">
                <div className="certification-face is-front">
                  <button
                    type="button"
                    className="certification-front-button"
                    onClick={() => {
                      if (isActive) {
                        setFlippedIndex((current) =>
                          current === index ? null : index,
                        );
                      } else {
                        setFlippedIndex(null);
                        setActiveIndex(index);
                      }
                    }}
                    tabIndex={!isFlipped && distance <= 1 ? 0 : -1}
                    aria-label={
                      isActive
                        ? `Flip ${certification.title} certificate`
                        : `Center ${certification.title} certificate`
                    }
                  >
                    <span className="certification-paper-top">
                      <span>CREDENTIAL</span>
                      <span>
                        {String(index + 1).padStart(2, "0")} /{" "}
                        {String(total).padStart(2, "0")}
                      </span>
                    </span>

                    <span className="certification-seal" aria-hidden="true">
                      <Award size={30} strokeWidth={1.1} />
                    </span>

                    <span className="certification-title">
                      {certification.title}
                    </span>
                    <span className="certification-issuer">
                      {certification.issuer}
                    </span>

                    <span className="certification-paper-rule" />

                    <span className="certification-meta">
                      {certification.detail}
                    </span>
                    <span className="certification-flip-hint">
                      CLICK TO FLIP
                    </span>
                  </button>
                </div>

                <div className="certification-face is-back">
                  <div className="certification-back-inner">
                    <span className="certification-back-kicker">
                      PROOF FILE · {String(index + 1).padStart(2, "0")}
                    </span>
                    <h4>{certification.title}</h4>
                    <dl className="certification-facts">
                      <div>
                        <dt>Issuer</dt>
                        <dd>{certification.issuer}</dd>
                      </div>
                      <div>
                        <dt>{certification.dateLabel ?? "Issued"}</dt>
                        <dd>{certification.detail}</dd>
                      </div>
                    </dl>

                    <div className="certification-back-actions">
                      {hasProof(certification) ? (
                        <button
                          type="button"
                          className="certification-proof-button"
                          onClick={(event) => {
                            proofTriggerRef.current = event.currentTarget;
                            setProof(certification);
                          }}
                          tabIndex={isFlipped && isActive ? 0 : -1}
                        >
                          VIEW PROOF
                          <ArrowUpRight
                            size={13}
                            strokeWidth={1.6}
                            aria-hidden="true"
                          />
                        </button>
                      ) : (
                        <span className="certification-proof-pending">
                          PROOF ASSET PENDING
                        </span>
                      )}

                      {certification.credentialUrl ? (
                        <a
                          className="certification-verify-link"
                          href={certification.credentialUrl}
                          target="_blank"
                          rel="noreferrer"
                          tabIndex={isFlipped && isActive ? 0 : -1}
                        >
                          VERIFY CREDENTIAL
                          <ArrowUpRight
                            size={12}
                            strokeWidth={1.6}
                            aria-hidden="true"
                          />
                        </a>
                      ) : null}
                    </div>

                    <button
                      type="button"
                      className="certification-flip-back"
                      onClick={() => setFlippedIndex(null)}
                      tabIndex={isFlipped && isActive ? 0 : -1}
                    >
                      <RotateCcw size={12} strokeWidth={1.6} aria-hidden="true" />
                      BACK TO FRONT
                    </button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="certification-controls">
        <div className="certification-dots" aria-label="Certificate position">
          {certifications.map((certification, index) => (
            <button
              key={certification.id}
              type="button"
              className={index === activeIndex ? "is-active" : ""}
              onClick={() => {
                setFlippedIndex(null);
                setActiveIndex(index);
              }}
              aria-label={`Show ${certification.title}`}
              aria-current={index === activeIndex ? true : undefined}
            />
          ))}
        </div>

        <div className="certification-control-group">
          <button
            type="button"
            className={`certification-autoplay ${
              isUserPaused ? "is-paused" : ""
            }`}
            onClick={() => setIsUserPaused((paused) => !paused)}
            disabled={prefersReducedMotion}
            aria-pressed={prefersReducedMotion ? undefined : isUserPaused}
            aria-label={
              prefersReducedMotion
                ? "Automatic certificate rotation is off because reduced motion is enabled"
                : isUserPaused
                  ? "Resume automatic certificate rotation"
                  : "Pause automatic certificate rotation"
            }
          >
            {prefersReducedMotion ? (
              <Pause size={12} strokeWidth={1.7} aria-hidden="true" />
            ) : isUserPaused ? (
              <Play size={12} strokeWidth={1.7} aria-hidden="true" />
            ) : (
              <Pause size={12} strokeWidth={1.7} aria-hidden="true" />
            )}
            {prefersReducedMotion
              ? "AUTO OFF"
              : isUserPaused
                ? "RESUME AUTO"
                : "PAUSE AUTO"}
          </button>

          <div className="certification-arrows">
            <button
              type="button"
              onClick={() => move(-1)}
              aria-label="Previous certificate"
            >
              <ArrowLeft size={14} strokeWidth={1.6} />
            </button>
            <span>
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(total).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={() => move(1)}
              aria-label="Next certificate"
            >
              <ArrowRight size={14} strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </div>

      {proof ? (
        <>
          <div
            className="certificate-proof-scrim"
            onClick={closeProof}
            aria-hidden="true"
          />
          <div
            ref={proofRef}
            className="certificate-proof"
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-proof-title"
            onKeyDown={handleProofKeyDown}
          >
            <header className="certificate-proof-head">
              <div>
                <span>PROOF VIEWER</span>
                <h3 id="certificate-proof-title">{proof.title}</h3>
              </div>
              <button
                ref={proofCloseRef}
                type="button"
                className="certificate-proof-close"
                onClick={closeProof}
                aria-label="Close certificate proof"
              >
                <X size={17} strokeWidth={1.6} />
              </button>
            </header>

            <div className="certificate-proof-body">
              {proof.proofImage ? (
                <img
                  src={proof.proofImage}
                  alt={proof.proofLabel ?? `${proof.title} certificate proof`}
                  width="1600"
                  height="1130"
                />
              ) : proof.proofUrl ? (
                <iframe
                  src={proof.proofUrl}
                  title={`${proof.title} certificate proof`}
                />
              ) : null}
            </div>

            <footer className="certificate-proof-foot">
              <span>{proof.issuer}</span>
              <div className="certificate-proof-actions">
                {proof.proofUrl ? (
                  <a
                    href={proof.proofUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <FileText
                      size={12}
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    {proof.proofImage ? "OPEN PDF PROOF" : "OPEN PDF IN NEW TAB"}
                  </a>
                ) : null}
                {proof.credentialUrl ? (
                  <a
                    href={proof.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    VERIFY CREDENTIAL
                    <ArrowUpRight
                      size={12}
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                  </a>
                ) : null}
              </div>
            </footer>
          </div>
        </>
      ) : null}
    </section>
  );
}

