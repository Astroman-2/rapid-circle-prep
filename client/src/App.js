import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './index.css'; // This connects your Tailwind styles!
import Navbar from './components/Navbar';
import WhatYouWillDo from './pages/WhatYouWillDo';
import LookingFor from './pages/LookingFor';
import PreferredQualifications from './pages/PreferredQualifications';
import MockInterview from './pages/MockInterview';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-950 text-slate-100 font-sans">
        <Navbar />
        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<WhatYouWillDo />} />
            <Route path="/looking-for" element={<LookingFor />} />
            <Route path="/preferred" element={<PreferredQualifications />} />
            <Route path="/mock-interview" element={<MockInterview />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;