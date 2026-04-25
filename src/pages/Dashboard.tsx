import React, { useState } from 'react';
import { 
  BookOpen, 
  Users, 
  ArrowLeftRight, 
  AlertTriangle, 
  TrendingUp,
  Search,
  ArrowRight,
  Clock
} from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLibrary } from '../context/LibraryContext';

export default function Dashboard() {
  const { user } = useAuth();
  const { books, members, loans } = useLibrary();
  const [searchQuery, setSearchQuery] = useState('');
  
  const today = new Date().toLocaleDateString('en-KE', { 
    weekday: 'long', 
    day: 'numeric', 
    month: 'long', 
    year: 'numeric' 
  });

  const totalBooks = books.reduce((acc, book) => acc + book.copies, 0);
  const activeLoans = loans.filter(l => l.status !== 'Returned').length;
  const overdueLoans = loans.filter(l => l.status === 'Overdue').length;

  const stats = [
    { label: 'Books Available', value: totalBooks.toString(), icon: BookOpen, bgColor: 'bg-white', iconColor: 'text-terracotta', trend: '+12 new' },
    { label: 'Total Members', value: members.length.toString(), icon: Users, bgColor: 'bg-white', iconColor: 'text-sage', trend: `+${members.length > 5 ? '5' : '1'} this mo` },
    { label: 'Active Loans', value: activeLoans.toString(), icon: ArrowLeftRight, bgColor: 'bg-white', iconColor: 'text-terracotta', trend: '' },
    { label: 'Overdue Books', value: overdueLoans.toString(), icon: AlertTriangle, bgColor: 'bg-white', iconColor: 'text-terracotta', trend: '' },
    { label: 'Circulation', value: loans.length.toString(), icon: Clock, bgColor: 'bg-white', iconColor: 'text-sage', trend: '' },
    { label: 'New Titles', value: books.length.toString(), icon: ArrowRight, bgColor: 'bg-white', iconColor: 'text-sage', trend: '' },
  ];

  const filteredTransactions = loans.filter(t => 
    t.bookTitle.toLowerCase().includes(searchQuery.toLowerCase()) || 
    t.memberName.toLowerCase().includes(searchQuery.toLowerCase())
  ).slice(0, 5);

  const popularBooks = books.slice(0, 2);

  return (
    <div className="space-y-8 text-ink">
      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-5xl font-bold italic text-terracotta tracking-tight">Hujambo, {user?.name.split(' ')[0]}</h2>
          <p className="text-sage font-medium tracking-tight mt-1 italic">Welcome back to the Akili management portal · {today}</p>
        </div>
      </header>

      <div className="relative group overflow-hidden rounded-2xl border border-sand shadow-sm bg-white">
        <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-neutral-400 h-5 w-5 z-10 group-focus-within:text-terracotta transition-colors" />
        <input 
          type="text" 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search for active transactions or members..."
          className="w-full bg-white pl-15 pr-6 py-4 outline-none focus:ring-4 focus:ring-terracotta/5 transition-all font-medium text-sm border-0"
        />
      </div>

      {/* Stats Grid */}
      <section className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
        {stats.map((stat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            className="p-6 rounded-2xl flex flex-col gap-4 border border-sand shadow-sm bg-white hover:shadow-lg hover:shadow-terracotta/5 hover:translate-y-[-2px] transition-all group"
          >
            <header className="flex items-center justify-between">
               <span className="text-[9px] uppercase font-bold tracking-widest text-sage">{stat.label}</span>
               <stat.icon className={`h-5 w-5 ${stat.iconColor} group-hover:scale-110 transition-transform opacity-70`} />
            </header>
            <div>
              <p className="text-3xl font-serif text-wood font-bold">{stat.value}</p>
              {stat.trend && (
                <div className="flex items-center gap-1 mt-1">
                  <TrendingUp className="h-3 w-3 text-green-600" />
                  <span className="text-[10px] text-green-600 font-bold uppercase tracking-widest">{stat.trend}</span>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </section>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Transactions List */}
        <div className="lg:col-span-2 space-y-4">
          <header className="flex items-center justify-between px-2">
            <div>
              <h3 className="text-2xl font-serif font-bold text-wood italic">Recent Transactions</h3>
              <p className="text-xs text-sage italic font-medium">Miamala ya hivi karibuni</p>
            </div>
            <Link to="/borrowing" className="text-[10px] font-bold uppercase tracking-widest text-terracotta hover:underline flex items-center gap-2">
              View All <ArrowRight className="h-3 w-3" />
            </Link>
          </header>
          <div className="bg-white rounded-3xl border border-sand overflow-hidden shadow-sm">
            {filteredTransactions.map((t, idx) => (
              <div key={t.id} className="p-5 flex items-center justify-between border-b border-sand/30 last:border-0 hover:bg-cream/20 transition-colors group">
                <div className="flex gap-5 items-center">
                   <div className="h-14 w-10 flex-shrink-0 rounded-lg overflow-hidden border border-sand shadow-sm bg-cream">
                     <img src={t.cover} className="h-full w-full object-cover group-hover:scale-110 transition-transform" referrerPolicy="no-referrer" />
                   </div>
                   <div className="max-w-[150px] md:max-w-xs">
                     <p className="font-serif font-bold text-sm text-wood uppercase truncate">{t.bookTitle}</p>
                     <p className="text-[10px] text-sage font-bold tracking-widest uppercase mt-0.5">{t.memberName} · Due {t.dueDate}</p>
                   </div>
                </div>
                <div className="flex items-center gap-6">
                   <span className={`px-3 py-1 rounded-full text-[9px] font-bold tracking-widest uppercase border ${
                     t.status === 'Overdue' ? "bg-red-50 text-red-600 border-red-100" :
                     t.status === 'Returned' ? "bg-green-50 text-green-600 border-green-100" :
                     "bg-blue-50 text-blue-600 border-blue-100"
                   }`}>
                     {t.status}
                   </span>
                </div>
              </div>
            ))}
            {filteredTransactions.length === 0 && (
              <div className="p-12 text-center">
                 <p className="text-sage italic text-sm">No recent transactions found matching your search.</p>
              </div>
            )}
          </div>
        </div>

        {/* Popular Books */}
        <div className="space-y-4">
          <header className="px-2">
            <h3 className="text-2xl font-serif font-bold text-wood italic font-medium">Popular Books</h3>
            <p className="text-xs text-sage italic font-medium">Vitabu maarufu</p>
          </header>
          <div className="flex flex-col gap-4 bg-sand/10 p-5 rounded-3xl border border-sand">
            {popularBooks.map((book) => (
              <motion.div 
                key={book.id}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl border border-sand p-4 shadow-sm group cursor-pointer"
              >
                <div className="aspect-[16/9] rounded-xl overflow-hidden mb-4 transition-transform group-hover:scale-[1.02] shadow-inner bg-cream relative">
                   <img src={book.cover} alt={book.title} className="h-full w-full object-cover" referrerPolicy="no-referrer" />
                   <div className="absolute inset-0 bg-wood/5" />
                </div>
                <h4 className="font-serif font-bold text-lg leading-tight uppercase mb-1 text-wood truncate">{book.title}</h4>
                <p className="text-[10px] text-sage font-bold uppercase tracking-widest mb-4 italic">{book.author}</p>
                <div className="flex flex-wrap gap-2 text-[9px] font-bold uppercase tracking-widest">
                  <span className="bg-sand/30 text-wood px-2 py-0.5 rounded-md">{book.category}</span>
                  <span className={`px-2 py-0.5 rounded-md ${book.copies > 0 ? 'bg-sage/20 text-sage' : 'bg-red-50 text-terracotta'}`}>
                    {book.copies > 0 ? `Available: ${book.copies}` : 'Out of Stock'}
                  </span>
                </div>
              </motion.div>
            ))}
            <Link to="/catalog" className="w-full py-4 text-center text-wood font-bold text-[10px] uppercase tracking-widest bg-white rounded-xl border border-sand hover:bg-cream transition-colors">
              Enter Catalog →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
