import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, MessagesSquare } from 'lucide-react';
import { apolloConfig } from '../data/apolloConfig';

const Contact = () => {
  return (
    <section className="min-h-[calc(100vh-80px)] flex flex-col justify-center py-10 bg-slate-50">
      <div className="container mx-auto px-4 w-full">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center justify-center p-2.5 bg-blue-100 rounded-full mb-3 text-blue-900 shadow-sm"
          >
            <MessagesSquare size={20} />
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-black text-blue-950 mb-3 leading-tight"
          >
            Get in <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">Touch</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-sm text-slate-600 leading-relaxed font-medium"
          >
            Whether you have a question about admissions, fees, or anything else, our team is ready to answer all your questions.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 max-w-5xl mx-auto px-4">
          
          {/* Contact Information Cards (Left Side) */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-4"
          >
            {[
              { icon: MapPin, title: "Visit Us", desc: apolloConfig.contact.address, color: "text-red-500", bg: "bg-red-50" },
              { icon: Phone, title: "Call Us", desc: apolloConfig.contact.phone, color: "text-blue-500", bg: "bg-blue-50" },
              { icon: Mail, title: "Email Us", desc: apolloConfig.contact.email, color: "text-amber-500", bg: "bg-amber-50" },
              { icon: Clock, title: "Office Hours", desc: "Monday - Saturday\n8:00 AM - 4:00 PM", color: "text-emerald-500", bg: "bg-emerald-50" }
            ].map((item, index) => (
              <div key={index} className="bg-white p-3.5 md:p-4 rounded-2xl shadow-sm border border-slate-100 flex gap-4 items-center group hover:shadow-md transition-shadow">
                <div className={`p-2.5 rounded-xl ${item.bg} ${item.color} group-hover:scale-110 transition-transform duration-300`}>
                  <item.icon size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-base text-blue-950 mb-0.5">{item.title}</h4>
                  <p className="text-slate-600 font-semibold text-xs whitespace-pre-line leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Contact Form (Right Side) */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3 bg-blue-950 p-6 md:p-8 rounded-[1.5rem] shadow-xl relative overflow-hidden text-white flex flex-col justify-center"
          >
            {/* Background design elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-800 rounded-full blur-3xl opacity-50 -z-10 translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-cyan-800 rounded-full blur-3xl opacity-50 -z-10 -translate-x-1/2 translate-y-1/2"></div>
            
            <div className="relative z-10">
              <h3 className="text-xl font-bold mb-5">Send us a Message</h3>
              
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-semibold text-blue-200 mb-1.5 uppercase tracking-wider">First Name</label>
                    <input type="text" className="w-full px-4 py-2.5 bg-white/10 border border-white/20 rounded-xl focus:ring-2 focus:ring-cyan-400 focus:border-transparent outline-none transition-all text-sm text-white placeholder-blue-300 backdrop-blur-sm" placeholder="John" />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-blue-200 mb-1.5 uppercase tracking-wider">Last Name</label>
                    <input type="text" className="w-full px-4 py-2.5 bg-white/10 border border-white/20 rounded-xl focus:ring-2 focus:ring-cyan-400 focus:border-transparent outline-none transition-all text-sm text-white placeholder-blue-300 backdrop-blur-sm" placeholder="Doe" />
                  </div>
                </div>
                
                <div>
                  <label className="block text-[11px] font-semibold text-blue-200 mb-1.5 uppercase tracking-wider">Email Address</label>
                  <input type="email" className="w-full px-4 py-2.5 bg-white/10 border border-white/20 rounded-xl focus:ring-2 focus:ring-cyan-400 focus:border-transparent outline-none transition-all text-sm text-white placeholder-blue-300 backdrop-blur-sm" placeholder="john@example.com" />
                </div>
                
                <div>
                  <label className="block text-[11px] font-semibold text-blue-200 mb-1.5 uppercase tracking-wider">Your Message</label>
                  <textarea rows="4" className="w-full px-4 py-2.5 bg-white/10 border border-white/20 rounded-xl focus:ring-2 focus:ring-cyan-400 focus:border-transparent outline-none transition-all text-sm text-white placeholder-blue-300 backdrop-blur-sm resize-none" placeholder="How can we help you today?"></textarea>
                </div>
                
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white font-bold py-3 rounded-xl shadow-[0_5px_15px_rgba(6,182,212,0.3)] transition-all mt-3 flex items-center justify-center gap-2 text-sm tracking-wide"
                >
                  <Send size={16} />
                  Send Message
                </motion.button>
              </form>
            </div>
          </motion.div>



        </div>
      </div>
    </section>
  );
};

export default Contact;
