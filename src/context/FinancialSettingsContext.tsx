
import React, { createContext, useContext, useState, useEffect } from "react";

export interface FinancialSettings {
  currency: string;
  locale: string;
  fireWithdrawalRate: number;
  annualExpenses: number;
  inflationRate: number;
}

interface FinancialSettingsContextType {
  settings: FinancialSettings;
  updateSettings: (settings: Partial<FinancialSettings>) => void;
}

const defaultSettings: FinancialSettings = {
  currency: "INR",
  locale: "en-IN",
  fireWithdrawalRate: 4,
  annualExpenses: 3340000, // ₹33.4L (approximately $40,000)
  inflationRate: 3, // Default inflation rate of 3%
};

const FinancialSettingsContext = createContext<FinancialSettingsContextType>({
  settings: defaultSettings,
  updateSettings: () => {},
});

export const useFinancialSettings = () => useContext(FinancialSettingsContext);

export const FinancialSettingsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load settings from localStorage if available
  const [settings, setSettings] = useState<FinancialSettings>(() => {
    const savedSettings = localStorage.getItem("financialSettings");
    return savedSettings ? JSON.parse(savedSettings) : defaultSettings;
  });

  // Update settings and save to localStorage
  const updateSettings = (newSettings: Partial<FinancialSettings>) => {
    setSettings((prev) => {
      const updated = { ...prev, ...newSettings };
      localStorage.setItem("financialSettings", JSON.stringify(updated));
      return updated;
    });
  };

  // Effect to save settings to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("financialSettings", JSON.stringify(settings));
  }, [settings]);

  return (
    <FinancialSettingsContext.Provider value={{ settings, updateSettings }}>
      {children}
    </FinancialSettingsContext.Provider>
  );
};
