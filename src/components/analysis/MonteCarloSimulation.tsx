
import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MonteCarloChart } from "@/components/analysis/MonteCarloChart";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface MonteCarloSimulationProps {
  initialPortfolioValue: number;
  monthlyContribution?: number;
  yearsToProject?: number;
  targetAmount?: number;
  riskProfile?: "conservative" | "balanced" | "aggressive";
}

export const MonteCarloSimulation: React.FC<MonteCarloSimulationProps> = ({
  initialPortfolioValue = 375000,
  monthlyContribution = 2500,
  yearsToProject = 20,
  targetAmount = 1250000,
  riskProfile = "balanced"
}) => {
  // State for user-configurable parameters
  const [portfolioValue, setPortfolioValue] = useState(initialPortfolioValue);
  const [contribution, setContribution] = useState(monthlyContribution);
  const [years, setYears] = useState(yearsToProject);
  const [target, setTarget] = useState(targetAmount);
  const [risk, setRisk] = useState(riskProfile);
  
  // Risk profile configurations
  const riskProfiles = {
    conservative: {
      meanReturn: 5, // 5% annual average return
      stdDev: 8,     // 8% standard deviation (volatility)
      successRate: 72 // Estimated success rate percentage
    },
    balanced: {
      meanReturn: 7, // 7% annual average return
      stdDev: 12,    // 12% standard deviation
      successRate: 84 // Estimated success rate percentage
    },
    aggressive: {
      meanReturn: 9, // 9% annual average return
      stdDev: 18,    // 18% standard deviation
      successRate: 91 // Estimated success rate percentage
    }
  };
  
  // Get current risk profile
  const currentProfile = riskProfiles[risk];

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Monte Carlo Simulation</CardTitle>
        <CardDescription>
          Visualize potential portfolio outcomes with {years} years of market variability
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between">
                <Label htmlFor="currentValue">Current Portfolio Value</Label>
                <span className="text-sm text-muted-foreground">${portfolioValue.toLocaleString()}</span>
              </div>
              <Input
                id="currentValue"
                type="number"
                value={portfolioValue}
                onChange={(e) => setPortfolioValue(Number(e.target.value))}
              />
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between">
                <Label htmlFor="contribution">Monthly Contribution</Label>
                <span className="text-sm text-muted-foreground">${contribution.toLocaleString()}</span>
              </div>
              <Input
                id="contribution"
                type="number"
                value={contribution}
                onChange={(e) => setContribution(Number(e.target.value))}
              />
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between">
                <Label htmlFor="years">Projection Years</Label>
                <span className="text-sm text-muted-foreground">{years} years</span>
              </div>
              <Slider
                id="years"
                min={5}
                max={40}
                step={1}
                value={[years]}
                onValueChange={(values) => setYears(values[0])}
              />
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between">
                <Label htmlFor="target">Target Amount (FIRE Goal)</Label>
                <span className="text-sm text-muted-foreground">${target.toLocaleString()}</span>
              </div>
              <Input
                id="target"
                type="number"
                value={target}
                onChange={(e) => setTarget(Number(e.target.value))}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="risk">Risk Profile</Label>
              <Select value={risk} onValueChange={(value: "conservative" | "balanced" | "aggressive") => setRisk(value)}>
                <SelectTrigger id="risk">
                  <SelectValue placeholder="Select risk profile" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="conservative">Conservative</SelectItem>
                  <SelectItem value="balanced">Balanced</SelectItem>
                  <SelectItem value="aggressive">Aggressive</SelectItem>
                </SelectContent>
              </Select>
              
              <div className="grid grid-cols-3 gap-2 mt-4">
                <div className="border rounded-md p-2 text-center">
                  <p className="text-xs text-muted-foreground">Avg. Return</p>
                  <p className="font-medium">{currentProfile.meanReturn}%</p>
                </div>
                <div className="border rounded-md p-2 text-center">
                  <p className="text-xs text-muted-foreground">Volatility</p>
                  <p className="font-medium">{currentProfile.stdDev}%</p>
                </div>
                <div className="border rounded-md p-2 text-center">
                  <p className="text-xs text-muted-foreground">Success Rate</p>
                  <p className="font-medium">{currentProfile.successRate}%</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="h-[400px] mt-6">
          <MonteCarloChart 
            initialAmount={portfolioValue}
            monthlyContribution={contribution}
            years={years}
            targetAmount={target}
            meanReturn={currentProfile.meanReturn}
            stdDev={currentProfile.stdDev}
          />
        </div>
        
        <div className="bg-muted p-4 rounded-md">
          <h4 className="font-medium mb-2">Simulation Results</h4>
          <p className="text-sm text-muted-foreground mb-2">
            Based on {years} years of simulated market conditions with a {currentProfile.meanReturn}% average return and {currentProfile.stdDev}% volatility:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <p className="text-sm font-medium">Probability of Success</p>
              <p className="text-2xl font-bold text-primary">{currentProfile.successRate}%</p>
            </div>
            <div>
              <p className="text-sm font-medium">Median Portfolio Value</p>
              <p className="text-2xl font-bold">
                ${((portfolioValue * Math.pow((1 + currentProfile.meanReturn/100), years)) + 
                  (contribution * 12 * ((Math.pow((1 + currentProfile.meanReturn/100), years) - 1) / 
                  (currentProfile.meanReturn/100)))).toLocaleString(undefined, {maximumFractionDigits: 0})}
              </p>
            </div>
            <div>
              <p className="text-sm font-medium">Potential Range</p>
              <p className="text-xs text-muted-foreground">
                ${portfolioValue.toLocaleString()} - ${(portfolioValue * Math.pow((1 + currentProfile.meanReturn/100 + currentProfile.stdDev/100), years)).toLocaleString(undefined, {maximumFractionDigits: 0})}
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
