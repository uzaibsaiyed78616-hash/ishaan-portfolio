import React from 'react';
import { researchData } from '../data/researchData';

const ResearchPage = () => {
  return (
    <div className="max-w-5xl mx-auto p-8 bg-slate-50">
      <h2 className="text-3xl font-bold text-slate-800 mb-8 border-l-4 border-blue-600 pl-4">
        Research Papers & Presentations
      </h2>
      
      <div className="grid gap-6 md:grid-cols-2">
        {researchData.map((item) => (
          <div 
            key={item.id} 
            className="group p-6 bg-white border border-slate-200 rounded-xl shadow-sm 
            transition-all duration-300 ease-in-out 
            hover:shadow-xl hover:-translate-y-2 hover:border-blue-300 cursor-default"
          >
            <h3 className="font-bold text-lg text-slate-800 group-hover:text-blue-700 transition-colors">
              {item.title}
            </h3>
            <p className="text-sm text-slate-600 mt-2 font-medium">
              Venue: <span className="text-slate-800">{item.conference}</span>
            </p>
            <div className="flex justify-between items-center mt-4">
              <span className={`px-3 py-1 text-xs font-semibold rounded-full ${item.type === 'Conference' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'}`}>
                {item.type}
              </span>
              <span className="text-xs text-slate-400 italic">{item.date}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ResearchPage;