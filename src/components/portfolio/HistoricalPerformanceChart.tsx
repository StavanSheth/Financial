
import React from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { useFinancialSettings } from "@/context/FinancialSettingsContext";
import { formatCurrency } from "@/utils/currencyUtils";

// Sample historical performance data
const performanceData = [
  { month: "Jan", portfolioReturn: 3.2, benchmark: 2.8 },
  { month: "Feb", portfolioReturn: -1.5, benchmark: -2.1 },
  { month: "Mar", portfolioReturn: 2.7, benchmark: 1.9 },
  { month: "Apr", portfolioReturn: 1.8, benchmark: 1.5 },
  { month: "May", portfolioReturn: -0.5, benchmark: -0.8 },
  { month: "Jun", portfolioReturn: 4.2, benchmark: 3.7 },
  { month: "Jul", portfolioReturn: 2.1, benchmark: 2.3 },
  { month: "Aug", portfolioReturn: 0.9, benchmark: 0.5 },
  { month: "Sep", portfolioReturn: -1.2, benchmark: -1.5 },
  { month: "Oct", portfolioReturn: 3.5, benchmark: 3.0 },
  { month: "Nov", portfolioReturn: 1.7, benchmark: 1.2 },
  { month: "Dec", portfolioReturn: 2.8, benchmark: 2.5 }
];

// Calculate cumulative returns
const cumulativeData = performanceData.reduce((acc, item, index) => {
  const portfolioCumulative = index === 0 
    ? 100 * (1 + item.portfolioReturn/100) 
    : acc[index-1].portfolioCumulative * (1 + item.portfolioReturn/100);
  
  const benchmarkCumulative = index === 0 
    ? 100 * (1 + item.benchmark/100) 
    : acc[index-1].benchmarkCumulative * (1 + item.benchmark/100);
  
  acc.push({
    month: item.month,
    portfolioReturn: item.portfolioReturn,
    benchmark: item.benchmark,
    portfolioCumulative,
    benchmarkCumulative
  });
  
  return acc;
}, [] as any[]);

const CustomTooltip = ({ active, payload, label, currencyCode }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card p-3 border shadow-sm rounded-md">
        <p className="font-medium mb-1">{label}</p>
        {payload.map((entry: any, index: number) => (
          <p 
            key={`tooltip-${index}`} 
            className="text-sm" 
            style={{ color: entry.color }}
          >
            {entry.name}: {entry.dataKey.includes('Cumulative') 
              ? formatCurrency(entry.value, currencyCode) 
              : `${entry.value}%`}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export const HistoricalPerformanceChart: React.FC<{ 
  viewMode: "monthly" | "cumulative" 
}> = ({ viewMode }) => {
  const { settings } = useFinancialSettings();
  const currencyCode = settings?.currency || "INR";
  const data = viewMode === "monthly" ? performanceData : cumulativeData;
  
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart
        data={data}
        margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
      >
        <CartesianGrid strokeDasharray="3 3" opacity={0.4} />
        <XAxis dataKey="month" />
        <YAxis 
          tickFormatter={(value) => 
            viewMode === "monthly" 
              ? `${value}%` 
              : formatCurrency(value, currencyCode, { notation: 'compact' })
          } 
        />
        <Tooltip content={<CustomTooltip currencyCode={currencyCode} />} />
        <Legend />
        
        {viewMode === "monthly" ? (
          <>
            <Line 
              type="monotone" 
              dataKey="portfolioReturn" 
              name="Portfolio" 
              stroke="hsl(var(--primary))" 
              activeDot={{ r: 8 }} 
            />
            <Line 
              type="monotone" 
              dataKey="benchmark" 
              name="Benchmark (S&P 500)" 
              stroke="hsl(var(--muted-foreground))" 
              strokeDasharray="5 5" 
            />
          </>
        ) : (
          <>
            <Line 
              type="monotone" 
              dataKey="portfolioCumulative" 
              name="Portfolio" 
              stroke="hsl(var(--primary))" 
              activeDot={{ r: 8 }} 
            />
            <Line 
              type="monotone" 
              dataKey="benchmarkCumulative" 
              name="Benchmark (S&P 500)" 
              stroke="hsl(var(--muted-foreground))" 
              strokeDasharray="5 5" 
            />
          </>
        )}
      </LineChart>
    </ResponsiveContainer>
  );
};
