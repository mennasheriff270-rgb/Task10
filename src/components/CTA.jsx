import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function CTA() {
  return (
    <section className="cta-section">
      <div className="container">
        <motion.div className="cta-box" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
          <h2>Ready to unlock your data&apos;s potential?</h2>
          <p>Join 2,400+ companies using NovaPulse to drive smarter decisions. Start your free 14-day trial today.</p>
          <div className="cta-actions">
            <button className="btn btn-primary btn-large" onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}>Start Free Trial <ArrowRight size={18} /></button>
            <button className="btn btn-outline btn-large" onClick={() => alert("Opening contact form...")}>Talk to Sales</button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
