import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone } from 'lucide-react';
import { FaLinkedin, FaGithub } from 'react-icons/fa';

const Contact = () => {
  return (
    <section id="contact" className="section" style={{ paddingBottom: '3rem' }}>
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Get In <span className="text-gradient">Touch</span></h2>
        </motion.div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="glass"
            style={{ 
              padding: '3rem', 
              width: '100%', 
              maxWidth: '800px',
              display: 'flex',
              flexDirection: 'column',
              gap: '2rem',
              alignItems: 'center',
              textAlign: 'center'
            }}
          >
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.125rem', maxWidth: '600px' }}>
              I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>

            <div style={{ 
              display: 'flex', 
              flexWrap: 'wrap', 
              justifyContent: 'center', 
              gap: '2rem',
              marginTop: '1rem'
            }}>
              <a href="mailto:sumit.singha9711@gmail.com" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-primary)', textDecoration: 'none', transition: 'color 0.2s ease' }} onMouseEnter={(e) => e.target.style.color = 'var(--accent-blue)'} onMouseLeave={(e) => e.target.style.color = 'var(--text-primary)'}>
                <Mail size={24} color="var(--accent-cyan)" />
                sumit.singha9711@gmail.com
              </a>
              
              <a href="tel:9711553875" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-primary)', textDecoration: 'none', transition: 'color 0.2s ease' }} onMouseEnter={(e) => e.target.style.color = 'var(--accent-blue)'} onMouseLeave={(e) => e.target.style.color = 'var(--text-primary)'}>
                <Phone size={24} color="var(--accent-cyan)" />
                +91 9711553875
              </a>
            </div>

            <div style={{ display: 'flex', gap: '1.5rem', marginTop: '2rem' }}>
              <motion.a 
                whileHover={{ y: -5, color: 'var(--accent-cyan)' }}
                href="https://www.linkedin.com/in/sumit-singh-0b7456384" 
                target="_blank" 
                rel="noreferrer"
                style={{ color: 'var(--text-secondary)', transition: 'color 0.2s ease' }}
              >
                <FaLinkedin size={32} />
              </motion.a>
              <motion.a 
                whileHover={{ y: -5, color: 'var(--accent-purple)' }}
                href="https://github.com/sumitsingha9711-collab?tab=repositories" 
                target="_blank" 
                rel="noreferrer"
                style={{ color: 'var(--text-secondary)', transition: 'color 0.2s ease' }}
              >
                <FaGithub size={32} />
              </motion.a>
            </div>
            
          </motion.div>
        </div>

        <div style={{ 
          marginTop: '6rem', 
          textAlign: 'center', 
          color: 'var(--text-secondary)',
          borderTop: '1px solid rgba(255,255,255,0.05)',
          paddingTop: '2rem',
          fontSize: '0.875rem'
        }}>
          <p>© {new Date().getFullYear()} Sumit Singh. Designed with React & Framer Motion.</p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
