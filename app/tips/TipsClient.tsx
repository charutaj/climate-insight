'use client';

import React, { useState } from 'react';
import { ClimateTip } from '@/lib/types';
import {
  Search,
  Leaf,
  Bolt,
  Droplet,
  ShoppingBag,
  Apple,
  Car,
  Award
} from '@/components/Icons';

interface TipsClientProps {
  initialTips: ClimateTip[];
}

export default function TipsClient({ initialTips }: TipsClientProps) {
  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  // Interactive bookmarks/likes (in-memory component state)
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);
  const [likedIds, setLikedIds] = useState<string[]>([]);

  const handleBookmarkToggle = (id: string) => {
    setBookmarkedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleLikeToggle = (id: string) => {
    setLikedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const categories = ['All', 'Energy', 'Water', 'Waste', 'Food', 'Transport', 'General'];

  // Helper icons and styles for tip categories
  const getCategoryDetails = (category: ClimateTip['category']) => {
    switch (category) {
      case 'Energy':
        return {
          icon: <Bolt size={14} />,
          class: 'bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20'
        };
      case 'Water':
        return {
          icon: <Droplet size={14} />,
          class: 'bg-blue-500/10 text-blue-700 dark:text-blue-400 border border-blue-500/20'
        };
      case 'Waste':
        return {
          icon: <ShoppingBag size={14} />,
          class: 'bg-teal-500/10 text-teal-700 dark:text-teal-400 border border-teal-500/20'
        };
      case 'Food':
        return {
          icon: <Apple size={14} />,
          class: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20'
        };
      case 'Transport':
        return {
          icon: <Car size={14} />,
          class: 'bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 border border-cyan-500/20'
        };
      default:
        return {
          icon: <Leaf size={14} />,
          class: 'bg-slate-500/10 text-slate-700 dark:text-slate-400 border border-slate-500/20'
        };
    }
  };

  // Helper styles for impact level
  const getImpactBadge = (level: ClimateTip['impactLevel']) => {
    switch (level) {
      case 'High':
        return 'bg-rose-500/10 text-rose-700 dark:text-rose-400 border border-rose-500/25';
      case 'Medium':
        return 'bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/25';
      default:
        return 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/25';
    }
  };

  // Filter & Search Logic
  const filteredTips = initialTips.filter((tip) => {
    const matchesCategory = selectedCategory === 'All' || tip.category === selectedCategory;
    const matchesSearch =
      tip.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tip.content.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      
      {/* Page Header */}
      <div className="border-b border-slate-900/5 pb-5 dark:border-white/5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white lg:text-4xl">
            Tips & Action Guides
          </h1>
          <p className="mt-2 text-base text-slate-600 dark:text-slate-400">
            Discover simple, day-to-day choices you can make to cut fossil fuel demand, save money, and live sustainably.
          </p>
        </div>

        {/* Counter of saved tips */}
        <div className="bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20 rounded-2xl px-4 py-2.5 flex items-center gap-2 h-fit w-fit">
          <Award size={18} />
          <span className="text-sm font-semibold">
            Saved Guides: <span className="text-base font-bold">{bookmarkedIds.length}</span>
          </span>
        </div>
      </div>

      {/* Filter and Search Bar controls */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-2xl shadow-sm">
        
        {/* Category Horizontal list */}
        <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-xl px-4 py-2 text-base font-semibold transition-all shrink-0 cursor-pointer ${
                  active
                    ? 'bg-emerald-500 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-950 border border-slate-200 dark:border-slate-800'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Search Bar Input */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search guides (e.g. plastic, water)..."
            className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 pl-10 pr-4 py-2 text-base focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
          />
        </div>
      </div>

      {/* Grid: Filtered Tips */}
      {filteredTips.length === 0 ? (
        <div className="text-center border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl py-16">
          <p className="text-slate-500 dark:text-slate-400 text-base">No climate guides match your search criteria. Try a different query.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredTips.map((tip) => {
            const details = getCategoryDetails(tip.category);
            const isSaved = bookmarkedIds.includes(tip.id);
            const isLiked = likedIds.includes(tip.id);

            return (
              <div
                key={tip.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div className="space-y-4">
                  {/* Category and Impact Badges */}
                  <div className="flex justify-between items-center">
                    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-sm font-semibold ${details.class}`}>
                      {details.icon}
                      {tip.category}
                    </span>
                    
                    <span className={`rounded-full px-2.5 py-0.5 text-xs uppercase font-bold tracking-wider ${getImpactBadge(tip.impactLevel)}`}>
                      {tip.impactLevel} Impact
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 dark:text-white leading-snug">
                    {tip.title}
                  </h3>
                  <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                    {tip.content}
                  </p>
                </div>

                {/* Footer Interactions */}
                <div className="mt-6 border-t border-slate-100 dark:border-slate-800 pt-4 flex items-center justify-between text-sm text-slate-500">
                  <button
                    onClick={() => handleLikeToggle(tip.id)}
                    className={`flex items-center gap-1.5 transition-colors cursor-pointer ${
                      isLiked
                        ? 'text-rose-500 font-semibold'
                        : 'hover:text-slate-800 dark:hover:text-slate-350'
                    }`}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill={isLiked ? 'currentColor' : 'none'}
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                    </svg>
                    <span>{isLiked ? 'Liked' : 'Like'}</span>
                  </button>

                  <button
                    onClick={() => handleBookmarkToggle(tip.id)}
                    className={`flex items-center gap-1.5 transition-colors cursor-pointer ${
                      isSaved
                        ? 'text-emerald-600 dark:text-emerald-400 font-semibold'
                        : 'hover:text-slate-800 dark:hover:text-slate-350'
                    }`}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill={isSaved ? 'currentColor' : 'none'}
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2Z" />
                    </svg>
                    <span>{isSaved ? 'Saved' : 'Bookmark'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
