
type FormatOptions = {
  notation?: "standard" | "scientific" | "engineering" | "compact";
  maximumFractionDigits?: number;
  showDualCurrency?: boolean;
};

// Exchange rate (as of April 2025)
const USD_TO_INR_RATE = 83.5;

export const convertUSDToINR = (usdAmount: number): number => {
  return usdAmount * USD_TO_INR_RATE;
};

export const convertINRToUSD = (inrAmount: number): number => {
  return inrAmount / USD_TO_INR_RATE;
};

export const formatCurrency = (amount: number, currency: string = "USD", options: FormatOptions = {}) => {
  const { notation, maximumFractionDigits = 0, showDualCurrency = false } = options;
  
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
  
  const formattedPrimary = new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    notation,
    maximumFractionDigits,
  }).format(amount);

  if (showDualCurrency && currency === "INR") {
    const usdAmount = convertINRToUSD(amount);
    const formattedUSD = new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      notation,
      maximumFractionDigits: 0,
    }).format(usdAmount);
    return `${formattedPrimary} (${formattedUSD})`;
  }

  return formattedPrimary;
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

