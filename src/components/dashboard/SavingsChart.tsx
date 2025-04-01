
import React from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

// Sample data - would come from user's actual data in a real app
const data = [
  { month: "Jan", savings: 2400, expenses: 1800 },
  { month: "Feb", savings: 2000, expenses: 1900 },
  { month: "Mar", savings: 2800, expenses: 2000 },
  { month: "Apr", savings: 2700, expenses: 1700 },
  { month: "May", savings: 3000, expenses: 1800 },
  { month: "Jun", savings: 3100, expenses: 1900 },
  { month: "Jul", savings: 2900, expenses: 2000 },
  { month: "Aug", savings: 3300, expenses: 1850 },
  { month: "Sep", savings: 3200, expenses: 1700 },
  { month: "Oct", savings: 3400, expenses: 1600 },
  { month: "Nov", savings: 3100, expenses: 1900 },
  { month: "Dec", savings: 3500, expenses: 2100 },
];

export const SavingsChart: React.FC = () => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart
        data={data}
        margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
      >
        <CartesianGrid strokeDasharray="3 3" opacity={0.4} />
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip
          contentStyle={{
            backgroundColor: "hsl(var(--card))",
            borderColor: "hsl(var(--border))",
            borderRadius: "var(--radius)",
          }}
          formatter={(value) => [`$${value}`, undefined]}
        />
        <Legend />
        <Bar dataKey="savings" name="Savings" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
        <Bar dataKey="expenses" name="Expenses" fill="hsl(var(--secondary))" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
};
