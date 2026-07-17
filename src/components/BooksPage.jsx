import React from 'react';
import { literaryWork } from '../data/booksData';

const BooksPage = () => {
  return (
    // Max-w-5xl aur p-8 jo baaki pages mein use kiya hai
    <div className="max-w-5xl mx-auto p-8 bg-slate-50">
      <h2 className="text-3xl font-bold text-slate-800 mb-8 border-l-4 border-blue-600 pl-4">
        Literary Contributions
      </h2>

      {/* Authored Books */}
      <div className="mb-10">
        <h3 className="text-xl font-bold text-slate-800 mb-6">Authored Books</h3>
        <div className="grid md:grid-cols-2 gap-6">
          {literaryWork.authoredBooks.map((book, i) => (
            <div 
              key={i} 
              className="group p-6 bg-white border border-slate-200 rounded-xl shadow-sm 
              transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-2 hover:border-blue-300"
            >
              <h4 className="font-bold text-lg text-slate-800 group-hover:text-blue-700 transition-colors">
                {book.title}
              </h4>
              <p className="text-xs text-slate-400 mt-2 italic">ISBN: {book.isbn}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Editorial Section */}
      <div>
        <h3 className="text-xl font-bold text-slate-800 mb-6">Editorial Appointments</h3>
        <div className="grid gap-6">
          {literaryWork.editorialWork.map((work, i) => (
            <div 
              key={i} 
              className="group p-6 bg-white border border-slate-200 rounded-xl shadow-sm 
              transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-2 hover:border-blue-300"
            >
              <h4 className="font-bold text-lg text-slate-800 group-hover:text-blue-700 transition-colors">
                {work.title}
              </h4>
              <div className="flex gap-3 mt-4">
                <span className="px-3 py-1 bg-blue-50 text-blue-700 font-semibold text-xs rounded-full">
                  {work.role}
                </span>
                <span className="px-3 py-1 bg-slate-100 text-slate-600 font-semibold text-xs rounded-full">
                  {work.year}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BooksPage;