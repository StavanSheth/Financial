
import React from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";
import { formatCurrency } from "@/utils/currencyUtils";

// Sample data - would come from user's actual data in a real app
const data = [
  { name: "Housing", value: 1800, color: "#0088FE" },
  { name: "Food", value: 600, color: "#00C49F" },
  { name: "Transportation", value: 450, color: "#FFBB28" },
  { name: "Utilities", value: 350, color: "#FF8042" },
  { name: "Entertainment", value: 300, color: "#8884d8" },
  { name: "Other", value: 530, color: "#82ca9d" },
];

interface ExpenseBreakdownChartProps {
  currency: string;
}

export const ExpenseBreakdownChart: React.FC<ExpenseBreakdownChartProps> = ({ currency }) => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          labelLine={false}
          outerRadius={100}
          fill="#8884d8"
          dataKey="value"
          label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip 
          formatter={(value: number) => [formatCurrency(value, currency), "Amount"]}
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
