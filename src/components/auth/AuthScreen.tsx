'use client';

import { useState } from 'react';
import { useAuth } from '@/components/auth/AuthProvider';
import { Leaf, LogIn, UserPlus, Mail, Lock, User as UserIcon, Eye, EyeOff } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import Image from 'next/image';

export default function AuthScreen() {
  const { loginWithGoogle, loginWithEmail, signupWithEmail, loading: authLoading } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const isProcessing = loading || authLoading;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isLogin) {
        await loginWithEmail(email, password);
      } else {
        if (!name.trim()) {
          throw new Error('Please enter your name.');
        }
        await signupWithEmail(email, password, name);
      }
    } catch (err: any) {
      // Clean up Firebase error messages
      const message = err.message || 'An error occurred. Please try again.';
      if (message.includes('auth/invalid-credential') || message.includes('auth/user-not-found') || message.includes('auth/wrong-password')) {
        setError('Incorrect email or password.');
      } else if (message.includes('auth/email-already-in-use')) {
        setError('This email is already registered.');
      } else if (message.includes('auth/weak-password')) {
        setError('Password should be at least 6 characters.');
      } else {
        setError(message.replace('Firebase: ', ''));
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setError('');
    // No need to set local loading here as authLoading will handle it
    try {
      await loginWithGoogle();
    } catch (err: any) {
      setError('Google sign in failed. Please try again.');
    }
  };

  return (
    <Card className="w-full max-w-md mx-auto p-8 shadow-xl border-slate-100 bg-white relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-bl-full opacity-50 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-amber-50 rounded-tr-full opacity-50 pointer-events-none" />

      <div className="flex flex-col items-center mb-8 relative z-10">
        <div className="bg-emerald-100 p-4 rounded-3xl text-emerald-600 mb-4 shadow-inner">
          <Leaf size={40} strokeWidth={2.5} />
        </div>
        <h2 className="text-3xl font-black text-slate-900 tracking-tighter uppercase">
          Eco<span className="text-emerald-500">Explorer</span>
        </h2>
        <p className="text-slate-500 font-medium mt-1">Join the adventure today</p>
      </div>

      <div className="flex bg-slate-100 p-1 rounded-2xl mb-6 relative z-10">
        <button
          onClick={() => { setIsLogin(true); setError(''); }}
          className={cn(
            "flex-1 py-3 text-sm font-black uppercase tracking-widest rounded-xl transition-all",
            isLogin ? "bg-white text-emerald-600 shadow-sm" : "text-slate-400 hover:text-slate-600"
          )}
        >
          Sign In
        </button>
        <button
          onClick={() => { setIsLogin(false); setError(''); }}
          className={cn(
            "flex-1 py-3 text-sm font-black uppercase tracking-widest rounded-xl transition-all",
            !isLogin ? "bg-white text-emerald-600 shadow-sm" : "text-slate-400 hover:text-slate-600"
          )}
        >
          Sign Up
        </button>
      </div>

      <AnimatePresence mode="wait">
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="bg-red-50 text-red-600 p-4 rounded-2xl text-sm font-bold mb-6 text-center border border-red-100"
          >
            {error}
          </motion.div>
        )}
      </AnimatePresence>

      <form onSubmit={handleSubmit} className="space-y-4 relative z-10">
        <AnimatePresence mode="sync">
          {!isLogin && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="relative"
            >
              <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
              <input
                type="text"
                placeholder="Explorer Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                required={!isLogin}
              />
            </motion.div>
          )}
        </AnimatePresence>

        <div className="relative">
          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
            required
          />
        </div>

        <div className="relative">
          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full pl-12 pr-12 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
            required
            minLength={6}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>

        <button
          type="submit"
          disabled={isProcessing}
          className="w-full bg-emerald-500 text-white py-4 rounded-2xl font-black uppercase tracking-widest text-sm flex items-center justify-center gap-2 hover:bg-emerald-600 transition-colors shadow-lg shadow-emerald-500/30 disabled:opacity-70 disabled:cursor-not-allowed mt-2"
        >
          {isProcessing ? 'Processing...' : (isLogin ? <><LogIn size={18} /> Sign In</> : <><UserPlus size={18} /> Create Account</>)}
        </button>
      </form>

      <div className="my-8 flex items-center relative z-10">
        <div className="flex-1 border-t border-slate-200"></div>
        <span className="px-4 text-xs font-black uppercase text-slate-400 tracking-widest">Or</span>
        <div className="flex-1 border-t border-slate-200"></div>
      </div>

      <button
        onClick={handleGoogleSignIn}
        disabled={isProcessing}
        className="w-full relative z-10 bg-white text-slate-700 py-4 rounded-2xl font-black uppercase tracking-widest text-sm flex items-center justify-center gap-3 border-2 border-slate-100 hover:bg-slate-50 transition-colors disabled:opacity-70"
      >
        <svg viewBox="0 0 24 24" width="20" height="20" xmlns="http://www.w3.org/2000/svg">
          <g transform="matrix(1, 0, 0, 1, 27.009001, -39.238998)">
            <path fill="#4285F4" d="M -3.264 51.509 C -3.264 50.719 -3.334 49.969 -3.454 49.239 L -14.754 49.239 L -14.754 53.749 L -8.284 53.749 C -8.574 55.229 -9.424 56.479 -10.684 57.329 L -10.684 60.329 L -6.824 60.329 C -4.564 58.239 -3.264 55.159 -3.264 51.509 Z"/>
            <path fill="#34A853" d="M -14.754 63.239 C -11.514 63.239 -8.804 62.159 -6.824 60.329 L -10.684 57.329 C -11.764 58.049 -13.134 58.489 -14.754 58.489 C -17.884 58.489 -20.534 56.379 -21.484 53.529 L -25.464 53.529 L -25.464 56.619 C -23.494 60.539 -19.444 63.239 -14.754 63.239 Z"/>
            <path fill="#FBBC05" d="M -21.484 53.529 C -21.734 52.809 -21.864 52.039 -21.864 51.239 C -21.864 50.439 -21.724 49.669 -21.484 48.949 L -21.484 45.859 L -25.464 45.859 C -26.284 47.479 -26.754 49.299 -26.754 51.239 C -26.754 53.179 -26.284 54.999 -25.464 56.619 L -21.484 53.529 Z"/>
            <path fill="#EA4335" d="M -14.754 43.989 C -12.984 43.989 -11.404 44.599 -10.154 45.789 L -6.734 41.939 C -8.804 40.009 -11.514 38.899 -14.754 38.899 C -19.444 38.899 -23.494 41.599 -25.464 45.859 L -21.484 48.949 C -20.534 46.099 -17.884 43.989 -14.754 43.989 Z"/>
          </g>
        </svg>
        Continue with Google
      </button>
    </Card>
  );
}
