import React from 'react';
import { prisma } from '@/lib/prisma';
import { getClimateStats } from '@/lib/dbActions';
import DashboardClient from './DashboardClient';
import { ClimateAction, ClimateStat } from '@/lib/types';

export const revalidate = 0; // Fetch fresh data on every request

export default async function DashboardPage() {
  const dbActions = await prisma.climateAction.findMany({
    orderBy: { date: 'desc' },
  });

  const formattedActions: ClimateAction[] = dbActions.map((act) => ({
    id: act.id,
    name: act.name,
    actionType: act.actionType as any,
    description: act.description,
    date: act.date.toISOString().split('T')[0],
  }));

  const dbStats = await getClimateStats();
  const formattedStats: ClimateStat[] = dbStats.map((stat) => ({
    id: stat.id,
    title: stat.title,
    value: stat.value,
    change: stat.change,
    unit: stat.unit,
    trend: stat.trend as any,
    color: stat.color as any,
    description: stat.description,
  }));

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-10">
      
      {/* Page Header */}
      <div className="border-b border-slate-900/5 pb-5 dark:border-white/5">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white lg:text-4xl">
          Atmospheric Indicators
        </h1>
        <p className="mt-2 text-base text-slate-600 dark:text-slate-400">
          Critical data metrics tracking global temperatures, greenhouse concentrations, sea-levels, and renewable energy adoption.
        </p>
      </div>

      <DashboardClient initialActions={formattedActions} initialStats={formattedStats} />
    </div>
  );
}
