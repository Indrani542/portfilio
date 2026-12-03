import { BrainCircuit, Layout, Terminal, Database } from 'lucide-react';
import { focusAreas, skillCategories } from '../data/portfolioData';

const iconMap = {
  'ai-ml': BrainCircuit,
  'web-frontend': Layout,
  'python-dev': Terminal,
  'data-tools': Database,
};

export default function Skills() {
  return (
    <section id="skills" className="section section-soft">
      <div className="container reveal">
        <div className="section-header">
          <span className="section-eyebrow">Capabilities &amp; Skills</span>
          <h2 className="section-title">
            Technical <span>Skills &amp; Focus Areas</span>
          </h2>
          <p className="section-subtitle">
            Core competencies developed through B.Tech CSE (AI &amp; ML) coursework, internships,
            and hands-on project implementation.
          </p>
        </div>

        <div className="focus-grid">
          {focusAreas.map((area) => {
            const Icon = iconMap[area.id] || Terminal;
            return (
              <article key={area.id} className="card">
                <div className="icon-box">
                  <Icon size={22} />
                </div>
                <h3 className="card-title">{area.title}</h3>
                <p className="card-desc">{area.description}</p>
                <div className="tags-row">
                  {area.tags.map((tag) => (
                    <span key={tag} className="tag-chip">
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>

        <div className="skills-matrix">
          {skillCategories.map((group) => (
            <div key={group.category} className="skill-group-card">
              <h3 className="skill-group-title">{group.category}</h3>
              <div className="skill-pill-list">
                {group.items.map((skill) => (
                  <span key={skill} className="skill-pill">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
