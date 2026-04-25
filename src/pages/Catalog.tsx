import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, Plus, BookOpen, ArrowLeft } from 'lucide-react';
import { useLibrary } from '../context/LibraryContext';
import Modal from '../components/Modal';

export default function Catalog() {
  const { books, addBook } = useLibrary();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newBook, setNewBook] = useState({
    title: '',
    author: '',
    isbn: '',
    category: 'Fiction',
    language: 'English',
    copies: 1,
    cover: ''
  });

  const categories = ['All', 'Fiction', 'Non-Fiction', 'History', 'Cultural', 'Children'];

  const filteredBooks = books.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.isbn.includes(searchQuery);
    const matchesFilter = filterCategory === 'All' || book.category === filterCategory;
    return matchesSearch && matchesFilter;
  });

  const handleAddBook = (e: React.FormEvent) => {
    e.preventDefault();
    const coverUrl = newBook.cover || `https://covers.openlibrary.org/b/isbn/${newBook.isbn.replace(/-/g, '')}-L.jpg`;
    addBook({ ...newBook, status: 'Available', cover: coverUrl });
    setIsAddModalOpen(false);
    setNewBook({ title: '', author: '', isbn: '', category: 'Fiction', language: 'English', copies: 1, cover: '' });
  };

  return (
    <div className="space-y-6 text-ink">
      {/* Return button - Only visible on mobile/tablet (lg:hidden) */}
      <div className="flex items-center gap-1 lg:hidden">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sage hover:text-terracotta transition-all group py-1 active:scale-95"
        >
          <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
          <span className="text-[10px] uppercase font-black tracking-[0.2em]">Return to Dashboard</span>
        </button>
      </div>

      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-4xl font-bold italic text-terracotta tracking-tight">Catalog</h2>
          <p className="text-sage italic font-medium text-sm mt-1">Manage your library's collection of Swahili and contemporary books</p>
        </div>
        <button 
          onClick={() => setIsAddModalOpen(true)}
          className="flex items-center gap-2 bg-terracotta text-cream px-6 py-2.5 rounded-xl font-bold uppercase text-xs tracking-widest shadow-lg shadow-black/10 hover:brightness-110 transition-all active:scale-95"
        >
          <Plus className="h-4 w-4" />
          Add New Title
        </button>
      </header>

      <div className="flex flex-col md:flex-row gap-4 flex-wrap items-center">
        <div className="relative flex-1 group min-w-[300px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 h-5 w-5 group-focus-within:text-terracotta transition-colors" />
          <input 
            type="text" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for titles, authors, or ISBN..." 
            className="w-full bg-white pl-10 pr-4 py-3 rounded-xl border border-sand outline-none focus:ring-2 focus:ring-terracotta/10 focus:border-terracotta shadow-sm transition-all shadow-black/[0.02]"
          />
        </div>
        <div className="flex flex-wrap gap-2">
           {categories.map(cat => (
             <button 
               key={cat}
               onClick={() => setFilterCategory(cat)}
               className={`flex items-center gap-2 px-4 py-3 rounded-xl border font-bold text-[10px] uppercase tracking-widest transition-all ${
                 filterCategory === cat
                   ? 'bg-wood text-cream border-wood shadow-md'
                   : 'bg-white text-sage border-sand hover:bg-cream'
               }`}
             >
               {cat === 'All' && <Filter className="h-3 w-3" />}
               {cat}
             </button>
           ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-sand shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead className="bg-cream border-b border-sand">
              <tr>
                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-sage">Book Details</th>
                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-sage">Category</th>
                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-sage">Status</th>
                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-sage">Copies</th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sand/30 border-sand">
              {filteredBooks.map((book) => (
                <tr key={book.id} className="hover:bg-cream/30 transition-colors group cursor-pointer">
                  <td className="px-6 py-4">
                    <div className="flex gap-4 items-center">
                      <div className="h-20 w-14 flex-shrink-0 overflow-hidden rounded-md border border-sand bg-neutral-50">
                        <img 
                          src={book.cover} 
                          alt={book.title} 
                          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                          referrerPolicy="no-referrer"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = 'https://picsum.photos/seed/book_fallback/200/300';
                          }}
                        />
                      </div>
                      <div>
                        <p className="font-serif font-bold text-wood leading-tight uppercase text-sm tracking-tight">{book.title}</p>
                        <p className="text-[10px] uppercase font-bold tracking-widest text-sage mt-1">{book.author}</p>
                        <p className="text-[9px] uppercase font-bold tracking-widest text-neutral-400 mt-0.5">ISBN: {book.isbn}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-600 bg-sand/30 px-2.5 py-1 rounded-md">{book.category}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border ${
                      book.status === 'Available' 
                        ? 'bg-green-50 text-green-600 border-green-100' 
                        : 'bg-red-50 text-red-600 border-red-100'
                    }`}>
                      {book.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-bold text-neutral-600 text-xs">
                    {book.copies} available
                  </td>
                  <td className="px-6 py-4 text-right">
                     <button className="text-terracotta font-bold text-[10px] uppercase tracking-widest hover:underline px-3 py-1.5 opacity-0 group-hover:opacity-100 transition-opacity">Edit</button>
                  </td>
                </tr>
              ))}
              {filteredBooks.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center">
                    <BookOpen className="h-12 w-12 text-sand mx-auto mb-4" />
                    <p className="text-sage italic">No books found matching your search.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
        title="Add New Title"
      >
        <form onSubmit={handleAddBook} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2 space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-widest text-sage">Title</label>
              <input 
                required
                value={newBook.title}
                onChange={e => setNewBook({...newBook, title: e.target.value})}
                className="w-full p-3 rounded-xl border border-sand outline-none focus:border-terracotta bg-cream/30"
                placeholder="The River and the Source"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-widest text-sage">Author</label>
              <input 
                required
                value={newBook.author}
                onChange={e => setNewBook({...newBook, author: e.target.value})}
                className="w-full p-3 rounded-xl border border-sand outline-none focus:border-terracotta bg-cream/30"
                placeholder="Margaret A. Ogola"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-widest text-sage">ISBN</label>
              <input 
                required
                value={newBook.isbn}
                onChange={e => setNewBook({...newBook, isbn: e.target.value})}
                className="w-full p-3 rounded-xl border border-sand outline-none focus:border-terracotta bg-cream/30"
                placeholder="978-..."
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-widest text-sage">Category</label>
              <select 
                value={newBook.category}
                onChange={e => setNewBook({...newBook, category: e.target.value})}
                className="w-full p-3 rounded-xl border border-sand outline-none focus:border-terracotta bg-cream/30"
              >
                <option>Fiction</option>
                <option>Non-Fiction</option>
                <option>History</option>
                <option>Cultural</option>
                <option>Children</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-widest text-sage">Copies</label>
              <input 
                type="number"
                min="1"
                value={newBook.copies}
                onChange={e => setNewBook({...newBook, copies: parseInt(e.target.value)})}
                className="w-full p-3 rounded-xl border border-sand outline-none focus:border-terracotta bg-cream/30"
              />
            </div>
          </div>
          <button type="submit" className="w-full bg-terracotta text-cream font-bold py-4 rounded-xl uppercase tracking-widest shadow-lg shadow-terracotta/20 mt-4 active:scale-95 transition-transform">
            Confirm & Save to Catalog
          </button>
        </form>
      </Modal>
    </div>
  );
}
