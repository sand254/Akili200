import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { useAuth } from '../context/AuthContext';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const { resetPassword } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await resetPassword(email);
      setIsSubmitted(true);
    } catch (err: any) {
      console.error('Password reset error:', err);
      setError(err.message || 'Failed to send reset link. Please check the email address.');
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
           <h1 className="font-display text-7xl font-bold text-white tracking-widest uppercase">Akili</h1>
           <p className="text-white/60 font-medium italic tracking-widest text-xs uppercase mt-4">
             Library Management System
           </p>
        </div>
      </div>

      <div className="relative z-10 flex w-full items-center justify-center p-8 lg:w-1/2">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-sm bg-white/95 backdrop-blur-xl p-8 rounded-3xl border border-white/50 shadow-2xl lg:bg-transparent lg:border-none lg:shadow-none lg:backdrop-blur-none lg:p-0"
        >
          <header className="mb-8 text-center lg:text-left">
            <Link to="/login" className="inline-flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest mb-6 hover:translate-x-[-4px] transition-transform">
              <ArrowLeft className="h-4 w-4" />
              Back to Login
            </Link>
            <h3 className="text-4xl font-bold tracking-tight text-neutral-800 mb-2">Reset Password</h3>
            <p className="text-neutral-500 font-medium">Enter your email and we'll send you a link to reset your password.</p>
          </header>

          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="space-y-6">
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
                    className="w-full bg-white pl-12 pr-4 py-4 rounded-2xl border border-neutral-200 outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all shadow-sm"
                  />
                </div>
              </div>

              <button 
                type="submit"
                className="w-full bg-primary hover:bg-primary/95 text-white font-bold py-4 rounded-2xl shadow-xl shadow-primary/30 transition-all hover:translate-y-[-2px] active:translate-y-[0px] uppercase tracking-widest text-sm"
              >
                Send Reset Link
              </button>
            </form>
          ) : (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center bg-green-50 p-8 rounded-3xl border border-green-100"
            >
              <CheckCircle2 className="h-12 w-12 text-green-500 mx-auto mb-4" />
              <h4 className="text-xl font-bold text-neutral-800 mb-2">Link Sent!</h4>
              <p className="text-neutral-600 text-sm mb-6 leading-relaxed">
                Check your inbox at <span className="font-bold text-neutral-800">{email}</span> for instructions to reset your password.
              </p>
              <button 
                onClick={() => setIsSubmitted(false)}
                className="text-primary font-bold text-xs uppercase tracking-widest hover:underline"
              >
                Try persistent email
              </button>
            </motion.div>
          )}

          <footer className="mt-20 border-t pt-8 text-center text-[10px] text-neutral-300 uppercase tracking-widest font-bold">
            © 2026 Akili Library · Mombasa, Kenya
          </footer>
        </motion.div>
      </div>
    </div>
  );
}
