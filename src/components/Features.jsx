import { motion } from 'framer-motion';
import { BarChart3, Shield, Zap, Brain, Globe, Layers } from 'lucide-react';

const features = [
  { icon: <Brain size={22} />, title: 'AI-Powered Insights', desc: 'Machine learning models that automatically surface trends, anomalies, and predictions from your data streams.', span: false },
  { icon: <Zap size={22} />, title: 'Real-Time Processing', desc: 'Sub-50ms query responses with our distributed engine. Process millions of events per second without breaking a sweat.', span: false },
  { icon: <BarChart3 size={22} />, title: 'Advanced Visualizations', desc: 'Beautiful, interactive charts and dashboards with drag-and-drop customization. Over 50 chart types to tell your data story.', span: true },
  { icon: <Shield size={22} />, title: 'Enterprise Security', desc: 'SOC 2 Type II certified. End-to-end encryption, SSO, RBAC, and comprehensive audit logs for full compliance.', span: false },
  { icon: <Globe size={22} />, title: 'Global Edge Network', desc: 'Data processed at the edge across 40+ regions for minimal latency worldwide.', span: false },
  { icon: <Layers size={22} />, title: 'Seamless Integrations', desc: 'Connect with 200+ data sources including Snowflake, BigQuery, PostgreSQL, and every major cloud provider.', span: true },
];

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.5, delay: i * 0.1, ease: 'easeOut' },
  }),
};

export default function Features() {
  return (
    <section className="section" id="features">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">Features</span>
          <h2 className="section-title">Everything you need to master your data</h2>
          <p className="section-desc">Powerful analytics tools designed for modern teams who demand speed, accuracy, and beautiful insights.</p>
        </motion.div>

        <div className="features-grid">
          {features.map((f, i) => (
            <motion.div
              className={`feature-card${f.span ? ' span-2' : ''}`}
              key={i}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <div className="feature-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
