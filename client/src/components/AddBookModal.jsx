import React, { useState } from 'react';
import { X, Upload, Book, User, DollarSign, Image as ImageIcon } from 'lucide-react';
import axios from 'axios';

const AddBookModal = ({ isOpen, onClose, onAdd }) => {
  const [formData, setFormData] = useState({ name: '', author: '', price: '' });
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      if (imagePreview) URL.revokeObjectURL(imagePreview);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      let imageUrl = '';
      if (imageFile) {
        const uploadData = new FormData();
        uploadData.append('image', imageFile);
        const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
        const uploadRes = await axios.post(`${apiUrl}/upload`, uploadData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        imageUrl = uploadRes.data.imageUrl;
      }
      await onAdd({ ...formData, price: parseFloat(formData.price), image: imageUrl });
      
      // Cleanup
      setFormData({ name: '', author: '', price: '' });
      setImageFile(null);
      if (imagePreview) URL.revokeObjectURL(imagePreview);
      setImagePreview(null);
      onClose();
    } catch (error) {
      console.error('Failed to add book', error);
      alert('Failed to add book: ' + (error.response?.data?.message || error.message));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      
      {/* Backdrop */}
      <div 
        className="backdrop-enter absolute inset-0 bg-[#0f172a]/80 backdrop-blur-sm"
        onClick={!isSubmitting ? onClose : undefined}
      />

      {/* Modal Container */}
      <div className="modal-enter relative w-full max-w-lg glass-modal rounded-3xl shadow-2xl flex flex-col overflow-hidden border border-slate-700/50 bg-slate-900/90 backdrop-blur-xl">
        
        {/* Header */}
        <div className="px-6 py-5 border-b border-slate-800 flex items-center justify-between bg-slate-900/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20">
              <Book className="w-5 h-5 text-indigo-400" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-100 tracking-tight">Add New Book</h3>
              <p className="text-xs text-slate-400 font-medium">Expand your collection</p>
            </div>
          </div>
          <button
            onClick={onClose}
            disabled={isSubmitting}
            className="w-8 h-8 flex items-center justify-center rounded-full bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors disabled:opacity-50"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          
          {/* Title Input */}
          <div>
            <label htmlFor="name" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
              Book Title
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Book className="w-4 h-4 text-slate-500" />
              </div>
              <input
                type="text" id="name" name="name" required
                placeholder="The Great Gatsby"
                value={formData.name}
                onChange={handleChange}
                className="w-full pl-11 pr-4 py-3 bg-slate-950/50 border border-slate-800 rounded-xl text-slate-100 placeholder-slate-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all text-sm"
              />
            </div>
          </div>

          {/* Grid for Author & Price */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="author" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                Author
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <User className="w-4 h-4 text-slate-500" />
                </div>
                <input
                  type="text" id="author" name="author" required
                  placeholder="F. Scott Fitzgerald"
                  value={formData.author}
                  onChange={handleChange}
                  className="w-full pl-11 pr-4 py-3 bg-slate-950/50 border border-slate-800 rounded-xl text-slate-100 placeholder-slate-600 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all text-sm"
                />
              </div>
            </div>

            <div>
              <label htmlFor="price" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                Price (USD)
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <DollarSign className="w-4 h-4 text-slate-500" />
                </div>
                <input
                  type="number" id="price" name="price" min="0" step="0.01" required
                  placeholder="14.99"
                  value={formData.price}
                  onChange={handleChange}
                  className="w-full pl-11 pr-4 py-3 bg-slate-950/50 border border-slate-800 rounded-xl text-slate-100 placeholder-slate-600 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all text-sm"
                />
              </div>
            </div>
          </div>

          {/* Cover Image Upload */}
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
              Cover Image
            </label>
            <input
              id="file-upload" name="file-upload" type="file"
              className="sr-only" accept="image/*"
              onChange={handleFileChange}
            />
            <label
              htmlFor="file-upload"
              className="block w-full rounded-xl border-2 border-dashed border-slate-700 bg-slate-950/30 hover:bg-slate-900/50 hover:border-indigo-500/50 transition-all cursor-pointer overflow-hidden group"
            >
              {imagePreview ? (
                <div className="relative h-48 w-full">
                  <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm">
                    <div className="text-center">
                      <ImageIcon className="w-8 h-8 text-white mx-auto mb-2" />
                      <span className="text-sm font-semibold text-white">Change Image</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-8">
                  <div className="w-12 h-12 rounded-full bg-indigo-500/10 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                    <Upload className="w-5 h-5 text-indigo-400" />
                  </div>
                  <p className="text-sm font-semibold text-slate-300">Click to upload cover</p>
                  <p className="text-xs text-slate-500 mt-1">Supports JPG, PNG, WEBP</p>
                </div>
              )}
            </label>
            {imageFile && (
              <p className="text-xs text-emerald-400 font-medium mt-2 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 pulse-dot" />
                {imageFile.name}
              </p>
            )}
          </div>

          {/* Actions */}
          <div className="pt-4 flex gap-3">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="flex-1 py-3 px-4 rounded-xl font-semibold text-sm text-slate-300 bg-slate-800/50 border border-slate-700 hover:bg-slate-700 hover:border-slate-500 active:scale-95 transition-all disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 py-3 px-4 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-indigo-500 to-purple-600 hover:shadow-lg hover:shadow-indigo-500/25 active:scale-95 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin w-4 h-4 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
                  </svg>
                  Uploading...
                </>
              ) : (
                'Add Book'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddBookModal;
