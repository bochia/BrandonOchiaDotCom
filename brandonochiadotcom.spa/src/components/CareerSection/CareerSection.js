import "./CareerSection.css";

const career = [
  { company: "BAM Technologies", location: "Remote", roles: [{ title: "Senior Full-Stack Software Engineer", dates: "April 2025 – Present" }] },
  { company: "US Bank", location: "Minneapolis, MN", roles: [{ title: "Full-Stack Software Engineer", dates: "Dec 2024 – April 2025" }] },
  { company: "VML MAP", location: "Madrid, Spain", roles: [{ title: ".NET / Node.js Backend Developer", dates: "Feb 2022 – Nov 2024" }] },
  { company: "Cybertrol Engineering", location: "Minneapolis, MN", roles: [{ title: "Senior Software Engineer", dates: "Jan 2019 – Feb 2022" }] },
  { company: "Lexx Technologies", startup: true, location: "Melbourne, Australia", roles: [{ title: "Software Development Intern", dates: "Summer 2018" }] },
  { company: "The Toro Company", location: "Minneapolis, MN", roles: [{ title: "Quality Engineering Intern", dates: "Summer 2017" }] },
];

function CareerSection() {
  return (
    <section id="career" className="content-panel section-anchor">
      <div className="section-heading">
        <h2>Career History</h2>
      </div>
      <div className="timeline">
        {career.map((job) => (
          <article className="timeline-item" key={job.company}>
            <div className="timeline-icon" aria-hidden="true">▣</div>
            <div className="timeline-content">
              <h3>
                {job.company}
                {job.startup && (
                  <span className="career-accent">
                    <i className="bi bi-rocket-takeoff" aria-hidden="true" />
                    Startup
                  </span>
                )}
              </h3>
              {job.location && (
                <p className="career-location">
                  <i className="bi bi-geo-alt" aria-hidden="true" />
                  {job.location}
                </p>
              )}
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
  );
}

export default CareerSection;
