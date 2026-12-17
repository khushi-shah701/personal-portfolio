import { useEffect } from "react";
import { Link } from "react-router-dom";
import Reveal from "../components/Reveal";

const skillGroups = [
  {
    label: "Languages & Databases",
    items: ["HTML", "CSS", "Python", "Java", "C", "JavaScript", "SQL", "MongoDB", "PostgreSQL", "TypeScript"],
  },
  {
    label: "Frameworks & Cloud",
    items: ["React.js", "Node.js", "Express.js", "Supabase", "AWS (EC2, S3, IAM)"],
  },
  {
    label: "AI & ML",
    items: [
      "Machine Learning",
      "NLP",
      "Model Training",
      "Feature Engineering",
      "Scikit-learn",
      "Pandas",
      "NumPy",
    ],
  },
  {
    label: "Tools & Methodologies",
    items: [
      "Agile Development",
      "Git",
      "GitHub",
      "VS Code",
      "AWS CLI",
      "PyCharm",
      "Postman",
      "MySQL Workbench",
      "Jupyter Notebook",
      "Colab",
    ],
  },
  {
    label: "Professional Skills",
    items: [
      "Problem Solving",
      "Communication",
      "Team Collaboration",
      "Time Management",
      "Active Learning",
    ],
  },
];

const achievements = [
  "Data Analysis with Python — Cognitive Class",
  "Building LLM Applications with Prompt Engineering — NVIDIA",
  "Introduction to Large Language Models — IBM",
  "GirlScript Summer of Code 2025: Postman API Fundamentals Student Expert",
  "TechFest, Convergence 2024: Event Organizer",
];

export default function About() {
  useEffect(() => {
    document.title = "About | Khushi Shah";
  }, []);

  return (
    <>
      <div className="page-header">
        <h1 className="enter-up enter-delay-1">About Me</h1>
        <p className="enter-up enter-delay-2">
          Passionate Full-Stack Web Developer focused on building modern, responsive web applications, from Mehsana, Gujarat.
        </p>
      </div>

      <section className="section two-col">
        <div className="prose">
          <Reveal delay={50}>
            <h2>Profile Summary</h2>
            <p>
              Computer Engineering student proficient in Python, Java, and SQL,
              specializing in core software development, testing, and analytical
              problem-solving. Passionate about designing robust applications,
              optimizing algorithms, and writing clean, scalable code as a
              fresher Python Developer or AI/ML Developer.
            </p>
          </Reveal>

          <Reveal delay={120}>
            <h2>Education</h2>
            <div className="timeline">
              <div className="timeline-item">
                <h3>Bachelor of Technology in Computer Engineering</h3>
                <div className="timeline-period">
                  2023 &ndash; 2027 &middot; Ganpat University, Kherva, Mehsana
                </div>
                <p>CGPA: 8.91 / 10</p>
              </div>
              <div className="timeline-item">
                <h3>Class XII</h3>
                <div className="timeline-period">
                  2022 &ndash; 2023 &middot; Shri Vardhman Vidhyalaya, Mehsana
                </div>
                <p>Grade: 93 PR</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={180}>
            <h2>Achievements &amp; Certifications</h2>
            <ul className="achievement-list">
              {achievements.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal as="aside" className="info-box" delay={140}>
          <h2>Skills &amp; Tools</h2>
          <div className="skill-groups">
            {skillGroups.map((group) => (
              <div className="skill-group" key={group.label}>
                <h3>{group.label}</h3>
                <ul className="skill-list">
                  {group.items.map((skill) => (
                    <li className="tag" key={skill}>
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <Reveal className="actions" delay={100}>
        <Link className="btn btn-primary" to="/projects">
          See My Projects
        </Link>
        <Link className="btn btn-secondary" to="/contact">
          Contact Me
        </Link>
      </Reveal>
    </>
  );
}
