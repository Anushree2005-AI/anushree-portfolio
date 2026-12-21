import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type RefObject,
} from "react";
import { Code2, FileText, ImageOff, Play, WifiOff, X } from "lucide-react";
import {
  hasLiveDemo,
  projects,
  type Project,
} from "./data/projects";
import {
  projectDossiers,
  type ProjectDossier,
} from "./data/projectDossiers";
import "./ProjectExplorer.css";

type ExplorerVariant = "folders" | "window";

type FolderStyle = CSSProperties & {
  "--folder-tilt": string;
  "--folder-lift": string;
  "--folder-z": number;
};

const DEFAULT_VARIANT: ExplorerVariant = "folders";
const VARIANT_STORAGE_KEY = "anushree-project-explorer-variant";
const folderTilts = [
  "-2.2deg",
  "-1.4deg",
  "-0.7deg",
  "0.4deg",
  "1.1deg",
  "0.3deg",
  "-0.6deg",
  "-1.3deg",
  "-0.4deg",
  "0.8deg",
  "1.5deg",
  "0.2deg",
];
const folderLifts = [
  "6px",
  "2px",
  "0px",
  "4px",
  "8px",
  "3px",
  "1px",
  "5px",
  "9px",
  "4px",
  "2px",
  "7px",
];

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

function dossierFor(project: Project): ProjectDossier {
  return (
    projectDossiers[project.id] ?? {
      role: "Project file",
      context: project.category,
      problem: project.summary,
      objectives: [],
      features: [],
      contribution: "Contribution details are not documented in the repository.",
      verification: "Source inspected.",
    }
  );
}

function screenshotsFor(project: Project, dossier: ProjectDossier) {
  if (dossier.screenshots?.length) return dossier.screenshots;
  if (project.screenshots?.length) return project.screenshots;
  return [];
}

function ProjectLinks({ project }: { project: Project }) {
  const isLive = hasLiveDemo(project);
  const hasLinks = Boolean(
    project.demoUrl || project.githubUrl || project.paperUrl,
  );

  return (
    <div className="project-file-links">
      {isLive && project.demoUrl ? (
        <a
          className="project-file-link is-primary"
          href={project.demoUrl}
          target="_blank"
          rel="noreferrer"
        >
          <Play size={12} strokeWidth={1.7} aria-hidden="true" />
          LIVE DEMO
        </a>
      ) : project.demoUrl ? (
        <span className="project-file-link is-unavailable">
          <WifiOff size={12} strokeWidth={1.7} aria-hidden="true" />
          DEMO UNAVAILABLE
        </span>
      ) : null}
      {project.githubUrl ? (
        <a
          className="project-file-link"
          href={project.githubUrl}
          target="_blank"
          rel="noreferrer"
        >
          <Code2 size={12} strokeWidth={1.7} aria-hidden="true" />
          SOURCE
        </a>
      ) : null}
      {project.paperUrl ? (
        <a
          className="project-file-link"
          href={project.paperUrl}
          target="_blank"
          rel="noreferrer"
        >
          <FileText size={12} strokeWidth={1.7} aria-hidden="true" />
          PAPER
        </a>
      ) : null}
      {!hasLinks ? (
        <span className="project-file-link is-empty">NO PUBLIC LINK</span>
      ) : null}
    </div>
  );
}

function ProjectShotGrid({
  project,
  dossier,
  variant,
}: {
  project: Project;
  dossier: ProjectDossier;
  variant: "folder" | "explorer";
}) {
  const shots = screenshotsFor(project, dossier);

  if (!shots.length) {
    return (
      <div
        className={`project-shot-grid is-${variant} is-empty`}
        data-count="0"
      >
        <div className="project-shot-empty">
          <ImageOff size={22} strokeWidth={1.4} aria-hidden="true" />
          <div>
            <span>NO VERIFIED CAPTURES</span>
            <p>No screenshots have been verified for this project file.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`project-shot-grid is-${variant}`}
      data-count={shots.length}
    >
      {shots.map((screenshot) => (
        <figure
          className={`project-shot ${
            screenshot.fit === "contain" ? "is-contain" : ""
          }`}
          key={screenshot.src}
        >
          <img
            src={screenshot.src}
            alt={screenshot.alt}
            loading="lazy"
            decoding="async"
            width="1440"
            height="900"
          />
          <figcaption>{screenshot.label}</figcaption>
        </figure>
      ))}
    </div>
  );
}

function ProjectFolderRail({
  selectedId,
  variant,
  railRef,
  isInert,
  registerFolder,
  onOpen,
  onRailKeyDown,
}: {
  selectedId: string | null;
  variant: ExplorerVariant;
  railRef: RefObject<HTMLDivElement | null>;
  isInert: boolean;
  registerFolder: (id: string, node: HTMLButtonElement | null) => void;
  onOpen: (project: Project) => void;
  onRailKeyDown: (event: ReactKeyboardEvent<HTMLDivElement>) => void;
}) {
  return (
    <div
      ref={railRef}
      className="folder-rail"
      role="group"
      aria-label="Project folders"
      inert={isInert}
      onKeyDown={onRailKeyDown}
    >
      {projects.map((project, index) => {
        const status = projectStatus(project);
        const isSelected = selectedId === project.id;
        const style: FolderStyle = {
          "--folder-tilt": folderTilts[index % folderTilts.length],
          "--folder-lift": folderLifts[index % folderLifts.length],
          "--folder-z": index + 1,
        };

        return (
          <button
            key={project.id}
            type="button"
            ref={(node) => registerFolder(project.id, node)}
            className={`project-folder ${isSelected ? "is-selected" : ""}`}
            style={style}
            onClick={() => onOpen(project)}
            aria-label={`Open ${project.title} project file, ${
              status.label.toLowerCase()
            }`}
            aria-expanded={
              variant === "folders" ? isSelected : undefined
            }
            aria-controls={
              variant === "folders" ? "project-folder-panel" : undefined
            }
            aria-haspopup={variant === "window" ? "dialog" : undefined}
          >
            <span className="project-folder-tab" aria-hidden="true">
              <span>{String(index + 1).padStart(2, "0")}</span>
            </span>
            <span className="project-folder-sheet" aria-hidden="true">
              <span className="project-folder-sheet-code">
                {project.category}
              </span>
              <span className="project-folder-sheet-rule" />
              <span className="project-folder-sheet-rule is-short" />
            </span>
            <span className="project-folder-front">
              <span className="project-folder-number" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="project-folder-title">{project.title}</span>
              <span className="project-folder-category">
                {project.category}
              </span>
            </span>
            <span
              className={`project-folder-status is-${status.tone}`}
              aria-hidden="true"
            />
          </button>
        );
      })}
    </div>
  );
}

export default function ProjectExplorer() {
  const [variant, setVariant] = useState<ExplorerVariant>(() => {
    if (!import.meta.env.DEV) return DEFAULT_VARIANT;
    try {
      const stored = window.sessionStorage.getItem(VARIANT_STORAGE_KEY);
      if (stored === "folders" || stored === "window") return stored;
    } catch {
      // Session storage can be unavailable.
    }
    return DEFAULT_VARIANT;
  });
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [closing, setClosing] = useState(false);

  const folderRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const railRef = useRef<HTMLDivElement>(null);
  const folderDialogRef = useRef<HTMLDivElement>(null);
  const windowRef = useRef<HTMLDivElement>(null);
  const windowMainRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const shouldFocusPanelRef = useRef(false);

  const selectedProject =
    projects.find((project) => project.id === selectedId) ?? null;
  const selectedIndex = selectedProject
    ? projects.findIndex((project) => project.id === selectedProject.id) + 1
    : 0;
  const selectedDossier = selectedProject ? dossierFor(selectedProject) : null;
  const selectedScreenshots =
    selectedProject && selectedDossier
      ? screenshotsFor(selectedProject, selectedDossier)
      : [];
  const selectedStatus = selectedProject
    ? projectStatus(selectedProject)
    : null;

  const focusFolder = useCallback((id: string) => {
    window.requestAnimationFrame(() => {
      folderRefs.current[id]?.focus({ preventScroll: true });
    });
  }, []);

  const openProject = (project: Project) => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    shouldFocusPanelRef.current = true;
    setClosing(false);
    setSelectedId(project.id);
  };

  const closeProject = useCallback(() => {
    if (!selectedId || closing) return;
    const closingId = selectedId;

    if (variant === "window") {
      setClosing(true);
      closeTimerRef.current = window.setTimeout(() => {
        setSelectedId(null);
        setClosing(false);
        closeTimerRef.current = null;
        focusFolder(closingId);
      }, 190);
      return;
    }

    setSelectedId(null);
    focusFolder(closingId);
  }, [closing, focusFolder, selectedId, variant]);

  const selectFromWindow = (project: Project) => {
    shouldFocusPanelRef.current = false;
    setSelectedId(project.id);
    window.requestAnimationFrame(() => {
      windowMainRef.current?.scrollTo({ top: 0, behavior: "auto" });
    });
  };

  const changeVariant = (nextVariant: ExplorerVariant) => {
    if (nextVariant === variant) return;
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setVariant(nextVariant);
    setSelectedId(null);
    setClosing(false);
    try {
      window.sessionStorage.setItem(VARIANT_STORAGE_KEY, nextVariant);
    } catch {
      // Session storage can be unavailable.
    }
  };

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const handleOpenProject = (event: Event) => {
      const projectId = (event as CustomEvent<string>).detail;
      const project = projects.find((entry) => entry.id === projectId);
      if (!project) return;

      if (closeTimerRef.current) {
        window.clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }

      shouldFocusPanelRef.current = true;
      setClosing(false);
      setSelectedId(project.id);
    };

    window.addEventListener("open-project", handleOpenProject);
    return () =>
      window.removeEventListener("open-project", handleOpenProject);
  }, []);

  useEffect(() => {
    if (!selectedProject) return;
    if (!shouldFocusPanelRef.current) return;
    shouldFocusPanelRef.current = false;

    const timer = window.setTimeout(() => {
      closeButtonRef.current?.focus({ preventScroll: true });
    }, 90);

    return () => window.clearTimeout(timer);
  }, [selectedProject]);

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
  }, [closeProject, selectedProject]);

  const trapFocus = (
    event: ReactKeyboardEvent<HTMLDivElement>,
    container: HTMLElement | null,
  ) => {
    if (event.key !== "Tab" || !container) return;

    const focusable = Array.from(
      container.querySelectorAll<HTMLElement>(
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

  const handleFolderKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    trapFocus(event, folderDialogRef.current);
  };

  const handleWindowKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    trapFocus(event, windowRef.current);
  };

  const handleRailKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;

    const buttons = Array.from(
      event.currentTarget.querySelectorAll<HTMLButtonElement>(
        ".project-folder",
      ),
    );
    const currentIndex = buttons.indexOf(
      document.activeElement as HTMLButtonElement,
    );
    if (currentIndex === -1) return;

    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const nextIndex =
      (currentIndex + direction + buttons.length) % buttons.length;
    const nextButton = buttons[nextIndex];
    if (!nextButton) return;

    nextButton.focus({ preventScroll: true });

    const rail = railRef.current;
    if (!rail) return;

    const railBounds = rail.getBoundingClientRect();
    const buttonBounds = nextButton.getBoundingClientRect();
    const edgePadding = 18;

    if (buttonBounds.left < railBounds.left + edgePadding) {
      rail.scrollBy({
        left: buttonBounds.left - railBounds.left - edgePadding,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
      });
    } else if (buttonBounds.right > railBounds.right - edgePadding) {
      rail.scrollBy({
        left: buttonBounds.right - railBounds.right + edgePadding,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
      });
    }
  };

  const registerFolder = (id: string, node: HTMLButtonElement | null) => {
    folderRefs.current[id] = node;
  };

  return (
    <div
      className={`project-explorer variant-${variant}`}
      data-project-variant={variant}
    >
      <div className="project-explorer-bar">
        <div className="project-explorer-index">
          <span>FILE INDEX</span>
          <span aria-hidden="true">/</span>
          <span>{String(projects.length).padStart(2, "0")} FILES</span>
          <span aria-hidden="true">/</span>
          <span>2026</span>
        </div>

        <span className="project-explorer-hint">
          {variant === "folders"
            ? "CLICK A FOLDER TO EXPAND"
            : "CLICK A FOLDER TO OPEN THE EXPLORER"}
        </span>

        {import.meta.env.DEV ? (
          <div
            className="project-design-switch"
            role="group"
            aria-label="Project design preview"
          >
            <span>DESIGN PREVIEW</span>
            <button
              type="button"
              className={variant === "folders" ? "is-active" : ""}
              aria-pressed={variant === "folders"}
              onClick={() => changeVariant("folders")}
            >
              A · FOLDERS
            </button>
            <button
              type="button"
              className={variant === "window" ? "is-active" : ""}
              aria-pressed={variant === "window"}
              onClick={() => changeVariant("window")}
            >
              B · EXPLORER
            </button>
          </div>
        ) : null}
      </div>

      <div className="folder-stage">
        <ProjectFolderRail
          selectedId={selectedId}
          variant={variant}
          railRef={railRef}
          isInert={variant === "folders" && Boolean(selectedProject)}
          registerFolder={registerFolder}
          onOpen={openProject}
          onRailKeyDown={handleRailKeyDown}
        />
      </div>

      {variant === "folders" && selectedProject && selectedDossier ? (
        <>
          <div
            className="folder-open-scrim"
            onClick={closeProject}
            aria-hidden="true"
          />
          <div
            ref={folderDialogRef}
            id="project-folder-panel"
            className="folder-open-shell"
            role="dialog"
            aria-modal="true"
            aria-labelledby="folder-open-title"
            onKeyDown={handleFolderKeyDown}
          >
            <article className="folder-open-panel">
              <header className="folder-open-head">
                <div className="folder-open-heading">
                  <span className="folder-open-kicker">
                    OPEN FILE · {String(selectedIndex).padStart(2, "0")} /{" "}
                    {String(projects.length).padStart(2, "0")} ·{" "}
                    {selectedProject.category}
                  </span>
                  <h3 id="folder-open-title">{selectedProject.title}</h3>
                  <p className="folder-open-summary">
                    {selectedProject.summary}
                  </p>
                </div>
                <div className="folder-open-head-actions">
                  {selectedStatus ? (
                    <span
                      className={`explorer-status is-${selectedStatus.tone}`}
                    >
                      {selectedStatus.label}
                    </span>
                  ) : null}
                  <button
                    ref={closeButtonRef}
                    type="button"
                    className="folder-open-close"
                    onClick={closeProject}
                    aria-label="Close project file"
                  >
                    CLOSE FILE
                    <X size={15} strokeWidth={1.6} aria-hidden="true" />
                  </button>
                </div>
              </header>

              <div className="folder-open-scroll">
                <div className="folder-open-grid">
                  <div className="folder-open-column">
                    <section className="folder-block">
                      <h4>OVERVIEW</h4>
                      <p>{selectedProject.description}</p>
                    </section>

                    <section className="folder-block">
                      <h4>PROBLEM</h4>
                      <p>{selectedDossier.problem}</p>
                    </section>

                    {selectedDossier.objectives.length ? (
                      <section className="folder-block">
                        <h4>OBJECTIVES</h4>
                        <ol className="folder-objectives">
                          {selectedDossier.objectives.map((objective) => (
                            <li key={objective}>{objective}</li>
                          ))}
                        </ol>
                      </section>
                    ) : null}
                  </div>

                  <div className="folder-open-column">
                    {selectedDossier.features.length ? (
                      <section className="folder-block">
                        <h4>FEATURES</h4>
                        <ul className="folder-features">
                          {selectedDossier.features.map((feature) => (
                            <li key={feature}>{feature}</li>
                          ))}
                        </ul>
                      </section>
                    ) : null}

                    <section className="folder-block">
                      <h4>CONTRIBUTION</h4>
                      <p>{selectedDossier.contribution}</p>
                      <span className="folder-context">
                        {selectedDossier.role} · {selectedDossier.context}
                      </span>
                    </section>
                  </div>
                </div>

                <div className="folder-tech-row">
                  <span className="folder-tech-label">TECHNOLOGIES</span>
                  <div className="project-tech-tags">
                    {selectedProject.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>
                </div>

                <section className="folder-evidence">
                  <div className="folder-evidence-head">
                    <h4>VISUAL EVIDENCE</h4>
                    <span>
                      {String(selectedScreenshots.length).padStart(2, "0")}{" "}
                      FILES
                    </span>
                  </div>
                  <ProjectShotGrid
                    project={selectedProject}
                    dossier={selectedDossier}
                    variant="folder"
                  />
                </section>

                <footer className="folder-open-footer">
                  <p className="folder-verification">
                    <span>VERIFIED AGAINST</span>
                    {selectedDossier.verification}
                  </p>
                  <ProjectLinks project={selectedProject} />
                </footer>
              </div>
            </article>
          </div>
        </>
      ) : null}

      {variant === "window" && selectedProject && selectedDossier ? (
        <>
          <div
            className={`project-explorer-scrim ${closing ? "is-closing" : ""}`}
            onClick={closeProject}
            aria-hidden="true"
          />
          <div
            ref={windowRef}
            className={`project-explorer-window ${closing ? "is-closing" : ""}`}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-explorer-title"
            onKeyDown={handleWindowKeyDown}
          >
            <div className="explorer-titlebar">
              <div className="explorer-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span className="explorer-path">
                WORK / {selectedProject.id.toUpperCase()} / FILE{" "}
                {String(selectedIndex).padStart(2, "0")}
              </span>
              <button
                ref={closeButtonRef}
                type="button"
                className="explorer-close"
                onClick={closeProject}
                aria-label="Close project explorer"
              >
                <X size={16} strokeWidth={1.6} />
              </button>
            </div>

            <div className="explorer-body">
              <aside className="explorer-sidebar" aria-label="Project index">
                <div className="explorer-sidebar-head">
                  <span>PROJECT FILES</span>
                  <span>{String(projects.length).padStart(2, "0")}</span>
                </div>
                <nav className="explorer-file-list">
                  {projects.map((project, index) => {
                    const isActive = project.id === selectedProject.id;
                    return (
                      <button
                        key={project.id}
                        type="button"
                        className={`explorer-file ${isActive ? "is-active" : ""}`}
                        onClick={() => selectFromWindow(project)}
                        aria-current={isActive ? true : undefined}
                      >
                        <span>{String(index + 1).padStart(2, "0")}</span>
                        <span>{project.title}</span>
                      </button>
                    );
                  })}
                </nav>
              </aside>

              <div className="explorer-main" ref={windowMainRef}>
                <header className="explorer-project-head">
                  <div>
                    <span className="explorer-kicker">
                      FILE {String(selectedIndex).padStart(2, "0")} /{" "}
                      {String(projects.length).padStart(2, "0")} ·{" "}
                      {selectedProject.category}
                    </span>
                    <h2 id="project-explorer-title">
                      {selectedProject.title}
                    </h2>
                    <p>{selectedProject.summary}</p>
                  </div>
                  <span
                    className={`explorer-status is-${
                      projectStatus(selectedProject).tone
                    }`}
                  >
                    {projectStatus(selectedProject).label}
                  </span>
                </header>

                <div className="explorer-overview">
                  <section className="explorer-block is-wide">
                    <h3>OVERVIEW</h3>
                    <p>{selectedProject.description}</p>
                  </section>
                  <section className="explorer-block">
                    <h3>PROBLEM</h3>
                    <p>{selectedDossier.problem}</p>
                  </section>
                  <section className="explorer-block">
                    <h3>OBJECTIVES</h3>
                    {selectedDossier.objectives.length ? (
                      <ol className="explorer-objectives">
                        {selectedDossier.objectives.map((objective) => (
                          <li key={objective}>{objective}</li>
                        ))}
                      </ol>
                    ) : (
                      <p>Not documented.</p>
                    )}
                  </section>
                </div>

                <div className="explorer-columns">
                  <section className="explorer-block">
                    <h3>FEATURES</h3>
                    {selectedDossier.features.length ? (
                      <ul className="explorer-features">
                        {selectedDossier.features.map((feature) => (
                          <li key={feature}>{feature}</li>
                        ))}
                      </ul>
                    ) : (
                      <p>Not documented.</p>
                    )}
                  </section>
                  <section className="explorer-block">
                    <h3>TECHNOLOGIES</h3>
                    <div className="project-tech-tags is-explorer">
                      {selectedProject.technologies.map((technology) => (
                        <span key={technology}>{technology}</span>
                      ))}
                    </div>
                    <p className="explorer-context">
                      {selectedDossier.role} · {selectedDossier.context}
                    </p>
                  </section>
                </div>

                <section className="explorer-block">
                  <h3>CONTRIBUTION</h3>
                  <p>{selectedDossier.contribution}</p>
                </section>

                <section className="explorer-block">
                  <div className="explorer-evidence-head">
                    <h3>VISUAL EVIDENCE</h3>
                    <span>
                      {String(
                        screenshotsFor(selectedProject, selectedDossier).length,
                      ).padStart(2, "0")}{" "}
                      FILES
                    </span>
                  </div>
                  <ProjectShotGrid
                    project={selectedProject}
                    dossier={selectedDossier}
                    variant="explorer"
                  />
                </section>

                <section className="explorer-verification">
                  <span>VERIFIED AGAINST</span>
                  <p>{selectedDossier.verification}</p>
                </section>

                <footer className="explorer-footer">
                  <span>
                    {selectedProject.note ??
                      `${selectedProject.category} · 2026`}
                  </span>
                  <ProjectLinks project={selectedProject} />
                </footer>
              </div>
            </div>

            <div className="explorer-statusbar">
              <span>
                {String(selectedIndex).padStart(2, "0")} FILE SELECTED
              </span>
              <span>{projectStatus(selectedProject).label}</span>
              <span>{selectedProject.technologies.length} TOOLS</span>
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
}
