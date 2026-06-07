'use client';

import React, { useState } from 'react';
import { useClimate } from '@/context/ClimateContext';
import { ClimateAction } from '@/lib/types';
import { Leaf, Bolt, Car, Apple, ShoppingBag, Plus, Award } from '@/components/Icons';

export default function ActionsPage() {
  const { actions, addAction } = useClimate();

  // Form State
  const [name, setName] = useState('');
  const [actionType, setActionType] = useState<ClimateAction['actionType']>('Energy');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [successMsg, setSuccessMsg] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !description || !date) return;

    addAction({
      name,
      actionType,
      description,
      date,
    });

    // Reset Form
    setName('');
    setDescription('');
    setDate(new Date().toISOString().split('T')[0]);
    
    // Set feedback toast
    setSuccessMsg(true);
    setTimeout(() => setSuccessMsg(false), 4000);
  };

  // Helper icons and colors for actions
  const getActionTypeDetails = (type: ClimateAction['actionType']) => {
    switch (type) {
      case 'Energy':
        return {
          icon: <Bolt className="text-amber-500" size={16} />,
          badge: 'bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20'
        };
      case 'Transportation':
        return {
          icon: <Car className="text-blue-500" size={16} />,
          badge: 'bg-blue-500/10 text-blue-700 dark:text-blue-400 border border-blue-500/20'
        };
      case 'Diet':
        return {
          icon: <Apple className="text-emerald-500" size={16} />,
          badge: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20'
        };
      case 'Waste':
        return {
          icon: <ShoppingBag className="text-teal-500" size={16} />,
          badge: 'bg-teal-500/10 text-teal-700 dark:text-teal-400 border border-teal-500/20'
        };
      case 'Advocacy':
        return {
          icon: <Leaf className="text-indigo-500" size={16} />,
          badge: 'bg-indigo-500/10 text-indigo-700 dark:text-indigo-400 border border-indigo-500/20'
        };
      default:
        return {
          icon: <Leaf className="text-slate-500" size={16} />,
          badge: 'bg-slate-500/10 text-slate-700 dark:text-slate-400 border border-slate-500/20'
        };
    }
  };

  // Compute stats based on logged actions
  const totalActions = actions.length;
  // Let's estimate an average CO2 offset of ~5kg per action logged for visual fun!
  const estimatedOffset = totalActions * 5.2;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-10">
      
      {/* Page Header */}
      <div className="border-b border-slate-900/5 pb-5 dark:border-white/5">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white lg:text-4xl">
          Climate Actions Tracker
        </h1>
        <p className="mt-2 text-base text-slate-600 dark:text-slate-400">
          Make a difference by logging your carbon-saving habits. Enter your positive actions to build a dashboard history.
        </p>
      </div>

      {/* Main Grid: Form (Left) & Actions List (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Actions Logger Form */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm h-fit">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <span className="rounded-lg bg-emerald-500/10 p-1.5 text-emerald-600 dark:text-emerald-400">
              <Plus size={18} />
            </span>
            Log New Action
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="action-name" className="block text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Action Name / Title
              </label>
              <input
                id="action-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Solar Panel installation, Vegan Day"
                required
                className="mt-1 w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-4 py-2.5 text-base focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label htmlFor="action-type" className="block text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Action Type / Category
              </label>
              <select
                id="action-type"
                value={actionType}
                onChange={(e) => setActionType(e.target.value as ClimateAction['actionType'])}
                className="mt-1 w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-4 py-2.5 text-base focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
              >
                <option value="Energy">⚡ Energy Swap</option>
                <option value="Transportation">🚗 Transportation / Transit</option>
                <option value="Diet">🥗 Diet / Meal Choices</option>
                <option value="Waste">♻️ Waste & Compost</option>
                <option value="Advocacy">📢 Community & Advocacy</option>
                <option value="Other">🌱 Other Actions</option>
              </select>
            </div>

            <div>
              <label htmlFor="action-desc" className="block text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Action Description
              </label>
              <textarea
                id="action-desc"
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="e.g., swap single use plastics, compost kitchen food scraps..."
                required
                className="mt-1 w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-4 py-2.5 text-base focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
              ></textarea>
            </div>

            <div>
              <label htmlFor="action-date" className="block text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Date Completed
              </label>
              <input
                id="action-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
                className="mt-1 w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-4 py-2.5 text-base focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white font-semibold py-3 text-base transition-colors shadow-sm"
            >
              Submit Habit Action
            </button>
          </form>

          {successMsg && (
            <div className="mt-4 p-3 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400 rounded-xl border border-emerald-500/20 text-sm text-center font-medium animate-pulse">
              ✓ Action successfully saved!
            </div>
          )}
        </div>

        {/* Actions Feed & Impact Dashboard */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Quick Impact Stats */}
          <div className="grid grid-cols-2 gap-4 bg-slate-900 text-white p-6 rounded-2xl border border-slate-800 relative overflow-hidden">
            <div className="absolute top-1/2 right-4 -translate-y-1/2 text-slate-800 opacity-20 -z-10">
              <Award size={100} />
            </div>
            
            <div>
              <span className="text-sm text-slate-400 font-semibold uppercase tracking-wider">Total Actions Tracked</span>
              <p className="text-3xl font-extrabold text-emerald-400 mt-1">{totalActions}</p>
              <p className="text-base text-slate-400 mt-0.5">Sustainable deeds logged</p>
            </div>

            <div>
              <span className="text-sm text-slate-400 font-semibold uppercase tracking-wider">Est. Carbon Prevented</span>
              <p className="text-3xl font-extrabold text-cyan-400 mt-1">{estimatedOffset.toFixed(1)} <span className="text-sm font-normal">kg</span></p>
              <p className="text-base text-slate-400 mt-0.5">Based on generic metrics</p>
            </div>
          </div>

          {/* Actions List */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Logged Actions Feed</h3>
            
            {actions.length === 0 ? (
              <div className="text-center border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl py-12 px-4">
                <p className="text-slate-500 dark:text-slate-400 text-base">No actions recorded yet. Use the logger on the left to add yours!</p>
              </div>
            ) : (
              <div className="space-y-4 max-h-[500px] overflow-y-auto pr-1">
                {actions.map((act) => {
                  const details = getActionTypeDetails(act.actionType);
                  return (
                    <div
                      key={act.id}
                      className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 hover:shadow-sm transition-shadow flex flex-col sm:flex-row justify-between items-start gap-4"
                    >
                      <div className="space-y-2 flex-grow">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-sm font-semibold ${details.badge}`}>
                            {details.icon}
                            {act.actionType}
                          </span>
                          <span className="text-sm text-slate-400">{act.date}</span>
                        </div>
                        <h4 className="text-xl font-bold text-slate-900 dark:text-white">{act.name}</h4>
                        <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">{act.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
}
