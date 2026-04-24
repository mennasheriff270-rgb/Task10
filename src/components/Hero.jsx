import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg" />
      <div className="hero-glow" />
      <div className="container hero-content">
        <motion.div
          className="hero-badge"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <span className="hero-badge-dot" />
          Now in Public Beta — Version 2.0
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
        >
          Transform Data Into
          <br />
          <span className="gradient-text">Actionable Intelligence</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          NovaPulse empowers teams with AI-driven analytics, real-time dashboards,
          and predictive insights — so you can make decisions that matter.
        </motion.p>

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.65 }}
        >
          <button className="btn btn-primary btn-large" onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}>
            Start Free Trial <ArrowRight size={18} />
          </button>
          <button className="btn btn-outline btn-large" onClick={() => document.getElementById('preview')?.scrollIntoView({ behavior: 'smooth' })}>
            <Play size={16} /> Watch Demo
          </button>
        </motion.div>

        <motion.div
          className="hero-stats"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
        >
          {[
            { value: '10M+', label: 'Data points processed daily' },
            { value: '99.9%', label: 'Platform uptime' },
            { value: '2,400+', label: 'Companies trust us' },
            { value: '<50ms', label: 'Query response time' },
          ].map((stat, i) => (
            <div className="hero-stat" key={i}>
              <h3><span className="gradient-text">{stat.value}</span></h3>
              <p>{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
