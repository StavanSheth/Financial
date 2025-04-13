
import React from "react";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { GoalType } from "@/types/goals";
import { formatCurrency } from "@/utils/currencyUtils";

interface GoalBreakdownChartProps {
  goals: GoalType[];
  currency: string;
}

// Define a type for our chart data to help TypeScript understand the structure
interface ChartDataItem {
  name: string;
  value: number;
  percentage: string;
}

export const GoalBreakdownChart: React.FC<GoalBreakdownChartProps> = ({ goals, currency }) => {
  // Prepare data for chart
  const prepareChartData = (): ChartDataItem[] => {
    // Calculate total monthly contributions
    const totalMonthlyContribution = goals.reduce(
      (sum, goal) => sum + goal.monthlyContribution, 
      0
    );
    
    // Create data array with percentage calculations
    return goals.map(goal => ({
      name: goal.name,
      value: goal.monthlyContribution,
      percentage: totalMonthlyContribution > 0 
        ? ((goal.monthlyContribution / totalMonthlyContribution) * 100).toFixed(1) 
        : "0",
    }));
  };

  // Color palette for the pie chart
  const COLORS = [
    "hsl(var(--primary))",
    "hsl(var(--destructive))",
    "hsl(var(--warning))",
    "hsl(var(--success))",
    "hsl(var(--info))",
    "hsl(var(--accent))",
    "hsl(var(--foreground))"
  ];

  const data = prepareChartData();

  // Custom tooltip
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-card p-3 border shadow-sm rounded-md">
          <p className="font-medium">{`${payload[0].name}`}</p>
          <p className="text-muted-foreground">{`Monthly: ${formatCurrency(payload[0].value, currency)}`}</p>
          <p className="text-primary">{`${payload[0].payload.percentage}% of total`}</p>
        </div>
      );
    }
    return null;
  };

  // Custom formatter for the legend
  const renderLegendText = (value: string, entry: any) => {
    // Make sure entry.payload exists and has the percentage property
    const percentage = entry && entry.payload ? entry.payload.percentage : '0';
    return `${value} (${percentage}%)`;
  };

  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          labelLine={false}
          outerRadius={120}
          fill="#8884d8"
          dataKey="value"
          label={(entry) => `${entry.name}: ${formatCurrency(entry.value, currency)}`}
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip content={<CustomTooltip />} />
        <Legend formatter={renderLegendText} />
      </PieChart>
    </ResponsiveContainer>
  );
};
