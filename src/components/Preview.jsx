import { motion } from 'framer-motion';

export default function Preview() {
  return (
    <section className="preview-section" id="preview">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">Product</span>
          <h2 className="section-title">See your data come alive</h2>
          <p className="section-desc">A powerful, intuitive dashboard that puts all your metrics at your fingertips.</p>
        </motion.div>

        <motion.div
          className="preview-wrapper"
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <img src="/dashboard-preview.png" alt="NovaPulse Dashboard" />
          <div className="preview-glow" />
        </motion.div>
      </div>
    </section>
  );
}
