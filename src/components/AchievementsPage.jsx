import React from 'react';
import { achievementsData } from '../data/achievementsData';

const AchievementsPage = () => {
  return (
    <div className="max-w-5xl mx-auto p-8 bg-slate-50">
      <h2 className="text-3xl font-bold text-slate-800 mb-8 border-l-4 border-purple-600 pl-4">
        Certifications & Achievements
      </h2>
      
      {/* Layout same as PatentsPage (grid gap-6 md:grid-cols-2) */}
      <div className="grid gap-6 md:grid-cols-2">
        {achievementsData.map((item) => (
          <div 
            key={item.id} 
            className="group p-6 bg-white border border-slate-200 rounded-xl shadow-sm 
            transition-all duration-300 ease-in-out 
            hover:shadow-xl hover:-translate-y-2 hover:border-purple-300 cursor-default"
          >
            <h3 className="font-bold text-lg text-slate-800 group-hover:text-purple-700 transition-colors">
              {item.title}
            </h3>
            <p className="text-sm text-slate-500 mt-2 font-medium">
              Issued by: <span className="text-slate-700">{item.issuer}</span>
            </p>
            <div className="flex justify-end mt-4">
              <span className="text-xs text-slate-400 italic">Date: {item.date}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AchievementsPage;