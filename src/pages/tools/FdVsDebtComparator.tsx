
import React, { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Slider } from "@/components/ui/slider";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Switch } from "@/components/ui/switch";
import { DollarSign, Calendar, Percent, Download, Copy, Info, ArrowRight, RefreshCw, TrendingUp, BarChart, ArrowDownUp } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { toast } from "sonner";

const FdVsDebtComparator = () => {
  const [formData, setFormData] = useState({
    investmentAmount: 100000,
    investmentDuration: 3,
    taxBracket: 20,
    includeInflation: true,
    inflationRate: 5,
    reinvestInterest: false,
    advancedOptions: false
  });
  
  const [banks, setBanks] = useState([
    { id: 1, name: "SBI", fdRate: 6.8, active: true },
    { id: 2, name: "HDFC", fdRate: 7.1, active: true },
    { id: 3, name: "ICICI", fdRate: 7.0, active: true },
    { id: 4, name: "Axis", fdRate: 7.2, active: true },
    { id: 5, name: "Kotak", fdRate: 7.3, active: false }
  ]);
  
  const [debtFunds, setDebtFunds] = useState([
    { id: 1, name: "ICICI Prudential Short Term Fund", type: "Short Duration", ytm: 7.5, expense: 0.62, creditRating: "AAA", returns: { "1y": 6.8, "3y": 7.2, "5y": 8.1 }, active: true },
    { id: 2, name: "HDFC Corporate Bond Fund", type: "Corporate Bond", ytm: 7.8, expense: 0.48, creditRating: "AAA", returns: { "1y": 7.1, "3y": 7.6, "5y": 8.3 }, active: true },
    { id: 3, name: "Aditya Birla Sun Life Govt. Securities Fund", type: "Gilt Fund", ytm: 7.3, expense: 0.52, creditRating: "Sovereign", returns: { "1y": 6.5, "3y": 7.0, "5y": 7.9 }, active: true },
    { id: 4, name: "SBI Banking & PSU Fund", type: "Banking & PSU", ytm: 7.6, expense: 0.45, creditRating: "AAA", returns: { "1y": 6.9, "3y": 7.3, "5y": 8.2 }, active: true },
    { id: 5, name: "Kotak Low Duration Fund", type: "Low Duration", ytm: 7.4, expense: 0.56, creditRating: "AA+", returns: { "1y": 6.7, "3y": 7.1, "5y": 7.8 }, active: false }
  ]);
  
  // Filter active instruments only
  const activeBanks = banks.filter(bank => bank.active);
  const activeDebtFunds = debtFunds.filter(fund => fund.active);
  
  const handleInputChange = (field: string, value: any) => {
    setFormData({
      ...formData,
      [field]: value
    });
  };
  
  const handleBankToggle = (id: number) => {
    setBanks(banks.map(bank => 
      bank.id === id ? { ...bank, active: !bank.active } : bank
    ));
  };
  
  const handleFundToggle = (id: number) => {
    setDebtFunds(debtFunds.map(fund => 
      fund.id === id ? { ...fund, active: !fund.active } : fund
    ));
  };
  
  // Calculate FD maturity value
  const calculateFDMaturity = (fdRate: number) => {
    const { investmentAmount, investmentDuration, taxBracket, reinvestInterest } = formData;
    const ratePercentage = fdRate / 100;
    const taxRate = taxBracket / 100;
    
    let maturityValue = 0;
    
    if (reinvestInterest) {
      // Compound interest calculation (yearly compounding)
      maturityValue = investmentAmount * Math.pow(1 + ratePercentage, investmentDuration);
    } else {
      // Simple interest calculation
      const interestEarned = investmentAmount * ratePercentage * investmentDuration;
      maturityValue = investmentAmount + interestEarned;
    }
    
    // Calculate tax on interest
    const interest = maturityValue - investmentAmount;
    const taxAmount = interest * taxRate;
    const postTaxMaturityValue = maturityValue - taxAmount;
    
    // Calculate inflation-adjusted value if required
    let inflationAdjustedValue = postTaxMaturityValue;
    if (formData.includeInflation) {
      const inflationFactor = Math.pow(1 + formData.inflationRate / 100, investmentDuration);
      inflationAdjustedValue = postTaxMaturityValue / inflationFactor;
    }
    
    return {
      maturityValue,
      interest,
      taxAmount,
      postTaxMaturityValue,
      inflationAdjustedValue
    };
  };
  
  // Calculate Debt Fund maturity value
  const calculateDebtFundMaturity = (fund: any) => {
    const { investmentAmount, investmentDuration, taxBracket } = formData;
    const ytmRate = fund.ytm / 100;
    const expenseRatio = fund.expense / 100;
    const effectiveYield = ytmRate - expenseRatio;
    
    // Compound growth (yearly compounding)
    const maturityValue = investmentAmount * Math.pow(1 + effectiveYield, investmentDuration);
    const growth = maturityValue - investmentAmount;
    
    // Calculate tax on growth (depends on holding period)
    let taxRate = 0;
    if (investmentDuration < 3) {
      // Short-term capital gains - taxed at income tax rate
      taxRate = taxBracket / 100;
    } else {
      // Long-term capital gains - 20% with indexation benefit
      // Calculate indexed cost of acquisition
      const inflationIndex = Math.pow(1 + (formData.inflationRate / 100), investmentDuration);
      const indexedCost = investmentAmount * inflationIndex;
      const indexedGain = Math.max(0, maturityValue - indexedCost);
      
      taxRate = 0.20; // 20% LTCG tax rate
      const taxAmount = indexedGain * taxRate;
      const postTaxMaturityValue = maturityValue - taxAmount;
      
      // Calculate inflation-adjusted value if required
      let inflationAdjustedValue = postTaxMaturityValue;
      if (formData.includeInflation) {
        inflationAdjustedValue = postTaxMaturityValue / inflationIndex;
      }
      
      return {
        maturityValue,
        growth,
        taxAmount,
        postTaxMaturityValue,
        inflationAdjustedValue,
        effectiveYield,
        indexedCost,
        indexedGain
      };
    }
    
    // Short-term capital gains tax calculation
    const taxAmount = growth * taxRate;
    const postTaxMaturityValue = maturityValue - taxAmount;
    
    // Calculate inflation-adjusted value if required
    let inflationAdjustedValue = postTaxMaturityValue;
    if (formData.includeInflation) {
      const inflationFactor = Math.pow(1 + formData.inflationRate / 100, investmentDuration);
      inflationAdjustedValue = postTaxMaturityValue / inflationFactor;
    }
    
    return {
      maturityValue,
      growth,
      taxAmount,
      postTaxMaturityValue,
      inflationAdjustedValue,
      effectiveYield
    };
  };
  
  // Calculate results for all active instruments
  const fdResults = activeBanks.map(bank => ({
    ...bank,
    ...calculateFDMaturity(bank.fdRate)
  }));
  
  const debtFundResults = activeDebtFunds.map(fund => ({
    ...fund,
    ...calculateDebtFundMaturity(fund)
  }));
  
  // Find the best options
  const bestFD = fdResults.length > 0 
    ? fdResults.reduce((prev, current) => (prev.postTaxMaturityValue > current.postTaxMaturityValue) ? prev : current) 
    : null;
    
  const bestDebtFund = debtFundResults.length > 0 
    ? debtFundResults.reduce((prev, current) => (prev.postTaxMaturityValue > current.postTaxMaturityValue) ? prev : current) 
    : null;
  
  // Generate chart data
  const generateChartData = () => {
    const { investmentAmount, investmentDuration } = formData;
    const years = Array.from({ length: investmentDuration + 1 }, (_, i) => i);
    
    let chartData = years.map(year => {
      let dataPoint: any = { year };
      
      // Add FD growth data
      fdResults.forEach(fd => {
        const fdRate = fd.fdRate / 100;
        if (formData.reinvestInterest) {
          // Compound interest
          dataPoint[`fd_${fd.id}`] = Math.round(investmentAmount * Math.pow(1 + fdRate, year));
        } else {
          // Simple interest
          dataPoint[`fd_${fd.id}`] = Math.round(investmentAmount + (investmentAmount * fdRate * year));
        }
      });
      
      // Add debt fund growth data
      debtFundResults.forEach(fund => {
        const effectiveYield = fund.effectiveYield;
        dataPoint[`fund_${fund.id}`] = Math.round(investmentAmount * Math.pow(1 + effectiveYield, year));
      });
      
      return dataPoint;
    });
    
    return chartData;
  };
  
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', { 
      style: 'currency', 
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(value);
  };
  
  const downloadComparison = () => {
    let content = "FD VS DEBT FUND COMPARISON\n";
    content += "=============================\n\n";
    content += `Generated on: ${new Date().toLocaleDateString()}\n\n`;
    content += `Investment Amount: ${formatCurrency(formData.investmentAmount)}\n`;
    content += `Investment Duration: ${formData.investmentDuration} years\n`;
    content += `Tax Bracket: ${formData.taxBracket}%\n`;
    content += `Inflation Rate: ${formData.inflationRate}%\n`;
    content += `Including Inflation Impact: ${formData.includeInflation ? "Yes" : "No"}\n`;
    content += `Reinvesting Interest: ${formData.reinvestInterest ? "Yes" : "No"}\n\n`;
    
    content += "FIXED DEPOSIT RESULTS\n";
    content += "---------------------\n\n";
    
    fdResults.forEach((fd, index) => {
      content += `${index + 1}. ${fd.name} Bank FD\n`;
      content += `   Rate: ${fd.fdRate}%\n`;
      content += `   Maturity Value (Before Tax): ${formatCurrency(fd.maturityValue)}\n`;
      content += `   Tax Amount: ${formatCurrency(fd.taxAmount)}\n`;
      content += `   Post-Tax Maturity Value: ${formatCurrency(fd.postTaxMaturityValue)}\n`;
      if (formData.includeInflation) {
        content += `   Inflation-Adjusted Value: ${formatCurrency(fd.inflationAdjustedValue)}\n`;
      }
      content += `   Effective Return: ${((fd.postTaxMaturityValue / formData.investmentAmount) ** (1 / formData.investmentDuration) - 1) * 100}%\n\n`;
    });
    
    content += "DEBT FUND RESULTS\n";
    content += "-------------------\n\n";
    
    debtFundResults.forEach((fund, index) => {
      content += `${index + 1}. ${fund.name}\n`;
      content += `   Type: ${fund.type}\n`;
      content += `   YTM: ${fund.ytm}%\n`;
      content += `   Expense Ratio: ${fund.expense}%\n`;
      content += `   Effective Yield: ${(fund.effectiveYield * 100).toFixed(2)}%\n`;
      content += `   Maturity Value (Before Tax): ${formatCurrency(fund.maturityValue)}\n`;
      content += `   Tax Amount: ${formatCurrency(fund.taxAmount)}\n`;
      content += `   Post-Tax Maturity Value: ${formatCurrency(fund.postTaxMaturityValue)}\n`;
      if (formData.includeInflation) {
        content += `   Inflation-Adjusted Value: ${formatCurrency(fund.inflationAdjustedValue)}\n`;
      }
      content += `   Effective Return: ${((fund.postTaxMaturityValue / formData.investmentAmount) ** (1 / formData.investmentDuration) - 1) * 100}%\n\n`;
    });
    
    content += "COMPARISON SUMMARY\n";
    content += "------------------\n\n";
    
    if (bestFD && bestDebtFund) {
      content += `Best FD: ${bestFD.name} Bank @ ${bestFD.fdRate}% - Final Value: ${formatCurrency(bestFD.postTaxMaturityValue)}\n`;
      content += `Best Debt Fund: ${bestDebtFund.name} - Final Value: ${formatCurrency(bestDebtFund.postTaxMaturityValue)}\n\n`;
      
      const difference = bestDebtFund.postTaxMaturityValue - bestFD.postTaxMaturityValue;
      const percentageDiff = (difference / bestFD.postTaxMaturityValue) * 100;
      
      content += `Difference: ${formatCurrency(difference)} (${percentageDiff.toFixed(2)}%)\n\n`;
      
      content += `Recommendation: ${difference > 0 ? "Debt Fund" : "Fixed Deposit"} offers better returns for your investment horizon and tax situation.\n\n`;
    }
    
    content += "NOTE: This comparison is for information purposes only and does not constitute financial advice.";
    
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "fd_vs_debt_fund_comparison.txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    toast.success("Comparison report downloaded successfully");
  };
  
  const copyComparison = () => {
    let content = "FD VS DEBT FUND COMPARISON\n\n";
    
    content += `Investment: ${formatCurrency(formData.investmentAmount)} for ${formData.investmentDuration} years\n\n`;
    
    if (bestFD && bestDebtFund) {
      content += `Best FD: ${bestFD.name} @ ${bestFD.fdRate}% - Final Value: ${formatCurrency(bestFD.postTaxMaturityValue)}\n`;
      content += `Best Debt Fund: ${bestDebtFund.name} - Final Value: ${formatCurrency(bestDebtFund.postTaxMaturityValue)}\n\n`;
      
      const difference = bestDebtFund.postTaxMaturityValue - bestFD.postTaxMaturityValue;
      const percentageDiff = (difference / bestFD.postTaxMaturityValue) * 100;
      
      content += `Recommendation: ${difference > 0 ? "Debt Fund" : "Fixed Deposit"} is better by ${formatCurrency(Math.abs(difference))} (${Math.abs(percentageDiff).toFixed(2)}%)`;
    }
    
    navigator.clipboard.writeText(content)
      .then(() => toast.success("Comparison copied to clipboard"))
      .catch(() => toast.error("Failed to copy to clipboard"));
  };

  // Chart data
  const chartData = generateChartData();

  return (
    <div className="container mx-auto py-8 space-y-8 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">FD vs Debt Fund Comparator</h1>
          <p className="text-muted-foreground">
            Compare fixed deposits and debt mutual funds to maximize your returns
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button 
            variant="outline" 
            size="sm" 
            className="gap-1"
            onClick={copyComparison}
          >
            <Copy className="h-4 w-4" />
            Copy
          </Button>
          <Button 
            size="sm" 
            className="gap-1"
            onClick={downloadComparison}
          >
            <Download className="h-4 w-4" />
            Download Report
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
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-1 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Investment Details</CardTitle>
              <CardDescription>Enter your investment criteria</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="investmentAmount">Investment Amount</Label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="investmentAmount"
                    type="number"
                    className="pl-9"
                    value={formData.investmentAmount}
                    onChange={(e) => handleInputChange('investmentAmount', parseInt(e.target.value) || 0)}
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="investmentDuration">Investment Duration (Years)</Label>
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between text-sm">
                    <span>1 year</span>
                    <span>10 years</span>
                  </div>
                  <Slider
                    id="investmentDuration"
                    min={1}
                    max={10}
                    step={1}
                    value={[formData.investmentDuration]}
                    onValueChange={([value]) => handleInputChange('investmentDuration', value)}
                  />
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span>{formData.investmentDuration} {formData.investmentDuration === 1 ? 'year' : 'years'}</span>
                  </div>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="taxBracket">Income Tax Bracket (%)</Label>
                <Select
                  value={formData.taxBracket.toString()}
                  onValueChange={(value) => handleInputChange('taxBracket', parseInt(value))}
                >
                  <SelectTrigger id="taxBracket">
                    <Percent className="h-4 w-4 mr-2 text-muted-foreground" />
                    <SelectValue placeholder="Select tax bracket" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="10">10% - Lower Income</SelectItem>
                    <SelectItem value="20">20% - Middle Income</SelectItem>
                    <SelectItem value="30">30% - Higher Income</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-base">Include Inflation Impact</Label>
                  <p className="text-xs text-muted-foreground">
                    Calculate real returns after inflation
                  </p>
                </div>
                <Switch
                  checked={formData.includeInflation}
                  onCheckedChange={(checked) => handleInputChange('includeInflation', checked)}
                />
              </div>
              
              {formData.includeInflation && (
                <div className="space-y-2">
                  <Label htmlFor="inflationRate">Inflation Rate (%)</Label>
                  <div className="relative">
                    <Percent className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="inflationRate"
                      type="number"
                      step="0.1"
                      min="0"
                      max="15"
                      className="pl-9"
                      value={formData.inflationRate}
                      onChange={(e) => handleInputChange('inflationRate', parseFloat(e.target.value) || 0)}
                    />
                  </div>
                </div>
              )}
              
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-base">Advanced Options</Label>
                  <p className="text-xs text-muted-foreground">
                    Show additional investment settings
                  </p>
                </div>
                <Switch
                  checked={formData.advancedOptions}
                  onCheckedChange={(checked) => handleInputChange('advancedOptions', checked)}
                />
              </div>
              
              {formData.advancedOptions && (
                <div className="space-y-4 p-4 bg-muted/30 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-sm">Reinvest FD Interest</Label>
                      <p className="text-xs text-muted-foreground">
                        Compound interest for FDs
                      </p>
                    </div>
                    <Switch
                      checked={formData.reinvestInterest}
                      onCheckedChange={(checked) => handleInputChange('reinvestInterest', checked)}
                    />
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Key Differences</CardTitle>
              <CardDescription>FD vs Debt Fund comparison</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <div className="space-y-1">
                <h4 className="font-medium">Taxation</h4>
                <p className="text-muted-foreground">
                  FD interest is taxed at your income tax rate. Debt funds held over 3 years enjoy 20% tax with indexation benefit.
                </p>
              </div>
              
              <div className="space-y-1">
                <h4 className="font-medium">Liquidity</h4>
                <p className="text-muted-foreground">
                  FDs have penalties for early withdrawal. Debt funds typically allow redemption with no/minimal exit load.
                </p>
              </div>
              
              <div className="space-y-1">
                <h4 className="font-medium">Returns</h4>
                <p className="text-muted-foreground">
                  FD returns are fixed. Debt fund returns can vary based on interest rate movements and fund management.
                </p>
              </div>
              
              <div className="space-y-1">
                <h4 className="font-medium">Risk</h4>
                <p className="text-muted-foreground">
                  FDs have virtually no risk (except bank failure). Debt funds carry interest rate and credit risk.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
        
        <div className="md:col-span-3 space-y-6">
          <Tabs defaultValue="summary" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="summary">Summary</TabsTrigger>
              <TabsTrigger value="details">Detailed Comparison</TabsTrigger>
              <TabsTrigger value="chart">Growth Chart</TabsTrigger>
            </TabsList>
            
            {/* Summary Tab */}
            <TabsContent value="summary">
              <Card>
                <CardHeader>
                  <CardTitle>Comparison Summary</CardTitle>
                  <CardDescription>
                    Quick view of the best options based on your investment parameters
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {bestFD && bestDebtFund ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="p-4 border rounded-lg space-y-4">
                        <div className="flex items-center justify-between">
                          <h3 className="font-medium">Best Fixed Deposit</h3>
                          <div className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded text-xs">
                            {bestFD.fdRate}% p.a.
                          </div>
                        </div>
                        
                        <div>
                          <p className="text-lg font-bold">{bestFD.name} Bank FD</p>
                          <p className="text-sm text-muted-foreground">
                            {formData.investmentDuration} {formData.investmentDuration === 1 ? 'year' : 'years'} at {bestFD.fdRate}% interest rate
                          </p>
                        </div>
                        
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span className="text-sm">Investment Amount</span>
                            <span className="font-medium">{formatCurrency(formData.investmentAmount)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm">Total Interest</span>
                            <span className="font-medium">{formatCurrency(bestFD.interest)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm">Tax on Interest</span>
                            <span className="font-medium">{formatCurrency(bestFD.taxAmount)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm">Post-Tax Maturity Value</span>
                            <span className="font-medium">{formatCurrency(bestFD.postTaxMaturityValue)}</span>
                          </div>
                          {formData.includeInflation && (
                            <div className="flex justify-between">
                              <span className="text-sm">Inflation-Adjusted Value</span>
                              <span className="font-medium">{formatCurrency(bestFD.inflationAdjustedValue)}</span>
                            </div>
                          )}
                        </div>
                        
                        <div className="p-3 bg-blue-50 dark:bg-blue-950 rounded-md">
                          <p className="text-sm font-medium text-blue-700 dark:text-blue-300">Net Effective Return</p>
                          <p className="text-2xl font-bold text-blue-700 dark:text-blue-300">
                            {(((bestFD.postTaxMaturityValue / formData.investmentAmount) ** (1/formData.investmentDuration)) - 1) * 100}%
                          </p>
                          <p className="text-xs text-blue-600 dark:text-blue-400">
                            Annualized post-tax return
                          </p>
                        </div>
                      </div>
                      
                      <div className="p-4 border rounded-lg space-y-4">
                        <div className="flex items-center justify-between">
                          <h3 className="font-medium">Best Debt Fund</h3>
                          <div className="px-2 py-1 bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 rounded text-xs">
                            {bestDebtFund.ytm}% YTM
                          </div>
                        </div>
                        
                        <div>
                          <p className="text-lg font-bold">{bestDebtFund.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {bestDebtFund.type} | Expense Ratio: {bestDebtFund.expense}%
                          </p>
                        </div>
                        
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span className="text-sm">Investment Amount</span>
                            <span className="font-medium">{formatCurrency(formData.investmentAmount)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm">Total Growth</span>
                            <span className="font-medium">{formatCurrency(bestDebtFund.growth)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm">Tax on Growth</span>
                            <span className="font-medium">{formatCurrency(bestDebtFund.taxAmount)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm">Post-Tax Maturity Value</span>
                            <span className="font-medium">{formatCurrency(bestDebtFund.postTaxMaturityValue)}</span>
                          </div>
                          {formData.includeInflation && (
                            <div className="flex justify-between">
                              <span className="text-sm">Inflation-Adjusted Value</span>
                              <span className="font-medium">{formatCurrency(bestDebtFund.inflationAdjustedValue)}</span>
                            </div>
                          )}
                        </div>
                        
                        <div className="p-3 bg-green-50 dark:bg-green-950 rounded-md">
                          <p className="text-sm font-medium text-green-700 dark:text-green-300">Net Effective Return</p>
                          <p className="text-2xl font-bold text-green-700 dark:text-green-300">
                            {(((bestDebtFund.postTaxMaturityValue / formData.investmentAmount) ** (1/formData.investmentDuration)) - 1) * 100}%
                          </p>
                          <p className="text-xs text-green-600 dark:text-green-400">
                            Annualized post-tax return
                          </p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="p-8 text-center">
                      <p className="text-muted-foreground">Please select at least one FD and one debt fund to compare.</p>
                    </div>
                  )}
                  
                  {bestFD && bestDebtFund && (
                    <div className="p-6 border rounded-lg">
                      <h3 className="text-xl font-medium mb-4">Final Verdict</h3>
                      
                      <div className="flex items-center justify-center my-6">
                        <div className="text-center px-6">
                          <p className="text-lg font-medium">{bestFD.name} FD</p>
                          <p className="text-2xl font-bold">{formatCurrency(bestFD.postTaxMaturityValue)}</p>
                        </div>
                        
                        <div className="px-6">
                          <ArrowRight className={`h-12 w-12 ${bestFD.postTaxMaturityValue > bestDebtFund.postTaxMaturityValue ? 'text-blue-500' : bestDebtFund.postTaxMaturityValue > bestFD.postTaxMaturityValue ? 'text-green-500' : 'text-muted-foreground'}`} />
                        </div>
                        
                        <div className="text-center px-6">
                          <p className="text-lg font-medium">{bestDebtFund.name}</p>
                          <p className="text-2xl font-bold">{formatCurrency(bestDebtFund.postTaxMaturityValue)}</p>
                        </div>
                      </div>
                      
                      <div className="p-4 bg-muted/30 rounded-lg">
                        <h4 className="font-medium text-lg mb-2">Recommendation</h4>
                        
                        {bestDebtFund.postTaxMaturityValue > bestFD.postTaxMaturityValue ? (
                          <div className="space-y-2">
                            <p>
                              <span className="font-bold text-green-600 dark:text-green-400">Debt Fund</span> offers better returns by {formatCurrency(bestDebtFund.postTaxMaturityValue - bestFD.postTaxMaturityValue)} ({((bestDebtFund.postTaxMaturityValue - bestFD.postTaxMaturityValue) / bestFD.postTaxMaturityValue * 100).toFixed(2)}%)
                            </p>
                            
                            <p className="text-sm text-muted-foreground">
                              {formData.investmentDuration >= 3 
                                ? "For your investment period of 3+ years, debt funds have a significant tax advantage due to indexation benefits on long-term capital gains." 
                                : "Despite the short-term capital gains tax, the higher yield of the debt fund compensates for the tax inefficiency."}
                            </p>
                          </div>
                        ) : bestFD.postTaxMaturityValue > bestDebtFund.postTaxMaturityValue ? (
                          <div className="space-y-2">
                            <p>
                              <span className="font-bold text-blue-600 dark:text-blue-400">Fixed Deposit</span> offers better returns by {formatCurrency(bestFD.postTaxMaturityValue - bestDebtFund.postTaxMaturityValue)} ({((bestFD.postTaxMaturityValue - bestDebtFund.postTaxMaturityValue) / bestDebtFund.postTaxMaturityValue * 100).toFixed(2)}%)
                            </p>
                            
                            <p className="text-sm text-muted-foreground">
                              {formData.investmentDuration < 3 
                                ? "For your short investment horizon, the guaranteed returns and lower risk of FDs make them more suitable." 
                                : "In this specific scenario, the higher interest rate offered by the FD outweighs the tax advantages of debt funds."}
                            </p>
                          </div>
                        ) : (
                          <p>Both options provide equivalent returns. Consider other factors like liquidity needs and risk tolerance.</p>
                        )}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
            
            {/* Detailed Comparison Tab */}
            <TabsContent value="details">
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Fixed Deposits</CardTitle>
                    <CardDescription>Compare various bank FD options</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="border rounded-md">
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead className="w-[50px]">Compare</TableHead>
                              <TableHead>Bank</TableHead>
                              <TableHead className="text-right">Interest Rate</TableHead>
                              <TableHead className="text-right">Maturity Value</TableHead>
                              <TableHead className="text-right">Post-Tax Returns</TableHead>
                              {formData.includeInflation && (
                                <TableHead className="text-right">Real Value</TableHead>
                              )}
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {banks.map((bank) => {
                              const result = fdResults.find(fd => fd.id === bank.id);
                              
                              return (
                                <TableRow key={bank.id}>
                                  <TableCell>
                                    <Switch
                                      checked={bank.active}
                                      onCheckedChange={() => handleBankToggle(bank.id)}
                                    />
                                  </TableCell>
                                  <TableCell>
                                    <div className="font-medium">{bank.name} Bank</div>
                                  </TableCell>
                                  <TableCell className="text-right">
                                    {bank.fdRate}%
                                  </TableCell>
                                  <TableCell className="text-right">
                                    {bank.active && result 
                                      ? formatCurrency(result.maturityValue)
                                      : "-"
                                    }
                                  </TableCell>
                                  <TableCell className="text-right">
                                    {bank.active && result 
                                      ? formatCurrency(result.postTaxMaturityValue) 
                                      : "-"
                                    }
                                  </TableCell>
                                  {formData.includeInflation && (
                                    <TableCell className="text-right">
                                      {bank.active && result 
                                        ? formatCurrency(result.inflationAdjustedValue)
                                        : "-"
                                      }
                                    </TableCell>
                                  )}
                                </TableRow>
                              );
                            })}
                          </TableBody>
                        </Table>
                      </div>
                      
                      <div className="p-4 bg-muted/30 rounded-lg flex flex-col sm:flex-row gap-2 justify-between">
                        <div className="flex items-center gap-2">
                          <Info className="h-5 w-5 text-blue-500 flex-shrink-0" />
                          <p className="text-sm text-muted-foreground">
                            {formData.reinvestInterest 
                              ? "Interest is being reinvested (compound interest)" 
                              : "Interest is not being reinvested (simple interest)"}
                          </p>
                        </div>
                        
                        <Button variant="outline" size="sm" className="gap-1" onClick={() => handleInputChange('reinvestInterest', !formData.reinvestInterest)}>
                          <ArrowDownUp className="h-4 w-4" />
                          <span>Switch Interest Mode</span>
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle>Debt Mutual Funds</CardTitle>
                    <CardDescription>Compare various debt fund options</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="border rounded-md">
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead className="w-[50px]">Compare</TableHead>
                              <TableHead>Fund Name</TableHead>
                              <TableHead>Type</TableHead>
                              <TableHead className="text-right">YTM</TableHead>
                              <TableHead className="text-right">Expense Ratio</TableHead>
                              <TableHead className="text-right">Post-Tax Returns</TableHead>
                              {formData.includeInflation && (
                                <TableHead className="text-right">Real Value</TableHead>
                              )}
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {debtFunds.map((fund) => {
                              const result = debtFundResults.find(df => df.id === fund.id);
                              
                              return (
                                <TableRow key={fund.id}>
                                  <TableCell>
                                    <Switch
                                      checked={fund.active}
                                      onCheckedChange={() => handleFundToggle(fund.id)}
                                    />
                                  </TableCell>
                                  <TableCell>
                                    <div className="font-medium">{fund.name}</div>
                                  </TableCell>
                                  <TableCell>
                                    <div className="px-2 py-0.5 bg-muted rounded-full text-xs w-fit">
                                      {fund.type}
                                    </div>
                                  </TableCell>
                                  <TableCell className="text-right">
                                    {fund.ytm}%
                                  </TableCell>
                                  <TableCell className="text-right">
                                    {fund.expense}%
                                  </TableCell>
                                  <TableCell className="text-right">
                                    {fund.active && result 
                                      ? formatCurrency(result.postTaxMaturityValue)
                                      : "-"
                                    }
                                  </TableCell>
                                  {formData.includeInflation && (
                                    <TableCell className="text-right">
                                      {fund.active && result 
                                        ? formatCurrency(result.inflationAdjustedValue)
                                        : "-"
                                      }
                                    </TableCell>
                                  )}
                                </TableRow>
                              );
                            })}
                          </TableBody>
                        </Table>
                      </div>
                      
                      <div className="p-4 bg-blue-50 dark:bg-blue-950 rounded-lg">
                        <div className="flex gap-2">
                          <Info className="h-5 w-5 text-blue-500 flex-shrink-0" />
                          <div>
                            <h4 className="text-sm font-medium text-blue-700 dark:text-blue-300">Tax Impact on Debt Funds</h4>
                            <p className="text-xs text-blue-600 dark:text-blue-400">
                              {formData.investmentDuration >= 3
                                ? `For your ${formData.investmentDuration}-year investment, debt funds qualify for long-term capital gains tax (20% with indexation), which is typically more tax-efficient than FDs.`
                                : `For your ${formData.investmentDuration}-year investment, debt funds are subject to short-term capital gains tax at your income tax rate (${formData.taxBracket}%), similar to FDs.`}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                {formData.investmentDuration >= 3 && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Indexation Benefit Analysis</CardTitle>
                      <CardDescription>How inflation indexation reduces your tax burden</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-6">
                        <div className="p-4 bg-muted/30 rounded-lg">
                          <h3 className="font-medium mb-2">What is Indexation?</h3>
                          <p className="text-sm text-muted-foreground">
                            Indexation adjusts your purchase cost for inflation, reducing the taxable gains on debt funds. 
                            This leads to significant tax savings for investments held for 3+ years.
                          </p>
                        </div>
                        
                        {bestDebtFund && formData.investmentDuration >= 3 && (
                          <div className="border rounded-md">
                            <Table>
                              <TableHeader>
                                <TableRow>
                                  <TableHead>Indexation Parameter</TableHead>
                                  <TableHead className="text-right">Value</TableHead>
                                </TableRow>
                              </TableHeader>
                              <TableBody>
                                <TableRow>
                                  <TableCell>Original Investment</TableCell>
                                  <TableCell className="text-right">{formatCurrency(formData.investmentAmount)}</TableCell>
                                </TableRow>
                                <TableRow>
                                  <TableCell>Growth After {formData.investmentDuration} Years</TableCell>
                                  <TableCell className="text-right">{formatCurrency(bestDebtFund.maturityValue - formData.investmentAmount)}</TableCell>
                                </TableRow>
                                <TableRow>
                                  <TableCell>Maturity Value</TableCell>
                                  <TableCell className="text-right">{formatCurrency(bestDebtFund.maturityValue)}</TableCell>
                                </TableRow>
                                <TableRow>
                                  <TableCell className="font-medium">Indexed Cost of Acquisition</TableCell>
                                  <TableCell className="text-right font-medium">{formatCurrency(bestDebtFund.indexedCost)}</TableCell>
                                </TableRow>
                                <TableRow>
                                  <TableCell>Indexed Capital Gain</TableCell>
                                  <TableCell className="text-right">{formatCurrency(bestDebtFund.indexedGain)}</TableCell>
                                </TableRow>
                                <TableRow>
                                  <TableCell>Tax on Indexed Gain (20%)</TableCell>
                                  <TableCell className="text-right">{formatCurrency(bestDebtFund.taxAmount)}</TableCell>
                                </TableRow>
                                <TableRow>
                                  <TableCell className="font-medium">Post-Tax Value</TableCell>
                                  <TableCell className="text-right font-medium">{formatCurrency(bestDebtFund.postTaxMaturityValue)}</TableCell>
                                </TableRow>
                              </TableBody>
                            </Table>
                          </div>
                        )}
                        
                        {bestDebtFund && bestFD && formData.investmentDuration >= 3 && (
                          <div className="p-4 border rounded-lg">
                            <h3 className="font-medium mb-2">Tax Savings Analysis</h3>
                            
                            <div className="space-y-2 mb-4">
                              <p className="text-sm">
                                <strong>Without Indexation:</strong> Tax would be {formatCurrency((bestDebtFund.maturityValue - formData.investmentAmount) * (formData.taxBracket / 100))} ({formData.taxBracket}% of total gain)
                              </p>
                              <p className="text-sm">
                                <strong>With Indexation:</strong> Tax is only {formatCurrency(bestDebtFund.taxAmount)} (20% of indexed gain)
                              </p>
                              <p className="text-sm font-medium">
                                <strong>Tax Savings:</strong> {formatCurrency((bestDebtFund.maturityValue - formData.investmentAmount) * (formData.taxBracket / 100) - bestDebtFund.taxAmount)}
                              </p>
                            </div>
                            
                            <div className="p-3 bg-green-50 dark:bg-green-950 rounded-md">
                              <p className="text-sm">
                                Indexation effectively reduced your tax burden by {(((bestDebtFund.maturityValue - formData.investmentAmount) * (formData.taxBracket / 100) - bestDebtFund.taxAmount) / ((bestDebtFund.maturityValue - formData.investmentAmount) * (formData.taxBracket / 100)) * 100).toFixed(1)}%
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            </TabsContent>
            
            {/* Growth Chart Tab */}
            <TabsContent value="chart">
              <Card>
                <CardHeader>
                  <CardTitle>Investment Growth Comparison</CardTitle>
                  <CardDescription>Visualize how your investment grows over time</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-96">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart
                        data={chartData}
                        margin={{ top: 5, right: 30, left: 20, bottom: 25 }}
                      >
                        <CartesianGrid strokeDasharray="3 3" opacity={0.4} />
                        <XAxis 
                          dataKey="year"
                          label={{ 
                            value: "Years", 
                            position: "bottom",
                            offset: 0
                          }}
                        />
                        <YAxis 
                          tickFormatter={(value) => `$${value >= 1000 ? (value / 1000).toFixed(0) + 'k' : value}`}
                          label={{ 
                            value: "Investment Value", 
                            angle: -90, 
                            position: "insideLeft" 
                          }}
                        />
                        <Tooltip 
                          formatter={(value) => [`$${Number(value).toLocaleString()}`, "Value"]}
                          labelFormatter={(label) => `Year ${label}`}
                        />
                        <Legend />
                        
                        {fdResults.map(fd => (
                          <Line 
                            key={`fd_${fd.id}`}
                            type="monotone" 
                            dataKey={`fd_${fd.id}`} 
                            name={`${fd.name} FD`}
                            stroke="#3b82f6" 
                            strokeWidth={2}
                            dot={false}
                            strokeOpacity={0.8}
                          />
                        ))}
                        
                        {debtFundResults.map(fund => (
                          <Line 
                            key={`fund_${fund.id}`}
                            type="monotone" 
                            dataKey={`fund_${fund.id}`} 
                            name={`${fund.name}`}
                            stroke="#22c55e" 
                            strokeWidth={2}
                            dot={false}
                            strokeOpacity={0.8}
                          />
                        ))}
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                  
                  <div className="mt-6 p-4 bg-muted/30 rounded-lg flex items-center gap-3">
                    <BarChart className="h-8 w-8 text-primary" />
                    <div>
                      <h3 className="font-medium">Growth Projection Notes</h3>
                      <p className="text-sm text-muted-foreground">
                        The chart shows pre-tax growth. Final values will be affected by taxation, which heavily favors debt funds for longer durations (3+ years) due to indexation benefits.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default FdVsDebtComparator;
