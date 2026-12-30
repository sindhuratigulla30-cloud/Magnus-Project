
import "./Links.css";

function Links() {
  const sampleText = "Welcome to Magnus Employee Management System!\nThis is a sample downloadable text file.";

  return (
    <div className="links-page">
      <h2>Links</h2>
      <p className="links-description">
        Explore different types of links and their functionalities.
      </p>

      <section className="links-section">
        <h3>1. Internal Links</h3>
        <p>Navigate within the application.</p>
        <a href="#internal-home">Go to Home Section</a>
        <a href="#internal-about">Go to About Section</a>
      </section>

      <section className="links-section">
        <h3>2. External Links</h3>
        <p>Visit external websites.</p>
        <a href="https://react.dev/" target="_blank" rel="noreferrer">
          React Official Website
        </a>
        <a href="https://nodejs.org/" target="_blank" rel="noreferrer">
          Node.js Official Website
        </a>
        <a href="https://developer.mozilla.org/" target="_blank" rel="noreferrer">
          MDN Web Docs
        </a>
      </section>

      <section className="links-section">
        <h3>3. Email Link</h3>
        <p>Click below to open your default email application.</p>
        <a href="mailto:admin@magnus.com">Contact Admin</a>
      </section>

      <section className="links-section">
        <h3>4. Telephone Link</h3>
        <p>Click below to make a phone call on a supported device.</p>
        <a href="tel:+911234567890">Call Support: +91 1234567890</a>
      </section>

      <section className="links-section">
        <h3>5. Download Link</h3>
        <p>Download a sample text file.</p>
        <a
          href={`data:text/plain;charset=utf-8,${encodeURIComponent(sampleText)}`}
          download="magnus-sample.txt"
          className="download-link"
        >
          Download Sample File
        </a>
      </section>

      <section className="links-section" id="internal-home">
        <h3>6. Home Section</h3>
        <p>This is an example of internal page navigation.</p>
      </section>

      <section className="links-section" id="internal-about">
        <h3>7. About Section</h3>
        <p>Magnus is an employee management application.</p>
      </section>
    </div>
  );
}

export default Links;
