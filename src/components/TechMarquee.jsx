import Reveal from "./Reveal";

function TechIcon({ id }) {
  switch (id) {
    case "python":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 3c-3.5 0-3.3 1.5-3.3 1.5v2.2h3.4v.8H7.2S4.5 7.2 4.5 11.2s2.4 3.9 2.4 3.9h1.4v-2c0-1.5 1.3-2.8 2.8-2.8h4.2c1.2 0 2.2-1 2.2-2.2V4.7S17.8 3 12 3Zm-1.7 1.4a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6Z"
            fill="var(--accent)"
          />
          <path
            d="M12 21c3.5 0 3.3-1.5 3.3-1.5v-2.2h-3.4v-.8h4.9s2.7.3 2.7-3.7-2.4-3.9-2.4-3.9h-1.4v2c0 1.5-1.3 2.8-2.8 2.8H8.7c-1.2 0-2.2 1-2.2 2.2v3.4S6.2 21 12 21Zm1.7-1.4a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6Z"
            fill="currentColor"
          />
        </svg>
      );
    case "react":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="var(--accent)" />
          <ellipse cx="12" cy="12" rx="9" ry="3.5" stroke="currentColor" strokeWidth="1.5" />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.5"
            transform="rotate(60 12 12)"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.5"
            transform="rotate(120 12 12)"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      );
    case "nodejs":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <polygon
            points="12,2.5 20.5,7.3 20.5,16.7 12,21.5 3.5,16.7 3.5,7.3"
            stroke="var(--accent)"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M9.5 14.8V9.2l5 5.6V9.2"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "express":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="4" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M7 10h4M7 12h3M7 14h4M13.5 10l3.5 4M17 10l-3.5 4"
            stroke="var(--accent)"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case "fastapi":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M13 5.5 8 13h4l-1 5.5 5-7.5h-4l1-5.5Z"
            fill="var(--accent)"
          />
        </svg>
      );
    case "javascript":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3.5" y="3.5" width="17" height="17" rx="3" stroke="var(--accent)" strokeWidth="1.7" />
          <path
            d="M10.5 10v5.2c0 1.2-.7 1.8-1.7 1.8-.8 0-1.3-.3-1.7-.9M14 15.8c.4.8 1.2 1.2 2.2 1.2 1.2 0 2-.6 2-1.6 0-1-.7-1.4-2-1.8-1-.3-1.7-.6-1.7-1.5 0-.9.7-1.5 1.8-1.5.9 0 1.5.3 1.9.9"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "java":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M6 12h10v3a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4v-3Z"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M16 12.5h1.8a2 2 0 0 1 0 4H16M9 4.5c1 1.3-1 2.2 0 3.5M12.5 4c1 1.4-1 2.3 0 3.7"
            stroke="var(--accent)"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case "cpp":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M10 7.5a5 5 0 1 0 0 9"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M13.5 10.5v3M12 12h3M18.5 10.5v3M17 12h3"
            stroke="var(--accent)"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );
    case "mysql":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <ellipse cx="12" cy="6.5" rx="7.5" ry="2.8" stroke="var(--accent)" strokeWidth="1.6" />
          <path
            d="M4.5 6.5v11c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8v-11M4.5 12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8"
            stroke="currentColor"
            strokeWidth="1.6"
          />
        </svg>
      );
    case "mongodb":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 3c3.8 4 5.5 7.4 5.5 11.2 0 3.1-2.2 5.4-5.5 6.8-3.3-1.4-5.5-3.7-5.5-6.8C6.5 10.4 8.2 7 12 3Z"
            stroke="var(--accent)"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M12 7v14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "ml":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="6" cy="7" r="2" fill="var(--accent)" />
          <circle cx="6" cy="17" r="2" fill="var(--accent)" />
          <circle cx="12" cy="12" r="2.2" fill="currentColor" />
          <circle cx="18" cy="7" r="2" fill="var(--accent)" />
          <circle cx="18" cy="17" r="2" fill="var(--accent)" />
          <path
            d="m7.7 8.2 2.7 2.5m-2.7 5.1 2.7-2.5m3.2-2.6 2.7-2.5m-2.7 5.1 2.7 2.5"
            stroke="currentColor"
            strokeWidth="1.4"
          />
        </svg>
      );
    case "pandas":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="6" y="4" width="2.4" height="7" rx="1" fill="currentColor" />
          <rect x="6" y="13" width="2.4" height="7" rx="1" fill="var(--accent)" />
          <rect x="10.8" y="4" width="2.4" height="11" rx="1" fill="var(--accent)" />
          <rect x="15.6" y="7" width="2.4" height="13" rx="1" fill="currentColor" />
        </svg>
      );
    case "numpy":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 3 20 7.5v9L12 21l-8-4.5v-9L12 3Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M12 3v18M4 7.5l8 4.5 8-4.5"
            stroke="var(--accent)"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "aws":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M7 14.5h10a3.5 3.5 0 0 0 .5-7 5 5 0 0 0-9.6-1.2A3.8 3.8 0 0 0 7 14.5Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M5.5 18c4 2.2 9 2.2 13 0"
            stroke="var(--accent)"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );
    case "docker":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M7 10h2.5v2.5H7V10Zm3.5 0H13v2.5h-2.5V10Zm3.5 0h2.5v2.5H14V10Zm-3.5-3.5H13V9h-2.5V6.5Z"
            fill="var(--accent)"
          />
          <path
            d="M3.5 13.5h15.2c1.2 0 2-.5 2.5-1.5-.6 3.5-3.3 6.5-8.7 6.5-4.8 0-8.2-2.2-9-5Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "git":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="7" cy="6" r="2.2" stroke="var(--accent)" strokeWidth="1.7" />
          <circle cx="7" cy="18" r="2.2" stroke="var(--accent)" strokeWidth="1.7" />
          <circle cx="17" cy="10" r="2.2" stroke="currentColor" strokeWidth="1.7" />
          <path
            d="M7 8.2v7.6M9 17c4.2 0 8-1.5 8-4.8"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );
    case "htmlcss":
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="m8.5 8-4 4 4 4M15.5 8l4 4-4 4M13.2 6.5l-2.4 11"
            stroke="var(--accent)"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

const technologies = [
  { id: "python", name: "Python" },
  { id: "react", name: "React.js" },
  { id: "nodejs", name: "Node.js" },
  { id: "express", name: "Express.js" },
  { id: "javascript", name: "JavaScript" },
  { id: "java", name: "Java" },
  { id: "cpp", name: "C++" },
  { id: "postgresql", name: "PostgreSQL" },
  { id: "mysql", name: "MySQL" },
  { id: "mongodb", name: "MongoDB" },
  { id: "ml", name: "Scikit-learn" },
  { id: "pandas", name: "Pandas" },
  { id: "numpy", name: "NumPy" },
  { id: "aws", name: "AWS" },
  { id: "git", name: "Git & GitHub" },
  { id: "htmlcss", name: "HTML & CSS" },
];

export default function TechMarquee() {
  const repeated = [...technologies, ...technologies];

  return (
    <Reveal as="section" className="section tech-marquee-section">
      <div className="tech-marquee-header">
        <span className="tech-marquee-label">Technologies I Work With</span>
      </div>
      <div className="tech-marquee-viewport" aria-label="Technologies list">
        <div className="tech-marquee-track">
          {repeated.map((tech, index) => (
            <div
              className="tech-pill"
              key={`${tech.id}-${index}`}
              aria-hidden={index >= technologies.length}
            >
              <span className="tech-pill-icon">
                <TechIcon id={tech.id} />
              </span>
              <span>{tech.name}</span>
            </div>
          ))}
        </div>
      </div>
    </Reveal>
  );
}
