
import React, { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FireNumberChart } from "@/components/fire-calculator/FireNumberChart";
import { YearsToFireChart } from "@/components/fire-calculator/YearsToFireChart";
import { toast } from "sonner";

const FireCalculator = () => {
  // Form state
  const [annualExpenses, setAnnualExpenses] = useState(40000);
  const [savingsRate, setSavingsRate] = useState(30);
  const [annualIncome, setAnnualIncome] = useState(70000);
  const [investmentReturn, setInvestmentReturn] = useState(7);
  const [currentSavings, setCurrentSavings] = useState(100000);
  const [withdrawalRate, setWithdrawalRate] = useState(4);
  
  // Results
  const [fireNumber, setFireNumber] = useState(0);
  const [yearsToFire, setYearsToFire] = useState(0);
  const [annualSavings, setAnnualSavings] = useState(0);

  // Handle calculation
  const calculateFire = () => {
    // Calculate FIRE Number (Annual Expenses × (100 / Withdrawal Rate))
    const calculatedFireNumber = annualExpenses * (100 / withdrawalRate);
    setFireNumber(calculatedFireNumber);
    
    // Calculate Annual Savings
    const calculatedAnnualSavings = (annualIncome * savingsRate) / 100;
    setAnnualSavings(calculatedAnnualSavings);
    
    // Calculate Years to FIRE using compound growth formula
    // Formula: Y = log(1 + (FN-CS)/AS) / log(1 + r)
    // Where: FN = Fire Number, CS = Current Savings, AS = Annual Savings, r = Investment Return Rate
    const r = investmentReturn / 100;
    let years;
    
    if (calculatedFireNumber <= currentSavings) {
      years = 0; // Already reached FIRE
    } else if (calculatedAnnualSavings <= 0) {
      years = Infinity; // Cannot reach FIRE with zero or negative savings
    } else {
      // Calculate years to FIRE considering both existing savings and new contributions
      // This uses the future value formula solved for time
      
      // Simplified estimation for UI purposes
      let futureValue = currentSavings;
      years = 0;
      
      while (futureValue < calculatedFireNumber && years < 100) {
        futureValue = futureValue * (1 + r) + calculatedAnnualSavings;
        years += 1;
      }
    }
    
    setYearsToFire(years);
    
    toast("FIRE calculations completed!");
  };

  // Calculate when values change
  useEffect(() => {
    calculateFire();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [annualExpenses, savingsRate, annualIncome, investmentReturn, currentSavings, withdrawalRate]);

  return (
    <div className="container mx-auto space-y-8 py-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">FIRE Calculator</h1>
        <p className="text-muted-foreground mt-1">
          Find out when you can achieve financial independence
        </p>
      </div>
      
      <Tabs defaultValue="calculator">
        <TabsList className="grid w-full grid-cols-2">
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
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="annualIncome" className="calculator-label">Annual Income ($)</Label>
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
                    <Label htmlFor="annualExpenses" className="calculator-label">Annual Expenses ($)</Label>
                    <Input
                      id="annualExpenses"
                      type="number"
                      min="0"
                      value={annualExpenses}
                      onChange={(e) => setAnnualExpenses(Number(e.target.value))}
                      className="input-field"
                    />
                  </div>
                </div>
                
                <div className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="currentSavings" className="calculator-label">Current Savings & Investments ($)</Label>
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
                  ${fireNumber.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                </div>
                <p className="text-sm text-muted-foreground text-center">
                  Based on annual expenses of ${annualExpenses.toLocaleString()} and 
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
                  Saving ${annualSavings.toLocaleString(undefined, { maximumFractionDigits: 0 })} per year with 
                  a {investmentReturn}% annual return
                </p>
              </CardContent>
            </Card>
          </div>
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
                currentSavings={currentSavings}
                annualSavings={annualSavings}
                fireNumber={fireNumber}
                returnRate={investmentReturn}
                yearsToFire={yearsToFire}
              />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default FireCalculator;
