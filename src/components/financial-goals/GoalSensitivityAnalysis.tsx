
import React, { useState } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { GoalType } from "@/types/goals";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { formatCurrency } from "@/utils/currencyUtils";
import { useFinancialSettings } from "@/context/FinancialSettingsContext";

interface GoalSensitivityAnalysisProps {
  goal: GoalType;
  currency?: string;
}

export const GoalSensitivityAnalysis: React.FC<GoalSensitivityAnalysisProps> = ({ 
  goal, 
  currency: propCurrency 
}) => {
  const { settings } = useFinancialSettings();
  const currency = propCurrency || settings.currency;
  
  // State for sensitivity variables
  const [returnRate, setReturnRate] = useState(goal.expectedReturn);
  const [monthlyContribution, setMonthlyContribution] = useState(goal.monthlyContribution);
  const [inflationRate, setInflationRate] = useState(goal.inflationRate || 3);
  
  // Function to calculate future value with monthly contributions
  const calculateFutureValue = (
    principal: number, 
    monthlyContribution: number, 
    annualRate: number, 
    years: number,
    inflationRate: number = 0
  ) => {
    const monthlyRate = annualRate / 12 / 100;
    const inflationMonthlyRate = inflationRate / 12 / 100;
    const months = years * 12;
    
    let futureValue = principal;
    for (let i = 0; i < months; i++) {
      // Adjust monthly contribution for inflation if needed
      const adjustedContribution = inflationRate > 0 
        ? monthlyContribution * Math.pow(1 + inflationMonthlyRate, i) 
        : monthlyContribution;
        
      futureValue = futureValue * (1 + monthlyRate) + adjustedContribution;
    }
    
    return futureValue;
  };

  // Calculate years between now and target date
  const yearsToTarget = (goal.targetDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24 * 365.25);
  const yearsToTargetCeil = Math.ceil(yearsToTarget);
  
  // Generate data for chart with various return rates
  const generateSensitivityData = () => {
    const data = [];
    
    // Generate data points for each year
    for (let year = 0; year <= yearsToTargetCeil; year++) {
      const dataPoint: Record<string, any> = {
        year: year,
        baseline: calculateFutureValue(goal.currentAmount, monthlyContribution, returnRate, year),
        withInflation: calculateFutureValue(goal.currentAmount, monthlyContribution, returnRate - inflationRate, year),
      };
      
      // Add different return rate scenarios
      const lowerRate = Math.max(1, returnRate - 3);
      const higherRate = returnRate + 3;
      
      dataPoint.lowerReturn = calculateFutureValue(goal.currentAmount, monthlyContribution, lowerRate, year);
      dataPoint.higherReturn = calculateFutureValue(goal.currentAmount, monthlyContribution, higherRate, year);
      
      // Add target line
      dataPoint.targetAmount = goal.targetAmount;
      
      data.push(dataPoint);
    }
    
    return data;
  };
  
  const sensitivityData = generateSensitivityData();
  
  // Calculate the year when target is reached
  const getYearWhenTargetReached = (data: any[]) => {
    for (let i = 0; i < data.length; i++) {
      if (data[i].baseline >= goal.targetAmount) {
        return data[i].year;
      }
    }
    return "beyond timeframe";
  };
  
  const targetReachedYear = getYearWhenTargetReached(sensitivityData);

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <div>
          <div className="flex justify-between items-center mb-2">
            <Label>Return Rate: {returnRate}%</Label>
          </div>
          <Slider 
            defaultValue={[returnRate]} 
            min={0} 
            max={20} 
            step={0.5} 
            onValueChange={(value) => setReturnRate(value[0])}
          />
        </div>
        
        <div>
          <div className="flex justify-between items-center mb-2">
            <Label>Monthly Contribution: {formatCurrency(monthlyContribution, currency)}</Label>
          </div>
          <Slider 
            defaultValue={[monthlyContribution]} 
            min={0} 
            max={goal.monthlyContribution * 2} 
            step={50} 
            onValueChange={(value) => setMonthlyContribution(value[0])}
          />
        </div>
        
        <div>
          <div className="flex justify-between items-center mb-2">
            <Label>Inflation Rate: {inflationRate}%</Label>
          </div>
          <Slider 
            defaultValue={[inflationRate]} 
            min={0} 
            max={10} 
            step={0.5} 
            onValueChange={(value) => setInflationRate(value[0])}
          />
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <div className="border rounded-lg p-3">
          <h3 className="text-sm text-muted-foreground mb-1">With Current Settings</h3>
          <p className="text-lg font-bold">Goal reached in {targetReachedYear} years</p>
        </div>
        
        <div className="border rounded-lg p-3">
          <h3 className="text-sm text-muted-foreground mb-1">With Lower Returns ({Math.max(1, returnRate - 3)}%)</h3>
          <p className="text-lg font-bold">
            {sensitivityData[sensitivityData.length - 1].lowerReturn >= goal.targetAmount 
              ? `Goal reached in ${getYearWhenTargetReached(sensitivityData.map(d => ({...d, baseline: d.lowerReturn})))} years` 
              : "Goal not reached in timeframe"}
          </p>
        </div>
        
        <div className="border rounded-lg p-3">
          <h3 className="text-sm text-muted-foreground mb-1">With Higher Returns ({returnRate + 3}%)</h3>
          <p className="text-lg font-bold">
            Goal reached in {getYearWhenTargetReached(sensitivityData.map(d => ({...d, baseline: d.higherReturn})))} years
          </p>
        </div>
      </div>
      
      <div className="h-[250px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={sensitivityData}
            margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="year" label={{ value: 'Years', position: 'insideBottomRight', offset: -10 }} />
            <YAxis tickFormatter={(value) => formatCurrency(value, currency, { notation: 'compact' })} />
            <Tooltip formatter={(value: any) => [formatCurrency(Math.round(value), currency), "Value"]} />
            <Legend />
            <Line type="monotone" dataKey="baseline" name={`${returnRate}% Return`} stroke="hsl(var(--primary))" activeDot={{ r: 8 }} />
            <Line type="monotone" dataKey="withInflation" name="Inflation Adjusted" stroke="hsl(var(--destructive))" />
            <Line type="monotone" dataKey="lowerReturn" name={`${Math.max(1, returnRate - 3)}% Return`} stroke="hsl(var(--muted-foreground))" strokeDasharray="5 5" />
            <Line type="monotone" dataKey="higherReturn" name={`${returnRate + 3}% Return`} stroke="hsl(var(--success))" strokeDasharray="5 5" />
            <Line type="monotone" dataKey="targetAmount" name="Target Amount" stroke="hsl(var(--secondary))" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
      
      <div className="text-sm text-muted-foreground pt-2">
        <p>The chart above shows different scenarios for achieving your {goal.name} goal:</p>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li>Baseline shows progress with current {returnRate}% expected returns</li>
          <li>The inflation-adjusted line shows real purchasing power growth</li>
          <li>The dotted lines show what happens if returns are higher or lower than expected</li>
          <li>Adjust the sliders to see how different variables affect your goal timeline</li>
        </ul>
      </div>
    </div>
  );
};
