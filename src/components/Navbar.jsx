import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, GraduationCap } from 'lucide-react';
import { apolloConfig } from '../data/apolloConfig';
import logo from '../assets/logo.png';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';
  const isSolid = !isHome || scrolled;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Academic', path: '/academic' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header 
      className={`fixed top-0 w-full z-50 transition-all duration-500 border-b ${
        isSolid ? 'bg-white/90 backdrop-blur-md shadow-sm border-slate-200 py-1.5' : 'bg-transparent border-transparent py-4'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          
          {/* Logo Section */}
          <Link to="/" className="flex items-center gap-3 z-50">
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
              className="flex items-center"
            >
              <img 
                src={logo} 
                alt="Apollo Convent Logo" 
                className="w-10 h-10 md:w-12 md:h-12 object-contain"
                onError={(e) => {
                  e.target.onerror = null; 
                  e.target.src = "https://ui-avatars.com/api/?name=AC&background=0A192F&color=fff";
                }}
              />
            </motion.div>
            <div className="flex flex-col">
              <span className={`font-black text-lg md:text-2xl leading-none tracking-widest transition-colors ${isSolid ? 'text-blue-950' : 'text-white drop-shadow-md'}`}>
                Apollo Convent
              </span>
              <span className={`text-[10px] md:text-xs font-black uppercase tracking-[0.3em] transition-colors mt-1 ${isSolid ? 'text-red-600' : 'text-yellow-400 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]'}`}>
                Hr. Sec. School
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <ul className="flex items-center gap-6">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.path}
                    className={`relative font-bold text-base md:text-lg transition-colors uppercase tracking-wider ${
                      isSolid 
                        ? (location.pathname === link.path ? 'text-blue-950' : 'text-slate-600 hover:text-blue-950')
                        : (location.pathname === link.path ? 'text-yellow-300 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]' : 'text-yellow-400 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] hover:text-yellow-200')
                    }`}
                  >
                    {link.name}
                    {location.pathname === link.path && (
                      <motion.div 
                        layoutId="underline"
                        className={`absolute left-0 -bottom-2 w-full h-0.5 ${isSolid ? 'bg-red-600' : 'bg-yellow-300'}`}
                      />
                    )}
                  </Link>
                </li>
              ))}
            </ul>

            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link 
                to="/admission"
                className="bg-yellow-400 hover:bg-yellow-300 text-blue-950 px-5 py-2 md:px-6 md:py-2.5 rounded-full font-bold shadow-md flex items-center gap-2 transition-all inline-flex text-xs uppercase tracking-widest"
              >
                Admission Open
              </Link>
            </motion.div>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className={`md:hidden z-50 p-2 transition-colors ${isSolid ? 'text-blue-950' : 'text-white drop-shadow-md'}`}
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white shadow-xl md:hidden flex flex-col"
          >
            <ul className="flex flex-col py-4">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={`block px-6 py-3 font-medium border-b border-gray-100 ${
                      location.pathname === link.path ? 'text-red-600 bg-red-50' : 'text-blue-900'
                    }`}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
              <li className="px-6 py-4">
                <Link 
                  to="/admission" 
                  onClick={() => setIsOpen(false)}
                  className="w-full bg-red-600 text-white px-6 py-3 rounded-md font-bold flex items-center justify-center gap-2 shadow-md hover:bg-red-700 transition-colors"
                >
                  <GraduationCap size={20} />
                  Admission Open 2026-27
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
