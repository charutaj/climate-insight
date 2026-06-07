export interface ClimateAction {
  id: string;
  name: string;
  actionType: 'Energy' | 'Transportation' | 'Diet' | 'Waste' | 'Advocacy' | 'Other';
  description: string;
  date: string;
}

export interface ClimateTip {
  id: string;
  title: string;
  content: string;
  category: 'Energy' | 'Water' | 'Waste' | 'Food' | 'Transport' | 'General';
  impactLevel: 'High' | 'Medium' | 'Low';
}

export interface ClimateStat {
  id: string;
  title: string;
  value: string;
  change: string;
  unit: string;
  trend: 'up' | 'down' | 'neutral';
  color: 'emerald' | 'blue' | 'amber' | 'rose' | 'teal';
  description: string;
}
