import React from 'react';
import { patentsData } from '../data/DesignPatentData';

const DesignPatentPage = () => {
  return (
    <div className="max-w-5xl mx-auto p-8 bg-slate-50">
      <h2 className="text-3xl font-bold text-slate-800 mb-8 border-l-4 border-blue-600 pl-4">
        Patents & Copyrights
      </h2>
      
      <div className="grid gap-6 md:grid-cols-2">
        {patentsData.map((patent) => (
          <div 
            key={patent.id} 
            className="group p-6 bg-white border border-slate-200 rounded-xl shadow-sm 
            transition-all duration-300 ease-in-out 
            hover:shadow-xl hover:-translate-y-2 hover:border-blue-300 cursor-default"
          >
            <h3 className="font-bold text-lg text-slate-800 group-hover:text-blue-700 transition-colors">
              {patent.title}
            </h3>
            <p className="text-sm text-slate-500 mt-2 font-medium">
              Number: <span className="text-slate-700">{patent.number}</span>
            </p>
            <div className="flex justify-between items-center mt-4">
              <span className={`px-3 py-1 text-xs font-semibold rounded-full ${patent.country === 'India' ? 'bg-orange-100 text-orange-700' : 'bg-green-100 text-green-700'}`}>
                {patent.country}
              </span>
              <span className="text-xs text-slate-400 italic">{patent.date}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DesignPatentPage;