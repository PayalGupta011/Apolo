import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, FlaskConical, Calculator, Briefcase, GraduationCap, ArrowRight, CheckCircle2 } from 'lucide-react';
import { apolloConfig } from '../data/apolloConfig';
import { Link } from 'react-router-dom';

const Academic = () => {
  return (
    <section className="min-h-[calc(100vh-80px)] flex flex-col justify-center py-10 bg-slate-50">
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

        {/* Classes Overview Section */}
        <div className="mb-24">
          <div className="flex items-center justify-center gap-4 mb-12">
            <div className="h-px bg-slate-300 w-12 md:w-32"></div>
            <h3 className="text-3xl font-bold text-blue-900 uppercase tracking-widest text-center">Classes Offered</h3>
            <div className="h-px bg-slate-300 w-12 md:w-32"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Pre-Primary', grades: 'Nursery, LKG, UKG', color: 'from-pink-500 to-rose-400', shadow: 'shadow-pink-500/20', desc: 'Building strong foundations through play and interactive learning.', img: 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=600&auto=format&fit=crop' },
              { title: 'Primary & Middle', grades: 'Class 1 to 8', color: 'from-blue-600 to-cyan-400', shadow: 'shadow-blue-500/20', desc: 'Fostering curiosity, critical thinking, and core academic skills.', img: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&auto=format&fit=crop' },
              { title: 'Secondary & Higher', grades: 'Class 9 to 12', color: 'from-purple-600 to-indigo-400', shadow: 'shadow-purple-500/20', desc: 'Specialized streams and comprehensive board exam preparation.', img: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&auto=format&fit=crop' },
            ].map((section, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className={`bg-white rounded-3xl shadow-xl ${section.shadow} border border-slate-100 relative overflow-hidden group hover:-translate-y-2 transition-transform duration-300 flex flex-col`}
              >
                <div className="h-40 w-full relative overflow-hidden shrink-0">
                  <img src={section.img} alt={section.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className={`absolute inset-0 bg-gradient-to-t ${section.color} opacity-40 mix-blend-multiply`}></div>
                </div>
                <div className="p-6 flex-grow flex flex-col">
                  <h4 className="text-2xl font-black text-blue-950 mb-2">{section.title}</h4>
                <div className={`inline-block px-4 py-1.5 rounded-full text-sm font-bold text-white bg-gradient-to-r ${section.color} mb-4 shadow-md`}>
                  {section.grades}
                </div>
                <p className="text-slate-600">{section.desc}</p>
                <ul className="mt-6 space-y-2">
                  {[1, 2, 3].map((_, i) => (
                    <li key={i} className="flex items-center gap-2 text-slate-700 font-medium text-sm">
                      <CheckCircle2 size={16} className={`text-${section.color.split('-')[1]}-500`} /> 
                      {idx === 0 ? ['Activity based learning', 'Focus on motor skills', 'Safe environment'][i] : 
                       idx === 1 ? ['NCERT Curriculum', 'Extracurricular focus', 'Continuous evaluation'][i] : 
                       ['Career counseling', 'Lab practicals', 'Board exam focus'][i]}
                    </li>
                  ))}
                </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Senior Secondary Streams (Class 11 & 12) */}
        <div className="mb-20 mt-32">
          <div className="text-center mb-16">
            <h3 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4 tracking-tight">
              Specialized Streams
            </h3>
            <p className="text-slate-500 font-medium tracking-[0.2em] uppercase text-sm">
              Class 11th & 12th
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {apolloConfig.streams.map((stream, index) => {
              const icons = {
                "maths": <Calculator size={24} strokeWidth={2} />,
                "bio": <FlaskConical size={24} strokeWidth={2} />,
                "commerce": <Briefcase size={24} strokeWidth={2} />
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
                  className="group bg-white rounded-3xl border border-slate-100 hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-500 flex flex-col overflow-hidden relative"
                >
                  <div className="h-40 w-full relative overflow-hidden shrink-0">
                    <img src={streamImages[stream.id]} alt={stream.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-blue-900/20 mix-blend-multiply group-hover:bg-transparent transition-colors duration-500"></div>
                  </div>
                  <div className="p-8 flex-grow flex flex-col relative">
                    <div className="absolute -top-6 right-8 w-12 h-12 rounded-full bg-white shadow-[0_4px_20px_rgba(0,0,0,0.1)] border border-slate-100 flex items-center justify-center text-blue-600 transform group-hover:scale-110 transition-transform duration-500">
                      {icons[stream.id]}
                    </div>

                    <h3 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight mt-2">
                      {stream.name}
                    </h3>
                  
                  <p className="text-slate-600 font-light leading-relaxed mb-10 flex-grow">
                    {stream.description}
                  </p>

                  <div>
                    <div className="h-px w-full bg-slate-100 mb-6"></div>
                    <h4 className="font-semibold text-xs text-slate-400 tracking-[0.15em] uppercase mb-6">
                      Core Subjects
                    </h4>
                    <ul className="space-y-4">
                      {stream.subjects.map((subject, idx) => (
                        <li key={idx} className="flex items-center gap-4 text-slate-700 font-medium text-sm">
                          <span className="w-1.5 h-1.5 rounded-full bg-slate-300"></span>
                          {subject}
                        </li>
                      ))}
                    </ul>
                  </div>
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
          className="mt-20 bg-blue-900 rounded-[3rem] p-12 text-center text-white relative overflow-hidden shadow-2xl"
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
