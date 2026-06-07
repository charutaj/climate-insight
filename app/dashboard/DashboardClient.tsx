'use client';

import React, { useState } from 'react';
import { ClimateStat, ClimateAction } from '@/lib/types';
import {
  Thermometer,
  Activity,
  Waves,
  TreePine,
  Bolt,
  TrendingDown,
  TrendingUp,
  Info,
  Award
} from '@/components/Icons';

interface DashboardClientProps {
  initialActions: ClimateAction[];
  initialStats: ClimateStat[];
}

export default function DashboardClient({ initialActions, initialStats }: DashboardClientProps) {
  const [stats] = useState<ClimateStat[]>(initialStats);

  // Carbon Offset Calculator State
  const [milesBiked, setMilesBiked] = useState<number>(0);
  const [ledBulbs, setLedBulbs] = useState<number>(0);
  const [veganDays, setVeganDays] = useState<number>(0);

  // Constants for calculation
  const CO2_PER_MILE_BIKED = 0.404; // kg of CO2 saved per mile compared to driving
  const CO2_PER_LED_YEAR = 45;       // kg of CO2 saved per bulb per year
  const CO2_PER_VEGAN_DAY = 2.5;     // kg of CO2 saved per day eating plant-based

  const totalOffset = (milesBiked * CO2_PER_MILE_BIKED) + (ledBulbs * CO2_PER_LED_YEAR) + (veganDays * CO2_PER_VEGAN_DAY);
  const treesEquivalent = totalOffset / 20; // 1 mature tree absorbs ~20kg CO2 per year

  const totalCommunityActions = initialActions.length;
  const totalCommunityOffset = totalCommunityActions * 5.2;

  // Helpers to get styling and icons
  const getIcon = (id: string, color: string) => {
    const className = `text-${color}-500 dark:text-${color}-400`;
    switch (id) {
      case 'stat-temp':
        return <Thermometer className={className} size={24} />;
      case 'stat-co2':
        return <Activity className={className} size={24} />;
      case 'stat-sea':
        return <Waves className={className} size={24} />;
      case 'stat-forest':
        return <TreePine className={className} size={24} />;
      case 'stat-energy':
        return <Bolt className={className} size={24} />;
      default:
        return <Info className={className} size={24} />;
    }
  };

  const getTrendBadge = (stat: ClimateStat) => {
    const isBadTrend = (stat.id !== 'stat-energy' && stat.trend === 'up') || (stat.id === 'stat-forest' && stat.trend === 'up');
    const isGoodTrend = (stat.id === 'stat-energy' && stat.trend === 'up') || (stat.id === 'stat-forest' && stat.trend === 'down');

    if (isGoodTrend) {
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-1 text-sm font-semibold text-emerald-600 dark:text-emerald-400">
          <TrendingDown size={14} className="rotate-180" /> Improve ({stat.change})
        </span>
      );
    } else if (isBadTrend) {
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/10 px-2.5 py-1 text-sm font-semibold text-rose-600 dark:text-rose-400">
          <TrendingUp size={14} /> Warning ({stat.change})
        </span>
      );
    } else {
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-slate-500/10 px-2.5 py-1 text-sm font-semibold text-slate-600 dark:text-slate-400">
          Steady ({stat.change})
        </span>
      );
    }
  };

  // Mock Sparklines SVGs based on stat.id
  const renderSparkline = (id: string, color: string) => {
    let points = "0,15 15,20 30,12 45,18 60,8 75,12 90,2"; // up default
    if (id === 'stat-forest') {
      points = "0,2 15,6 30,12 45,8 60,14 75,16 90,22"; // down default
    } else if (id === 'stat-energy') {
      points = "0,22 15,20 30,15 45,12 60,8 75,6 90,2"; // steep up
    } else if (id === 'stat-temp' || id === 'stat-co2' || id === 'stat-sea') {
      points = "0,22 15,18 30,16 45,12 60,10 75,4 90,2"; // steady climb
    }

    return (
      <div className="w-24 h-8 shrink-0">
        <svg className="w-full h-full" viewBox="0 0 90 24">
          <polyline
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={points}
            className={`text-${color}-500/80 dark:text-${color}-400/80`}
          />
        </svg>
      </div>
    );
  };

  return (
    <div className="space-y-10">
      
      {/* Grid: 5 Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        {stats.map((stat) => {
          let cardBorder = 'hover:border-rose-500/30 dark:hover:border-rose-500/40';
          let iconBg = 'bg-rose-500/10 text-rose-600';
          if (stat.color === 'emerald') {
            cardBorder = 'hover:border-emerald-500/30 dark:hover:border-emerald-500/40';
            iconBg = 'bg-emerald-500/10 text-emerald-600';
          } else if (stat.color === 'blue') {
            cardBorder = 'hover:border-blue-500/30 dark:hover:border-blue-500/40';
            iconBg = 'bg-blue-500/10 text-blue-600';
          } else if (stat.color === 'amber') {
            cardBorder = 'hover:border-amber-500/30 dark:hover:border-amber-500/40';
            iconBg = 'bg-amber-500/10 text-amber-600';
          } else if (stat.color === 'teal') {
            cardBorder = 'hover:border-teal-500/30 dark:hover:border-teal-500/40';
            iconBg = 'bg-teal-500/10 text-teal-600';
          }

          return (
            <div
              key={stat.id}
              className={`flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all hover:shadow-md dark:border-slate-800 dark:bg-slate-900 ${cardBorder}`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className={`rounded-xl p-2.5 ${iconBg}`}>
                    {getIcon(stat.id, stat.color)}
                  </span>
                  {renderSparkline(stat.id, stat.color)}
                </div>

                <div className="mt-4">
                  <h3 className="text-base font-semibold text-slate-500 dark:text-slate-400">
                    {stat.title}
                  </h3>
                  <div className="flex items-baseline gap-1 mt-1">
                    <span className="text-3xl font-extrabold text-slate-900 dark:text-white">
                      {stat.value}
                    </span>
                    <span className="text-base font-semibold text-slate-500 dark:text-slate-400">
                      {stat.unit}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <div className="flex items-center">
                  {getTrendBadge(stat)}
                </div>
                <p className="text-base text-slate-500 dark:text-slate-400 leading-relaxed">
                  {stat.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Interactive Carbon Calculator Widget */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Context / Informative Box */}
        <div className="lg:col-span-2 bg-gradient-to-br from-emerald-900/5 to-cyan-950/10 border border-emerald-950/5 dark:border-emerald-500/10 dark:from-slate-900 dark:to-slate-900/50 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <span className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 text-base font-semibold uppercase tracking-wider">
                <Award size={16} /> Live Habit Impact
              </span>
              
              {/* Community Metrics Badge */}
              <div className="flex items-center gap-3 text-xs bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 px-3 py-1.5 rounded-full font-semibold border border-emerald-500/20">
                <span>Community: {totalCommunityActions} Actions Logged</span>
                <span className="h-3 w-px bg-emerald-500/20"></span>
                <span>{totalCommunityOffset.toFixed(1)} kg CO₂ Saved</span>
              </div>
            </div>
            
            <h2 className="text-2xl lg:text-3xl font-bold tracking-tight text-slate-900 dark:text-white mt-4">
              Transform Global Data into Local Action
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400">
              Planetary numbers can feel abstract. But when millions of individuals change simple actions—like replacing outdated lightbulbs, cycling short distances, or skipping dairy/meat for a day—they combine into powerful gigaton offsets.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="border border-slate-200/50 dark:border-slate-800 bg-white/40 dark:bg-slate-950/30 p-4 rounded-xl backdrop-blur-sm">
                <span className="text-sm text-slate-500 dark:text-slate-400 uppercase font-semibold">Bicycle Commute</span>
                <p className="text-xl font-bold text-slate-800 dark:text-slate-200 mt-1">0.40 kg CO₂</p>
                <p className="text-sm text-slate-500 mt-0.5">Offset per mile biked vs. driving</p>
              </div>
              <div className="border border-slate-200/50 dark:border-slate-850 bg-white/40 dark:bg-slate-950/30 p-4 rounded-xl backdrop-blur-sm">
                <span className="text-sm text-slate-500 dark:text-slate-400 uppercase font-semibold">Smart LEDs</span>
                <p className="text-xl font-bold text-slate-800 dark:text-slate-200 mt-1">45.0 kg CO₂</p>
                <p className="text-sm text-slate-500 mt-0.5">Annual savings per bulb swapped</p>
              </div>
              <div className="border border-slate-200/50 dark:border-slate-800 bg-white/40 dark:bg-slate-950/30 p-4 rounded-xl backdrop-blur-sm">
                <span className="text-sm text-slate-500 dark:text-slate-400 uppercase font-semibold">Plant-Based Day</span>
                <p className="text-xl font-bold text-slate-800 dark:text-slate-200 mt-1">2.50 kg CO₂</p>
                <p className="text-sm text-slate-500 mt-0.5">Offset per safe vegan day Choices</p>
              </div>
            </div>
          </div>

          <div className="mt-8 border-t border-slate-200 dark:border-slate-800 pt-6 flex items-center justify-between text-sm text-slate-500">
            <span>Sources: NASA Global Climate Change & EPA Greenhouse Gas Equivalencies</span>
            <span className="hidden sm:inline">Data updated for 2026</span>
          </div>
        </div>

        {/* Calculator Widget */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
          <div className="space-y-4">
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Carbon Impact Simulator</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Enter your activities below to see your potential impact.</p>
            </div>

            <div className="space-y-3">
              <div>
                <label htmlFor="biked-input" className="block text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Miles Biked (instead of driving)
                </label>
                <input
                  id="biked-input"
                  type="number"
                  min="0"
                  value={milesBiked === 0 ? '' : milesBiked}
                  onChange={(e) => setMilesBiked(Math.max(0, parseInt(e.target.value) || 0))}
                  placeholder="0"
                  className="mt-1 w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-4 py-2.5 text-base focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label htmlFor="led-input" className="block text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  LED Bulbs Replaced
                </label>
                <input
                  id="led-input"
                  type="number"
                  min="0"
                  value={ledBulbs === 0 ? '' : ledBulbs}
                  onChange={(e) => setLedBulbs(Math.max(0, parseInt(e.target.value) || 0))}
                  placeholder="0"
                  className="mt-1 w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-4 py-2.5 text-base focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label htmlFor="vegan-input" className="block text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Vegetarian/Vegan Days
                </label>
                <input
                  id="vegan-input"
                  type="number"
                  min="0"
                  value={veganDays === 0 ? '' : veganDays}
                  onChange={(e) => setVeganDays(Math.max(0, parseInt(e.target.value) || 0))}
                  placeholder="0"
                  className="mt-1 w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-4 py-2.5 text-base focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                />
              </div>
            </div>
          </div>

          <div className="mt-6 border-t border-slate-100 dark:border-slate-800 pt-6 space-y-4">
            <div className="flex justify-between items-baseline">
              <span className="text-base font-semibold text-slate-500">Estimated CO₂ Offset:</span>
              <span className="text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">
                {totalOffset.toFixed(1)} <span className="text-sm font-normal">kg</span>
              </span>
            </div>

            <div className="flex justify-between items-baseline">
              <span className="text-base font-semibold text-slate-500">Tree Absorption Equiv:</span>
              <span className="text-3xl font-extrabold text-cyan-600 dark:text-cyan-400">
                {treesEquivalent.toFixed(2)} <span className="text-sm font-normal">mature trees/yr</span>
              </span>
            </div>
            
            <p className="text-xs text-slate-400 italic text-center">
              *Calculated based on standard greenhouse savings.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}
