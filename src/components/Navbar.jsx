function Navbar() {
  return (
    <nav className="navbar">
      <a href="#home" className="logo">
        <span className="logo-symbol">✦</span> TANMAY<span className="orange">.LAB</span>
      </a>

      <div className="nav-links">
        <a href="#home">HOME</a>
        <a href="#about">ABOUT</a>
        <a href="#skills">SKILLS</a>
        <a href="#projects">PROJECTS</a>
        <a href="#education">EDUCATION</a>
        <a href="#contact">CONTACT</a>
      </div>

      <a href="#contact" className="nav-cta">LET'S CONNECT ↗</a>
    </nav>
  );
}

export default Navbar;

