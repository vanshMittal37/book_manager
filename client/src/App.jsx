import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from './components/Navbar';
import BookCard from './components/BookCard';
import AddBookModal from './components/AddBookModal';
import { BookX } from 'lucide-react';

const App = () => {
  const [books, setBooks] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const fetchBooks = async () => {
    try {
      setIsLoading(true);
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const response = await axios.get(`${apiUrl}/books`);
      setBooks(response.data);
    } catch (error) {
      console.error('Error fetching books:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const handleAddBook = async (bookData) => {
    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const response = await axios.post(`${apiUrl}/books`, bookData);
      setBooks([response.data, ...books]);
    } catch (error) {
      console.error('Error adding book:', error);
      throw error;
    }
  };

  const filteredBooks = books.filter((book) => {
    const query = searchQuery.toLowerCase();
    return book.name.toLowerCase().includes(query) || book.author.toLowerCase().includes(query);
  });

  return (
    <div className="min-h-screen bg-[#0f172a] relative overflow-x-hidden selection:bg-indigo-500/30">
      
      {/* Background Decor */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-5%] w-80 h-80 bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />

      <Navbar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onAddBookClick={() => setIsModalOpen(true)}
      />

      <main className="relative z-10 max-w-[1200px] mx-auto px-5 sm:px-8 pt-28 pb-20">
        
        {/* Header Stats */}
        {!isLoading && (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-100 tracking-tight">
                {searchQuery ? (
                  <span>Search Results for <span className="text-indigo-400">"{searchQuery}"</span></span>
                ) : (
                  'Your Collection'
                )}
              </h2>
              <p className="text-slate-400 text-sm mt-1">
                Showing {filteredBooks.length} {filteredBooks.length === 1 ? 'book' : 'books'}
              </p>
            </div>
          </div>
        )}

        {/* Content */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <div key={n} className="glass-card rounded-2xl overflow-hidden h-[290px] flex flex-col">
                <div className="h-48 w-full skeleton" />
                <div className="p-5 flex-grow flex flex-col justify-between">
                  <div>
                    <div className="h-5 w-3/4 skeleton mb-2" />
                    <div className="h-5 w-1/2 skeleton" />
                  </div>
                  <div className="h-4 w-1/3 skeleton mt-4" />
                </div>
              </div>
            ))}
          </div>
        ) : filteredBooks.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
            {filteredBooks.map((book, index) => (
              <BookCard
                key={book._id}
                book={book}
                highlight={searchQuery.length > 0}
                index={index}
              />
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="card-enter flex flex-col items-center justify-center py-20 px-4 glass-card rounded-3xl border border-white/5 text-center mt-8">
            <div className="w-24 h-24 bg-slate-800 rounded-full flex items-center justify-center mb-6 float-anim shadow-inner border border-white/5">
              <BookX className="w-10 h-10 text-slate-500" />
            </div>
            <h3 className="text-2xl font-bold text-slate-200 mb-2">No books found 📚</h3>
            <p className="text-slate-400 max-w-md mx-auto">
              {searchQuery 
                ? "We couldn't find any books matching your search. Try adjusting your filters."
                : "Your digital library is currently empty. Start adding your favorite books!"}
            </p>
            {!searchQuery && (
              <button
                onClick={() => setIsModalOpen(true)}
                className="mt-8 px-8 py-3 rounded-full font-semibold text-white bg-indigo-600 hover:bg-indigo-500 transition-colors shadow-lg shadow-indigo-600/20 active:scale-95"
              >
                Add Your First Book
              </button>
            )}
          </div>
        )}
      </main>

      <AddBookModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={handleAddBook}
      />
    </div>
  );
};

export default App;
