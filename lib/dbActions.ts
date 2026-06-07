'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

export async function addClimateAction(data: {
  name: string;
  actionType: string;
  description: string;
  date: string;
}) {
  await prisma.climateAction.create({
    data: {
      name: data.name,
      actionType: data.actionType,
      description: data.description,
      date: new Date(data.date),
    },
  });
  revalidatePath('/actions');
  revalidatePath('/admin');
  revalidatePath('/dashboard');
}

export async function deleteClimateAction(id: string) {
  await prisma.climateAction.delete({
    where: { id },
  });
  revalidatePath('/actions');
  revalidatePath('/admin');
  revalidatePath('/dashboard');
}

export async function addClimateTip(data: {
  title: string;
  category: string;
  impactLevel: string;
  description: string;
}) {
  await prisma.climateTip.create({
    data: {
      title: data.title,
      category: data.category,
      impactLevel: data.impactLevel,
      description: data.description,
    },
  });
  revalidatePath('/tips');
  revalidatePath('/admin');
}

export async function deleteClimateTip(id: string) {
  await prisma.climateTip.delete({
    where: { id },
  });
  revalidatePath('/tips');
  revalidatePath('/admin');
}

export async function getClimateStats() {
  const stats = await prisma.climateStat.findMany();
  if (stats.length === 0) {
    const initialStats = [
      {
        id: 'stat-temp',
        title: 'Global Temp Rise',
        value: '+1.15',
        unit: '°C',
        change: '+0.02°C',
        trend: 'up',
        color: 'rose',
        description: 'Increase in global average temperature relative to 1850-1900 pre-industrial levels.'
      },
      {
        id: 'stat-co2',
        title: 'CO₂ Levels',
        value: '421.4',
        unit: 'ppm',
        change: '+2.4 ppm',
        trend: 'up',
        color: 'amber',
        description: 'Concentration of atmospheric carbon dioxide, measured in parts per million (highest in human history).'
      },
      {
        id: 'stat-sea',
        title: 'Sea Level Rise',
        value: '101.2',
        unit: 'mm',
        change: '+3.4 mm/yr',
        trend: 'up',
        color: 'blue',
        description: 'Cumulative rise in global sea levels since 1993, driven by melting glaciers and ocean warming.'
      },
      {
        id: 'stat-forest',
        title: 'Forest Loss',
        value: '10.0',
        unit: 'M ha',
        change: '-0.5M ha',
        trend: 'down',
        color: 'teal',
        description: 'Hectares of tropical forest lost annually, causing loss of natural carbon sinks and habitats.'
      },
      {
        id: 'stat-energy',
        title: 'Renewable Energy',
        value: '30.2',
        unit: '%',
        change: '+2.1%',
        trend: 'up',
        color: 'emerald',
        description: 'Share of global electricity generated from renewable sources (solar, wind, hydro, bioenergy).'
      }
    ];

    for (const stat of initialStats) {
      await prisma.climateStat.create({
        data: stat,
      });
    }
    return await prisma.climateStat.findMany();
  }
  return stats;
}
