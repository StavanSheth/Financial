
import React, { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import FdVsDebtComparison from "@/components/comparisons/FdVsDebtComparison";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { CurrencySelector } from "@/components/ui/currency-selector";
import { formatCurrency } from "@/utils/currencyUtils";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Legend } from "recharts";

const FdVsDebtComparator = () => {
  const [currency, setCurrency] = useState("INR");
  const [amount, setAmount] = useState(100000);
  const [tenure, setTenure] = useState(3);
  const [fdRate, setFdRate] = useState(6.5);
  const [debtFundReturn, setDebtFundReturn] = useState(8.0);
  const [taxBracket, setTaxBracket] = useState(30);

  const calculateReturns = () => {
    // FD calculations
    const fdMaturityAmount = amount * Math.pow(1 + fdRate / 100, tenure);
    const fdInterestEarned = fdMaturityAmount - amount;
    const fdTaxOnInterest = fdInterestEarned * (taxBracket / 100);
    const fdNetReturn = fdInterestEarned - fdTaxOnInterest;
    
    // Debt Fund calculations
    const debtFundMaturityAmount = amount * Math.pow(1 + debtFundReturn / 100, tenure);
    const debtFundGain = debtFundMaturityAmount - amount;
    // Long-term capital gains tax (assumed 10% after 3 years)
    const debtFundTax = tenure >= 3 ? debtFundGain * 0.1 : debtFundGain * (taxBracket / 100);
    const debtFundNetReturn = debtFundGain - debtFundTax;
    
    return {
      fdNetReturn,
      debtFundNetReturn,
      fdTaxPaid: fdTaxOnInterest,
      debtFundTaxPaid: debtFundTax,
      fdMaturityAmount,
      debtFundMaturityAmount,
      fdInterestEarned,
      debtFundGain
    };
  };

  const returns = calculateReturns();
  
  const chartData = [
    {
      name: "Initial Investment",
      FD: amount,
      DebtFund: amount,
    },
    {
      name: "Returns (Pre-Tax)",
      FD: returns.fdInterestEarned,
      DebtFund: returns.debtFundGain,
    },
    {
      name: "Tax Paid",
      FD: returns.fdTaxPaid,
      DebtFund: returns.debtFundTaxPaid,
    },
    {
      name: "Net Returns",
      FD: returns.fdNetReturn,
      DebtFund: returns.debtFundNetReturn,
    },
  ];

  return (
    <div className="container mx-auto py-6">
      <Tabs defaultValue="comparison" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="comparison">Comparison</TabsTrigger>
          <TabsTrigger value="calculator">Calculator</TabsTrigger>
        </TabsList>
        
        <TabsContent value="comparison" className="mt-6">
          <FdVsDebtComparison />
        </TabsContent>
        
        <TabsContent value="calculator" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Investment Parameters</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-end">
                  <CurrencySelector 
                    value={currency} 
                    onValueChange={setCurrency} 
                    className="w-[140px]" 
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="amount">Investment Amount</Label>
                  <Input
                    id="amount"
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(Number(e.target.value))}
                    className="w-full"
                  />
                  <div className="text-sm text-muted-foreground">
                    {formatCurrency(amount, currency)}
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="tenure">Investment Tenure (Years)</Label>
                  <div className="flex flex-col gap-2">
                    <Slider
                      id="tenure"
                      min={1}
                      max={10}
                      step={1}
                      value={[tenure]}
                      onValueChange={([value]) => setTenure(value)}
                    />
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>1</span>
                      <span>5</span>
                      <span>10</span>
                    </div>
                    <div className="text-center font-medium">
                      {tenure} {tenure === 1 ? 'year' : 'years'}
                    </div>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="fdRate">FD Interest Rate (%)</Label>
                  <Input
                    id="fdRate"
                    type="number"
                    step="0.1"
                    value={fdRate}
                    onChange={(e) => setFdRate(Number(e.target.value))}
                    className="w-full"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="debtFundReturn">Debt Fund Expected Return (%)</Label>
                  <Input
                    id="debtFundReturn"
                    type="number"
                    step="0.1"
                    value={debtFundReturn}
                    onChange={(e) => setDebtFundReturn(Number(e.target.value))}
                    className="w-full"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="taxBracket">Your Tax Bracket (%)</Label>
                  <div className="flex flex-col gap-2">
                    <Slider
                      id="taxBracket"
                      min={0}
                      max={30}
                      step={5}
                      value={[taxBracket]}
                      onValueChange={([value]) => setTaxBracket(value)}
                    />
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>0%</span>
                      <span>15%</span>
                      <span>30%</span>
                    </div>
                    <div className="text-center font-medium">
                      {taxBracket}%
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Returns Comparison</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <div className="text-sm text-muted-foreground">FD Maturity Amount</div>
                      <div className="text-xl font-semibold">{formatCurrency(returns.fdMaturityAmount, currency)}</div>
                    </div>
                    <div className="space-y-2">
                      <div className="text-sm text-muted-foreground">Debt Fund Maturity Amount</div>
                      <div className="text-xl font-semibold">{formatCurrency(returns.debtFundMaturityAmount, currency)}</div>
                    </div>
                    <div className="space-y-2">
                      <div className="text-sm text-muted-foreground">FD Net Return</div>
                      <div className="text-xl font-semibold">{formatCurrency(returns.fdNetReturn, currency)}</div>
                    </div>
                    <div className="space-y-2">
                      <div className="text-sm text-muted-foreground">Debt Fund Net Return</div>
                      <div className="text-xl font-semibold">{formatCurrency(returns.debtFundNetReturn, currency)}</div>
                    </div>
                    <div className="space-y-2">
                      <div className="text-sm text-muted-foreground">FD Tax Paid</div>
                      <div className="text-lg font-medium">{formatCurrency(returns.fdTaxPaid, currency)}</div>
                    </div>
                    <div className="space-y-2">
                      <div className="text-sm text-muted-foreground">Debt Fund Tax Paid</div>
                      <div className="text-lg font-medium">{formatCurrency(returns.debtFundTaxPaid, currency)}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Returns Breakdown</CardTitle>
                </CardHeader>
                <CardContent className="h-72">
                  <ChartContainer
                    config={{
                      FD: { theme: { light: "#4f46e5", dark: "#818cf8" } },
                      DebtFund: { theme: { light: "#16a34a", dark: "#4ade80" } },
                    }}
                  >
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={chartData} barGap={10}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis
                          tickFormatter={(value) => formatCurrency(value, currency, { 
                            maximumFractionDigits: 0, 
                            notation: "compact" 
                          })}
                        />
                        <ChartTooltip
                          content={
                            <ChartTooltipContent
                              formatter={(value: number) => formatCurrency(value, currency)}
                            />
                          }
                        />
                        <Legend />
                        <Bar dataKey="FD" fill="var(--color-FD)" name="Fixed Deposit" />
                        <Bar dataKey="DebtFund" fill="var(--color-DebtFund)" name="Debt Fund" />
                      </BarChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default FdVsDebtComparator;
