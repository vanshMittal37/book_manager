import { useState, useEffect } from 'react';
import { Search, Plus, BookOpen, X } from 'lucide-react';

const Navbar = ({ searchQuery, setSearchQuery, onAddBookClick }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`glass-nav nav-gradient-border fixed w-full top-0 z-50 transition-all duration-300 ${
        scrolled ? 'shadow-2xl shadow-black/40' : ''
      }`}
    >
      <div
        className={`max-w-[1200px] mx-auto px-5 sm:px-8 flex items-center justify-between gap-3 sm:gap-6 transition-all duration-300 ${
          scrolled ? 'h-14' : 'h-[72px]'
        }`}
      >

        {/* Brand */}
        <div className="flex items-center gap-3 shrink-0 group cursor-default">
          <div className="relative">
            <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 blur-md opacity-60 group-hover:opacity-90 transition-opacity duration-300" />
            <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30 float-anim">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
          </div>
          <div className="hidden sm:flex flex-col leading-none">
            <span className="text-lg font-extrabold gradient-text tracking-tight">
              Book Manager
            </span>
            <span className="text-[11px] font-medium text-slate-500 tracking-wide">
              Your Digital Library
            </span>
          </div>
        </div>

        {/* Search */}
        <div className="relative flex-1 max-w-md group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-indigo-400 transition-colors duration-200 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by title or author…"
            className="w-full pl-11 pr-10 py-2.5 rounded-full bg-slate-800/70 border border-slate-700/80 text-slate-100 placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/70 focus:border-transparent focus:bg-slate-800 hover:border-slate-600 transition-all duration-200"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 flex items-center justify-center rounded-full text-slate-400 hover:text-white hover:bg-slate-700 transition-colors duration-200"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Add Book button */}
        <button
          onClick={onAddBookClick}
          className="btn-shine shrink-0 flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full font-semibold text-sm text-white bg-gradient-to-r from-indigo-500 to-purple-600 shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/50 hover:scale-105 active:scale-95 transition-all duration-200"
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
