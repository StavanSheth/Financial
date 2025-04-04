
import React from "react";
import { BarChart, Bar, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ReferenceLine, ResponsiveContainer } from "recharts";
import { formatCurrency } from "@/utils/currencyUtils";

interface FireNumberChartProps {
  currentExpenses: number;
  withdrawalRate: number;
  currencyCode?: string;
}

export const FireNumberChart: React.FC<FireNumberChartProps> = ({ 
  currentExpenses, 
  withdrawalRate,
  currencyCode = "USD"
}) => {
  // Generate data for different expense levels
  const generateData = () => {
    const data = [];
    const baseExpense = currentExpenses;
    
    // Generate data points for expenses from 50% to 150% of current expenses
    for (let i = 50; i <= 150; i += 10) {
      const expenses = (baseExpense * i) / 100;
      const fireNumber = expenses * (100 / withdrawalRate);
      
      data.push({
        expenses: Math.round(expenses),
        fireNumber: Math.round(fireNumber),
        isCurrent: i === 100
      });
    }
    
    return data;
  };

  const data = generateData();

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart
        data={data}
        margin={{ top: 20, right: 30, left: 30, bottom: 10 }}
      >
        <CartesianGrid strokeDasharray="3 3" opacity={0.4} />
        <XAxis 
          dataKey="expenses" 
          label={{ 
            value: `Annual Expenses (${currencyCode})`, 
            position: "insideBottom", 
            offset: -5,
            fill: "hsl(var(--foreground))"
          }} 
          tickFormatter={(value) => formatCurrency(value, currencyCode, { notation: 'compact' })}
        />
        <YAxis 
          label={{ 
            value: `FIRE Number (${currencyCode})`, 
            angle: -90, 
            position: "insideLeft",
            fill: "hsl(var(--foreground))" 
          }}
          tickFormatter={(value) => formatCurrency(value, currencyCode, { notation: 'compact' })}
        />
        <Tooltip 
          formatter={(value) => [formatCurrency(Number(value), currencyCode), "FIRE Number"]}
          labelFormatter={(value) => `Annual Expenses: ${formatCurrency(Number(value), currencyCode)}`}
          contentStyle={{
            backgroundColor: "hsl(var(--card))",
            borderColor: "hsl(var(--border))",
            borderRadius: "var(--radius)",
          }}
        />
        <ReferenceLine x={currentExpenses} stroke="#ff0000" label="Current" />
        <Bar 
          dataKey="fireNumber" 
          name="FIRE Number" 
          fill="hsl(var(--muted))"
          radius={[4, 4, 0, 0]} 
        >
          {data.map((entry, index) => (
            <Cell 
              key={`cell-${index}`} 
              fill={entry.isCurrent ? "hsl(var(--primary))" : "hsl(var(--muted))"}
            />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
};
