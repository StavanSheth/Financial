
import React from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { useFinancialSettings } from "@/context/FinancialSettingsContext";
import { formatCurrency } from "@/utils/currencyUtils";

// Sample data - would come from user's actual data in a real app
const data = [
  { year: "2020", actual: 50000, projected: 48000 },
  { year: "2021", actual: 75000, projected: 70000 },
  { year: "2022", actual: 110000, projected: 100000 },
  { year: "2023", actual: 160000, projected: 150000 },
  { year: "2024", actual: 250000, projected: 215000 },
  { year: "2025", projected: 290000 },
  { year: "2026", projected: 375000 },
  { year: "2027", projected: 475000 },
];

export const InvestmentGrowthChart: React.FC = () => {
  const { settings } = useFinancialSettings();
  const { currency } = settings;

  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart
        data={data}
        margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
      >
        <CartesianGrid strokeDasharray="3 3" opacity={0.4} />
        <XAxis dataKey="year" />
        <YAxis tickFormatter={(value) => formatCurrency(value, currency, { notation: 'compact' })} />
        <Tooltip 
          contentStyle={{
            backgroundColor: "hsl(var(--card))",
            borderColor: "hsl(var(--border))",
            borderRadius: "var(--radius)",
          }}
          formatter={(value) => [formatCurrency(Number(value), currency), undefined]}
        />
        <Legend />
        <Line 
          type="monotone" 
          dataKey="actual" 
          name="Actual Growth"
          stroke="hsl(var(--primary))" 
          strokeWidth={3}
          dot={{ r: 4 }}
          activeDot={{ r: 6 }}
        />
        <Line 
          type="monotone" 
          dataKey="projected" 
          name="Projected Growth"
          stroke="hsl(var(--secondary))" 
          strokeDasharray="5 5"
          strokeWidth={2}
          dot={{ r: 3 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
};
