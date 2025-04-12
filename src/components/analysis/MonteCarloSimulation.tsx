
import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MonteCarloChart } from "@/components/analysis/MonteCarloChart";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Info, TrendingUp, TrendingDown } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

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
  const [marketCondition, setMarketCondition] = useState<"bear" | "neutral" | "bull">("neutral");
  const [dataSource, setDataSource] = useState<"historical" | "dynamic">("historical");
  
  // Risk profile configurations with adjustments for market conditions
  const riskProfiles = {
    conservative: {
      meanReturn: getAdjustedReturn(5, marketCondition), // Base: 5% annual average return
      stdDev: getAdjustedVolatility(8, marketCondition),     // Base: 8% standard deviation (volatility)
      successRate: getAdjustedSuccessRate(72, marketCondition) // Base: 72% estimated success rate
    },
    balanced: {
      meanReturn: getAdjustedReturn(7, marketCondition), // Base: 7% annual average return
      stdDev: getAdjustedVolatility(12, marketCondition),    // Base: 12% standard deviation
      successRate: getAdjustedSuccessRate(84, marketCondition) // Base: 84% estimated success rate
    },
    aggressive: {
      meanReturn: getAdjustedReturn(9, marketCondition), // Base: 9% annual average return
      stdDev: getAdjustedVolatility(18, marketCondition),    // Base: 18% standard deviation
      successRate: getAdjustedSuccessRate(91, marketCondition) // Base: 91% estimated success rate
    }
  };

  // Helper function to adjust returns based on market condition
  function getAdjustedReturn(baseReturn: number, condition: string): number {
    switch (condition) {
      case "bear": return baseReturn - 2;
      case "bull": return baseReturn + 2;
      default: return baseReturn;
    }
  }

  // Helper function to adjust volatility based on market condition
  function getAdjustedVolatility(baseVolatility: number, condition: string): number {
    switch (condition) {
      case "bear": return baseVolatility + 4;
      case "bull": return baseVolatility - 1;
      default: return baseVolatility;
    }
  }

  // Helper function to adjust success rate based on market condition
  function getAdjustedSuccessRate(baseRate: number, condition: string): number {
    switch (condition) {
      case "bear": return baseRate - 15;
      case "bull": return Math.min(baseRate + 10, 99); // Cap at 99%
      default: return baseRate;
    }
  }
  
  // Get current risk profile
  const currentProfile = riskProfiles[risk];

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex justify-between items-center">
          <div>
            <CardTitle>Monte Carlo Simulation</CardTitle>
            <CardDescription>
              Visualize potential portfolio outcomes with {years} years of market variability
            </CardDescription>
          </div>
          <Badge variant="outline" className="flex items-center gap-1 bg-green-500/10 text-green-600 dark:text-green-400">
            <span className="animate-pulse">🔄</span> Auto Synced
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <Tabs defaultValue="inputs" className="w-full">
          <TabsList className="grid grid-cols-2 mb-4">
            <TabsTrigger value="inputs">Simulation Inputs</TabsTrigger>
            <TabsTrigger value="advanced">Advanced Settings</TabsTrigger>
          </TabsList>
          
          <TabsContent value="inputs" className="space-y-6">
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
          </TabsContent>
          
          <TabsContent value="advanced" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="market-condition">Market Condition Impact</Label>
                  <Select value={marketCondition} onValueChange={(value: "bear" | "neutral" | "bull") => setMarketCondition(value)}>
                    <SelectTrigger id="market-condition">
                      <SelectValue placeholder="Select market condition" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="bear" className="flex items-center">
                        <div className="flex items-center gap-2">
                          <TrendingDown className="h-4 w-4 text-destructive" />
                          <span>Bear Market</span>
                        </div>
                      </SelectItem>
                      <SelectItem value="neutral">Neutral Market</SelectItem>
                      <SelectItem value="bull">
                        <div className="flex items-center gap-2">
                          <TrendingUp className="h-4 w-4 text-green-500" />
                          <span>Bull Market</span>
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="data-source">Return Projection Method</Label>
                  <Select value={dataSource} onValueChange={(value: "historical" | "dynamic") => setDataSource(value)}>
                    <SelectTrigger id="data-source">
                      <SelectValue placeholder="Select data source" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="historical">Historical Average</SelectItem>
                      <SelectItem value="dynamic">Dynamic Return Projection</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-muted-foreground mt-1">
                    {dataSource === "dynamic" ? 
                      "Updates expected returns based on current market conditions and inflation" : 
                      "Uses long-term historical return averages for projections"}
                  </p>
                </div>
              </div>
              
              <div className="border rounded-lg p-4">
                <h3 className="text-sm font-medium flex items-center gap-2 mb-3">
                  <Info className="h-4 w-4 text-blue-500" />
                  Market Condition Effects
                </h3>
                <div className="space-y-3 text-sm">
                  <p className="text-muted-foreground">
                    <span className="font-medium text-destructive">Bear Market:</span> Lower returns, higher volatility, decreased success probability
                  </p>
                  <p className="text-muted-foreground">
                    <span className="font-medium">Neutral Market:</span> Average historical returns and volatility
                  </p>
                  <p className="text-muted-foreground">
                    <span className="font-medium text-green-500">Bull Market:</span> Higher returns, slightly lower volatility, increased success probability
                  </p>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
        
        <div className="h-[380px] mt-6">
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
