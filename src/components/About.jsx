import { motion } from 'framer-motion';
import { personal, skills, experience } from '../data/portfolio';
import './About.css';

export default function About() {
  return (
    <section id="about" className="about section">
      <div className="container">
        <div className="about-grid">
          {/* Left column */}
          <motion.div
            className="about-left"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="section-tag">About Me</span>
            <h2 className="section-title">I build things<br /><em>with purpose.</em></h2>

            {personal.bio.map((para, i) => (
              <p key={i} className="about-para">{para}</p>
            ))}

            <div className="tools-section">
              <p className="tools-label">Tools & Technologies</p>
              <div className="tools-list">
                {skills.tools.map(tool => (
                  <span key={tool} className="tool-chip">{tool}</span>
                ))}
              </div>
            </div>

            <div className="about-contact">
              <span className="contact-item">
                <span className="contact-icon">✉</span>
                {personal.email}
              </span>
              <span className="contact-item">
                <span className="contact-icon">◎</span>
                {personal.location}
              </span>
            </div>
          </motion.div>

          {/* Right column */}
          <motion.div
            className="about-right"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            {/* Skills */}
            <div className="skills-block">
              <h3 className="block-title">Design Skills</h3>
              {skills.design.map(skill => (
                <SkillBar key={skill.name} skill={skill} />
              ))}
            </div>

            <div className="skills-block">
              <h3 className="block-title">Dev Skills</h3>
              {skills.development.map(skill => (
                <SkillBar key={skill.name} skill={skill} color="var(--accent-2)" />
              ))}
            </div>

            {/* Experience */}
            <div className="experience-block">
              <h3 className="block-title">Experience</h3>
              {experience.map((exp, i) => (
                <motion.div
                  key={i}
                  className="exp-item"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="exp-line" />
                  <div className="exp-content">
                    <div className="exp-header">
                      <span className="exp-role">{exp.role}</span>
                      <span className="exp-period">{exp.period}</span>
                    </div>
                    <div className="exp-company">
                      {exp.company}
                      <span className="exp-type">{exp.type}</span>
                    </div>
                    <p className="exp-desc">{exp.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function SkillBar({ skill, color = 'var(--accent)' }) {
  return (
    <div className="skill-bar">
      <div className="skill-bar-header">
        <span className="skill-name">{skill.name}</span>
        <span className="skill-level">{skill.level}%</span>
      </div>
      <div className="skill-track">
        <motion.div
          className="skill-fill"
          style={{ background: color }}
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.4, 0, 0.2, 1] }}
        />
      </div>
    </div>
  );
}
