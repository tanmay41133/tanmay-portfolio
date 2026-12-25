import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const searchData = [
  {
    title: "About Tanmay",
    category: "PERSONAL PROFILE",
    description: "Computer Engineering student interested in software development, web technologies and AI.",
    keywords: "about profile tanmay personal introduction interests",
    target: "about"
  },
  {
    title: "Education & CGPA",
    category: "ACADEMIC RECORD",
    description: "B.E. Computer Engineering, S.S. Agrawal Institute of Engineering & Technology. CGPA: 8.74/10.",
    keywords: "education college university degree cgpa 8.74 marks school",
    target: "education"
  },
  {
    title: "Programming Languages",
    category: "TECHNICAL SKILLS",
    description: "Java, Python, C, C++ and JavaScript.",
    keywords: "skills programming java python c cpp javascript languages",
    target: "skills"
  },
  {
    title: "Frontend Development",
    category: "TECHNICAL SKILLS",
    description: "React.js, HTML5, CSS3 and Bootstrap.",
    keywords: "frontend react html css bootstrap web development",
    target: "skills"
  },
  {
    title: "Database & Tools",
    category: "TECHNICAL SKILLS",
    description: "MySQL, SQL, Git, GitHub, VS Code, Eclipse and Figma.",
    keywords: "database mysql sql tools git github vscode eclipse figma",
    target: "skills"
  },
  {
    title: "GTU Student Hub",
    category: "PROJECT / 001",
    description: "A student-focused platform concept for academic resources, previous papers, notes and study tools.",
    keywords: "project gtu student hub react nextjs website",
    target: "projects"
  },
  {
    title: "NEXUS-01",
    category: "PROJECT / 002",
    description: "An experimental Arduino-based smart device using a display, sensors and Bluetooth.",
    keywords: "project nexus arduino iot embedded sensors bluetooth",
    target: "projects"
  },
  {
    title: "Crypto Tracker",
    category: "PROJECT / 003",
    description: "A cryptocurrency market interface exploration using API integration.",
    keywords: "project crypto tracker cryptocurrency api react",
    target: "projects"
  },
  {
    title: "Internship",
    category: "EXPERIENCE",
    description: "React.js summer internship at InfoLabz IT Services.",
    keywords: "experience internship infolabz react",
    target: "experience"
  },
  {
    title: "Contact Information",
    category: "CONTACT",
    description: "Email: tanmay30102020@gmail.com | Navsari, Gujarat, India.",
    keywords: "contact email phone location navsari gujarat india",
    target: "contact"
  },
  {
    title: "Download Resume",
    category: "DOCUMENT",
    description: "Open or download Tanmay Patel's professional resume.",
    keywords: "resume cv download pdf curriculum vitae",
    href: "/Tanmay-Patel-Resume.pdf"
  }
];

function Hero() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const term = query.trim().toLowerCase();

    if (!term) return searchData.slice(0, 5);

    return searchData.filter(item =>
      `${item.title} ${item.category} ${item.description} ${item.keywords}`
        .toLowerCase()
        .includes(term)
    );
  }, [query]);

  useEffect(() => {
    const handleShortcut = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen(true);
      }

      if (event.key === "Escape") {
        setSearchOpen(false);
      }
    };

    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  useEffect(() => {
    if (!searchOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [searchOpen]);

  const openResult = (item) => {
    setSearchOpen(false);
    setQuery("");

    if (item.href) {
      window.open(item.href, "_blank", "noopener,noreferrer");
      return;
    }

    window.setTimeout(() => {
      const section = document.getElementById(item.target);
      section?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
  };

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

        <button
          type="button"
          className="atomic-system atomic-search-trigger"
          onClick={() => setSearchOpen(true)}
          aria-label="Open Tanmay's personal information search"
          title="Open personal search terminal"
        >
          <div className="atomic-ring ring-a"><i></i></div>
          <div className="atomic-ring ring-b"><i></i></div>
          <div className="atomic-ring ring-c"><i></i></div>
          <div className="atomic-ring ring-d"></div>
          <div className="atomic-ring ring-e"><i></i></div>
          <div className="atomic-ring ring-f"><i></i></div>

          <div className="atomic-core">
            <span>
              <img
                src="/images/tanmay-logo.webp"
                alt="Tanmay Patel emblem"
                className="tp-emblem"
              />
            </span>
          </div>

          <span className="atomic-search-hint">ACTIVATE SEARCH ↗</span>
        </button>

        <div className="art-bottom-label">
          <span>SUBJECT NO. 001</span>
          <span>HUMAN / TECHNOLOGY</span>
        </div>

        <div className="art-coordinate">
          21° 11' N / 72° 59' E
        </div>

        <button
          type="button"
          className="hero-search-shortcut"
          onClick={() => setSearchOpen(true)}
        >
          <span>⌕</span> SEARCH MY ARCHIVE <kbd>CTRL K</kbd>
        </button>
      </div>

      <div className="hero-bottom">
        <span>INDEPENDENT THINKER</span>
        <span>CREATIVE PROBLEM SOLVER</span>
        <span>ALWAYS EXPERIMENTING</span>
      </div>

      <AnimatePresence>
        {searchOpen && (
          <motion.div
            className="personal-search-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.08, ease: "linear" }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                setSearchOpen(false);
              }
            }}
          >
            <motion.div
              className="personal-search-terminal"
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 5 }}
              transition={{ duration: 0.08, ease: "linear" }}
              role="dialog"
              aria-modal="true"
              aria-labelledby="personal-search-title"
            >
              <div className="search-terminal-header">
                <div>
                  <span className="search-status-dot"></span>
                  PERSONAL ARCHIVE / SEARCH INTERFACE
                </div>
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                >
                  ESC ×
                </button>
              </div>

              <div className="search-terminal-intro">
                <p>TP / INFORMATION RETRIEVAL SYSTEM</p>
                <h2 id="personal-search-title">
                  WHAT ARE YOU <span>LOOKING FOR?</span>
                </h2>
                <p>SEARCH ANYTHING ABOUT TANMAY.</p>
              </div>

              <div className="personal-search-input-wrap">
                <span className="search-input-icon">⌕</span>
                <input
                  autoFocus
                  type="text"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Try 'education', 'React', 'projects'..."
                  aria-label="Search portfolio information"
                />
                <kbd>ENTER</kbd>
              </div>

              <div className="search-results-heading">
                <span>{query ? "SEARCH RESULTS" : "QUICK ACCESS"}</span>
                <span>{String(results.length).padStart(2, "0")} FOUND</span>
              </div>

              <div className="personal-search-results">
                {results.length > 0 ? (
                  results.map((item) => (
                    <button
                      type="button"
                      className="personal-search-result"
                      key={item.title}
                      onClick={() => openResult(item)}
                    >
                      <span className="search-result-arrow">↗</span>
                      <span className="search-result-copy">
                        <span className="search-result-category">{item.category}</span>
                        <strong>{item.title}</strong>
                        <small>{item.description}</small>
                      </span>
                      <span className="search-result-open">OPEN</span>
                    </button>
                  ))
                ) : (
                  <div className="search-no-results">
                    <span>⌕</span>
                    <strong>NO RECORD FOUND</strong>
                    <p>Try another keyword or search term.</p>
                  </div>
                )}
              </div>

              <div className="search-terminal-footer">
                <span>TP ARCHIVE / SYSTEM ONLINE</span>
                <span>LOCAL SEARCH / NO DATA SENT</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default Hero;

