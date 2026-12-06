import { useState } from "react";
import "./ContactMeSection.css";

function ContactMeSection() {
  const [emailCopied, setEmailCopied] = useState(false);

  const copyEmailAddress = async () => {
    const emailAddress = "brandon.ochia@gmail.com";

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(emailAddress);
      } else {
        const textArea = document.createElement("textarea");
        textArea.value = emailAddress;
        textArea.style.position = "fixed";
        textArea.style.opacity = "0";
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand("copy");
        document.body.removeChild(textArea);
      }

      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      setEmailCopied(false);
    }
  };

  return (
    <section id="contact" className="footer-contact section-anchor">
      <div className="footer-contact-intro">
        <h2 className="gradient-text">Create Together</h2>
        <p>Let's connect and craft something innovative and impactful. Get in touch today!</p>
        <div className="footer-social-icons" role="group" aria-label="Connect">
          <a href="/documents/Resume-BrandonOchia.pdf" target="_blank" rel="noreferrer" aria-label="Resume">
            <i className="bi bi-file-earmark-person-fill" aria-hidden="true" />
          </a>
          <a href="https://github.com/bochia" target="_blank" rel="noreferrer" aria-label="GitHub">
            <i className="bi bi-github" aria-hidden="true" />
          </a>
          <a href="https://linkedin.com/in/brandonochia" target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <i className="bi bi-linkedin" aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className="footer-contact-card">
        <h3 className="gradient-text">Get in touch</h3>
        <p>Prefer email? Reach out directly—let's build something meaningful.</p>
        <button className="contact-button" type="button" onClick={copyEmailAddress} aria-live="polite">
          <i className={emailCopied ? "bi bi-check2" : "bi bi-copy"} aria-hidden="true" />
          <span>{emailCopied ? "Email address copied" : "Copy email address"}</span>
        </button>
      </div>
    </section>
  );
}

export default ContactMeSection;
