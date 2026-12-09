import { useState } from "react";
import StackIcon from "tech-stack-icons";
import "./ToolkitSection.css";

const technologies = [
  // Backend
  { name: "C#", icon: "c#", type: "Backend", detail: "Programming Language" },
  { name: ".NET", icon: "net", type: "Backend", detail: "Web Framework" },
  { name: "Swagger", icon: "swagger", type: "Backend", detail: "API Documentation" },
  { name: "Postman", icon: "postman", type: "Backend", detail: "API Testing" },
  { name: "Node.js", icon: "nodejs", type: "Backend", detail: "JavaScript Runtime" },
  { name: "ExpressJS", icon: "expressjs", type: "Backend", detail: "Nodes.js Framework" },
  { name: "TypeScript", icon: "typescript", type: "Backend", detail: "JavaScript Superset" },
  { name: "Python", icon: "python", type: "Backend", detail: "Programming Language" },
  { name: "VB.NET", icon: "visualbasic", type: "Backend", detail: "Programming Language" },
  // Frontend
  { name: "Angular", icon: "angular", type: "Frontend", detail: "Web Framework" },
  { name: "React", icon: "react", type: "Frontend", detail: "Web Framework" },
  { name: "TypeScript", icon: "typescript", type: "Frontend", detail: "JavaScript Superset" },
  { name: "JavaScript", icon: "js", type: "Frontend", detail: "Programming Language" },
  { name: "Sassy CSS", icon: "sass", type: "Frontend", detail: "User Interface" },
  { name: "Bootstrap", icon: "bootstrap5", type: "Frontend", detail: "CSS Framework" },
  { name: "Figma", icon: "figma", type: "Frontend", detail: "Design Tool" },
  //Databases
  { name: "MS SQL", icon: "sqldeveloper", type: "Databases", detail: "Relational Database" },
  { name: "PostgreSQL", icon: "postgresql", type: "Databases", detail: "Relational Database" },
  // Cloud & DevOps
  { name: "Azure", icon: "azure", type: "Cloud & DevOps", detail: "Cloud Provider" },
  { name: "AWS", icon: "aws", type: "Cloud & DevOps", detail: "Cloud Provider" },
  // { name: "Terraform", icon: "terraform", type: "Cloud & DevOps", detail: "Infrastructure as Code" },
  // { name: "Docker", icon: "docker", type: "Cloud & DevOps", detail: "Containerization" },
  { name: "GitHub Actions", icon: "github", type: "Cloud & DevOps", detail: "CI/CD Tool" },
  { name: "PowerShell", icon: "powershell", type: "Cloud & DevOps", detail: "Scripting Language" },
  // AI
  { name: "Github Copilot", icon: "copilotgithub", type: "AI", detail: "AI Agent" },
];

const filters = ["All", "Frontend", "Backend", "Cloud & DevOps", "Databases", "AI"];

function ToolkitSection({ theme }) {
  const [techFilter, setTechFilter] = useState("All");
  const filteredTechnologies = techFilter === "All"
    ? technologies
    : technologies.filter((item) => item.type === techFilter);
  // Deduplicate after filtering so a technology can still appear multiple categories 
  // but not multiple times within the same category.
  const visibleTechnologies = filteredTechnologies.filter((technology, index) =>
    filteredTechnologies.findIndex((item) => item.name === technology.name) === index
  );

  return (
    <section id="toolkit" className="toolkit-section section-anchor">
      <div className="toolkit-intro">
        <div className="section-heading">
          <h2>My Toolkit</h2>
          <p>A collection of the languages, frameworks, and technologies I work with to build impactful solutions.</p>
        </div>
        <div className="filter-row" aria-label="Technology filters">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              className={techFilter === filter ? "filter-button selected" : "filter-button"}
              onClick={() => setTechFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>
      <div className="technology-grid">
        {visibleTechnologies.map((tech) => (
          <article className="technology-card" key={tech.name}>
            <div className="technology-icon"><StackIcon name={tech.icon} variant={theme} /></div>
            <div><h3>{tech.name}</h3><p>{tech.detail}</p></div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default ToolkitSection;
