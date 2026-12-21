import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { ArrowUpRight, X } from "lucide-react";
import PortraitPlate from "./PortraitPlate";
import { usePrefersReducedMotion } from "./hooks/usePrefersReducedMotion";
import { clamp, damp } from "./lib/math";
import { profile } from "./data/profile";
import { skills, type SkillId } from "./data/skills";
import { projectsForSkill } from "./data/projects";
import "./SkillOrbit.css";

const BASE_SPEED = 0.22;
const START_ANGLE = -Math.PI / 2 + Math.PI / 7;

interface OrbitGeometry {
  rx: number;
  ry: number;
  centerX: number;
  centerY: number;
}

export default function SkillOrbit() {
  const prefersReduced = usePrefersReducedMotion();
  const [selectedId, setSelectedId] = useState<SkillId | null>(null);
  const [panelOpen, setPanelOpen] = useState(false);
  const [closing, setClosing] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const nodeRefs = useRef<Map<SkillId, HTMLButtonElement>>(new Map());

  const selectedIdRef = useRef<SkillId | null>(null);
  const closingRef = useRef(false);
  const pointerPausedRef = useRef(false);
  const angleRef = useRef(0);
  const speedRef = useRef(BASE_SPEED);
  const focusProgressRef = useRef(0);

  const openTimerRef = useRef<number | null>(null);
  const closeTimerRef = useRef<number | null>(null);

  const selectedSkill = skills.find((skill) => skill.id === selectedId) ?? null;
  const selectedProjects = selectedSkill
    ? projectsForSkill(selectedSkill.id)
    : [];

  const clearTimers = useCallback(() => {
    if (openTimerRef.current !== null) {
      window.clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const openSkill = useCallback(
    (skillId: SkillId) => {
      clearTimers();
      selectedIdRef.current = skillId;
      closingRef.current = false;
      setClosing(false);
      setSelectedId(skillId);
      setPanelOpen(false);

      openTimerRef.current = window.setTimeout(
        () => {
          setPanelOpen(true);
          openTimerRef.current = null;
        },
        prefersReduced ? 0 : 560,
      );
    },
    [clearTimers, prefersReduced],
  );

  const closeSkill = useCallback(() => {
    clearTimers();
    const returnTo = selectedIdRef.current;

    setPanelOpen(false);
    setClosing(true);
    closingRef.current = true;

    closeTimerRef.current = window.setTimeout(
      () => {
        selectedIdRef.current = null;
        closingRef.current = false;
        setSelectedId(null);
        setClosing(false);
        closeTimerRef.current = null;

        if (returnTo) {
          nodeRefs.current.get(returnTo)?.focus({ preventScroll: true });
        }
      },
      prefersReduced ? 0 : 650,
    );
  }, [clearTimers, prefersReduced]);

  const toggleSkill = useCallback(
    (skillId: SkillId) => {
      if (selectedIdRef.current === skillId) {
        closeSkill();
      } else {
        openSkill(skillId);
      }
    },
    [closeSkill, openSkill],
  );

  useEffect(() => {
    if (!selectedId) return;

    const body = document.body;
    const previousOverflow = body.style.overflow;
    const previousPadding = body.style.paddingRight;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;

    body.style.overflow = "hidden";
    if (scrollbar > 0) {
      body.style.paddingRight = `${scrollbar}px`;
    }

    return () => {
      body.style.overflow = previousOverflow;
      body.style.paddingRight = previousPadding;
    };
  }, [selectedId]);

  useEffect(() => {
    if (!selectedId) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeSkill();
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedId, closeSkill]);

  useEffect(() => {
    if (!panelOpen) return;

    const timer = window.setTimeout(
      () => closeButtonRef.current?.focus({ preventScroll: true }),
      120,
    );

    return () => window.clearTimeout(timer);
  }, [panelOpen]);

  useEffect(() => clearTimers, [clearTimers]);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const portrait = stage.querySelector<HTMLElement>(".portrait-holder");
    const geometry: OrbitGeometry = {
      rx: 180,
      ry: 65,
      centerX: 0,
      centerY: 0,
    };

    let frame = 0;
    let previous = performance.now();

    const measure = () => {
      const rect = stage.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const styles = getComputedStyle(stage);
      const read = (property: string, fallback: number) => {
        const value = Number.parseFloat(styles.getPropertyValue(property));
        return Number.isFinite(value) ? value : fallback;
      };

      const headX = clamp(read("--orbit-head-x", 50) / 100, 0, 1);
      const headY = clamp(read("--orbit-head-y", 43.7) / 100, 0, 1);
      const depth = clamp(read("--orbit-depth", 0.3), 0.12, 0.9);
      const radiusRatio = clamp(read("--orbit-radius-ratio", 1.2), 0.2, 1.2);
      const portraitBox = portrait?.getBoundingClientRect();
      const centerScreenX = portraitBox
        ? portraitBox.left - rect.left + portraitBox.width * headX
        : rect.width / 2;
      const centerScreenY = portraitBox
        ? portraitBox.top - rect.top + portraitBox.height * headY
        : rect.height * 0.44;
      const requestedRadius = portraitBox
        ? portraitBox.width * radiusRatio
        : rect.width * 0.18;
      const maxRx = Math.max(
        48,
        Math.min(centerScreenX - 16, rect.width - centerScreenX - 16),
      );
      const maxRy = Math.max(
        24,
        Math.min(centerScreenY - 16, rect.height - centerScreenY - 16),
      );

      geometry.rx = clamp(requestedRadius, 48, maxRx);
      geometry.ry = clamp(geometry.rx * depth, 24, maxRy);
      geometry.centerX = centerScreenX - rect.width / 2;
      geometry.centerY = centerScreenY - rect.height / 2;

      stage.style.setProperty("--orbit-cx", `${geometry.centerX}px`);
      stage.style.setProperty("--orbit-cy", `${geometry.centerY}px`);
      stage.style.setProperty("--orbit-rx", `${geometry.rx}px`);
      stage.style.setProperty("--orbit-ry", `${geometry.ry}px`);
    };

    const draw = (delta: number) => {
      const isReduced = prefersReduced;
      const activeId = selectedIdRef.current;
      const isClosing = closingRef.current;

      const targetSpeed = isReduced || activeId
        ? 0
        : pointerPausedRef.current
          ? BASE_SPEED * 0.08
          : BASE_SPEED;
      const targetFocus = activeId && !isClosing ? 1 : 0;

      if (isReduced) {
        speedRef.current = 0;
        focusProgressRef.current = targetFocus;
      } else {
        speedRef.current = damp(
          speedRef.current,
          targetSpeed,
          activeId ? 3.4 : 2.2,
          delta,
        );
        angleRef.current =
          (angleRef.current + speedRef.current * delta) % (Math.PI * 2);
        focusProgressRef.current = damp(
          focusProgressRef.current,
          targetFocus,
          isClosing ? 6.5 : 6,
          delta,
        );
      }

      const focusProgress = focusProgressRef.current;

      skills.forEach((skill, index) => {
        const node = nodeRefs.current.get(skill.id);
        if (!node) return;

        const angle =
          START_ANGLE +
          angleRef.current +
          index * ((Math.PI * 2) / skills.length);
        const depth = Math.sin(angle);
        const depthT = (depth + 1) / 2;
        const isSelected = activeId === skill.id;
        const focus = isSelected ? focusProgress : 0;
        const recede = activeId && !isSelected ? focusProgress : 0;

        const orbitX = Math.cos(angle) * geometry.rx;
        const orbitY = depth * geometry.ry;
        const x =
          geometry.centerX +
          orbitX * (1 - focus) * (1 + recede * 0.1) -
          geometry.rx * 0.18 * recede;
        const y =
          geometry.centerY +
          orbitY * (1 - focus) * (1 + recede * 0.1) -
          geometry.ry * 0.05 * recede;
        const depthScale = 0.86 + depthT * 0.28;
        const scale = depthScale * (1 + focus * 0.32) * (1 - recede * 0.22);
        const opacity = isSelected
          ? 1
          : (0.62 + depthT * 0.38) * (1 - recede * 0.88);
        const blur = isSelected
          ? 0
          : recede > 0.04
            ? recede * 1.2
            : depth < 0
              ? -depth * 0.55
              : 0;

        node.style.transform = `translate(-50%, -50%) translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
        node.style.opacity = opacity.toFixed(4);
        node.style.zIndex = String(
          isSelected ? 60 : 10 + Math.round(depthT * 40),
        );
        node.style.filter =
          blur > 0.04 ? `blur(${blur.toFixed(2)}px)` : "none";
      });
    };

    const animate = (now: number) => {
      const delta = Math.min((now - previous) / 1000, 1 / 30);
      previous = now;
      draw(delta);
      frame = requestAnimationFrame(animate);
    };

    measure();
    draw(0);
    frame = requestAnimationFrame(animate);

    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    if (portrait) observer.observe(portrait);
    const measureTimer = window.setInterval(measure, 500);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.clearInterval(measureTimer);
    };
  }, [prefersReduced]);

  const handlePanelKeyDown = (event: ReactKeyboardEvent<HTMLElement>) => {
    if (event.key !== "Tab" || !panelRef.current) return;

    const focusable = Array.from(
      panelRef.current.querySelectorAll<HTMLElement>(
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

  return (
    <>
      <p className="sr-only">
        Seven skills orbit the portrait. Use Tab to move through them and press
        Enter to open a skill and preview its verified projects.
      </p>

      <div className="orbit-wrap">
        <div
          ref={stageRef}
          className={`orbit-stage ${selectedId ? "has-selection" : ""} ${
            closing ? "is-closing" : ""
          }`}
          role="group"
          aria-label="Rotating skill orbit"
        >
          <span className="orbit-role orbit-role-left" aria-hidden="true">
            MACHINE LEARNING · NLP · TINYML
          </span>
          <span className="orbit-role orbit-role-right" aria-hidden="true">
            COMPUTER VISION · GENERATIVE AI
          </span>

          <div className="orbit-line orbit-line-primary" aria-hidden="true" />

          <PortraitPlate dimmed={selectedId !== null} />

          {skills.map((skill) => {
            const projectCount = projectsForSkill(skill.id).length;
            const isSelected = selectedId === skill.id;

            return (
              <button
                key={skill.id}
                ref={(node) => {
                  if (node) {
                    nodeRefs.current.set(skill.id, node);
                  } else {
                    nodeRefs.current.delete(skill.id);
                  }
                }}
                type="button"
                className={`skill-node ${isSelected ? "is-selected" : ""} ${
                  selectedId && !isSelected ? "is-receded" : ""
                }`}
                onClick={() => toggleSkill(skill.id)}
                onPointerEnter={() => {
                  pointerPausedRef.current = true;
                }}
                onPointerLeave={() => {
                  pointerPausedRef.current = false;
                }}
                onFocus={() => {
                  pointerPausedRef.current = true;
                }}
                onBlur={() => {
                  pointerPausedRef.current = false;
                }}
                aria-pressed={isSelected}
                tabIndex={selectedId && !isSelected ? -1 : 0}
              >
                <span className="skill-node-index">{skill.index}</span>
                <span className="skill-node-name">
                  <span className="skill-node-name-full">{skill.name}</span>
                  <span className="skill-node-name-short">
                    {skill.shortName ?? skill.name}
                  </span>
                </span>
                <span className="skill-node-count">
                  {String(projectCount).padStart(2, "0")}
                </span>
              </button>
            );
          })}

          <div className="orbit-caption-left" aria-hidden="true">
            LATENT SPACE / LIVE INDEX
          </div>
          <div className="orbit-caption-right" aria-hidden="true">
            SELECT A SKILL · ENTER THE ARCHIVE
          </div>
        </div>
      </div>

      {selectedSkill ? (
        <>
          <div
            className={`orbit-scrim ${panelOpen ? "is-open" : ""}`}
            onClick={closeSkill}
            aria-hidden="true"
          />

          <aside
            ref={panelRef}
            className={`skill-dossier ${panelOpen ? "is-open" : ""}`}
            role="dialog"
            aria-modal="true"
            aria-labelledby="skill-dossier-title"
            onKeyDown={handlePanelKeyDown}
          >
            <div className="dossier-top">
              <span className="mono">SKILL FILE · {selectedSkill.index}</span>
              <button
                ref={closeButtonRef}
                type="button"
                className="icon-button"
                onClick={closeSkill}
                aria-label="Back to the skill orbit"
              >
                <X size={18} strokeWidth={1.5} />
              </button>
            </div>

            <div className="dossier-body">
              <span className="dossier-kicker">
                {String(selectedProjects.length).padStart(2, "0")} VERIFIED{" "}
                {selectedProjects.length === 1 ? "PROJECT" : "PROJECTS"}
              </span>
              <h2 id="skill-dossier-title">{selectedSkill.name}</h2>
              <p>{selectedSkill.description}</p>

              <ul className="dossier-index">
                {selectedProjects.map((project, index) => (
                  <li key={project.id}>
                    <span className="dossier-index-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="dossier-index-title">
                      {project.title}
                    </span>
                    <span className="dossier-index-category">
                      {project.category}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="dossier-actions">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="dossier-github"
              >
                GITHUB PROFILE
                <ArrowUpRight size={14} strokeWidth={1.6} />
              </a>
              <button
                type="button"
                className="dossier-back"
                onClick={closeSkill}
              >
                RETURN TO ORBIT
              </button>
            </div>
          </aside>
        </>
      ) : null}
    </>
  );
}
