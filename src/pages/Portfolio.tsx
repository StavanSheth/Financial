import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AssetAllocationChart } from "@/components/portfolio/AssetAllocationChart";
import { PortfolioTable } from "@/components/portfolio/PortfolioTable";
import { RiskReturnChart } from "@/components/portfolio/RiskReturnChart";
import { MonteCarloSimulation } from "@/components/analysis/MonteCarloSimulation";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

const Portfolio = () => {
  const [isLoaded, setIsLoaded] = useState(true);
  
  // Sample portfolio data
  const portfolioData = {
    totalValue: 375000,
    returns: {
      overall: 8.2,
      ytd: 4.7,
      oneYear: 9.5,
      threeYear: 7.8,
      fiveYear: 8.2
    },
    allocation: [
      { name: "US Stocks", value: 50, amount: 187500, color: "#0088FE", risk: 7, return: 9 },
      { name: "International Stocks", value: 20, amount: 75000, color: "#00C49F", risk: 8, return: 8 },
      { name: "Bonds", value: 15, amount: 56250, color: "#FFBB28", risk: 3, return: 4 },
      { name: "Real Estate", value: 10, amount: 37500, color: "#FF8042", risk: 6, return: 7 },
      { name: "Alternative", value: 5, amount: 18750, color: "#8884d8", risk: 9, return: 10 }
    ]
  };

  return (
    <div className="container mx-auto space-y-8 py-6 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Investment Portfolio</h1>
          <p className="text-muted-foreground mt-1">
            Analyze and optimize your investment assets
          </p>
        </div>
        <div className="mt-4 md:mt-0">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Add Investment
          </Button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium">Total Portfolio Value</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">${portfolioData.totalValue.toLocaleString()}</div>
            <div className="flex items-center mt-2 text-success-500">
              <span className="text-sm">+{portfolioData.returns.ytd}% YTD</span>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium">Overall Return</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{portfolioData.returns.overall}%</div>
            <div className="flex items-center mt-2">
              <span className="text-sm text-muted-foreground">Annualized</span>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium">Asset Classes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{portfolioData.allocation.length}</div>
            <div className="flex items-center mt-2">
              <span className="text-sm text-muted-foreground">Diversified across {portfolioData.allocation.length} categories</span>
            </div>
          </CardContent>
        </Card>
      </div>
      
      <Tabs defaultValue="allocation" className="space-y-6">
        <TabsList className="grid grid-cols-1 md:grid-cols-4 w-full max-w-2xl">
          <TabsTrigger value="allocation">Allocation</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="analysis">Risk Analysis</TabsTrigger>
          <TabsTrigger value="simulation">Monte Carlo</TabsTrigger>
        </TabsList>
        
        <TabsContent value="allocation">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Asset Allocation</CardTitle>
                <CardDescription>Current investment distribution</CardDescription>
              </CardHeader>
              <CardContent className="h-80">
                <AssetAllocationChart data={portfolioData.allocation} />
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Portfolio Holdings</CardTitle>
                <CardDescription>Detailed breakdown of investments</CardDescription>
              </CardHeader>
              <CardContent>
                <PortfolioTable data={portfolioData.allocation} />
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="performance">
          <Card>
            <CardHeader>
              <CardTitle>Historical Performance</CardTitle>
              <CardDescription>Returns over different time periods</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {Object.entries(portfolioData.returns).map(([period, value]) => (
                  <div key={period} className="border rounded-lg p-4">
                    <h3 className="text-sm text-muted-foreground mb-1">
                      {period === "ytd" ? "YTD" : 
                       period === "oneYear" ? "1 Year" :
                       period === "threeYear" ? "3 Year" :
                       period === "fiveYear" ? "5 Year" : "Overall"}
                    </h3>
                    <p className="text-2xl font-semibold">{value}%</p>
                  </div>
                ))}
              </div>
              
              <div className="bg-muted rounded-lg p-6 text-center">
                <p>Historical performance chart will be available soon</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="analysis">
          <div className="grid grid-cols-1 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Risk & Return Analysis</CardTitle>
                <CardDescription>Asset classes compared by risk and expected return</CardDescription>
              </CardHeader>
              <CardContent className="h-96">
                <RiskReturnChart data={portfolioData.allocation} />
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Portfolio Metrics</CardTitle>
                <CardDescription>Advanced portfolio metrics and ratios</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="border rounded-lg p-4">
                    <h3 className="text-sm text-muted-foreground mb-1">Sharpe Ratio</h3>
                    <p className="text-2xl font-semibold">1.2</p>
                    <p className="text-xs text-muted-foreground mt-1">Risk-adjusted return measure</p>
                  </div>
                  
                  <div className="border rounded-lg p-4">
                    <h3 className="text-sm text-muted-foreground mb-1">Standard Deviation</h3>
                    <p className="text-2xl font-semibold">12.5%</p>
                    <p className="text-xs text-muted-foreground mt-1">Portfolio volatility</p>
                  </div>
                  
                  <div className="border rounded-lg p-4">
                    <h3 className="text-sm text-muted-foreground mb-1">Beta</h3>
                    <p className="text-2xl font-semibold">0.85</p>
                    <p className="text-xs text-muted-foreground mt-1">Market correlation</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="simulation">
          <MonteCarloSimulation 
            initialPortfolioValue={portfolioData.totalValue}
            monthlyContribution={2500}
            yearsToProject={20}
            targetAmount={1250000}
            riskProfile="balanced"
          />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Portfolio;
