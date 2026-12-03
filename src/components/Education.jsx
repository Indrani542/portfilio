import { GraduationCap, Calendar } from 'lucide-react';
import { education } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="section section-soft">
      <div className="container reveal">
        <div className="section-header">
          <span className="section-eyebrow">Academic Background</span>
          <h2 className="section-title">
            Education &amp; <span>Qualifications</span>
          </h2>
        </div>

        <div className="edu-timeline">
          {education.map((edu) => (
            <article key={edu.id} className="edu-card">
              <div className="icon-box">
                <GraduationCap size={22} />
              </div>
              <div className="edu-period">
                <Calendar size={14} />
                <span>{edu.period}</span>
              </div>
              <h3 className="edu-degree">{edu.degree}</h3>
              <p className="edu-institution">{edu.institution}</p>
              <span className="edu-status">{edu.status}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
