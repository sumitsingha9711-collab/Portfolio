import React from 'react';
import { motion } from 'framer-motion';
import { Award } from 'lucide-react';

const certificates = [
  {
    name: "GenAI Powered Data Analytics Job Simulation",
    issuer: "Tata Group (Forage)"
  },
  {
    name: "Introduction to Data Science",
    issuer: "Cisco Networking Academy"
  },
  {
    name: "Data Structures",
    issuer: "CodeChef"
  },
  {
    name: "Claude Code in Action",
    issuer: "Anthropic"
  }
];

const Certificates = () => {
  return (
    <section id="certificates" className="section">
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Licenses & <span className="text-gradient">Certifications</span></h2>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
          {certificates.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="glass"
              style={{ 
                padding: '2rem', 
                display: 'flex', 
                flexDirection: 'column', 
                alignItems: 'center',
                textAlign: 'center',
                gap: '1rem'
              }}
            >
              <div style={{ 
                background: 'rgba(139, 92, 246, 0.1)', 
                padding: '1rem', 
                borderRadius: '50%',
                color: 'var(--accent-purple)'
              }}>
                <Award size={32} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.125rem', color: 'var(--text-primary)', marginBottom: '0.5rem', fontWeight: 600 }}>
                  {cert.name}
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                  {cert.issuer}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;
