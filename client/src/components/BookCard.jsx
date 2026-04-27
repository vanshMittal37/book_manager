import React from 'react';
import { User } from 'lucide-react';

const cardGradients = [
  'from-indigo-500 to-purple-500',
  'from-pink-500 to-rose-500',
  'from-cyan-500 to-blue-500',
  'from-emerald-500 to-teal-500',
  'from-amber-500 to-orange-500',
  'from-violet-500 to-indigo-500',
];

const BookCard = ({ book, highlight, index }) => {
  const gradient = cardGradients[index % cardGradients.length];

  return (
    <div
      className={`card-enter group relative glass-card rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl flex flex-col h-full
        ${highlight ? 'search-highlight bg-slate-800 border-indigo-500/50' : ''}`}
      style={{ animationDelay: `${(index % 10) * 0.05}s` }}
    >
      {/* Image Section */}
      <div className={`h-52 w-full relative overflow-hidden bg-gradient-to-br ${gradient}`}>
        {book.image ? (
          <>
            <img
              src={book.image}
              alt={book.name}
              className="w-full h-full object-contain p-2 transition-transform duration-500 group-hover:scale-105"
              onError={(e) => { e.target.style.display = 'none'; }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </>
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="text-center text-white/90">
              <div className="text-6xl mb-2">📚</div>
              <p className="text-base font-medium">No Cover Available</p>
            </div>
          </div>
        )}
      </div>

      {/* Content Section */}
      <div className="p-6 flex flex-col flex-grow">
        
        {/* Title and Price Row */}
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex-1">
            <span className="text-[10px] uppercase tracking-wider text-slate-500 font-bold block mb-1">Book Name</span>
            <h3 className="text-lg font-bold text-slate-100 leading-snug line-clamp-2 group-hover:text-indigo-300 transition-colors">
              {book.name}
            </h3>
          </div>
          <span className={`shrink-0 inline-flex items-center px-3 py-1.5 rounded-lg text-sm font-extrabold text-white bg-gradient-to-r ${gradient} shadow-md whitespace-nowrap mt-4`}>
            ${book.price.toFixed(2)}
          </span>
        </div>

        {/* Author */}
        <div className="flex items-center gap-3 mt-auto pt-4 border-t border-slate-700/50">
          <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${gradient} flex items-center justify-center shrink-0`}>
            <User className="w-4 h-4 text-white" />
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-wider text-slate-500 font-bold block mb-0.5">Author</span>
            <p className="text-base text-slate-400 font-medium truncate">{book.author}</p>
          </div>
        </div>
      </div>
      
      {/* Hover Shimmer */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl bg-gradient-to-tr from-white/0 via-white/5 to-white/0" />
    </div>
  );
};

export default BookCard;
