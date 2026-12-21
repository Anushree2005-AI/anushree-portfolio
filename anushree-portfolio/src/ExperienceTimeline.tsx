import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent,
} from "react";
import { ArrowUpRight, X } from "lucide-react";
import { experiences } from "./data/experience";
import "./ExperienceTimeline.css";

export default function ExperienceTimeline() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const selectedIndex = selectedId
    ? experiences.findIndex((entry) => entry.id === selectedId)
    : -1;
  const selected = selectedIndex >= 0 ? experiences[selectedIndex] : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !selected) return;

    if (!dialog.open) {
      dialog.showModal();
      dialog
        .querySelector<HTMLButtonElement>(".experience-dialog-close")
        ?.focus({ preventScroll: true });
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [selected]);

  const openExperience = (
    experienceId: string,
    trigger: HTMLButtonElement,
  ) => {
    triggerRef.current = trigger;
    setSelectedId(experienceId);
  };

  const closeExperience = () => {
    dialogRef.current?.close();
  };

  const handleDialogClose = () => {
    setSelectedId(null);
    const trigger = triggerRef.current;
    window.requestAnimationFrame(() => {
      if (trigger?.isConnected) {
        trigger.focus({ preventScroll: true });
      }
    });
  };

  const handleDialogClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) {
      closeExperience();
    }
  };

  const handleDialogKeyDown = (
    event: ReactKeyboardEvent<HTMLDialogElement>,
  ) => {
    if (event.key !== "Tab") return;

    const dialog = dialogRef.current;
    if (!dialog) return;

    const focusable = Array.from(
      dialog.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ),
    ).filter((element) => element.getClientRects().length > 0);

    if (!focusable.length) {
      event.preventDefault();
      return;
    }

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const activeInside = dialog.contains(document.activeElement);

    if (event.shiftKey) {
      if (!activeInside || document.activeElement === first) {
        event.preventDefault();
        last.focus();
      }
    } else if (!activeInside || document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return (
    <div className="experience-timeline">
      <div
        className="experience-rail"
        role="group"
        aria-label="Internship experience, most recent first"
      >
        {experiences.map((entry, index) => {
          const isActive = entry.id === selectedId;

          return (
            <button
              key={entry.id}
              id={`experience-trigger-${entry.id}`}
              type="button"
              className={`experience-stop ${isActive ? "is-active" : ""}`}
              aria-haspopup="dialog"
              aria-controls="experience-dialog"
              aria-label={`${entry.company}, ${entry.role}, ${entry.period}. Open experience details.`}
              onClick={(event) =>
                openExperience(entry.id, event.currentTarget)
              }
            >
              <span className="experience-marker" aria-hidden="true" />
              <span className="experience-index">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="experience-open-cue" aria-hidden="true">
                Open
                <ArrowUpRight size={11} strokeWidth={1.6} />
              </span>
              <span className="experience-period">{entry.period}</span>
              <span className="experience-company">{entry.company}</span>
              <span className="experience-role">{entry.role}</span>
            </button>
          );
        })}
      </div>

      <dialog
        ref={dialogRef}
        id="experience-dialog"
        className="experience-dialog"
        aria-labelledby={selected ? "experience-dialog-title" : undefined}
        onClose={handleDialogClose}
        onClick={handleDialogClick}
        onKeyDown={handleDialogKeyDown}
      >
        {selected && (
          <div className="experience-dialog-shell">
            <header className="experience-dialog-bar">
              <span className="experience-dialog-bar-label">
                Experience file ·{" "}
                {String(selectedIndex + 1).padStart(2, "0")} /{" "}
                {String(experiences.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                className="experience-dialog-close"
                aria-label="Close experience details"
                onClick={closeExperience}
              >
                <X size={16} strokeWidth={1.7} />
              </button>
            </header>

            <div className="experience-dialog-scroll">
              <div className="experience-dialog-heading">
                <div>
                  <span className="experience-label">
                    Internship ·{" "}
                    {String(selectedIndex + 1).padStart(2, "0")}
                  </span>
                  <h2
                    id="experience-dialog-title"
                    className="experience-dialog-title"
                  >
                    {selected.company}
                  </h2>
                  <p className="experience-dialog-role">{selected.role}</p>
                </div>
                <p className="experience-dialog-period">{selected.period}</p>
              </div>

              <div className="experience-dialog-body">
                <div className="experience-highlights">
                  <span className="experience-label">
                    Work performed &amp; contribution
                  </span>
                  <ul>
                    {selected.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </div>

                <aside
                  className="experience-dialog-aside"
                  aria-label="Technologies and certificate"
                >
                  <div className="experience-tech">
                    <span className="experience-label">
                      Technologies &amp; methods
                    </span>
                    <ul className="experience-tech-list">
                      {selected.technologies.map((technology) => (
                        <li key={technology}>{technology}</li>
                      ))}
                    </ul>
                  </div>

                  {selected.certificate ? (
                    <div className="experience-certificate">
                      <span className="experience-label">Certificate</span>
                      <a
                        className="experience-certificate-link"
                        href={selected.certificate.file}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <span className="experience-certificate-title">
                          {selected.certificate.label}
                        </span>
                        <span className="experience-certificate-action">
                          View proof
                          <ArrowUpRight size={13} strokeWidth={1.6} />
                        </span>
                      </a>
                    </div>
                  ) : (
                    <div className="experience-certificate">
                      <span className="experience-label">Certificate</span>
                      <div className="experience-certificate-slot">
                        <span className="placeholder-tag">Placeholder</span>
                        <h4>Internship certificate</h4>
                        <p>Certificate proof has not been added yet.</p>
                      </div>
                    </div>
                  )}
                </aside>
              </div>

              <footer className="experience-dialog-footer">
                <span>Experience record</span>
                <span>
                  File {String(selectedIndex + 1).padStart(2, "0")} /{" "}
                  {String(experiences.length).padStart(2, "0")}
                </span>
              </footer>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
