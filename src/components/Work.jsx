import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { projects } from '../data/portfolio';
import './Work.css';

const categories = ['All', 'Graphic Design', 'Web Development'];

export default function Work() {
  const [active, setActive] = useState('All');
  const [selected, setSelected] = useState(null);

  const filtered = active === 'All'
    ? projects
    : projects.filter(p => p.category === active);

  return (
    <section id="work" className="work section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-tag">Selected Work</span>
          <h2 className="section-title">Projects that<br /><em>matter.</em></h2>
        </motion.div>

        <motion.div
          className="filter-tabs"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          {categories.map(cat => (
            <button
              key={cat}
              className={`filter-tab${active === cat ? ' active' : ''}`}
              onClick={() => setActive(cat)}
              data-cursor
            >
              {cat}
            </button>
          ))}
        </motion.div>

        <div className="projects-grid">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={i}
                onClick={() => setSelected(project)}
              />
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <Lightbox project={selected} onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}

function ProjectCard({ project, index, onClick }) {
  return (
    <motion.div
      className={`project-card${project.featured ? ' featured' : ''}`}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.5, delay: index * 0.07 }}
      whileHover={{ y: -6 }}
      style={{ '--project-color': project.color }}
    >
      <div className="project-visual" onClick={onClick} data-cursor>
        <div className="project-visual-inner">
          {project.image
            ? <img src={project.image} alt={project.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            : <>
                <span className="project-visual-letter">{project.title.charAt(0)}</span>
                <div className="project-visual-grid" />
              </>
          }
        </div>
        <div className="project-overlay">
          <span className="view-label">🔍 View Image</span>
        </div>
      </div>

      <div className="project-info">
        <div className="project-meta">
          <span className="project-category">{project.category}</span>
          <span className="project-year">{project.year}</span>
        </div>
        <h3 className="project-title">{project.title}</h3>
        <p className="project-desc">{project.description}</p>
        <div className="project-tags">
          {project.tags.map(tag => (
            <span key={tag} className="tag">{tag}</span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function Lightbox({ project, onClose }) {
  return (
    <motion.div
      className="lightbox-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="lightbox-box"
        initial={{ scale: 0.85, opacity: 0, y: 40 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.85, opacity: 0, y: 40 }}
        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
        onClick={e => e.stopPropagation()}
        style={{ '--project-color': project.color }}
      >
        <button className="lightbox-close" onClick={onClose} data-cursor>✕</button>

        <div className="lightbox-image">
          {project.image
            ? <img src={project.image} alt={project.title} />
            : <div className="lightbox-placeholder">
                <span className="lightbox-letter">{project.title.charAt(0)}</span>
                <div className="project-visual-grid" />
              </div>
          }
        </div>
      </motion.div>
    </motion.div>
  );
}