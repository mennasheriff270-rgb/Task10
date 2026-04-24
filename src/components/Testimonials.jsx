import { motion } from 'framer-motion';

const testimonials = [
  { text: "NovaPulse transformed how we look at our data. The AI insights alone saved us 20 hours per week in manual analysis.", author: 'Sarah Chen', role: 'VP of Engineering, TechCorp', initials: 'SC' },
  { text: "The real-time dashboards are incredible. We can now react to market changes in minutes instead of days.", author: 'Marcus Johnson', role: 'Head of Analytics, Growthly', initials: 'MJ' },
  { text: "Best analytics platform we've used. The integrations with our existing stack were seamless and the support team is outstanding.", author: 'Elena Rodriguez', role: 'CTO, DataFlow Inc', initials: 'ER' },
];

export default function Testimonials() {
  return (
    <section className="section" id="testimonials">
      <div className="container">
        <motion.div className="section-header" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <span className="section-label">Testimonials</span>
          <h2 className="section-title">Loved by data-driven teams</h2>
          <p className="section-desc">See what industry leaders are saying about NovaPulse.</p>
        </motion.div>

        <div className="testimonials-grid">
          {testimonials.map((t, i) => (
            <motion.div className="testimonial-card" key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.12 }}>
              <div className="testimonial-stars">★★★★★</div>
              <p className="testimonial-text">"{t.text}"</p>
              <div className="testimonial-author">
                <div className="testimonial-avatar">{t.initials}</div>
                <div className="testimonial-info">
                  <h4>{t.author}</h4>
                  <p>{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
