import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LineChart, PieChart } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { useFinancialSettings } from "@/context/FinancialSettingsContext";
import { formatCurrency } from "@/utils/currencyUtils";

const FinancialPlanner = () => {
  const { settings } = useFinancialSettings();
  const { currency } = settings;

  return (
    <div className="container mx-auto py-8 space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Master Financial Planner</h1>
        <p className="text-muted-foreground">
          Plan, track, and optimize your finances in one place
        </p>
      </div>
      
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="income">Income & Expenses</TabsTrigger>
          <TabsTrigger value="budget">Budget</TabsTrigger>
          <TabsTrigger value="goals">Goals</TabsTrigger>
        </TabsList>
        
        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg font-medium">Monthly Income</CardTitle>
                <CardDescription>Total after-tax income</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{formatCurrency(8500, currency)}</div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg font-medium">Monthly Expenses</CardTitle>
                <CardDescription>Fixed & variable spending</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{formatCurrency(5525, currency)}</div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg font-medium">Monthly Savings</CardTitle>
                <CardDescription>Available for goals & investments</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{formatCurrency(2975, currency)}</div>
                <div className="text-sm text-green-500 mt-1">35% savings rate</div>
              </CardContent>
            </Card>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Monthly Expense Breakdown</CardTitle>
                <CardDescription>Where your money is going</CardDescription>
              </CardHeader>
              <CardContent className="h-80 flex items-center justify-center">
                <div className="text-center text-muted-foreground flex flex-col items-center gap-4">
                  <PieChart className="h-16 w-16 opacity-50" />
                  <p>Expense breakdown chart will appear here</p>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Income vs. Expenses</CardTitle>
                <CardDescription>Monthly trend over time</CardDescription>
              </CardHeader>
              <CardContent className="h-80 flex items-center justify-center">
                <div className="text-center text-muted-foreground flex flex-col items-center gap-4">
                  <LineChart className="h-16 w-16 opacity-50" />
                  <p>Income vs. expenses chart will appear here</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="income" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Income Sources</CardTitle>
              <CardDescription>Configure your monthly income</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-1 block">Primary Job</label>
                  <Input type="number" placeholder={`Primary job (after tax) in ${currency}`} defaultValue="6500" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Side Income</label>
                  <Input type="number" placeholder={`Side hustle or gig work in ${currency}`} defaultValue="1200" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Investments</label>
                  <Input type="number" placeholder={`Dividends, interest, etc. in ${currency}`} defaultValue="800" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Other Income</label>
                  <Input type="number" placeholder={`Rental, gifts, etc. in ${currency}`} defaultValue="0" />
                </div>
                <Button className="w-full mt-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                  Update Income
                </Button>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Expense Categories</CardTitle>
              <CardDescription>Track your monthly expenses</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-1 block">Housing</label>
                  <Input type="number" placeholder={`Rent/mortgage, utilities, etc. in ${currency}`} defaultValue="2200" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Transportation</label>
                  <Input type="number" placeholder={`Car payment, gas, transit, etc. in ${currency}`} defaultValue="450" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Food & Groceries</label>
                  <Input type="number" placeholder={`Groceries, dining out, etc. in ${currency}`} defaultValue="800" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Insurance</label>
                  <Input type="number" placeholder={`Health, auto, etc. in ${currency}`} defaultValue="350" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Entertainment</label>
                  <Input type="number" placeholder={`Streaming, hobbies, etc. in ${currency}`} defaultValue="250" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Debt Payments</label>
                  <Input type="number" placeholder={`Student loans, credit cards, etc. in ${currency}`} defaultValue="600" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Miscellaneous</label>
                  <Input type="number" placeholder={`Other expenses in ${currency}`} defaultValue="875" />
                </div>
                <Button className="w-full mt-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                  Update Expenses
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="budget" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Budget Overview</CardTitle>
              <CardDescription>Track spending against budget targets</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium">Housing</span>
                    <span className="text-sm">{formatCurrency(2200, currency)} / {formatCurrency(2500, currency)}</span>
                  </div>
                  <Progress value={88} />
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium">Transportation</span>
                    <span className="text-sm">{formatCurrency(450, currency)} / {formatCurrency(500, currency)}</span>
                  </div>
                  <Progress value={90} />
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium">Food & Groceries</span>
                    <span className="text-sm">{formatCurrency(800, currency)} / {formatCurrency(700, currency)}</span>
                  </div>
                  <Progress value={114} className="bg-rose-200 dark:bg-rose-800/30" />
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium">Insurance</span>
                    <span className="text-sm">{formatCurrency(350, currency)} / {formatCurrency(350, currency)}</span>
                  </div>
                  <Progress value={100} />
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium">Entertainment</span>
                    <span className="text-sm">{formatCurrency(250, currency)} / {formatCurrency(300, currency)}</span>
                  </div>
                  <Progress value={83} />
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium">Debt Payments</span>
                    <span className="text-sm">{formatCurrency(600, currency)} / {formatCurrency(600, currency)}</span>
                  </div>
                  <Progress value={100} />
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium">Miscellaneous</span>
                    <span className="text-sm">{formatCurrency(875, currency)} / {formatCurrency(700, currency)}</span>
                  </div>
                  <Progress value={125} className="bg-rose-200 dark:bg-rose-800/30" />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="goals" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Financial Goals</CardTitle>
              <CardDescription>Track progress towards your goals</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium">Emergency Fund</span>
                    <span className="text-sm">{formatCurrency(15000, currency)} / {formatCurrency(25000, currency)}</span>
                  </div>
                  <Progress value={60} />
                  <p className="text-xs text-muted-foreground mt-1">Target date: August 2025</p>
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium">Pay Off Car Loan</span>
                    <span className="text-sm">{formatCurrency(12000, currency)} / {formatCurrency(30000, currency)}</span>
                  </div>
                  <Progress value={40} />
                  <p className="text-xs text-muted-foreground mt-1">Target date: December 2025</p>
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium">Down Payment</span>
                    <span className="text-sm">{formatCurrency(40000, currency)} / {formatCurrency(100000, currency)}</span>
                  </div>
                  <Progress value={40} />
                  <p className="text-xs text-muted-foreground mt-1">Target date: June 2027</p>
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium">Vacation Fund</span>
                    <span className="text-sm">{formatCurrency(3500, currency)} / {formatCurrency(5000, currency)}</span>
                  </div>
                  <Progress value={70} />
                  <p className="text-xs text-muted-foreground mt-1">Target date: December 2024</p>
                </div>
              </div>
              <Button className="w-full mt-6 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                Add New Goal
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default FinancialPlanner;
