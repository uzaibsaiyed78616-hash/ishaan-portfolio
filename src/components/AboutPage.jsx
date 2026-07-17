import React from 'react';

const AboutPage = () => {
  return (
    <div id="about" className="max-w-5xl mx-auto p-8 bg-slate-50">
      <h2 className="text-3xl font-bold text-slate-800 mb-8 border-l-4 border-blue-600 pl-4">
        About Me
      </h2>

      {/* Main Detail Paragraph */}
      <div className="group p-8 bg-white border border-slate-200 rounded-xl shadow-sm 
           transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-2 hover:border-blue-300">
        <h3 className="text-xl font-bold text-slate-800 mb-4 group-hover:text-blue-700 transition-colors">
          Academic & Professional Profile
        </h3>
        <p className="text-slate-600 leading-relaxed text-justify mb-4">
          I am an organized and dedicated academic professional with extensive subject knowledge, 
          effective classroom management skills, and a wealth of practical experience. My career 
          objective is to provide high-level teaching and mentorship to students, fostering an 
          environment of academic excellence and continuous innovation. Throughout my journey, 
          I have balanced rigorous research in Computer Science with a passion for teaching, 
          having served as an Assistant Professor at various prestigious institutions since 2015.
        </p>
        <p className="text-slate-600 leading-relaxed text-justify">
          My expertise spans across advanced domains like Artificial Intelligence, Machine Learning, 
          and Cryptography. Beyond the classroom, I am deeply involved in research and development, 
          evidenced by my registered patents, published books, and numerous research paper 
          presentations at national and international conferences. I believe in a holistic 
          approach to education, combining technical depth with real-world application.
        </p>
      </div>

      {/* Quick Info Grid */}
      <div className="grid md:grid-cols-2 gap-6 mt-6">
        <div className="group p-6 bg-white border border-slate-200 rounded-xl shadow-sm 
       transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-2 hover:border-blue-300">
    <h3 className="font-bold text-slate-800 mb-4 group-hover:text-blue-700">Personal Details</h3>
    <ul className="text-sm text-slate-600 space-y-2 list-disc pl-4">
      <li><span className="font-semibold">Date of Birth:</span> December 6, 1990</li>
      <li><span className="font-semibold">Marital Status:</span> Married</li>
      <li><span className="font-semibold">Nationality:</span> Indian</li>
      <li><span className="font-semibold">Hobbies:</span> Internet surfing, music, movies, dancing, and travelling</li>
    </ul>
  </div>

        <div className="group p-6 bg-white border border-slate-200 rounded-xl shadow-sm 
       transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-2 hover:border-blue-300">
    <h3 className="font-bold text-slate-800 mb-4 group-hover:text-blue-700">Language Proficiency</h3>
    <ul className="text-sm text-slate-600 space-y-2 list-disc pl-4">
      <li>Fluent in <span className="font-semibold">Gujarati, Hindi, English, and Marathi</span></li>
      <li>Strong communication skills enabling connection with diverse academic groups</li>
    </ul>
  </div>
      </div>
    </div>
  );
};

export default AboutPage;