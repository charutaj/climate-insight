'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Leaf } from '@/components/Icons';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="mt-auto border-t border-emerald-950/5 bg-slate-900 text-slate-300 dark:border-emerald-500/10">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Logo & Info */}
          <div className="space-y-4 md:col-span-2">
            <Link href="/" className="flex items-center space-x-2">
              <span className="rounded-xl bg-emerald-500/10 p-2 text-emerald-400">
                <Leaf size={20} />
              </span>
              <span className="text-xl font-bold tracking-tight text-white">
                Climate<span className="text-emerald-400">Insight</span>
              </span>
            </Link>
            <p className="text-base leading-relaxed text-slate-400 max-w-sm">
              Empowering global citizens through data transparency, educational climate guidance, and interactive habit-tracking tools to build a zero-carbon future together.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-base font-semibold uppercase tracking-wider text-white">Platform</h3>
            <ul className="space-y-2.5 text-base">
              <li>
                <Link href="/" className="hover:text-emerald-400 transition-colors">Home Landing</Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-emerald-400 transition-colors">Global Dashboard</Link>
              </li>
              <li>
                <Link href="/actions" className="hover:text-emerald-400 transition-colors">Habit Tracker</Link>
              </li>
              <li>
                <Link href="/tips" className="hover:text-emerald-400 transition-colors">Tips & Advice</Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-emerald-400 transition-colors">Admin Panel</Link>
              </li>
            </ul>
          </div>

          {/* Newsletter / CTA */}
          <div className="space-y-4">
            <h3 className="text-base font-semibold uppercase tracking-wider text-white">Stay Informed</h3>
            <p className="text-sm text-slate-400">
              Subscribe to receive weekly climate updates, research highlights, and eco-friendly home tips.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter email..."
                  required
                  className="w-full min-w-0 rounded-lg bg-slate-800 px-3.5 py-2 text-base text-white placeholder-slate-500 border border-slate-700 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                />
                <button
                  type="submit"
                  className="rounded-lg bg-emerald-500 px-3.5 py-2 text-base font-semibold text-white shadow-sm hover:bg-emerald-400 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500"
                >
                  Join
                </button>
              </div>
              {subscribed && (
                <p className="text-sm font-medium text-emerald-400 animate-pulse">
                  ✓ Successfully signed up!
                </p>
              )}
            </form>
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="mt-12 border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between text-sm text-slate-500 gap-4">
          <p>&copy; {new Date().getFullYear()} Climate Insight. All rights reserved. Created for educational awareness.</p>
          <div className="flex space-x-6">
            <span className="hover:text-slate-400 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-slate-400 cursor-pointer">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
