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
  return (
    <section className="section" id="education">
      <div className="section-heading">
        <p className="section-label">04 / ACADEMIC RECORD</p>
        <span className="section-index">EDUCATION DATABASE</span>
      </div>

      <h2>MY LEARNING <span>JOURNEY.</span></h2>

      <div className="timeline">
        {education.map((item, index) => (
          <div className="timeline-item" key={item.year}>
            <div className="timeline-marker">
              <span>{String(index + 1).padStart(2, "0")}</span>
            </div>

            <div className="timeline-content">
              <div className="timeline-top">
                <span>{item.year}</span>
                {item.current && <span className="current-badge">CURRENT</span>}
              </div>

              <h3>{item.title}</h3>
              <h4>{item.subject}</h4>
              <p>{item.institution}</p>
              <p>{item.detail}</p>
              <strong className="education-result">{item.result}</strong>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Education;

