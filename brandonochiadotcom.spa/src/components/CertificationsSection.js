import "./CertificationsSection.css";

const certificates = [
  {
    name: "CompTIA Security+",
    code: "SY0-701",
    validFrom: "November 25, 2025",
    validUntil: "November 25, 2028",
  },
];

function CertificationsSection() {
  return (
    <section id="certifications" className="content-panel certifications-section section-anchor">
      <div className="section-heading">
        <h2>Certifications</h2>
      </div>
      {certificates.length > 0 ? (
        <div className="certificates-grid">
          {certificates.map((certificate) => (
            <article className="certificate-card" key={`${certificate.name}-${certificate.code}`}>
              <div className="certificate-icon" aria-hidden="true">
                <i className="bi bi-award" />
              </div>
              <div>
                <h3>{certificate.name}</h3>
                <p className="certificate-code">Code: {certificate.code}</p>
                <p className="certificate-validity">
                  Valid {certificate.validFrom} – {certificate.validUntil || "No expiration"}
                </p>
                {certificate.credentialUrl && (
                  <a className="certificate-link" href={certificate.credentialUrl} target="_blank" rel="noreferrer">
                    View credential <i className="bi bi-box-arrow-up-right" aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <p className="certificates-empty">Certificate details will be added soon.</p>
      )}
    </section>
  );
}

export default CertificationsSection;
