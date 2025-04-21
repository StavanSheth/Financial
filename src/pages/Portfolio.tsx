import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AssetAllocationChart } from "@/components/portfolio/AssetAllocationChart";
import { PortfolioTable } from "@/components/portfolio/PortfolioTable";
import { RiskReturnChart } from "@/components/portfolio/RiskReturnChart";
import { MonteCarloSimulation } from "@/components/analysis/MonteCarloSimulation";
import { Button } from "@/components/ui/button";
import { Plus, Trash2 } from "lucide-react";
import { HistoricalPerformanceChart } from "@/components/portfolio/HistoricalPerformanceChart";
import { useToast } from "@/hooks/use-toast";
import { AddInvestmentDialog } from "@/components/portfolio/AddInvestmentDialog";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle,
  DialogTrigger,
  DialogDescription
} from "@/components/ui/dialog";

const exchangeRate = 83.5; // 1 USD = ₹83.5
function formatINRWithUSD(amount: number) {
  const usd = (amount / exchangeRate);
  return `₹${amount.toLocaleString()} ($${usd.toLocaleString(undefined, {maximumFractionDigits: 0})})`;
}

const Portfolio = () => {
  const { toast } = useToast();
  const [performanceView, setPerformanceView] = useState<"monthly" | "cumulative">("monthly");
  
  const [portfolioData, setPortfolioData] = useState({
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
  });

  const handleAddInvestment = (newInvestment: any) => {
    const newTotalValue = portfolioData.totalValue + newInvestment.amount;
    
    const updatedAllocation = portfolioData.allocation.map(item => ({
      ...item,
      value: (item.amount / newTotalValue) * 100
    }));
    
    newInvestment.value = (newInvestment.amount / newTotalValue) * 100;
    
    setPortfolioData({
      ...portfolioData,
      totalValue: newTotalValue,
      allocation: [...updatedAllocation, newInvestment]
    });
    
    toast({
      title: "Investment added",
      description: `Added ${newInvestment.name} worth $${newInvestment.amount.toLocaleString()}`
    });
  };

  const handleRemoveInvestment = (investmentName: string) => {
    const investmentToRemove = portfolioData.allocation.find(item => item.name === investmentName);
    
    if (!investmentToRemove) return;
    
    const newTotalValue = portfolioData.totalValue - investmentToRemove.amount;
    
    const updatedAllocation = portfolioData.allocation
      .filter(item => item.name !== investmentName)
      .map(item => ({
        ...item,
        value: (item.amount / newTotalValue) * 100
      }));
    
    setPortfolioData({
      ...portfolioData,
      totalValue: newTotalValue,
      allocation: updatedAllocation
    });
    
    toast({
      title: "Investment removed",
      description: `Removed ${investmentName} from your portfolio`
    });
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
          <AddInvestmentDialog onAddInvestment={handleAddInvestment} />
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium">Total Portfolio Value</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">
              {formatINRWithUSD(portfolioData.totalValue)}
            </div>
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
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <div>
                  <CardTitle>Portfolio Holdings</CardTitle>
                  <CardDescription>Detailed breakdown of investments</CardDescription>
                </div>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="outline" size="sm">
                      <Trash2 className="h-4 w-4 mr-2" />
                      Remove
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Remove Investment</DialogTitle>
                      <DialogDescription>
                        Select an investment to remove from your portfolio.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-2 py-4">
                      {portfolioData.allocation.map((item) => (
                        <Button
                          key={item.name}
                          variant="outline"
                          className="justify-start"
                          onClick={() => handleRemoveInvestment(item.name)}
                        >
                          <div className="flex items-center w-full">
                            <div 
                              className="w-3 h-3 rounded-full mr-2"
                              style={{ backgroundColor: item.color }}
                            />
                            <span>{item.name}</span>
                            <span className="ml-auto">${item.amount.toLocaleString()}</span>
                          </div>
                        </Button>
                      ))}
                    </div>
                  </DialogContent>
                </Dialog>
              </CardHeader>
              <CardContent>
                <PortfolioTable
                  data={portfolioData.allocation.map((item) => ({
                    ...item,
                    amountDisplay: formatINRWithUSD(item.amount),
                  }))}
                />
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
              
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold">Performance Chart</h3>
                  <div className="flex space-x-2">
                    <Button 
                      variant={performanceView === "monthly" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setPerformanceView("monthly")}
                    >
                      Monthly
                    </Button>
                    <Button 
                      variant={performanceView === "cumulative" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setPerformanceView("cumulative")}
                    >
                      Cumulative
                    </Button>
                  </div>
                </div>
                <HistoricalPerformanceChart viewMode={performanceView} />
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
