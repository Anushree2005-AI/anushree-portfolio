import { ArrowDown, ArrowUpRight } from "lucide-react";
import HeroBackdrop from "./HeroBackdrop";
import SkillOrbit from "./SkillOrbit";
import { profile } from "./data/profile";
import "./HeroPreview.css";

const previewLinks = [
  "WORK",
  "CAPABILITIES",
  "CREDENTIALS",
  "NOTES",
  "ABOUT",
];

export default function HeroPreview() {
  return (
    <div className="hero-preview">
      <header className="site-header">
        <nav className="navbar" aria-label="Preview navigation">
          <a
            className="brand"
            href="#top"
            aria-label={`${profile.name}, back to top`}
          >
            AU<span>.</span>
          </a>

          <div className="nav-links" aria-hidden="true">
            {previewLinks.map((label) => (
              <span key={label}>{label}</span>
            ))}
          </div>

          <span className="hero-preview-badge">INTELLIGENT FLOW 04</span>
        </nav>
      </header>

      <main>
        <section
          className="hero hero-flow"
          id="top"
          aria-labelledby="hero-preview-title"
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
            <h1 id="hero-preview-title" tabIndex={-1}>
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
                <a className="primary-button" href="#top">
                  EXPLORE MY WORK
                  <ArrowUpRight size={16} strokeWidth={1.6} />
                </a>
                <a className="text-link" href="#top">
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
      </main>
    </div>
  );
}
