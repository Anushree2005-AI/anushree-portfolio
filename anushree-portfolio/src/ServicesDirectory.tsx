import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  FileText,
  Mail,
  Moon,
  Send,
  Sun,
} from "lucide-react";
import { usePrefersReducedMotion } from "./hooks/usePrefersReducedMotion";
import {
  hasLiveDemo,
  projects,
  type Project,
  type ProjectScreenshot,
} from "./data/projects";
import { projectDossiers } from "./data/projectDossiers";
import {
  experienceEvidence,
  findService,
  INQUIRY_EMAIL,
  serviceTiers,
  type Service,
  type ServiceTier,
  type ServiceTierId,
} from "./data/services";
import "./ServicesDirectory.css";

type ServiceTheme = "light" | "dark";
type TextField = "name" | "email" | "description" | "budget" | "timeline";
type RequiredField = "name" | "email" | "serviceId" | "description";

interface InquiryFormValues {
  name: string;
  email: string;
  description: string;
  budget: string;
  timeline: string;
}

interface SubmitState {
  status: "idle" | "submitting" | "success" | "error";
  mailto?: string;
  plainText?: string;
  message?: string;
}

interface FormSubmitResponse {
  success?: boolean | string;
  message?: string;
}

interface ResolvedEvidence {
  id: string;
  title: string;
  context: string;
  description: string;
  angle: string;
  tags: string[];
  project?: Project;
  screenshot?: ProjectScreenshot;
  href?: string;
  hrefLabel?: string;
}

const THEME_STORAGE_KEY = "anushree-services-theme";
const totalServiceCount = serviceTiers.reduce(
  (count, tier) => count + tier.services.length,
  0,
);
const initialService = serviceTiers[0].services[0];
const requiredFieldOrder: RequiredField[] = [
  "name",
  "email",
  "serviceId",
  "description",
];
const emptyFormValues: InquiryFormValues = {
  name: "",
  email: "",
  description: "",
  budget: "",
  timeline: "",
};

function readInitialTheme(): ServiceTheme {
  if (typeof window === "undefined") return "light";
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === "light" || stored === "dark") return stored;
  } catch {
    // Storage can be unavailable in privacy-restricted contexts.
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function screenshotsFor(project: Project): ProjectScreenshot[] {
  const dossier = projectDossiers[project.id];
  if (dossier?.screenshots?.length) return dossier.screenshots;
  if (project.screenshots?.length) return project.screenshots;
  return [];
}

function resolveEvidence(id: string, angle: string): ResolvedEvidence | null {
  const project = projects.find((entry) => entry.id === id);
  if (project) {
    return {
      id,
      title: project.title,
      context: project.category,
      description: project.summary,
      angle,
      tags: project.technologies.slice(0, 4),
      project,
      screenshot: screenshotsFor(project)[0],
    };
  }

  const external = experienceEvidence[id];
  if (!external) return null;

  return {
    id,
    title: external.title,
    context: external.context,
    description: external.summary,
    angle,
    tags: external.tags,
    href: external.href,
    hrefLabel: external.hrefLabel,
  };
}

function fieldElementId(field: RequiredField) {
  return field === "serviceId" ? "inquiry-service" : `inquiry-${field}`;
}

function validateInquiry(
  values: InquiryFormValues,
  serviceId: string,
): Partial<Record<RequiredField, string>> {
  const errors: Partial<Record<RequiredField, string>> = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const description = values.description.trim();

  if (!name) {
    errors.name = "Please enter your name.";
  }

  if (!email) {
    errors.email = "Please enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Enter an email address in the format name@example.com.";
  }

  if (!findService(serviceId)) {
    errors.serviceId = "Choose the service you are interested in.";
  }

  if (!description) {
    errors.description = "Describe the project or outcome you have in mind.";
  }

  return errors;
}

async function sendInquiry(payload: Record<string, string>): Promise<{
  ok: boolean;
  message: string;
}> {
  const response = await fetch(
    `https://formsubmit.co/ajax/${encodeURIComponent(INQUIRY_EMAIL)}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    },
  );

  let data: FormSubmitResponse = {};
  try {
    data = (await response.json()) as FormSubmitResponse;
  } catch {
    // A non-JSON response is treated as a delivery failure.
  }

  return {
    ok: response.ok && String(data.success) === "true",
    message: typeof data.message === "string" ? data.message : "",
  };
}

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall back to a temporary selected text field.
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();

  let copied: boolean;
  try {
    copied = document.execCommand("copy");
  } catch {
    copied = false;
  }

  textarea.remove();
  return copied;
}

function EvidenceCard({
  evidence,
  onOpenProject,
}: {
  evidence: ResolvedEvidence;
  onOpenProject: (projectId: string) => void;
}) {
  const project = evidence.project;

  return (
    <article className="service-evidence-card">
      <div
        className={`service-evidence-preview ${
          evidence.screenshot ? "has-image" : "is-text"
        }`}
      >
        {evidence.screenshot ? (
          <>
            <img
              src={evidence.screenshot.src}
              alt={evidence.screenshot.alt}
              width="1440"
              height="900"
              loading="lazy"
              decoding="async"
              className={
                evidence.screenshot.fit === "contain" ? "is-contain" : ""
              }
            />
            <span className="service-evidence-preview-label">
              {evidence.screenshot.label}
            </span>
          </>
        ) : (
          <div className="service-evidence-text-preview">
            <span>PROJECT RECORD</span>
            <strong>{evidence.title}</strong>
            <span>{evidence.context}</span>
            <div className="service-evidence-lines" aria-hidden="true">
              <i />
              <i />
              <i />
            </div>
            <em>Text preview · no public screenshot</em>
          </div>
        )}
      </div>

      <div className="service-evidence-copy">
        <span className="service-evidence-context">{evidence.context}</span>
        <h5>{evidence.title}</h5>
        <p>{evidence.angle}</p>
        {!project ? (
          <p className="service-evidence-detail">{evidence.description}</p>
        ) : null}

        {evidence.tags.length ? (
          <div className="service-evidence-tags" aria-label="Evidence topics">
            {evidence.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        ) : null}

        <div className="service-evidence-actions">
          {project ? (
            <button
              type="button"
              className="service-evidence-action is-primary"
              onClick={() => onOpenProject(project.id)}
              aria-haspopup="dialog"
            >
              OPEN PROJECT FILE
              <ArrowUpRight size={12} strokeWidth={1.6} aria-hidden="true" />
            </button>
          ) : null}

          {project && hasLiveDemo(project) && project.demoUrl ? (
            <a
              className="service-evidence-action"
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer"
            >
              LIVE DEMO
              <ArrowUpRight size={12} strokeWidth={1.6} aria-hidden="true" />
            </a>
          ) : null}

          {project?.githubUrl ? (
            <a
              className="service-evidence-action"
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
            >
              SOURCE
              <ArrowUpRight size={12} strokeWidth={1.6} aria-hidden="true" />
            </a>
          ) : null}

          {project?.paperUrl ? (
            <a
              className="service-evidence-action"
              href={project.paperUrl}
              target="_blank"
              rel="noreferrer"
            >
              <FileText size={12} strokeWidth={1.6} aria-hidden="true" />
              PAPER
            </a>
          ) : null}

          {!project && evidence.href ? (
            <a className="service-evidence-action" href={evidence.href}>
              {evidence.hrefLabel ?? "VIEW RECORD"}
              <ArrowRight size={12} strokeWidth={1.6} aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

function ServiceDetail({
  tier,
  service,
  onDiscuss,
  onOpenProject,
}: {
  tier: ServiceTier;
  service: Service;
  onDiscuss: (serviceId: string) => void;
  onOpenProject: (projectId: string) => void;
}) {
  const evidence = service.evidence
    .map((reference) => resolveEvidence(reference.id, reference.angle))
    .filter((entry): entry is ResolvedEvidence => entry !== null);

  return (
    <article
      id="service-detail-panel"
      className="service-detail"
      aria-labelledby="service-detail-title"
    >
      <header className="service-detail-head">
        <div>
          <span className="service-detail-kicker">
            {tier.label} / {service.name}
          </span>
          <h3 id="service-detail-title">{service.name}</h3>
          <p>{service.summary}</p>
        </div>
        <button
          type="button"
          className="service-cta"
          onClick={() => onDiscuss(service.id)}
        >
          Discuss This Project
          <ArrowUpRight size={15} strokeWidth={1.7} aria-hidden="true" />
        </button>
      </header>

      <div className="service-detail-grid">
        <section className="service-detail-block">
          <h4>THE PROBLEM</h4>
          <p>{service.problem}</p>
        </section>
        <section className="service-detail-block">
          <h4>THE APPROACH</h4>
          <p>{service.solution}</p>
        </section>
      </div>

      <div className="service-detail-lists">
        <section className="service-detail-block">
          <h4>WHAT YOU RECEIVE</h4>
          <ul className="service-deliverables">
            {service.deliverables.map((deliverable) => (
              <li key={deliverable}>
                <Check size={13} strokeWidth={1.8} aria-hidden="true" />
                <span>{deliverable}</span>
              </li>
            ))}
          </ul>
        </section>
        <section className="service-detail-block">
          <h4>EXAMPLE USE CASES</h4>
          <ul className="service-use-cases">
            {service.useCases.map((useCase) => (
              <li key={useCase}>{useCase}</li>
            ))}
          </ul>
        </section>
      </div>

      <section className="service-detail-block">
        <h4>TECHNOLOGIES &amp; METHODS</h4>
        <div className="service-tech-list">
          {service.technologies.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>
      </section>

      {service.scopeNote ? (
        <aside className="service-scope-note">
          <span>SCOPE NOTE</span>
          <p>{service.scopeNote}</p>
        </aside>
      ) : null}

      <section className="service-evidence">
        <div className="service-evidence-head">
          <h4>RELATED PROJECT EVIDENCE</h4>
          <span>
            {String(evidence.length).padStart(2, "0")}{" "}
            {evidence.length === 1 ? "REFERENCE" : "REFERENCES"}
          </span>
        </div>
        <div
          className={`service-evidence-grid ${
            evidence.length > 1 ? "is-pair" : ""
          }`}
        >
          {evidence.map((entry) => (
            <EvidenceCard
              key={entry.id}
              evidence={entry}
              onOpenProject={onOpenProject}
            />
          ))}
        </div>
      </section>

      <footer className="service-detail-footer">
        <p>
          Every project starts with scope. Share the context and I will help
          identify a practical next step.
        </p>
        <button
          type="button"
          className="service-cta is-quiet"
          onClick={() => onDiscuss(service.id)}
        >
          Discuss This Project
          <ArrowRight size={14} strokeWidth={1.7} aria-hidden="true" />
        </button>
      </footer>
    </article>
  );
}

export default function ServicesDirectory() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [theme, setTheme] = useState<ServiceTheme>(readInitialTheme);
  const [selectedServiceId, setSelectedServiceId] = useState(
    initialService.id,
  );
  const [formValues, setFormValues] =
    useState<InquiryFormValues>(emptyFormValues);
  const [errors, setErrors] = useState<
    Partial<Record<RequiredField, string>>
  >({});
  const [submitState, setSubmitState] = useState<SubmitState>({
    status: "idle",
  });
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">(
    "idle",
  );

  const tabRefs = useRef<Record<ServiceTierId, HTMLButtonElement | null>>({
    integrate: null,
    develop: null,
    engineer: null,
  });
  const focusTimerRef = useRef<number | null>(null);

  const selection = findService(selectedServiceId) ?? {
    tier: serviceTiers[0],
    service: initialService,
  };
  const activeTier = selection.tier;
  const selectedService = selection.service;

  useEffect(() => {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Storage can be unavailable in privacy-restricted contexts.
    }
  }, [theme]);

  useEffect(() => {
    return () => {
      if (focusTimerRef.current) {
        window.clearTimeout(focusTimerRef.current);
      }
    };
  }, []);

  const clearStatus = () => {
    setSubmitState({ status: "idle" });
    setCopyStatus("idle");
  };

  const selectService = (serviceId: string, origin: "directory" | "cta" | "form") => {
    if (serviceId === selectedServiceId) return;

    setSelectedServiceId(serviceId);
    setErrors((currentErrors) => {
      if (!currentErrors.serviceId) return currentErrors;
      const nextErrors = { ...currentErrors };
      delete nextErrors.serviceId;
      return nextErrors;
    });
    clearStatus();

    if (origin === "directory" && window.matchMedia("(max-width: 900px)").matches) {
      window.setTimeout(() => {
        document.getElementById("service-detail-panel")?.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
          block: "start",
        });
      }, 70);
    }
  };

  const handleTabKeyDown = (
    event: ReactKeyboardEvent<HTMLButtonElement>,
    currentIndex: number,
  ) => {
    let nextIndex: number | null = null;

    if (event.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % serviceTiers.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (currentIndex - 1 + serviceTiers.length) % serviceTiers.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = serviceTiers.length - 1;
    }

    if (nextIndex === null) return;

    event.preventDefault();
    const nextTier = serviceTiers[nextIndex];
    selectService(nextTier.services[0].id, "cta");
    tabRefs.current[nextTier.id]?.focus();
  };

  const handleDiscuss = (serviceId: string) => {
    selectService(serviceId, "cta");

    if (focusTimerRef.current) {
      window.clearTimeout(focusTimerRef.current);
    }

    const inquiry = document.getElementById("services-inquiry");
    inquiry?.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });

    focusTimerRef.current = window.setTimeout(
      () => {
        document.getElementById("inquiry-name")?.focus({ preventScroll: true });
      },
      prefersReducedMotion ? 0 : 420,
    );
  };

  const handleOpenProject = (projectId: string) => {
    window.dispatchEvent(
      new CustomEvent("open-project", { detail: projectId }),
    );
  };

  const updateField = (field: TextField, value: string) => {
    setFormValues((current) => ({ ...current, [field]: value }));

    if (field === "name" || field === "email" || field === "description") {
      setErrors((currentErrors) => {
        if (!currentErrors[field]) return currentErrors;
        const nextErrors = { ...currentErrors };
        delete nextErrors[field];
        return nextErrors;
      });
    }

    if (submitState.status === "success" || submitState.status === "error") {
      clearStatus();
    } else if (copyStatus !== "idle") {
      setCopyStatus("idle");
    }
  };

  const handleServiceSelect = (serviceId: string) => {
    selectService(serviceId, "form");
    clearStatus();
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitState.status === "submitting") return;

    const nextErrors = validateInquiry(formValues, selectedServiceId);
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      clearStatus();
      const firstInvalid = requiredFieldOrder.find(
        (field) => nextErrors[field],
      );
      if (firstInvalid) {
        document.getElementById(fieldElementId(firstInvalid))?.focus();
      }
      return;
    }

    const currentSelection = findService(selectedServiceId);
    if (!currentSelection) return;

    const name = formValues.name.trim();
    const email = formValues.email.trim();
    const description = formValues.description.trim();
    const budget = formValues.budget.trim() || "Not specified";
    const timeline = formValues.timeline.trim() || "Not specified";
    const serviceLine = `${currentSelection.tier.label} / ${currentSelection.service.name}`;
    const subject = `Project inquiry: ${currentSelection.service.name}`;
    const plainText = [
      "Hi Anushree,",
      "",
      `Name: ${name}`,
      `Email: ${email}`,
      `Selected service: ${serviceLine}`,
      `Budget: ${budget}`,
      `Timeline: ${timeline}`,
      "",
      "Project description:",
      description,
      "",
    ].join("\n");

    const mailto = `mailto:${INQUIRY_EMAIL}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(plainText)}`;

    setErrors({});
    setCopyStatus("idle");
    setSubmitState({ status: "submitting" });

    try {
      const result = await sendInquiry({
        Name: name,
        Email: email,
        Service: serviceLine,
        Budget: budget,
        Timeline: timeline,
        Description: description,
        _replyto: email,
        _subject: subject,
        _template: "table",
        _captcha: "false",
        _honey: "",
      });

      if (result.ok) {
        setFormValues(emptyFormValues);
        setSubmitState({
          status: "success",
          message: `Thanks, ${name}. Your inquiry was sent to Anushree. A reply will go to ${email}.`,
        });
        return;
      }

      const activationPending = /activat/i.test(result.message);
      setSubmitState({
        status: "error",
        mailto,
        plainText,
        message: activationPending
          ? "The form service needs a one-time activation before it can deliver inquiries. Send your details directly by email using the button below."
          : "The inquiry could not be sent automatically. Your details are still filled in, so you can try again or send them directly by email.",
      });
    } catch {
      setSubmitState({
        status: "error",
        mailto,
        plainText,
        message:
          "The inquiry could not be sent automatically. Check your connection and try again, or send your details directly by email.",
      });
    }
  };

  const handleCopyDetails = async () => {
    if (!submitState.plainText) return;
    const copied = await copyText(submitState.plainText);
    setCopyStatus(copied ? "copied" : "error");
  };

  const isSubmitting = submitState.status === "submitting";

  return (
    <section
      className="section services"
      id="services"
      data-theme={theme}
      aria-labelledby="services-title"
    >
      <div className="section-head services-section-head">
        <span className="section-number">ON DEMAND / SERVICES</span>
        <div className="services-head-tools">
          <span className="section-note">
            {String(totalServiceCount).padStart(2, "0")} services · Three
            starting points
          </span>
          <button
            type="button"
            className="services-theme-toggle"
            onClick={() =>
              setTheme((current) => (current === "light" ? "dark" : "light"))
            }
            aria-label={
              theme === "light"
                ? "Switch services section to dark theme"
                : "Switch services section to light theme"
            }
          >
            {theme === "light" ? (
              <Moon size={13} strokeWidth={1.7} aria-hidden="true" />
            ) : (
              <Sun size={13} strokeWidth={1.7} aria-hidden="true" />
            )}
            <span>{theme === "light" ? "DARK VIEW" : "LIGHT VIEW"}</span>
          </button>
        </div>
      </div>

      <div className="services-intro">
        <div>
          <span className="services-kicker">
            FREELANCE SERVICES / {String(totalServiceCount).padStart(2, "0")}{" "}
            CAPABILITIES
          </span>
          <h2 id="services-title">
            WHAT I CAN BUILD
            <br />
            <em>FOR YOU</em>
          </h2>
        </div>

        <div className="services-intro-copy">
          <p>
            From practical automation to intelligent applications, I turn ideas
            into useful technology.
          </p>
          <p>
            Choose a starting point. Explore the solutions. Let&apos;s build
            something useful.
          </p>
          <p className="services-positioning-note">
            INTEGRATE and DEVELOP are available as scoped freelance services.
            ENGINEER covers specialized solutions that begin with a feasibility
            conversation.
          </p>
        </div>
      </div>

      <div className="services-directory">
        <div
          className="services-tabs"
          role="tablist"
          aria-label="Service categories"
        >
          {serviceTiers.map((tier, index) => {
            const isActive = tier.id === activeTier.id;

            return (
              <button
                key={tier.id}
                ref={(node) => {
                  tabRefs.current[tier.id] = node;
                }}
                type="button"
                role="tab"
                id={`services-tab-${tier.id}`}
                className={`services-tab ${isActive ? "is-active" : ""}`}
                aria-selected={isActive}
                aria-controls="services-tier-panel"
                tabIndex={isActive ? 0 : -1}
                onClick={() => selectService(tier.services[0].id, "cta")}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
              >
                <span className="services-tab-index">{tier.index}</span>
                <span className="services-tab-label">{tier.label}</span>
                <span className="services-tab-count">
                  {String(tier.services.length).padStart(2, "0")}
                </span>
              </button>
            );
          })}
        </div>

        <div
          className="services-tier-panel"
          id="services-tier-panel"
          role="tabpanel"
          aria-labelledby={`services-tab-${activeTier.id}`}
        >
          <div className="services-tier-head">
            <div className="services-tier-summary">
              <span className="services-tier-label">
                {activeTier.index} / {activeTier.label}
              </span>
              <p>{activeTier.description}</p>
            </div>
            <span
              className={`services-status ${
                activeTier.id === "engineer"
                  ? "is-specialized"
                  : "is-available"
              }`}
            >
              {activeTier.status}
            </span>
          </div>

          <div className="services-directory-grid">
            <div className="services-menu">
              <div className="services-menu-head">
                <span>SELECT A SERVICE</span>
                <span>
                  {String(activeTier.services.length).padStart(2, "0")}
                </span>
              </div>
              <div
                className="services-menu-list"
                role="group"
                aria-label={`${activeTier.label} services`}
              >
                {activeTier.services.map((service, index) => {
                  const isSelected = service.id === selectedService.id;

                  return (
                    <button
                      key={service.id}
                      type="button"
                      className={`service-option ${
                        isSelected ? "is-selected" : ""
                      }`}
                      aria-pressed={isSelected}
                      aria-controls="service-detail-panel"
                      onClick={() =>
                        selectService(service.id, "directory")
                      }
                    >
                      <span className="service-option-index">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="service-option-name">
                        {service.name}
                      </span>
                      <ArrowRight
                        size={14}
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            <ServiceDetail
              key={selectedService.id}
              tier={activeTier}
              service={selectedService}
              onDiscuss={handleDiscuss}
              onOpenProject={handleOpenProject}
            />
          </div>
        </div>
      </div>

      <section
        className="services-inquiry"
        id="services-inquiry"
        aria-labelledby="services-inquiry-title"
      >
        <div className="services-inquiry-intro">
          <span className="services-kicker">
            START A CONVERSATION / PROJECT INQUIRY
          </span>
          <h3 id="services-inquiry-title">
            Tell me what you want
            <br />
            <em>to build.</em>
          </h3>
          <p>
            Share the rough idea, the current workflow and any constraints you
            already know about. I will review whether it fits the services
            listed above and what information is needed to move forward.
          </p>

          <div className="services-inquiry-steps">
            <div>
              <span>01</span>
              <p>Describe the task, users and useful outcome.</p>
            </div>
            <div>
              <span>02</span>
              <p>Clarify scope, data, tools and feasibility.</p>
            </div>
            <div>
              <span>03</span>
              <p>Agree the plan before any implementation begins.</p>
            </div>
          </div>

          <a className="services-direct-email" href={`mailto:${INQUIRY_EMAIL}`}>
            <Mail size={14} strokeWidth={1.6} aria-hidden="true" />
            {INQUIRY_EMAIL}
          </a>
        </div>

        <form className="services-form" onSubmit={handleSubmit} noValidate>
          <div className="services-form-head">
            <span>PROJECT BRIEF</span>
            <span>
              {activeTier.label} /{" "}
              {String(
                activeTier.services.findIndex(
                  (service) => service.id === selectedService.id,
                ) + 1,
              ).padStart(2, "0")}
            </span>
          </div>

          <div className="inquiry-field">
            <label htmlFor="inquiry-name">
              Name <span aria-hidden="true">REQUIRED</span>
            </label>
            <input
              id="inquiry-name"
              name="name"
              type="text"
              autoComplete="name"
              value={formValues.name}
              onChange={(event) => updateField("name", event.target.value)}
              aria-invalid={errors.name ? true : undefined}
              aria-describedby={errors.name ? "inquiry-name-error" : undefined}
              required
            />
            {errors.name ? (
              <p className="inquiry-error" id="inquiry-name-error">
                {errors.name}
              </p>
            ) : null}
          </div>

          <div className="inquiry-field">
            <label htmlFor="inquiry-email">
              Email <span aria-hidden="true">REQUIRED</span>
            </label>
            <input
              id="inquiry-email"
              name="email"
              type="email"
              autoComplete="email"
              value={formValues.email}
              onChange={(event) => updateField("email", event.target.value)}
              aria-invalid={errors.email ? true : undefined}
              aria-describedby={
                errors.email ? "inquiry-email-error" : undefined
              }
              required
            />
            {errors.email ? (
              <p className="inquiry-error" id="inquiry-email-error">
                {errors.email}
              </p>
            ) : null}
          </div>

          <div className="inquiry-field">
            <label htmlFor="inquiry-service">
              Selected service <span aria-hidden="true">REQUIRED</span>
            </label>
            <select
              id="inquiry-service"
              name="service"
              value={selectedServiceId}
              onChange={(event) => handleServiceSelect(event.target.value)}
              aria-invalid={errors.serviceId ? true : undefined}
              aria-describedby={
                errors.serviceId ? "inquiry-service-error" : undefined
              }
              required
            >
              {serviceTiers.map((tier) => (
                <optgroup key={tier.id} label={`${tier.index} / ${tier.label}`}>
                  {tier.services.map((service) => (
                    <option key={service.id} value={service.id}>
                      {service.name}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
            {errors.serviceId ? (
              <p className="inquiry-error" id="inquiry-service-error">
                {errors.serviceId}
              </p>
            ) : null}
          </div>

          <div className="inquiry-field">
            <label htmlFor="inquiry-description">
              Project description <span aria-hidden="true">REQUIRED</span>
            </label>
            <textarea
              id="inquiry-description"
              name="description"
              rows={5}
              value={formValues.description}
              onChange={(event) =>
                updateField("description", event.target.value)
              }
              placeholder="What are you trying to build or improve? Share the current workflow, who will use it and what a useful outcome looks like."
              aria-invalid={errors.description ? true : undefined}
              aria-describedby={
                errors.description ? "inquiry-description-error" : undefined
              }
              required
            />
            {errors.description ? (
              <p className="inquiry-error" id="inquiry-description-error">
                {errors.description}
              </p>
            ) : null}
          </div>

          <div className="inquiry-field-row">
            <div className="inquiry-field">
              <label htmlFor="inquiry-budget">
                Budget <span aria-hidden="true">OPTIONAL</span>
              </label>
              <input
                id="inquiry-budget"
                name="budget"
                type="text"
                value={formValues.budget}
                onChange={(event) => updateField("budget", event.target.value)}
                placeholder="A range or rough idea"
              />
            </div>

            <div className="inquiry-field">
              <label htmlFor="inquiry-timeline">
                Timeline <span aria-hidden="true">OPTIONAL</span>
              </label>
              <input
                id="inquiry-timeline"
                name="timeline"
                type="text"
                value={formValues.timeline}
                onChange={(event) =>
                  updateField("timeline", event.target.value)
                }
                placeholder="Target date or preferred pace"
              />
            </div>
          </div>

          <div className="services-form-actions">
            <button
              type="submit"
              className="services-submit"
              disabled={isSubmitting}
              aria-busy={isSubmitting || undefined}
            >
              {isSubmitting ? "SENDING..." : "SEND INQUIRY"}
              <Send size={14} strokeWidth={1.7} aria-hidden="true" />
            </button>
            <p>
              Your message is sent directly to Anushree. No email app required.
            </p>
          </div>

          {submitState.status === "success" ? (
            <div className="inquiry-status is-success" role="status">
              <span className="inquiry-status-tag">INQUIRY SENT</span>
              <p>{submitState.message}</p>
            </div>
          ) : submitState.status === "error" ? (
            <div className="inquiry-status is-error" role="alert">
              <span className="inquiry-status-tag">NOT SENT</span>
              <p>{submitState.message}</p>
              <div className="inquiry-status-actions">
                <a
                  className="inquiry-status-link"
                  href={submitState.mailto}
                  rel="noreferrer"
                >
                  EMAIL ANUSHREE DIRECTLY
                  <ArrowUpRight
                    size={13}
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                </a>
                <button
                  type="button"
                  className="inquiry-copy-button"
                  onClick={handleCopyDetails}
                >
                  COPY INQUIRY DETAILS
                </button>
              </div>
              {copyStatus === "copied" ? (
                <p className="inquiry-copy-message">
                  Inquiry details copied to your clipboard.
                </p>
              ) : copyStatus === "error" ? (
                <p className="inquiry-copy-message is-error">
                  Could not copy automatically. The email link still contains
                  every detail.
                </p>
              ) : null}
            </div>
          ) : null}
        </form>
      </section>
    </section>
  );
}
