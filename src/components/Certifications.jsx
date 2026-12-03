import { Award } from 'lucide-react';
import { certifications } from '../data/portfolioData';

export default function Certifications() {
  return (
    <section id="certifications" className="section section-white">
      <div className="container reveal">
        <div className="section-header">
          <span className="section-eyebrow">Credentials</span>
          <h2 className="section-title">
            Verified <span>Certifications</span>
          </h2>
          <p className="section-subtitle">
            Continuous learning credentials across Artificial Intelligence, Python Machine Learning,
            and AI-assisted development.
          </p>
        </div>

        <div className="certs-grid">
          {certifications.map((cert) => (
            <article key={cert.id} className="cert-card">
              <div className="icon-box">
                <Award size={22} />
              </div>
              <span className="cert-issuer">{cert.issuer}</span>
              <h3 className="cert-title">{cert.title}</h3>
              <p className="cert-desc">{cert.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
