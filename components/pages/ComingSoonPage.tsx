'use client';

import React, { useState } from 'react';
import toast from 'react-hot-toast';
import instance from '../lib/axios';

export default function ComingSoonPage() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanEmail = email.trim();

    if (!cleanEmail) {
      toast.error('Please enter a valid email address.');
      return;
    }

    // Basic email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(cleanEmail)) {
      toast.error('Please enter a valid email address.');
      return;
    }

    setLoading(true);
    try {
      // Use existing backend endpoint which writes to supabase newsletter_gmails
      await instance.post('/articles/saveemail', {
        email: cleanEmail.toLowerCase(),
        enteredEmail: cleanEmail,
      });

      toast.success('🎉 Welcome to the waitlist! We will notify you soon.', {
        duration: 5000,
        style: {
          background: '#1e1b4b',
          color: '#fef3c7',
          border: '1px solid #f59e0b',
        },
      });
      setSubmitted(true);
      setEmail('');
    } catch (err: any) {
      console.error('Waitlist submission failed:', err);
      toast.error('Failed to join the waitlist. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#070414] text-slate-100 flex flex-col items-center justify-between px-6 py-12 overflow-hidden font-sans select-none">
      
      {/* Ambient Animated Glow Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-indigo-700/10 blur-[120px] animate-[pulse_8s_infinite]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-purple-700/10 blur-[150px] animate-[pulse_10s_infinite]" />
        <div className="absolute top-[30%] right-[10%] w-[35vw] h-[35vw] rounded-full bg-blue-700/5 blur-[100px] animate-[pulse_12s_infinite]" />
      </div>

      {/* Styled inline keyframes for custom floating objects */}
      <style>
        {`
          @keyframes float-slow {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-20px) rotate(5deg); }
          }
          @keyframes float-slower {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(15px) rotate(-3deg); }
          }
          .animate-float-slow {
            animation: float-slow 8s ease-in-out infinite;
          }
          .animate-float-slower {
            animation: float-slower 12s ease-in-out infinite;
          }
        `}
      </style>

      {/* Header / Brand Logo */}
      <header className="w-full max-w-7xl flex justify-center sm:justify-start z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-400 to-amber-500 flex items-center justify-center shadow-lg shadow-amber-500/20">
            <span className="text-[#070414] font-black text-xl tracking-tight">FE</span>
          </div>
          <span className="text-xl font-bold tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-300">
            FinEd
          </span>
        </div>
      </header>

      {/* Main Content Card */}
      <main className="w-full max-w-xl flex flex-col items-center justify-center text-center my-auto z-10 relative">
        
        {/* Ambient floating geometry decorative shapes */}
        <div className="absolute -left-12 top-0 w-8 h-8 rounded-lg bg-indigo-500/5 border border-indigo-500/10 animate-float-slow hidden md:block" />
        <div className="absolute -right-16 bottom-12 w-12 h-12 rounded-full border border-purple-500/10 animate-float-slower hidden md:block" />

        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold tracking-wider uppercase mb-8 animate-[pulse_2s_infinite]">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />
          FinEd 2.0
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.1] mb-6 text-white bg-clip-text">
          Something Big is{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500">
            Coming Soon
          </span>
        </h1>

        {/* Subtext */}
        <p className="text-base sm:text-lg text-slate-400 max-w-lg mb-10 leading-relaxed">
          We are redesigning our website to deliver a premium, simplified, and highly rewarding financial learning experience. Join our waitlist to be notified first when we launch.
        </p>

        {/* Form Container */}
        <div className="w-full bg-slate-900/30 border border-slate-800/80 backdrop-blur-xl rounded-2xl p-6 sm:p-8 shadow-2xl shadow-slate-950/50">
          {submitted ? (
            <div className="flex flex-col items-center gap-3 py-4 animate-[fadeIn_0.5s_ease-out]">
              <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-2">
                <svg className="w-6 h-6 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-white">You're on the list!</h3>
              <p className="text-sm text-slate-400 text-center">
                Thank you for signing up. We'll reach out as soon as we launch.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                disabled={loading}
                required
                className="flex-grow px-4 py-3.5 rounded-xl bg-slate-950/60 border border-slate-800 focus:border-amber-400/50 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-1 focus:ring-amber-400/30 transition-all duration-200 disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-bold text-sm shadow-lg shadow-amber-500/10 hover:shadow-amber-500/20 active:scale-[0.98] transition-all duration-200 disabled:opacity-75 flex items-center justify-center gap-2 cursor-pointer"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin h-4 w-4 text-slate-950" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                    </svg>
                    Joining...
                  </>
                ) : (
                  <>
                    Join Waitlist
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                    </svg>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </main>

      {/* Footer / Socials */}
      <footer className="w-full max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-4 mt-auto border-t border-slate-900/50 pt-8 z-10 text-xs text-slate-500">
        <div>
          © {new Date().getFullYear()} FinEd. All Rights Reserved.
        </div>
        <div className="flex items-center gap-6">
          <a
            href="https://www.linkedin.com/company/fined-personal-finance/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-amber-400 transition-colors duration-200 flex items-center gap-1.5"
          >
            LinkedIn
          </a>
          <a
            href="https://www.instagram.com/fined.personalfinance"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-amber-400 transition-colors duration-200 flex items-center gap-1.5"
          >
            Instagram
          </a>
        </div>
      </footer>
    </div>
  );
}
