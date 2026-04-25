import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Library, 
  Users, 
  ArrowLeftRight, 
  BarChart3, 
  LogOut, 
  LibraryBig,
  LifeBuoy
} from 'lucide-react';
import { cn } from '../lib/utils';
import { useAuth } from '../context/AuthContext';

export const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
  { icon: Library, label: 'Catalog', path: '/catalog' },
  { icon: Users, label: 'Members', path: '/members' },
  { icon: ArrowLeftRight, label: 'Borrowing', path: '/borrowing' },
  { icon: BarChart3, label: 'Analytics', path: '/analytics' },
  { icon: LifeBuoy, label: 'Support', path: '/support' },
];

export default function Sidebar() {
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
    <aside className="hidden w-64 flex-col bg-sidebar text-sidebar-foreground lg:flex">
      {/* Brand */}
      <div className="flex items-center gap-3 p-8">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-terracotta text-cream">
          <LibraryBig className="h-6 w-6" />
        </div>
        <div>
          <h1 className="font-serif text-2xl font-bold text-cream italic border-b-2 border-terracotta pb-1 leading-tight">Akili</h1>
          <p className="text-[10px] uppercase tracking-wider opacity-60">Library System</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 px-4 py-4">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 rounded-lg px-4 py-3 transition-colors uppercase tracking-widest text-[11px] font-bold",
                isActive 
                  ? "bg-terracotta text-cream shadow-lg shadow-black/10" 
                  : "hover:bg-cream/5 text-sidebar-foreground hover:text-white"
              )
            }
          >
            <item.icon className="h-5 w-5" />
            <span className="font-medium">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* User Info & Logout */}
      <div className="border-t border-white/10 p-4">
        <div className="mb-4 flex items-center gap-3 px-4">
          <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-terracotta text-cream font-bold text-sm overflow-hidden">
            {user?.avatar ? (
              <img src={user.avatar} alt="Avatar" className="h-full w-full object-cover" />
            ) : (
              getInitials(user?.name || 'User')
            )}
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="truncate text-sm font-semibold text-white">{user?.name || 'Guest Member'}</p>
            <p className="truncate text-[11px] opacity-60">Mombasa Central</p>
          </div>
          <button 
            onClick={handleLogout}
            className="text-white/40 hover:text-white transition-colors cursor-pointer"
            title="Logout"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
