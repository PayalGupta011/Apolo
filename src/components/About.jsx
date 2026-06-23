import React from 'react';
import { motion } from 'framer-motion';
import { apolloConfig } from '../data/apolloConfig';
import { Target, Eye, ShieldCheck } from 'lucide-react';

const About = () => {
  return (
    <section className="min-h-[calc(100vh-80px)] flex flex-col justify-center py-10 bg-white">
      <div className="container mx-auto px-4 w-full">
        <div className="flex flex-col md:flex-row gap-8 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full md:w-1/2"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=2070&auto=format&fit=crop" 
                alt="Students studying" 
                className="w-full h-[300px] md:h-[400px] lg:h-[450px] object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-950/80 to-transparent"></div>
              <div className="absolute bottom-8 left-8 text-white">
                <h3 className="text-2xl font-bold mb-2">Empowering Minds</h3>
                <p className="text-blue-200">Since 2004</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full md:w-1/2"
          >
            <h2 className="text-3xl md:text-4xl font-black text-blue-950 mb-4">
              About <span className="text-red-600">{apolloConfig.schoolName}</span>
            </h2>
            <p className="text-base text-slate-600 mb-6 leading-relaxed">
              We believe in nurturing not just students, but future leaders. Our holistic approach to education 
              combines academic rigor with character building, ensuring every child achieves their full potential.
            </p>

            <div className="space-y-4">
              {[
                { icon: Target, title: "Our Mission", desc: "To provide a stimulating learning environment that promotes intellectual, emotional, and social growth.", color: "text-red-600", bg: "bg-red-50" },
                { icon: Eye, title: "Our Vision", desc: "To be a center of excellence in education, creating responsible global citizens.", color: "text-blue-600", bg: "bg-blue-50" },
                { icon: ShieldCheck, title: "Core Values", desc: "Integrity, Excellence, Respect, and Continuous Innovation.", color: "text-green-600", bg: "bg-green-50" },
              ].map((item, index) => (
                <div key={index} className="flex gap-4 items-start group">
                  <div className={`p-3 rounded-xl ${item.bg} ${item.color} transition-transform duration-300 group-hover:scale-110`}>
                    <item.icon size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-blue-950 mb-1 group-hover:text-red-600 transition-colors">{item.title}</h4>
                    <p className="text-slate-600">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
