import { useEffect, useState } from 'react';
import { Github, Linkedin, Mail, Sparkles } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import portraitImg from '../assets/indra-portrait.png';

export default function Hero() {
  const roles = personalInfo.dynamicRoles;
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState(roles[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setDisplayedText(roles[0]);
      return;
    }

    const currentRole = roles[roleIndex];
    let timeoutId;

    if (!isDeleting && displayedText === currentRole) {
      timeoutId = setTimeout(() => setIsDeleting(true), 1800);
    } else if (isDeleting && displayedText === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    } else {
      const nextLength = isDeleting ? displayedText.length - 1 : displayedText.length + 1;
      const delay = isDeleting ? 42 : 75;
      timeoutId = setTimeout(() => {
        setDisplayedText(currentRole.slice(0, nextLength));
      }, delay);
    }

    return () => clearTimeout(timeoutId);
  }, [displayedText, isDeleting, roleIndex, roles]);

  return (
    <section id="home" className="hero">
      <span className="hero-decor-ring-sm" aria-hidden="true" />
      <span className="hero-decor-dot" aria-hidden="true" />

      <div className="container hero-grid">
        <div className="hero-content">
          <div className="hero-pill">
            <Sparkles size={14} />
            <span>{personalInfo.roleBadge}</span>
          </div>

          <h1 className="hero-title">
            Hello, I&apos;m <span>{personalInfo.shortName}</span>
          </h1>

          <h2 className="hero-role" aria-label={roles[roleIndex]}>
            <span className="hero-role-text">{displayedText}</span>
            <span className="typing-cursor" aria-hidden="true">
              |
            </span>
          </h2>

          <p className="hero-description">{personalInfo.heroSummary}</p>

          <div className="hero-cta-group">
            <a href="#about" className="btn btn-outline">
              Learn More
            </a>
            <a href="#contact" className="btn btn-primary">
              Contact Me
            </a>
          </div>

          <div className="hero-socials">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-link"
            >
              <Github size={17} />
              <span>GitHub</span>
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-link"
            >
              <Linkedin size={17} />
              <span>LinkedIn</span>
            </a>
            <a href={`mailto:${personalInfo.email}`} className="hero-social-link">
              <Mail size={17} />
              <span>{personalInfo.email}</span>
            </a>
          </div>
        </div>

        <div className="hero-visual-wrap">
          <div className="hero-portrait-circle">
            <img
              src={portraitImg}
              alt={personalInfo.fullName}
              className="hero-portrait-img"
              width={783}
              height={1024}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
