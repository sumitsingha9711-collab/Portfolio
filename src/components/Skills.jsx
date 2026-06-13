import React from 'react';
import { motion } from 'framer-motion';

const skillsData = [
  { category: "Frontend Development", skills: ["HTML", "CSS", "JavaScript", "React.js", "Tailwind CSS"] },
  { category: "Databases", skills: ["MySQL", "PostgreSQL"] },
  { category: "AI / ML", skills: ["Generative AI", "LLM Integration", "Data Preprocessing", "Model Evaluation"] },
  { category: "Programming", skills: ["Python", "Java", "C"] },
  { category: "Data Tools & Frameworks", skills: ["FastAPI", "Pandas", "NumPy", "Plotly", "Streamlit"] },
  { category: "Tools", skills: ["Git", "GitHub", "VS Code", "Excel", "Power BI", "Tableau"] },
];

const Skills = () => {
  return (
    <section id="skills" className="section">
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Technical <span className="text-gradient">Skills</span></h2>
        </motion.div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: '2rem' 
        }}>
          {skillsData.map((skillGroup, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass"
              style={{ padding: '2rem' }}
              whileHover={{ y: -5, boxShadow: '0 10px 30px -10px rgba(59, 130, 246, 0.3)' }}
            >
              <h3 style={{ 
                fontSize: '1.25rem', 
                marginBottom: '1.5rem', 
                color: 'var(--text-primary)',
                borderBottom: '1px solid rgba(255,255,255,0.1)',
                paddingBottom: '0.75rem'
              }}>
                {skillGroup.category}
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                {skillGroup.skills.map((skill, sIndex) => (
                  <span 
                    key={sIndex}
                    style={{
                      background: 'rgba(255,255,255,0.05)',
                      padding: '0.5rem 1rem',
                      borderRadius: '8px',
                      fontSize: '0.875rem',
                      color: 'var(--text-secondary)',
                      border: '1px solid rgba(255,255,255,0.05)',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.background = 'rgba(59, 130, 246, 0.1)';
                      e.target.style.color = 'var(--accent-cyan)';
                      e.target.style.borderColor = 'rgba(59, 130, 246, 0.3)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.background = 'rgba(255,255,255,0.05)';
                      e.target.style.color = 'var(--text-secondary)';
                      e.target.style.borderColor = 'rgba(255,255,255,0.05)';
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
