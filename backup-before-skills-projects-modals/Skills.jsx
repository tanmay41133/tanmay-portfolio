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

      <div className="skills-grid">
        {skillGroups.map(group => (
          <div className="skill-card" key={group.id}>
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
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;

