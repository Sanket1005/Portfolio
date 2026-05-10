import { motion } from 'framer-motion';
import { personal } from '../data/portfolio';
import './Hero.css';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.4, 0, 0.2, 1] },
});

export default function Hero() {
  return (
    <section id="hero" className="hero">
      {/* Background grid */}
      <div className="hero-grid" aria-hidden="true" />

      {/* Floating accent blobs */}
      <div className="blob blob-1" aria-hidden="true" />
      <div className="blob blob-2" aria-hidden="true" />

      <div className="hero-inner">
        <motion.div className="hero-badge" {...fadeUp(0.3)}>
          <span className="badge-dot" />
          {personal.availability}
        </motion.div>

        <motion.h1 className="hero-title" {...fadeUp(0.5)}>
          <motion.h1 className="hero-title" {...fadeUp(0.5)}>
            <span className="title-line">Design that <em className="title-accent">speaks.</em></span>
            <span className="title-line">Code that <em className="title-accent">performs.</em></span>
          </motion.h1>
        </motion.h1>

        <motion.p className="hero-sub" {...fadeUp(0.7)}>
          {personal.tagline}
        </motion.p>

        <motion.div className="hero-actions" {...fadeUp(0.9)}>
          <button
            className="btn-primary"
            onClick={() => document.querySelector('#work').scrollIntoView({ behavior: 'smooth' })}
            data-cursor
          >
            See My Work
            <span className="btn-arrow">↓</span>
          </button>
          <a href={`mailto:${personal.email}`} className="btn-ghost" data-cursor>
            Let's Talk
          </a>
        </motion.div>

        <motion.div className="hero-stats" {...fadeUp(1.1)}>
          {[
            { val: '3+', label: 'Years exp.' },
            { val: '60+', label: 'Projects' },
            { val: '30+', label: 'Clients' },
            { val: '100%', label: 'Satisfaction' },
          ].map(({ val, label }) => (
            <div key={label} className="stat">
              <span className="stat-val">{val}</span>
              <span className="stat-label">{label}</span>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div
        className="scroll-hint"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <span className="scroll-line" />
        <span className="scroll-text">scroll</span>
      </motion.div>
    </section>
  );
}
