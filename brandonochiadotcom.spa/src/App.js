import React, { useEffect, useRef, useState } from "react";
import "./App.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import Typed from "typed.js";
import AboutMeSection from "./components/AboutMeSection";
import CareerSection from "./components/CareerSection";
import CertificatesSection from "./components/CertificatesSection";
import ContactMeSection from "./components/ContactMeSection";
import Footer from "./components/Footer";
import PdfSplitterModal from "./components/PdfSplitterModal";
import ProjectsSection from "./components/ProjectsSection";
import ToolkitSection from "./components/ToolkitSection";


const heroDescriptors = [
  "Full-Stack Developer",
  "Software Engineer",
  "UW - Madison Graduate",
  "Mechanical Engineering - Bachelor of Science Degree",
  "Fisherman",
  "Gamer",
  "Devoted Cat Dad",
];

function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [pdfSplitterOpen, setPdfSplitterOpen] = useState(false);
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

        <AboutMeSection />

        <CareerSection />
        <ToolkitSection />
        <ProjectsSection onOpenPdfSplitter={() => setPdfSplitterOpen(true)} />
        <CertificatesSection />

      </main>

      <PdfSplitterModal
        isOpen={pdfSplitterOpen}
        onClose={() => setPdfSplitterOpen(false)}
      />

      <ContactMeSection />

      <Footer onBackToTop={() => navigate("home")} />
    </div>
  );
}

export default App;
