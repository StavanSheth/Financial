
import React from 'react';
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import { currencies } from '@/utils/currencyUtils';
import { useFinancialSettings } from '@/context/FinancialSettingsContext';

interface CurrencySelectorProps {
  className?: string;
  onChange?: (value: string) => void;
}

export function CurrencySelector({ className, onChange }: CurrencySelectorProps) {
  const { settings, updateSettings } = useFinancialSettings();
  
  const handleValueChange = (value: string) => {
    updateSettings({ currency: value });
    if (onChange) {
      onChange(value);
    }
  };

  return (
    <Select value={settings.currency} onValueChange={handleValueChange}>
      <SelectTrigger className={className}>
        <SelectValue placeholder="Select currency" />
      </SelectTrigger>
      <SelectContent className="max-h-[400px]">
        <SelectGroup>
          <SelectLabel>Common Currencies</SelectLabel>
          <SelectItem value="INR">₹ INR - Indian Rupee</SelectItem>
          <SelectItem value="USD">$ USD - US Dollar</SelectItem>
          <SelectItem value="EUR">€ EUR - Euro</SelectItem>
          <SelectItem value="GBP">£ GBP - British Pound</SelectItem>
          <SelectItem value="JPY">¥ JPY - Japanese Yen</SelectItem>
        </SelectGroup>
        <SelectGroup>
          <SelectLabel>All Currencies</SelectLabel>
          {Object.entries(currencies).map(([code, currency]) => (
            <SelectItem key={code} value={code}>
              {currency.symbol} {code} - {currency.name}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
