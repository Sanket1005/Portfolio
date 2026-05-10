import { motion } from 'framer-motion';
import { services } from '../data/portfolio';
import './Services.css';

export default function Services() {
  return (
    <section id="services" className="services section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-tag">What I Do</span>
          <h2 className="section-title">Services that<br /><em>move the needle.</em></h2>
        </motion.div>

        <div className="services-grid">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              className="service-card"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              data-cursor
            >
              <div className="service-icon">{service.icon}</div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-desc">{service.desc}</p>
              <div className="service-cta">
                <span>Learn more</span>
                <span className="service-arrow">→</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Process strip */}
        <motion.div
          className="process-strip"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          {['Discovery', 'Strategy', 'Design', 'Build', 'Launch', 'Support'].map((step, i) => (
            <div key={step} className="process-step">
              <span className="process-num">0{i + 1}</span>
              <span className="process-name">{step}</span>
              {i < 5 && <span className="process-divider">—</span>}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
