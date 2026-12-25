import { useEffect, useState } from "react";
import { motion } from "motion/react";

const projects = [
  {
    number: "001",
    name: "GTU STUDENT HUB",
    type: "WEB DEVELOPMENT",
    description: "A student-focused platform concept designed to bring academic resources, previous papers, notes and useful study tools into one place.",
    technologies: ["React", "Next.js", "Web"]
  },
  {
    number: "002",
    name: "NEXUS-01",
    type: "IOT / EMBEDDED SYSTEMS",
    description: "An experimental Arduino-based smart device concept using a display, sensors and Bluetooth interaction.",
    technologies: ["Arduino", "C++", "Sensors"]
  },
  {
    number: "003",
    name: "CRYPTO TRACKER",
    type: "WEB / API EXPLORATION",
    description: "A cryptocurrency market interface exploration focused on displaying digital asset information through API integration.",
    technologies: ["React", "JavaScript", "API"]
  }
];

function Projects() {
  const [selected, setSelected] = useState(null);
  const [isClosing, setIsClosing] = useState(false);

  const closeModal = () => {
    setSelected(null);
    setIsClosing(false);
  };

  useEffect(() => {
    if (!selected) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event) => {
      if (event.key === "Escape") closeModal();
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [selected]);

  return (
    <section className="section projects-section" id="projects">
      <div className="section-heading">
        <p className="section-label">03 / EXPERIMENT ARCHIVE</p>
        <span className="section-index">SELECTED WORKS</span>
      </div>

      <h2>IDEAS INTO <span>EXPERIMENTS.</span></h2>

      <p className="section-intro">
        A COLLECTION OF DEVELOPMENT PROJECTS AND TECHNICAL EXPLORATIONS.
      </p>

      <p className="projects-interaction-hint">
        SELECT AN EXPERIMENT TO VIEW ITS DETAILS ↗
      </p>

      <div className="projects-grid">
        {projects.map(project => (
          <motion.button
            layoutId={`project-${project.number}`}
            transition={{ layout: { duration: 0.04, ease: "linear" }, duration: 0.04, ease: "linear" }}
            type="button"
            className="project-card project-open-card"
            key={project.number}
            onClick={() => setSelected(project)}
            aria-label={`View project ${project.name}`}
          >
            <div className="project-card-top">
              <span>EXPERIMENT / {project.number}</span>
              <span className="project-symbol">↗</span>
            </div>

            <div className="project-graphic">
              <div className="project-graphic-ring"></div>
              <span>0{project.number}</span>
            </div>

            <p className="project-type">{project.type}</p>
            <h3>{project.name}</h3>
            <p className="project-description">{project.description}</p>

            <div className="project-tech">
              {project.technologies.map(tech => (
                <span key={tech}>{tech}</span>
              ))}
            </div>

            <div className="project-status">
              <span className="live-dot"></span>
              PERSONAL PROJECT / EXPLORATION
            </div>

            <span className="project-open-hint">OPEN EXPERIMENT ↗</span>
          </motion.button>
        ))}
      </div>

      {selected && (
        <div
          className={`portfolio-modal-backdrop ${isClosing ? "modal-closing" : ""}`}
          onClick={closeModal}
        >
          <motion.div
            layoutId={`project-${selected.number}`}
            transition={{ layout: { duration: 0.04, ease: "linear" }, duration: 0.04, ease: "linear" }}
            className="portfolio-detail-modal project-detail-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="portfolio-modal-close"
              onClick={closeModal}
              aria-label="Close project"
            >
              ×
            </button>

            <div className="portfolio-modal-top">
              <span>EXPERIMENT ARCHIVE / {selected.number}</span>
              <span className="portfolio-modal-status">● ARCHIVED</span>
            </div>

            <div className="portfolio-modal-number">{selected.number}</div>

            <p className="portfolio-modal-eyebrow">{selected.type}</p>

            <h2 id="project-modal-title">{selected.name}</h2>

            <div className="portfolio-modal-divider"></div>

            <p className="project-modal-description">
              {selected.description}
            </p>

            <p className="project-modal-label">TECHNOLOGIES USED</p>

            <div className="project-modal-tags">
              {selected.technologies.map((tech, index) => (
                <span key={tech}>
                  <small>{String(index + 1).padStart(2, "0")}</small>
                  {tech}
                </span>
              ))}
            </div>

            <div className="project-modal-note">
              <span>PROJECT CLASSIFICATION</span>
              <strong>PERSONAL PROJECT / TECHNICAL EXPLORATION</strong>
            </div>

            <div className="portfolio-modal-footer">
              TANMAY PATEL / EXPERIMENT ARCHIVE
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
}

export default Projects;






