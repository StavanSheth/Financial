
import React from 'react';
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import { currencies } from '@/utils/currencyUtils';
import { useFinancialSettings } from '@/context/FinancialSettingsContext';

interface CurrencySelectorProps {
  className?: string;
  onChange?: (value: string) => void;
  value?: string;
  onValueChange?: (value: string) => void;
}

export function CurrencySelector({ className, onChange, value, onValueChange }: CurrencySelectorProps) {
  const { settings, updateSettings } = useFinancialSettings();
  const isMobile = window.innerWidth < 480;
  
  const currentValue = value !== undefined ? value : settings.currency;
  
  const handleValueChange = (selectedValue: string) => {
    if (value !== undefined) {
      if (onValueChange) {
        onValueChange(selectedValue);
      }
    } else {
      updateSettings({ currency: selectedValue });
    }
    
    if (onChange) {
      onChange(selectedValue);
    }
  };

  return (
    <Select value={currentValue} onValueChange={handleValueChange}>
      <SelectTrigger className={className}>
        <SelectValue placeholder="Select currency" />
      </SelectTrigger>
      <SelectContent className="max-h-[400px] z-50">
        <SelectGroup>
          <SelectLabel>Primary Currency</SelectLabel>
          <SelectItem value="INR">
            {isMobile ? "₹ INR" : "₹ INR - Indian Rupee"}
          </SelectItem>
        </SelectGroup>
        <SelectGroup>
          <SelectLabel>Other Currencies</SelectLabel>
          <SelectItem value="USD">$ USD - US Dollar</SelectItem>
          <SelectItem value="EUR">€ EUR - Euro</SelectItem>
          <SelectItem value="GBP">£ GBP - British Pound</SelectItem>
          <SelectItem value="JPY">¥ JPY - Japanese Yen</SelectItem>
          {Object.entries(currencies)
            .filter(([code]) => !['INR', 'USD', 'EUR', 'GBP', 'JPY'].includes(code))
            .map(([code, currency]) => (
              <SelectItem key={code} value={code}>
                {currency.symbol} {code} - {currency.name}
              </SelectItem>
            ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
