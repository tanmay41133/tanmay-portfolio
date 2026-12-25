import { useEffect, useState } from "react";
import { motion } from "motion/react";

const skillGroups = [
  {
    id: "01",
    title: "PROGRAMMING LANGUAGES",
    skills: ["Java", "Python", "C", "C++", "JavaScript"]
  },
  {
    id: "02",
    title: "FRONTEND DEVELOPMENT",
    skills: ["React.js", "HTML5", "CSS3", "Bootstrap"]
  },
  {
    id: "03",
    title: "DATABASE",
    skills: ["MySQL", "SQL"]
  },
  {
    id: "04",
    title: "TOOLS & PLATFORMS",
    skills: ["Git", "GitHub", "VS Code", "Eclipse", "Figma"]
  }
];

function Skills() {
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
    <section className="section skills-section" id="skills">
      <div className="section-heading">
        <p className="section-label">02 / TECHNICAL CAPABILITIES</p>
        <span className="section-index">SYSTEM MODULES / 004</span>
      </div>

      <h2>MY TECHNICAL <span>ARSENAL.</span></h2>

      <p className="section-intro">
        TECHNOLOGIES, LANGUAGES AND TOOLS IN MY WORKSHOP.
      </p>

      <p className="skills-interaction-hint">
        SELECT A MODULE TO EXPLORE ITS CAPABILITIES ↗
      </p>

      <div className="skills-grid">
        {skillGroups.map(group => (
          <motion.button
            layoutId={`skill-${group.id}`}
            transition={{ layout: { duration: 0.04, ease: "linear" }, duration: 0.04, ease: "linear" }}
            type="button"
            className="skill-card skill-open-card"
            key={group.id}
            onClick={() => setSelected(group)}
            aria-label={`Explore ${group.title}`}
          >
            <div className="skill-card-top">
              <span>MODULE / {group.id}</span>
              <span>✦</span>
            </div>

            <h3>{group.title}</h3>

            <div className="skill-tags">
              {group.skills.map(skill => (
                <span className="skill-tag" key={skill}>{skill}</span>
              ))}
            </div>

            <div className="skill-card-bottom">
              TECHNICAL DATABASE / LOADED
            </div>

            <span className="skill-open-hint">EXPLORE MODULE ↗</span>
          </motion.button>
        ))}
      </div>

      {selected && (
        <div
          className={`portfolio-modal-backdrop ${isClosing ? "modal-closing" : ""}`}
          onClick={closeModal}
        >
          <motion.div
            layoutId={`skill-${selected.id}`}
            transition={{ layout: { duration: 0.04, ease: "linear" }, duration: 0.04, ease: "linear" }}
            className="portfolio-detail-modal skill-detail-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="skill-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="portfolio-modal-close"
              onClick={closeModal}
              aria-label="Close module"
            >
              ×
            </button>

            <div className="portfolio-modal-top">
              <span>TECHNICAL DATABASE / MODULE {selected.id}</span>
              <span className="portfolio-modal-status">● LOADED</span>
            </div>

            <div className="portfolio-modal-number">{selected.id}</div>

            <p className="portfolio-modal-eyebrow">
              TECHNICAL CAPABILITY MODULE
            </p>

            <h2 id="skill-modal-title">{selected.title}</h2>

            <p className="portfolio-modal-description">
              Technologies and tools included in this technical category.
            </p>

            <div className="skill-modal-tags">
              {selected.skills.map((skill, index) => (
                <div className="skill-modal-tag" key={skill}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <strong>{skill}</strong>
                  <span>✓</span>
                </div>
              ))}
            </div>

            <div className="portfolio-modal-footer">
              TANMAY PATEL / TECHNICAL ARCHIVE
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
}

export default Skills;






