import React from 'react';
import { Search, Plus, BookOpen } from 'lucide-react';

const Navbar = ({ searchQuery, setSearchQuery, onAddBookClick }) => {
  return (
    <nav className="glass-nav fixed w-full top-0 z-50">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">

        {/* Brand */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30 float-anim">
            <BookOpen className="w-5 h-5 text-white" />
          </div>
          <span className="text-lg font-extrabold gradient-text tracking-tight hidden sm:block">
            Book Manager
          </span>
        </div>

        {/* Search */}
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by title or author…"
            className="w-full pl-10 pr-4 py-2.5 rounded-full bg-slate-800 border border-slate-700 text-slate-100 placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
          />
        </div>

        {/* Add Book button */}
        <button
          onClick={onAddBookClick}
          className="shrink-0 flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm text-white bg-gradient-to-r from-indigo-500 to-purple-600 shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/50 hover:scale-105 active:scale-95 transition-all duration-200"
        >
          <Plus className="w-4 h-4" />
          <span className="hidden sm:inline">Add Book</span>
          <span className="sm:hidden">Add</span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
