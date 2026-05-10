import { useState } from 'react';
import { motion } from 'framer-motion';
import { personal } from '../data/portfolio';
import './Contact.css';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', project: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In production: connect to a form service like Formspree or EmailJS
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: '', email: '', project: '', message: '' });
  };

  return (
    <section id="contact" className="contact section">
      <div className="container">
        <div className="contact-grid">
          {/* Left */}
          <motion.div
            className="contact-left"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="section-tag">Contact</span>
            <h2 className="section-title">Got a project<br />in mind? <em>Let's talk.</em></h2>
            <p className="contact-sub">
              Whether you need a bold brand identity, a high-performance website,
              or both — I'd love to hear about it.
            </p>

            <div className="contact-info-list">
              <div className="contact-info-item">
                <span className="ci-label">Email</span>
                <a href={`mailto:${personal.email}`} className="ci-value" data-cursor>
                  {personal.email}
                </a>
              </div>
              <div className="contact-info-item">
                <span className="ci-label">Phone</span>
                <a href={`tel:${personal.phone}`} className="ci-value" data-cursor>
                  {personal.phone}
                </a>
              </div>
              <div className="contact-info-item">
                <span className="ci-label">Location</span>
                <span className="ci-value">{personal.location}</span>
              </div>
            </div>

            <div className="social-links">
              {Object.entries(personal.social).map(([name, url]) => (
                <a key={name} href={url} className="social-link" target="_blank" rel="noreferrer" data-cursor>
                  {name.charAt(0).toUpperCase() + name.slice(1)}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right — form */}
          <motion.div
            className="contact-right"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Your Name</label>
                  <input
                    id="name" name="name" type="text"
                    placeholder="Enter Your Full Name"
                    value={form.name} onChange={handleChange} required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input
                    id="email" name="email" type="email"
                    placeholder="@company.com"
                    value={form.email} onChange={handleChange} required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="project">Project Type</label>
                <select id="project" name="project" value={form.project} onChange={handleChange} required>
                  <option value="" disabled>Select project type…</option>
                  <option value="brand">Brand Identity</option>
                  <option value="web-design">Web Design</option>
                  <option value="web-dev">Web Development</option>
                  <option value="print">Print / Packaging</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="message">Tell me about your project</label>
                <textarea
                  id="message" name="message" rows={5}
                  placeholder="What are you building? What's the timeline? Any specific goals?"
                  value={form.message} onChange={handleChange} required
                />
              </div>

              <button type="submit" className="submit-btn" data-cursor>
                {sent ? '✓ Message Sent!' : 'Send Message →'}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
