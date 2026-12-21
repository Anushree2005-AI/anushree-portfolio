import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { ArrowUpRight, X } from "lucide-react";
import {
  hasLiveDemo,
  projects,
  type Project,
} from "./data/projects";
import "./ProjectGallery.css";

function projectStatus(project: Project) {
  if (hasLiveDemo(project)) {
    return { label: "LIVE DEMO", tone: "live" };
  }
  if (project.demoUrl) {
    return { label: "DEMO UNAVAILABLE", tone: "offline" };
  }
  if (project.githubUrl) {
    return { label: "SOURCE ONLY", tone: "source" };
  }
  if (project.paperUrl) {
    return { label: "PAPER ONLY", tone: "paper" };
  }
  return { label: "NO PUBLIC LINK", tone: "none" };
}

export default function ProjectGallery() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const selectedProject =
    projects.find((project) => project.id === selectedId) ?? null;
  const selectedIndex = selectedProject
    ? projects.findIndex((project) => project.id === selectedProject.id) + 1
    : 0;

  const openProject = (project: Project, trigger: HTMLButtonElement) => {
    triggerRef.current = trigger;
    setSelectedId(project.id);
  };

  const closeProject = () => {
    setSelectedId(null);
    window.requestAnimationFrame(() => {
      triggerRef.current?.focus({ preventScroll: true });
    });
  };

  useEffect(() => {
    if (!selectedProject) return;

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
  }, [selectedProject]);

  useEffect(() => {
    if (!selectedProject) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeProject();
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject]);

  useEffect(() => {
    if (!selectedProject) return;

    const timer = window.setTimeout(
      () => closeButtonRef.current?.focus({ preventScroll: true }),
      80,
    );

    return () => window.clearTimeout(timer);
  }, [selectedProject]);

  const handleModalKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Tab" || !modalRef.current) return;

    const focusable = Array.from(
      modalRef.current.querySelectorAll<HTMLElement>(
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
    <div className="project-gallery">
      {projects.map((project) => {
        const status = projectStatus(project);

        return (
          <article
            key={project.id}
            className={`project-card ${project.featured ? "is-featured" : ""}`}
          >
            <button
              type="button"
              className="project-card-trigger"
              onClick={(event) => openProject(project, event.currentTarget)}
              aria-haspopup="dialog"
              aria-label={`Open ${project.title} project details`}
            >
              <span className="project-card-media">
                <img
                  src={project.preview}
                  alt={project.previewAlt}
                  loading="lazy"
                  decoding="async"
                  width="1200"
                  height="600"
                />
                <span className={`project-card-status is-${status.tone}`}>
                  <span aria-hidden="true" />
                  {status.label}
                </span>
                <span className="project-card-open" aria-hidden="true">
                  OPEN FILE
                  <ArrowUpRight size={13} strokeWidth={1.6} />
                </span>
              </span>

              <span className="project-card-body">
                <span className="project-card-kicker">
                  <span className="project-card-category">
                    {project.category}
                  </span>
                  {project.note ? (
                    <span className="project-card-note">{project.note}</span>
                  ) : null}
                </span>
                <span className="project-card-title">{project.title}</span>
                <span className="project-card-summary">{project.summary}</span>
                <span className="project-card-tags" aria-hidden="true">
                  {project.technologies.slice(0, 3).map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </span>
              </span>
            </button>
          </article>
        );
      })}

      {selectedProject ? (
        <>
          <div
            className="project-modal-scrim"
            onClick={closeProject}
            aria-hidden="true"
          />

          <div
            ref={modalRef}
            className="project-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onKeyDown={handleModalKeyDown}
          >
            <div className="project-modal-top">
              <span className="mono">
                PROJECT FILE · {String(selectedIndex).padStart(2, "0")}
              </span>
              <button
                ref={closeButtonRef}
                type="button"
                className="icon-button project-modal-close"
                onClick={closeProject}
                aria-label="Close project details"
              >
                <X size={18} strokeWidth={1.5} />
              </button>
            </div>

            <div className="project-modal-scroll">
              <figure className="project-modal-media">
                <img
                  src={selectedProject.preview}
                  alt={selectedProject.previewAlt}
                  width="1200"
                  height="600"
                />
              </figure>

              <div className="project-modal-body">
                <span className="project-modal-kicker">
                  {selectedProject.category}
                  {selectedProject.note ? ` · ${selectedProject.note}` : ""}
                </span>
                <h2 id="project-modal-title">{selectedProject.title}</h2>
                <p className="project-modal-summary">
                  {selectedProject.summary}
                </p>
                <p className="project-modal-description">
                  {selectedProject.description}
                </p>

                <div
                  className="project-modal-tech"
                  aria-label="Technologies"
                >
                  {selectedProject.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>

                {selectedProject.screenshots?.length ? (
                  <div className="project-modal-shots">
                    <div className="project-modal-shots-head">
                      <span>LIVE BUILD CAPTURES</span>
                      <span>
                        {String(selectedProject.screenshots.length).padStart(
                          2,
                          "0",
                        )}{" "}
                        VIEWS
                      </span>
                    </div>
                    <div className="project-modal-shot-grid">
                      {selectedProject.screenshots.map((screenshot) => (
                        <figure
                          key={screenshot.src}
                          className="project-modal-shot"
                        >
                          <img
                            src={screenshot.src}
                            alt={screenshot.alt}
                            width="1440"
                            height="810"
                            decoding="async"
                          />
                          <figcaption>{screenshot.label}</figcaption>
                        </figure>
                      ))}
                    </div>
                  </div>
                ) : null}

                <div className="project-modal-links">
                  {selectedProject.githubUrl ? (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="project-modal-link"
                    >
                      VIEW SOURCE
                      <ArrowUpRight size={14} strokeWidth={1.6} />
                    </a>
                  ) : null}
                  {hasLiveDemo(selectedProject) &&
                  selectedProject.demoUrl ? (
                    <a
                      href={selectedProject.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="project-modal-link"
                    >
                      OPEN LIVE DEMO
                      <ArrowUpRight size={14} strokeWidth={1.6} />
                    </a>
                  ) : selectedProject.demoUrl ? (
                    <span className="project-modal-link is-offline">
                      DEMO UNAVAILABLE
                    </span>
                  ) : null}
                  {selectedProject.paperUrl ? (
                    <a
                      href={selectedProject.paperUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="project-modal-link"
                    >
                      READ THE PAPER
                      <ArrowUpRight size={14} strokeWidth={1.6} />
                    </a>
                  ) : null}
                  {!selectedProject.githubUrl &&
                  !selectedProject.demoUrl &&
                  !selectedProject.paperUrl ? (
                    <span className="project-modal-link is-pending">
                      NO PUBLIC LINK
                    </span>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
}
