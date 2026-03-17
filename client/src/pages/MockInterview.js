import React, { useState } from 'react';

const MockInterview = () => {
  const questions = [
    { id: 1, q: "How do you ensure documentation readiness within a SAFe Release Train (ART)?", tip: "Focus on Definition of Done (DoD) and Sprint-level validation." },
    { id: 2, q: "Describe a time you simplified a complex technical concept for a leadership dashboard.", tip: "Use the STAR method: Situation, Task, Action, Result." },
    { id: 3, q: "How would you use Power Automate to streamline the 'Transformation Toolkit' updates?", tip: "Mention Azure DevOps triggers and SharePoint integration." }
  ];

  const [current, setCurrent] = useState(0);

  return (
    <div className="max-w-3xl mx-auto py-12">
      <h2 className="text-3xl font-bold mb-8 text-white">Mock Interview: Role Simulation</h2>
      <div className="bg-slate-900 border border-slate-800 p-10 rounded-3xl shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-1 h-full bg-blue-500"></div>
        <span className="text-blue-400 font-mono text-xs uppercase tracking-widest">Question {current + 1}</span>
        <h3 className="text-2xl mt-4 mb-6 text-slate-100">{questions[current].q}</h3>
        
        <div className="bg-blue-500/10 border border-blue-500/20 p-4 rounded-xl mb-8">
          <p className="text-sm text-blue-300"><strong>Pro Tip:</strong> {questions[current].tip}</p>
        </div>

        <div className="flex justify-between">
          <button 
            onClick={() => setCurrent(Math.max(0, current - 1))}
            className="px-6 py-2 rounded-full border border-slate-700 text-slate-400 hover:text-white transition-all"
          >Previous</button>
          <button 
            onClick={() => setCurrent(Math.min(questions.length - 1, current + 1))}
            className="px-8 py-2 rounded-full bg-blue-600 text-white font-bold hover:bg-blue-500 shadow-lg shadow-blue-900/20 transition-all"
          >Next Question</button>
        </div>
      </div>
    </div>
  );
};

export default MockInterview;