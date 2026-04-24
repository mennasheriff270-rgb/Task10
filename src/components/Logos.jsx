import { motion } from 'framer-motion';

const logos = ['Vercel', 'Stripe', 'Shopify', 'Notion', 'Figma', 'Linear'];

export default function Logos() {
  return (
    <section className="logos-section">
      <div className="container">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Trusted by innovative teams worldwide
        </motion.p>
        <motion.div
          className="logos-grid"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.4 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {logos.map((name) => (
            <span key={name}>{name}</span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
