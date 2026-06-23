import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GraduationCap, ChevronRight, CheckCircle } from 'lucide-react';
import Confetti from 'react-confetti';

const Admission = () => {
  const [formData, setFormData] = useState({
    studentName: '',
    dob: '',
    parentName: '',
    phone: '',
    email: '',
    classApplying: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [windowSize, setWindowSize] = useState({ width: window.innerWidth, height: window.innerHeight });

  useEffect(() => {
    const handleResize = () => setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const validate = () => {
    let newErrors = {};

    const nameRegex = /^[a-zA-Z\s]+$/;
    if (!formData.studentName) {
      newErrors.studentName = 'Student name is required';
    } else if (!nameRegex.test(formData.studentName)) {
      newErrors.studentName = 'Only text allowed';
    }

    if (!formData.parentName) {
      newErrors.parentName = 'Parent name is required';
    } else if (!nameRegex.test(formData.parentName)) {
      newErrors.parentName = 'Only text allowed';
    }

    const phoneRegex = /^\d{10}$/;
    if (!formData.phone) {
      newErrors.phone = 'Phone number is required';
    } else if (!phoneRegex.test(formData.phone)) {
      newErrors.phone = 'Must be exactly 10 digits';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Invalid email address';
    }

    if (!formData.dob) {
      newErrors.dob = 'Date of birth is required';
    } else {
      const birthDate = new Date(formData.dob);
      const today = new Date();
      let age = today.getFullYear() - birthDate.getFullYear();
      const m = today.getMonth() - birthDate.getMonth();
      if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
        age--;
      }
      if (age < 3) {
        newErrors.dob = 'Not eligible (Must be at least 3 years old)';
      }
    }

    if (!formData.classApplying) {
      newErrors.classApplying = 'Please select a class';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'phone' && value && !/^\d*$/.test(value)) return;
    
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitted(true);
    }
  };

  return (
    <section className="min-h-[calc(100vh-80px)] bg-slate-50 flex flex-col justify-center py-10 px-4 relative">
      {isSubmitted && <Confetti width={windowSize.width} height={windowSize.height} recycle={false} numberOfPieces={500} />}
      
      <div className="absolute top-0 left-0 w-full h-[40vh] bg-blue-900 -z-10"></div>
      
      <div className="max-w-5xl w-full mx-auto grid grid-cols-1 lg:grid-cols-5 gap-0 bg-white shadow-2xl rounded-2xl overflow-hidden z-10">
        
        {/* Left Side: Information & Branding */}
        <div className="lg:col-span-2 p-8 md:p-10 bg-blue-900 relative flex flex-col justify-between border-r border-blue-800">
          
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 text-yellow-400 text-[10px] font-bold tracking-[0.2em] mb-6 uppercase"
            >
              <span className="w-6 h-px bg-yellow-500"></span> Admissions 2026-27
            </motion.div>

            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-3xl md:text-4xl font-light text-white mb-4 leading-tight tracking-tight"
            >
              Begin Your <br />
              <span className="font-bold text-cyan-400">Journey Here</span>
            </motion.h2>

            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-blue-100 text-sm md:text-base font-light leading-relaxed mb-8"
            >
              Join a community dedicated to academic excellence, innovation, and holistic development. Experience education that transforms.
            </motion.p>
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="space-y-5 mt-4"
          >
            {[
              { title: "World-Class Faculty", desc: "Learn from the best educators in the region." },
              { title: "Modern Facilities", desc: "State-of-the-art laboratories & sports complexes." },
              { title: "Holistic Growth", desc: "Rigorous academics paired with strong values." }
            ].map((feature, idx) => (
              <div key={idx} className="flex items-start gap-4">
                <div className="mt-1 text-cyan-400">
                  <GraduationCap size={20} strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="text-white font-medium text-base mb-1">{feature.title}</h4>
                  <p className="text-xs text-blue-200 font-light">{feature.desc}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right Side: The Form */}
        <div className="lg:col-span-3 p-8 md:p-10 bg-white relative">
          <AnimatePresence>
            {isSubmitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center py-10"
              >
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1, rotate: [0, 10, -10, 0] }}
                  transition={{ delay: 0.2, type: 'spring', duration: 0.6 }}
                  className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-6"
                >
                  <CheckCircle size={48} className="text-green-500" />
                </motion.div>
                <h3 className="text-3xl font-black text-blue-900 mb-4">Congratulations!</h3>
                <p className="text-slate-600 text-lg mb-8 max-w-sm">
                  Admission process completed successfully for <br/><span className="font-bold text-blue-950 uppercase">{formData.classApplying}</span> class.
                </p>
                <button 
                  onClick={() => {
                    setIsSubmitted(false);
                    setFormData({ studentName: '', dob: '', parentName: '', phone: '', email: '', classApplying: '' });
                  }}
                  className="px-8 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-full transition-colors text-sm uppercase tracking-widest"
                >
                  Submit Another
                </button>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <h3 className="text-2xl md:text-3xl font-black text-blue-900 mb-2 tracking-tight">Application Form</h3>
                <p className="text-slate-500 mb-8 font-medium text-sm md:text-base">Fill in the details below to request a callback from our team.</p>
                
                <form className="space-y-5" onSubmit={handleSubmit}>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="relative">
                      <label className="block text-[10px] font-semibold text-slate-500 uppercase tracking-widest mb-1">Student Name</label>
                      <input name="studentName" value={formData.studentName} onChange={handleChange} type="text" className={`w-full bg-transparent border-b-2 ${errors.studentName ? 'border-red-500' : 'border-slate-200'} py-2 focus:border-slate-900 outline-none transition-colors font-medium text-slate-900 text-sm`} placeholder="John Doe" />
                      {errors.studentName && <span className="absolute -bottom-4 left-0 text-[10px] text-red-500 font-bold">{errors.studentName}</span>}
                    </div>
                    
                    <div className="relative">
                      <label className="block text-[10px] font-semibold text-slate-500 uppercase tracking-widest mb-1">Date of Birth</label>
                      <input name="dob" value={formData.dob} onChange={handleChange} type="text" onFocus={(e) => e.target.type = 'date'} onBlur={(e) => e.target.value === '' && (e.target.type = 'text')} className={`w-full bg-transparent border-b-2 ${errors.dob ? 'border-red-500' : 'border-slate-200'} py-2 focus:border-slate-900 outline-none transition-colors font-medium text-slate-900 text-sm`} placeholder="DD/MM/YYYY" />
                      {errors.dob && <span className="absolute -bottom-4 left-0 text-[10px] text-red-500 font-bold">{errors.dob}</span>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
                    <div className="relative">
                      <label className="block text-[10px] font-semibold text-slate-500 uppercase tracking-widest mb-1">Parent / Guardian Name</label>
                      <input name="parentName" value={formData.parentName} onChange={handleChange} type="text" className={`w-full bg-transparent border-b-2 ${errors.parentName ? 'border-red-500' : 'border-slate-200'} py-2 focus:border-slate-900 outline-none transition-colors font-medium text-slate-900 text-sm`} placeholder="Jane Doe" />
                      {errors.parentName && <span className="absolute -bottom-4 left-0 text-[10px] text-red-500 font-bold">{errors.parentName}</span>}
                    </div>
                    
                    <div className="relative">
                      <label className="block text-[10px] font-semibold text-slate-500 uppercase tracking-widest mb-1">Phone Number (10 Digits)</label>
                      <input name="phone" value={formData.phone} onChange={handleChange} maxLength="10" type="tel" className={`w-full bg-transparent border-b-2 ${errors.phone ? 'border-red-500' : 'border-slate-200'} py-2 focus:border-slate-900 outline-none transition-colors font-medium text-slate-900 text-sm`} placeholder="9876543210" />
                      {errors.phone && <span className="absolute -bottom-4 left-0 text-[10px] text-red-500 font-bold">{errors.phone}</span>}
                    </div>
                  </div>

                  <div className="relative pt-2">
                    <label className="block text-[10px] font-semibold text-slate-500 uppercase tracking-widest mb-1">Email Address</label>
                    <input name="email" value={formData.email} onChange={handleChange} type="email" className={`w-full bg-transparent border-b-2 ${errors.email ? 'border-red-500' : 'border-slate-200'} py-2 focus:border-slate-900 outline-none transition-colors font-medium text-slate-900 text-sm`} placeholder="hello@example.com" />
                    {errors.email && <span className="absolute -bottom-4 left-0 text-[10px] text-red-500 font-bold">{errors.email}</span>}
                  </div>

                  <div className="relative pt-2">
                    <label className="block text-[10px] font-semibold text-slate-500 uppercase tracking-widest mb-1">Class Applying For</label>
                    <select name="classApplying" value={formData.classApplying} onChange={handleChange} className={`w-full bg-transparent border-b-2 ${errors.classApplying ? 'border-red-500' : 'border-slate-200'} py-2 focus:border-slate-900 outline-none transition-colors font-medium text-slate-900 text-sm appearance-none cursor-pointer`}>
                      <option value="" disabled>Select a class</option>
                      <option value="Pre-Primary">Pre-Primary (Nursery - UKG)</option>
                      <option value="Primary">Primary (Class 1 - 5)</option>
                      <option value="Middle">Middle (Class 6 - 8)</option>
                      <option value="High School">High School (Class 9 - 10)</option>
                      <option value="Senior Secondary">Senior Secondary (Class 11 - 12)</option>
                    </select>
                    <div className="absolute right-0 bottom-3 pointer-events-none text-slate-400">
                      <ChevronRight size={16} className="transform rotate-90" />
                    </div>
                    {errors.classApplying && <span className="absolute -bottom-4 left-0 text-[10px] text-red-500 font-bold">{errors.classApplying}</span>}
                  </div>

                  <div className="pt-6">
                    <motion.button 
                      type="submit"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full bg-yellow-400 hover:bg-yellow-300 text-blue-950 font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-3 text-sm tracking-widest uppercase group shadow-md"
                    >
                      Submit Application
                    </motion.button>
                    <p className="text-center text-[10px] text-slate-400 mt-4 font-medium">
                      By submitting, you agree to our admission policies and consent to be contacted.
                    </p>
                  </div>

                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Admission;
