import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Users, Trophy, Calculator, FlaskConical, Briefcase, ArrowRight, ChevronRight } from 'lucide-react';
import { apolloConfig } from '../data/apolloConfig';
import { Link } from 'react-router-dom';
import About from './About';
import Academic from './Academic';
import Gallery from './Gallery';
import Admission from './Admission';
import Contact from './Contact';
const Home = () => {
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.25, 0.1, 0.25, 1] } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  return (
    <div id="home" className="bg-slate-50 font-sans selection:bg-blue-900 selection:text-white">
      {/* Elite Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-blue-900">
        {/* Full-bleed background image with elegant dark overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/hero-new.jpg" 
            alt="Apollo Convent Campus" 
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?q=80&w=2069&auto=format&fit=crop";
            }}
          />
          <div className="absolute inset-0 bg-slate-900/50"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center flex flex-col items-center pt-16 pb-12 md:pb-24">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mb-4"
          >
            <motion.span 
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
              className="inline-block bg-slate-900/60 backdrop-blur-sm border border-yellow-400/40 px-6 py-2 rounded-full text-yellow-300 font-bold tracking-[0.25em] text-sm uppercase shadow-xl drop-shadow-[0_4px_8px_rgba(0,0,0,0.8)]"
            >
              Established 2004
            </motion.span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
            className="text-4xl md:text-6xl lg:text-[5.5rem] font-black text-white mb-6 leading-tight tracking-tight max-w-5xl drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)]"
          >
            Apollo Convent <br className="hidden md:block" />
            <span className="font-bold text-yellow-400 text-3xl md:text-5xl lg:text-6xl mt-2 block drop-shadow-[0_5px_15px_rgba(0,0,0,0.8)]">Higher Secondary School</span>
          </motion.h1>

          <motion.p 
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ delay: 0.4 }}
            className="text-lg md:text-2xl text-cyan-50 font-bold max-w-3xl mx-auto leading-relaxed mb-8 drop-shadow-[0_8px_16px_rgba(0,0,0,1)] bg-slate-900/40 backdrop-blur-md px-8 py-5 rounded-3xl border border-white/20 shadow-2xl"
          >
            Nurturing intellect, character, and ambition. Discover an educational experience designed for the leaders of tomorrow.
          </motion.p>

          <motion.div 
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          >
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
            >
              <Link to="/admission" className="group flex items-center gap-3 px-10 py-4 bg-yellow-400 text-blue-950 hover:bg-yellow-300 rounded-full font-bold transition-all duration-300 text-sm tracking-widest uppercase shadow-[0_0_20px_rgba(250,204,21,0.4)] hover:shadow-[0_0_30px_rgba(250,204,21,0.8)]">
                Admissions 2026-27
                <ChevronRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
            
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut", delay: 1.5 }}
            >
              <Link to="/academic" className="group flex items-center gap-3 px-10 py-4 bg-transparent text-white border-2 border-cyan-400 hover:bg-cyan-400/10 rounded-full font-bold transition-all duration-300 text-sm tracking-widest uppercase shadow-[0_0_15px_rgba(34,211,238,0.2)] hover:shadow-[0_0_25px_rgba(34,211,238,0.5)]">
                Academic Programs
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Elite Stats Section */}
      <section className="py-8 bg-white border-b border-slate-100 flex items-center justify-center">
        <div className="container mx-auto px-4 w-full">
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-12 divide-y md:divide-y-0 md:divide-x divide-slate-200"
          >
            {[
              { label: apolloConfig.stats[0].label, value: apolloConfig.stats[0].value },
              { label: apolloConfig.stats[1].label, value: apolloConfig.stats[1].value },
              { label: apolloConfig.stats[2].label, value: apolloConfig.stats[2].value },
            ].map((stat, index) => (
              <motion.div key={index} variants={fadeUp} className="text-center pt-8 md:pt-0">
                <h3 className="text-5xl font-black text-blue-900 mb-4">{stat.value}</h3>
                <p className="text-slate-600 font-bold text-xs tracking-[0.15em] uppercase">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
      
      {/* Full Pages Added to Home As Requested */}
      <About />
      <Academic />
      <Gallery />
      <Admission />
      <Contact />
    </div>
  );
};

export default Home;
