
import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { currencies } from '@/utils/currencyUtils';

type FinancialSettings = {
  currency: string;
  inflationRate: number;
  taxRate: number;
};

type FinancialSettingsContextType = {
  settings: FinancialSettings;
  updateSettings: (newSettings: Partial<FinancialSettings>) => void;
  setCurrency: (currencyCode: string) => void;
};

const defaultSettings: FinancialSettings = {
  currency: 'INR',
  inflationRate: 3.0,
  taxRate: 25.0,
};

const FinancialSettingsContext = createContext<FinancialSettingsContextType>({
  settings: defaultSettings,
  updateSettings: () => {},
  setCurrency: () => {},
});

export const useFinancialSettings = () => useContext(FinancialSettingsContext);

export const FinancialSettingsProvider: React.FC<{ children: ReactNode }> = ({ 
  children 
}) => {
  // Initialize from localStorage if available
  const getInitialSettings = () => {
    const storedSettings = localStorage.getItem('financialSettings');
    return storedSettings 
      ? JSON.parse(storedSettings) 
      : defaultSettings;
  };
  
  const [settings, setSettings] = useState<FinancialSettings>(getInitialSettings());
  
  // Save settings to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('financialSettings', JSON.stringify(settings));
  }, [settings]);
  
  const updateSettings = (newSettings: Partial<FinancialSettings>) => {
    const updatedSettings = { ...settings, ...newSettings };
    setSettings(updatedSettings);
  };
  
  // Convenience method for updating just the currency
  const setCurrency = (currencyCode: string) => {
    if (currencies[currencyCode]) {
      updateSettings({ currency: currencyCode });
    }
  };
  
  return (
    <FinancialSettingsContext.Provider value={{ settings, updateSettings, setCurrency }}>
      {children}
    </FinancialSettingsContext.Provider>
  );
};
