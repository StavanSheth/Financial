
type FormatOptions = {
  notation?: "standard" | "scientific" | "engineering" | "compact";
  maximumFractionDigits?: number;
};

export const formatCurrency = (amount: number, currency: string = "USD", options: FormatOptions = {}) => {
  const { notation, maximumFractionDigits = 0 } = options;
  
  // Set up locales and currency symbols
  const localeMap: Record<string, string> = {
    USD: "en-US",
    EUR: "de-DE",
    GBP: "en-GB",
    INR: "en-IN",
    JPY: "ja-JP",
    CAD: "en-CA",
    AUD: "en-AU",
  };

  // Use appropriate locale based on currency
  const locale = localeMap[currency] || "en-US";
  
  // Format the amount with the specified currency
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    notation,
    maximumFractionDigits,
  }).format(amount);
};

// Helper for currency symbols
export const getCurrencySymbol = (currency: string = "USD"): string => {
  const symbols: Record<string, string> = {
    USD: "$",
    EUR: "€",
    GBP: "£",
    INR: "₹",
    JPY: "¥",
    CAD: "CAD$",
    AUD: "A$",
  };
  
  return symbols[currency] || currency;
};

// Define the currencies list for the selector
export const currencies: Record<string, {symbol: string, name: string}> = {
  USD: { symbol: "$", name: "US Dollar" },
  EUR: { symbol: "€", name: "Euro" },
  GBP: { symbol: "£", name: "British Pound" },
  INR: { symbol: "₹", name: "Indian Rupee" },
  JPY: { symbol: "¥", name: "Japanese Yen" },
  CAD: { symbol: "CAD$", name: "Canadian Dollar" },
  AUD: { symbol: "A$", name: "Australian Dollar" }
};
