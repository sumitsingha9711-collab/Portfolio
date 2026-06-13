import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="section" style={{ position: 'relative' }}>
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">About <span className="text-gradient">Me</span></h2>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem' }}>
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass" 
            style={{ padding: '2.5rem' }}
          >
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: 'var(--text-primary)' }}>My Journey</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
              I am an analytical and solution-oriented Data Science undergraduate with applied experience in AI/ML concepts, database systems, and end-to-end project development.
            </p>
            <p style={{ color: 'var(--text-secondary)' }}>
              My core focus lies in engineering data-backed, scalable solutions that drive efficiency, automation, and measurable value. Whether it's building interactive analytics dashboards or architecting AI-powered creator workflows, I thrive on turning complex problems into elegant software.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="glass" 
            style={{ padding: '2.5rem' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
              <div style={{ background: 'var(--gradient-primary)', padding: '0.75rem', borderRadius: '12px' }}>
                <BookOpen size={24} color="white" />
              </div>
              <h3 style={{ fontSize: '1.5rem', color: 'var(--text-primary)' }}>Education</h3>
            </div>
            
            <div style={{ position: 'relative', paddingLeft: '1.5rem', borderLeft: '2px solid rgba(255,255,255,0.1)' }}>
              <div style={{ 
                position: 'absolute', 
                left: '-6px', 
                top: '6px', 
                width: '10px', 
                height: '10px', 
                borderRadius: '50%', 
                background: 'var(--accent-cyan)' 
              }}></div>
              <h4 style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                B.Tech in Data Science
              </h4>
              <h5 style={{ color: 'var(--accent-purple)', fontSize: '1rem', margin: '0.25rem 0' }}>
                Dr. A.P.J. Abdul Kalam Technical University (AKTU)
              </h5>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Ghaziabad • 10/2023 – Present</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
