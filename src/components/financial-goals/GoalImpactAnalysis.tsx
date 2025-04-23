
import React from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from "recharts";
import { GoalType, FireImpactType } from "@/types/goals";
import { formatCurrency } from "@/utils/currencyUtils";

interface GoalImpactAnalysisProps {
  fireImpact: FireImpactType;
  goals: GoalType[];
  baselineExpenses: number;
  currency: string;
}

export const GoalImpactAnalysis: React.FC<GoalImpactAnalysisProps> = ({ 
  fireImpact, 
  goals,
  baselineExpenses,
  currency
}) => {
  // Prepare data for FIRE impact chart
  const prepareFireImpactData = () => {
    const fireData = [
      {
        name: "Baseline FIRE",
        value: fireImpact.baseline,
        type: "baseline"
      },
      {
        name: "Adjusted FIRE",
        value: fireImpact.adjusted,
        type: "adjusted"
      }
    ];
    
    return fireData;
  };
  
  // Prepare data for monthly expense impact
  const prepareMonthlyImpactData = () => {
    const baselineMonthly = baselineExpenses / 12;
    
    // Create data for monthly expenses including goals
    return [
      {
        name: "Current",
        baseline: baselineMonthly,
        goals: goals.reduce((sum, goal) => sum + goal.monthlyContribution, 0),
      }
    ];
  };
  
  const fireData = prepareFireImpactData();
  const monthlyData = prepareMonthlyImpactData();

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="border rounded-lg p-4">
          <h3 className="text-sm text-muted-foreground mb-1">Baseline FIRE Number</h3>
          <p className="text-2xl font-bold">{formatCurrency(fireImpact.baseline, currency)}</p>
          <p className="text-xs text-muted-foreground mt-1">
            Based on annual expenses of {formatCurrency(baselineExpenses, currency)}
          </p>
        </div>
        
        <div className="border rounded-lg p-4">
          <h3 className="text-sm text-muted-foreground mb-1">Adjusted FIRE Number</h3>
          <p className="text-2xl font-bold">{formatCurrency(fireImpact.adjusted, currency)}</p>
          <p className="text-xs text-muted-foreground mt-1">
            +{fireImpact.percentageIncrease.toFixed(1)}% increase due to financial goals
          </p>
          {fireImpact.delayYears && fireImpact.delayYears > 0 && (
            <p className="text-xs text-destructive mt-1">
              Estimated delay: ~{fireImpact.delayYears.toFixed(1)} years to FIRE
            </p>
          )}
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {/* FIRE Impact Chart */}
        <div className="h-[300px]">
          <h3 className="text-sm font-medium mb-2">FIRE Number Impact</h3>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={fireData}
              margin={{ top: 20, right: 30, left: 30, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis 
                tickFormatter={(value) => formatCurrency(value, currency, { notation: 'compact' })} 
              />
              <Tooltip formatter={(value: number) => [formatCurrency(value, currency), "Amount"]} />
              <Legend />
              <Bar dataKey="value" name="FIRE Amount">
                {fireData.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`}
                    fill={entry.type === "baseline" ? "hsl(var(--primary))" : "hsl(var(--destructive))"}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        
        {/* Monthly Expenses Chart */}
        <div className="h-[300px]">
          <h3 className="text-sm font-medium mb-2">Monthly Expenses Breakdown</h3>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={monthlyData}
              margin={{ top: 20, right: 30, left: 30, bottom: 5 }}
              stackOffset="expand"
              layout="vertical"
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" tickFormatter={(value) => formatCurrency(value, currency)} />
              <YAxis type="category" dataKey="name" />
              <Tooltip formatter={(value: number) => [formatCurrency(value, currency), "Amount"]} />
              <Legend />
              <Bar dataKey="baseline" name="Regular Expenses" stackId="a" fill="hsl(var(--muted))" />
              <Bar dataKey="goals" name="Goal Contributions" stackId="a" fill="hsl(var(--primary))" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      
      <div className="border-t pt-4 mt-4">
        <h3 className="text-sm font-medium mb-2">Goal-Specific FIRE Impact</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {goals.map((goal) => {
            const monthlyImpact = goal.monthlyContribution;
            const annualImpact = monthlyImpact * 12;
            const fireImpactValue = annualImpact * 25;
            const percentageOfTotal = ((fireImpactValue / fireImpact.adjusted) * 100).toFixed(1);
            
            return (
              <div key={goal.id} className="border rounded-lg p-3">
                <div className="flex justify-between items-start">
                  <h4 className="font-medium">{goal.name}</h4>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    goal.priority === "high" ? "bg-destructive/10 text-destructive" :
                    goal.priority === "medium" ? "bg-amber-500/10 text-amber-500" :
                    "bg-green-500/10 text-green-500"
                  }`}>
                    {goal.priority.charAt(0).toUpperCase() + goal.priority.slice(1)}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mt-1">
                  Monthly: {formatCurrency(monthlyImpact, currency)}
                </p>
                <p className="text-sm mt-1">
                  FIRE Impact: <span className="font-medium">{formatCurrency(fireImpactValue, currency)}</span>
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
