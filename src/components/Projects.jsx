import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Play } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const projectsData = [
  {
    title: "AI Creator OS (ContentPilot)",
    description: "Built an AI-powered creator automation platform for content generation, optimization, and distribution workflows. Designed scalable modular system for future analytics, scheduling and multi-platform integrations.",
    highlights: [
      "Implemented video upload pipeline, AI metadata generation, social post creation and hook analysis modules.",
      "Integrated Telegram and Discord publishing automation using APIs and webhook systems.",
      "Developed full-stack architecture using React frontend and FastAPI backend with REST APIs.",
      "Applied prompt engineering and LLM workflows for creator productivity automation.",
      "Proposed AI video intelligence workflow integrating speech-to-text, content analysis, hook generation, and automated publishing."
    ],
    tech: ["FastAPI", "React.js", "Tailwind CSS", "Python", "Groq API", "Llama-3.3-70B", "Telegram API", "Discord Webhooks"],
    github: "https://github.com/sumitsingha9711-collab/contentpilot", // User needs to add link
    demo: "#",   // User needs to add link
    hasVideo: true,
    videoSrc: "/Content_demo.mp4", // Uncomment and use for local video (place file in public folder)
    // videoUrl: "https://www.youtube.com/embed/YOUR_VIDEO_ID", // Uncomment and use for YouTube embeds
    // imageSrc: "/project-screenshot.png", // Use for standard images
  },
  {
    description: "Built an interactive analytics dashboard to analyze 5,000+ e-commerce sales records and track key business KPIs.",
    title: "E-Commerce Business Analytics Dashboard (InsightCart)",
    highlights: [
      "Developed data cleaning, transformation, and customer segmentation pipelines using Pandas and SQL.",
      "Created dynamic Plotly visualizations for sales performance, profitability, and customer behavior analysis.",
      "Automated business insight generation and report creation to support data-driven decision-making."
    ],
    tech: ["Python", "Pandas", "SQL", "Streamlit", "Plotly"],
    github: "https://github.com/sumitsingha9711-collab/Employee-Management-system", // User needs to add link
    demo: "#",   // User needs to add link
    hasVideo: false
  }
];

const Projects = () => {
  return (
    <section id="projects" className="section" style={{ position: 'relative' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Featured <span className="text-gradient">Projects</span></h2>
        </motion.div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem' }}>
          {projectsData.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7 }}
              className="glass"
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '3rem',
                padding: '3rem',
                alignItems: 'center'
              }}
            >
              {/* Media Section - Alternates sides based on index */}
              <div style={{ order: index % 2 === 0 ? 1 : 2 }}>
                <div style={{
                  width: '100%',
                  aspectRatio: '16/9',
                  background: 'rgba(0,0,0,0.3)',
                  borderRadius: '16px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '1px dashed rgba(255,255,255,0.2)',
                  position: 'relative',
                  overflow: 'hidden'
                }}>
                  {project.videoSrc ? (
                    <video
                      src={project.videoSrc}
                      autoPlay
                      loop
                      muted
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  ) : project.videoUrl ? (
                    <iframe
                      width="100%"
                      height="100%"
                      src={project.videoUrl}
                      title={`${project.title} Demo`}
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      style={{ width: '100%', height: '100%', border: 'none' }}
                    ></iframe>
                  ) : project.hasVideo ? (
                    <>
                      <Play size={48} color="rgba(255,255,255,0.3)" />
                      <p style={{ color: 'rgba(255,255,255,0.5)', marginTop: '1rem', fontSize: '0.875rem' }}>
                        [Add Demo Video Here]
                      </p>
                    </>
                  ) : project.imageSrc ? (
                    <img
                      src={project.imageSrc}
                      alt={project.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  ) : (
                    <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.875rem' }}>
                      [Add Screenshot Here]
                    </p>
                  )}
                </div>
              </div>

              {/* Content Section */}
              <div style={{ order: index % 2 === 0 ? 2 : 1 }}>
                <h3 style={{ fontSize: '2rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>
                  {project.title.split(' (')[0]}
                  {project.title.includes('(') && (
                    <span style={{ color: 'var(--accent-purple)', fontSize: '1.5rem', display: 'block' }}>
                      ({project.title.split('(')[1]}
                    </span>
                  )}
                </h3>

                <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '1.125rem' }}>
                  {project.description}
                </p>

                <ul style={{
                  color: 'var(--text-secondary)',
                  marginBottom: '2rem',
                  paddingLeft: '1.25rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.5rem'
                }}>
                  {project.highlights.map((highlight, i) => (
                    <li key={i}>{highlight}</li>
                  ))}
                </ul>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2rem' }}>
                  {project.tech.map((t, i) => (
                    <span key={i} style={{
                      color: 'var(--accent-cyan)',
                      fontSize: '0.875rem',
                      background: 'rgba(6, 182, 212, 0.1)',
                      padding: '0.25rem 0.75rem',
                      borderRadius: '99px'
                    }}>
                      {t}
                    </span>
                  ))}
                </div>

                <div style={{ display: 'flex', gap: '1rem' }}>
                  <a href={project.github} target="_blank" rel="noreferrer" className="btn btn-secondary">
                    <FaGithub size={20} /> Code
                  </a>
                  <a href={project.demo} target="_blank" rel="noreferrer" className="btn btn-primary">
                    <ExternalLink size={20} /> Live Demo
                  </a>
                </div>
              </div>

            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
