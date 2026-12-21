import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import AIExplorerSection from "./AIExplorerSection";
import CertificationCarousel from "./CertificationCarousel";
import ExperienceTimeline from "./ExperienceTimeline";
import GreetingIntro from "./GreetingIntro";
import HeroBackdrop from "./HeroBackdrop";
import ProjectExplorer from "./ProjectExplorer";
import ServicesDirectory from "./ServicesDirectory";
import SkillOrbit from "./SkillOrbit";
import WelcomeScreen from "./WelcomeScreen";
import { achievements, publications } from "./data/credentials";
import { profile } from "./data/profile";
import { skills } from "./data/skills";
import { hasLiveDemo, projects } from "./data/projects";
import "./index.css";
import "./HeroPreview.css";

const publicRepoCount = projects.filter(
  (project) => project.githubUrl,
).length;
const liveDemoCount = projects.filter(hasLiveDemo).length;
const WELCOME_ARRIVAL_MS = 980;

type IntroPhase = "greeting" | "to-welcome" | "welcome" | "portfolio";

function App() {
  const [introPhase, setIntroPhase] = useState<IntroPhase>("greeting");
  const heroTitleRef = useRef<HTMLHeadingElement>(null);
  const focusHeroRef = useRef(false);
  const showGreeting = introPhase === "greeting" || introPhase === "to-welcome";
  const showWelcome = introPhase === "to-welcome" || introPhase === "welcome";
  const portfolioLocked = introPhase !== "portfolio";

  useEffect(() => {
    if (portfolioLocked || !focusHeroRef.current) return;
    focusHeroRef.current = false;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    heroTitleRef.current?.focus({ preventScroll: true });
  }, [portfolioLocked]);

  useEffect(() => {
    if (introPhase !== "to-welcome") return;
    const timer = window.setTimeout(() => {
      setIntroPhase("welcome");
    }, WELCOME_ARRIVAL_MS);
    return () => window.clearTimeout(timer);
  }, [introPhase]);

  const handleGreetingComplete = useCallback(() => {
    setIntroPhase("to-welcome");
  }, []);

  const handleEnterPortfolio = () => {
    focusHeroRef.current = true;
    setIntroPhase("portfolio");
  };

  const handleReplayIntro = () => {
    focusHeroRef.current = false;
    setIntroPhase("greeting");
  };

  return (
    <>
      <div
        className={`portfolio-shell${portfolioLocked ? " is-behind-intro" : ""}`}
        inert={portfolioLocked}
        aria-hidden={portfolioLocked || undefined}
      >
        <a className="skip-link" href="#main">
          SKIP TO CONTENT
        </a>

        <header className="site-header">
          <nav className="navbar" aria-label="Primary">
            <a
              className="brand"
              href="#top"
              aria-label={`${profile.name}, back to top`}
            >
              AU<span>.</span>
            </a>

            <div className="nav-links">
              <a href="#work">WORK</a>
              <a href="#services">SERVICES</a>
              <a href="#experience">EXPERIENCE</a>
              <a href="#capabilities">CAPABILITIES</a>
              <a href="#credentials">CREDENTIALS</a>
              <a href="#notes">NOTES</a>
              <a href="#about">ABOUT</a>
            </div>

            <a className="contact-link" href="#contact">
              LET'S TALK
              <ArrowUpRight size={14} strokeWidth={1.6} />
            </a>
          </nav>
        </header>

        <main id="main">
          <section
            className="hero hero-flow"
            id="top"
            aria-labelledby="hero-title"
          >
            <HeroBackdrop />

            <div className="hero-top">
              <span>PORTFOLIO · 2026 · DATA FLOW</span>
              <span>
                {profile.role} · {profile.location}
              </span>
            </div>

            <div className="hero-stage">
              <SkillOrbit />
            </div>

            <div className="hero-copy">
              <h1 id="hero-title" ref={heroTitleRef} tabIndex={-1}>
                Beyond the
                <br />
                <em>algorithm.</em>
              </h1>

              <div className="hero-copy-right">
                <p>
                  I'm Anushree, an AI/ML engineer exploring the intersection of
                  intelligent technology, thoughtful design and real-world
                  problems.
                </p>

                <div className="hero-actions">
                  <a className="primary-button" href="#work">
                    EXPLORE MY WORK
                    <ArrowUpRight size={16} strokeWidth={1.6} />
                  </a>
                  <a className="text-link" href="#about">
                    MORE ABOUT ME
                  </a>
                </div>
              </div>
            </div>

            <div className="hero-bottom">
              <span className="scroll-cue">
                SCROLL TO EXPLORE
                <ArrowDown size={14} strokeWidth={1.6} />
              </span>
              <span>GENERATIVE AI · MACHINE LEARNING · COMPUTER VISION</span>
            </div>
          </section>

          <section className="section about" id="about" aria-labelledby="about-title">
            <div className="section-head">
              <span className="section-number">01 / Profile</span>
              <span className="section-note">The person behind the models</span>
            </div>

            <div className="about-grid">
              <h2 id="about-title">
                Technology is powerful.
                <br />
                <em>Purpose makes it meaningful.</em>
              </h2>

              <div className="about-body">
                <p>{profile.intro}</p>

                <dl className="about-meta">
                  <div>
                    <dt>Based in</dt>
                    <dd>{profile.location}</dd>
                  </div>
                  <div>
                    <dt>Focus</dt>
                    <dd>
                      Machine learning, NLP, computer vision and generative AI
                    </dd>
                  </div>
                  <div>
                    <dt>Currently</dt>
                    <dd>{profile.availability}</dd>
                  </div>
                </dl>
              </div>
            </div>
          </section>

          <section className="section work" id="work" aria-labelledby="work-title">
            <div className="section-head">
              <span className="section-number">02 / Selected Work</span>
              <span className="section-note">
                {String(projects.length).padStart(2, "0")} projects ·{" "}
                {String(publicRepoCount).padStart(2, "0")} linked repositories
              </span>
            </div>

            <div className="work-intro">
              <h2 id="work-title">
                Built in the open.
                <br />
                <em>Verified in public.</em>
              </h2>

              <div className="work-intro-copy">
                <p>
                  A selected index of applied machine learning, language tools
                  and real-world utilities. Every file opens to the story and
                  stack. Public repositories and live demos are linked where
                  available.
                </p>

                <div className="work-intro-meta">
                  <span>
                    {String(projects.length).padStart(2, "0")} PROJECTS
                  </span>
                  <span>
                    {String(publicRepoCount).padStart(2, "0")} LINKED REPOS
                  </span>
                  <span>
                    {String(liveDemoCount).padStart(2, "0")} LIVE DEMOS
                  </span>
                </div>

                <a
                  className="text-link"
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  BROWSE GITHUB
                  <ArrowUpRight size={14} strokeWidth={1.6} />
                </a>
              </div>
            </div>

            <ProjectExplorer />
          </section>

          <ServicesDirectory />

          <section
            className="section experience"
            id="experience"
            aria-labelledby="experience-title"
          >
            <div className="section-head">
              <span className="section-number">03 / Experience</span>
              <span className="section-note">
                Four internships · Most recent first
              </span>
            </div>

            <div className="experience-intro">
              <h2 id="experience-title">
                Four teams.
                <br />
                <em>A longer throughline.</em>
              </h2>
              <p>
                Internships across data analytics, machine learning, computer
                vision and mobile generative AI. Select a role to open the work
                performed, contributions and technologies described in my
                resume.
              </p>
            </div>

            <ExperienceTimeline />
          </section>

          <section
            className="section capabilities"
            id="capabilities"
            aria-labelledby="capabilities-title"
          >
            <div className="section-head">
              <span className="section-number">04 / Capabilities</span>
              <span className="section-note">
                {String(skills.length).padStart(2, "0")} disciplines
              </span>
            </div>

            <div className="split-grid">
              <div className="split-intro">
                <h2 id="capabilities-title">
                  Broad range.
                  <br />
                  <em>Specific depth.</em>
                </h2>
              </div>

              <ul className="capability-list">
                {skills.map((skill) => (
                  <li key={skill.id}>
                    <span className="capability-index">{skill.index}</span>
                    <div>
                      <h3>{skill.name}</h3>
                      <p>{skill.capability}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section
            className="section credentials"
            id="credentials"
            aria-labelledby="credentials-title"
          >
            <div className="section-head">
              <span className="section-number">05 / Credentials</span>
              <span className="section-note">
                Publications · Recognition · Certifications
              </span>
            </div>

            <div className="credentials-intro">
              <h2 id="credentials-title">
                Selected. Recognised.
                <br />
                <em>Still learning.</em>
              </h2>
              <p>
                A verified record of publications, recognition and
                certifications. Each entry links to its original proof and
                verification record where available.
              </p>
            </div>

            <div className="credentials-grid">
              <div className="credential-column">
                <div className="credential-heading">
                  <h3>Publications</h3>
                  <span>{String(publications.length).padStart(2, "0")}</span>
                </div>

                {publications.length ? (
                  publications.map((publication) => (
                    <article
                      key={publication.id}
                      className="credential-entry"
                    >
                      <span className="credential-meta">
                        {publication.detail}
                      </span>
                      <h4>{publication.title}</h4>
                      <p>{publication.authors}</p>
                      <p className="credential-venue">{publication.venue}</p>
                      <div className="credential-entry-actions">
                        <a
                          className="text-link"
                          href={publication.url}
                          target="_blank"
                          rel="noreferrer"
                        >
                          READ PAPER
                          <ArrowUpRight size={14} strokeWidth={1.6} />
                        </a>
                        {publication.proofUrl ? (
                          <a
                            className="text-link"
                            href={publication.proofUrl}
                            target="_blank"
                            rel="noreferrer"
                          >
                            PUBLICATION CERTIFICATE
                            <ArrowUpRight size={14} strokeWidth={1.6} />
                          </a>
                        ) : null}
                      </div>
                    </article>
                  ))
                ) : (
                  <div className="credential-placeholder">
                    <span className="placeholder-tag">PLACEHOLDER</span>
                    <h4>Publication details pending</h4>
                    <p>
                      Title, venue, authors, year and a verification link will
                      appear here once supplied.
                    </p>
                  </div>
                )}
              </div>

              <div className="credential-column">
                <div className="credential-heading">
                  <h3>Recognition</h3>
                  <span>{String(achievements.length).padStart(2, "0")}</span>
                </div>

                {achievements.map((achievement) => (
                  <article
                    key={achievement.id}
                    className="credential-entry"
                  >
                    <span className="credential-meta">
                      {achievement.tag}
                    </span>
                    <h4>{achievement.title}</h4>
                    <p>{achievement.detail}</p>
                  </article>
                ))}
              </div>

            </div>

            <CertificationCarousel />
          </section>

          <section
            className="section notes"
            id="notes"
            aria-labelledby="notes-title"
          >
            <div className="section-head">
              <span className="section-number">06 / Field Notes</span>
              <span className="section-note">
                Writing · Build logs · Walkthroughs
              </span>
            </div>

            <div className="notes-grid">
              <div className="notes-intro">
                <h2 id="notes-title">
                  Thinking
                  <br />
                  <em>out loud.</em>
                </h2>
                <p>
                  Field notes bring together published research, project files
                  and video walkthroughs. Longer essays and build logs will join
                  the archive as the work grows.
                </p>
                <ul className="notes-topics" aria-label="Topics in the notebook">
                  <li>Applied machine learning</li>
                  <li>Computer vision</li>
                  <li>Document intelligence</li>
                  <li>AI for everyday life</li>
                </ul>
              </div>

              <div className="notes-list">
                <article className="note-card">
                  <div className="note-card-top">
                    <span>RESEARCH PAPER</span>
                    <span className="note-card-meta">IRJET · NOV 2025</span>
                  </div>
                  <h3>Intersection Alert System</h3>
                  <p>
                    Published in IRJET Volume 12, Issue 11. A student research
                    prototype for intersection safety, built with computer
                    vision and edge alerts.
                  </p>
                  <a
                    className="note-card-link"
                    href="https://www.irjet.net/archives/V12/i11/IRJET-V12I11173.pdf"
                    target="_blank"
                    rel="noreferrer"
                  >
                    READ THE PAPER
                    <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
                  </a>
                </article>

                <article className="note-card">
                  <div className="note-card-top">
                    <span>PROJECT FILES</span>
                    <span className="note-card-meta">12 CASE STUDIES</span>
                  </div>
                  <h3>Build notes and project files</h3>
                  <p>
                    Architecture decisions, scope notes and engineering
                    trade-offs behind the projects in the archive.
                  </p>
                  <a className="note-card-link" href="#work">
                    OPEN PROJECT ARCHIVE
                    <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
                  </a>
                </article>

                <article className="note-card">
                  <div className="note-card-top">
                    <span>VIDEO</span>
                    <span className="note-card-meta">AI EXPLORER</span>
                  </div>
                  <h3>AI, broken down simply</h3>
                  <p>
                    Short explainers and practical demos on machine learning,
                    emerging tools and everyday AI.
                  </p>
                  <a
                    className="note-card-link"
                    href={profile.youtube}
                    target="_blank"
                    rel="noreferrer"
                  >
                    WATCH ON YOUTUBE
                    <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
                  </a>
                </article>
              </div>
            </div>
          </section>

          <AIExplorerSection />
        </main>

        <footer className="site-footer" id="contact">
          <div className="footer-top">
            <span>07 / Contact</span>
            <span>{profile.availability}</span>
          </div>

          <h2>
            Have an interesting problem?
            <br />
            <em>Let's make it intelligent.</em>
          </h2>

          <div className="footer-channels">
            {profile.channels.map((channel) =>
              channel.href ? (
                <a
                  key={channel.id}
                  className="footer-channel is-live"
                  href={channel.href}
                  target={
                    channel.href.startsWith("http") ? "_blank" : undefined
                  }
                  rel={
                    channel.href.startsWith("http") ? "noreferrer" : undefined
                  }
                >
                  <span className="footer-channel-label">
                    {channel.label}
                  </span>
                  <span className="footer-channel-value">
                    {channel.value}
                  </span>
                  <ArrowUpRight size={17} strokeWidth={1.6} />
                </a>
              ) : (
                <div key={channel.id} className="footer-channel is-pending">
                  <span className="footer-channel-label">
                    {channel.label}
                  </span>
                  <span className="footer-channel-value">
                    {channel.value}
                  </span>
                  <span className="placeholder-tag">PLACEHOLDER</span>
                </div>
              ),
            )}
          </div>

          <div className="footer-actions">
            <button
              type="button"
              className="footer-toplink"
              onClick={handleReplayIntro}
            >
              VIEW INTRO
            </button>
            <a className="footer-toplink" href="#top">
              BACK TO TOP
            </a>
          </div>

          <div className="footer-bottom">
            <span>© 2026 Anushree U.</span>
            <span>Built with curiosity.</span>
            <span>{profile.role}</span>
          </div>
        </footer>
      </div>

      {showGreeting && (
        <GreetingIntro
          active={introPhase === "greeting"}
          onComplete={handleGreetingComplete}
        />
      )}

      {showWelcome && (
        <div className="welcome-arrival">
          <WelcomeScreen onEnter={handleEnterPortfolio} />
        </div>
      )}
    </>
  );
}

export default App;

