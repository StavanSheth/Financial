
import React, { createContext, useContext, useState, ReactNode } from 'react';
import { currencies } from '@/utils/currencyUtils';

type FinancialSettings = {
  currency: string;
  inflationRate: number;
  taxRate: number;
};

type FinancialSettingsContextType = {
  settings: FinancialSettings;
  updateSettings: (newSettings: Partial<FinancialSettings>) => void;
};

const defaultSettings: FinancialSettings = {
  currency: 'INR',
  inflationRate: 3.0,
  taxRate: 25.0,
};

const FinancialSettingsContext = createContext<FinancialSettingsContextType>({
  settings: defaultSettings,
  updateSettings: () => {},
});

export const useFinancialSettings = () => useContext(FinancialSettingsContext);

export const FinancialSettingsProvider: React.FC<{ children: ReactNode }> = ({ 
  children 
}) => {
  // Initialize from localStorage if available
  const storedSettings = localStorage.getItem('financialSettings');
  const initialSettings = storedSettings 
    ? JSON.parse(storedSettings) 
    : defaultSettings;
  
  const [settings, setSettings] = useState<FinancialSettings>(initialSettings);
  
  const updateSettings = (newSettings: Partial<FinancialSettings>) => {
    const updatedSettings = { ...settings, ...newSettings };
    setSettings(updatedSettings);
    // Save to localStorage for persistence
    localStorage.setItem('financialSettings', JSON.stringify(updatedSettings));
  };
  
  return (
    <FinancialSettingsContext.Provider value={{ settings, updateSettings }}>
      {children}
    </FinancialSettingsContext.Provider>
  );
};
