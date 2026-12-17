import { useEffect } from "react";
import { Link } from "react-router-dom";
import Reveal from "../components/Reveal";
import TechMarquee from "../components/TechMarquee";
import { useProjects } from "../hooks/useProjects";

export default function Home() {
  const { projects: featured } = useProjects({ featuredOnly: true });

  useEffect(() => {
    document.title = "Home | Khushi Shah";
  }, []);

  return (
    <>
      <section className="hero hero-screen hero-showcase">
        <div className="hero-stage">
          <div className="hero-backdrop-word enter-up enter-delay-1" aria-hidden="true">
            DEVELOPER
          </div>

          <div className="hero-arch-wrap enter-up enter-delay-2">
            <div className="hero-arch">
              <img
                className="hero-portrait"
                src="/dummy-profile.svg"
                alt="Developer portrait placeholder"
              />
            </div>
            <span className="hero-float-pill hero-float-pill-right enter-up enter-delay-3">
              Web Developer
            </span>
            <span className="hero-float-pill hero-float-pill-left enter-up enter-delay-3">
              CE Grad' 27
            </span>
          </div>

          <div className="hero-bottom-bar">
            <div className="hero-intro enter-up enter-delay-3">
              <p className="hero-greeting">Hey, I&apos;m Khushi Shah.</p>
              <h1 className="hero-display-title">
                Full-Stack Dev
              </h1>
              <div className="actions hero-actions">
                <Link className="btn btn-primary" to="/projects">
                  View Projects
                </Link>
                <a
                  className="btn btn-secondary"
                  href="/Khushi_Shah_Resume.pdf"
                  download="Khushi_Shah_Resume.pdf"
                >
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M12 4v11m0 0-4-4m4 4 4-4M5 19h14"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>Download CV</span>
                </a>
              </div>
            </div>

            <div className="hero-stat-card enter-up enter-delay-4">
              <div className="hero-stat-label">
                <span>AI/ML &amp; Web</span>
                <span>Projects Built</span>
              </div>
              <div className="hero-stat-value">4+</div>
            </div>
          </div>
        </div>

        <p className="scroll-cue enter-up enter-delay-4">
          Scroll down to explore &darr;
        </p>
      </section>

      <TechMarquee />

      <section className="section reveal-section">
        <Reveal className="section-heading">
          <h2>Featured Projects</h2>
          <Link to="/projects">See all projects &rarr;</Link>
        </Reveal>
        <div className="grid">
          {featured.map((project, index) => (
            <Reveal
              as="article"
              className="card"
              key={project.id}
              delay={index * 110}
            >
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
              <div className="card-meta">
                {project.tags.map((tag) => (
                  <span className="tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
              <div className="card-links">
                <Link to="/projects">Details</Link>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section reveal-section">
        <Reveal className="section-heading">
          <h2>Quick Overview</h2>
          <Link to="/about">More about me &rarr;</Link>
        </Reveal>
        <div className="grid">
          <Reveal className="card" delay={0}>
            <h3>Education &amp; Skills</h3>
            <p>
              B.Tech in Computer Engineering at Ganpat University (CGPA 8.91 /
              10), specializing in Python, AI/ML, and full-stack development.
            </p>
            <div className="card-links">
              <Link to="/about">Go to About page</Link>
            </div>
          </Reveal>
          <Reveal className="card" delay={120}>
            <h3>Get in Touch</h3>
            <p>
              Based in Mehsana, Gujarat. Open to Python Developer, AI/ML, and
              software engineering opportunities.
            </p>
            <div className="card-links">
              <Link to="/contact">Go to Contact page</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
