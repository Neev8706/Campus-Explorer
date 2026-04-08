import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Instagram, Twitter, Facebook, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-slate-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 gradient-bg rounded-lg flex items-center justify-center">
                <MapPin className="text-white w-5 h-5" />
              </div>
              <span className="font-bold text-xl tracking-tight text-slate-900">Campus Explorer</span>
            </Link>
            <p className="text-slate-500 text-sm leading-relaxed">
              Your ultimate guide to food, nightlife, and accommodation around campus. Built by students, for students.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link to="/explore" className="text-slate-500 hover:text-brand-primary text-sm transition-colors">Explore Map</Link></li>
              <li><Link to="/food" className="text-slate-500 hover:text-brand-primary text-sm transition-colors">Food Spots</Link></li>
              <li><Link to="/nightlife" className="text-slate-500 hover:text-brand-primary text-sm transition-colors">Nightlife</Link></li>
              <li><Link to="/hostels" className="text-slate-500 hover:text-brand-primary text-sm transition-colors">Student Housing</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-6">Support</h4>
            <ul className="space-y-4">
              <li><Link to="/help" className="text-slate-500 hover:text-brand-primary text-sm transition-colors">Help Center</Link></li>
              <li><Link to="/privacy" className="text-slate-500 hover:text-brand-primary text-sm transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="text-slate-500 hover:text-brand-primary text-sm transition-colors">Terms of Service</Link></li>
              <li><Link to="/contact" className="text-slate-500 hover:text-brand-primary text-sm transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-6">Stay Connected</h4>
            <div className="flex gap-4 mb-6">
              <a href="#" className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 hover:text-brand-primary hover:bg-brand-primary/10 transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 hover:text-brand-primary hover:bg-brand-primary/10 transition-all">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 hover:text-brand-primary hover:bg-brand-primary/10 transition-all">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
            <div className="relative">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="w-full pl-4 pr-12 py-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-brand-primary text-sm"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 gradient-bg rounded-lg flex items-center justify-center text-white shadow-lg shadow-brand-primary/20">
                <Mail className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-400 text-xs">
            © 2026 Campus Explorer. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-xs text-slate-400">
            Made with <span className="text-brand-primary">❤️</span> for Jain University Students
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
