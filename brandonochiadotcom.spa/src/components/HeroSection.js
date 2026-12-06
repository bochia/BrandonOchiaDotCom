import { useEffect, useRef } from "react";
import Typed from "typed.js";
import "./HeroSection.css";

const heroDescriptors = [
  "Full-Stack Developer",
  "Software Engineer",
  "UW - Madison Graduate",
  "Mechanical Engineering - Bachelor of Science Degree",
  "Fisherman",
  "Gamer",
  "Devoted Cat Dad",
];

function HeroSection({ onNavigate }) {
  const typedTarget = useRef(null);

  useEffect(() => {
    const typed = new Typed(typedTarget.current, {
      strings: heroDescriptors,
      smartBackspace: true,
      typeSpeed: 50,
      backSpeed: 25,
      backDelay: 1200,
      loop: true,
    });

    return () => typed.destroy();
  }, []);

  return (
    <section id="home" className="hero section-anchor">
      <div className="hero-copy">
        <div className="status-line">
          <span className="avatar-mini">BO</span>
          <span className="status-dot" />
          <span className="typed-descriptor" ref={typedTarget} />
        </div>
        <h1 className="gradient-text">Building Robust and Scalable Solutions for Dependable Outcomes</h1>
        <button className="scroll-button" type="button" onClick={() => onNavigate("about")}>
          Scroll down <span aria-hidden="true">↓</span>
        </button>
      </div>
      <div className="hero-photo-wrap">
        <img className="hero-photo" src="/images/olympicsBeachVBallPic.webp" alt="Portrait" />
      </div>
    </section>
  );
}

export default HeroSection;
