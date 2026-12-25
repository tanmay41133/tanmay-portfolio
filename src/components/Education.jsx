import { useEffect, useState } from "react";
import { motion } from "motion/react";

const education = [
  {
    year: "2023 — 2027",
    title: "Bachelor of Engineering",
    subject: "Computer Engineering",
    institution: "S.S. Agrawal Institute of Engineering & Technology",
    detail: "Gujarat Technological University",
    result: "CGPA: 8.74 / 10",
    current: true
  },
  {
    year: "2023",
    title: "Higher Secondary Certificate",
    subject: "12th Standard",
    institution: "R N Naik Sarvajanik High School",
    detail: "Gujarat Secondary and Higher Secondary Education Board",
    result: "61%",
    current: false
  },
  {
    year: "2021",
    title: "Secondary School Certificate",
    subject: "10th Standard",
    institution: "R N Naik Sarvajanik High School",
    detail: "Gujarat Secondary and Higher Secondary Education Board",
    result: "82%",
    current: false
  }
];

function Education() {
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
    <section className="section education-section" id="education">
      <div className="section-heading">
        <p className="section-label">04 / ACADEMIC RECORD</p>
        <span className="section-index">EDUCATION DATABASE</span>
      </div>

      <h2>MY LEARNING <span>JOURNEY.</span></h2>

      <p className="education-hint">
        SELECT AN ACADEMIC RECORD TO EXPLORE DETAILS ↗
      </p>

      <div className="timeline">
        {education.map((item, index) => (
          <div className="timeline-item" key={item.year}>
            <div className="timeline-marker">
              <span>{String(index + 1).padStart(2, "0")}</span>
            </div>

            <motion.button
              layoutId={`education-${item.year}`}
              transition={{ layout: { duration: 0.04, ease: "linear" }, duration: 0.04, ease: "linear" }}
              type="button"
              className="timeline-content education-open-card"
              onClick={() => setSelected(item)}
              aria-label={`View details for ${item.title}`}
            >
              <div className="timeline-top">
                <span>{item.year}</span>
                {item.current && (
                  <span className="current-badge">CURRENT</span>
                )}
              </div>

              <h3>{item.title}</h3>
              <h4>{item.subject}</h4>
              <p>{item.institution}</p>
              <p>{item.detail}</p>
              <strong className="education-result">{item.result}</strong>

              <span className="education-view">
                VIEW ACADEMIC RECORD ↗
              </span>
            </motion.button>
          </div>
        ))}
      </div>

      {selected && (
        <div
          className={`education-modal-backdrop ${isClosing ? "modal-closing" : ""}`}
          onClick={closeModal}
        >
          <motion.div
            layoutId={`education-${selected.year}`}
            transition={{ layout: { duration: 0.04, ease: "linear" }, duration: 0.04, ease: "linear" }}
            className="education-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="education-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="education-modal-close"
              onClick={closeModal}
              aria-label="Close academic details"
            >
              ×
            </button>

            <div className="education-modal-top">
              <span>ACADEMIC RECORD / VERIFIED DATA</span>
              {selected.current && (
                <span className="current-badge">CURRENT</span>
              )}
            </div>

            <div className="education-modal-number">
              {String(education.indexOf(selected) + 1).padStart(2, "0")}
            </div>

            <p className="education-modal-year">{selected.year}</p>

            <h2 id="education-modal-title">{selected.title}</h2>

            <h3>{selected.subject}</h3>

            <div className="education-modal-divider"></div>

            <div className="education-detail-block">
              <span>INSTITUTION</span>
              <strong>{selected.institution}</strong>
            </div>

            <div className="education-detail-block">
              <span>UNIVERSITY / BOARD</span>
              <strong>{selected.detail}</strong>
            </div>

            <div className="education-result-panel">
              <span>ACADEMIC RESULT</span>
              <strong>{selected.result}</strong>
            </div>

            <p className="education-modal-footer">
              TANMAY PATEL / ACADEMIC ARCHIVE
            </p>
          </motion.div>
        </div>
      )}
    </section>
  );
}

export default Education;






