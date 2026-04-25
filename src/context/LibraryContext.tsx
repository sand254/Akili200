import React, { createContext, useContext, useState, useEffect } from 'react';

export interface Book {
  id: number;
  title: string;
  author: string;
  isbn: string;
  status: 'Available' | 'Lent Out' | 'Lost';
  category: string;
  language: string;
  copies: number;
  cover: string;
}

export interface Member {
  id: number;
  name: string;
  memberId: string;
  joinDate: string;
  activeLoans: number;
  status: 'Active' | 'Warning' | 'Inactive';
  category: 'Standard' | 'Premium' | 'Student';
  phone: string;
  avatar?: string;
}

export interface Loan {
  id: number;
  bookTitle: string;
  bookId: number;
  memberName: string;
  memberId: string;
  dueDate: string;
  status: 'On Track' | 'Overdue' | 'Returned';
  cover: string;
}

export interface Activity {
  id: number;
  memberId: string;
  type: string;
  description: string;
  date: string;
}

interface LibraryContextType {
  books: Book[];
  members: Member[];
  loans: Loan[];
  activities: Activity[];
  addBook: (book: Omit<Book, 'id'>) => void;
  addMember: (member: Omit<Member, 'id' | 'joinDate' | 'memberId' | 'activeLoans' | 'status'>) => void;
  updateMember: (id: number, updates: Partial<Member>) => void;
  recordActivity: (memberId: string, type: string, description: string) => void;
  issueBook: (bookId: number, memberCardId: string, dueDate: string) => void;
  returnBook: (loanId: number) => void;
  deleteBook: (id: number) => void;
  deleteMember: (id: number) => void;
}

const LibraryContext = createContext<LibraryContextType | undefined>(undefined);

const initialBooks: Book[] = [
  { id: 1, title: 'Things Fall Apart', author: 'Chinua Achebe', isbn: '978-0385474542', status: 'Available', category: 'Fiction', language: 'English', copies: 3, cover: 'https://covers.openlibrary.org/b/isbn/9780385474542-L.jpg' },
  { id: 2, title: 'Weep Not, Child', author: 'Ngũgĩ wa Thiong\'o', isbn: '978-0143106692', status: 'Available', category: 'Fiction', language: 'English', copies: 1, cover: 'https://covers.openlibrary.org/b/isbn/9780143106692-L.jpg' },
  { id: 3, title: 'Born a Crime', author: 'Trevor Noah', isbn: '978-0399588174', status: 'Lent Out', category: 'Non-Fiction', language: 'English', copies: 0, cover: 'https://covers.openlibrary.org/b/isbn/9780399588174-L.jpg' },
  { id: 4, title: 'Petals of Blood', author: 'Ngũgĩ wa Thiong\'o', isbn: '978-0143039174', status: 'Available', category: 'Fiction', language: 'English', copies: 2, cover: 'https://covers.openlibrary.org/b/isbn/9780143039174-L.jpg' },
  { id: 5, title: 'Half of a Yellow Sun', author: 'Chimamanda Ngozi Adichie', isbn: '978-0007200283', status: 'Available', category: 'Fiction', language: 'English', copies: 4, cover: 'https://covers.openlibrary.org/b/isbn/9780007200283-L.jpg' },
];

const initialMembers: Member[] = [
  { id: 1, name: 'Amina Hassan', memberId: 'AKL-2026-001', joinDate: '2026-01-12', activeLoans: 2, status: 'Active', category: 'Standard', phone: '+254 712 345 678', avatar: 'https://picsum.photos/seed/member1/150/150' },
  { id: 2, name: 'James Ochieng', memberId: 'AKL-2026-002', joinDate: '2026-01-15', activeLoans: 1, status: 'Active', category: 'Premium', phone: '+254 723 456 789', avatar: 'https://picsum.photos/seed/member2/150/150' },
  { id: 3, name: 'Peter Mwangi', memberId: 'AKL-2026-003', joinDate: '2026-02-01', activeLoans: 0, status: 'Warning', category: 'Standard', phone: '+254 734 567 890', avatar: 'https://picsum.photos/seed/member3/150/150' },
  { id: 4, name: 'Halima Juma', memberId: 'AKL-2026-004', joinDate: '2026-02-05', activeLoans: 1, status: 'Active', category: 'Student', phone: '+254 745 678 901', avatar: 'https://picsum.photos/seed/member4/150/150' },
];

const initialLoans: Loan[] = [
  { id: 1, bookTitle: 'Things Fall Apart', bookId: 1, memberName: 'Amina Hassan', memberId: 'AKL-2026-001', dueDate: '2026-04-20', status: 'On Track', cover: 'https://covers.openlibrary.org/b/isbn/9780385474542-L.jpg' },
  { id: 2, bookTitle: 'Born a Crime', bookId: 3, memberName: 'Peter Mwangi', memberId: 'AKL-2026-003', dueDate: '2026-04-10', status: 'Overdue', cover: 'https://covers.openlibrary.org/b/isbn/9780399588174-L.jpg' },
  { id: 3, bookTitle: 'Half of a Yellow Sun', bookId: 5, memberName: 'Halima Juma', memberId: 'AKL-2026-004', dueDate: '2026-04-25', status: 'On Track', cover: 'https://covers.openlibrary.org/b/isbn/9780007200283-L.jpg' },
];

export function LibraryProvider({ children }: { children: React.ReactNode }) {
  const [books, setBooks] = useState<Book[]>(() => {
    const saved = localStorage.getItem('akili_books');
    return saved ? JSON.parse(saved) : initialBooks;
  });

  const [members, setMembers] = useState<Member[]>(() => {
    const saved = localStorage.getItem('akili_members');
    return saved ? JSON.parse(saved) : initialMembers;
  });

  const [loans, setLoans] = useState<Loan[]>(() => {
    const saved = localStorage.getItem('akili_loans');
    return saved ? JSON.parse(saved) : initialLoans;
  });

  const [activities, setActivities] = useState<Activity[]>(() => {
    const saved = localStorage.getItem('akili_activities');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('akili_books', JSON.stringify(books));
  }, [books]);

  useEffect(() => {
    localStorage.setItem('akili_members', JSON.stringify(members));
  }, [members]);

  useEffect(() => {
    localStorage.setItem('akili_loans', JSON.stringify(loans));
  }, [loans]);

  useEffect(() => {
    localStorage.setItem('akili_activities', JSON.stringify(activities));
  }, [activities]);

  const addBook = (book: Omit<Book, 'id'>) => {
    const newBook = { ...book, id: Date.now() };
    setBooks(prev => [...prev, newBook]);
  };

  const addMember = (member: Omit<Member, 'id' | 'joinDate' | 'memberId' | 'activeLoans' | 'status'>) => {
    const newMember: Member = {
      ...member,
      id: Date.now(),
      memberId: `AKL-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`,
      joinDate: new Date().toISOString().split('T')[0],
      activeLoans: 0,
      status: 'Active'
    };
    setMembers(prev => [...prev, newMember]);
  };

  const updateMember = (id: number, updates: Partial<Member>) => {
    setMembers(prev => prev.map(m => m.id === id ? { ...m, ...updates } : m));
  };

  const recordActivity = (memberId: string, type: string, description: string) => {
    const newActivity: Activity = {
      id: Date.now(),
      memberId,
      type,
      description,
      date: new Date().toISOString()
    };
    setActivities(prev => [newActivity, ...prev]);
  };

  const issueBook = (bookId: number, memberCardId: string, dueDate: string) => {
    const book = books.find(b => b.id === bookId);
    const member = members.find(m => m.memberId === memberCardId);

    if (book && member && book.copies > 0) {
      const newLoan: Loan = {
        id: Date.now(),
        bookTitle: book.title,
        bookId: book.id,
        memberName: member.name,
        memberId: member.memberId,
        dueDate,
        status: 'On Track',
        cover: book.cover
      };

      setLoans(prev => [...prev, newLoan]);
      setBooks(prev => prev.map(b => b.id === bookId ? { ...b, copies: b.copies - 1, status: b.copies - 1 === 0 ? 'Lent Out' as const : b.status } : b));
      setMembers(prev => prev.map(m => m.memberId === memberCardId ? { ...m, activeLoans: m.activeLoans + 1 } : m));
      recordActivity(member.memberId, 'Loan', `Borrowed book: ${book.title}`);
    }
  };

  const returnBook = (loanId: number) => {
    const loan = loans.find(l => l.id === loanId);
    if (loan) {
      setLoans(prev => prev.filter(l => l.id !== loanId));
      setBooks(prev => prev.map(b => b.id === loan.bookId ? { ...b, copies: b.copies + 1, status: 'Available' as const } : b));
      setMembers(prev => prev.map(m => m.memberId === loan.memberId ? { ...m, activeLoans: Math.max(0, m.activeLoans - 1) } : m));
      recordActivity(loan.memberId, 'Return', `Returned book: ${loan.bookTitle}`);
    }
  };

  const deleteBook = (id: number) => setBooks(prev => prev.filter(b => b.id !== id));
  const deleteMember = (id: number) => setMembers(prev => prev.filter(m => m.id !== id));

  return (
    <LibraryContext.Provider value={{
      books,
      members,
      loans,
      activities,
      addBook,
      addMember,
      updateMember,
      recordActivity,
      issueBook,
      returnBook,
      deleteBook,
      deleteMember
    }}>
      {children}
    </LibraryContext.Provider>
  );
}

export function useLibrary() {
  const context = useContext(LibraryContext);
  if (context === undefined) {
    throw new Error('useLibrary must be used within a LibraryProvider');
  }
  return context;
}
