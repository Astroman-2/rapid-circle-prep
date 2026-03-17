import React, { useState } from 'react';

const WhatYouWillDo = () => {
  const [reactions, setReactions] = useState({ fire: 0, heart: 0, wow: 0, clap: 0 });

  const handleReaction = (type) => {
    setReactions(prev => ({ ...prev, [type]: prev[type] + 1 }));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-12 animate-fadeIn">
      <section className="space-y-6">
        <h2 className="text-4xl font-extrabold tracking-tight text-white">Transformation & Documentation Playbook</h2>
        <img src="https://source.unsplash.com/featured/?automation,agile" alt="Transformation" className="w-full h-64 object-cover rounded-2xl shadow-2xl" />
        <p className="text-lg leading-relaxed text-slate-300">
          As a Technical Writer at Rapid Circle, you aren't just writing manuals; you are building the **Transformation Toolkit**.
          You'll bridge the gap between complex engineering workflows and leadership-ready insights using SAFe methodologies.
        </p>
      </section>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
          <h3 className="text-emerald-400 font-bold mb-3">Core Deliverables</h3>
          <ul className="space-y-2 text-slate-400 text-sm">
            <li>• End-to-end playbooks & SOPs</li>
            <li>• Leadership-ready Dashboards (Power BI)</li>
            <li>• Structured Transformation Frameworks</li>
          </ul>
        </div>
        <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
          <h3 className="text-blue-400 font-bold mb-3">Stakeholder Synergy</h3>
          <p className="text-slate-400 text-sm italic">"Partnering with SMEs, Architects, and Product Managers to validate technical deliveries."</p>
        </div>
      </div>

      <div className="flex justify-center space-x-6 py-8 border-y border-slate-800">
        <button onClick={() => handleReaction('fire')} className="group flex flex-col items-center">
          <span className="text-2xl group-hover:scale-125 transition-transform">🔥</span>
          <span className="text-xs mt-1 text-slate-500">{reactions.fire}</span>
        </button>
        <button onClick={() => handleReaction('heart')} className="group flex flex-col items-center">
          <span className="text-2xl group-hover:scale-125 transition-transform">❤️</span>
          <span className="text-xs mt-1 text-slate-500">{reactions.heart}</span>
        </button>
        <button onClick={() => handleReaction('clap')} className="group flex flex-col items-center">
          <span className="text-2xl group-hover:scale-125 transition-transform">👏</span>
          <span className="text-xs mt-1 text-slate-500">{reactions.clap}</span>
        </button>
      </div>
    </div>
  );
};

export default WhatYouWillDo;