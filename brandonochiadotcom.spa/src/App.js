import React, { useEffect, useRef, useState } from "react";
import { Modal, ModalHeader, ModalBody } from "reactstrap";
import "./App.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import Typed from "typed.js";
import CertificatesSection from "./components/CertificatesSection";
import ProjectsSection from "./components/ProjectsSection";
import ToolkitSection from "./components/ToolkitSection";
import PdfSplitterContainer from "./pages/pdfSplitter/PdfSplitterContainer";


const career = [
  { company: "BAM Technologies", roles: [{ title: "Senior Full-Stack Software Engineer", dates: "April 2025 – Present" }] },
  { company: "US Bank", roles: [{ title: "Full-Stack Software Engineer", dates: "Dec 2024 – April 2025" }]},
  { company: "VML MAP", roles: [{ title: ".NET / Node.js Backend Developer", dates: "Feb 2022 – Nov 2024" }]},
  { company: "Cybertrol Engineering", roles: [{ title: "Senior Software Engineer", dates: "Jan 2019 – Feb 2022" }]},
  { company: "Lexx Technologies", roles: [{ title: "Software Development Engineer", dates: "Summer 2018" }]},
];

const heroDescriptors = [
  "Full-Stack Developer",
  "Software Engineer",
  "UW - Madison Graduate",
  "Mechanical Engineering - Bachelor of Science Degree",
  "Fisherman",
  "Gamer",
  "Devoted Cat Dad",
];

function SectionHeading({ eyebrow, children, description }) {
  return (
    <div className="section-heading">
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>{children}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [pdfSplitterOpen, setPdfSplitterOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const typedTarget = useRef(null);

  useEffect(() => {
    const typed = new Typed(typedTarget.current, {
      strings: heroDescriptors,
      smartBackspace: true,
      typeSpeed: 50,
      backSpeed: 25,
      backDelay: 1200,
      loop: true,
    });

    return () => typed.destroy();
  }, []);

  // Update the active section in nav menu based on scroll position.
  useEffect(() => {
    const sectionIds = ["home", "about", "career", "certificates", "toolkit", "projects", "contact"];
    const updateActiveSection = () => {
      // Use the area just below the fixed header to determine which section is current.
      const headerHeight = document.querySelector(".site-header")?.getBoundingClientRect().height ?? 112;
      const activationPoint = headerHeight + 20;
      let currentSection = "home";

      // The last section that has crossed this point gets the active nav highlight.
      sectionIds.forEach((id) => {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= activationPoint) {
          currentSection = id;
        }
      });

      setActiveSection(currentSection);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  const navigate = (id) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const copyEmailAddress = async () => {
    const emailAddress = "brandon.ochia@gmail.com";

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(emailAddress);
      } else {
        const textArea = document.createElement("textarea");
        textArea.value = emailAddress;
        textArea.style.position = "fixed";
        textArea.style.opacity = "0";
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand("copy");
        document.body.removeChild(textArea);
      }

      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      setEmailCopied(false);
    }
  };

  return (
    <div className="portfolio">
      <header className="site-header">
        <a className="brand" href="#home" onClick={() => navigate("home")}>BO</a>
        <button
          className="mobile-menu-toggle"
          type="button"
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileMenuOpen}
          aria-controls="main-navigation"
          onClick={() => setMobileMenuOpen((isOpen) => !isOpen)}
        >
          <i className={`bi ${mobileMenuOpen ? "bi-x-lg" : "bi-list"}`} aria-hidden="true" />
        </button>
        <nav id="main-navigation" className={`nav-pill${mobileMenuOpen ? " open" : ""}`} aria-label="Main navigation">
          {[
            { label: "Home", id: "home" },
            { label: "About", id: "about" },
            { label: "Career", id: "career" },
            { label: "Certificates", id: "certificates" },
            // The navigation calls the toolkit section "Skills".
            { label: "Skills", id: "toolkit" },
            { label: "Projects", id: "projects" },
            { label: "Contact", id: "contact" },
          ].map(({ label, id }) => {
            return (
              <button
                key={id}
                className={activeSection === id ? "nav-link active" : "nav-link"}
                onClick={() => navigate(id)}
              >
                {label}
              </button>
            );
          })}
        </nav>
      </header>

      <main>
        <section id="home" className="hero section-anchor">
          <div className="hero-copy">
            <div className="status-line">
              <span className="avatar-mini">BO</span>
              <span className="status-dot" />
              <span className="typed-descriptor" ref={typedTarget} />
            </div>
            <h1 className="gradient-text">Building Robust and Scalable Solutions for Dependable Outcomes</h1>
            <button className="scroll-button" onClick={() => navigate("about")}>
              Scroll down <span aria-hidden="true">↓</span>
            </button>
          </div>
          <div className="hero-photo-wrap">
            <img className="hero-photo" src="/images/olympicsBeachVBallPic.webp" alt="Portrait" />
          </div>
        </section>

        <section id="about" className="content-panel section-anchor">
          <SectionHeading>About Me</SectionHeading>
          <p className="body-copy">
            Welcome! I'm Brandon Ochia, a full-stack developer with 8 years of experience building software, solving complex problems, and exploring new technologies.
          </p>
          <p className="body-copy">
          My journey in software development has taken me across a variety of industries, giving me the opportunity to work on everything from integrating machines on manufacturing floors, to collecting their data and creating reports, to developing solutions for the marketing industry, to banking applications, and contributing in the defense sector. Each experience has brought its own unique challenges and perspectives, shaping the way I approach software development and problem-solving.
          </p>
          <p className="body-copy">While I enjoy working across the full stack, my primary passion lies in backend development, building the systems, services, and infrastructure that power great applications. I'm always looking for opportunities to learn something new, experiment with emerging technologies, and turn ideas into practical, scalable solutions. This website is a reflection of that mindset. It serves as both my professional portfolio and my personal playground—a place to showcase my work, experiment with new technologies and techniques, and explore the unknown.
          </p>
          <p className="body-copy">
          Under the hood, this site is built using ASP.NET Core Web API for the backend, hosted on an Azure App Service. The frontend is a React.js Single Page Application (SPA), deployed using Azure Static Web Apps. It also incorporates several other technologies, including Entity Framework Core, Bootstrap, and a personal PDF processing NuGet package that I developed and published myself.
          </p>
          <div className="stats-grid">
            <div className="stat-card"><strong>8<span>+</span></strong><small>Years of experience</small></div>
            <div className="stat-card"><strong>5<span>+</span></strong><small>Projects done</small></div>
            <div className="stat-card"><strong>1<span>+</span></strong><small>Certifications obtained</small></div>
            <div className="stat-card"><strong>1<span>+</span></strong><small>Startup experience</small></div>
          </div>
          <br />
          <span className="section-monogram" aria-hidden="true">BO</span>
        </section>

        <section id="career" className="content-panel section-anchor">
          <SectionHeading>Career History</SectionHeading>
          <div className="timeline">
            {career.map((job) => (
              <article className="timeline-item" key={job.company}>
                <div className="timeline-icon" aria-hidden="true">▣</div>
                <div className="timeline-content">
                  <h3>{job.company}</h3>
                  {job.roles.map((role) => (
                    <p className="role-line" key={`${role.title}-${role.dates}`}>
                      <span>{role.title}</span><time>{role.dates}</time>
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <span className="section-monogram" aria-hidden="true">BO</span>
        </section>

        <ToolkitSection />

        <ProjectsSection onOpenPdfSplitter={() => setPdfSplitterOpen(true)} />

        <CertificatesSection />

      </main>

      <Modal
        isOpen={pdfSplitterOpen}
        toggle={() => setPdfSplitterOpen(false)}
        centered
        size="lg"
        contentClassName="pdf-splitter-modal"
        scrollable
        aria-labelledby="pdf-splitter-modal-title"
      >
        <ModalHeader
          id="pdf-splitter-modal-title"
          toggle={() => setPdfSplitterOpen(false)}
        >
          PDFTools.SplitMerge
        </ModalHeader>
        <ModalBody>
          <PdfSplitterContainer />
        </ModalBody>
      </Modal>

      <section id="contact" className="footer-contact section-anchor">
        <div className="footer-contact-intro">
          <h2 className="gradient-text">Create Together</h2>
          <p>Let's connect and craft something innovative and impactful. Get in touch today!</p>
          <div className="footer-social-icons" role="group" aria-label="Connect">
            <a href="/documents/Resume-BrandonOchia.pdf" target="_blank" rel="noreferrer" aria-label="Resume">
              <i className="bi bi-file-earmark-person-fill" aria-hidden="true" />
            </a>
            <a href="https://github.com/bochia" target="_blank" rel="noreferrer" aria-label="GitHub">
              <i className="bi bi-github" aria-hidden="true" />
            </a>
            <a href="https://linkedin.com/in/brandonochia" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <i className="bi bi-linkedin" aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="footer-contact-card">
          <h3 className="gradient-text">Get in touch</h3>
          <p>Prefer email? Reach out directly—let's build something meaningful.</p>
          <button className="contact-button" type="button" onClick={copyEmailAddress} aria-live="polite">
            <i className={emailCopied ? "bi bi-check2" : "bi bi-copy"} aria-hidden="true" />
            <span>{emailCopied ? "Email address copied" : "Copy email address"}</span>
          </button>
        </div>
      </section>

      <button className="back-to-top" aria-label="Back to top" onClick={() => navigate("home")}>↑</button>
      <footer className="footer">
        <div className="footer-content">
          <h2 className="gradient-text">Ideas become impact, one solution at a time.</h2>
          <div className="footer-columns">
            <nav className="footer-nav" aria-label="Footer sitemap">
              <h3>Sitemap</h3>
              <a href="#home">Home</a>
              <a href="#about">About</a>
              <a href="#career">Career</a>
              <a href="#certificates">Certificates</a>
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
    </div>
  );
}

export default App;
