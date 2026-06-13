import React from 'react';
import { motion } from 'framer-motion';
import { Download, ChevronRight } from 'lucide-react';
import profilePic from '../assets/profile.jpg';

const Hero = () => {
  return (
    <section id="home" className="section" style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      position: 'relative',
      paddingTop: '100px'
    }}>
      {/* Background glowing effects */}
      <div style={{
        position: 'absolute',
        top: '20%',
        left: '10%',
        width: '300px',
        height: '300px',
        background: 'rgba(59, 130, 246, 0.3)',
        filter: 'blur(100px)',
        borderRadius: '50%',
        zIndex: -1
      }}></div>
      <div style={{
        position: 'absolute',
        bottom: '20%',
        right: '10%',
        width: '350px',
        height: '350px',
        background: 'rgba(139, 92, 246, 0.25)',
        filter: 'blur(120px)',
        borderRadius: '50%',
        zIndex: -1
      }}></div>

      <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 style={{ color: 'var(--accent-cyan)', fontSize: '1.25rem', fontWeight: 600, letterSpacing: '2px', marginBottom: '1rem', textTransform: 'uppercase' }}>
            Data Science Undergraduate
          </h2>
          <h1 style={{ fontSize: '4rem', fontWeight: 700, lineHeight: 1.1, marginBottom: '1.5rem' }}>
            Hi, I'm <br />
            <span className="text-gradient">Sumit Singh</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.125rem', marginBottom: '2.5rem', maxWidth: '500px' }}>
            Analytical and solution-oriented developer focusing on engineering data-backed, scalable AI/ML solutions that drive efficiency, automation, and measurable value.
          </p>

          <div style={{ display: 'flex', gap: '1rem' }}>
            <a href="#projects" className="btn btn-primary">
              View Work <ChevronRight size={20} />
            </a>
            <a href="#" className="btn btn-secondary">
              <Download size={20} /> Resume
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{ display: 'flex', justifyContent: 'center' }}
          className="animate-float"
        >
          {/* Profile Picture Placeholder */}
          <div className="glass" style={{
            width: '400px',
            height: '500px',
            borderRadius: '24px',
            position: 'relative',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <img src={profilePic} alt="Sumit Singh" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
