
import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SelectValue, SelectTrigger, Select, SelectContent, SelectItem } from "@/components/ui/select";
import { MonteCarloChart } from "@/components/analysis/MonteCarloChart";
import { Rule72Chart } from "@/components/analysis/Rule72Chart";
import { SharpeRatioChart } from "@/components/analysis/SharpeRatioChart";

const Analysis = () => {
  const [riskProfile, setRiskProfile] = useState<string>("medium");
  
  // Define risk profile parameters based on selected risk
  const riskProfiles = {
    low: {
      meanReturn: 5,
      stdDev: 8,
    },
    medium: {
      meanReturn: 7,
      stdDev: 12,
    },
    high: {
      meanReturn: 9,
      stdDev: 18,
    }
  };
  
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
        <div className="mt-4 md:mt-0">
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
      
      <Tabs defaultValue="montecarlo" className="space-y-6">
        <TabsList className="grid grid-cols-3 w-full max-w-md">
          <TabsTrigger value="montecarlo">Monte Carlo</TabsTrigger>
          <TabsTrigger value="rule72">Rule of 72</TabsTrigger>
          <TabsTrigger value="sharpe">Sharpe Ratio</TabsTrigger>
        </TabsList>
        
        <TabsContent value="montecarlo">
          <Card>
            <CardHeader>
              <CardTitle>Monte Carlo Simulation</CardTitle>
              <CardDescription>FIRE success probability under different scenarios</CardDescription>
            </CardHeader>
            <CardContent className="h-96">
              <MonteCarloChart 
                initialAmount={250000}
                monthlyContribution={2000}
                years={20}
                targetAmount={1000000}
                meanReturn={selectedRiskProfile.meanReturn}
                stdDev={selectedRiskProfile.stdDev}
              />
            </CardContent>
          </Card>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg font-medium">Success Rate</CardTitle>
                <CardDescription>Probability of financial independence</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">86%</div>
                <p className="text-sm text-muted-foreground mt-2">
                  Based on 10,000 simulations
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg font-medium">Best Outcome</CardTitle>
                <CardDescription>Top 95th percentile</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">$2.1M</div>
                <p className="text-sm text-success-500 mt-2">
                  +68% above target
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg font-medium">Worst Outcome</CardTitle>
                <CardDescription>Bottom 5th percentile</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">$0.8M</div>
                <p className="text-sm text-destructive mt-2">
                  -36% below target
                </p>
              </CardContent>
            </Card>
          </div>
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
      </Tabs>
    </div>
  );
};

export default Analysis;
