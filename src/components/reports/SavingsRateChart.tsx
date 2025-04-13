
import React from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from "recharts";

// Sample data - would come from user's actual data in a real app
const data = [
  { month: "Jan", rate: 34 },
  { month: "Feb", rate: 35 },
  { month: "Mar", rate: 35 },
  { month: "Apr", rate: 40 },
  { month: "May", rate: 37 },
  { month: "Jun", rate: 34 },
  { month: "Jul", rate: 31 },
  { month: "Aug", rate: 37 },
  { month: "Sep", rate: 38 },
  { month: "Oct", rate: 37 },
  { month: "Nov", rate: 41 },
  { month: "Dec", rate: 38 },
];

interface SavingsRateChartProps {
  currency?: string;
}

export const SavingsRateChart: React.FC<SavingsRateChartProps> = ({ currency }) => {
  // Calculate average savings rate
  const averageRate = data.reduce((sum, item) => sum + item.rate, 0) / data.length;

  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart
        data={data}
        margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
      >
        <CartesianGrid strokeDasharray="3 3" opacity={0.4} />
        <XAxis dataKey="month" />
        <YAxis domain={[0, 50]} tickFormatter={(value) => `${value}%`} />
        <Tooltip 
          formatter={(value) => [`${value}%`, "Savings Rate"]}
          contentStyle={{
            backgroundColor: "hsl(var(--card))",
            borderColor: "hsl(var(--border))",
            borderRadius: "var(--radius)",
          }}
        />
        <ReferenceLine 
          y={averageRate} 
          stroke="hsl(var(--secondary))" 
          strokeDasharray="3 3"
          label={{ 
            value: `Avg: ${averageRate.toFixed(1)}%`, 
            position: 'right',
            fill: "hsl(var(--secondary))"
          }}
        />
        <Line 
          type="monotone" 
          dataKey="rate" 
          name="Savings Rate"
          stroke="hsl(var(--primary))" 
          strokeWidth={3}
          dot={{ r: 4 }}
          activeDot={{ r: 6 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
};
