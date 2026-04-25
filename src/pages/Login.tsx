import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LibraryBig, Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { motion } from 'motion/react';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await login(email, password);
      navigate('/');
    } catch (err: any) {
      console.error('Login error:', err);
      setError(err.message || 'Failed to sign in. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen w-full bg-neutral-50 overflow-y-auto font-sans relative">
      {/* Background image for mobile/tablet */}
      <div className="fixed inset-0 lg:hidden">
        <img 
          src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&q=80&w=1080&h=1920&blur=3" 
          alt="Books Background" 
          className="h-full w-full object-cover brightness-[0.2]"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-wood/40 mix-blend-multiply"></div>
      </div>

      <div className="relative hidden w-1/2 lg:block">
        <img 
          src="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&q=80&w=1920&h=1080&blur=2" 
          alt="Bookshelf stacks" 
          className="absolute inset-0 h-full w-full object-cover brightness-[0.3]"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-wood/30 mix-blend-multiply"></div>
        <div className="absolute inset-0 p-16 flex flex-col justify-center items-center text-center">
           <div className="mb-12">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-white/10 backdrop-blur-lg border border-white/20 mb-6 drop-shadow-2xl">
                <LibraryBig className="h-12 w-12 text-white" />
              </div>
              <h1 className="font-display text-7xl font-bold text-white tracking-widest uppercase">Akili</h1>
           </div>
           
           <h2 className="text-2xl font-light text-white/80 max-w-md tracking-widest uppercase mb-8">
             Library Management System
           </h2>
           <div className="h-0.5 w-16 bg-white/40 mb-8"></div>
           <p className="text-white/60 font-medium italic tracking-widest text-xs uppercase">
             Mombasa County · Kenya
           </p>
        </div>
      </div>

      <div className="relative z-10 flex w-full items-center justify-center p-8 lg:w-1/2">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-sm bg-white/90 backdrop-blur-xl p-8 rounded-3xl border border-white/50 shadow-2xl lg:bg-transparent lg:border-none lg:shadow-none lg:backdrop-blur-none lg:p-0"
        >
          <header className="mb-12 text-center lg:text-left">
            <h1 className="lg:hidden font-display text-3xl font-bold text-primary tracking-widest uppercase mb-4">Akili</h1>
            <h3 className="text-4xl font-bold tracking-tight text-neutral-800 mb-2">Welcome Back</h3>
            <p className="text-neutral-500 font-medium">Please enter your details to sign in.</p>
          </header>

          <form onSubmit={handleLogin} className="space-y-6">
            {error && (
              <div className="p-4 bg-red-50 text-red-600 rounded-xl text-sm border border-red-100 font-medium text-center">
                {error}
              </div>
            )}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-neutral-400">Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-neutral-300 group-focus-within:text-primary transition-colors" />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@email.com" 
                  required
                  className="w-full bg-white pl-12 pr-4 py-4 rounded-2xl border border-neutral-200 outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all shadow-sm font-medium"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-neutral-400">Password</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-neutral-300 group-focus-within:text-primary transition-colors" />
                <input 
                  type={showPassword ? "text" : "password"} 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••" 
                  required
                  className="w-full bg-white pl-12 pr-12 py-4 rounded-2xl border border-neutral-200 outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all shadow-sm font-medium"
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-300 hover:text-neutral-600 transition-colors"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div className="pt-2">
              <button 
                type="submit"
                disabled={loading}
                className="w-full bg-primary hover:bg-primary/95 text-white font-bold py-4 rounded-2xl shadow-xl shadow-primary/30 transition-all hover:translate-y-[-2px] active:translate-y-[0px] uppercase tracking-widest text-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Authenticating...' : 'Sign In'}
              </button>
            </div>

            <p className="text-center text-sm text-neutral-500 mt-8">
              Don't have an account? <Link to="/signup" className="text-primary font-bold hover:underline">Sign up for free</Link>
            </p>
          </form>

          <footer className="mt-20 border-t pt-8 text-center text-[10px] text-neutral-300 uppercase tracking-widest font-bold">
            © 2026 Akili Library · Trusted by Mombasa
          </footer>
        </motion.div>
      </div>
    </div>
  );
}
