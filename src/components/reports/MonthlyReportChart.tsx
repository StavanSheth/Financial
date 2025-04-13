
import React from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { formatCurrency } from "@/utils/currencyUtils";

// Sample data - would come from user's actual data in a real app
const data = [
  { month: "Jan", income: 6200, expenses: 4100, savings: 2100 },
  { month: "Feb", income: 6200, expenses: 4000, savings: 2200 },
  { month: "Mar", income: 6500, expenses: 4200, savings: 2300 },
  { month: "Apr", income: 6500, expenses: 3900, savings: 2600 },
  { month: "May", income: 6500, expenses: 4100, savings: 2400 },
  { month: "Jun", income: 6500, expenses: 4300, savings: 2200 },
  { month: "Jul", income: 6500, expenses: 4500, savings: 2000 },
  { month: "Aug", income: 6500, expenses: 4100, savings: 2400 },
  { month: "Sep", income: 6500, expenses: 4000, savings: 2500 },
  { month: "Oct", income: 6500, expenses: 4100, savings: 2400 },
  { month: "Nov", income: 6500, expenses: 3800, savings: 2700 },
  { month: "Dec", income: 6500, expenses: 4030, savings: 2470 },
];

interface MonthlyReportChartProps {
  currency: string;
}

export const MonthlyReportChart: React.FC<MonthlyReportChartProps> = ({ currency }) => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart
        data={data}
        margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
      >
        <CartesianGrid strokeDasharray="3 3" opacity={0.4} />
        <XAxis dataKey="month" />
        <YAxis tickFormatter={(value) => formatCurrency(value, currency, { notation: 'compact' })} />
        <Tooltip 
          formatter={(value: number) => [formatCurrency(value, currency), undefined]}
          contentStyle={{
            backgroundColor: "hsl(var(--card))",
            borderColor: "hsl(var(--border))",
            borderRadius: "var(--radius)",
          }}
        />
        <Legend />
        <Bar dataKey="income" name="Income" fill="#0088FE" radius={[4, 4, 0, 0]} />
        <Bar dataKey="expenses" name="Expenses" fill="#FF8042" radius={[4, 4, 0, 0]} />
        <Bar dataKey="savings" name="Savings" fill="#00C49F" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
};
