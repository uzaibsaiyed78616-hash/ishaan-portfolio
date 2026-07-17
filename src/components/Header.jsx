import React from 'react';

const Header = () => {
  return (
    // Max-w-5xl aur p-8 jo tumhare har page mein consistent hai
    <header className="max-w-5xl mx-auto p-8 text-center bg-white border-b border-slate-100">
      
      <img 
        src="/ishaan.jpg" 
        alt="Dr. Ishaan Tamhankar" 
        className="w-32 h-32 rounded-full mx-auto border-4 border-blue-50 shadow-md mb-6 
        transition-transform duration-500 hover:scale-105"
      />
      
      <h1 className="text-4xl font-extrabold text-slate-900">Dr. Ishaan Tamhankar</h1>
      <p className="text-xl text-blue-600 font-medium mt-2">Assistant Professor</p>
      <p className="text-slate-500 mt-2">Vimal Tormal Poddar BCA College, Surat</p>
      
      <div className="mt-8 flex justify-center gap-4">
        {/* Sirf Get in Touch button bacha hai */}
        <a href="#contact" className="px-8 py-2 bg-blue-600 text-white rounded-full 
          shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
          Get in Touch
        </a>
      </div>
    </header>
  );
};

export default Header;