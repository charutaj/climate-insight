'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { ClimateAction, ClimateTip } from '@/lib/types';
import { initialActions, initialTips } from '@/lib/mockData';

interface ClimateContextType {
  actions: ClimateAction[];
  tips: ClimateTip[];
  addAction: (action: Omit<ClimateAction, 'id'>) => void;
  deleteAction: (id: string) => void;
  addTip: (tip: Omit<ClimateTip, 'id'>) => void;
  deleteTip: (id: string) => void;
}

const ClimateContext = createContext<ClimateContextType | undefined>(undefined);

export function ClimateProvider({ children }: { children: React.ReactNode }) {
  const [actions, setActions] = useState<ClimateAction[]>([]);
  const [tips, setTips] = useState<ClimateTip[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    // Load from localStorage or fall back to mock data
    const localActions = localStorage.getItem('climate_actions');
    const localTips = localStorage.getItem('climate_tips');

    if (localActions) {
      try {
        setActions(JSON.parse(localActions));
      } catch (e) {
        setActions(initialActions);
      }
    } else {
      setActions(initialActions);
    }

    if (localTips) {
      try {
        setTips(JSON.parse(localTips));
      } catch (e) {
        setTips(initialTips);
      }
    } else {
      setTips(initialTips);
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) {
      localStorage.setItem('climate_actions', JSON.stringify(actions));
    }
  }, [actions, loaded]);

  useEffect(() => {
    if (loaded) {
      localStorage.setItem('climate_tips', JSON.stringify(tips));
    }
  }, [tips, loaded]);

  const addAction = (newAction: Omit<ClimateAction, 'id'>) => {
    const action: ClimateAction = {
      ...newAction,
      id: `act-${Date.now()}`
    };
    setActions(prev => [action, ...prev]);
  };

  const deleteAction = (id: string) => {
    setActions(prev => prev.filter(item => item.id !== id));
  };

  const addTip = (newTip: Omit<ClimateTip, 'id'>) => {
    const tip: ClimateTip = {
      ...newTip,
      id: `tip-${Date.now()}`
    };
    setTips(prev => [tip, ...prev]);
  };

  const deleteTip = (id: string) => {
    setTips(prev => prev.filter(item => item.id !== id));
  };

  return (
    <ClimateContext.Provider value={{ actions, tips, addAction, deleteAction, addTip, deleteTip }}>
      {children}
    </ClimateContext.Provider>
  );
}

export function useClimate() {
  const context = useContext(ClimateContext);
  if (context === undefined) {
    throw new Error('useClimate must be used within a ClimateProvider');
  }
  return context;
}
