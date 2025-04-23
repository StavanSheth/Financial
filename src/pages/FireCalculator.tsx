import React, { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FireNumberChart } from "@/components/fire-calculator/FireNumberChart";
import { YearsToFireChart } from "@/components/fire-calculator/YearsToFireChart";
import { useFinancialSettings } from "@/context/FinancialSettingsContext";
import { CurrencySelector } from "@/components/ui/currency-selector";
import { formatCurrency } from "@/utils/currencyUtils";
import { toast } from "sonner";

const FireCalculator = () => {
  const { settings, updateSettings } = useFinancialSettings();
  
  // Form state
  const [annualExpenses, setAnnualExpenses] = useState(40000);
  const [savingsRate, setSavingsRate] = useState(30);
  const [annualIncome, setAnnualIncome] = useState(70000);
  const [investmentReturn, setInvestmentReturn] = useState(7);
  const [currentSavings, setCurrentSavings] = useState(50000);
  const [currentInvestments, setCurrentInvestments] = useState(50000);
  const [withdrawalRate, setWithdrawalRate] = useState(4);
  const [inflationRate, setInflationRate] = useState(settings.inflationRate);
  
  // Results
  const [fireNumber, setFireNumber] = useState(0);
  const [yearsToFire, setYearsToFire] = useState(0);
  const [annualSavings, setAnnualSavings] = useState(0);
  const [inflationAdjustedReturn, setInflationAdjustedReturn] = useState(0);

  // Handle calculation
  const calculateFire = () => {
    // Calculate FIRE Number (Annual Expenses × (100 / Withdrawal Rate))
    const calculatedFireNumber = annualExpenses * (100 / withdrawalRate);
    setFireNumber(calculatedFireNumber);
    
    // Calculate Annual Savings
    const calculatedAnnualSavings = (annualIncome * savingsRate) / 100;
    setAnnualSavings(calculatedAnnualSavings);
    
    // Calculate inflation-adjusted return
    const realReturn = investmentReturn - inflationRate;
    setInflationAdjustedReturn(realReturn);
    
    // Calculate Years to FIRE using compound growth formula with total assets
    const totalCurrentAssets = currentSavings + currentInvestments;
    const r = realReturn / 100;
    let years;
    
    if (calculatedFireNumber <= totalCurrentAssets) {
      years = 0; // Already reached FIRE
    } else if (calculatedAnnualSavings <= 0) {
      years = Infinity; // Cannot reach FIRE with zero or negative savings
    } else {
      // Calculate years to FIRE considering both existing savings and new contributions
      let futureValue = totalCurrentAssets;
      years = 0;
      
      while (futureValue < calculatedFireNumber && years < 100) {
        futureValue = futureValue * (1 + r) + calculatedAnnualSavings;
        years += 1;
      }
    }
    
    setYearsToFire(years);
    
    toast("FIRE calculations completed!");
  };

  // Update inflation rate when settings change
  useEffect(() => {
    setInflationRate(settings.inflationRate);
  }, [settings.inflationRate]);

  // Calculate when values change
  useEffect(() => {
    calculateFire();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [annualExpenses, savingsRate, annualIncome, investmentReturn, currentSavings, currentInvestments, withdrawalRate, inflationRate]);

  return (
    <div className="container mx-auto space-y-6 sm:space-y-8 py-4 sm:py-6 px-2 sm:px-4 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">FIRE Calculator</h1>
        <p className="text-muted-foreground mt-1">
          Find out when you can achieve financial independence
        </p>
      </div>
      
      <Tabs defaultValue="calculator">
        <TabsList className="grid w-full grid-cols-2 text-xs sm:text-sm">
          <TabsTrigger value="calculator">Calculator</TabsTrigger>
          <TabsTrigger value="visualizations">Visualizations</TabsTrigger>
        </TabsList>
        
        <TabsContent value="calculator" className="space-y-6 mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Your Inputs</CardTitle>
              <CardDescription>
                Adjust these values to calculate your path to financial independence
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
              <div className="flex justify-end">
                <div className="w-40">
                  <Label>Currency</Label>
                  <CurrencySelector 
                    className="w-full"
                    onChange={(value) => updateSettings({ currency: value })}
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                <div className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="annualIncome" className="calculator-label">Annual Income ({settings.currency})</Label>
                    <Input
                      id="annualIncome"
                      type="number"
                      min="0"
                      value={annualIncome}
                      onChange={(e) => setAnnualIncome(Number(e.target.value))}
                      className="input-field"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label className="calculator-label">
                      Savings Rate ({savingsRate}%)
                    </Label>
                    <div className="pt-2">
                      <Slider
                        value={[savingsRate]}
                        min={0}
                        max={90}
                        step={1}
                        onValueChange={(value) => setSavingsRate(value[0])}
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="annualExpenses" className="calculator-label">Annual Expenses ({settings.currency})</Label>
                    <Input
                      id="annualExpenses"
                      type="number"
                      min="0"
                      value={annualExpenses}
                      onChange={(e) => setAnnualExpenses(Number(e.target.value))}
                      className="input-field"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="inflationRate" className="calculator-label">Inflation Rate (%)</Label>
                    <Input
                      id="inflationRate"
                      type="number"
                      min="0"
                      max="20"
                      step="0.1"
                      value={inflationRate}
                      onChange={(e) => {
                        const value = Number(e.target.value);
                        setInflationRate(value);
                        updateSettings({ inflationRate: value });
                      }}
                      className="input-field"
                    />
                  </div>
                </div>
                
                <div className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="currentSavings" className="calculator-label">Current Cash Savings ({settings.currency})</Label>
                    <Input
                      id="currentSavings"
                      type="number"
                      min="0"
                      value={currentSavings}
                      onChange={(e) => setCurrentSavings(Number(e.target.value))}
                      className="input-field"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="currentInvestments" className="calculator-label">Current Investments ({settings.currency})</Label>
                    <Input
                      id="currentInvestments"
                      type="number"
                      min="0"
                      value={currentInvestments}
                      onChange={(e) => setCurrentInvestments(Number(e.target.value))}
                      className="input-field"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label className="calculator-label">
                      Expected Investment Return ({investmentReturn}%)
                    </Label>
                    <div className="pt-2">
                      <Slider
                        value={[investmentReturn]}
                        min={1}
                        max={12}
                        step={0.1}
                        onValueChange={(value) => setInvestmentReturn(value[0])}
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label className="calculator-label">
                      Safe Withdrawal Rate ({withdrawalRate}%)
                    </Label>
                    <div className="pt-2">
                      <Slider
                        value={[withdrawalRate]}
                        min={2}
                        max={5}
                        step={0.1}
                        onValueChange={(value) => setWithdrawalRate(value[0])}
                      />
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-center">
                <Button onClick={calculateFire} size="lg">
                  Calculate FIRE
                </Button>
              </div>
            </CardContent>
          </Card>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Your FIRE Number</CardTitle>
                <CardDescription>The amount you need to retire</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold text-center py-6">
                  {formatCurrency(fireNumber, settings.currency)}
                </div>
                <p className="text-sm text-muted-foreground text-center">
                  Based on annual expenses of {formatCurrency(annualExpenses, settings.currency)} and 
                  a {withdrawalRate}% safe withdrawal rate
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Years to FIRE</CardTitle>
                <CardDescription>When you can achieve financial independence</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold text-center py-6">
                  {yearsToFire === Infinity ? "∞" : yearsToFire.toFixed(1)}
                </div>
                <p className="text-sm text-muted-foreground text-center">
                  Saving {formatCurrency(annualSavings, settings.currency)} per year with 
                  a {inflationAdjustedReturn.toFixed(1)}% inflation-adjusted return
                </p>
              </CardContent>
            </Card>
          </div>
          
          <Card>
            <CardHeader>
              <CardTitle>Assets Breakdown</CardTitle>
              <CardDescription>Summary of your current financial assets</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="border rounded-lg p-4">
                  <h3 className="text-sm text-muted-foreground mb-1">Total Assets</h3>
                  <p className="text-2xl font-bold">
                    {formatCurrency(currentSavings + currentInvestments, settings.currency)}
                  </p>
                </div>
                <div className="border rounded-lg p-4">
                  <h3 className="text-sm text-muted-foreground mb-1">Cash Savings</h3>
                  <p className="text-2xl font-bold">
                    {formatCurrency(currentSavings, settings.currency)}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {((currentSavings / (currentSavings + currentInvestments)) * 100).toFixed(1)}% of total
                  </p>
                </div>
                <div className="border rounded-lg p-4">
                  <h3 className="text-sm text-muted-foreground mb-1">Investments</h3>
                  <p className="text-2xl font-bold">
                    {formatCurrency(currentInvestments, settings.currency)}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {((currentInvestments / (currentSavings + currentInvestments)) * 100).toFixed(1)}% of total
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="visualizations" className="space-y-6 mt-6">
          <Card>
            <CardHeader>
              <CardTitle>FIRE Number Calculation</CardTitle>
              <CardDescription>
                How annual expenses affect your FIRE number
              </CardDescription>
            </CardHeader>
            <CardContent className="h-96">
              <FireNumberChart 
                currentExpenses={annualExpenses} 
                withdrawalRate={withdrawalRate}
                currencyCode={settings.currency}
              />
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Years to FIRE</CardTitle>
              <CardDescription>
                How your savings grow over time
              </CardDescription>
            </CardHeader>
            <CardContent className="h-96">
              <YearsToFireChart 
                currentSavings={currentSavings + currentInvestments}
                annualSavings={annualSavings}
                fireNumber={fireNumber}
                returnRate={inflationAdjustedReturn}
                yearsToFire={yearsToFire}
                currencyCode={settings.currency}
              />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default FireCalculator;
