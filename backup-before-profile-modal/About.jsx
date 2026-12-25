function About() {
  return (
    <section className="section" id="about">
      <div className="section-heading">
        <p className="section-label">01 / PERSONNEL FILE</p>
        <span className="section-index">FILE NO. TP-001</span>
      </div>

      <h2>THE HUMAN BEHIND THE <span>TECHNOLOGY.</span></h2>

      <div className="about-layout">
        <div className="personnel-card">
          <div className="card-top">
            <span>PERSONNEL IDENTIFICATION</span>
            <span>● ACTIVE</span>
          </div>

          <div className="avatar-illustration">
            <div className="avatar-orbit"></div>
            <div className="avatar-core"><img src="/images/tanmay-logo.webp" alt="Tanmay Patel emblem" className="tp-emblem" /></div>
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
        </div>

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
    </section>
  );
}

export default About;


