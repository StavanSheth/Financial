
import React from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Label } from "recharts";

export const Rule72Chart: React.FC = () => {
  const calculateDoublingTime = (rate: number) => {
    return 72 / rate;
  };
  
  const generateDoublingData = () => {
    const rates = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
    
    return rates.map(rate => ({
      rate: `${rate}%`,
      years: calculateDoublingTime(rate),
      rateValue: rate
    }));
  };

  const data = generateDoublingData();

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart
        data={data}
        margin={{ top: 20, right: 30, left: 20, bottom: 40 }}
      >
        <CartesianGrid strokeDasharray="3 3" opacity={0.4} />
        <XAxis 
          dataKey="rate"
          label={{ 
            value: "Investment Return Rate", 
            position: "insideBottom", 
            offset: -10,
            fill: "hsl(var(--foreground))" 
          }} 
        />
        <YAxis 
          label={{ 
            value: "Years to Double", 
            angle: -90, 
            position: "insideLeft",
            fill: "hsl(var(--foreground))" 
          }}
        />
        <Tooltip 
          formatter={(value) => {
            if (typeof value === 'number') {
              return [`${value.toFixed(1)} years`, "Years to Double"];
            }
            return [value, "Years to Double"];
          }}
          contentStyle={{
            backgroundColor: "hsl(var(--card))",
            borderColor: "hsl(var(--border))",
            borderRadius: "var(--radius)",
          }}
        />
        <Bar 
          dataKey="years" 
          fill="hsl(var(--primary))"
          radius={[4, 4, 0, 0]}
          label={{ 
            position: 'top', 
            formatter: (value: number) => value.toFixed(1),
            fill: "hsl(var(--foreground))",
            fontSize: 12
          }}
        />
      </BarChart>
    </ResponsiveContainer>
  );
};
