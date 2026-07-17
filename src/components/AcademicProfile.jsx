import { profile, publications, certifications } from '../data/portfolioData';

const AcademicProfile = () => {
  return (
    <div className="max-w-5xl mx-auto p-10 bg-slate-50 min-h-screen">
      {/* Publications */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold mb-8 border-l-4 border-blue-600 pl-4">Publications & Research</h2>
        <div className="grid gap-6">
          {publications.map((item, i) => (
            <div key={i} className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
              <span className="text-xs font-bold text-blue-500 uppercase">{item.type}</span>
              <h3 className="text-xl font-bold mt-1">{item.title}</h3>
              <p className="text-sm text-slate-500 mt-2">Date: {item.date}</p>
              {item.isbn && <p className="text-sm font-mono mt-2 bg-slate-100 p-1 inline-block">ISBN: {item.isbn}</p>}
            </div>
          ))}
        </div>
      </section>

      {/* Certifications */}
      <section>
        <h2 className="text-3xl font-bold mb-8 border-l-4 border-blue-600 pl-4">Academic Training & Certifications</h2>
        <div className="space-y-6">
          {certifications.map((item, i) => (
            <div key={i} className="bg-white p-6 rounded-lg border-l-4 border-green-500 shadow-sm">
              <h3 className="font-bold text-xl">{item.title}</h3>
              <p className="text-slate-600">{item.issuer}</p>
              <div className="flex justify-between mt-3 text-sm">
                <span>Completed: {item.date}</span>
                {item.grade && <span className="font-bold text-green-700">Grade: {item.grade}</span>}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default AcademicProfile;