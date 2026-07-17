import React from 'react';
import { expertise } from '../data/skillsData';

const SkillsPage = () => {
  return (
    // Uniform container size: max-w-5xl aur p-8
    <div className="max-w-5xl mx-auto p-8 bg-slate-50">
      <h2 className="text-3xl font-bold text-slate-800 mb-8 border-l-4 border-blue-600 pl-4">
        Technical Expertise
      </h2>
      
      {/* Cards Grid */}
      <div className="grid md:grid-cols-3 gap-6">
        {expertise.technical.map((group, i) => (
          <div 
            key={i} 
            className="group p-6 bg-white border border-slate-200 rounded-xl shadow-sm 
            transition-all duration-300 ease-in-out 
            hover:shadow-xl hover:-translate-y-2 hover:border-blue-300 cursor-default"
          >
            <h3 className="font-bold text-lg text-slate-800 mb-4 border-b pb-2 group-hover:text-blue-700 transition-colors">
              {group.category}
            </h3>
            <ul className="space-y-2 text-slate-600 text-sm">
              {group.items.map((item, j) => (
                <li key={j} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkillsPage;