import React, { useState } from 'react';
import { Search, UserPlus, Phone, CreditCard, ChevronRight, User, Mail, Calendar, Plus, Filter, Activity as ActivityIcon, Edit3 } from 'lucide-react';
import { useLibrary, Member } from '../context/LibraryContext';
import Modal from '../components/Modal';

export default function Members() {
  const { members, addMember, updateMember, recordActivity, activities } = useLibrary();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState<'All' | 'Standard' | 'Premium' | 'Student'>('All');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  const [isUpdating, setIsUpdating] = useState(false);
  const [newMember, setNewMember] = useState({
    name: '',
    phone: '',
    category: 'Standard' as const,
  });

  const filteredMembers = members.filter(member => {
    const matchesSearch = member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.memberId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.phone.includes(searchQuery);
    const matchesFilter = filterCategory === 'All' || member.category === filterCategory;
    return matchesSearch && matchesFilter;
  });

  const [isActivityModalOpen, setIsActivityModalOpen] = useState(false);
  const [isStatusModalOpen, setIsStatusModalOpen] = useState(false);
  const [activityNote, setActivityNote] = useState('');
  const [activityType, setActivityType] = useState('Staff Note');

  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault();
    addMember(newMember);
    setIsAddModalOpen(false);
    setNewMember({ name: '', phone: '', category: 'Standard' });
  };

  const handleRecordActivitySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedMember && activityNote) {
      recordActivity(selectedMember.memberId, activityType, activityNote);
      setActivityNote('');
      setIsActivityModalOpen(false);
    }
  };

  const handleUpdateStatusSubmit = (status: 'Active' | 'Warning' | 'Inactive') => {
    if (selectedMember) {
      updateMember(selectedMember.id, { status });
      setSelectedMember({ ...selectedMember, status });
      setIsStatusModalOpen(false);
    }
  };

  const memberActivities = activities.filter(a => selectedMember && a.memberId === selectedMember.memberId);

  return (
    <div className="space-y-6 text-ink">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-4xl font-bold italic text-terracotta tracking-tight">Members</h2>
          <p className="text-sage italic font-medium text-sm">Manage and view your library's registered community members</p>
        </div>
        <button 
          onClick={() => setIsAddModalOpen(true)}
          className="flex items-center gap-2 bg-terracotta text-cream px-6 py-2.5 rounded-xl font-bold uppercase text-xs tracking-widest shadow-lg shadow-black/10 hover:brightness-110 hover:shadow-terracotta/20 transition-all active:scale-95"
        >
          <UserPlus className="h-4 w-4" />
          Register Member
        </button>
      </header>

      <div className="flex flex-col md:flex-row gap-4 items-center">
        <div className="relative group flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 h-5 w-5 group-focus-within:text-terracotta transition-colors" />
          <input 
            type="text" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, ID, or phone..." 
            className="w-full bg-white pl-10 pr-4 py-3 rounded-xl border border-sand outline-none focus:ring-2 focus:ring-terracotta/10 focus:border-terracotta shadow-sm transition-all shadow-black/[0.02]"
          />
        </div>
        <div className="flex gap-2">
          {['All', 'Standard', 'Premium', 'Student'].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat as any)}
              className={`px-4 py-3 rounded-xl border text-[10px] font-bold uppercase tracking-widest transition-all ${
                filterCategory === cat 
                  ? 'bg-wood text-cream border-wood shadow-md' 
                  : 'bg-white text-sage border-sand hover:bg-cream'
              }`}
            >
              <Filter className="inline-block h-3 w-3 mr-1" />
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredMembers.map((member) => (
          <div key={member.id} className="bg-white p-6 rounded-2xl border border-sand shadow-sm hover:shadow-md transition-all cursor-pointer group">
            <header className="flex items-center justify-between mb-4">
              <div className="h-12 w-12 rounded-full overflow-hidden flex items-center justify-center font-bold text-sage text-lg bg-cream border border-sand/50 shadow-inner group-hover:border-terracotta/30 transition-colors">
                {member.avatar ? (
                   <img src={member.avatar} alt="Avatar" className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500" referrerPolicy="no-referrer" />
                ) : (
                   member.name.split(' ').map(n => n[0]).join('')
                )}
              </div>
              <span className={`text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full border ${
                member.status === 'Active' 
                  ? 'bg-green-50 text-green-600 border-green-100' 
                  : member.status === 'Warning'
                  ? 'bg-yellow-50 text-yellow-600 border-yellow-100'
                  : 'bg-red-50 text-red-600 border-red-100'
              }`}>
                {member.status}
              </span>
            </header>
            
            <h3 className="font-serif font-bold text-wood text-lg leading-tight uppercase mb-1 truncate">{member.name}</h3>
            <p className="text-[10px] text-sage font-bold tracking-widest uppercase mb-4">{member.memberId}</p>
            
            <div className="space-y-2 mb-6 border-t border-sand/20 pt-4">
              <div className="flex justify-between text-[10px] font-bold uppercase text-neutral-400 tracking-wider">
                 <span>Category</span>
                 <span className="text-wood">{member.category}</span>
              </div>
              <div className="flex justify-between text-[10px] font-bold uppercase text-neutral-400 tracking-wider">
                 <span>Active Loans</span>
                 <span className="text-wood">{member.activeLoans} books</span>
              </div>
            </div>
            
            <button 
              onClick={() => setSelectedMember(member)}
              className="w-full border border-sand hover:border-terracotta/20 hover:bg-terracotta/5 text-terracotta text-[10px] uppercase font-bold tracking-widest py-2 rounded-lg transition-all flex items-center justify-center gap-2"
            >
              View Profile
              <ChevronRight className="h-3 w-3" />
            </button>
          </div>
        ))}
        {filteredMembers.length === 0 && (
          <div className="col-span-full py-16 text-center bg-white rounded-2xl border border-dotted border-sand">
            <User className="h-12 w-12 text-sand/50 mx-auto mb-4" />
            <p className="text-sage italic font-medium">No members match your search criteria.</p>
          </div>
        )}
      </div>

      {/* Register Member Modal */}
      <Modal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
        title="Register New Member"
      >
        <form onSubmit={handleAddMember} className="space-y-5">
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold uppercase tracking-widest text-sage flex items-center gap-2">
              <User className="h-3 w-3 text-terracotta" />
              Full Name
            </label>
            <input 
              required
              value={newMember.name}
              onChange={e => setNewMember({...newMember, name: e.target.value})}
              className="w-full p-3.5 rounded-xl border border-sand outline-none focus:border-terracotta focus:ring-4 focus:ring-terracotta/5 bg-cream/30 transition-all font-medium text-sm"
              placeholder="e.g. Amina Hassan"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold uppercase tracking-widest text-sage flex items-center gap-2">
              <Phone className="h-3 w-3 text-terracotta" />
              Phone Number
            </label>
            <input 
              required
              value={newMember.phone}
              onChange={e => setNewMember({...newMember, phone: e.target.value})}
              className="w-full p-3.5 rounded-xl border border-sand outline-none focus:border-terracotta focus:ring-4 focus:ring-terracotta/5 bg-cream/30 transition-all font-medium text-sm"
              placeholder="+254 7..."
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold uppercase tracking-widest text-sage flex items-center gap-2">
              <Plus className="h-3 w-3 text-terracotta" />
              Account Type
            </label>
            <select 
              value={newMember.category}
              onChange={e => setNewMember({...newMember, category: e.target.value as any})}
              className="w-full p-3.5 rounded-xl border border-sand outline-none focus:border-terracotta bg-cream/30 font-bold text-[10px] uppercase tracking-widest"
            >
              <option value="Standard">Standard</option>
              <option value="Premium">Premium</option>
              <option value="Student">Student</option>
            </select>
          </div>
          <div className="bg-sand/20 p-4 rounded-xl border border-sand/30">
            <p className="text-[10px] text-sage italic text-center">
              New members are automatically assigned a unique ID and initialized as "Active".
            </p>
          </div>
          <button type="submit" className="w-full bg-terracotta text-cream font-bold py-4 rounded-xl uppercase tracking-widest shadow-lg shadow-terracotta/20 mt-4 active:scale-95 transition-transform">
            Register Member
          </button>
        </form>
      </Modal>

      {/* View Profile Modal */}
      <Modal
        isOpen={selectedMember !== null}
        onClose={() => {
          setSelectedMember(null);
          setIsUpdating(false);
        }}
        title="Member Details"
      >
        {selectedMember && (
          <div className="space-y-8">
            <div className="flex flex-col items-center text-center">
              <div className="h-28 w-28 rounded-full overflow-hidden border-4 border-white shadow-xl bg-cream mb-4">
                <img 
                  src={selectedMember.avatar || `https://picsum.photos/seed/${selectedMember.id}/150/150`} 
                  alt={selectedMember.name} 
                  className="h-full w-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h4 className="font-serif text-3xl font-bold text-wood tracking-tight">{selectedMember.name}</h4>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-[10px] font-bold text-sage uppercase tracking-widest bg-sand/20 px-2 py-0.5 rounded-md">{selectedMember.memberId}</span>
                <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-md ${
                  selectedMember.status === 'Active' ? 'bg-green-100 text-green-700' : selectedMember.status === 'Warning' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
                }`}>
                  {selectedMember.status}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-px bg-sand/30 border border-sand/30 rounded-2xl overflow-hidden shadow-sm">
              <div className="bg-white p-4 space-y-1">
                <div className="flex items-center gap-2 text-[10px] font-bold text-sage uppercase tracking-widest">
                  <Mail className="h-3 w-3" />
                  Category
                </div>
                <p className="text-sm font-bold text-wood">{selectedMember.category}</p>
              </div>
              <div className="bg-white p-4 space-y-1">
                <div className="flex items-center gap-2 text-[10px] font-bold text-sage uppercase tracking-widest">
                  <Phone className="h-3 w-3" />
                  Contact
                </div>
                <p className="text-sm font-bold text-wood">{selectedMember.phone}</p>
              </div>
              <div className="bg-white p-4 space-y-1">
                <div className="flex items-center gap-2 text-[10px] font-bold text-sage uppercase tracking-widest">
                  <Calendar className="h-3 w-3" />
                  Joined Library
                </div>
                <p className="text-sm font-bold text-wood">{selectedMember.joinDate}</p>
              </div>
              <div className="bg-white p-4 space-y-1">
                <div className="flex items-center gap-2 text-[10px] font-bold text-sage uppercase tracking-widest">
                  <CreditCard className="h-3 w-3" />
                  Active Loans
                </div>
                <p className="text-sm font-bold text-wood">{selectedMember.activeLoans} Books</p>
              </div>
            </div>

            {/* Recent Activity Section */}
            <div>
              <div className="flex justify-between items-center mb-3">
                <h5 className="text-[10px] font-bold uppercase tracking-widest text-wood flex items-center gap-2">
                  <ActivityIcon className="h-3 w-3 text-terracotta" />
                  Recent History
                </h5>
              </div>
              <div className="space-y-2 max-h-32 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-sand">
                {memberActivities.length > 0 ? memberActivities.map(activity => (
                  <div key={activity.id} className="text-[9px] bg-cream/30 p-2 rounded-lg border border-sand/30">
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-bold text-terracotta uppercase">{activity.type}</span>
                      <span className="text-neutral-400">{new Date(activity.date).toLocaleDateString()}</span>
                    </div>
                    <p className="text-wood italic">{activity.description}</p>
                  </div>
                )) : (
                  <p className="text-[9px] text-sage italic text-center py-4">No recent history recorded.</p>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-3">
               <button 
                 onClick={() => setIsActivityModalOpen(true)}
                 className="w-full py-4 bg-wood text-cream font-bold text-xs uppercase tracking-widest rounded-xl shadow-lg shadow-wood/10 hover:bg-wood/95 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
               >
                 <ActivityIcon className="h-4 w-4" />
                 Record Activity
               </button>
               <button 
                 onClick={() => setIsStatusModalOpen(true)}
                 className="w-full py-4 text-terracotta border-2 border-terracotta/20 font-bold text-xs uppercase tracking-widest rounded-xl hover:bg-terracotta/5 transition-all flex items-center justify-center gap-2"
               >
                 <Edit3 className="h-4 w-4" />
                 Update Membership Status
               </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Record Activity Sub-Modal */}
      <Modal isOpen={isActivityModalOpen} onClose={() => setIsActivityModalOpen(false)} title="Record Activity">
        <form onSubmit={handleRecordActivitySubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold uppercase tracking-widest text-sage">Activity Type</label>
            <select 
              value={activityType}
              onChange={e => setActivityType(e.target.value)}
              className="w-full p-3 rounded-xl border border-sand outline-none focus:border-terracotta bg-cream/30 font-bold text-[10px] uppercase tracking-widest"
            >
              <option value="Staff Note">Staff Note</option>
              <option value="Fee Settlement">Fee Settlement</option>
              <option value="Profile Correction">Profile Correction</option>
              <option value="Reference Request">Reference Request</option>
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold uppercase tracking-widest text-sage">Details</label>
            <textarea 
              required
              rows={3}
              value={activityNote}
              onChange={e => setActivityNote(e.target.value)}
              placeholder="Enter activity description..."
              className="w-full p-3 rounded-xl border border-sand outline-none focus:border-terracotta bg-cream/30 text-sm"
            />
          </div>
          <button type="submit" className="w-full bg-wood text-cream font-bold py-3 rounded-xl uppercase tracking-widest text-[10px]">
            Save Activity Log
          </button>
        </form>
      </Modal>

      {/* Update Status Sub-Modal */}
      <Modal isOpen={isStatusModalOpen} onClose={() => setIsStatusModalOpen(false)} title="Update Membership Status">
        <div className="grid grid-cols-1 gap-3">
          {['Active', 'Warning', 'Inactive'].map((status) => (
            <button
              key={status}
              onClick={() => handleUpdateStatusSubmit(status as any)}
              className={`w-full py-4 rounded-xl border-2 font-bold uppercase tracking-widest text-xs transition-all flex items-center justify-between px-6 ${
                selectedMember?.status === status
                  ? 'border-terracotta bg-terracotta/5 text-terracotta shadow-inner'
                  : 'border-sand hover:border-terracotta/30 text-wood'
              }`}
            >
              {status}
              {selectedMember?.status === status && <div className="h-2 w-2 rounded-full bg-terracotta shadow-[0_0_8px_rgba(166,93,61,0.5)]" />}
            </button>
          ))}
          <p className="text-[10px] text-sage italic text-center mt-2 px-4">
            Changes are immediate and affect borrowing privileges.
          </p>
        </div>
      </Modal>
    </div>
  );
}
