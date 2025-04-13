
type CurrencyInfo = {
  code: string;
  name: string;
  symbol: string;
  exchangeRate: number; // Rate relative to USD
};

// Sample exchange rates (in a real application, these would be fetched from an API)
export const currencies: Record<string, CurrencyInfo> = {
  INR: { code: "INR", name: "Indian Rupee", symbol: "₹", exchangeRate: 83.12 },
  USD: { code: "USD", name: "US Dollar", symbol: "$", exchangeRate: 1 },
  EUR: { code: "EUR", name: "Euro", symbol: "€", exchangeRate: 0.93 },
  GBP: { code: "GBP", name: "British Pound", symbol: "£", exchangeRate: 0.79 },
  JPY: { code: "JPY", name: "Japanese Yen", symbol: "¥", exchangeRate: 153.72 },
  CAD: { code: "CAD", name: "Canadian Dollar", symbol: "C$", exchangeRate: 1.37 },
  AUD: { code: "AUD", name: "Australian Dollar", symbol: "A$", exchangeRate: 1.52 },
  CNY: { code: "CNY", name: "Chinese Yuan", symbol: "¥", exchangeRate: 7.23 },
  CHF: { code: "CHF", name: "Swiss Franc", symbol: "Fr", exchangeRate: 0.91 },
  SGD: { code: "SGD", name: "Singapore Dollar", symbol: "S$", exchangeRate: 1.35 },
  NZD: { code: "NZD", name: "New Zealand Dollar", symbol: "NZ$", exchangeRate: 1.64 },
  HKD: { code: "HKD", name: "Hong Kong Dollar", symbol: "HK$", exchangeRate: 7.82 },
  SEK: { code: "SEK", name: "Swedish Krona", symbol: "kr", exchangeRate: 10.59 },
  NOK: { code: "NOK", name: "Norwegian Krone", symbol: "kr", exchangeRate: 10.78 },
  MXN: { code: "MXN", name: "Mexican Peso", symbol: "$", exchangeRate: 16.69 },
  BRL: { code: "BRL", name: "Brazilian Real", symbol: "R$", exchangeRate: 5.15 },
};

export const convertCurrency = (
  amount: number,
  fromCurrency: string,
  toCurrency: string
): number => {
  if (fromCurrency === toCurrency) return amount;
  
  const fromRate = currencies[fromCurrency]?.exchangeRate || 1;
  const toRate = currencies[toCurrency]?.exchangeRate || 1;
  
  // Convert to USD first, then to target currency
  const amountInUSD = amount / fromRate;
  return amountInUSD * toRate;
};

export const formatCurrency = (
  amount: number,
  currencyCode: string = "INR",
  options: Intl.NumberFormatOptions = {}
): string => {
  const currency = currencies[currencyCode] || currencies.INR;
  
  // Special handling for INR to show lakhs and crores
  if (currencyCode === "INR" && !options.notation) {
    if (amount >= 10000000) { // 1 crore
      return `${currency.symbol}${(amount / 10000000).toFixed(2)} Cr`;
    } else if (amount >= 100000) { // 1 lakh
      return `${currency.symbol}${(amount / 100000).toFixed(2)} L`;
    }
  }
  
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: currencyCode,
    maximumFractionDigits: 0,
    ...options
  }).format(amount);
};

export const getCurrencySymbol = (currencyCode: string): string => {
  return currencies[currencyCode]?.symbol || currencies.INR.symbol;
};
