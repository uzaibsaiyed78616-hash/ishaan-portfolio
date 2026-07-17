import React from 'react';

const ContactPage = () => {
  return (
    <div id="contact" className="max-w-5xl mx-auto p-8 bg-slate-50">
      <h2 className="text-3xl font-bold text-slate-800 mb-8 border-l-4 border-blue-600 pl-4">
        Get in Touch
      </h2>
      
      <div className="grid md:grid-cols-2 gap-6">
        {/* Email Section */}
        <div className="group p-6 bg-white border border-slate-200 rounded-xl shadow-sm 
             transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-2 hover:border-blue-300">
          <h3 className="font-bold text-lg text-slate-800 group-hover:text-blue-700">Official Email</h3>
          <p className="text-slate-600 mt-2">For academic collaborations and research inquiries:</p>
          <a href="mailto:prof.ishaantamhankar@gmail.com" className="text-blue-600 font-medium hover:underline mt-2 block">
            prof.ishaantamhankar@gmail.com
          </a>
        </div>

        {/* Professional Designation/Affiliation */}
        <div className="group p-6 bg-white border border-slate-200 rounded-xl shadow-sm 
             transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-2 hover:border-blue-300">
          <h3 className="font-bold text-lg text-slate-800 group-hover:text-blue-700">Professional Affiliation</h3>
          <p className="text-slate-600 mt-2 font-medium">Assistant Professor</p>
          <p className="text-slate-500 text-sm">Vimal Tormal Poddar BCA College, Surat</p>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;