import { useEffect } from "react";
import Reveal from "../components/Reveal";
import { useProjects } from "../hooks/useProjects";

export default function Projects() {
  const { projects, loading } = useProjects();

  useEffect(() => {
    document.title = "Projects | Khushi Shah";
  }, []);

  return (
    <>
      <div className="page-header">
        <h1 className="enter-up enter-delay-1">Projects</h1>
        <p className="enter-up enter-delay-2">
          Selected full-stack, machine learning, and Python automation projects.
        </p>
      </div>

      <section className="section">
        {loading && <p className="muted-note">Loading projects...</p>}
        <div className="grid">
          {projects.map((project, index) => (
            <Reveal
              as="article"
              className="card"
              key={project.id}
              delay={index * 110}
            >
              {project.imageUrl && (
                <img
                  className="card-image"
                  src={project.imageUrl}
                  alt={project.title}
                />
              )}
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="card-meta">
                {project.tags.map((tag) => (
                  <span className="tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
              <div className="card-links">
                {project.demoUrl && project.demoUrl !== "#" && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live Demo
                  </a>
                )}
                <a
                  href={project.sourceUrl || "https://github.com/khushi-shah701"}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Source Code
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
