import { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { Menu, X, LibraryBig, LogOut } from 'lucide-react';
import Sidebar, { navItems } from './Sidebar';
import { useAuth } from '../context/AuthContext';
import { cn } from '../lib/utils';

export default function Layout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
  };

  return (
    <div className="flex min-h-screen bg-cream font-sans text-ink">
      <Sidebar />
      
      <div className="flex flex-1 flex-col">
        {/* Mobile/Tablet Header */}
        <header className="sticky top-0 z-40 flex h-16 shrink-0 items-center justify-between bg-sidebar px-4 text-cream lg:hidden">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded bg-terracotta">
              <LibraryBig className="h-5 w-5" />
            </div>
            <h1 className="font-serif text-xl font-bold italic tracking-tight">Akili</h1>
          </div>
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="rounded-lg p-2 hover:bg-white/10 transition-colors"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </header>

        {/* Dropdown Menu for Mobile/Tablet */}
        {isMobileMenuOpen && (
          <div className="fixed inset-0 top-16 z-50 bg-black/60 lg:hidden" onClick={() => setIsMobileMenuOpen(false)}>
            <div 
              className="absolute left-0 right-0 top-0 mt-px max-h-[calc(100vh-64px)] overflow-y-auto border-b border-white/10 bg-sidebar p-6 shadow-2xl animate-in fade-in slide-in-from-top-4 duration-200"
              onClick={e => e.stopPropagation()}
            >
              <nav className="grid gap-2">
                {navItems.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      cn(
                        "flex items-center gap-4 rounded-xl px-5 py-4 transition-all uppercase tracking-[0.2em] text-[10px] font-black",
                        isActive 
                          ? "bg-terracotta text-cream shadow-xl shadow-terracotta/20 scale-[1.02]" 
                          : "text-sidebar-foreground border border-white/5 hover:border-white/20 hover:text-white"
                      )
                    }
                  >
                    <item.icon className="h-5 w-5" />
                    <span>{item.label}</span>
                  </NavLink>
                ))}
              </nav>

              <div className="mt-6 border-t border-white/10 pt-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-terracotta font-bold text-sm">
                      {user?.avatar ? (
                        <img src={user.avatar} alt="Avatar" className="h-full w-full rounded-full object-cover" />
                      ) : (
                        getInitials(user?.name || 'User')
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-bold">{user?.name || 'Guest'}</p>
                      <p className="text-[10px] opacity-60">Librarian • Mombasa</p>
                    </div>
                  </div>
                  <button 
                    onClick={handleLogout}
                    className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-white hover:bg-terracotta hover:text-cream transition-all"
                  >
                    <LogOut className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
