import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => (
  <nav className="sticky top-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-800 px-6 py-4">
    <div className="flex justify-between items-center max-w-7xl mx-auto">
      <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
        Rapid Circle Prep
      </h1>
      <div className="space-x-8 text-sm font-medium text-slate-400">
        <Link to="/" className="hover:text-white transition-colors">What You Will Do</Link>
        <Link to="/looking-for" className="hover:text-white transition-colors">What We're Looking For</Link>
        <Link to="/preferred" className="hover:text-white transition-colors">Preferred Qualifications</Link>
      </div>
    </div>
  </nav>
);

export default Navbar;