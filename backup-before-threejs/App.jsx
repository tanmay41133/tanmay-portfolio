import React from "react";
import "./App.css";

const planets = [
  { name:"MERCURY", number:"01", section:"intro", title:"Introduction", desc:"Welcome to my personal universe.", className:"mercury", symbol:"☿" },
  { name:"VENUS", number:"02", section:"about", title:"About Me", desc:"Discover the person behind the ideas.", className:"venus", symbol:"♀" },
  { name:"EARTH", number:"03", section:"projects", title:"My Projects", desc:"Explore my experiments and creations.", className:"earth", symbol:"⊕" },
  { name:"MARS", number:"04", section:"experience", title:"Experience", desc:"My professional journey and learning.", className:"mars", symbol:"♂" },
  { name:"JUPITER", number:"05", section:"education", title:"Education", desc:"My academic journey and achievements.", className:"jupiter", symbol:"♃" },
  { name:"SATURN", number:"06", section:"skills", title:"Technical Skills", desc:"The technologies in my toolkit.", className:"saturn", symbol:"♄" },
  { name:"URANUS", number:"07", section:"achievements", title:"Achievements", desc:"Milestones and accomplishments.", className:"uranus", symbol:"♅" },
  { name:"NEPTUNE", number:"08", section:"interests", title:"Interests", desc:"Things that keep my curiosity alive.", className:"neptune", symbol:"♆" },
  { name:"PLUTO", number:"09", section:"contact", title:"Contact", desc:"Let's connect and create something.", className:"pluto", symbol:"♇" }
];

const skills = ["JavaScript","React.js","HTML5","CSS3","Java","Python","C++","SQL","MySQL","Git","GitHub","Bootstrap"];

function App() {
  return (
    <main className="universe" id="intro">
      <header className="space-nav">
        <a className="space-brand" href="#intro">
          <img src="/images/tanmay-logo.webp" alt="TP emblem"
            onError={e => e.currentTarget.style.display="none"} />
          <span>TANMAY<span className="gold">.LAB</span></span>
        </a>
        <div className="nav-status"><i /> PERSONAL UNIVERSE / SYSTEM ONLINE</div>
        <a className="nav-contact" href="#contact">TRANSMISSION ↗</a>
      </header>

      <section className="cosmos">
        <div className="cosmos-heading">
          <span className="eyebrow">A PERSONAL EXPLORATION / EST. 2023</span>
          <h1>MY LITTLE <span>UNIVERSE.</span></h1>
          <p>Nine worlds. One curious mind. Explore my universe.</p>
        </div>

        <div className="solar-system">
          <div className="sun-glow" />
          <div className="sun">
            <img src="/images/tanmay-logo.webp" alt="Tanmay Patel emblem"
              onError={e => e.currentTarget.style.display="none"} />
            <span className="sun-fallback">TP</span>
          </div>

          {planets.map((planet, index) => (
            <div className={`orbit orbit-${index+1}`} key={planet.name}>
              <a
                href={`#${planet.section}`}
                className={`planet ${planet.className}`}
                aria-label={`${planet.name}: ${planet.title}`}
              >
                <span className="planet-number">{planet.number}</span>
                <span className="planet-tooltip">
                  <small>PLANET {planet.number} / {planet.name}</small>
                  <strong>{planet.title}</strong>
                  <span>{planet.desc}</span>
                  <b>EXPLORE SECTION ↗</b>
                </span>
              </a>
            </div>
          ))}

          <div className="system-label label-top">SOLAR SYSTEM / TP-001</div>
          <div className="system-label label-bottom">INTERACTIVE PERSONAL ARCHIVE</div>
        </div>

        <div className="orbit-instruction">
          <span className="pulse-dot" />
          HOVER OVER A PLANET TO EXPLORE ITS WORLD
        </div>
      </section>

      <section className="planet-guide">
        <span className="eyebrow">THE CELESTIAL INDEX</span>
        <h2>CHOOSE YOUR DESTINATION.</h2>
        <div className="planet-index">
          {planets.map(p => (
            <a href={`#${p.section}`} key={p.name}>
              <span className={`index-dot ${p.className}`} />
              <span>{p.name}</span>
              <small>{p.title}</small>
            </a>
          ))}
        </div>
      </section>

      <section className="info-section" id="about">
        <span className="eyebrow">PLANET 02 / PROFILE</span>
        <h2>THE PERSON BEHIND THE UNIVERSE.</h2>
        <p>I'm Tanmay Patel, a Computer Engineering student interested in software development, web technologies, electronics and emerging technology.</p>
      </section>

      <section className="info-section" id="projects">
        <span className="eyebrow">PLANET 03 / EXPLORATIONS</span>
        <h2>PROJECTS & EXPERIMENTS.</h2>
        <div className="info-cards">
          <article><small>01 / WEB DEVELOPMENT</small><h3>GTU STUDENT HUB</h3><p>A student-focused academic platform concept.</p></article>
          <article><small>02 / IOT EXPLORATION</small><h3>NEXUS-01</h3><p>A compact electronics and sensor interface concept.</p></article>
          <article><small>03 / FRONTEND</small><h3>REACT INTERFACES</h3><p>Exploring reusable components and responsive applications.</p></article>
        </div>
      </section>

      <section className="info-section" id="experience">
        <span className="eyebrow">PLANET 04 / EXPERIENCE</span>
        <h2>LEARNING BY BUILDING.</h2>
        <article className="single-card"><small>2026 / SUMMER INTERNSHIP</small><h3>React.js Development</h3><p>InfoLabz IT Services Pvt. Ltd. — Worked on responsive interfaces, reusable components and API integration.</p></article>
      </section>

      <section className="info-section" id="education">
        <span className="eyebrow">PLANET 05 / EDUCATION</span>
        <h2>THE KNOWLEDGE ORBIT.</h2>
        <article className="single-card"><small>2023 — 2027 / CURRENT</small><h3>Bachelor of Engineering</h3><p>Computer Engineering — S.S. Agrawal Institute of Engineering & Technology, Navsari.</p><strong>8TH SEMESTER / CGPA 8.74</strong></article>
      </section>

      <section className="info-section" id="skills">
        <span className="eyebrow">PLANET 06 / CAPABILITIES</span>
        <h2>MY TECHNICAL TOOLKIT.</h2>
        <div className="skill-list">{skills.map(s=><span key={s}>{s}</span>)}</div>
      </section>

      <section className="info-section" id="achievements">
        <span className="eyebrow">PLANET 07 / MILESTONES</span>
        <h2>EVERY STEP COUNTS.</h2>
        <p>Academic progress, practical learning and the projects that shape my journey.</p>
      </section>

      <section className="info-section" id="interests">
        <span className="eyebrow">PLANET 08 / CURIOSITY</span>
        <h2>ALWAYS EXPLORING.</h2>
        <p>Web development · Electronics · Artificial intelligence · Space · Creative technology.</p>
      </section>

      <section className="info-section contact-section" id="contact">
        <span className="eyebrow">PLANET 09 / TRANSMISSION</span>
        <h2>LET'S CONNECT.</h2>
        <p>Have an idea, opportunity or interesting project?</p>
        <a href="mailto:tanmay30102020@gmail.com" className="contact-button">SEND A MESSAGE ↗</a>
        <a className="resume-link" href="/Tanmay-Patel-Resume.pdf" download="Tanmay-Patel-Resume.pdf">DOWNLOAD RESUME ↓</a>
      </section>

      <footer className="space-footer">
        <span>© 2026 TANMAY PATEL / PERSONAL UNIVERSE</span>
        <a href="#intro">RETURN TO THE SUN ↑</a>
      </footer>
    </main>
  );
}

export default App;
