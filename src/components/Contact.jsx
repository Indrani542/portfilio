import { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  Send,
  Copy,
  Check,
  Loader2,
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${personalInfo.email}`;

export default function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    _honey: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setFeedback({ type: 'success', text: `Email: ${personalInfo.email}` });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formState._honey) return;

    setSubmitting(true);
    setFeedback(null);

    try {
      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formState.name.trim(),
          email: formState.email.trim(),
          _replyto: formState.email.trim(),
          _subject:
            formState.subject.trim() ||
            `Portfolio Inquiry from ${formState.name.trim()}`,
          message: formState.message.trim(),
          _template: 'table',
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok || data.success === 'false') {
        throw new Error(data.message || 'Unable to submit form right now.');
      }

      setFeedback({
        type: 'success',
        text: `Message sent successfully to ${personalInfo.email}!`,
      });
      setFormState({
        name: '',
        email: '',
        subject: '',
        message: '',
        _honey: '',
      });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: `${err.message || 'Could not send message.'} You can also email directly at ${personalInfo.email}.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section section-white">
      <div className="container reveal">
        <div className="section-header">
          <span className="section-eyebrow">Contact Me</span>
          <h2 className="section-title">
            Let&apos;s <span>Connect</span>
          </h2>
          <p className="section-subtitle">
            Open to AI/ML, Python, SQL, and Web Development internships, entry-level opportunities,
            and collaborative projects.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-cards">
            <a href={`mailto:${personalInfo.email}`} className="contact-item">
              <span className="icon-box" style={{ marginBottom: 0 }}>
                <Mail size={20} />
              </span>
              <div>
                <span className="contact-item-label">Email</span>
                <span className="contact-item-value">{personalInfo.email}</span>
              </div>
            </a>

            <a href="tel:+919390672798" className="contact-item">
              <span className="icon-box" style={{ marginBottom: 0 }}>
                <Phone size={20} />
              </span>
              <div>
                <span className="contact-item-label">Phone</span>
                <span className="contact-item-value">{personalInfo.phone}</span>
              </div>
            </a>

            <div className="contact-item">
              <span className="icon-box" style={{ marginBottom: 0 }}>
                <MapPin size={20} />
              </span>
              <div>
                <span className="contact-item-label">Location</span>
                <span className="contact-item-value">{personalInfo.location}</span>
              </div>
            </div>

            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-item"
            >
              <span className="icon-box" style={{ marginBottom: 0 }}>
                <Linkedin size={20} />
              </span>
              <div>
                <span className="contact-item-label">LinkedIn</span>
                <span className="contact-item-value">{personalInfo.linkedinLabel}</span>
              </div>
            </a>

            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-item"
            >
              <span className="icon-box" style={{ marginBottom: 0 }}>
                <Github size={20} />
              </span>
              <div>
                <span className="contact-item-label">GitHub</span>
                <span className="contact-item-value">{personalInfo.githubLabel}</span>
              </div>
            </a>
          </div>

          <div className="contact-form-card">
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                name="_honey"
                value={formState._honey}
                onChange={handleChange}
                tabIndex={-1}
                autoComplete="off"
                style={{ display: 'none' }}
                aria-hidden="true"
              />

              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="contact-name">Your Name</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Recruiter or colleague name"
                    className="form-control"
                    value={formState.name}
                    onChange={handleChange}
                    disabled={submitting}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="contact-email">Your Email</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@company.com"
                    className="form-control"
                    value={formState.email}
                    onChange={handleChange}
                    disabled={submitting}
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="contact-subject">Subject</label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  placeholder="Internship / Role / Project Discussion"
                  className="form-control"
                  value={formState.subject}
                  onChange={handleChange}
                  disabled={submitting}
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  placeholder="Write your message here..."
                  className="form-control"
                  value={formState.message}
                  onChange={handleChange}
                  disabled={submitting}
                />
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                <button type="submit" className="btn btn-primary" disabled={submitting}>
                  {submitting ? <Loader2 size={15} className="spin-icon" /> : <Send size={15} />}
                  <span>{submitting ? 'Sending...' : 'Send Message'}</span>
                </button>
                <button type="button" className="btn btn-outline" onClick={handleCopyEmail}>
                  {copied ? <Check size={15} /> : <Copy size={15} />}
                  <span>{copied ? 'Email Copied' : 'Copy Email'}</span>
                </button>
              </div>

              {feedback && (
                <p
                  className={`form-feedback ${feedback.type === 'error' ? 'is-error' : ''}`}
                  role="status"
                >
                  {feedback.text}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
