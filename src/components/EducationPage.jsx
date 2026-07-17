import React from 'react';
import { education } from '../data/educationData';

const EducationPage = () => {
  return (
    // Uniform size container
    <div className="max-w-5xl mx-auto p-8 bg-slate-50">
      <h2 className="text-3xl font-bold text-slate-800 mb-8 border-l-4 border-blue-600 pl-4">
        Educational Journey
      </h2>
      
      <div className="space-y-8">
        {education.map((edu, i) => (
          <div key={i} className="flex gap-6 group">
            {/* Timeline Dot */}
            <div className="flex flex-col items-center">
              <div className="w-4 h-4 bg-blue-600 rounded-full group-hover:scale-125 transition-transform duration-300"></div>
              <div className="w-0.5 h-full bg-blue-200 mt-2"></div>
            </div>
            
            {/* Content Card */}
            <div className="pb-8 group-hover:-translate-y-1 transition-all duration-300">
              <h3 className="text-lg font-bold text-slate-800 group-hover:text-blue-700 transition-colors">
                {edu.degree}
              </h3>
              <p className="text-blue-600 font-semibold text-sm mt-1">{edu.institution}</p>
              <div className="flex gap-4 mt-2 text-xs text-slate-500">
                <span className="bg-white border border-slate-200 px-2 py-0.5 rounded shadow-sm">
                  {edu.year}
                </span>
                {edu.grade && (
                  <span className="text-emerald-600 font-semibold border border-emerald-100 bg-emerald-50 px-2 py-0.5 rounded">
                    {edu.grade}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EducationPage;