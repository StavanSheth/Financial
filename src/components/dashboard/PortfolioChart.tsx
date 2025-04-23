
import React from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";
import { useFinancialSettings } from "@/context/FinancialSettingsContext";
import { formatCurrency } from "@/utils/currencyUtils";

// Sample data - would come from user's actual portfolio in a real app
const data = [
  { name: "US Stocks", value: 50, amount: 50 * 83.5, color: "#0088FE" },
  { name: "International Stocks", value: 20, amount: 20 * 83.5, color: "#00C49F" },
  { name: "Bonds", value: 15, amount: 15 * 83.5, color: "#FFBB28" },
  { name: "Real Estate", value: 10, amount: 10 * 83.5, color: "#FF8042" },
  { name: "Alternative", value: 5, amount: 5 * 83.5, color: "#8884d8" },
];

export const PortfolioChart: React.FC = () => {
  const { settings } = useFinancialSettings();

  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          labelLine={false}
          outerRadius={120}
          innerRadius={60}
          dataKey="value"
          label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip 
          formatter={(value, name, props) => [
            `${value}% (${formatCurrency(props.payload.amount, settings.currency)})`, 
            name
          ]}
          contentStyle={{
            backgroundColor: "hsl(var(--card))",
            borderColor: "hsl(var(--border))",
            borderRadius: "var(--radius)",
          }}
        />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
};
