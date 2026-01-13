
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { AppState, MoodEntry, ReflectionEntry } from '../types';

interface AppContextType {
  state: AppState;
  setOnboarded: () => void;
  addMoodEntry: (entry: Omit<MoodEntry, 'id'>) => void;
  addReflectionEntry: (entry: Omit<ReflectionEntry, 'id'>) => void;
  clearAllData: () => void;
}

const STORAGE_KEY = 'mindease_data';

const initialState: AppState = {
  hasOnboarded: false,
  moodEntries: [],
  reflectionEntries: [],
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : initialState;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const setOnboarded = () => {
    setState(prev => ({ ...prev, hasOnboarded: true }));
  };

  const addMoodEntry = (entry: Omit<MoodEntry, 'id'>) => {
    const newEntry: MoodEntry = { ...entry, id: Date.now().toString() };
    setState(prev => ({
      ...prev,
      moodEntries: [newEntry, ...prev.moodEntries].slice(0, 50) // Keep last 50
    }));
  };

  const addReflectionEntry = (entry: Omit<ReflectionEntry, 'id'>) => {
    const newEntry: ReflectionEntry = { ...entry, id: Date.now().toString() };
    setState(prev => ({
      ...prev,
      reflectionEntries: [newEntry, ...prev.reflectionEntries].slice(0, 50)
    }));
  };

  const clearAllData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState(initialState);
  };

  return (
    <AppContext.Provider value={{ state, setOnboarded, addMoodEntry, addReflectionEntry, clearAllData }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within AppProvider');
  return context;
};
