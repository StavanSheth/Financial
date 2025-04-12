
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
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
import { Download, Copy, RefreshCw, Calendar, ChevronRight, ArrowUpRight, TrendingUp, Landmark, PiggyBank, DollarSign, Percent, Shield, BadgePercent, CreditCard, PieChart, FileDown } from "lucide-react";
import { toast } from "sonner";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const UnifiedDashboard = () => {
  const { settings } = useFinancialSettings();
  const [performanceView, setPerformanceView] = useState<"monthly" | "cumulative">("cumulative");
  const [refreshing, setRefreshing] = useState(false);
  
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
  
  const insuranceData = {
    termInsurance: {
      coverageAmount: 1500000,
      annualPremium: 15000,
      provider: "XYZ Life",
      term: 30
    },
    healthInsurance: {
      coverageAmount: 500000,
      annualPremium: 12000,
      provider: "ABC Health",
      familyFloater: true
    }
  };
  
  const loanData = {
    homeLoan: {
      principal: 3000000,
      interestRate: 7.5,
      tenure: 20,
      emi: 24000,
      outstandingAmount: 2875000
    },
    carLoan: {
      principal: 800000,
      interestRate: 9.5,
      tenure: 7,
      emi: 12500,
      outstandingAmount: 650000
    }
  };
  
  const investmentData = {
    equity: {
      totalValue: 200000,
      ytdReturn: 8.5,
      allocation: 65
    },
    debt: {
      totalValue: 100000,
      ytdReturn: 6.2,
      allocation: 30
    },
    gold: {
      totalValue: 25000,
      ytdReturn: 12.8,
      allocation: 5
    }
  };
  
  const taxData = {
    totalIncome: 1200000,
    taxableIncome: 1050000,
    taxPaid: 112000,
    taxSavings: 50000,
    regime: "New"
  };

  // Simulate refresh data
  const refreshData = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
      toast.success("Dashboard data refreshed");
    }, 1500);
  };

  // Format currency with settings
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', { 
      style: 'currency', 
      currency: settings.currency,
      maximumFractionDigits: 0 
    }).format(amount);
  };

  // Download dashboard summary
  const downloadDashboardSummary = () => {
    let content = "FINANCIAL INDEPENDENCE DASHBOARD SUMMARY\n";
    content += "======================================\n\n";
    content += `Generated on: ${new Date().toLocaleDateString()}\n\n`;
    
    content += "FIRE JOURNEY SUMMARY\n";
    content += "------------------\n";
    content += `Current Portfolio: ${formatCurrency(portfolioData.totalValue)}\n`;
    content += `FIRE Number: ${formatCurrency(fireData.fireNumber)}\n`;
    content += `Progress: ${(portfolioData.totalValue / fireData.fireNumber * 100).toFixed(1)}%\n`;
    content += `Years to FIRE: ${fireData.yearsToFire.toFixed(1)} years\n`;
    content += `Monthly Contribution: ${formatCurrency(fireData.monthlyContribution)}\n`;
    content += `Savings Rate: ${fireData.savingsRate}%\n\n`;
    
    content += "PORTFOLIO SUMMARY\n";
    content += "-----------------\n";
    content += `Total Value: ${formatCurrency(portfolioData.totalValue)}\n`;
    content += `YTD Return: ${portfolioData.returns.ytd}%\n`;
    content += `1-Year Return: ${portfolioData.returns.oneYear}%\n`;
    content += `5-Year Return: ${portfolioData.returns.fiveYear}%\n\n`;
    
    content += "Asset Allocation:\n";
    portfolioData.allocation.forEach(asset => {
      content += `- ${asset.name}: ${asset.value}% (${formatCurrency(asset.amount)})\n`;
    });
    content += "\n";
    
    content += "INSURANCE COVERAGE\n";
    content += "-----------------\n";
    content += `Term Life: ${formatCurrency(insuranceData.termInsurance.coverageAmount)} (${insuranceData.termInsurance.provider})\n`;
    content += `Health: ${formatCurrency(insuranceData.healthInsurance.coverageAmount)} (${insuranceData.healthInsurance.provider})\n\n`;
    
    content += "LOAN SUMMARY\n";
    content += "------------\n";
    Object.entries(loanData).forEach(([key, loan]) => {
      content += `${key.charAt(0).toUpperCase() + key.slice(1)}: Outstanding ${formatCurrency(loan.outstandingAmount)}, EMI ${formatCurrency(loan.emi)}\n`;
    });
    
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "financial_dashboard_summary.txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    toast.success("Dashboard summary downloaded");
  };

  // Copy dashboard summary to clipboard
  const copyDashboardSummary = () => {
    let content = "FINANCIAL INDEPENDENCE DASHBOARD SUMMARY\n\n";
    
    content += `FIRE Number: ${formatCurrency(fireData.fireNumber)}\n`;
    content += `Current Progress: ${(portfolioData.totalValue / fireData.fireNumber * 100).toFixed(1)}%\n`;
    content += `Years to FIRE: ${fireData.yearsToFire.toFixed(1)}\n`;
    content += `Portfolio Value: ${formatCurrency(portfolioData.totalValue)}\n`;
    content += `Monthly Savings: ${formatCurrency(fireData.monthlyContribution)}\n`;
    
    navigator.clipboard.writeText(content)
      .then(() => toast.success("Summary copied to clipboard"))
      .catch(() => toast.error("Failed to copy summary"));
  };
  
  return (
    <div className="container mx-auto space-y-8 py-6 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Financial Overview</h1>
          <p className="text-muted-foreground mt-1">
            Your unified financial dashboard and FIRE journey
          </p>
        </div>
        <div className="flex items-center space-x-2 mt-4 md:mt-0">
          <Button
            variant="outline"
            size="sm"
            onClick={refreshData}
            disabled={refreshing}
            className="flex items-center gap-1"
          >
            <RefreshCw className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`} />
            {refreshing ? "Refreshing..." : "Refresh Data"}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={copyDashboardSummary}
            className="flex items-center gap-1"
          >
            <Copy className="h-4 w-4" />
            Copy Summary
          </Button>
          <Button
            variant="default"
            size="sm"
            onClick={downloadDashboardSummary}
            className="flex items-center gap-1"
          >
            <Download className="h-4 w-4" />
            Download Summary
          </Button>
        </div>
      </div>
      
      <div className="flex items-center space-x-2 mb-2">
        <div className="flex items-center p-1 px-2 bg-emerald-100 dark:bg-emerald-950 rounded text-xs text-emerald-700 dark:text-emerald-400">
          <RefreshCw className="h-3 w-3 mr-1" />
          <span>🔄 Auto Synced</span>
        </div>
        <span className="text-xs text-muted-foreground">Last updated: Today at {new Date().toLocaleTimeString()}</span>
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
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Dashboard</TabsTrigger>
          <TabsTrigger value="portfolio">Portfolio</TabsTrigger>
          <TabsTrigger value="fire">FIRE Progress</TabsTrigger>
          <TabsTrigger value="insights">Insights</TabsTrigger>
          <TabsTrigger value="tools">Tool Summary</TabsTrigger>
        </TabsList>
        
        {/* Main overview tab */}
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
              <CardFooter className="flex justify-end py-2">
                <Button variant="ghost" size="sm" className="h-8 gap-1">
                  <Download className="h-3.5 w-3.5" />
                  <span className="text-xs">Download</span>
                </Button>
              </CardFooter>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Monthly Savings</CardTitle>
                <CardDescription>Your savings trajectory over time</CardDescription>
              </CardHeader>
              <CardContent className="h-80">
                <SavingsChart />
              </CardContent>
              <CardFooter className="flex justify-end py-2">
                <Button variant="ghost" size="sm" className="h-8 gap-1">
                  <Download className="h-3.5 w-3.5" />
                  <span className="text-xs">Download</span>
                </Button>
              </CardFooter>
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
              <CardFooter className="flex justify-end py-2">
                <Button variant="ghost" size="sm" className="h-8 gap-1">
                  <Download className="h-3.5 w-3.5" />
                  <span className="text-xs">Download</span>
                </Button>
              </CardFooter>
            </Card>
          </div>
        </TabsContent>
        
        {/* Portfolio tab */}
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
              <CardFooter className="flex justify-end py-2">
                <Button variant="ghost" size="sm" className="h-8 gap-1">
                  <Download className="h-3.5 w-3.5" />
                  <span className="text-xs">Download</span>
                </Button>
              </CardFooter>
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
              <CardFooter className="flex justify-end py-2">
                <Button variant="ghost" size="sm" className="h-8 gap-1">
                  <Download className="h-3.5 w-3.5" />
                  <span className="text-xs">Download Chart</span>
                </Button>
              </CardFooter>
            </Card>
          </div>
        </TabsContent>
        
        {/* FIRE journey tab */}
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
                  <div className="flex justify-between items-center">
                    <h3 className="text-lg font-medium mb-4">Milestones</h3>
                    <Button variant="ghost" size="sm" className="gap-1">
                      <FileDown className="h-4 w-4" />
                      <span>Export Timeline</span>
                    </Button>
                  </div>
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
            </CardContent>
          </Card>
        </TabsContent>
        
        {/* Insights tab */}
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
            <CardFooter className="justify-end">
              <Button variant="outline" size="sm" className="gap-1">
                <Download className="h-4 w-4" />
                Download Insights
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
        
        {/* Tools Summary tab */}
        <TabsContent value="tools" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* FIRE Calculator Summary */}
            <Card>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-blue-500" />
                    FIRE Calculator
                  </CardTitle>
                  <Link to="/fire-calculator">
                    <Button variant="ghost" size="sm" className="h-7 gap-1">
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </Link>
                </div>
                <CardDescription>Financial independence projections</CardDescription>
              </CardHeader>
              <CardContent className="pt-2">
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-2">
                    <div className="bg-muted/40 p-2 rounded">
                      <p className="text-xs text-muted-foreground">FIRE Number</p>
                      <p className="font-semibold">{formatCurrency(fireData.fireNumber)}</p>
                    </div>
                    <div className="bg-muted/40 p-2 rounded">
                      <p className="text-xs text-muted-foreground">Years to FIRE</p>
                      <p className="font-semibold">{fireData.yearsToFire.toFixed(1)} years</p>
                    </div>
                  </div>
                  <Progress value={portfolioData.totalValue / fireData.fireNumber * 100} className="h-2" />
                  <p className="text-xs text-muted-foreground">
                    {(portfolioData.totalValue / fireData.fireNumber * 100).toFixed(1)}% complete
                  </p>
                </div>
              </CardContent>
            </Card>
            
            {/* Portfolio Summary */}
            <Card>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base flex items-center gap-2">
                    <PieChart className="h-5 w-5 text-emerald-500" />
                    Portfolio
                  </CardTitle>
                  <Link to="/portfolio">
                    <Button variant="ghost" size="sm" className="h-7 gap-1">
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </Link>
                </div>
                <CardDescription>Current investments</CardDescription>
              </CardHeader>
              <CardContent className="pt-2">
                <div className="space-y-3">
                  <div className="grid grid-cols-3 gap-2">
                    <div className="bg-muted/40 p-2 rounded">
                      <p className="text-xs text-muted-foreground">Total Value</p>
                      <p className="font-semibold">{formatCurrency(portfolioData.totalValue)}</p>
                    </div>
                    <div className="bg-muted/40 p-2 rounded">
                      <p className="text-xs text-muted-foreground">YTD Return</p>
                      <p className="font-semibold text-green-500 flex items-center">
                        +{portfolioData.returns.ytd}%
                        <ArrowUpRight className="h-3 w-3 ml-1" />
                      </p>
                    </div>
                    <div className="bg-muted/40 p-2 rounded">
                      <p className="text-xs text-muted-foreground">Assets</p>
                      <p className="font-semibold">{portfolioData.allocation.length}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    {portfolioData.allocation.map((asset) => (
                      <div 
                        key={asset.name} 
                        className="h-2 rounded-full" 
                        style={{ 
                          backgroundColor: asset.color, 
                          width: `${asset.value}%` 
                        }} 
                      />
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {portfolioData.allocation.map((asset) => (
                      <div key={asset.name} className="flex items-center gap-1 text-xs">
                        <div 
                          className="h-2 w-2 rounded-full" 
                          style={{ backgroundColor: asset.color }} 
                        />
                        <span>{asset.name} ({asset.value}%)</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
            
            {/* Financial Planner Summary */}
            <Card>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-indigo-500" />
                    Financial Planner
                  </CardTitle>
                  <Link to="/financial-planner">
                    <Button variant="ghost" size="sm" className="h-7 gap-1">
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </Link>
                </div>
                <CardDescription>Budget & expense tracking</CardDescription>
              </CardHeader>
              <CardContent className="pt-2">
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-2">
                    <div className="bg-muted/40 p-2 rounded">
                      <p className="text-xs text-muted-foreground">Monthly Income</p>
                      <p className="font-semibold">{formatCurrency(fireData.monthlyContribution / (fireData.savingsRate / 100))}</p>
                    </div>
                    <div className="bg-muted/40 p-2 rounded">
                      <p className="text-xs text-muted-foreground">Monthly Expenses</p>
                      <p className="font-semibold">{formatCurrency((fireData.monthlyContribution / (fireData.savingsRate / 100)) - fireData.monthlyContribution)}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span>Savings Rate</span>
                    <span>{fireData.savingsRate}%</span>
                  </div>
                  <Progress value={fireData.savingsRate} max={50} className="h-2" />
                </div>
              </CardContent>
            </Card>
            
            {/* Tax Planner Summary */}
            <Card>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base flex items-center gap-2">
                    <BadgePercent className="h-5 w-5 text-amber-500" />
                    Tax Planner
                  </CardTitle>
                  <Link to="/tax-planner">
                    <Button variant="ghost" size="sm" className="h-7 gap-1">
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </Link>
                </div>
                <CardDescription>Tax optimization</CardDescription>
              </CardHeader>
              <CardContent className="pt-2">
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-2">
                    <div className="bg-muted/40 p-2 rounded">
                      <p className="text-xs text-muted-foreground">Tax Paid</p>
                      <p className="font-semibold">{formatCurrency(taxData.taxPaid)}</p>
                    </div>
                    <div className="bg-muted/40 p-2 rounded">
                      <p className="text-xs text-muted-foreground">Tax Savings</p>
                      <p className="font-semibold text-green-500">{formatCurrency(taxData.taxSavings)}</p>
                    </div>
                  </div>
                  <Table className="mt-2">
                    <TableBody>
                      <TableRow>
                        <TableCell className="py-1 text-xs">Tax Regime</TableCell>
                        <TableCell className="py-1 text-xs font-medium">{taxData.regime}</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="py-1 text-xs">Effective Rate</TableCell>
                        <TableCell className="py-1 text-xs font-medium">
                          {((taxData.taxPaid / taxData.totalIncome) * 100).toFixed(1)}%
                        </TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
            
            {/* Loan & Debt Summary */}
            <Card>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base flex items-center gap-2">
                    <Landmark className="h-5 w-5 text-rose-500" />
                    Loan Analyzer
                  </CardTitle>
                  <Link to="/loan-analyzer">
                    <Button variant="ghost" size="sm" className="h-7 gap-1">
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </Link>
                </div>
                <CardDescription>Loan management</CardDescription>
              </CardHeader>
              <CardContent className="pt-2">
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-2">
                    <div className="bg-muted/40 p-2 rounded">
                      <p className="text-xs text-muted-foreground">Total Debt</p>
                      <p className="font-semibold">{formatCurrency(loanData.homeLoan.outstandingAmount + loanData.carLoan.outstandingAmount)}</p>
                    </div>
                    <div className="bg-muted/40 p-2 rounded">
                      <p className="text-xs text-muted-foreground">Monthly EMIs</p>
                      <p className="font-semibold">{formatCurrency(loanData.homeLoan.emi + loanData.carLoan.emi)}</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span>Home Loan</span>
                      <span className="font-medium">{formatCurrency(loanData.homeLoan.outstandingAmount)}</span>
                    </div>
                    <Progress value={loanData.homeLoan.outstandingAmount} max={loanData.homeLoan.principal} className="h-2" />
                    
                    <div className="flex items-center justify-between text-xs">
                      <span>Car Loan</span>
                      <span className="font-medium">{formatCurrency(loanData.carLoan.outstandingAmount)}</span>
                    </div>
                    <Progress value={loanData.carLoan.outstandingAmount} max={loanData.carLoan.principal} className="h-2" />
                  </div>
                </div>
              </CardContent>
            </Card>
            
            {/* Insurance Summary */}
            <Card>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base flex items-center gap-2">
                    <Shield className="h-5 w-5 text-blue-500" />
                    Insurance Comparison
                  </CardTitle>
                  <Link to="/insurance-comparison">
                    <Button variant="ghost" size="sm" className="h-7 gap-1">
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </Link>
                </div>
                <CardDescription>Protection coverage</CardDescription>
              </CardHeader>
              <CardContent className="pt-2">
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-2">
                    <div className="bg-muted/40 p-2 rounded">
                      <p className="text-xs text-muted-foreground">Term Life</p>
                      <p className="font-semibold">{formatCurrency(insuranceData.termInsurance.coverageAmount)}</p>
                    </div>
                    <div className="bg-muted/40 p-2 rounded">
                      <p className="text-xs text-muted-foreground">Health</p>
                      <p className="font-semibold">{formatCurrency(insuranceData.healthInsurance.coverageAmount)}</p>
                    </div>
                  </div>
                  <Table className="mt-2">
                    <TableBody>
                      <TableRow>
                        <TableCell className="py-1 text-xs">Term Provider</TableCell>
                        <TableCell className="py-1 text-xs font-medium">{insuranceData.termInsurance.provider}</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="py-1 text-xs">Health Provider</TableCell>
                        <TableCell className="py-1 text-xs font-medium">{insuranceData.healthInsurance.provider}</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="py-1 text-xs">Annual Premium</TableCell>
                        <TableCell className="py-1 text-xs font-medium">
                          {formatCurrency(insuranceData.termInsurance.annualPremium + insuranceData.healthInsurance.annualPremium)}
                        </TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default UnifiedDashboard;
