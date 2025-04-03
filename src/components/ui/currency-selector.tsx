
import React from 'react';
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import { currencies } from '@/utils/currencyUtils';

interface CurrencySelectorProps {
  value: string;
  onValueChange: (value: string) => void;
  className?: string;
}

export function CurrencySelector({ value, onValueChange, className }: CurrencySelectorProps) {
  return (
    <Select value={value} onValueChange={onValueChange}>
      <SelectTrigger className={className}>
        <SelectValue placeholder="Select currency" />
      </SelectTrigger>
      <SelectContent className="max-h-[400px]">
        <SelectGroup>
          <SelectLabel>Common Currencies</SelectLabel>
          <SelectItem value="USD">$ USD - US Dollar</SelectItem>
          <SelectItem value="EUR">€ EUR - Euro</SelectItem>
          <SelectItem value="GBP">£ GBP - British Pound</SelectItem>
          <SelectItem value="INR">₹ INR - Indian Rupee</SelectItem>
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
