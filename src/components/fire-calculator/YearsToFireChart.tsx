
import React, { useMemo } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ReferenceLine, ResponsiveContainer } from "recharts";
import { formatCurrency } from "@/utils/currencyUtils";

interface YearsToFireChartProps {
  currentSavings: number;
  annualSavings: number;
  fireNumber: number;
  returnRate: number;
  yearsToFire: number;
  currencyCode?: string;
}

export const YearsToFireChart: React.FC<YearsToFireChartProps> = ({
  currentSavings,
  annualSavings,
  fireNumber,
  returnRate,
  yearsToFire,
  currencyCode = "USD"
}) => {
  const generateProjectionData = useMemo(() => {
    const data = [];
    let savings = currentSavings;
    const r = returnRate / 100;
    let maxYears = Math.min(Math.ceil(yearsToFire) + 5, 50); // Show up to 5 years past FIRE or max 50 years
    
    if (yearsToFire === Infinity || yearsToFire > 50) {
      maxYears = 50; // Cap at 50 years for visualization
    }
    
    // Start with current year
    data.push({
      year: 0,
      savings: savings,
      fireTarget: fireNumber
    });
    
    // Project for each year
    for (let year = 1; year <= maxYears; year++) {
      // Calculate compound growth plus new contributions
      savings = savings * (1 + r) + annualSavings;
      
      data.push({
        year: year,
        savings: Math.round(savings),
        fireTarget: fireNumber
      });
      
      // If we've reached more than 2x the FIRE number, we can stop
      if (savings > fireNumber * 2) {
        break;
      }
    }
    
    return data;
  }, [currentSavings, annualSavings, fireNumber, returnRate, yearsToFire]);

  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart
        data={generateProjectionData}
        margin={{ top: 20, right: 30, left: 30, bottom: 10 }}
      >
        <CartesianGrid strokeDasharray="3 3" opacity={0.4} />
        <XAxis 
          dataKey="year" 
          label={{ 
            value: "Years from Now", 
            position: "insideBottom", 
            offset: -5,
            fill: "hsl(var(--foreground))"
          }}
        />
        <YAxis 
          label={{ 
            value: `Amount (${currencyCode})`, 
            angle: -90, 
            position: "insideLeft",
            fill: "hsl(var(--foreground))" 
          }}
          tickFormatter={(value) => formatCurrency(value, currencyCode, { notation: 'compact' })}
        />
        <Tooltip 
          formatter={(value) => [formatCurrency(Number(value), currencyCode), undefined]}
          labelFormatter={(value) => `Year ${value}`}
          contentStyle={{
            backgroundColor: "hsl(var(--card))",
            borderColor: "hsl(var(--border))",
            borderRadius: "var(--radius)",
          }}
        />
        <Line 
          type="monotone" 
          dataKey="savings" 
          name="Projected Savings" 
          stroke="hsl(var(--primary))" 
          strokeWidth={3}
          dot={{ r: 2 }}
          activeDot={{ r: 6 }}
        />
        <Line 
          type="monotone" 
          dataKey="fireTarget" 
          name="FIRE Target" 
          stroke="hsl(var(--destructive))" 
          strokeDasharray="5 5"
          strokeWidth={2}
        />
        {yearsToFire !== Infinity && (
          <ReferenceLine 
            x={Math.round(yearsToFire)} 
            stroke="#ff0000" 
            strokeDasharray="3 3"
            label={{ 
              value: `FIRE at ${Math.round(yearsToFire)} years`, 
              position: "top", 
              fill: "hsl(var(--foreground))"
            }} 
          />
        )}
      </LineChart>
    </ResponsiveContainer>
  );
};
