
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { FinancialDashboard } from "@/components/dashboard/FinancialDashboard";
import { PortfolioChart } from "@/components/dashboard/PortfolioChart";
import { SavingsChart } from "@/components/dashboard/SavingsChart";
import { HistoricalPerformanceChart } from "@/components/portfolio/HistoricalPerformanceChart";
import { RiskReturnChart } from "@/components/portfolio/RiskReturnChart";
import { YearsToFireChart } from "@/components/fire-calculator/YearsToFireChart";
import { useFinancialSettings } from "@/context/FinancialSettingsContext";
import { Link } from "react-router-dom";

const UnifiedDashboard = () => {
  const { settings } = useFinancialSettings();
  const [performanceView, setPerformanceView] = useState<"monthly" | "cumulative">("cumulative");
  
  // Sample data - in a real app this would come from your financial context or state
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
  
  const fireData = {
    yearsToFire: 12.5,
    fireNumber: 1000000,
    annualExpenses: 40000,
    currentSavings: 150000,
    monthlyContribution: 3000,
    savingsRate: 30,
    returnRate: 7
  };
  
  return (
    <div className="container mx-auto space-y-8 py-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Financial Overview</h1>
        <p className="text-muted-foreground mt-1">
          Your unified financial dashboard and FIRE journey
        </p>
      </div>
      
      <FinancialDashboard
        portfolioValue={portfolioData.totalValue}
        fireNumber={fireData.fireNumber}
        monthlyContribution={fireData.monthlyContribution}
        yearsToFire={fireData.yearsToFire}
        currentReturn={portfolioData.returns.ytd}
        savingsRate={fireData.savingsRate}
        currency={settings.currency}
      />
      
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="portfolio">Portfolio</TabsTrigger>
          <TabsTrigger value="fire">FIRE Progress</TabsTrigger>
          <TabsTrigger value="insights">Insights</TabsTrigger>
        </TabsList>
        
        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="overflow-hidden">
              <CardHeader>
                <CardTitle>Portfolio Allocation</CardTitle>
                <CardDescription>Current investment distribution</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <div className="h-80">
                  <PortfolioChart />
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Monthly Savings</CardTitle>
                <CardDescription>Your savings trajectory over time</CardDescription>
              </CardHeader>
              <CardContent className="h-80">
                <SavingsChart />
              </CardContent>
            </Card>
          </div>
          
          <div className="grid grid-cols-1 gap-4">
            <Card>
              <CardHeader className="flex flex-row justify-between items-center">
                <div>
                  <CardTitle>Path to FIRE</CardTitle>
                  <CardDescription>Projected growth towards financial independence</CardDescription>
                </div>
                <Link to="/fire-calculator">
                  <Button variant="outline" size="sm">View Details</Button>
                </Link>
              </CardHeader>
              <CardContent className="h-80">
                <YearsToFireChart 
                  currentSavings={fireData.currentSavings}
                  annualSavings={fireData.monthlyContribution * 12}
                  fireNumber={fireData.fireNumber}
                  returnRate={fireData.returnRate}
                  yearsToFire={fireData.yearsToFire}
                  currencyCode={settings.currency}
                />
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="portfolio" className="space-y-4">
          <div className="grid grid-cols-1 gap-4">
            <Card>
              <CardHeader className="flex flex-row justify-between items-center">
                <div>
                  <CardTitle>Portfolio Performance</CardTitle>
                  <CardDescription>Historical returns over time</CardDescription>
                </div>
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
              </CardHeader>
              <CardContent className="h-80">
                <HistoricalPerformanceChart viewMode={performanceView} />
              </CardContent>
            </Card>
          </div>
          
          <div className="grid grid-cols-1 gap-4">
            <Card>
              <CardHeader className="flex flex-row justify-between items-center">
                <div>
                  <CardTitle>Risk & Return Analysis</CardTitle>
                  <CardDescription>Compare asset classes by risk and return profile</CardDescription>
                </div>
                <Link to="/portfolio">
                  <Button variant="outline" size="sm">Manage Portfolio</Button>
                </Link>
              </CardHeader>
              <CardContent className="h-80">
                <RiskReturnChart data={portfolioData.allocation} />
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="fire" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>FIRE Journey</CardTitle>
              <CardDescription>Track your progress towards financial independence</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-8">
                <div>
                  <h3 className="text-lg font-medium mb-2">Financial Independence Progress</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Current Portfolio: {(portfolioData.totalValue / fireData.fireNumber * 100).toFixed(1)}%</span>
                      <span>{(portfolioData.totalValue / fireData.fireNumber * 100).toFixed(1)}%</span>
                    </div>
                    <Progress value={portfolioData.totalValue / fireData.fireNumber * 100} className="h-3" />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="border rounded-lg p-4">
                    <h3 className="text-sm text-muted-foreground mb-1">FIRE Number</h3>
                    <p className="text-xl font-bold">
                      {new Intl.NumberFormat('en-US', { 
                        style: 'currency', 
                        currency: settings.currency,
                        maximumFractionDigits: 0 
                      }).format(fireData.fireNumber)}
                    </p>
                  </div>
                  
                  <div className="border rounded-lg p-4">
                    <h3 className="text-sm text-muted-foreground mb-1">Years to FIRE</h3>
                    <p className="text-xl font-bold">{fireData.yearsToFire.toFixed(1)}</p>
                  </div>
                  
                  <div className="border rounded-lg p-4">
                    <h3 className="text-sm text-muted-foreground mb-1">Safe Withdrawal</h3>
                    <p className="text-xl font-bold">
                      {new Intl.NumberFormat('en-US', { 
                        style: 'currency', 
                        currency: settings.currency,
                        maximumFractionDigits: 0 
                      }).format(fireData.annualExpenses)}
                      <span className="text-sm text-muted-foreground">/year</span>
                    </p>
                  </div>
                </div>
                
                <div className="border rounded-lg p-6">
                  <h3 className="text-lg font-medium mb-4">Milestones</h3>
                  <div className="space-y-6">
                    <div className="relative">
                      <div className="absolute left-0 top-1 bottom-0 w-px bg-gray-300 dark:bg-gray-700 ml-3"></div>
                      <ul className="space-y-6 relative">
                        <li className="ml-8">
                          <div className="absolute -left-1 top-1 h-6 w-6 rounded-full border border-primary bg-background flex items-center justify-center">
                            <div className="h-3 w-3 rounded-full bg-primary"></div>
                          </div>
                          <h4 className="font-medium">25% of FIRE Number</h4>
                          <p className="text-sm text-muted-foreground mt-1">Reached on March 2023</p>
                        </li>
                        <li className="ml-8">
                          <div className="absolute -left-1 top-1 h-6 w-6 rounded-full border border-primary bg-primary/20 flex items-center justify-center">
                            <div className="h-3 w-3 rounded-full"></div>
                          </div>
                          <h4 className="font-medium">50% of FIRE Number</h4>
                          <p className="text-sm text-muted-foreground mt-1">Expected by July 2026</p>
                        </li>
                        <li className="ml-8">
                          <div className="absolute -left-1 top-1 h-6 w-6 rounded-full border border-muted-foreground bg-background flex items-center justify-center">
                          </div>
                          <h4 className="font-medium">75% of FIRE Number</h4>
                          <p className="text-sm text-muted-foreground mt-1">Expected by January 2030</p>
                        </li>
                        <li className="ml-8">
                          <div className="absolute -left-1 top-1 h-6 w-6 rounded-full border border-muted-foreground bg-background flex items-center justify-center">
                          </div>
                          <h4 className="font-medium">Financial Independence!</h4>
                          <p className="text-sm text-muted-foreground mt-1">Expected by June 2034</p>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="insights" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Financial Insights</CardTitle>
              <CardDescription>Key observations and recommendations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="p-4 bg-primary/10 rounded-lg border border-primary/20">
                  <h3 className="font-medium mb-2">Portfolio Diversification</h3>
                  <p className="text-sm">
                    Your portfolio is well-diversified across major asset classes, with a 70% allocation to equities 
                    which aligns with your long-term growth goals. Consider a slight increase in international 
                    exposure for additional diversification benefits.
                  </p>
                </div>
                
                <div className="p-4 bg-amber-500/10 rounded-lg border border-amber-500/20">
                  <h3 className="font-medium mb-2">Savings Optimization</h3>
                  <p className="text-sm">
                    Your current savings rate of {fireData.savingsRate}% is good, but increasing it to 35-40% 
                    could reduce your time to FIRE by approximately 2-3 years. Consider opportunities to 
                    increase income or optimize expenses.
                  </p>
                </div>
                
                <div className="p-4 bg-green-500/10 rounded-lg border border-green-500/20">
                  <h3 className="font-medium mb-2">Investment Performance</h3>
                  <p className="text-sm">
                    Your portfolio has outperformed the benchmark by 0.5% YTD and 0.8% over the past year, 
                    showing effective asset selection. Maintain current investment strategy while monitoring 
                    for rebalancing opportunities.
                  </p>
                </div>
                
                <div className="p-4 rounded-lg border">
                  <h3 className="font-medium mb-2">Next Steps</h3>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start">
                      <div className="h-5 w-5 rounded-full border border-primary flex items-center justify-center mr-2 mt-0.5">
                        <div className="h-2.5 w-2.5 rounded-full bg-primary"></div>
                      </div>
                      <span>Review expenses to identify potential savings opportunities</span>
                    </li>
                    <li className="flex items-start">
                      <div className="h-5 w-5 rounded-full border flex items-center justify-center mr-2 mt-0.5">
                      </div>
                      <span>Consider tax optimization strategies for investment accounts</span>
                    </li>
                    <li className="flex items-start">
                      <div className="h-5 w-5 rounded-full border flex items-center justify-center mr-2 mt-0.5">
                      </div>
                      <span>Evaluate insurance coverage to ensure adequate protection</span>
                    </li>
                    <li className="flex items-start">
                      <div className="h-5 w-5 rounded-full border flex items-center justify-center mr-2 mt-0.5">
                      </div>
                      <span>Plan for quarterly portfolio rebalancing</span>
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default UnifiedDashboard;
