import React from 'react';
import { prisma } from '@/lib/prisma';
import TipsClient from './TipsClient';
import { ClimateTip } from '@/lib/types';

export const revalidate = 0; // Fetch fresh data on every request

export default async function TipsPage() {
  const dbTips = await prisma.climateTip.findMany();

  const formattedTips: ClimateTip[] = dbTips.map((tip) => ({
    id: tip.id,
    title: tip.title,
    content: tip.description, // Maps description to content
    category: tip.category as any,
    impactLevel: (tip as any).impactLevel || 'Medium',
  }));

  return <TipsClient initialTips={formattedTips} />;
}
