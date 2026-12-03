import { Github, Linkedin, Mail, Cpu, Layout, User, GraduationCap, MapPin, Phone } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about" className="section section-white">
      <div className="container reveal">
        <div className="section-header">
          <span className="section-eyebrow">About Me</span>
          <h2 className="section-title">
            Driven by <span>AI, ML &amp; Clean Web Design</span>
          </h2>
        </div>

        <div className="about-grid">
          <div>
            <p className="about-text">{personalInfo.objective}</p>
            <p className="about-text">
              Through internships at <strong>Skill Craft</strong> and{' '}
              <strong>Oasis Infobyte</strong>, along with hands-on projects such as the{' '}
              <strong>Smart Food Waste Agent</strong> (Python Flask) and{' '}
              <strong>Wine Quality Prediction</strong> (Scikit-learn), I combine machine learning
              fundamentals with responsive front-end design to build practical, user-friendly
              applications.
            </p>

            <div className="about-highlights">
              <div className="about-highlight-box about-tone-teal">
                <div className="about-highlight-icon">
                  <Cpu size={20} />
                </div>
                <h3 className="about-highlight-title">AI &amp; Python Focus</h3>
                <p className="about-highlight-desc">
                  Data preprocessing, predictive modeling, and Flask-based intelligent web tools.
                </p>
              </div>
              <div className="about-highlight-box about-tone-ocean">
                <div className="about-highlight-icon">
                  <Layout size={20} />
                </div>
                <h3 className="about-highlight-title">Front-End &amp; Collaboration</h3>
                <p className="about-highlight-desc">
                  Responsive interfaces, structured problem solving, leadership, and presentation.
                </p>
              </div>
            </div>
          </div>

          <aside className="info-card" aria-label="Personal details">
            <div className="info-card-header">
              <h3 className="info-card-title">Profile Snapshot</h3>
              <span className="info-card-badge">Open to Opportunities</span>
            </div>

            <div className="info-list">
              <div className="info-row">
                <span className="info-row-icon">
                  <User size={16} />
                </span>
                <div className="info-row-content">
                  <span className="info-label">Full Name</span>
                  <span className="info-value">{personalInfo.fullName}</span>
                </div>
              </div>
              <div className="info-row">
                <span className="info-row-icon">
                  <GraduationCap size={16} />
                </span>
                <div className="info-row-content">
                  <span className="info-label">Degree</span>
                  <span className="info-value">
                    Bachelor of Computer Science [AIML], CMR University
                  </span>
                </div>
              </div>
              <div className="info-row">
                <span className="info-row-icon">
                  <MapPin size={16} />
                </span>
                <div className="info-row-content">
                  <span className="info-label">Location</span>
                  <span className="info-value">{personalInfo.location}</span>
                </div>
              </div>
              <div className="info-row">
                <span className="info-row-icon">
                  <Mail size={16} />
                </span>
                <div className="info-row-content">
                  <span className="info-label">Email</span>
                  <span className="info-value">
                    <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
                  </span>
                </div>
              </div>
              <div className="info-row">
                <span className="info-row-icon">
                  <Phone size={16} />
                </span>
                <div className="info-row-content">
                  <span className="info-label">Phone</span>
                  <span className="info-value">
                    <a href="tel:+919390672798">{personalInfo.phone}</a>
                  </span>
                </div>
              </div>
            </div>

            <div className="info-card-actions">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline info-action-btn"
              >
                <Github size={15} />
                <span>GitHub</span>
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary info-action-btn"
              >
                <Linkedin size={15} />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="btn btn-outline info-action-btn"
              >
                <Mail size={15} />
                <span>Email</span>
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
