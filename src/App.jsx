import React, { useState, useEffect } from 'react';
import AIAssistant from './components/ai-assistant/AIAssistant';
import { motion } from 'framer-motion';

// Reusable motion configuration to keep it butter smooth
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      const sections = ['projects', 'skills', 'experience', 'education'];
      let current = '';
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element && window.scrollY >= element.offsetTop - 300) {
          current = section;
        }
      }
      setActiveSection(current);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-background dark" data-mode="connect">
      {/* Highly Interactive Header */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ease-out border-b ${
        isScrolled 
          ? 'py-4 bg-[#050505]/80 backdrop-blur-xl border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.5)]' 
          : 'py-8 bg-transparent border-transparent'
      }`}>
        <div className="flex justify-between items-center w-full px-8 lg:px-12 max-w-screen-2xl mx-auto">
          
          <motion.a 
            href="#"
            initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}
            className="text-2xl md:text-3xl font-black tracking-widest text-white uppercase font-['Plus_Jakarta_Sans'] cursor-pointer group flex items-center"
          >
            ASHWIN<span className="text-primary font-light">HARISH</span>
            <span className="w-2 h-2 rounded-full bg-primary ml-2 group-hover:scale-150 group-hover:shadow-[0_0_10px_rgba(0,209,255,0.8)] transition-all duration-300"></span>
          </motion.a>
          
          <motion.div 
            initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:flex items-center gap-12"
          >
            {['projects', 'skills', 'experience', 'education'].map((id) => (
              <a 
                key={id} 
                href={`#${id}`}
                className={`relative py-2 text-sm font-bold tracking-[0.15em] uppercase transition-colors duration-300 group
                  ${activeSection === id ? 'text-primary' : 'text-neutral-400 hover:text-primary'}`}
              >
                {id}
                <span className={`absolute bottom-0 left-0 w-full h-[2px] bg-primary origin-left transition-transform duration-300 ease-out
                  ${activeSection === id ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}
                ></span>
              </a>
            ))}
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.1 }}
            className="flex items-center gap-4 md:gap-6"
          >
            <a href="/Ashwin_Resume_v5.pdf" download="Ashwin_Resume.pdf" className="hidden md:inline-flex items-center justify-center px-6 py-2.5 rounded-sm text-[11px] tracking-widest font-bold bg-transparent text-white border border-white/20 transition-all duration-300 ease-out hover:scale-105 hover:border-primary hover:text-primary hover:shadow-[0_0_15px_rgba(0,209,255,0.2)] active:scale-95 uppercase">
              Resume
            </a>
            <button onClick={() => window.location.href="mailto:ashwinharish03@gmail.com?subject=Hiring%20Inquiry"} className="px-6 py-2.5 rounded-sm text-[11px] tracking-widest font-black bg-primary text-on-primary border border-primary transition-all duration-300 ease-out hover:scale-105 hover:shadow-[0_0_20px_rgba(0,209,255,0.4)] hover:bg-transparent hover:text-primary active:scale-95 uppercase">
              Hire Me
            </button>
            <div className="flex items-center gap-3">
              <a href="https://github.com/ash29032006" target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-[#00e5ff] transition-all duration-300 ease-out hover:scale-105">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12C2 16.418 4.865 20.166 8.839 21.49C9.339 21.582 9.52 21.272 9.52 21.009C9.52 20.772 9.511 19.957 9.506 18.91C6.726 19.513 6.139 17.755 6.139 17.755C5.684 16.6 5.029 16.29 5.029 16.29C4.123 15.671 5.097 15.684 5.097 15.684C6.098 15.754 6.625 16.713 6.625 16.713C7.514 18.236 8.956 17.796 9.54 17.54C9.63 16.874 9.9 16.434 10.198 16.183C7.98 15.931 5.649 15.074 5.649 11.266C5.649 10.18 6.036 9.292 6.666 8.599C6.564 8.347 6.224 7.338 6.763 5.968C6.763 5.968 7.593 5.702 9.497 6.991C10.286 6.771 11.144 6.66 12 6.656C12.855 6.66 13.712 6.771 14.502 6.991C16.406 5.702 17.235 5.968 17.235 5.968C17.776 7.338 17.436 8.347 17.334 8.599C17.965 9.292 18.35 10.18 18.35 11.266C18.35 15.085 16.016 15.928 13.791 16.174C14.164 16.495 14.498 17.132 14.498 18.118C14.498 19.529 14.485 20.669 14.485 21.009C14.485 21.275 14.664 21.587 15.171 21.488C19.141 20.163 22 16.416 22 12C22 6.477 17.523 2 12 2Z"/>
                </svg>
              </a>
              <a href="https://www.linkedin.com/in/ashwin-harish-a628a72b2/" target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-[#00e5ff] transition-all duration-300 ease-out hover:scale-105">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20.447 20.452H16.89V14.881C16.89 13.553 16.864 11.843 15.042 11.843C13.193 11.843 12.909 13.287 12.909 14.786V20.452H9.352V9H12.771V10.565H12.819C13.295 9.663 14.461 8.712 16.19 8.712C19.794 8.712 20.447 11.084 20.447 14.168V20.452ZM5.337 7.433C4.195 7.433 3.273 6.509 3.273 5.37C3.273 4.231 4.195 3.307 5.337 3.307C6.475 3.307 7.4 4.231 7.4 5.37C7.4 6.509 6.474 7.433 5.337 7.433ZM7.118 20.452H3.555V9H7.118V20.452ZM22.225 0H1.771C0.792 0 0 0.774 0 1.729V22.271C0 23.227 0.792 24 1.771 24H22.222C23.2 24 24 23.227 24 22.271V1.729C24 0.774 23.2 0 22.225 0Z" />
                </svg>
              </a>
            </div>
          </motion.div>

        </div>
      </nav>

      <main>
        {/* HERO SECTION — Balanced Split Layout */}
        <section className="relative min-h-screen flex items-center overflow-hidden pt-28 pb-16" id="home">
          {/* Background glow */}
          <div className="absolute inset-0 solar-glow -z-10 transition-opacity duration-1000 ease-in-out hover:opacity-80"></div>
          
          {/* Inner grid: text left, character right */}
          <div className="w-full max-w-screen-2xl mx-auto px-8 lg:px-12 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-center">
            
            {/* LEFT: Text Content */}
            <motion.div 
              initial="hidden" animate="visible" variants={staggerContainer}
              className="z-10 text-left order-2 md:order-1"
            >
              <motion.h1 variants={fadeUp} className="text-5xl lg:text-7xl font-extrabold tracking-tight mb-6 leading-none text-white">
                ASHWIN HARISH: <br/>
                <span className="text-primary text-glow drop-shadow-[0_0_25px_rgba(0,209,255,0.8)] transition-all duration-500 hover:drop-shadow-[0_0_40px_rgba(0,209,255,1)]">BUILDING THE FUTURE OF COGNITION.</span>
              </motion.h1>
              <motion.p variants={fadeUp} className="text-lg md:text-xl text-on-surface-variant font-medium mb-12 max-w-xl leading-relaxed">
                AI/ML Engineer with production experience in RAG, LLMs, Computer Vision &amp; full-stack AI systems. IBM Certified RAG/LLM Architect &amp; 4× Hackathon Winner.
              </motion.p>
              <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-start gap-6">
                <a href="#projects" className="inline-flex items-center justify-center w-full sm:w-auto px-10 py-4 bg-primary text-on-primary font-extrabold uppercase tracking-widest text-sm transition-all duration-300 ease-out shadow-[0_0_15px_rgba(0,209,255,0.2)] hover:scale-105 hover:shadow-[0_0_30px_rgba(0,209,255,0.6)] active:scale-95">
                  View Projects
                </a>
                <a href="/Ashwin_CV.pdf" download="Ashwin_CV.pdf" className="w-full sm:w-auto px-10 py-4 border border-outline-variant text-white font-extrabold uppercase tracking-widest text-sm transition-all duration-300 ease-out hover:scale-105 hover:bg-white/5 hover:border-primary/50 hover:shadow-[0_0_20px_rgba(0,209,255,0.3)] hover:text-primary active:scale-95 flex items-center justify-center gap-2">
                  Download CV 
                </a>
              </motion.div>
            </motion.div>

            {/* RIGHT: 3D Character — slightly lower than text center for natural balance */}
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.5, delay: 0.5 }}
              className="relative z-10 order-1 md:order-2 h-[400px] md:h-[600px] translate-y-8 md:translate-y-12 translate-x-4 md:translate-x-8"
            >
              {/* Subtle radial cyan glow behind character */}
              <div className="absolute top-[60%] left-[55%] -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] rounded-full pointer-events-none -z-10"
                style={{
                  background: 'radial-gradient(circle, rgba(0, 229, 255, 0.15) 0%, rgba(0, 100, 255, 0.05) 50%, transparent 70%)',
                  filter: 'blur(50px)',
                }}
              ></div>
              <AIAssistant />
            </motion.div>
          </div>
        </section>

        {/* SELECTED WORKS */}
        <section className="py-32 px-6 bg-surface-container-lowest" id="projects">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer} className="max-w-screen-2xl mx-auto">
            <motion.div variants={fadeUp} className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <span className="text-primary font-bold tracking-[0.2em] uppercase text-xs mb-4 block">Portfolio</span>
                <h2 className="text-4xl md:text-6xl font-extrabold tracking-tighter text-white">SELECTED WORKS</h2>
              </div>
              <p className="text-on-surface-variant max-w-md">Pushing the boundaries of what's possible with neural architectures and predictive intelligence.</p>
            </motion.div>
            
            {/* Horizontal Scroll Grid — 3 visible, scroll for more */}
            <div className="overflow-x-auto pb-4 projects-scroll">
            <div className="grid grid-flow-col auto-cols-[calc(33.333%-1.4rem)] gap-8" style={{ gridTemplateRows: '1fr' }}>
              
              {/* Project 1 — VERTEX */}
              <motion.div variants={fadeUp} whileHover={{ y: -15, scale: 1.02 }} transition={{ type: "spring", stiffness: 300, damping: 20 }} className="group relative glass-card p-1 overflow-hidden transition-shadow duration-500 hover:shadow-[0_20px_40px_rgba(0,209,255,0.15)] rounded-lg">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative bg-surface p-8 h-full flex flex-col rounded-lg">
                  <div className="mb-4 flex items-center gap-2">
                    <span className="px-3 py-1 text-[10px] font-black uppercase tracking-wider bg-yellow-500/20 text-yellow-400 border border-yellow-500/40 rounded-full flex items-center gap-1"><span className="material-symbols-outlined text-xs">emoji_events</span> 1st Place — CIDECODE 2026</span>
                  </div>
                  <div className="mb-8 overflow-hidden rounded-lg aspect-video bg-surface-container-high border border-white/5 group-hover:border-primary/30 transition-colors duration-500">
                    <img className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 opacity-60 group-hover:opacity-100" src="/vertex.png" alt="VERTEX OSINT Intelligence" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-primary transition-colors duration-300">VERTEX — KAVACH</h3>
                  <p className="text-on-surface-variant text-sm mb-6 flex-grow">SOCMINT/OSINT suspect-profiling engine that turns a single identifier into a consolidated, legally defensible digital profile. Deterministic weighted scoring for identity correlation, auditable by design. LLMs scoped to entity extraction and explanation. Built on FastAPI with graph-based Next.js frontend, designed around BSA 2023 / BNSS 2023 evidentiary standards.</p>
                  <div className="flex flex-wrap gap-2 mb-8">
                    <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider bg-surface-container-highest text-primary border border-transparent group-hover:border-primary/30 transition-colors">OSINT</span>
                    <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider bg-surface-container-highest text-primary border border-transparent group-hover:border-primary/30 transition-colors">FastAPI</span>
                    <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider bg-surface-container-highest text-primary border border-transparent group-hover:border-primary/30 transition-colors">Next.js</span>
                    <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider bg-surface-container-highest text-primary border border-transparent group-hover:border-primary/30 transition-colors">sigma.js</span>
                  </div>
                  <a href="https://github.com/pestechnology/KAVACH" target="_blank" rel="noopener noreferrer" className="flex items-center text-primary font-bold text-xs tracking-widest uppercase cursor-pointer group/link">
                    Exploration <span className="material-symbols-outlined ml-2 transform group-hover/link:translate-x-3 transition-transform duration-300 ease-out">arrow_forward</span>
                  </a>
                </div>
              </motion.div>

              {/* Project 2 — AutoPhysML */}
              <motion.div variants={fadeUp} whileHover={{ y: -15, scale: 1.02 }} transition={{ type: "spring", stiffness: 300, damping: 20 }} className="group relative glass-card p-1 overflow-hidden transition-shadow duration-500 hover:shadow-[0_20px_40px_rgba(0,209,255,0.15)] rounded-lg">
                <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative bg-surface p-8 h-full flex flex-col rounded-lg">
                  <div className="mb-8 overflow-hidden rounded-lg aspect-video bg-surface-container-high border border-white/5 group-hover:border-secondary/30 transition-colors duration-500">
                    <img className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 opacity-60 group-hover:opacity-100" src="/autophysml.png" alt="AutoPhysML RAG Pipeline" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-secondary transition-colors duration-300">AutoPhysML</h3>
                  <p className="text-on-surface-variant text-sm mb-6 flex-grow">Physics-aware feature engineering for industrial IoT. Built the context-generation module using LLM-driven prompt engineering to enrich extracted markdown with physics formulae as structured JSON. Full RAG subsystem — chunking, metadata extraction, rich-context embeddings, PostgreSQL + pgvector, semantic retrieval, LLM gating & reranking. 97.5% correct formula retrieval (195/200).</p>
                  <div className="flex flex-wrap gap-2 mb-8">
                    <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider bg-surface-container-highest text-secondary border border-transparent group-hover:border-secondary/30 transition-colors">RAG</span>
                    <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider bg-surface-container-highest text-secondary border border-transparent group-hover:border-secondary/30 transition-colors">pgvector</span>
                    <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider bg-surface-container-highest text-secondary border border-transparent group-hover:border-secondary/30 transition-colors">LLM</span>
                    <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider bg-surface-container-highest text-secondary border border-transparent group-hover:border-secondary/30 transition-colors">PostgreSQL</span>
                  </div>
                  <a href="https://github.com/ash29032006/physics-formula-rag" target="_blank" rel="noopener noreferrer" className="flex items-center text-secondary font-bold text-xs tracking-widest uppercase cursor-pointer group/link">
                    Exploration <span className="material-symbols-outlined ml-2 transform group-hover/link:translate-x-3 transition-transform duration-300 ease-out">arrow_forward</span>
                  </a>
                </div>
              </motion.div>

              {/* Project 3 — RAKSHAK */}
              <motion.div variants={fadeUp} whileHover={{ y: -15, scale: 1.02 }} transition={{ type: "spring", stiffness: 300, damping: 20 }} className="group relative glass-card p-1 overflow-hidden transition-shadow duration-500 hover:shadow-[0_20px_40px_rgba(0,209,255,0.15)] rounded-lg">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative bg-surface p-8 h-full flex flex-col rounded-lg">
                  <div className="mb-4 flex items-center gap-2">
                    <span className="px-3 py-1 text-[10px] font-black uppercase tracking-wider bg-yellow-500/20 text-yellow-400 border border-yellow-500/40 rounded-full flex items-center gap-1"><span className="material-symbols-outlined text-xs">emoji_events</span> 1st Place — Vichaar Ideathon 2026</span>
                  </div>
                  <div className="mb-8 overflow-hidden rounded-lg aspect-video bg-surface-container-high border border-white/5 group-hover:border-primary/30 transition-colors duration-500 flex items-center justify-center">
                    <span className="material-symbols-outlined text-6xl text-primary/30 group-hover:text-primary/60 transition-colors duration-500">shield_with_heart</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-primary transition-colors duration-300">RAKSHAK</h3>
                  <p className="text-on-surface-variant text-sm mb-6 flex-grow">AI women's safety application with silent distress detection — zero visible phone activity. Multi-modal detection engine combining voice keyword spotting, 21-keypoint gesture tracking, and 60 Hz accelerometer fusion. Automated GPS SMS alerts. Won 1st Place among 80+ teams.</p>
                  <div className="flex flex-wrap gap-2 mb-8">
                    <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider bg-surface-container-highest text-primary border border-transparent group-hover:border-primary/30 transition-colors">React Native</span>
                    <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider bg-surface-container-highest text-primary border border-transparent group-hover:border-primary/30 transition-colors">MediaPipe</span>
                    <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider bg-surface-container-highest text-primary border border-transparent group-hover:border-primary/30 transition-colors">FastAPI</span>
                    <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider bg-surface-container-highest text-primary border border-transparent group-hover:border-primary/30 transition-colors">MongoDB</span>
                  </div>
                </div>
              </motion.div>

              {/* Project 4 — KisanVision */}
              <motion.div variants={fadeUp} whileHover={{ y: -15, scale: 1.02 }} transition={{ type: "spring", stiffness: 300, damping: 20 }} className="group relative glass-card p-1 overflow-hidden transition-shadow duration-500 hover:shadow-[0_20px_40px_rgba(0,209,255,0.15)] rounded-lg">
                <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative bg-surface p-8 h-full flex flex-col rounded-lg">
                  <div className="mb-8 overflow-hidden rounded-lg aspect-video bg-surface-container-high border border-white/5 group-hover:border-secondary/30 transition-colors duration-500 flex items-center justify-center">
                    <span className="material-symbols-outlined text-6xl text-secondary/30 group-hover:text-secondary/60 transition-colors duration-500">eco</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-secondary transition-colors duration-300">KisanVision</h3>
                  <p className="text-on-surface-variant text-sm mb-6 flex-grow">Crop disease diagnostic platform achieving 99.5% accuracy across 38 plant disease categories on a 54,000+ image dataset. Trained EfficientNet-B0 CNN with Grad-CAM interpretability for transparent AI-driven agricultural diagnostics.</p>
                  <div className="flex flex-wrap gap-2 mb-8">
                    <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider bg-surface-container-highest text-secondary border border-transparent group-hover:border-secondary/30 transition-colors">PyTorch</span>
                    <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider bg-surface-container-highest text-secondary border border-transparent group-hover:border-secondary/30 transition-colors">EfficientNet</span>
                    <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider bg-surface-container-highest text-secondary border border-transparent group-hover:border-secondary/30 transition-colors">FastAPI</span>
                    <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider bg-surface-container-highest text-secondary border border-transparent group-hover:border-secondary/30 transition-colors">Grad-CAM</span>
                  </div>
                </div>
              </motion.div>

              {/* Project 5 — Customer Churn */}
              <motion.div variants={fadeUp} whileHover={{ y: -15, scale: 1.02 }} transition={{ type: "spring", stiffness: 300, damping: 20 }} className="group relative glass-card p-1 overflow-hidden transition-shadow duration-500 hover:shadow-[0_20px_40px_rgba(0,209,255,0.15)] rounded-lg">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative bg-surface p-8 h-full flex flex-col rounded-lg">
                  <div className="mb-8 overflow-hidden rounded-lg aspect-video bg-surface-container-high border border-white/5 group-hover:border-primary/30 transition-colors duration-500">
                    <img className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 opacity-60 group-hover:opacity-100" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAZEfSA36p48W1W9dvsZPFq6d4LaCYMRiN0TirkDbvSIw9zZ_7ZeYZ_oKeBfdqQbd1BFJ55qu5aV4W6cH2KMFw7ieyNK2iABX58l-BC97_shtXkLGkfRYlhddATSXTSd5RInLZSpD96XYj4U_tUrCxlgeS0xlKpgW0K2pD0sy6oDWX5MmvwuRc5Atv2OsPxxWuUgcNaHQcpne7IVrLmlA_tcQhiw5t5Bf5o2pVAzjW4ChtIwxhPnpBBnYPYi9E1kOJgOGBLWMS56hY" alt="Churn Prediction" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-primary transition-colors duration-300">Customer Churn Prediction</h3>
                  <p className="text-on-surface-variant text-sm mb-6 flex-grow">Enterprise-level predictive modeling engine identifying customer attrition risks with 94% precision across multiple verticals.</p>
                  <div className="flex flex-wrap gap-2 mb-8">
                    <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider bg-surface-container-highest text-primary border border-transparent group-hover:border-primary/30 transition-colors">Predictive ML</span>
                    <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider bg-surface-container-highest text-primary border border-transparent group-hover:border-primary/30 transition-colors">Scikit-Learn</span>
                  </div>
                  <a href="https://github.com/ash29032006/customer-churn-predictior" target="_blank" rel="noopener noreferrer" className="flex items-center text-primary font-bold text-xs tracking-widest uppercase cursor-pointer group/link">
                    Exploration <span className="material-symbols-outlined ml-2 transform group-hover/link:translate-x-3 transition-transform duration-300 ease-out">arrow_forward</span>
                  </a>
                </div>
              </motion.div>

              {/* Project 6 — Dynamic Knowledge RAG */}
              <motion.div variants={fadeUp} whileHover={{ y: -15, scale: 1.02 }} transition={{ type: "spring", stiffness: 300, damping: 20 }} className="group relative glass-card p-1 overflow-hidden transition-shadow duration-500 hover:shadow-[0_20px_40px_rgba(0,209,255,0.15)] rounded-lg">
                <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative bg-surface p-8 h-full flex flex-col rounded-lg">
                  <div className="mb-8 overflow-hidden rounded-lg aspect-video bg-surface-container-high border border-white/5 group-hover:border-secondary/30 transition-colors duration-500">
                    <img className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 opacity-60 group-hover:opacity-100" src="/dynamic_rag.png" alt="Dynamic Knowledge RAG" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-secondary transition-colors duration-300">Dynamic Knowledge RAG</h3>
                  <p className="text-on-surface-variant text-sm mb-6 flex-grow">Multi-source RAG assistant for telecom support, combining live web crawling with static documents via FAISS indexing to address knowledge staleness. Powered by IBM Granite and LangChain.</p>
                  <div className="flex flex-wrap gap-2 mb-8">
                    <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider bg-surface-container-highest text-secondary border border-transparent group-hover:border-secondary/30 transition-colors">RAG</span>
                    <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider bg-surface-container-highest text-secondary border border-transparent group-hover:border-secondary/30 transition-colors">LangChain</span>
                    <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider bg-surface-container-highest text-secondary border border-transparent group-hover:border-secondary/30 transition-colors">FAISS</span>
                    <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider bg-surface-container-highest text-secondary border border-transparent group-hover:border-secondary/30 transition-colors">IBM Granite</span>
                  </div>
                </div>
              </motion.div>

              {/* Project 7 — AI Personal Clone */}
              <motion.div variants={fadeUp} whileHover={{ y: -15, scale: 1.02 }} transition={{ type: "spring", stiffness: 300, damping: 20 }} className="group relative glass-card p-1 overflow-hidden transition-shadow duration-500 hover:shadow-[0_20px_40px_rgba(0,209,255,0.15)] rounded-lg">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative bg-surface p-8 h-full flex flex-col rounded-lg">
                  <div className="mb-8 overflow-hidden rounded-lg aspect-video bg-surface-container-high border border-white/5 group-hover:border-primary/30 transition-colors duration-500">
                    <img className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 opacity-60 group-hover:opacity-100" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBnPLy8oKArQRi2nupTImXQq_L_BK6o3FxTRm74Pa_GODEEoeW_fYLpSUtlD0_aR5204_If1prAZrWvW41FqxCRLzAjQZ_65hLDkHu_Ju72awgQtRF7jpg_W500Q0Oy4F_tMJREfpsq36sQCCvRYIa67pXALOvbi-7Mp6RS8RDEUkot9Dw6kB4w45twNwbB6cJ6DppYTuoyKYwKeiSZVN0u34qL3s1qYSw-oOOGzii3s5SlwdyBrdNW-A_Adooy578xVgJmfdvYUkk" alt="AI Clone" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-primary transition-colors duration-300">AI Personal Clone</h3>
                  <p className="text-on-surface-variant text-sm mb-6 flex-grow">LLM-based digital twin utilizing RAG architectures to replicate personal expertise and communication styles.</p>
                  <div className="flex flex-wrap gap-2 mb-8">
                    <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider bg-surface-container-highest text-primary border border-transparent group-hover:border-primary/30 transition-colors">LLM / RAG</span>
                    <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider bg-surface-container-highest text-primary border border-transparent group-hover:border-primary/30 transition-colors">LangChain</span>
                  </div>
                  <a href="https://github.com/ash29032006/Build-Your-Own-AI-Clone_HiDevs" target="_blank" rel="noopener noreferrer" className="flex items-center text-primary font-bold text-xs tracking-widest uppercase cursor-pointer group/link">
                    Exploration <span className="material-symbols-outlined ml-2 transform group-hover/link:translate-x-3 transition-transform duration-300 ease-out">arrow_forward</span>
                  </a>
                </div>
              </motion.div>

            </div>
            </div>
          </motion.div>
        </section>

        {/* THE STACK */}
        <section className="py-32 px-6 bg-surface" id="skills">
          <div className="max-w-screen-2xl mx-auto">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp} className="text-center mb-24 cursor-default">
              <motion.h2 whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 400 }} className="text-4xl md:text-6xl font-extrabold tracking-tighter text-white mb-6">THE TECHNICAL STACK</motion.h2>
              <div className="w-24 h-1 bg-primary mx-auto rounded-full hover:w-32 hover:shadow-[0_0_15px_rgba(0,209,255,1)] transition-all duration-300"></div>
            </motion.div>
            
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <motion.div variants={fadeUp} className="space-y-8 p-6 rounded-2xl hover:bg-white/[0.02] transition-colors duration-500 border border-transparent hover:border-white/5">
                <div className="flex items-center gap-4 mb-6 group cursor-default">
                  <span className="material-symbols-outlined text-primary text-3xl transition-transform duration-500 group-hover:rotate-180">psychology</span>
                  <h3 className="text-xl font-bold uppercase tracking-widest group-hover:text-primary transition-colors duration-300">AI &amp; Machine Learning</h3>
                </div>
                <div className="space-y-6">
                  {[ { label: "RAG & LLM Architectures", score: 95 }, { label: "Context & Prompt Engineering", score: 92 }, { label: "Computer Vision & CNNs", score: 90 }, { label: "Deep Learning (PyTorch)", score: 88 } ].map((item, idx) => (
                    <motion.div key={idx} whileHover={{ scale: 1.02, x: 5 }} transition={{ type: "spring", stiffness: 400, damping: 20 }}>
                      <div className="flex justify-between text-xs font-bold uppercase tracking-widest mb-2">
                        <span>{item.label}</span>
                        <span className="text-primary">{item.score}%</span>
                      </div>
                      <div className="h-1 bg-surface-container-high w-full overflow-hidden rounded-full">
                        <motion.div 
                          className="h-full bg-primary shadow-[0_0_10px_rgba(0,209,255,0.5)] rounded-full" 
                          initial={{ width: 0 }} whileInView={{ width: `${item.score}%` }} transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
                          viewport={{ once: true }}
                        ></motion.div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <motion.div variants={fadeUp} className="space-y-12 p-6 rounded-2xl hover:bg-white/[0.02] transition-colors duration-500 border border-transparent hover:border-white/5">
                <div className="space-y-8">
                  <div className="flex items-center gap-4 mb-6 group cursor-default">
                    <span className="material-symbols-outlined text-secondary text-3xl transition-transform duration-500 group-hover:scale-125">terminal</span>
                    <h3 className="text-xl font-bold uppercase tracking-widest group-hover:text-secondary transition-colors duration-300">Development</h3>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {["Python", "JavaScript", "C", "FastAPI", "Next.js", "React", "React Native", "MERN Stack", "PostgreSQL", "MongoDB", "Docker", "MCP", "n8n"].map(skill => (
                      <motion.div key={skill} whileHover={{ scale: 1.1, y: -3, boxShadow: "0 10px 15px -3px rgba(0, 209, 255, 0.1)" }} className="px-4 py-2 bg-surface-container border border-outline-variant/30 text-sm font-medium hover:border-secondary hover:text-white transition-all duration-300 cursor-pointer rounded">
                        {skill}
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-4 mb-6 group cursor-default">
                    <span className="material-symbols-outlined text-secondary text-3xl transition-all duration-500 group-hover:-translate-y-2 group-hover:text-primary">library_books</span>
                    <h3 className="text-xl font-bold uppercase tracking-widest group-hover:text-primary transition-colors duration-300">Core Libraries</h3>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {["LangChain", "LangGraph", "FAISS", "pgvector", "XGBoost", "Scikit-Learn", "MediaPipe", "MLflow", "BeautifulSoup"].map(lib => (
                      <motion.div key={lib} whileHover={{ scale: 1.05 }} className="px-3 py-2 bg-surface-container border border-outline-variant/30 text-[11px] font-bold uppercase tracking-wider text-on-surface-variant hover:border-primary/50 hover:bg-primary/5 hover:text-white transition-all duration-300 cursor-pointer flex items-center gap-2 rounded">
                        <span className="w-1 h-1 bg-primary rounded-full animate-pulse"></span> {lib}
                      </motion.div>
                    ))}
                    <motion.div whileHover={{ scale: 1.05, filter: "brightness(1.2)" }} className="px-3 py-2 bg-primary/10 border border-primary/50 text-[11px] font-bold uppercase tracking-wider text-primary hover:bg-primary/20 transition-all duration-300 cursor-pointer flex items-center gap-2 rounded col-span-2">
                      <span className="w-1 h-1 bg-primary rounded-full animate-pulse"></span> RAG Systems, Vector DBs & Observability
                    </motion.div>
                  </div>
                </div>
              </motion.div>

              <motion.div variants={fadeUp} className="space-y-8 p-6 rounded-2xl hover:bg-white/[0.02] transition-colors duration-500 border border-transparent hover:border-white/5">
                <div className="flex items-center gap-4 mb-6 group cursor-default">
                  <span className="material-symbols-outlined text-primary text-3xl transition-transform duration-500 group-hover:rotate-45">architecture</span>
                  <h3 className="text-xl font-bold uppercase tracking-widest group-hover:text-primary transition-colors duration-300">Methodologies</h3>
                </div>
                <ul className="space-y-4">
                  {[ "Retrieval-Augmented Generation", "Context Engineering & Prompt Design", "Computer Vision & CNNs", "Feature Engineering & Pipelines", "Vector Search & Embeddings", "Identity & Access Management", "MLOps & Agile ML Development", "OSINT & Digital Forensics", "Observability (Prometheus/Grafana)" ].map(method => (
                    <motion.li key={method} whileHover={{ x: 10,  color: "#fff" }} transition={{ type: "spring", stiffness: 300 }} className="flex items-center gap-3 text-on-surface-variant group cursor-pointer p-2 rounded hover:bg-white/5">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary group-hover:scale-150 group-hover:shadow-[0_0_10px_rgba(0,209,255,1)] transition-all"></span>
                      <span className="text-sm font-medium">{method}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* EXPERIENCE JOURNEY */}
        <section className="py-32 px-6 bg-surface-container-low" id="experience">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer} className="max-w-4xl mx-auto">
            <motion.div variants={fadeUp} className="mb-20 text-center md:text-left">
              <h2 className="text-4xl md:text-6xl font-extrabold tracking-tighter text-white">EXPERIENCE JOURNEY</h2>
            </motion.div>
            
            <div className="space-y-12 relative before:absolute before:left-0 md:before:left-1/2 before:top-0 before:bottom-0 before:w-px before:bg-outline-variant/30">
              
              {/* AtoZ Technologies — Most Recent */}
              <motion.div variants={fadeUp} whileHover={{ scale: 1.02 }} className="relative flex flex-col md:flex-row items-center md:justify-between w-full group cursor-default">
                <div className="hidden md:block absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-primary border-4 border-background z-10 group-hover:bg-secondary group-hover:shadow-[0_0_15px_rgba(0,209,255,0.8)] transition-all duration-300"></div>
                <div className="w-full md:w-[45%] pl-8 md:pl-0 md:text-right p-4 rounded-xl transition-colors duration-300 group-hover:bg-surface-container">
                  <span className="text-xs font-bold text-primary tracking-widest uppercase block mb-2 group-hover:text-secondary transition-colors">2026 – Present</span>
                  <h3 className="text-xl font-bold text-white group-hover:tracking-wider transition-all duration-300">AtoZ Technologies</h3>
                  <p className="text-secondary font-semibold text-sm mb-4 bg-secondary/10 inline-block px-3 py-1 rounded-full mt-2">Co-Founder & Technical Lead</p>
                  <ul className="text-on-surface-variant text-sm leading-relaxed list-disc list-outside ml-4 space-y-2 mt-4 md:ml-auto md:text-left">
                    <li>Designed and deployed a production visual-search system for a retail catalog: DINOv3 embeddings over Qdrant vector search, FastAPI backend, Next.js frontend, Supabase auth and Cloudflare R2</li>
                    <li>Built bounded-concurrency admission control with graceful 503 load shedding; verified stable under 100 concurrent requests</li>
                    <li>Diagnosed a silent-corruption defect where a config default mismatched the catalog index, collapsing match scores from 1.00 to 0.79 — isolated through A/B measurement</li>
                  </ul>
                </div>
                <div className="w-full md:w-[45%] mt-4 md:mt-0"></div>
              </motion.div>

              {/* 4Good AI */}
              <motion.div variants={fadeUp} whileHover={{ scale: 1.02 }} className="relative flex flex-col md:flex-row items-center md:justify-between w-full group cursor-default">
                <div className="hidden md:block absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-secondary border-4 border-background z-10 group-hover:bg-primary group-hover:shadow-[0_0_15px_rgba(0,209,255,0.8)] transition-all duration-300"></div>
                <div className="w-full md:w-[45%]"></div>
                <div className="w-full md:w-[45%] pl-8 md:pl-10 p-4 rounded-xl transition-colors duration-300 group-hover:bg-surface-container">
                  <span className="text-xs font-bold text-secondary tracking-widest uppercase block mb-2 group-hover:text-primary transition-colors">Jun 2026 – Present | Bangalore, On-site</span>
                  <h3 className="text-xl font-bold text-white group-hover:tracking-wider transition-all duration-300">4Good AI</h3>
                  <p className="text-primary font-semibold text-sm mb-4 bg-primary/10 inline-block px-3 py-1 rounded-full mt-2">AI/ML Intern</p>
                  <ul className="text-on-surface-variant text-sm leading-relaxed list-disc list-outside ml-4 space-y-2 mt-4">
                    <li>Architected a GitHub Enterprise org for ~9,200 students across 2 campuses; designed a Label/Oversight permission split that eliminated a team-inheritance access leak, validated at 110-team scale</li>
                    <li>Designed Prometheus/Grafana observability across 2 production services (7 dashboards, 65 panels); fixed a multiprocess metrics bug hiding 29% of API traffic</li>
                    <li>Built 4 production n8n workflows for GitHub org onboarding; conducted an authorized penetration test of the alumni portal</li>
                  </ul>
                </div>
              </motion.div>

              {/* Greywiz Technologies */}
              <motion.div variants={fadeUp} whileHover={{ scale: 1.02 }} className="relative flex flex-col md:flex-row items-center md:justify-between w-full group cursor-default">
                <div className="hidden md:block absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-primary border-4 border-background z-10 group-hover:bg-secondary group-hover:shadow-[0_0_15px_rgba(0,209,255,0.8)] transition-all duration-300"></div>
                <div className="w-full md:w-[45%] pl-8 md:pl-0 md:text-right p-4 rounded-xl transition-colors duration-300 group-hover:bg-surface-container">
                  <span className="text-xs font-bold text-primary tracking-widest uppercase block mb-2 group-hover:text-secondary transition-colors">May 2026 – Jun 2026 | Bangalore, On-site</span>
                  <h3 className="text-xl font-bold text-white group-hover:tracking-wider transition-all duration-300">Greywiz Technologies</h3>
                  <p className="text-secondary font-semibold text-sm mb-4 bg-secondary/10 inline-block px-3 py-1 rounded-full mt-2">AI Intern</p>
                  <ul className="text-on-surface-variant text-sm leading-relaxed list-disc list-outside ml-4 space-y-2 mt-4 md:ml-auto md:text-left">
                    <li>Built the context-generation module for an industrial IoT pipeline, using LLM-driven prompt engineering to enrich extracted markdown with physics formulae as structured JSON</li>
                    <li>Built the full RAG subsystem — chunking, metadata extraction, rich-context embeddings, PostgreSQL + pgvector storage, semantic retrieval, LLM gating, and reranking</li>
                    <li>Validated on a 200-query test set, achieving 195/200 (97.5%) correct formula retrieval through iterative prompt engineering</li>
                  </ul>
                </div>
                <div className="w-full md:w-[45%] mt-4 md:mt-0"></div>
              </motion.div>

              {/* Naviotech */}
              <motion.div variants={fadeUp} whileHover={{ scale: 1.02 }} className="relative flex flex-col md:flex-row items-center md:justify-between w-full group cursor-default">
                <div className="hidden md:block absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-secondary border-4 border-background z-10 group-hover:bg-primary group-hover:shadow-[0_0_15px_rgba(0,209,255,0.8)] transition-all duration-300"></div>
                <div className="w-full md:w-[45%]"></div>
                <div className="w-full md:w-[45%] pl-8 md:pl-10 p-4 rounded-xl transition-colors duration-300 group-hover:bg-surface-container">
                  <span className="text-xs font-bold text-secondary tracking-widest uppercase block mb-2 group-hover:text-primary transition-colors">Dec 2025 – Feb 2026 | Remote, Bengaluru</span>
                  <h3 className="text-xl font-bold text-white group-hover:tracking-wider transition-all duration-300">Naviotech Solutions Pvt. Ltd.</h3>
                  <p className="text-primary font-semibold text-sm mb-4 bg-primary/10 inline-block px-3 py-1 rounded-full mt-2">AI Intern</p>
                  <ul className="text-on-surface-variant text-sm leading-relaxed list-disc list-outside ml-4 space-y-2 mt-4">
                    <li>Built a customer churn prediction model using XGBoost on imbalanced tabular data, reducing the overfitting gap from 19% → 7% via hyperparameter tuning, cross-validation, and SMOTE balancing</li>
                    <li>Achieved 76% recall on the churn class through feature engineering pipelines that improved generalization on unseen data</li>
                  </ul>
                </div>
              </motion.div>

              {/* AIESEC */}
              <motion.div variants={fadeUp} whileHover={{ scale: 1.02 }} className="relative flex flex-col md:flex-row items-center md:justify-between w-full group cursor-default">
                <div className="hidden md:block absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-primary border-4 border-background z-10 group-hover:bg-secondary group-hover:shadow-[0_0_15px_rgba(0,209,255,0.8)] transition-all duration-300"></div>
                <div className="w-full md:w-[45%] pl-8 md:pl-0 md:text-right p-4 rounded-xl transition-colors duration-300 group-hover:bg-surface-container">
                  <span className="text-xs font-bold text-primary tracking-widest uppercase block mb-2 group-hover:text-secondary transition-colors">Feb 2026 – Present | Bengaluru, Hybrid</span>
                  <h3 className="text-xl font-bold text-white group-hover:tracking-wider transition-all duration-300">AIESEC</h3>
                  <p className="text-secondary font-semibold text-sm mb-4 bg-secondary/10 inline-block px-3 py-1 rounded-full mt-2">Junior Business Development Member</p>
                  <p className="text-on-surface-variant text-sm leading-relaxed mt-4">Supporting business development initiatives including lead generation, outreach, and partnership development. Building relationships with organizations and stakeholders, contributing to communication, coordination, and execution of BD activities.</p>
                </div>
                <div className="w-full md:w-[45%] mt-4 md:mt-0"></div>
              </motion.div>

              {/* HiDevs */}
              <motion.div variants={fadeUp} whileHover={{ scale: 1.02 }} className="relative flex flex-col md:flex-row items-center md:justify-between w-full group cursor-default">
                <div className="hidden md:block absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-secondary border-4 border-background z-10 group-hover:bg-primary group-hover:shadow-[0_0_15px_rgba(0,209,255,0.8)] transition-all duration-300"></div>
                <div className="w-full md:w-[45%]"></div>
                <div className="w-full md:w-[45%] pl-8 md:pl-10 p-4 rounded-xl transition-colors duration-300 group-hover:bg-surface-container">
                  <span className="text-xs font-bold text-secondary tracking-widest uppercase block mb-2 group-hover:text-primary transition-colors">Present</span>
                  <h3 className="text-xl font-bold text-white group-hover:tracking-wider transition-all duration-300">HiDevs</h3>
                  <p className="text-primary font-semibold text-sm mb-4 bg-primary/10 inline-block px-3 py-1 rounded-full mt-2">Campus Ambassador</p>
                  <p className="text-on-surface-variant text-sm leading-relaxed mt-4">Promoted programs and drove student engagement through outreach and community-building initiatives</p>
                </div>
              </motion.div>

              {/* Kannada Koota */}
              <motion.div variants={fadeUp} whileHover={{ scale: 1.02 }} className="relative flex flex-col md:flex-row items-center md:justify-between w-full group cursor-default">
                <div className="hidden md:block absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-primary border-4 border-background z-10 group-hover:bg-secondary group-hover:shadow-[0_0_15px_rgba(0,209,255,0.8)] transition-all duration-300"></div>
                <div className="w-full md:w-[45%] pl-8 md:pl-0 md:text-right p-4 rounded-xl transition-colors duration-300 group-hover:bg-surface-container">
                  <span className="text-xs font-bold text-primary tracking-widest uppercase block mb-2 group-hover:text-secondary transition-colors">2024-2025</span>
                  <h3 className="text-xl font-bold text-white group-hover:tracking-wider transition-all duration-300">Kannada Koota</h3>
                  <p className="text-secondary font-semibold text-sm mb-4 bg-secondary/10 inline-block px-3 py-1 rounded-full mt-2">Sponsorship Manager</p>
                  <p className="text-on-surface-variant text-sm leading-relaxed mt-4">Led sponsorship outreach and partnership negotiations with local businesses. Secured collaborations to support events and initiatives.</p>
                </div>
                <div className="w-full md:w-[45%] mt-4 md:mt-0"></div>
              </motion.div>

            </div>
          </motion.div>
        </section>

        {/* ACADEMIC & SKILLS */}
        <section className="py-32 px-6 bg-surface" id="education">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer} className="max-w-screen-2xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-6 h-auto md:h-[600px]">
              <motion.div variants={fadeUp} whileHover={{ scale: 1.01 }} transition={{ type: "spring", stiffness: 400 }} className="md:col-span-2 md:row-span-2 bg-surface-container-high p-10 flex flex-col justify-between group overflow-hidden relative rounded-2xl border border-transparent hover:border-primary/20 hover:shadow-[0_0_40px_rgba(0,209,255,0.05)] cursor-default">
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -mr-20 -mt-20 group-hover:bg-primary/10 transition-colors duration-700 blur-2xl"></div>
                <div className="relative z-10">
                  <span className="text-xs font-bold text-primary tracking-[0.3em] uppercase mb-8 block drop-shadow-md">Alma Mater</span>
                  <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-white mb-4 group-hover:translate-x-3 transition-transform duration-500 ease-out">PES UNIVERSITY</h2>
                  <p className="text-on-surface-variant text-lg max-w-sm">B.Tech, CSE (AI & ML) | 2024–2028 (Expected)</p>
                  <p className="text-primary text-sm font-semibold mt-2 max-w-sm">MRD Scholar — 4 consecutive semesters, Top 5% of cohort</p>
                </div>
                <div className="flex items-end gap-6 relative z-10">
                  <div className="text-6xl font-black text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-primary transition-all duration-700">9.32 <span className="text-2xl text-primary -ml-2">CGPA</span></div>
                  <div className="mb-2 h-px flex-grow bg-outline-variant/30 group-hover:bg-gradient-to-r group-hover:from-outline-variant/30 group-hover:to-primary transition-colors duration-700"></div>
                </div>
              </motion.div>

              <motion.div variants={fadeUp} whileHover={{ scale: 1.02 }} transition={{ type: "spring", stiffness: 400 }} className="md:col-span-2 bg-surface-container-low border border-primary/10 p-8 flex flex-col justify-center rounded-2xl hover:bg-surface-container transition-colors duration-300">
                <h4 className="text-sm font-bold uppercase tracking-widest text-primary mb-6 drop-shadow-sm">Expert Certifications</h4>
                <div className="grid grid-cols-2 gap-4">
                  {[ "IBM RAG / LLM Architect", "BERT & LLM Fine-Tuning", "Advanced Artificial Intelligence" ].map(cert => (
                    <motion.div key={cert} whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.05)", borderColor: "rgba(0, 209, 255, 0.4)" }} className="flex items-center gap-3 p-3 bg-surface-container-highest/50 border border-white/5 rounded-lg transition-colors cursor-default">
                      <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                      <span className="text-[10px] font-bold text-white uppercase tracking-tight leading-tight">{cert}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <motion.div variants={fadeUp} whileHover={{ scale: 1.05, filter: "brightness(1.1)" }} className="bg-primary flex flex-col items-center justify-center p-8 text-on-primary rounded-2xl shadow-[0_0_20px_rgba(0,209,255,0.3)] cursor-default transition-all duration-300 text-center">
                <span className="material-symbols-outlined text-4xl mb-2 opacity-90">school</span>
                <div className="text-[16px] md:text-lg font-black tracking-tight leading-tight">Harvard ManageMentor</div>
                <div className="text-sm font-bold opacity-90 mt-1">Change Management</div>
                <div className="text-[9px] font-black uppercase tracking-widest mt-2 opacity-75">Harvard Business Publishing</div>
              </motion.div>
              
              <motion.div variants={fadeUp} whileHover={{ scale: 1.05, borderColor: "rgba(0,209,255,0.5)" }} className="bg-surface-container-highest p-8 flex flex-col justify-center rounded-2xl border border-transparent transition-all duration-300 cursor-default">
                <div className="text-secondary flex items-center gap-2 mb-2">
                  <span className="material-symbols-outlined text-sm animate-pulse">stars</span>
                  <span className="text-[10px] font-bold uppercase tracking-widest">Hackathons</span>
                </div>
                <div className="text-xl md:text-2xl font-bold text-white group-hover:underline leading-tight">4× Hackathon Winner</div>
                <div className="flex flex-col gap-1 mt-2">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-yellow-400 text-sm">emoji_events</span>
                    <span className="text-xs text-yellow-400 font-bold">1st Place — CIDECODE 2026 (National)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-yellow-400 text-sm">emoji_events</span>
                    <span className="text-xs text-yellow-400 font-bold">1st Place — Vichaar Ideathon 2026</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </section>

        {/* FINAL CTA */}
        <section className="py-32 px-6 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent"></div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer} className="relative z-10">
            <motion.h2 variants={fadeUp} className="text-5xl md:text-8xl font-black tracking-tighter text-white mb-8 hover:drop-shadow-[0_0_30px_rgba(0,209,255,0.5)] transition-all duration-700 cursor-default">
              READY TO BUILD <br/>THE FUTURE?
            </motion.h2>
            <motion.p variants={fadeUp} className="text-on-surface-variant max-w-xl mx-auto mb-12 text-lg">Currently accepting high-impact collaborations and enterprise-scale AI engineering roles.</motion.p>
            <motion.button onClick={() => window.location.href="mailto:ashwinharish03@gmail.com?subject=Let's%20Work%20Together"} variants={fadeUp} className="px-12 py-5 bg-primary text-on-primary font-black uppercase tracking-[0.2em] text-sm transition-all duration-300 ease-out shadow-[0_20px_40px_rgba(0,209,255,0.3)] hover:scale-105 hover:shadow-[0_20px_50px_rgba(0,209,255,0.6)] active:scale-95">
              Start a Conversation
            </motion.button>
          </motion.div>
        </section>
      </main>

      <footer className="w-full py-12 border-t border-neutral-900 bg-black">
        <div className="flex flex-col md:flex-row justify-between items-center px-12 w-full gap-6 max-w-screen-2xl mx-auto">
          <div className="text-cyan-500 font-bold tracking-tight hover:text-white transition-colors cursor-pointer">Ashwin Harish</div>
          <div className="font-['Plus_Jakarta_Sans'] text-xs tracking-[2px] uppercase text-neutral-500">
            © 2026 Ashwin Harish. Engineered for Intelligence.
          </div>
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="flex flex-col md:flex-row items-center gap-4 text-xs font-medium text-neutral-500">
              <a 
                href="https://github.com/ash29032006" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="hover:text-[#00e5ff] transition-colors duration-300 ease-out"
              >
                GitHub
              </a>
              <span className="hidden md:inline text-neutral-800">|</span>
              <a 
                href="https://www.linkedin.com/in/ashwin-harish-a628a72b2/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="hover:text-[#00e5ff] transition-colors duration-300 ease-out"
              >
                LinkedIn
              </a>
            </div>
            
            <a 
              className="text-neutral-600 hover:text-[#00e5ff] hover:-translate-y-1 hover:scale-110 hover:drop-shadow-[0_0_10px_rgba(0,229,255,0.4)] transition-all duration-300 ease-out ml-0 md:ml-4" 
              href="mailto:ashwinharish03@gmail.com"
              title="Email me"
            >
              <span className="material-symbols-outlined text-xl">mail</span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
