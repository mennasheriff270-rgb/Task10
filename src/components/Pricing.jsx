import { motion } from 'framer-motion';
import { Check, ArrowRight } from 'lucide-react';

const plans = [
  {
    name: 'Starter', price: '$29', period: '/mo', desc: 'Perfect for small teams getting started.',
    features: ['Up to 5 team members', '10K events/day', '7-day data retention', 'Basic dashboards', 'Email support'],
    featured: false,
  },
  {
    name: 'Pro', price: '$99', period: '/mo', desc: 'For growing teams that need more power.',
    badge: 'Most Popular',
    features: ['Unlimited team members', '1M events/day', '90-day data retention', 'Advanced AI insights', 'Custom dashboards', 'Priority support', 'API access'],
    featured: true,
  },
  {
    name: 'Enterprise', price: 'Custom', period: '', desc: 'For organizations with advanced needs.',
    features: ['Everything in Pro', 'Unlimited events', 'Unlimited retention', 'SSO & RBAC', 'Dedicated account manager', 'SLA guarantee', 'On-premise option'],
    featured: false,
  },
];

export default function Pricing() {
  return (
    <section className="section" id="pricing">
      <div className="container">
        <motion.div className="section-header" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <span className="section-label">Pricing</span>
          <h2 className="section-title">Simple, transparent pricing</h2>
          <p className="section-desc">Start free, scale as you grow. No hidden fees, no surprises.</p>
        </motion.div>

        <div className="pricing-grid">
          {plans.map((plan, i) => (
            <motion.div className={`pricing-card${plan.featured ? ' featured' : ''}`} key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.12 }}>
              {plan.badge && <span className="pricing-badge">{plan.badge}</span>}
              <h3>{plan.name}</h3>
              <div className="price">{plan.price}<span>{plan.period}</span></div>
              <p className="price-desc">{plan.desc}</p>
              <ul className="pricing-features">
                {plan.features.map((f, j) => (
                  <li key={j}><Check size={16} className="check" /> {f}</li>
                ))}
              </ul>
              <button 
                className={`btn ${plan.featured ? 'btn-primary' : 'btn-outline'} btn-large`}
                onClick={() => alert(plan.name === 'Enterprise' ? 'Opening contact form...' : `Redirecting to checkout for ${plan.name} plan...`)}
              >
                {plan.name === 'Enterprise' ? 'Contact Sales' : 'Get Started'} <ArrowRight size={16} />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
