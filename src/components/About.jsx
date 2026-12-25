import { useEffect, useState } from "react";
import { motion } from "motion/react";

function About() {
  const [isOpen, setIsOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  const closeModal = () => {
    setIsOpen(false);
    setIsClosing(false);
  };

  useEffect(() => {
    if (!isOpen) return;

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
  }, [isOpen]);

  return (
    <section className="section" id="about">
      <div className="section-heading">
        <p className="section-label">01 / PERSONNEL FILE</p>
        <span className="section-index">FILE NO. TP-001</span>
      </div>

      <h2>THE HUMAN BEHIND THE <span>TECHNOLOGY.</span></h2>

      <div className="about-layout">
        <motion.div
          layoutId="about-profile"
          transition={{ layout: { duration: 0.04, ease: "linear" }, duration: 0.04, ease: "linear" }}
          className="personnel-card personnel-card-clickable"
          role="button"
          tabIndex={0}
          aria-label="Open Tanmay Patel personnel profile"
          aria-haspopup="dialog"
          onClick={() => setIsOpen(true)}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              setIsOpen(true);
            }
          }}
        >
          <div className="card-top">
            <span>PERSONNEL IDENTIFICATION</span>
            <span>● ACTIVE</span>
          </div>

          <div className="avatar-illustration">
            <div className="avatar-orbit"></div>
            <div className="avatar-core">
              <img
                src="/images/tanmay-logo.webp"
                alt="Tanmay Patel emblem"
                className="tp-emblem"
              />
            </div>
            <span className="avatar-cross cross-one">+</span>
            <span className="avatar-cross cross-two">+</span>
          </div>

          <h3>TANMAY PATEL</h3>
          <p>COMPUTER ENGINEERING</p>

          <div className="personnel-divider"></div>

          <div className="personnel-row">
            <span>LOCATION</span>
            <strong>NAVSARI, INDIA</strong>
          </div>

          <div className="personnel-row">
            <span>ACADEMIC STATUS</span>
            <strong>8TH SEMESTER</strong>
          </div>

          <div className="personnel-row">
            <span>CGPA</span>
            <strong>8.74 / 10</strong>
          </div>

          <div className="personnel-stamp">VERIFIED PROFILE</div>

          <div className="personnel-click-hint">
            CLICK TO EXPLORE PROFILE ↗
          </div>
        </motion.div>

        <div className="about-copy">
          <p className="about-intro">
            CURIOUS BY NATURE. <span>BUILDER BY CHOICE.</span>
          </p>

          <p>
            I'm a motivated and detail-oriented Computer Engineering
            student with a strong interest in software development,
            web technologies and artificial intelligence.
          </p>

          <p>
            My technical interests include programming, frontend
            development, databases and building responsive web
            applications. I enjoy learning new technologies and
            applying them to practical problems.
          </p>

          <p>
            I believe in continuous learning, clean code,
            experimentation and turning creative ideas into
            meaningful solutions.
          </p>

          <a href="#education" className="text-link">
            EXPLORE MY BACKGROUND ↗
          </a>
        </div>
      </div>

      {isOpen && (
        <div
          className={`personnel-modal-backdrop ${isClosing ? "modal-closing" : ""}`}
          onClick={closeModal}
        >
          <motion.div
            layoutId="about-profile"
            transition={{ layout: { duration: 0.04, ease: "linear" }, duration: 0.04, ease: "linear" }}
            className="personnel-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="personnel-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="personnel-modal-close"
              type="button"
              onClick={closeModal}
              aria-label="Close profile"
            >
              ×
            </button>

            <div className="personnel-modal-header">
              <span>PERSONNEL FILE / TP-001</span>
              <span className="personnel-active">
                ● PROFILE ACTIVE
              </span>
            </div>

            <div className="personnel-modal-emblem">
              <div className="personnel-modal-orbit"></div>
              <img
                src="/images/tanmay-logo.webp"
                alt="Tanmay Patel golden emblem"
              />
            </div>

            <div className="personnel-modal-identity">
              <p>IDENTITY CONFIRMED</p>
              <h2 id="personnel-modal-title">TANMAY PATEL</h2>
              <h3>COMPUTER ENGINEERING</h3>
            </div>

            <div className="personnel-modal-divider"></div>

            <div className="personnel-modal-details">
              <div>
                <span>LOCATION</span>
                <strong>NAVSARI, INDIA</strong>
              </div>

              <div>
                <span>ACADEMIC STATUS</span>
                <strong>8TH SEMESTER</strong>
              </div>

              <div>
                <span>CGPA</span>
                <strong>8.74 / 10</strong>
              </div>

              <div>
                <span>INSTITUTION</span>
                <strong>S.S. AGRAWAL INSTITUTE OF ENGINEERING & TECHNOLOGY</strong>
              </div>

              <div>
                <span>UNIVERSITY</span>
                <strong>GUJARAT TECHNOLOGICAL UNIVERSITY</strong>
              </div>
            </div>

            <div className="personnel-modal-stamp">
              VERIFIED PERSONNEL PROFILE
            </div>

            <p className="personnel-modal-footer">
              END OF PERSONNEL RECORD / TP-001
            </p>
          </motion.div>
        </div>
      )}
    </section>
  );
}

export default About;








