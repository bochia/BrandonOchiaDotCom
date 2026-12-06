import "./AboutMeSection.css";

function AboutMeSection() {
  return (
    <section id="about" className="content-panel section-anchor">
      <div className="section-heading">
        <h2>About Me</h2>
      </div>
      <p className="body-copy">
        Welcome! I'm Brandon Ochia, a full-stack developer with 8 years of experience building software, solving complex problems, and exploring new technologies.
      </p>
      <p className="body-copy">
        My journey in software development has taken me across a variety of industries, giving me the opportunity to work on everything from integrating machines on manufacturing floors, to collecting their data and creating reports, to developing solutions for the marketing industry, to banking applications, and contributing in the defense sector. Each experience has brought its own unique challenges and perspectives, shaping the way I approach software development and problem-solving.
      </p>
      <p className="body-copy">
        While I enjoy working across the full stack, my primary passion lies in backend development, building the systems, services, and infrastructure that power great applications. I'm always looking for opportunities to learn something new, experiment with emerging technologies, and turn ideas into practical, scalable solutions. This website is a reflection of that mindset. It serves as both my professional portfolio and my personal playground—a place to showcase my work, experiment with new technologies and techniques, and explore the unknown.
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
  );
}

export default AboutMeSection;
