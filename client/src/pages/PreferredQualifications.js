import React from 'react';

const PreferredQualifications = () => {
  const resources = [
    { name: 'Azure DevOps Documentation', url: 'https://learn.microsoft.com/en-us/azure/devops/' },
    { name: 'Power Automate Best Practices', url: 'https://learn.microsoft.com/en-us/power-automate/' },
    { name: 'SAFe for Teams & Deliveries', url: 'https://scaledagileframework.com/' },
    { name: 'Microsoft 365 Enterprise Wiki', url: 'https://learn.microsoft.com/en-us/microsoft-365/' }
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-12 animate-fadeIn">
      <header className="border-l-4 border-blue-500 pl-6">
        <h2 className="text-3xl font-bold text-white">Preferred Qualifications & References</h2>
        <p className="text-slate-400 mt-2">Deep-dive into the Microsoft Ecosystem and Transformation Frameworks.</p>
      </header>

      <div className="grid md:grid-cols-2 gap-8">
        <section className="bg-slate-900/50 p-8 rounded-2xl border border-slate-800 hover:border-blue-500/50 transition-all">
          <h3 className="text-xl font-semibold mb-6 text-blue-400">Knowledge Hub</h3>
          <ul className="space-y-4">
            {resources.map((res, i) => (
              <li key={i} className="flex items-center space-x-3">
                <span className="text-blue-500">🔗</span>
                <a href={res.url} target="_blank" rel="noreferrer" className="text-slate-300 hover:text-white hover:underline underline-offset-4">{res.name}</a>
              </li>
            ))}
          </ul>
        </section>

        <section className="bg-gradient-to-br from-slate-900 to-slate-800 p-8 rounded-2xl border border-slate-700">
          <h3 className="text-xl font-semibold mb-4 text-emerald-400">The 'Docs-as-Code' Advantage</h3>
          <p className="text-sm text-slate-400 leading-relaxed">
            Leveraging your experience with **DITA XML** and **PostgreSQL architecture** allows you to automate the documentation lifecycle. 
            At Rapid Circle, this translates to building dynamic playbooks that update via CI/CD pipelines.
          </p>
          <div className="mt-6 p-4 bg-slate-950 rounded-lg border border-slate-800 text-xs font-mono text-emerald-500">
            $ git commit -m "feat: automate transformation toolkit updates"
          </div>
        </section>
      </div>
    </div>
  );
};

export default PreferredQualifications;