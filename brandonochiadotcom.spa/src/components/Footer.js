import "./Footer.css";

function Footer({ onBackToTop }) {
  return (
    <>
      <button className="back-to-top" aria-label="Back to top" onClick={onBackToTop}>↑</button>
      <footer className="footer">
        <div className="footer-content">
          <h2 className="gradient-text">Ideas become impact, one solution at a time.</h2>
          <div className="footer-columns">
            <nav className="footer-nav" aria-label="Footer sitemap">
              <h3>Sitemap</h3>
              <a href="#home">Home</a>
              <a href="#about">About</a>
              <a href="#career">Career</a>
              <a href="#certifications">Certifications</a>
              <a href="#projects">Projects</a>
              <a href="#toolkit">Skills</a>
              <a href="#contact">Contact Me</a>
            </nav>
            <nav className="footer-nav" aria-label="Social links">
              <h3>Socials</h3>
              <a href="https://github.com/bochia" target="_blank" rel="noreferrer">GitHub</a>
              <a href="https://linkedin.com/in/brandonochia" target="_blank" rel="noreferrer">LinkedIn</a>
            </nav>
          </div>
        </div>
        <p className="footer-copyright">© {new Date().getFullYear()} Brandon Ochia. Built with React.</p>
      </footer>
    </>
  );
}

export default Footer;
