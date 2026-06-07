'use client';

import React, { useState } from 'react';
import { ClimateAction, ClimateTip } from '@/lib/types';
import { deleteClimateAction, deleteClimateTip, addClimateTip } from '@/lib/dbActions';
import { Trash2, Plus } from '@/components/Icons';

interface AdminClientProps {
  initialActions: ClimateAction[];
  initialTips: ClimateTip[];
}

export default function AdminClient({ initialActions, initialTips }: AdminClientProps) {
  // Tab State
  const [activeTab, setActiveTab] = useState<'actions' | 'tips'>('actions');

  // Add Tip Form State
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<ClimateTip['category']>('General');
  const [impactLevel, setImpactLevel] = useState<ClimateTip['impactLevel']>('Medium');
  const [description, setDescription] = useState('');
  const [formSuccess, setFormSuccess] = useState(false);
  const [isPending, setIsPending] = useState(false);

  const handleAddTip = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description) return;

    setIsPending(true);
    try {
      await addClimateTip({
        title,
        category,
        impactLevel,
        description,
      });

      // Reset Form
      setTitle('');
      setCategory('General');
      setImpactLevel('Medium');
      setDescription('');
      
      // Set feedback toast
      setFormSuccess(true);
      setTimeout(() => setFormSuccess(false), 4000);
    } catch (err) {
      console.error(err);
    } finally {
      setIsPending(false);
    }
  };

  const handleDeleteAction = async (id: string) => {
    if (confirm('Are you sure you want to delete this action?')) {
      await deleteClimateAction(id);
    }
  };

  const handleDeleteTip = async (id: string) => {
    if (confirm('Are you sure you want to delete this guide tip?')) {
      await deleteClimateTip(id);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      
      {/* Page Header */}
      <div className="border-b border-slate-900/5 pb-5 dark:border-white/5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white lg:text-4xl">
            Admin Control Panel
          </h1>
          <p className="mt-2 text-base text-slate-600 dark:text-slate-400">
            Simulate administrative controls. Manage community-logged actions and update educational guidelines.
          </p>
        </div>

        <div className="flex gap-4 items-center">
          <div className="bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-2 flex gap-1 h-fit">
            <button
              onClick={() => setActiveTab('actions')}
              className={`rounded-lg px-4 py-2 text-base font-bold transition-all cursor-pointer ${
                activeTab === 'actions'
                  ? 'bg-white dark:bg-slate-850 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Actions ({initialActions.length})
            </button>
            <button
              onClick={() => setActiveTab('tips')}
              className={`rounded-lg px-4 py-2 text-base font-bold transition-all cursor-pointer ${
                activeTab === 'tips'
                  ? 'bg-white dark:bg-slate-850 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Guides & Tips ({initialTips.length})
            </button>
          </div>
        </div>
      </div>

      {/* Main Admin Section */}
      {activeTab === 'actions' ? (
        
        /* ACTIONS MANAGEMENT TABLE */
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Logged Actions Database</h2>
            <span className="text-sm text-slate-550 dark:text-slate-400">Session data holds actions dynamically.</span>
          </div>

          {initialActions.length === 0 ? (
            <div className="p-12 text-center text-slate-500 dark:text-slate-400 text-base">
              No actions currently stored in the database. Submit some on the Actions Page.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-base">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-950 text-slate-555 dark:text-slate-405 font-bold border-b border-slate-100 dark:border-slate-800">
                    <th className="px-6 py-4">Action Title</th>
                    <th className="px-6 py-4">Category</th>
                    <th className="px-6 py-4">Description</th>
                    <th className="px-6 py-4">Date logged</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {initialActions.map((act) => (
                    <tr key={act.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-950/20">
                      <td className="px-6 py-4 font-bold text-slate-900 dark:text-white">{act.name}</td>
                      <td className="px-6 py-4">
                        <span className="inline-block rounded-full bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 text-sm font-semibold text-slate-700 dark:text-slate-350">
                          {act.actionType}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-slate-500 dark:text-slate-400 max-w-xs truncate">{act.description}</td>
                      <td className="px-6 py-4 text-slate-500 dark:text-slate-400">{act.date}</td>
                      <td className="px-6 py-4 text-right">
                        <button
                          onClick={() => handleDeleteAction(act.id)}
                          className="rounded-lg p-2 text-rose-500 hover:bg-rose-500/10 transition-colors cursor-pointer"
                          title="Delete logged action"
                        >
                          <Trash2 size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      ) : (
        
        /* TIPS MANAGEMENT & INSERTION */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Add Tips Form Panel */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm h-fit">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <span className="rounded-lg bg-emerald-500/10 p-1.5 text-emerald-600 dark:text-emerald-400">
                <Plus size={18} />
              </span>
              Insert Climate Guide
            </h2>

            <form onSubmit={handleAddTip} className="space-y-4">
              <div>
                <label htmlFor="tip-title" className="block text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Guide Title
                </label>
                <input
                  id="tip-title"
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Use cold washing cycle"
                  required
                  disabled={isPending}
                  className="mt-1 w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-4 py-2.5 text-base focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 disabled:opacity-60"
                />
              </div>

              <div>
                <label htmlFor="tip-category" className="block text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Category
                </label>
                <select
                  id="tip-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as ClimateTip['category'])}
                  disabled={isPending}
                  className="mt-1 w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-4 py-2.5 text-base focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 disabled:opacity-60"
                >
                  <option value="Energy">⚡ Energy</option>
                  <option value="Water">💧 Water</option>
                  <option value="Waste">♻️ Waste</option>
                  <option value="Food">🥗 Food</option>
                  <option value="Transport">🚗 Transport</option>
                  <option value="General">🌱 General</option>
                </select>
              </div>

              <div>
                <label htmlFor="tip-impact" className="block text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Impact Level
                </label>
                <select
                  id="tip-impact"
                  value={impactLevel}
                  onChange={(e) => setImpactLevel(e.target.value as ClimateTip['impactLevel'])}
                  disabled={isPending}
                  className="mt-1 w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-4 py-2.5 text-base focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 disabled:opacity-60"
                >
                  <option value="High">🔴 High Impact</option>
                  <option value="Medium">🟡 Medium Impact</option>
                  <option value="Low">🟢 Low Impact</option>
                </select>
              </div>

              <div>
                <label htmlFor="tip-content" className="block text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Guideline Details
                </label>
                <textarea
                  id="tip-content"
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Provide precise sustainable details explaining the carbon savings or steps..."
                  required
                  disabled={isPending}
                  className="mt-1 w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-4 py-2.5 text-base focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 disabled:opacity-60"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isPending}
                className="w-full rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white font-semibold py-3 text-base transition-colors shadow-sm disabled:opacity-60 cursor-pointer"
              >
                {isPending ? 'Publishing...' : 'Publish Guide Tip'}
              </button>
            </form>

            {formSuccess && (
              <div className="mt-4 p-3 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400 rounded-xl border border-emerald-500/20 text-sm text-center font-medium animate-pulse">
                ✓ Published! Visible on Tips page.
              </div>
            )}
          </div>

          {/* Tips List & Deletion Feed */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Active Educational Guidelines</h3>
            
            {initialTips.length === 0 ? (
              <div className="text-center border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl py-12 px-4">
                <p className="text-slate-500 dark:text-slate-400 text-base">All tips deleted. Use the input on the left to write new guidelines.</p>
              </div>
            ) : (
              <div className="space-y-3 max-h-[550px] overflow-y-auto pr-1">
                {initialTips.map((tip) => (
                  <div
                    key={tip.id}
                    className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex justify-between items-start gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-slate-450 uppercase tracking-wide">
                          {tip.category}
                        </span>
                        <span className="text-xs text-slate-400">•</span>
                        <span className="text-xs font-bold text-emerald-500 uppercase tracking-wider">
                          {tip.impactLevel} Impact
                        </span>
                      </div>
                      <h4 className="text-lg font-bold text-slate-900 dark:text-white">{tip.title}</h4>
                      <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed max-w-md">
                        {tip.content}
                      </p>
                    </div>

                    <button
                      onClick={() => handleDeleteTip(tip.id)}
                      className="rounded-lg p-1.5 text-rose-500 hover:bg-rose-500/10 transition-colors cursor-pointer"
                      title="Delete Guideline"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      )}

    </div>
  );
}
