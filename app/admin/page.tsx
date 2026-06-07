import React from 'react';
import { getClimateActions, getClimateTips } from '@/lib/dbActions';
import AdminClient from './AdminClient';
import { ClimateAction, ClimateTip } from '@/lib/types';

export const revalidate = 0; // Fetch fresh data on every request

export default async function AdminPage() {
  const dbActions = await getClimateActions();
  const dbTips = await getClimateTips();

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
