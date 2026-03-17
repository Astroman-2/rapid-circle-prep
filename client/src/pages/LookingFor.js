import React, { useState } from 'react';

const LookingFor = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);

  const mcqs = [
    {
      q: "In a SAFe environment, which artifact is essential for technical documentation readiness?",
      options: ["Program Backlog", "Definition of Done (DoD)", "Sprint Burndown", "Resource Histogram"],
      correct: 1
    },
    {
      q: "Which Microsoft tool is preferred for creating automated documentation workflows?",
      options: ["Power Automate", "PowerPoint", "Outlook", "SharePoint Designer"],
      correct: 0
    }
  ];

  const handleAnswer = (index) => {
    if (index === mcqs[currentQuestion].correct) setScore(score + 1);
    if (currentQuestion < mcqs.length - 1) setCurrentQuestion(currentQuestion + 1);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-10">
      <div className="text-center">
        <h2 className="text-3xl font-bold">Readiness Check</h2>
        <p className="text-slate-400 mt-2">Verify your technical writing & Agile knowledge</p>
      </div>

      <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800 shadow-xl">
        <span className="text-xs font-mono text-emerald-500 uppercase tracking-widest">Question {currentQuestion + 1} of {mcqs.length}</span>
        <h3 className="text-xl mt-4 mb-8 font-medium">{mcqs[currentQuestion].q}</h3>
        <div className="grid gap-4">
          {mcqs[currentQuestion].options.map((opt, i) => (
            <button 
              key={i} 
              onClick={() => handleAnswer(i)}
              className="w-full text-left p-4 rounded-xl border border-slate-700 hover:bg-slate-800 hover:border-emerald-500 transition-all"
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      <div className="flex justify-between items-center bg-slate-800/50 p-6 rounded-2xl">
        <span className="text-sm text-slate-400">Current Readiness Score:</span>
        <span className="text-2xl font-bold text-emerald-400">{Math.round((score/mcqs.length)*100)}%</span>
      </div>
    </div>
  );
};

export default LookingFor;