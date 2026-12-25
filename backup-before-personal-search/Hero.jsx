function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-grid"></div>

      <div className="hero-content">
        <p className="eyebrow">
          <span className="live-dot"></span>
          PERSONAL ARCHIVE / SYSTEM ONLINE
        </p>

        <p className="hero-kicker">HELLO, WORLD. I'M</p>

        <h1>
          TANMAY
          <span>PATEL.</span>
        </h1>

        <div className="hero-role">
          <span className="role-line"></span>
          COMPUTER ENGINEERING STUDENT
        </div>

        <p className="hero-description">
          I am a technology enthusiast passionate about
          software development, web technologies and artificial
          intelligence. I enjoy turning ideas into useful
          digital experiences.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-btn">
            EXPLORE MY WORK ↗
          </a>

          <a
            href="/Tanmay-Patel-Resume.pdf"
            download="Tanmay-Patel-Resume.pdf"
            className="btn btn-outline"
          >
            DOWNLOAD RESUME ↓
          </a>
        </div>

        <div className="hero-meta">
          <span>LOCATION: NAVSARI, INDIA</span>
          <span>DISCIPLINE: COMPUTER ENGINEERING</span>
        </div>
      </div>

      <div className="hero-art">
        <div className="art-top-label">
          FIG. 001 / DIGITAL IDENTITY
        </div>

        <div className="atomic-system">
          <div className="atomic-ring ring-a"><i></i></div>
          <div className="atomic-ring ring-b"><i></i></div>
          <div className="atomic-ring ring-c"><i></i></div>
          <div className="atomic-ring ring-d"></div>

          <div className="atomic-core">
            <span>
              <img
                src="/images/tanmay-logo.webp"
                alt="Tanmay Patel emblem"
                className="tp-emblem"
              />
            </span>
          </div>
        </div>

        <div className="art-bottom-label">
          <span>SUBJECT NO. 001</span>
          <span>HUMAN / TECHNOLOGY</span>
        </div>

        <div className="art-coordinate">
          21° 11' N / 72° 59' E
        </div>
      </div>

      <div className="hero-bottom">
        <span>INDEPENDENT THINKER</span>
        <span>CREATIVE PROBLEM SOLVER</span>
        <span>ALWAYS EXPERIMENTING</span>
      </div>
    </section>
  );
}

export default Hero;
