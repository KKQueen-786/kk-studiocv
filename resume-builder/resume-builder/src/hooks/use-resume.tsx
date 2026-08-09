import { useState, useEffect, useCallback, createContext, useContext, ReactNode } from 'react';
import { ResumeState, defaultResumeState } from '../lib/types';

interface ResumeContextType {
  data: ResumeState;
  updateData: (updates: Partial<ResumeState>) => void;
  updatePersonalInfo: (updates: Partial<ResumeState['personalInfo']>) => void;
  updateSettings: (updates: Partial<ResumeState['settings']>) => void;
  resetData: () => void;
}

const ResumeContext = createContext<ResumeContextType | undefined>(undefined);

const STORAGE_KEY = 'resume-builder-data';
const STORAGE_VERSION = 'v4'; // bump this when defaults change

export function ResumeProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<ResumeState>(() => {
    try {
      const versionKey = `${STORAGE_KEY}-version`;
      const storedVersion = localStorage.getItem(versionKey);
      if (storedVersion !== STORAGE_VERSION) {
        // New version — clear old data and load fresh defaults
        localStorage.removeItem(STORAGE_KEY);
        localStorage.setItem(versionKey, STORAGE_VERSION);
        return defaultResumeState;
      }
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      // ignore
    }
    return defaultResumeState;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
      console.error('Failed to save resume data to localStorage', e);
    }
  }, [data]);

  const updateData = useCallback((updates: Partial<ResumeState>) => {
    setData((prev) => ({ ...prev, ...updates }));
  }, []);

  const updatePersonalInfo = useCallback((updates: Partial<ResumeState['personalInfo']>) => {
    setData((prev) => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, ...updates }
    }));
  }, []);

  const updateSettings = useCallback((updates: Partial<ResumeState['settings']>) => {
    setData((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...updates }
    }));
  }, []);

  const resetData = useCallback(() => {
    setData(defaultResumeState);
  }, []);

  return (
    <ResumeContext.Provider value={{ data, updateData, updatePersonalInfo, updateSettings, resetData }}>
      {children}
    </ResumeContext.Provider>
  );
}

export function useResume() {
  const context = useContext(ResumeContext);
  if (context === undefined) {
    throw new Error('useResume must be used within a ResumeProvider');
  }
  return context;
}
