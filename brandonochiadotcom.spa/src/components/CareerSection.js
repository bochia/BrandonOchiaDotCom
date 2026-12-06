import "./CareerSection.css";

const career = [
  { company: "BAM Technologies", roles: [{ title: "Senior Full-Stack Software Engineer", dates: "April 2025 – Present" }] },
  { company: "US Bank", roles: [{ title: "Full-Stack Software Engineer", dates: "Dec 2024 – April 2025" }] },
  { company: "VML MAP", roles: [{ title: ".NET / Node.js Backend Developer", dates: "Feb 2022 – Nov 2024" }] },
  { company: "Cybertrol Engineering", roles: [{ title: "Senior Software Engineer", dates: "Jan 2019 – Feb 2022" }] },
  { company: "Lexx Technologies", roles: [{ title: "Software Development Engineer", dates: "Summer 2018" }] },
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
  );
}

export default CareerSection;
