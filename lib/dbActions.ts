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

export async function getClimateTips() {
  const tips = await prisma.climateTip.findMany();
  if (tips.length === 0) {
    const initialTips = [
      {
        title: 'Unplug Phantom Devices',
        description: 'Vaporize "vampire power"! Unplug phone chargers, coffee makers, and television systems when not in use. They draw energy even when turned off.',
        category: 'Energy',
        impactLevel: 'Medium'
      },
      {
        title: 'Compost Organic Scraps',
        description: 'Composting organic materials diverts waste from landfills, where anaerobic decay generates methane. Instead, it builds healthy, nutrient-rich soil.',
        category: 'Waste',
        impactLevel: 'High'
      },
      {
        title: 'Eat Local and Seasonal Foods',
        description: 'Prioritize food grown nearby to slash carbon-heavy food miles. Eating seasonal foods avoids greenhouse-grown crops that consume immense energy.',
        category: 'Food',
        impactLevel: 'Medium'
      },
      {
        title: 'Wash Laundry in Cold Water',
        description: 'Around 75-90% of your washing machine\'s energy is spent heating water. Switching to cold cycles cleans effectively and saves substantial electricity.',
        category: 'Energy',
        impactLevel: 'Medium'
      },
      {
        title: 'Embrace Public Transit',
        description: 'Swap solo driving for bus, train, or cycling. Mass transit lowers carbon output per passenger-mile by up to 75% compared to single-occupancy vehicles.',
        category: 'Transport',
        impactLevel: 'High'
      },
      {
        title: 'Eliminate Single-Use Plastics',
        description: 'Ditch plastic water bottles and carrier bags. Carry canvas bags, a reusable water bottle, and a coffee tumbler to block plastic production emissions.',
        category: 'Waste',
        impactLevel: 'Low'
      },
      {
        title: 'Plant Native Flora',
        description: 'Native trees, shrubs, and grasses require less water, filter pollutants, support local bees and birds, and act as robust natural carbon-sequestration hubs.',
        category: 'General',
        impactLevel: 'High'
      },
      {
        title: 'Fix Dripping Faucets Promptly',
        description: 'A faucet leaking one drip per second wastes over 3,000 gallons of water per year. Repairing leaks saves municipal energy needed for water purification.',
        category: 'Water',
        impactLevel: 'Low'
      }
    ];

    for (const tip of initialTips) {
      await prisma.climateTip.create({
        data: tip,
      });
    }
    return await prisma.climateTip.findMany();
  }
  return tips;
}

export async function getClimateActions() {
  const actions = await prisma.climateAction.findMany({
    orderBy: { date: 'desc' },
  });
  if (actions.length === 0) {
    const initialActions = [
      {
        name: 'Bicycle Commute',
        actionType: 'Transportation',
        description: 'Biked 10 miles to and from work instead of driving my gas-powered sedan.',
        date: new Date('2026-06-05')
      },
      {
        name: 'LED Bulb Retrofit',
        actionType: 'Energy',
        description: 'Replaced 8 old incandescent light bulbs with high-efficiency smart LED bulbs.',
        date: new Date('2026-06-04')
      },
      {
        name: 'Plant-Based Diet Week',
        actionType: 'Diet',
        description: 'Adopted a fully vegetarian and plant-based diet for 7 days straight to reduce food emissions.',
        date: new Date('2026-06-03')
      },
      {
        name: 'Backyard Composting Set Up',
        actionType: 'Waste',
        description: 'Started a compost pile in the garden for food scraps and leaves, reducing methane emissions from landfill waste.',
        date: new Date('2026-06-02')
      },
      {
        name: 'Advocated at City Council',
        actionType: 'Advocacy',
        description: 'Attended the local town hall to advocate for municipal clean energy mandates and community solar projects.',
        date: new Date('2026-06-01')
      }
    ];

    for (const act of initialActions) {
      await prisma.climateAction.create({
        data: act,
      });
    }
    return await prisma.climateAction.findMany({
      orderBy: { date: 'desc' },
    });
  }
  return actions;
}
