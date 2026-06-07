import React from 'react';
import { prisma } from '@/lib/prisma';
import AdminClient from './AdminClient';
import { ClimateAction, ClimateTip } from '@/lib/types';

export const revalidate = 0; // Fetch fresh data on every request

export default async function AdminPage() {
  const dbActions = await prisma.climateAction.findMany({
    orderBy: { date: 'desc' },
  });
  const dbTips = await prisma.climateTip.findMany();

  const formattedActions: ClimateAction[] = dbActions.map((act) => ({
    id: act.id,
    name: act.name,
    actionType: act.actionType as any,
    description: act.description,
    date: act.date.toISOString().split('T')[0],
  }));

  const formattedTips: ClimateTip[] = dbTips.map((tip) => ({
    id: tip.id,
    title: tip.title,
    content: tip.description, // Maps description to content
    category: tip.category as any,
    impactLevel: (tip as any).impactLevel || 'Medium',
  }));

  return <AdminClient initialActions={formattedActions} initialTips={formattedTips} />;
}
