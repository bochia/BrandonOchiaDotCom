import { useState } from "react";
import "./ProjectsSection.css";

const projects = [
  {
    name: "PDFTools.SplitMerge",
    category: "C#/.NET",
    description: "The PDFTools.SplitMerge is a nuget package that provides classes that allow for splitting/merging PDFs. It's flexible and allows for processing in memory or by using file storage, whichever you prefer. On the nuget/github pages you will find real code examples of how to use its classes.",
    image: "/images/pdfIcon.png",
    modal: "pdfSplitter",
    tags: ["C#", ".NET", "Backend", "Nuget", "PDF"],
  },
  {
    name: "Astronaut Career Tracking System (ACTS)",
    category: "C#/.NET",
    description: "ACTS is used as a tool to maintain a record of all the People that have served as Astronauts. When serving as an Astronaut, your Job (Duty) is tracked by your Rank, Title and the Start and End Dates of the Duty.",
    image: "/images/astronaut.jpg",
    link: "https://github.com/bochia/Stargate",
    tags: ["Angular", "TypeScript", "Frontend", "API", "Backend", "C#", ".NET", "Database"],
  },
  {
    name: "BRIEF Productivity Extension",
    category: "Javascript",
    description: "A chrome extension that allows for url manipulation to get between the user-facing portal, admin sites, and development environments at VML MAP.",
    image: "/images/chromeExtensionLogo.webp",
    isPrivate: true,
    tags: ["Chrome", "Javascript", "Extension", "Productivity"],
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
    name: "Character Code Replacer",
    category: "C#/.NET",
    description: "Opens any text based file and replaces all occurrences of a character with its associated character code. Character x Character code pairs are specified in a csv file.",
    image: "/images/htmlClipArt.png",
    link: "https://github.com/bochia/TextFileCharacterCodeReplacer",
    tags: ["C#", ".NET", "Console", "HTML", "Text Processing"],
  },
];

const projectFilters = ["All", "C#/.NET", "Python", "Javascript"];

function ProjectsSection({ onOpenPdfSplitter }) {
  const [projectFilter, setProjectFilter] = useState("All");
  const visibleProjects = projectFilter === "All"
    ? projects
    : projects.filter((item) => item.category === projectFilter);

  return (
    <section id="projects" className="projects-section section-anchor">
      <div className="projects-heading-row">
        <div className="section-heading">
          <h2>Projects</h2>
        </div>
        <div className="filter-row project-filters" aria-label="Project filters">
          {projectFilters.map((filter) => (
            <button
              key={filter}
              type="button"
              className={projectFilter === filter ? "filter-button selected" : "filter-button"}
              onClick={() => setProjectFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>
      <div className="project-grid">
        {visibleProjects.length ? visibleProjects.map((project) => (
          <article className="project-card" key={project.name}>
            <img src={project.image} alt={`${project.name} preview`} />
            <div className={project.link || project.modal || project.isPrivate ? "project-card-content has-action" : "project-card-content"}>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <div className="tag-row">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            </div>
            {project.isPrivate ? (
              <span className="project-card-private" role="img" aria-label="Private project">
                <i className="bi bi-lock-fill" aria-hidden="true" />
              </span>
            ) : project.modal === "pdfSplitter" ? (
              <button
                type="button"
                className="project-card-link"
                onClick={onOpenPdfSplitter}
                aria-label={`Open ${project.name}`}
              >
                <svg aria-hidden="true" viewBox="0 0 24 24">
                  <path d="M7 17 17 7M7 7h10v10" />
                </svg>
              </button>
            ) : project.link ? (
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
            ) : null}
          </article>
        )) : <p className="empty-state">More projects coming soon.</p>}
      </div>
    </section>
  );
}

export default ProjectsSection;
