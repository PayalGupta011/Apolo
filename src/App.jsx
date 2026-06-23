import React, { Suspense, lazy } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import logo from './assets/logo.png';

// Lazy load components
const Home = lazy(() => import('./components/Home'));
const About = lazy(() => import('./components/About'));
const Academic = lazy(() => import('./components/Academic'));
const Gallery = lazy(() => import('./components/Gallery'));
const Contact = lazy(() => import('./components/Contact'));
const Admission = lazy(() => import('./components/Admission'));

// Loading fallback
const PageLoader = () => (
  <div className="fixed inset-0 bg-slate-50 z-[100] flex flex-col items-center justify-center min-h-screen">
    <div className="relative flex items-center justify-center">
      <div className="absolute w-28 h-28 border-4 border-slate-200 border-t-blue-900 rounded-full animate-spin"></div>
      <img src={logo} alt="Loading..." className="w-14 h-14 object-contain animate-pulse" />
    </div>
    <h2 className="mt-8 text-blue-950 font-black tracking-widest uppercase text-sm animate-pulse">Loading</h2>
  </div>
);

function App() {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans text-slate-800">
      <Navbar />
      
      <main className={`flex-grow ${isHome ? '' : 'pt-20'}`}>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/academic" element={<Academic />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/admission" element={<Admission />} />
          </Routes>
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}

export default App;
