import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, FlaskConical, Calculator, Briefcase, GraduationCap, ArrowRight, CheckCircle2 } from 'lucide-react';
import { apolloConfig } from '../data/apolloConfig';
import { Link } from 'react-router-dom';

const Academic = () => {
  return (
    <section className="min-h-[calc(100vh-80px)] flex flex-col justify-center py-10 bg-slate-50 overflow-x-hidden">
      <div className="container mx-auto px-4 w-full">
        
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center justify-center p-4 bg-red-100 rounded-full mb-6 text-red-600 shadow-sm"
          >
            <GraduationCap size={32} />
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl font-black text-blue-950 mb-6 leading-tight"
          >
            Academic <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-yellow-500">Excellence</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-slate-600 leading-relaxed"
          >
            Nurturing young minds from their first steps in Nursery to their career-defining moments in Class 12th.
          </motion.p>
        </div>

        {/* Classes Overview Section - Zigzag Layout */}
        <div className="mb-20 mt-12 max-w-6xl mx-auto">
          <div className="flex items-center justify-center gap-4 mb-16">
            <div className="h-px bg-slate-300 w-12 md:w-32"></div>
            <h3 className="text-2xl md:text-3xl font-black text-blue-950 uppercase tracking-widest text-center">Educational Journey</h3>
            <div className="h-px bg-slate-300 w-12 md:w-32"></div>
          </div>

          <div className="space-y-20 md:space-y-28">
            {[
              {
                title: 'Pre-Primary',
                grades: 'Nursery, LKG, UKG',
                color: 'from-pink-500 to-rose-400',
                iconColor: 'text-pink-500',
                shadow: 'shadow-pink-500/30',
                desc: 'Building strong foundations through play, storytelling, and interactive learning in a nurturing environment.',
                img: 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=800&auto=format&fit=crop',
                features: ['Activity based learning', 'Focus on motor skills', 'Safe & caring environment']
              },
              {
                title: 'Primary',
                grades: 'Class 1 to 5',
                color: 'from-blue-600 to-cyan-400',
                iconColor: 'text-blue-500',
                shadow: 'shadow-blue-500/30',
                desc: 'Fostering curiosity, critical thinking, and core academic skills with a balanced approach to modern education.',
                img: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&auto=format&fit=crop',
                features: ['NCERT Curriculum', 'Extracurricular focus', 'Continuous evaluation']
              },
              {
                title: 'Middle & Secondary',
                grades: 'Class 6 to 10',
                color: 'from-purple-600 to-indigo-400',
                iconColor: 'text-purple-500',
                shadow: 'shadow-purple-500/30',
                desc: 'Comprehensive academic growth with focus on practical learning, conceptual clarity, and strong board exam foundation.',
                img: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=800&auto=format&fit=crop',
                features: ['Well-equipped Lab practicals', 'Holistic development', 'Career counseling']
              },
              {
                title: 'Senior Secondary',
                grades: 'Class 11 & 12',
                color: 'from-amber-500 to-orange-400',
                iconColor: 'text-amber-500',
                shadow: 'shadow-amber-500/30',
                desc: 'Specialized streams and rigorous preparation for board exams alongside competitive future career aspirations.',
                img: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?w=800&auto=format&fit=crop',
                features: ['Science & Commerce Streams', 'Expert Faculty Mentorship', 'Competitive Exam Focus']
              }
            ].map((stage, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div key={idx} className={`flex flex-col ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-10 lg:gap-16 relative`}>
                  
                  {/* Connection Line between items (desktop only) */}
                  {idx !== 3 && (
                    <div className="hidden md:block absolute -bottom-24 left-1/2 w-0.5 h-24 bg-gradient-to-b from-slate-200 to-slate-100 -translate-x-1/2"></div>
                  )}

                  {/* Image Section */}
                  <motion.div 
                    initial={{ opacity: 0, x: isEven ? -80 : 80, rotate: isEven ? -2 : 2 }}
                    whileInView={{ opacity: 1, x: 0, rotate: 0 }}
                    viewport={{ once: true, margin: "-10px" }}
                    transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
                    className="w-full md:w-1/2 relative"
                  >
                    <div className={`relative rounded-[2rem] overflow-hidden shadow-2xl ${stage.shadow} group transform transition-transform duration-700 hover:scale-[1.03]`}>
                      <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                      <img 
                        src={stage.img} 
                        alt={stage.title} 
                        className="w-full h-[280px] md:h-[380px] object-cover transition-transform duration-1000 group-hover:scale-110" 
                      />
                      <div className={`absolute bottom-0 left-0 w-full h-2/3 bg-gradient-to-t ${stage.color} opacity-30 mix-blend-multiply z-0`}></div>
                    </div>
                    
                    {/* Decorative elements */}
                    <motion.div 
                      animate={{ y: [0, -15, 0] }}
                      transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: idx }}
                      className={`absolute -bottom-6 ${isEven ? '-right-6' : '-left-6'} w-24 h-24 bg-gradient-to-br ${stage.color} rounded-full opacity-20 blur-3xl -z-10`}
                    />
                    <motion.div 
                      animate={{ y: [0, 15, 0] }}
                      transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: idx + 0.5 }}
                      className={`absolute -top-6 ${isEven ? '-left-6' : '-right-6'} w-32 h-32 bg-gradient-to-tr ${stage.color} rounded-full opacity-20 blur-3xl -z-10`}
                    />
                  </motion.div>

                  {/* Content Section */}
                  <motion.div 
                    initial={{ opacity: 0, x: isEven ? 80 : -80 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-10px" }}
                    transition={{ duration: 0.8, type: "spring", bounce: 0.4, delay: 0.2 }}
                    className="w-full md:w-1/2 space-y-6"
                  >
                    <motion.div 
                      initial={{ scale: 0.8, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.4 }}
                      className={`inline-block px-5 py-2 rounded-full text-xs font-black tracking-widest uppercase text-white bg-gradient-to-r ${stage.color} shadow-lg shadow-current/30`}
                    >
                      {stage.grades}
                    </motion.div>
                    
                    <h4 className="text-3xl md:text-4xl lg:text-5xl font-black text-blue-950 tracking-tight leading-[1.1]">
                      {stage.title}
                    </h4>
                    
                    <p className="text-lg md:text-xl text-slate-700 leading-relaxed font-semibold">
                      {stage.desc}
                    </p>
                    
                    <div className="h-1.5 w-20 bg-slate-200 rounded-full my-6"></div>
                    
                    <ul className="space-y-3">
                      {stage.features.map((feature, i) => (
                        <motion.li 
                          key={i} 
                          initial={{ opacity: 0, x: isEven ? 30 : -30 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.5 + (i * 0.1), type: "spring" }}
                          className="flex items-center gap-4 text-slate-800 font-bold text-base lg:text-lg group cursor-default"
                        >
                          <div className={`p-2 rounded-full bg-white shadow-md group-hover:scale-110 transition-transform duration-300 ${stage.iconColor}`}>
                            <CheckCircle2 size={20} strokeWidth={3} /> 
                          </div>
                          <span className="group-hover:text-blue-900 transition-colors">{feature}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Senior Secondary Streams (Class 11 & 12) */}
      <div className="mb-16 mt-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-black text-blue-950 mb-4 tracking-tight">
              Specialized Streams
            </h3>
            <div className="flex items-center justify-center gap-4">
              <div className="h-px bg-slate-300 w-12 md:w-20"></div>
              <p className="text-blue-700 font-bold tracking-[0.2em] uppercase text-[11px] md:text-xs">
                CLASS 11TH & 12TH
              </p>
              <div className="h-px bg-slate-300 w-12 md:w-20"></div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto px-4 md:px-0">
            {apolloConfig.streams.map((stream, index) => {
              const icons = {
                "maths": <Calculator size={22} strokeWidth={2.5} />,
                "bio": <FlaskConical size={22} strokeWidth={2.5} />,
                "commerce": <Briefcase size={22} strokeWidth={2.5} />
              };
              const streamImages = {
                "maths": "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=600&auto=format&fit=crop",
                "bio": "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600&auto=format&fit=crop",
                "commerce": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&auto=format&fit=crop"
              };

              return (
                <motion.div
                  key={stream.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15, duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
                  className="group bg-white rounded-3xl border border-slate-200 shadow-md hover:shadow-2xl hover:border-blue-300 transition-all duration-500 flex flex-col overflow-hidden relative"
                >
                  <div className="h-36 w-full relative overflow-hidden shrink-0">
                    <img src={streamImages[stream.id]} alt={stream.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-blue-950/40 mix-blend-multiply group-hover:bg-transparent transition-colors duration-500"></div>
                  </div>
                  
                  <div className="p-6 flex-grow flex flex-col relative z-10 bg-white">
                    <div className="absolute -top-7 right-6 w-14 h-14 rounded-full bg-gradient-to-tr from-blue-700 to-indigo-500 shadow-[0_8px_20px_rgba(29,78,216,0.4)] border-[3px] border-white flex items-center justify-center text-white transform group-hover:scale-110 group-hover:-translate-y-1 transition-all duration-500 z-20">
                      {icons[stream.id]}
                    </div>

                    <h3 className="text-[22px] font-black text-blue-950 mb-3 tracking-tight mt-2">
                      {stream.name}
                    </h3>
                  
                    <p className="text-[13px] md:text-[14px] text-slate-700 font-semibold leading-relaxed mb-6 flex-grow">
                      {stream.description}
                    </p>
                  </div>

                  {/* Core Subjects Section */}
                  <div className="bg-slate-50 px-6 py-5 border-t border-slate-200 z-10 relative">
                    <h4 className="font-black text-[10px] text-blue-900 tracking-[0.2em] uppercase mb-4 flex items-center gap-3">
                      Core Subjects
                      <div className="h-px bg-slate-300 flex-grow"></div>
                    </h4>
                    <ul className="space-y-2.5">
                      {stream.subjects.map((subject, idx) => (
                        <li key={idx} className="flex items-center gap-3 text-slate-800 font-bold text-xs">
                          <CheckCircle2 size={16} strokeWidth={3} className="text-blue-600 shrink-0" />
                          {subject}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Call to Action */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-16 md:mt-20 mx-4 md:mx-0 bg-blue-900 rounded-[2rem] md:rounded-[3rem] p-8 md:p-12 text-center text-white relative overflow-hidden shadow-2xl"
        >
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
          <div className="relative z-10">
            <h3 className="text-4xl font-black mb-6">Ready to start your journey?</h3>
            <p className="text-blue-200 text-lg mb-8 max-w-2xl mx-auto">Admissions are currently open for all classes for the upcoming academic session. Secure your child's future today.</p>
            <Link to="/admission" className="inline-flex items-center gap-2 px-10 py-4 bg-gradient-to-r from-red-600 to-yellow-500 hover:from-red-500 hover:to-yellow-400 rounded-full font-bold text-lg shadow-[0_0_30px_rgba(220,38,38,0.5)] transform hover:scale-105 transition-all">
              Apply for Admission <ArrowRight size={20} />
            </Link>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Academic;
