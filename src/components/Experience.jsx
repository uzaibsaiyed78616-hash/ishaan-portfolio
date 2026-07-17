import React from 'react';
import { experience } from '../data/experienceData';

const Experience = () => {
  return (
    <div className="max-w-5xl mx-auto p-8 bg-slate-50">
      <h2 className="text-3xl font-bold text-slate-800 mb-8 border-l-4 border-blue-600 pl-4">
        Professional Experience
      </h2>
      
      <div className="grid gap-6 md:grid-cols-2">
        {experience.map((exp, index) => (
          <div 
            key={index} 
            className="group p-6 bg-white border border-slate-200 rounded-xl shadow-sm 
            transition-all duration-300 ease-in-out 
            hover:shadow-xl hover:-translate-y-2 hover:border-blue-300 cursor-default"
          >
            <h1 className="font-bold text-lg text-slate-900 group-hover:text-blue-900 transition-colors">
              {exp.role}
            </h1>
            <p className="text-md text-blue-600 font-semibold mt-1">{exp.institution}</p>
            <p className="text-xs text-slate-400 italic mt-2">{exp.duration}</p>
            
            <ul className="mt-4 space-y-2">
              {exp.responsibilities.map((resp, i) => (
                <li key={i} className="text-slate-600 text-sm flex items-start">
                  <span className="mr-2 text-blue-500">•</span> {resp}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Experience;