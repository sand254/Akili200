import React, { useState } from 'react';
import { Search, ArrowLeftRight, Clock, CheckCircle2, AlertCircle, Book, User, Calendar } from 'lucide-react';
import { useLibrary } from '../context/LibraryContext';
import Modal from '../components/Modal';

export default function Borrowing() {
  const { loans, books, members, issueBook, returnBook } = useLibrary();
  const [searchQuery, setSearchQuery] = useState('');
  const [isIssueModalOpen, setIsIssueModalOpen] = useState(false);
  const [issueData, setIssueData] = useState({
    bookId: 0,
    memberCardId: '',
    dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
  });

  const filteredLoans = loans.filter(loan => 
    loan.bookTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
    loan.memberName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    loan.memberId.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const availableBooks = books.filter(b => b.copies > 0);

  const handleIssue = (e: React.FormEvent) => {
    e.preventDefault();
    if (issueData.bookId && issueData.memberCardId) {
      issueBook(issueData.bookId, issueData.memberCardId, issueData.dueDate);
      setIsIssueModalOpen(false);
      setIssueData({ 
        bookId: 0, 
        memberCardId: '', 
        dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0] 
      });
    }
  };

  const [isPolicyModalOpen, setIsPolicyModalOpen] = useState(false);

  return (
    <div className="space-y-6 text-ink">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-4xl font-bold italic text-terracotta tracking-tight">Borrowing & Returns</h2>
          <p className="text-sage italic font-medium text-sm">Manage the flow of knowledge in and out of Akili Library</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => setIsIssueModalOpen(true)}
            className="flex items-center gap-2 bg-terracotta text-cream px-6 py-2.5 rounded-xl font-bold uppercase text-xs tracking-widest shadow-lg shadow-black/10 transition-transform active:scale-95 hover:bg-terracotta/95 transition-all"
          >
             <ArrowLeftRight className="h-4 w-4" />
             Issue Book
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Search & Actions */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-sand shadow-sm">
            <h3 className="font-serif text-xl font-bold text-wood mb-4 italic">Quick search</h3>
            <div className="relative mb-4 group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 h-5 w-5 group-focus-within:text-terracotta transition-colors" />
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Member ID or Book Title..." 
                className="w-full bg-cream/50 pl-10 pr-4 py-3 rounded-xl border border-sand outline-none focus:ring-2 focus:ring-terracotta/10 text-sm focus:border-terracotta transition-all"
              />
            </div>
            <p className="text-[10px] text-sage font-bold uppercase tracking-widest leading-relaxed">
              Find transaction records to process returns or check due dates instantly.
            </p>
          </div>

          <div className="bg-wood text-cream p-6 rounded-2xl border border-wood shadow-xl shadow-wood/20">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-terracotta/20 mb-4 border border-terracotta/30">
              <Clock className="h-6 w-6 text-terracotta" />
            </div>
            <h4 className="font-serif text-lg font-bold mb-2">Extended Loan Policy</h4>
            <p className="text-xs opacity-70 leading-relaxed mb-4">
              Premium members can extend loans up to 30 days. Standard members are limited to 14 days.
            </p>
            <button 
              onClick={() => setIsPolicyModalOpen(true)}
              className="text-[10px] uppercase font-bold tracking-[0.2em] hover:text-terracotta transition-colors"
            >
              Read Policy →
            </button>
          </div>
        </div>

        {/* Active Loans Table */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl border border-sand shadow-sm overflow-hidden h-full flex flex-col">
            <header className="px-6 py-4 border-b border-sand bg-cream/30 flex justify-between items-center">
              <h3 className="font-serif text-xl font-bold text-wood italic">Active Transactions</h3>
              <ArrowLeftRight className="h-4 w-4 text-terracotta" />
            </header>
            <div className="p-0 overflow-x-auto flex-1">
              <table className="w-full text-left">
                <thead className="bg-cream/50 border-b border-sand">
                  <tr>
                    <th className="px-6 py-3 text-[10px] font-bold uppercase tracking-widest text-sage">Item</th>
                    <th className="px-6 py-3 text-[10px] font-bold uppercase tracking-widest text-sage">Member</th>
                    <th className="px-6 py-3 text-[10px] font-bold uppercase tracking-widest text-sage">Due Date</th>
                    <th className="px-6 py-3 text-[10px] font-bold uppercase tracking-widest text-sage">Status</th>
                    <th className="px-6 py-3"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-sand/20">
                  {filteredLoans.map((loan) => (
                    <tr key={loan.id} className="hover:bg-cream/10 transition-colors group">
                      <td className="px-6 py-4">
                        <div className="flex gap-3 items-center">
                          <img src={loan.cover} className="h-12 w-9 object-cover rounded shadow-sm group-hover:scale-105 transition-transform" alt="Cover" referrerPolicy="no-referrer" />
                          <p className="font-bold text-wood text-xs uppercase tracking-tight">{loan.bookTitle}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-xs text-sage font-bold tracking-widest uppercase">{loan.memberName}</td>
                      <td className="px-6 py-4 text-[10px] font-bold text-neutral-500 uppercase">{loan.dueDate}</td>
                      <td className="px-6 py-4">
                        <span className={`flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest ${
                          loan.status === 'Overdue' ? 'text-red-500' : 'text-sage'
                        }`}>
                          {loan.status === 'Overdue' ? <AlertCircle className="h-3 w-3" /> : <CheckCircle2 className="h-3 w-3" />}
                          {loan.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                         <button 
                           onClick={() => returnBook(loan.id)}
                           className="text-[10px] font-bold uppercase tracking-widest text-terracotta hover:underline opacity-0 group-hover:opacity-100 transition-opacity"
                         >
                           Return
                         </button>
                      </td>
                    </tr>
                  ))}
                  {filteredLoans.length === 0 && (
                    <tr>
                      <td colSpan={5} className="px-6 py-12 text-center">
                        <p className="text-sage italic text-sm">No active loan records found.</p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            <footer className="p-4 border-t border-sand text-center bg-cream/10">
               <button className="text-[10px] uppercase font-bold tracking-[0.2em] text-sage hover:underline">
                 Archived Transactions
               </button>
            </footer>
          </div>
        </div>
      </div>

      {/* Library Policy Modal */}
      <Modal
        isOpen={isPolicyModalOpen}
        onClose={() => setIsPolicyModalOpen(false)}
        title="Akili Library Policy"
      >
        <div className="space-y-6 text-sm">
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-terracotta italic text-lg">1. Borrowing Privileges</h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-cream/50 p-3 rounded-xl border border-sand">
                <p className="text-[10px] font-bold uppercase text-sage mb-1">Standard</p>
                <p className="font-medium text-wood">2 Books / 14 Days</p>
              </div>
              <div className="bg-sand/20 p-3 rounded-xl border border-sand">
                <p className="text-[10px] font-bold uppercase text-wood mb-1">Premium</p>
                <p className="font-medium text-terracotta">5 Books / 30 Days</p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-serif font-bold text-terracotta italic text-lg">2. Fines & Penalties</h4>
            <p className="text-sage font-medium leading-relaxed">
              Fines of <span className="text-terracotta font-bold">KES 50 per day</span> apply to all overdue items. 
              Accounts with fines exceeding KES 500 will be suspended until cleared.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="font-serif font-bold text-terracotta italic text-lg">3. Care & Responsibility</h4>
            <p className="text-sage font-medium leading-relaxed">
              Readers are responsible for the physical state of borrowed materials. 
              Loss or significant damage requires replacement or payment of the current market value plus a KES 200 processing fee.
            </p>
          </div>

          <div className="pt-4 border-t border-sand">
             <button 
               onClick={() => setIsPolicyModalOpen(false)}
               className="w-full bg-wood text-cream font-bold py-3 rounded-xl uppercase tracking-widest text-[10px]"
             >
               I Understand the Policy
             </button>
          </div>
        </div>
      </Modal>

      {/* Issue Book Modal */}
      <Modal
        isOpen={isIssueModalOpen}
        onClose={() => setIsIssueModalOpen(false)}
        title="Issue a Record"
      >
        <form onSubmit={handleIssue} className="space-y-5">
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold uppercase tracking-widest text-sage flex items-center gap-2">
              <Book className="h-3 w-3 text-terracotta" />
              Book Title
            </label>
            <select 
              required
              value={issueData.bookId}
              onChange={e => setIssueData({...issueData, bookId: parseInt(e.target.value)})}
              className="w-full p-3.5 rounded-xl border border-sand outline-none focus:border-terracotta focus:ring-4 focus:ring-terracotta/5 bg-cream/30 transition-all font-medium text-sm"
            >
              <option value="0">Choose from catalog...</option>
              {availableBooks.map(book => (
                <option key={book.id} value={book.id}>{book.title} ({book.copies} available)</option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-bold uppercase tracking-widest text-sage flex items-center gap-2">
              <User className="h-3 w-3 text-terracotta" />
              Member Identity
            </label>
            <select 
              required
              value={issueData.memberCardId}
              onChange={e => setIssueData({...issueData, memberCardId: e.target.value})}
              className="w-full p-3.5 rounded-xl border border-sand outline-none focus:border-terracotta focus:ring-4 focus:ring-terracotta/5 bg-cream/30 transition-all font-medium text-sm"
            >
              <option value="">Choose a member...</option>
              {members.map(member => (
                <option key={member.id} value={member.memberId}>{member.name} — {member.memberId}</option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-bold uppercase tracking-widest text-sage flex items-center gap-2">
              <Calendar className="h-3 w-3 text-terracotta" />
              Due Date
            </label>
            <input 
              required
              type="date"
              value={issueData.dueDate}
              onChange={e => setIssueData({...issueData, dueDate: e.target.value})}
              className="w-full p-3.5 rounded-xl border border-sand outline-none focus:border-terracotta focus:ring-4 focus:ring-terracotta/5 bg-cream/30 transition-all font-bold text-xs uppercase tracking-widest"
            />
          </div>

          <div className="bg-sand/20 p-4 rounded-xl text-center border border-sand/30">
            <p className="text-[10px] text-sage font-bold italic tracking-tight">
              A return deadline of 14 days is suggested for Standard accounts.
            </p>
          </div>

          <button type="submit" className="w-full bg-terracotta text-cream font-bold py-4 rounded-xl uppercase tracking-widest shadow-lg shadow-terracotta/20 mt-2 active:scale-95 transition-transform">
            Confirm Loan Record
          </button>
        </form>
      </Modal>
    </div>
  );
}
