import React from 'react';
import { motion } from 'framer-motion';

const images = [
  "https://images.unsplash.com/photo-1577896851231-70ef18881754?w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=800&auto=format&fit=crop"
];

const Gallery = () => {
  return (
    <section className="min-h-[calc(100vh-80px)] flex flex-col justify-center py-10 bg-slate-50">
      <div className="container mx-auto px-4 w-full">
        <div className="text-center mb-8">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-black text-blue-950 mb-3"
          >
            Campus <span className="text-red-600">Gallery</span>
          </motion.h2>
          <p className="text-slate-600 font-semibold text-[13px] md:text-sm max-w-xl mx-auto">Glimpses of life, learning, and events at Apollo Convent.</p>
        </div>

        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {images.map((src, index) => (
              <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="relative group rounded-[1.25rem] overflow-hidden shadow-sm hover:shadow-xl h-40 md:h-48 lg:h-56 cursor-pointer border border-slate-200 transition-all duration-500"
            >
              <img 
                src={src} 
                alt={`Gallery ${index + 1}`} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-950/90 via-blue-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute bottom-0 left-0 p-5 transform translate-y-6 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end h-full">
                <span className="inline-block px-3 py-1 bg-cyan-400 text-blue-950 text-[9px] font-black uppercase tracking-[0.2em] rounded-full mb-2 shadow-lg w-fit">Explore</span>
                <h4 className="text-white font-bold text-sm drop-shadow-md">Campus Life {index + 1}</h4>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
