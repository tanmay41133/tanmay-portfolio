function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <p className="section-label">06 / COMMUNICATION TERMINAL</p>

      <h2>LET'S CREATE<br /><span>SOMETHING GREAT.</span></h2>

      <p className="contact-description">
        Have an opportunity, an interesting idea or a project
        in mind? I'd be happy to connect and explore possibilities.
      </p>

      <div className="contact-grid">
        <a href="mailto:tanmay30102020@gmail.com" className="contact-card">
          <span>EMAIL TRANSMISSION</span>
          <strong>tanmay30102020@gmail.com</strong>
          <span className="contact-arrow">↗</span>
        </a>

        <a href="tel:+917990904817" className="contact-card">
          <span>DIRECT COMMUNICATION</span>
          <strong>+91 79909 04817</strong>
          <span className="contact-arrow">↗</span>
        </a>

        <div className="contact-card">
          <span>BASE LOCATION</span>
          <strong>Navsari, Gujarat, India</strong>
          <span className="contact-arrow">⌖</span>
        </div>
      </div>

      <a href="mailto:tanmay30102020@gmail.com" className="primary-btn">
        INITIATE CONTACT ↗
      </a>
    </section>
  );
}

export default Contact;

