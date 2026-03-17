import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-slate-900 border-b border-slate-800 p-4 shadow-lg">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
          Rapid Circle Prep
        </Link>
        <div className="space-x-6">
          <Link to="/" className="text-slate-300 hover:text-blue-400 transition-colors">What You'll Do</Link>
          <Link to="/looking-for" className="text-slate-300 hover:text-blue-400 transition-colors">Who They Want</Link>
          <Link to="/preferred" className="text-slate-300 hover:text-blue-400 transition-colors">Skills</Link>
          <Link to="/mock-interview" className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-md transition-all">
            Mock Interview
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;