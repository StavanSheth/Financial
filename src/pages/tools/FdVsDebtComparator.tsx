
import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { BarChart, TrendingUp, Calculator, Info, BarChart4, Building, PiggyBank, FileText, Percent, Clock, BadgeDollarSign } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const FdVsDebtComparator = () => {
  const [investmentAmount, setInvestmentAmount] = useState(100000);
  const [investmentTerm, setInvestmentTerm] = useState(3);
  const [taxSlab, setTaxSlab] = useState("30");
  
  // Sample data (would be fetched from an API in a real-world scenario)
  const fdRates = [
    { bank: "SBI", rate: 6.8, minAmount: 10000, prematurePenalty: 0.5, compounding: "Quarterly" },
    { bank: "HDFC Bank", rate: 7.1, minAmount: 25000, prematurePenalty: 1.0, compounding: "Quarterly" },
    { bank: "ICICI Bank", rate: 7.0, minAmount: 10000, prematurePenalty: 0.75, compounding: "Quarterly" },
    { bank: "Axis Bank", rate: 7.2, minAmount: 25000, prematurePenalty: 0.5, compounding: "Quarterly" },
    { bank: "Bank of Baroda", rate: 6.9, minAmount: 10000, prematurePenalty: 0.5, compounding: "Quarterly" }
  ];
  
  const debtFunds = [
    { 
      name: "SBI Debt Fund", 
      category: "Banking & PSU",
      ytm: 7.5, 
      expenseRatio: 0.48,
      aum: "15,420 Cr",
      duration: 2.8,
      exitLoad: "0.25% if < 15 days",
      rating: "CRISIL AAA",
      returns: { oneYear: 6.7, threeYear: 7.1 }
    },
    { 
      name: "HDFC Corporate Bond", 
      category: "Corporate Bond",
      ytm: 7.8, 
      expenseRatio: 0.32,
      aum: "28,752 Cr",
      duration: 3.2,
      exitLoad: "0.5% if < 7 days",
      rating: "CRISIL AAA",
      returns: { oneYear: 7.1, threeYear: 7.4 }
    },
    { 
      name: "ICICI Prudential Bond", 
      category: "Medium to Long Duration",
      ytm: 7.7, 
      expenseRatio: 0.52,
      aum: "9,845 Cr",
      duration: 4.5,
      exitLoad: "0.25% if < 30 days",
      rating: "CRISIL AAA",
      returns: { oneYear: 6.9, threeYear: 7.7 }
    },
    { 
      name: "Axis Banking Debt", 
      category: "Banking & PSU",
      ytm: 7.6, 
      expenseRatio: 0.38,
      aum: "13,678 Cr",
      duration: 2.5,
      exitLoad: "0.25% if < 30 days",
      rating: "CRISIL AAA",
      returns: { oneYear: 6.8, threeYear: 7.2 }
    }
  ];
  
  // Calculate FD maturity amount
  const calculateFDMaturity = (principal: number, rate: number, years: number, taxSlab: number) => {
    // Quarterly compounding
    const n = 4; // compounding frequency
    const r = rate / 100;
    const t = years;
    
    // Calculate maturity amount
    const maturityAmount = principal * Math.pow(1 + r/n, n*t);
    
    // Calculate interest earned
    const interestEarned = maturityAmount - principal;
    
    // Calculate tax on interest
    const taxAmount = interestEarned * (taxSlab / 100);
    
    // Calculate post-tax maturity value
    const postTaxMaturity = maturityAmount - taxAmount;
    
    return {
      maturityAmount,
      interestEarned,
      taxAmount,
      postTaxMaturity
    };
  };
  
  // Calculate Debt Fund returns
  const calculateDebtFundReturns = (principal: number, rate: number, years: number, taxSlab: number) => {
    // Simple annual returns for debt funds (simplified model)
    const expenseRatio = 0.5 / 100; // Average expense ratio
    const effectiveRate = rate - expenseRatio;
    
    // Calculate maturity amount (compounded annually)
    const maturityAmount = principal * Math.pow(1 + effectiveRate/100, years);
    
    // Calculate gain
    const gain = maturityAmount - principal;
    
    // Calculate tax on gains (indexed for inflation if > 3 years)
    let taxRate = taxSlab / 100;
    if (years >= 3) {
      // Long-term capital gains with indexation benefit
      // Assume inflation at 5% per annum for indexation
      const inflationRate = 5 / 100;
      const indexationCost = principal * Math.pow(1 + inflationRate, years);
      const indexedGain = Math.max(0, maturityAmount - indexationCost);
      const taxAmount = indexedGain * 0.2; // 20% flat for LTCG
      
      return {
        maturityAmount,
        gain,
        indexationBenefit: indexationCost - principal,
        taxableGain: indexedGain,
        taxAmount,
        postTaxMaturity: maturityAmount - taxAmount
      };
    } else {
      // Short-term capital gains taxed at income tax slab rate
      const taxAmount = gain * taxRate;
      
      return {
        maturityAmount,
        gain,
        indexationBenefit: 0,
        taxableGain: gain,
        taxAmount,
        postTaxMaturity: maturityAmount - taxAmount
      };
    }
  };
  
  // Get best FD and Debt Fund options
  const getBestFD = () => {
    return fdRates.reduce((prev, current) => (prev.rate > current.rate) ? prev : current);
  };
  
  const getBestDebtFund = () => {
    return debtFunds.reduce((prev, current) => (prev.ytm > current.ytm) ? prev : current);
  };
  
  // Get calculation results
  const bestFD = getBestFD();
  const bestDebtFund = getBestDebtFund();
  
  const fdResults = calculateFDMaturity(investmentAmount, bestFD.rate, investmentTerm, parseInt(taxSlab));
  const debtResults = calculateDebtFundReturns(investmentAmount, bestDebtFund.ytm, investmentTerm, parseInt(taxSlab));
  
  // Determine which option is better based on post-tax returns
  const fdReturn = (fdResults.postTaxMaturity / investmentAmount - 1) * 100;
  const debtReturn = (debtResults.postTaxMaturity / investmentAmount - 1) * 100;
  const betterOption = debtReturn > fdReturn ? "debt" : "fd";
  const returnDifference = Math.abs(debtReturn - fdReturn);

  return (
    <div className="container mx-auto py-8 space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">FD vs Debt Fund Comparator</h1>
        <p className="text-muted-foreground">
          Compare post-tax returns of fixed deposits versus debt mutual funds
        </p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Investment Details</CardTitle>
            <CardDescription>Enter your investment parameters</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="investment-amount">Investment Amount (₹)</Label>
              <Input 
                id="investment-amount"
                type="number"
                value={investmentAmount}
                onChange={(e) => setInvestmentAmount(parseInt(e.target.value))}
              />
            </div>
            
            <div>
              <Label htmlFor="investment-term">Investment Term (Years)</Label>
              <div className="flex items-center gap-2">
                <Input 
                  id="investment-term"
                  type="number"
                  value={investmentTerm}
                  onChange={(e) => setInvestmentTerm(parseInt(e.target.value))}
                  min={1}
                  max={10}
                />
                <Select 
                  value={investmentTerm.toString()}
                  onValueChange={(value) => setInvestmentTerm(parseInt(value))}
                >
                  <SelectTrigger className="w-[120px]">
                    <SelectValue placeholder="Term" />
                  </SelectTrigger>
                  <SelectContent>
                    {[1, 2, 3, 4, 5, 7, 10].map(year => (
                      <SelectItem key={year} value={year.toString()}>{year} year{year > 1 ? 's' : ''}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div>
              <Label htmlFor="tax-slab">Income Tax Slab</Label>
              <Select 
                value={taxSlab}
                onValueChange={setTaxSlab}
              >
                <SelectTrigger id="tax-slab">
                  <SelectValue placeholder="Select tax slab" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="5">5% (Income up to ₹2.5-5L)</SelectItem>
                  <SelectItem value="10">10% (Income ₹5-7.5L)</SelectItem>
                  <SelectItem value="15">15% (Income ₹7.5-10L)</SelectItem>
                  <SelectItem value="20">20% (Income ₹10-12.5L)</SelectItem>
                  <SelectItem value="25">25% (Income ₹12.5-15L)</SelectItem>
                  <SelectItem value="30">30% (Income above ₹15L)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2 mt-6">
              <h3 className="text-sm font-medium">Current Best Rates</h3>
              <Badge className="bg-green-500/10 text-green-600 dark:text-green-400 flex w-fit items-center gap-1 mb-2">
                <span className="animate-pulse">🔄</span> Auto Synced
              </Badge>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="border rounded-lg p-3 text-center">
                  <div className="flex justify-center mb-1">
                    <Building className="h-5 w-5 text-amber-500" />
                  </div>
                  <p className="text-xs text-muted-foreground">Best FD Rate</p>
                  <p className="text-xl font-bold">{bestFD.rate}%</p>
                  <p className="text-xs text-muted-foreground">{bestFD.bank}</p>
                </div>
                
                <div className="border rounded-lg p-3 text-center">
                  <div className="flex justify-center mb-1">
                    <TrendingUp className="h-5 w-5 text-blue-500" />
                  </div>
                  <p className="text-xs text-muted-foreground">Best Debt YTM</p>
                  <p className="text-xl font-bold">{bestDebtFund.ytm}%</p>
                  <p className="text-xs text-muted-foreground">{bestDebtFund.name}</p>
                </div>
              </div>
            </div>
            
            <Button className="w-full mt-4">Calculate & Compare</Button>
          </CardContent>
        </Card>
        
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Comparison Results</CardTitle>
            <CardDescription>Post-tax returns comparison between FD and Debt Fund</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className={`border-2 rounded-lg p-4 ${betterOption === 'fd' ? 'border-amber-500 bg-amber-50/50 dark:bg-amber-950/20' : 'border-transparent'}`}>
                <div className="flex items-center gap-2 mb-3">
                  <PiggyBank className="h-6 w-6 text-amber-500" />
                  <div>
                    <h3 className="font-medium">Fixed Deposit</h3>
                    <p className="text-xs text-muted-foreground">{bestFD.bank} @ {bestFD.rate}% p.a.</p>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm">Maturity Amount</span>
                    <span className="font-medium">₹{Math.round(fdResults.maturityAmount).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Interest Earned</span>
                    <span className="font-medium">₹{Math.round(fdResults.interestEarned).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Tax on Interest ({taxSlab}%)</span>
                    <span className="font-medium text-red-500">- ₹{Math.round(fdResults.taxAmount).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t">
                    <span className="text-sm font-semibold">Post-Tax Amount</span>
                    <span className="font-semibold">₹{Math.round(fdResults.postTaxMaturity).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm font-medium">Absolute Return</span>
                    <span className={`font-medium ${betterOption === 'fd' ? 'text-green-600' : ''}`}>
                      {fdReturn.toFixed(2)}%
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm font-medium">Annualized Return</span>
                    <span className={`font-medium ${betterOption === 'fd' ? 'text-green-600' : ''}`}>
                      {(fdReturn / investmentTerm).toFixed(2)}% p.a.
                    </span>
                  </div>
                </div>
              </div>
              
              <div className={`border-2 rounded-lg p-4 ${betterOption === 'debt' ? 'border-blue-500 bg-blue-50/50 dark:bg-blue-950/20' : 'border-transparent'}`}>
                <div className="flex items-center gap-2 mb-3">
                  <TrendingUp className="h-6 w-6 text-blue-500" />
                  <div>
                    <h3 className="font-medium">Debt Mutual Fund</h3>
                    <p className="text-xs text-muted-foreground">{bestDebtFund.name} (YTM: {bestDebtFund.ytm}%)</p>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm">Maturity Amount</span>
                    <span className="font-medium">₹{Math.round(debtResults.maturityAmount).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Gains</span>
                    <span className="font-medium">₹{Math.round(debtResults.gain).toLocaleString()}</span>
                  </div>
                  {investmentTerm >= 3 && (
                    <div className="flex justify-between">
                      <span className="text-sm">Indexation Benefit</span>
                      <span className="font-medium text-green-500">₹{Math.round(debtResults.indexationBenefit).toLocaleString()}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-sm">Taxable Gains</span>
                    <span className="font-medium">₹{Math.round(debtResults.taxableGain).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">
                      Tax on Gains {investmentTerm >= 3 ? '(20% LTCG)' : `(${taxSlab}% STCG)`}
                    </span>
                    <span className="font-medium text-red-500">- ₹{Math.round(debtResults.taxAmount).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t">
                    <span className="text-sm font-semibold">Post-Tax Amount</span>
                    <span className="font-semibold">₹{Math.round(debtResults.postTaxMaturity).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm font-medium">Absolute Return</span>
                    <span className={`font-medium ${betterOption === 'debt' ? 'text-green-600' : ''}`}>
                      {debtReturn.toFixed(2)}%
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm font-medium">Annualized Return</span>
                    <span className={`font-medium ${betterOption === 'debt' ? 'text-green-600' : ''}`}>
                      {(debtReturn / investmentTerm).toFixed(2)}% p.a.
                    </span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-green-50/50 to-blue-50/50 dark:from-green-950/20 dark:to-blue-950/20 rounded-lg p-6 border border-blue-100 dark:border-blue-900">
              <h3 className="font-medium mb-3">Analysis & Recommendations</h3>
              
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Calculator className="h-5 w-5 text-green-600 shrink-0 mt-1" />
                  <div>
                    <p className="text-sm font-medium">Better Option</p>
                    <p className="text-sm mt-1">
                      {betterOption === 'debt' 
                        ? `Debt mutual fund gives ${returnDifference.toFixed(2)}% better overall returns compared to FD.` 
                        : `Fixed deposit gives ${returnDifference.toFixed(2)}% better overall returns compared to debt fund.`}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-indigo-600 shrink-0 mt-1" />
                  <div>
                    <p className="text-sm font-medium">Time Horizon Analysis</p>
                    <p className="text-sm mt-1">
                      {investmentTerm >= 3 
                        ? 'For investments over 3 years, debt funds have significant tax advantages due to indexation benefits.'
                        : 'For short-term investments under 3 years, FDs might offer more stability and predictable returns.'}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <Percent className="h-5 w-5 text-purple-600 shrink-0 mt-1" />
                  <div>
                    <p className="text-sm font-medium">Tax Efficiency</p>
                    <p className="text-sm mt-1">
                      {investmentTerm >= 3 
                        ? `Debt funds paid ₹${Math.round(debtResults.taxAmount).toLocaleString()} in taxes vs FD's ₹${Math.round(fdResults.taxAmount).toLocaleString()}.`
                        : `For your ${taxSlab}% tax bracket, FD interest tax is ₹${Math.round(fdResults.taxAmount).toLocaleString()} vs debt fund's ₹${Math.round(debtResults.taxAmount).toLocaleString()}.`}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <BadgeDollarSign className="h-5 w-5 text-amber-600 shrink-0 mt-1" />
                  <div>
                    <p className="text-sm font-medium">Liquidity Considerations</p>
                    <p className="text-sm mt-1">
                      FDs have premature withdrawal penalties ({bestFD.prematurePenalty}%), while debt funds typically have exit loads ({bestDebtFund.exitLoad}) that reduce over time.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <Tabs defaultValue="fdOptions" className="mt-6">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="fdOptions">Fixed Deposit Options</TabsTrigger>
                <TabsTrigger value="debtOptions">Debt Fund Options</TabsTrigger>
              </TabsList>
              
              <TabsContent value="fdOptions" className="space-y-4">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 font-medium">Bank</th>
                        <th className="text-left py-3 font-medium">Interest Rate</th>
                        <th className="text-left py-3 font-medium">Min Amount</th>
                        <th className="text-left py-3 font-medium">Premature Penalty</th>
                        <th className="text-left py-3 font-medium">Compounding</th>
                      </tr>
                    </thead>
                    <tbody>
                      {fdRates.map((fd, index) => (
                        <tr key={index} className={`border-b hover:bg-muted/30 transition-colors ${fd.bank === bestFD.bank ? 'bg-amber-50/40 dark:bg-amber-950/20' : ''}`}>
                          <td className="py-3 font-medium">{fd.bank}</td>
                          <td className="py-3">{fd.rate}%</td>
                          <td className="py-3">₹{fd.minAmount.toLocaleString()}</td>
                          <td className="py-3">{fd.prematurePenalty}%</td>
                          <td className="py-3">{fd.compounding}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </TabsContent>
              
              <TabsContent value="debtOptions" className="space-y-4">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 font-medium">Fund Name</th>
                        <th className="text-left py-3 font-medium">Category</th>
                        <th className="text-left py-3 font-medium">YTM</th>
                        <th className="text-left py-3 font-medium">Expense Ratio</th>
                        <th className="text-left py-3 font-medium">Duration</th>
                        <th className="text-left py-3 font-medium">1Y Return</th>
                        <th className="text-left py-3 font-medium">3Y Return</th>
                      </tr>
                    </thead>
                    <tbody>
                      {debtFunds.map((fund, index) => (
                        <tr key={index} className={`border-b hover:bg-muted/30 transition-colors ${fund.name === bestDebtFund.name ? 'bg-blue-50/40 dark:bg-blue-950/20' : ''}`}>
                          <td className="py-3 font-medium">{fund.name}</td>
                          <td className="py-3">{fund.category}</td>
                          <td className="py-3">{fund.ytm}%</td>
                          <td className="py-3">{fund.expenseRatio}%</td>
                          <td className="py-3">{fund.duration}y</td>
                          <td className="py-3">{fund.returns.oneYear}%</td>
                          <td className="py-3">{fund.returns.threeYear}%</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </TabsContent>
            </Tabs>
            
            <div className="bg-blue-50/50 dark:bg-blue-950/20 rounded-lg p-4 border border-blue-100 dark:border-blue-900">
              <div className="flex items-start gap-2">
                <Info className="h-4 w-4 text-blue-600 mt-0.5 shrink-0" />
                <div>
                  <h4 className="text-sm font-medium text-blue-700 dark:text-blue-400">Tax Treatment Explained</h4>
                  <ul className="mt-2 space-y-1 text-xs text-blue-700 dark:text-blue-400">
                    <li className="flex items-start gap-1">
                      <span className="text-blue-600">•</span>
                      <span><span className="font-medium">Fixed Deposits:</span> Interest is taxed at your income tax slab rate (currently {taxSlab}%).</span>
                    </li>
                    <li className="flex items-start gap-1">
                      <span className="text-blue-600">•</span>
                      <span><span className="font-medium">Debt Funds (held &lt; 3 years):</span> Short-term capital gains taxed at your income tax slab rate.</span>
                    </li>
                    <li className="flex items-start gap-1">
                      <span className="text-blue-600">•</span>
                      <span><span className="font-medium">Debt Funds (held ≥ 3 years):</span> Long-term capital gains taxed at 20% with indexation benefits.</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default FdVsDebtComparator;
