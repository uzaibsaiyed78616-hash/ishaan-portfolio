import { conferences } from '../data/conferenceData';

const ConferencePage = () => {
  return (
    <div className="max-w-5xl mx-auto p-10 bg-slate-50 min-h-screen">
      <h2 className="text-4xl font-bold mb-12 border-l-4 border-blue-600 pl-4 text-slate-900">
        Conference Presentations & Research
      </h2>
      
      <div className="space-y-6">
        {conferences.map((conf, i) => (
          <div 
            key={i} 
            className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm transition-all duration-300 hover:shadow-xl hover:border-blue-500 hover:-translate-y-1"
          >
            <h3 className="text-xl font-bold text-slate-800">{conf.title}</h3>
            <div className="mt-4 grid md:grid-cols-2 gap-2 text-sm text-slate-600">
              <p><span className="font-semibold text-blue-700">Event:</span> {conf.event}</p>
              <p><span className="font-semibold text-blue-700">Date:</span> {conf.date}</p>
              <p><span className="font-semibold text-blue-700">Location:</span> {conf.location}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ConferencePage;