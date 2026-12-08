import React, { useEffect, useLayoutEffect, useState } from "react";
import "./App.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import AboutMeSection from "./components/AboutMeSection/AboutMeSection";
import CareerSection from "./components/CareerSection/CareerSection";
import CertificationsSection from "./components/CertificationsSection/CertificationsSection";
import ContactMeSection from "./components/ContactMeSection/ContactMeSection";
import Footer from "./components/Footer/Footer";
import HeroSection from "./components/HeroSection/HeroSection";
import NavigationMenu from "./components/NavigationMenu/NavigationMenu";
import PdfSplitterModal from "./components/PdfSplitterModal/PdfSplitterModal";
import ProjectsSection from "./components/ProjectsSection/ProjectsSection";
import ToolkitSection from "./components/ToolkitSection/ToolkitSection";


function App() {
  const [theme, setTheme] = useState(() => {
    const savedTheme = window.localStorage.getItem("portfolio-theme");
    return savedTheme === "light" ? "light" : "dark";
  });
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [pdfSplitterOpen, setPdfSplitterOpen] = useState(false);

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  // Update the active section in nav menu based on scroll position.
  useEffect(() => {
    const sectionIds = ["home", "about", "career", "toolkit", "projects", "certifications", "contact"];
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
    <div className="portfolio" data-theme={theme}>
      <header className="site-header">
        <a className="brand" href="#home" onClick={() => navigate("home")}>BO</a>
        <NavigationMenu
          activeSection={activeSection}
          isOpen={mobileMenuOpen}
          onToggle={() => setMobileMenuOpen((isOpen) => !isOpen)}
          onNavigate={navigate}
        />
        <button
          className="theme-toggle"
          type="button"
          aria-label="Toggle light and dark theme"
          aria-pressed={theme === "light"}
          title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          onClick={() => setTheme((currentTheme) => currentTheme === "dark" ? "light" : "dark")}
        >
          <i className={`bi ${theme === "dark" ? "bi-sun" : "bi-moon-stars"}`} aria-hidden="true" />
        </button>
      </header>

      <main>
        <HeroSection onNavigate={navigate} />
        <AboutMeSection />
        <CareerSection />
        <ToolkitSection theme={theme} />
        <ProjectsSection onOpenPdfSplitter={() => setPdfSplitterOpen(true)} />
        <CertificationsSection />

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
