import { Calendar, Briefcase } from 'lucide-react';
import { experiences } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="section section-white">
      <div className="container reveal">
        <div className="section-header">
          <span className="section-eyebrow">Work Experience</span>
          <h2 className="section-title">
            Internships &amp; <span>Practical Experience</span>
          </h2>
          <p className="section-subtitle">
            Hands-on industry internships applying Python programming, front-end design, and
            collaborative software development.
          </p>
        </div>

        <div className="experience-grid">
          {experiences.map((exp) => (
            <article key={exp.id} className="exp-card">
              <div className="exp-top">
                <div>
                  <h3 className="exp-company">{exp.company}</h3>
                  <p className="exp-role">
                    <Briefcase
                      size={14}
                      style={{ display: 'inline', verticalAlign: '-2px', marginRight: '6px' }}
                    />
                    {exp.role}
                  </p>
                </div>
                <span className="exp-period">
                  <Calendar size={13} />
                  {exp.period}
                </span>
              </div>

              <p className="exp-summary">{exp.summary}</p>

              <ul className="clean-list">
                {exp.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
