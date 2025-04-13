
import React from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { GoalType } from "@/types/goals";
import { formatCurrency } from "@/utils/currencyUtils";

interface GoalImpactChartProps {
  baselineFIRE: number;
  goals: GoalType[];
  currency: string;
}

export const GoalImpactChart: React.FC<GoalImpactChartProps> = ({ baselineFIRE, goals, currency }) => {
  // Prepare data for chart
  const prepareChartData = () => {
    // Start with baseline FIRE
    const data = [
      {
        name: "Baseline",
        FIRE: baselineFIRE,
        goalContributions: 0
      }
    ];
    
    // Accumulated monthly contributions from all goals
    const totalMonthlyContributions = goals.reduce(
      (sum, goal) => sum + goal.monthlyContribution, 
      0
    );
    
    // Annual additional expenses from goals
    const annualAdditionalExpenses = totalMonthlyContributions * 12;
    
    // Calculate 25x of annual expenses (4% withdrawal rate)
    const additionalFIRE = annualAdditionalExpenses * 25;
    
    // Add the impact data point
    data.push({
      name: "With Goals",
      FIRE: baselineFIRE,
      goalContributions: additionalFIRE
    });
    
    return data;
  };

  const data = prepareChartData();

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart
        data={data}
        margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
      >
        <CartesianGrid strokeDasharray="3 3" opacity={0.4} />
        <XAxis dataKey="name" />
        <YAxis 
          tickFormatter={(value) => formatCurrency(value, currency, { notation: 'compact', maximumFractionDigits: 1 })}
        />
        <Tooltip 
          formatter={(value) => [formatCurrency(Number(value), currency), "Amount"]}
          contentStyle={{
            backgroundColor: "hsl(var(--card))",
            borderColor: "hsl(var(--border))",
            borderRadius: "var(--radius)",
          }}
        />
        <Legend />
        <Bar 
          dataKey="FIRE" 
          name="Base FIRE Number" 
          stackId="a" 
          fill="hsl(var(--primary))" 
          radius={[4, 4, 0, 0]}
        />
        <Bar 
          dataKey="goalContributions" 
          name="Goal Contributions" 
          stackId="a" 
          fill="hsl(var(--destructive))" 
          radius={[4, 4, 0, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  );
};
