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

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(cleanEmail)) {
      toast.error('Please enter a valid email address.');
      return;
    }

    setLoading(true);
    try {
      await instance.post('/articles/saveemail', {
        email: cleanEmail.toLowerCase(),
        enteredEmail: cleanEmail,
      });

      toast.success('🎉 Welcome to the waitlist! We will notify you soon.', {
        duration: 5000,
        style: {
          background: '#ffffff',
          color: '#1e293b',
          border: '1px solid #e2e8f0',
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
    <div className="min-h-screen bg-[#fafbfe] text-[#2d3748] flex flex-col justify-between font-sans selection:bg-[#431FCE]/10 selection:text-[#431FCE]">
      
      {/* Top Navigation Bar */}
      <header className="w-full max-w-7xl mx-auto px-6 md:px-12 py-6 flex items-center justify-between z-20">
        <div className="flex items-center gap-3">
          <img 
            src="/logo.png" 
            alt="FinEd Logo" 
            className="h-9 w-auto object-contain"
            onError={(e) => {
              (e.target as HTMLImageElement).src = '/logo.jpg';
            }}
          />
          <span className="text-lg font-bold tracking-tight text-[#0f172a]">
            FinEd
          </span>
        </div>
      </header>

      {/* Main Split Screen Container */}
      <div className="flex-grow w-full max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10 py-8 lg:py-16">
        
        {/* Left Side: Information & Signup Form */}
        <div className="lg:col-span-7 flex flex-col justify-center items-start text-left">
          
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#431FCE]/5 border border-[#431FCE]/10 text-[#431FCE] text-xs font-semibold tracking-wide uppercase mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#431FCE] animate-ping" />
            FinEd 2.0 In Development
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-[#0f172a] leading-[1.1] mb-6">
            Redefining{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#431FCE] via-[#5c3ce6] to-[#7c3aed]">
              Financial Learning
            </span>
          </h1>

          {/* Description */}
          <p className="text-lg text-[#5b6e85] max-w-xl mb-8 leading-relaxed font-medium">
            We are building a premium, game-based learning platform to help you master personal finance, track investments, and earn real rewards. Simple, clear, and completely jargon-free.
          </p>

          {/* Form & Social Proof Container */}
          <div className="w-full max-w-lg mb-6">
            {submitted ? (
              <div className="w-full bg-white border border-[#e2e8f0] rounded-2xl p-6 shadow-sm flex items-center gap-4 animate-[fadeIn_0.4s_ease-out]">
                <div className="w-10 h-10 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-[#0f172a]">You're on the list!</h4>
                  <p className="text-xs text-[#5b6e85]">We will notify you the moment early access opens.</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 w-full bg-white p-2 rounded-2xl border border-[#e2e8f0] shadow-sm hover:shadow-md transition-shadow duration-200">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  disabled={loading}
                  required
                  className="flex-grow px-4 py-3 bg-transparent text-slate-800 placeholder-slate-400 text-sm focus:outline-none disabled:opacity-50 min-w-0"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="px-6 py-3 rounded-xl bg-[#431FCE] hover:bg-[#3418a3] text-white font-bold text-sm transition-all duration-200 active:scale-[0.98] disabled:opacity-75 flex items-center justify-center gap-2 cursor-pointer shrink-0"
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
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

          {/* Social Proof */}
          <div className="flex items-center gap-2.5 text-xs text-[#5b6e85] font-semibold">
            <div className="flex -space-x-2">
              <span className="w-6 h-6 rounded-full border border-white bg-slate-300 flex items-center justify-center text-[10px] text-slate-700 font-bold">A</span>
              <span className="w-6 h-6 rounded-full border border-white bg-indigo-200 flex items-center justify-center text-[10px] text-indigo-700 font-bold">J</span>
              <span className="w-6 h-6 rounded-full border border-white bg-amber-100 flex items-center justify-center text-[10px] text-amber-700 font-bold">R</span>
            </div>
            <span>Join 1,200+ learners waiting for the launch.</span>
          </div>

        </div>

        {/* Right Side: Product Teaser & Interactive Preview Cards */}
        <div className="lg:col-span-5 hidden lg:flex items-center justify-center relative w-full h-[520px]">
          
          {/* Subtle ambient blur behind cards */}
          <div className="absolute w-[80%] h-[80%] rounded-full bg-[#431FCE]/5 blur-[80px]" />

          {/* Preview Layout Container */}
          <div className="relative w-full max-w-[420px] flex flex-col gap-6">

            {/* Card 1: Course Progress Card */}
            <div className="bg-white border border-[#edf2f7] p-5 rounded-2xl shadow-xl shadow-[#431FCE]/5 transform -rotate-1 hover:rotate-0 transition-transform duration-300">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <span className="text-[10px] font-bold text-[#431FCE] tracking-wider uppercase bg-[#431FCE]/5 px-2 py-0.5 rounded">COURSE</span>
                  <h4 className="font-bold text-slate-900 text-sm mt-1">Compound Interest & Wealth</h4>
                </div>
                <div className="w-8 h-8 rounded-full bg-indigo-50 flex items-center justify-center">
                  <span className="text-xs">📈</span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-xs text-slate-500 font-semibold">
                  <span>Progress</span>
                  <span>75% Completed</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-[#431FCE] h-full rounded-full" style={{ width: '75%' }} />
                </div>
              </div>
            </div>

            {/* Card 2: Interactive Streak / Leaderboard Card */}
            <div className="bg-white border border-[#edf2f7] p-5 rounded-2xl shadow-xl shadow-[#431FCE]/5 transform translate-x-4 rotate-2 hover:rotate-0 transition-transform duration-300">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center text-2xl animate-bounce">
                  🔥
                </div>
                <div className="flex-grow">
                  <h4 className="font-bold text-slate-900 text-sm">7-Day Study Streak!</h4>
                  <p className="text-xs text-slate-500 font-medium">Keep learning daily to double your points.</p>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2 py-1 rounded">+150 XP</span>
                </div>
              </div>
            </div>

            {/* Card 3: Dashboard Expense Analytics Card */}
            <div className="bg-white border border-[#edf2f7] p-5 rounded-2xl shadow-xl shadow-[#431FCE]/5 transform -translate-x-2 -rotate-1 hover:rotate-0 transition-transform duration-300">
              <div className="flex justify-between items-center mb-3">
                <span className="text-xs font-bold text-slate-900">Your Monthly Budget</span>
                <span className="text-xs text-slate-500 font-medium">June 2026</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 rounded-full border-4 border-[#431FCE] border-r-slate-100 flex items-center justify-center font-bold text-[10px] text-slate-800">
                  75%
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">Savings Target Reached</p>
                  <p className="text-[10px] text-slate-400">₹15,000 saved this month</p>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Bottom Footer Section */}
      <footer className="w-full max-w-7xl mx-auto px-6 md:px-12 py-8 border-t border-[#edf2f7] flex flex-col sm:flex-row items-center justify-between gap-4 z-20 text-xs text-slate-400 font-medium">
        <div>
          © {new Date().getFullYear()} FinEd. All Rights Reserved.
        </div>
        <div className="flex items-center gap-6">
          <a
            href="https://www.linkedin.com/company/fined-personal-finance/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#431FCE] transition-colors duration-200"
          >
            LinkedIn
          </a>
          <a
            href="https://www.instagram.com/fined.personalfinance"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#431FCE] transition-colors duration-200"
          >
            Instagram
          </a>
        </div>
      </footer>
    </div>
  );
}
