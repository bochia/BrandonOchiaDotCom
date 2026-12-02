import React, { useState } from "react";
import "./App2.css";
import StackIcon from "tech-stack-icons";

//TODO: Add a certfications sections

//TODO: Make an enum for the type. 
//TODO: Tech stack icons doesnt have an icon of MS SQL. Need to add one
const technologies = [
  { name: "C#", icon: "c#", type: "Backend", detail: "Programming Language" },
  { name: ".NET", icon: "net", type: "Backend", detail: "Web Framework" },
  { name: "Node.js", icon: "nodejs", type: "Backend", detail: "JavaScript Runtime" },
  { name: "ExpressJS", icon: "expressjs", type: "Backend", detail: "Nodes.js Framework" },
  { name: "Python", icon: "python", type: "Backend", detail: "Programming Language" },
  { name: "VB.NET", icon: "visualbasic", type: "Backend", detail: "Programming Language" },
  { name: "Angular", icon: "angular", type: "Frontend", detail: "Web Framework" },
  { name: "React", icon: "react", type: "Frontend", detail: "Web Framework" },
  { name: "TypeScript", icon: "typescript", type: "Frontend", detail: "JavaScript Superset" },
  { name: "JavaScript", icon: "js", type: "Frontend", detail: "Programming Language" },
  { name: "Sassy CSS", icon: "sass", type: "Frontend", detail: "User Interface" },
  { name: "Tailwind CSS", icon: "tailwindcss", type: "Frontend", detail: "User Interface" },
  { name: "MS SQL", icon: "sqldeveloper", type: "Databases", detail: "Relational Database" },
  { name: "PostgreSQL", icon: "postgresql", type: "Databases", detail: "Relational Database" },
  { name: "Azure", icon: "azure", type: "Cloud & DevOps", detail: "Cloud Provider" },
  { name: "AWS", icon: "aws", type: "Cloud & DevOps", detail: "Cloud Provider" },
  { name: "Terraform", icon: "terraform", type: "Cloud & DevOps", detail: "Infrastructure as Code" },
  { name: "Docker", icon: "docker", type: "Cloud & DevOps", detail: "Containerization" },
  { name: "GitHub Actions", icon: "github", type: "Cloud & DevOps", detail: "CI/CD Tool" },
  { name: "PowerShell", icon: "powershell", type: "Cloud & DevOps", detail: "Scripting Language" },
  { name: "Github Copilot", icon: "copilotgithub", type: "AI", detail: "AI Agent" },
];

//TODO: add logos for the different companies.
const career = [
  { company: "BAM Technologies", roles: [{ title: "Senior Full-Stack Software Engineer", dates: "April 2025 – Present" }] },
  { company: "US Bank", roles: [{ title: "Full-Stack Software Engineer", dates: "Dec 2024 – April 2025" }]},
  { company: "VML MAP", roles: [{ title: ".NET / Node.js Backend Developer", dates: "Feb 2022 – Nov 2024" }]},
  { company: "Cybertrol Engineering", roles: [{ title: "Senior Software Engineer", dates: "Jan 2019 – Feb 2022" }]},
  { company: "Lexx Technologies", roles: [{ title: "Software Development Engineer", dates: "Summer 2018" }]},
];

const projects = [
  {
    name: "PDFTools.SplitMerge",
    category: "C#/.NET",
    description: "The PDFTools.SplitMerge is a nuget package that provides classes that allow for splitting/merging PDFs. It's flexible and allows for processing PDFs in memory or by using file storage, whichever you prefer. On the github page you will find real code examples of how to use its classes.",
    image: "/images/pdfIcon.png", //TODO: improve this image quality.
    link: "https://github.com/bochia/PDFToolsCSharp",
    tags: ["C#", ".NET", "Backend", "Nuget", "PDF"],
  },
  {
    name: "CopyPasteBindToNumbersOnKeyboard",
    category: "Python",
    description: "Simple desktop app that allows user to save copied text to numbers on keyboard. User can then use hotkey to paste specific saved values later on.",
    image: "/images/numPad.jpg",
    link: "https://github.com/bochia/CopyPasteBindToNumbersOnKeyboard",
    tags: ["Python", "Desktop", "GUI", "Hotkeys"],
  },
  {
    name: "Team Peerless",
    category: "Cloud",
    description: "A collaborative software project showcasing application development and team-oriented workflows.",
    image: "data:image/jpeg;base64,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",
    tags: ["Cloud", "Development"],
  },
];

const filters = ["All", "Frontend", "Backend", "Cloud & DevOps", "Databases", "AI"];
const projectFilters = ["All", "C#/.NET", "Python", "Cloud", "Javascript"];

function SectionHeading({ eyebrow, children, description }) {
  return (
    <div className="section-heading">
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>{children}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function App2() {
  const [activeSection, setActiveSection] = useState("home");
  const [techFilter, setTechFilter] = useState("All");
  const [projectFilter, setProjectFilter] = useState("All");

  const visibleTechnologies = techFilter === "All"
    ? technologies
    : technologies.filter((item) => item.type === techFilter);

  const visibleProjects = projectFilter === "All"
    ? projects
    : projects.filter((item) => item.category === projectFilter);

  const navigate = (id) => {
    setActiveSection(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="portfolio">
      <header className="site-header">
        <a className="brand" href="#home" onClick={() => navigate("home")}>BO</a>
        <nav className="nav-pill" aria-label="Main navigation">
          {["Home", "About", "Career", "Projects", "Contact"].map((item) => {
            const id = item.toLowerCase();
            return (
              <button
                key={id}
                className={activeSection === id ? "nav-link active" : "nav-link"}
                onClick={() => navigate(id)}
              >
                {item}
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
              <span>jamming interstellar loops</span>
            </div>
            <h1>Building Robust and Scalable Solutions for Dependable Outcomes</h1>
            <button className="scroll-button" onClick={() => navigate("about")}>
              Scroll down <span aria-hidden="true">↓</span>
            </button>
          </div>
          <div className="hero-photo-wrap">
            <img className="hero-photo" src="/images/olympicsBeachVBallPic.png" alt="Portrait" />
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
          <p>While I enjoy working across the full stack, my primary passion lies in backend development, building the systems, services, and infrastructure that power great applications. I'm always looking for opportunities to learn something new, experiment with emerging technologies, and turn ideas into practical, scalable solutions. This website is a reflection of that mindset. It serves as both my professional portfolio and my personal playground—a place to showcase my work, experiment with new technologies and techniques, and explore the unknown.
          </p>
          <p>
          Under the hood, this site is built using ASP.NET Core Web API for the backend, hosted on an Azure App Service. The frontend is a React.js Single Page Application (SPA), deployed using Azure Static Web Apps. It also incorporates several other technologies, including Entity Framework Core, Bootstrap, and a personal PDF processing NuGet package that I developed and published myself.
          </p>
          <div className="stats-grid">
            <div className="stat-card"><strong>8<span>+</span></strong><small>Years of experience</small></div>
            <div className="stat-card"><strong>5<span>+</span></strong><small>Projects done</small></div>
            <div className="stat-card"><strong>1<span>+</span></strong><small>Certifications obtained</small></div>
            <div className="stat-card"><strong>1<span>+</span></strong><small>Startup experience</small></div>
          </div>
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
        </section>

        <section id="toolkit" className="toolkit-section section-anchor">
          <div className="toolkit-intro">
            <SectionHeading description="A collection of the languages, frameworks, and technologies I work with to build impactful solutions.">
              My Toolkit
            </SectionHeading>
            <div className="filter-row" aria-label="Technology filters">
              {filters.map((filter) => (
                <button key={filter} className={techFilter === filter ? "filter-button selected" : "filter-button"}
                  onClick={() => setTechFilter(filter)}>{filter}</button>
              ))}
            </div>
          </div>
          <div className="technology-grid">
            {visibleTechnologies.map((tech) => (
              <article className="technology-card" key={tech.name}>
                <div className="technology-icon"><StackIcon name={tech.icon} variant="dark" /></div>
                <div><h3>{tech.name}</h3><p>{tech.detail}</p></div>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="projects-section section-anchor">
          <div className="projects-heading-row">
            <SectionHeading>Projects</SectionHeading>
            <div className="filter-row project-filters" aria-label="Project filters">
              {projectFilters.map((filter) => (
                <button key={filter} className={projectFilter === filter ? "filter-button selected" : "filter-button"}
                  onClick={() => setProjectFilter(filter)}>{filter}</button>
              ))}
            </div>
          </div>
          <div className="project-grid">
            {visibleProjects.length ? visibleProjects.map((project) => (
              <article className="project-card" key={project.name}>
                <img src={project.image} alt={`${project.name} preview`} />
                <div className={project.link ? "project-card-content has-link" : "project-card-content"}>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="tag-row">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                </div>
                {project.link && (
                  <a
                    className="project-card-link"
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View ${project.name} project`}
                  >
                    <svg aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M7 17 17 7M7 7h10v10" />
                    </svg>
                  </a>
                )}
              </article>
            )) : <p className="empty-state">More projects coming soon.</p>}
          </div>
        </section>

        <section id="contact" className="content-panel contact-panel section-anchor">
          <SectionHeading>Get In Touch</SectionHeading>
          <p className="body-copy">Have a project in mind or want to talk about building great software? I'd love to hear from you.</p>
          <a className="contact-button" href="mailto:hello@pritamshyam.com">Say hello <span>↗</span></a>
          <div className="social-links">
            <a href="https://linkedin.com/in/brandonochia" target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a href="https://github.com/bochia" target="_blank" rel="noreferrer">GitHub ↗</a>
          </div>
        </section>
      </main>

      <button className="back-to-top" aria-label="Back to top" onClick={() => navigate("home")}>↑</button>
      <footer className="footer">© {new Date().getFullYear()} Brandon Ochia. Built with React.</footer>
    </div>
  );
}

export default App2;
