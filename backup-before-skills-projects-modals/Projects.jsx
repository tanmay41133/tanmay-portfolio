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
  return (
    <section className="section" id="projects">
      <div className="section-heading">
        <p className="section-label">03 / EXPERIMENT ARCHIVE</p>
        <span className="section-index">SELECTED WORKS</span>
      </div>

      <h2>IDEAS INTO <span>EXPERIMENTS.</span></h2>

      <p className="section-intro">
        A COLLECTION OF DEVELOPMENT PROJECTS AND TECHNICAL EXPLORATIONS.
      </p>

      <div className="projects-grid">
        {projects.map(project => (
          <article className="project-card" key={project.number}>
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
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;

