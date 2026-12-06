import "./NavigationMenu.css";

const navigationItems = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Career", id: "career" },
  { label: "Skills", id: "toolkit" },
  { label: "Projects", id: "projects" },
  { label: "Certifications", id: "certifications" },
  { label: "Contact", id: "contact" },
];

function NavigationMenu({ activeSection, isOpen, onToggle, onNavigate }) {
  return (
    <>
      <button
        className="mobile-menu-toggle"
        type="button"
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isOpen}
        aria-controls="main-navigation"
        onClick={onToggle}
      >
        <i className={`bi ${isOpen ? "bi-x-lg" : "bi-list"}`} aria-hidden="true" />
      </button>
      <nav id="main-navigation" className={`nav-pill${isOpen ? " open" : ""}`} aria-label="Main navigation">
        {navigationItems.map(({ label, id }) => (
          <button
            key={id}
            type="button"
            className={activeSection === id ? "nav-link active" : "nav-link"}
            onClick={() => onNavigate(id)}
          >
            {label}
          </button>
        ))}
      </nav>
    </>
  );
}

export default NavigationMenu;
