
import React from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine } from "recharts";
import { GoalType } from "@/types/goals";
import { differenceInMonths, addMonths, format } from "date-fns";
import { formatCurrency } from "@/utils/currencyUtils";

interface GoalTimelineChartProps {
  goal: GoalType;
  showAllGoals?: boolean;
  goals?: GoalType[];
  currency?: string;
}

export const GoalTimelineChart: React.FC<GoalTimelineChartProps> = ({ 
  goal, 
  showAllGoals = false, 
  goals = [],
  currency = "USD"
}) => {
  // Prepare data for chart
  const prepareChartData = (selectedGoal: GoalType) => {
    const today = new Date();
    const monthsToGoal = differenceInMonths(selectedGoal.targetDate, today);
    
    // If more than 10 years, limit to 10 years
    const monthsToSimulate = Math.min(monthsToGoal, 120);
    
    const data = [];
    
    // Generate simulation data month by month
    for (let i = 0; i <= monthsToSimulate; i++) {
      const currentDate = addMonths(today, i);
      const formattedDate = format(currentDate, "MMM yyyy");
      
      // Initial amount plus monthly contributions plus compounded returns
      const monthlyRate = selectedGoal.expectedReturn / 100 / 12;
      let amount = selectedGoal.currentAmount;
      
      // Compound growth with monthly contributions
      for (let j = 0; j < i; j++) {
        amount = amount * (1 + monthlyRate) + selectedGoal.monthlyContribution;
      }
      
      const dataPoint = {
        date: formattedDate,
        month: i,
        [selectedGoal.name]: Math.min(amount, selectedGoal.targetAmount),
      };
      
      // If showing all goals, calculate for each goal
      if (showAllGoals && goals) {
        goals.forEach((g) => {
          if (g.id !== selectedGoal.id) {
            const gMonthlyRate = g.expectedReturn / 100 / 12;
            let gAmount = g.currentAmount;
            
            for (let j = 0; j < i; j++) {
              gAmount = gAmount * (1 + gMonthlyRate) + g.monthlyContribution;
            }
            
            dataPoint[g.name] = Math.min(gAmount, g.targetAmount);
          }
        });
      }
      
      data.push(dataPoint);
    }
    
    return data;
  };

  // Generate a unique color for each goal
  const getLineColor = (index: number) => {
    const colors = [
      "hsl(var(--primary))", 
      "hsl(var(--destructive))", 
      "hsl(var(--warning))", 
      "hsl(var(--success))", 
      "hsl(var(--info))",
      "hsl(var(--popover-foreground))"
    ];
    return colors[index % colors.length];
  };

  const data = prepareChartData(goal);

  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart
        data={data}
        margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
      >
        <CartesianGrid strokeDasharray="3 3" opacity={0.4} />
        <XAxis 
          dataKey="date" 
          interval={Math.floor(data.length / 6) > 0 ? Math.floor(data.length / 6) : 0}
        />
        <YAxis 
          tickFormatter={(value) => formatCurrency(value, currency, { notation: 'compact' })}
        />
        <Tooltip 
          formatter={(value: number) => [formatCurrency(value, currency), "Amount"]}
          contentStyle={{
            backgroundColor: "hsl(var(--card))",
            borderColor: "hsl(var(--border))",
            borderRadius: "var(--radius)",
          }}
        />
        <Legend />
        
        {showAllGoals && goals ? (
          // Show lines for all goals
          goals.map((g, index) => (
            <Line
              key={g.id}
              type="monotone"
              dataKey={g.name}
              stroke={getLineColor(index)}
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 6 }}
            />
          ))
        ) : (
          // Show single goal line
          <Line
            type="monotone"
            dataKey={goal.name}
            stroke="hsl(var(--primary))"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 6 }}
          />
        )}
        
        {/* Add reference lines for target amounts */}
        {showAllGoals && goals ? (
          goals.map((g, index) => (
            <ReferenceLine 
              key={`target-${g.id}`}
              y={g.targetAmount} 
              stroke={getLineColor(index)}
              strokeDasharray="3 3"
              label={{ 
                value: `${g.name} Target`, 
                fill: getLineColor(index), 
                fontSize: 12, 
                position: "insideTopRight" 
              }}
            />
          ))
        ) : (
          <ReferenceLine 
            y={goal.targetAmount} 
            stroke="hsl(var(--destructive))"
            strokeDasharray="3 3"
            label={{ 
              value: "Target Amount", 
              fill: "hsl(var(--destructive))", 
              fontSize: 12, 
              position: "insideTopRight" 
            }}
          />
        )}
      </LineChart>
    </ResponsiveContainer>
  );
};
