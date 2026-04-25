import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LibraryBig, User, Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { motion } from 'motion/react';
import { useAuth } from '../context/AuthContext';

export default function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { signup } = useAuth();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    setError(null);
    setLoading(true);
    try {
      await signup(email, password, name);
      navigate('/login');
    } catch (err: any) {
      console.error('Signup error:', err);
      setError(err.message || 'Failed to create account. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen w-full bg-neutral-50 overflow-y-auto font-sans relative">
      {/* Background image for mobile/tablet */}
      <div className="fixed inset-0 lg:hidden">
        <img 
          src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&q=80&w=1080&h=1920&blur=4" 
          alt="Ancient Books" 
          className="h-full w-full object-cover brightness-[0.2]"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-wood/50 mix-blend-multiply"></div>
      </div>

      {/* Left Column: Image/Branding */}
      <div className="relative hidden w-1/2 lg:block">
        <img 
          src="https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&q=80&w=1920&h=1080&blur=3" 
          alt="Library Stacks" 
          className="absolute inset-0 h-full w-full object-cover brightness-[0.3]"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-wood/40 mix-blend-multiply transition-opacity group-hover:opacity-0"></div>
        
        <div className="absolute inset-0 p-16 flex flex-col justify-end">
           <div className="flex items-center gap-4 mb-8">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 backdrop-blur-md border border-white/20">
                <LibraryBig className="h-10 w-10 text-white" />
              </div>
              <h1 className="font-display text-5xl font-bold text-white tracking-tight">Akili</h1>
           </div>
           
           <h2 className="text-3xl font-medium text-white max-w-lg leading-tight mb-4">
              Empowering communities through knowledge. Join Mombasa's modern library management system.
           </h2>
           <p className="text-white/60 font-medium italic tracking-wide">
              Akili — Mfumo wa Usimamizi wa Maktaba
           </p>
        </div>
      </div>

      {/* Right Column: Auth Form */}
      <div className="relative z-10 flex w-full items-center justify-center p-8 lg:w-1/2">
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full max-w-md bg-white/95 backdrop-blur-lg p-8 rounded-3xl border border-white shadow-2xl shadow-black/20 lg:shadow-none lg:border-neutral-100 lg:bg-white"
        >
          <header className="mb-8">
            <h1 className="lg:hidden font-display text-3xl font-bold text-primary tracking-widest uppercase mb-4 text-center">Akili</h1>
            <h3 className="text-3xl font-bold tracking-tight text-neutral-800">Create Account</h3>
            <p className="text-neutral-500 font-medium">Jiunge nasi — Join us today</p>
          </header>

          <form onSubmit={handleSignup} className="space-y-6">
            {error && (
              <div className="p-4 bg-red-50 text-red-600 rounded-xl text-sm border border-red-100 font-medium text-center">
                {error}
              </div>
            )}
            {/* Full Name */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-neutral-500">Full Name</label>
              <div className="relative group">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-neutral-300 group-focus-within:text-primary transition-colors" />
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Mwangi" 
                  required
                  className="w-full bg-neutral-50 pl-12 pr-4 py-3 rounded-xl border border-neutral-200 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all placeholder:text-neutral-400 font-medium"
                />
              </div>
            </div>

            {/* Email */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-neutral-500">Email</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-neutral-300 group-focus-within:text-primary transition-colors" />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com" 
                  required
                  className="w-full bg-neutral-50 pl-12 pr-4 py-3 rounded-xl border border-neutral-200 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all placeholder:text-neutral-400 font-medium"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-neutral-500">Password</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-neutral-300 group-focus-within:text-primary transition-colors" />
                <input 
                  type={showPassword ? "text" : "password"} 
                  placeholder="••••••••" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full bg-neutral-50 pl-12 pr-12 py-3 rounded-xl border border-neutral-200 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all placeholder:text-neutral-400 font-medium"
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

            {/* Confirm Password */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-neutral-500">Confirm Password</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-neutral-300 group-focus-within:text-primary transition-colors" />
                <input 
                  type={showPassword ? "text" : "password"} 
                  placeholder="••••••••" 
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  className="w-full bg-neutral-50 pl-12 pr-4 py-3 rounded-xl border border-neutral-200 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all placeholder:text-neutral-400 font-medium"
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-primary hover:bg-primary/95 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 transition-all hover:scale-[1.01] active:scale-[0.99] uppercase tracking-wide disabled:opacity-50"
            >
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>

            <p className="text-center text-sm text-neutral-500">
              Already have an account? <Link to="/login" className="text-primary font-bold hover:underline">Sign in</Link>
            </p>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
