import { useEffect, useRef, useState } from 'react';
import { BrainCircuit, Layout, Terminal, Database } from 'lucide-react';
import { focusAreas, skillFilterTabs, skillProficiencies } from '../data/portfolioData';

const iconMap = {
  'ai-ml': BrainCircuit,
  'web-frontend': Layout,
  'python-dev': Terminal,
  'data-tools': Database,
};

export default function Skills() {
  const [activeTab, setActiveTab] = useState('all');
  const [animateBars, setAnimateBars] = useState(false);
  const barsContainerRef = useRef(null);

  useEffect(() => {
    const node = barsContainerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimateBars(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setAnimateBars(false);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setAnimateBars(true));
    });
  };

  const filteredSkills =
    activeTab === 'all'
      ? skillProficiencies
      : skillProficiencies.filter((skill) => skill.group === activeTab);

  return (
    <section id="skills" className="section section-soft">
      <div className="container reveal">
        <div className="section-header">
          <span className="section-eyebrow">Capabilities &amp; Skills</span>
          <h2 className="section-title">
            Technical <span>Skills &amp; Proficiency</span>
          </h2>
          <p className="section-subtitle">
            Core competencies developed through B.Tech CSE (AI &amp; ML) coursework, internships,
            and hands-on project implementation. Click a focus card or filter tab to explore.
          </p>
        </div>

        <div className="focus-grid">
          {focusAreas.map((area) => {
            const Icon = iconMap[area.id] || Terminal;
            const isSelected = activeTab === area.filterKey;
            return (
              <button
                key={area.id}
                type="button"
                className={`card focus-card-btn focus-tone-${area.id} ${isSelected ? 'is-selected' : ''}`}
                onClick={() => handleTabChange(isSelected ? 'all' : area.filterKey)}
              >
                <div className="focus-card-body">
                  <div className="icon-box">
                    <Icon size={22} />
                  </div>
                  <h3 className="card-title">{area.title}</h3>
                  <p className="card-desc">{area.description}</p>
                </div>
                <div className="tags-row">
                  {area.tags.map((tag) => (
                    <span key={tag} className="tag-chip">
                      {tag}
                    </span>
                  ))}
                </div>
              </button>
            );
          })}
        </div>

        <div className="skills-showcase" ref={barsContainerRef}>
          <div className="skills-showcase-header">
            <div>
              <h3 className="skills-showcase-title">Skill Proficiency Matrix</h3>
              <p className="skills-showcase-sub">
                Interactive breakdown across AI/ML, Web Development, Data, and Tools
              </p>
            </div>

            <div className="skill-tabs" role="tablist" aria-label="Filter skills by category">
              {skillFilterTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  className={`skill-tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                  onClick={() => handleTabChange(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="skill-bars-grid">
            {filteredSkills.map((skill, idx) => (
              <div key={skill.name} className="skill-bar-card">
                <div className="skill-bar-top">
                  <div>
                    <span className="skill-bar-name">{skill.name}</span>
                    <span className="skill-bar-cat">{skill.category}</span>
                  </div>
                  <span className="skill-bar-percent">{skill.level}%</span>
                </div>

                <div
                  className="skill-progress-track"
                  role="progressbar"
                  aria-valuenow={skill.level}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`${skill.name} proficiency`}
                >
                  <div
                    className="skill-progress-fill"
                    style={{
                      width: animateBars ? `${skill.level}%` : '0%',
                      transitionDelay: `${idx * 55}ms`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
