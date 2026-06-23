import React from 'react';
import { apolloConfig } from '../data/apolloConfig';

const Footer = () => {
  return (
    <footer className="bg-blue-950 text-white pt-12 pb-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <img src="/src/assets/logo.png" alt="Logo" className="w-8 h-8 bg-white rounded-full p-0.5" 
                onError={(e) => { e.target.style.display = 'none'; }} />
              {apolloConfig.schoolName}
            </h3>
            <p className="text-blue-200 mb-4">{apolloConfig.tagline}</p>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-red-500">Quick Links</h4>
            <ul className="space-y-2 text-blue-200">
              <li><a href="/" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="/about" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="/academic" className="hover:text-white transition-colors">Academic Streams</a></li>
              <li><a href="/gallery" className="hover:text-white transition-colors">Gallery</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-red-500">Contact Us</h4>
            <ul className="space-y-2 text-blue-200">
              <li>{apolloConfig.contact.address}</li>
              <li>Phone: {apolloConfig.contact.phone}</li>
              <li>Email: {apolloConfig.contact.email}</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-blue-900 pt-6 text-center text-sm text-blue-400">
          &copy; {new Date().getFullYear()} {apolloConfig.schoolName}. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
