
import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectValue, SelectTrigger, SelectContent, SelectItem } from "@/components/ui/select";
import { MonteCarloSimulation } from "@/components/analysis/MonteCarloSimulation";
import { Rule72Chart } from "@/components/analysis/Rule72Chart";
import { SharpeRatioChart } from "@/components/analysis/SharpeRatioChart";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, BarChart2, Info, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

const Analysis = () => {
  const [riskProfile, setRiskProfile] = useState<string>("medium");
  const [marketCondition, setMarketCondition] = useState<"bear" | "neutral" | "bull">("neutral");
  
  // Define risk profile parameters based on selected risk
  const riskProfiles = {
    low: {
      meanReturn: getAdjustedReturn(5, marketCondition),
      stdDev: getAdjustedVolatility(8, marketCondition),
    },
    medium: {
      meanReturn: getAdjustedReturn(7, marketCondition),
      stdDev: getAdjustedVolatility(12, marketCondition),
    },
    high: {
      meanReturn: getAdjustedReturn(9, marketCondition),
      stdDev: getAdjustedVolatility(18, marketCondition),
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
  
  const selectedRiskProfile = riskProfiles[riskProfile as keyof typeof riskProfiles];
  
  return (
    <div className="container mx-auto space-y-8 py-6 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Detailed Analysis</h1>
          <p className="text-muted-foreground mt-1">
            Advanced projections and financial metrics
          </p>
        </div>
        <div className="mt-4 md:mt-0 flex flex-col sm:flex-row items-start sm:items-center gap-3">
          <div className="flex items-center gap-2">
            <Select 
              value={marketCondition} 
              onValueChange={(value: "bear" | "neutral" | "bull") => setMarketCondition(value)}
            >
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Market Condition" />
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
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <Info className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p className="max-w-xs">
                    Market conditions affect expected returns and volatility in the analysis
                  </p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="flex items-center gap-1 bg-green-500/10 text-green-600 dark:text-green-400">
              <span className="animate-pulse">🔄</span> Live Data
            </Badge>
            <Select 
              defaultValue="medium" 
              value={riskProfile} 
              onValueChange={setRiskProfile}
            >
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Risk Tolerance" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Conservative</SelectItem>
                <SelectItem value="medium">Balanced</SelectItem>
                <SelectItem value="high">Aggressive</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>
      
      <Tabs defaultValue="montecarlo" className="space-y-6">
        <TabsList className="grid grid-cols-4 w-full max-w-xl">
          <TabsTrigger value="montecarlo">Monte Carlo</TabsTrigger>
          <TabsTrigger value="rule72">Rule of 72</TabsTrigger>
          <TabsTrigger value="sharpe">Sharpe Ratio</TabsTrigger>
          <TabsTrigger value="technical">Technical</TabsTrigger>
        </TabsList>
        
        <TabsContent value="montecarlo" className="space-y-6">
          <MonteCarloSimulation 
            initialPortfolioValue={250000}
            monthlyContribution={2000}
            yearsToProject={20}
            targetAmount={1000000}
            riskProfile={riskProfile === "low" ? "conservative" : riskProfile === "high" ? "aggressive" : "balanced"}
            marketCondition={marketCondition}
          />
        </TabsContent>
        
        <TabsContent value="rule72">
          <Card>
            <CardHeader>
              <CardTitle>Rule of 72</CardTitle>
              <CardDescription>Years to double investment at different returns</CardDescription>
            </CardHeader>
            <CardContent className="h-80">
              <Rule72Chart />
            </CardContent>
          </Card>
          
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Investment Doubling Time</CardTitle>
              <CardDescription>Based on Rule of 72 formula: Years to double = 72 / Interest Rate</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="border rounded-lg p-4">
                  <h3 className="text-sm text-muted-foreground mb-1">At 4% Return</h3>
                  <p className="text-2xl font-semibold">18 years</p>
                </div>
                
                <div className="border rounded-lg p-4">
                  <h3 className="text-sm text-muted-foreground mb-1">At 6% Return</h3>
                  <p className="text-2xl font-semibold">12 years</p>
                </div>
                
                <div className="border rounded-lg p-4">
                  <h3 className="text-sm text-muted-foreground mb-1">At 8% Return</h3>
                  <p className="text-2xl font-semibold">9 years</p>
                </div>
                
                <div className="border rounded-lg p-4">
                  <h3 className="text-sm text-muted-foreground mb-1">At 10% Return</h3>
                  <p className="text-2xl font-semibold">7.2 years</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="sharpe">
          <Card>
            <CardHeader>
              <CardTitle>Sharpe Ratio Analysis</CardTitle>
              <CardDescription>Risk-adjusted returns for different portfolios</CardDescription>
            </CardHeader>
            <CardContent className="h-80">
              <SharpeRatioChart />
            </CardContent>
          </Card>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg font-medium">Conservative</CardTitle>
                <CardDescription>30% Stocks / 70% Bonds</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">0.6</div>
                <div className="mt-2 space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Return:</span>
                    <span>4%</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Risk:</span>
                    <span>5%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg font-medium">Balanced</CardTitle>
                <CardDescription>60% Stocks / 40% Bonds</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">0.8</div>
                <div className="mt-2 space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Return:</span>
                    <span>6%</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Risk:</span>
                    <span>6.5%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg font-medium">Aggressive</CardTitle>
                <CardDescription>90% Stocks / 10% Bonds</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">1.0</div>
                <div className="mt-2 space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Return:</span>
                    <span>8%</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Risk:</span>
                    <span>9%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="technical" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Technical Analysis</CardTitle>
              <CardDescription>Advanced market indicators and patterns</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Market Indicators</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="border rounded-lg p-3">
                      <p className="text-sm text-muted-foreground">RSI (14)</p>
                      <div className="flex items-end justify-between">
                        <p className="text-xl font-semibold">58.4</p>
                        <Badge variant="outline" className="bg-yellow-500/10 text-yellow-600">Neutral</Badge>
                      </div>
                    </div>
                    <div className="border rounded-lg p-3">
                      <p className="text-sm text-muted-foreground">MACD</p>
                      <div className="flex items-end justify-between">
                        <p className="text-xl font-semibold">+0.24</p>
                        <Badge variant="outline" className="bg-green-500/10 text-green-600">Bullish</Badge>
                      </div>
                    </div>
                    <div className="border rounded-lg p-3">
                      <p className="text-sm text-muted-foreground">Stochastic</p>
                      <div className="flex items-end justify-between">
                        <p className="text-xl font-semibold">82.3</p>
                        <Badge variant="outline" className="bg-red-500/10 text-red-600">Overbought</Badge>
                      </div>
                    </div>
                    <div className="border rounded-lg p-3">
                      <p className="text-sm text-muted-foreground">Bollinger</p>
                      <div className="flex items-end justify-between">
                        <p className="text-xl font-semibold">Upper</p>
                        <Badge variant="outline" className="bg-red-500/10 text-red-600">Resistance</Badge>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Pattern Recognition</h3>
                  <div className="border rounded-lg p-4 space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">Head and Shoulders</span>
                      <Badge variant="outline" className="bg-yellow-500/10 text-yellow-600">Possible</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="font-medium">Double Bottom</span>
                      <Badge variant="outline" className="bg-green-500/10 text-green-600">Confirmed</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="font-medium">Bull Flag</span>
                      <Badge variant="outline" className="bg-green-500/10 text-green-600">Forming</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="font-medium">Death Cross</span>
                      <Badge variant="outline" className="bg-muted/50">Not Present</Badge>
                    </div>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold mb-4">Volume Analysis</h3>
                <div className="h-60 flex items-center justify-center border rounded-lg">
                  <div className="text-center flex flex-col items-center gap-3 text-muted-foreground">
                    <BarChart2 className="h-12 w-12 opacity-40" />
                    <p>Volume chart will appear here</p>
                    <Button variant="outline" size="sm" className="flex items-center gap-2">
                      <ExternalLink className="h-3 w-3" />
                      <span>Connect Data Source</span>
                    </Button>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card>
                  <CardHeader className="py-3">
                    <CardTitle className="text-base">Market Breadth</CardTitle>
                  </CardHeader>
                  <CardContent className="py-2">
                    <div className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span>Advance/Decline Ratio:</span>
                        <span className="font-medium text-green-600">1.8</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>New Highs/Lows:</span>
                        <span className="font-medium text-green-600">242/85</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>McClellan Oscillator:</span>
                        <span className="font-medium">+24.6</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader className="py-3">
                    <CardTitle className="text-base">Sentiment Indicators</CardTitle>
                  </CardHeader>
                  <CardContent className="py-2">
                    <div className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span>VIX (Fear Index):</span>
                        <span className="font-medium">18.4</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Put/Call Ratio:</span>
                        <span className="font-medium">0.87</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Bull/Bear Ratio:</span>
                        <span className="font-medium text-green-600">1.25</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader className="py-3">
                    <CardTitle className="text-base">Trend Strength</CardTitle>
                  </CardHeader>
                  <CardContent className="py-2">
                    <div className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span>ADX (14):</span>
                        <span className="font-medium">28.6</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Aroon Up/Down:</span>
                        <span className="font-medium text-green-600">86/24</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Supertrend:</span>
                        <span className="font-medium text-green-600">Bullish</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Analysis;
