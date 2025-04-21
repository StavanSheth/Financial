import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MonthlyReportChart } from "@/components/reports/MonthlyReportChart";
import { SavingsRateChart } from "@/components/reports/SavingsRateChart";
import { ExpenseBreakdownChart } from "@/components/reports/ExpenseBreakdownChart";
import { NetWorthChart } from "@/components/reports/NetWorthChart";
import { useFinancialSettings } from "@/context/FinancialSettingsContext";
import { formatCurrency } from "@/utils/currencyUtils";

const exchangeRate = 83.5;
function formatINRWithUSD(amount: number) {
  const usd = (amount / exchangeRate);
  return `₹${amount.toLocaleString()} ($${usd.toLocaleString(undefined, {maximumFractionDigits: 0})})`;
}

const Reports = () => {
  const { settings } = useFinancialSettings();
  
  return (
    <div className="container mx-auto space-y-8 py-6 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Financial Reports</h1>
          <p className="text-muted-foreground mt-1">
            Track your progress with detailed financial reports
          </p>
        </div>
        <div className="mt-4 md:mt-0">
          <Select defaultValue="current">
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select period" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="current">Current Period</SelectItem>
                <SelectItem value="last-month">Last Month</SelectItem>
                <SelectItem value="last-quarter">Last Quarter</SelectItem>
                <SelectItem value="last-year">Last Year</SelectItem>
                <SelectItem value="all-time">All Time</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium">Savings Rate</CardTitle>
            <CardDescription>Monthly savings / income</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">38%</div>
            <Progress value={38} className="h-2 mt-2" />
            <div className="flex items-center mt-2 text-success-500">
              <span className="text-xs">+3% from last month</span>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium">Monthly Income</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {formatINRWithUSD(6500 * exchangeRate)}
            </div>
            <div className="flex items-center mt-2 text-success-500">
              <span className="text-xs">After tax</span>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium">Monthly Expenses</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {formatINRWithUSD(4030 * exchangeRate)}
            </div>
            <div className="flex items-center mt-2 text-destructive">
              <span className="text-xs">
                +{formatINRWithUSD(230 * exchangeRate)} from last month
              </span>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium">Monthly Savings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {formatINRWithUSD(2470 * exchangeRate)}
            </div>
            <div className="flex items-center mt-2 text-success-500">
              <span className="text-xs">
                {formatINRWithUSD(29640 * exchangeRate)} annualized
              </span>
            </div>
          </CardContent>
        </Card>
      </div>
      
      <Tabs defaultValue="monthly" className="space-y-6">
        <TabsList className="grid grid-cols-4 w-full max-w-md">
          <TabsTrigger value="monthly">Monthly</TabsTrigger>
          <TabsTrigger value="quarterly">Quarterly</TabsTrigger>
          <TabsTrigger value="yearly">Yearly</TabsTrigger>
          <TabsTrigger value="networth">Net Worth</TabsTrigger>
        </TabsList>
        
        <TabsContent value="monthly" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Monthly Income & Expenses</CardTitle>
              <CardDescription>Last 12 months tracking</CardDescription>
            </CardHeader>
            <CardContent className="h-80">
              <MonthlyReportChart currency={settings.currency} />
            </CardContent>
          </Card>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Savings Rate Trend</CardTitle>
                <CardDescription>Monthly savings rate history</CardDescription>
              </CardHeader>
              <CardContent className="h-80">
                <SavingsRateChart />
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Expense Breakdown</CardTitle>
                <CardDescription>Current month by category</CardDescription>
              </CardHeader>
              <CardContent className="h-80">
                <ExpenseBreakdownChart currency={settings.currency} />
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="quarterly" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Quarterly Financial Summary</CardTitle>
              <CardDescription>3-month rolling averages</CardDescription>
            </CardHeader>
            <CardContent className="h-80 flex items-center justify-center">
              <p className="text-muted-foreground">Quarterly reports will be available soon</p>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="yearly" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Annual Financial Summary</CardTitle>
              <CardDescription>Year-over-year comparison</CardDescription>
            </CardHeader>
            <CardContent className="h-80 flex items-center justify-center">
              <p className="text-muted-foreground">Annual reports will be available soon</p>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="networth" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Net Worth Growth</CardTitle>
              <CardDescription>Assets minus liabilities over time</CardDescription>
            </CardHeader>
            <CardContent className="h-80">
              <NetWorthChart currency={settings.currency} />
            </CardContent>
          </Card>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Assets</CardTitle>
                <CardDescription>Current total: {formatCurrency(425000, settings.currency)}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Investments</span>
                      <span>{formatCurrency(375000, settings.currency)}</span>
                    </div>
                    <Progress value={88} className="h-2" />
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Cash</span>
                      <span>{formatCurrency(35000, settings.currency)}</span>
                    </div>
                    <Progress value={8} className="h-2" />
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Other Assets</span>
                      <span>{formatCurrency(15000, settings.currency)}</span>
                    </div>
                    <Progress value={4} className="h-2" />
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Liabilities</CardTitle>
                <CardDescription>Current total: {formatCurrency(25000, settings.currency)}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Student Loans</span>
                      <span>{formatCurrency(15000, settings.currency)}</span>
                    </div>
                    <Progress value={60} className="h-2" />
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Car Loan</span>
                      <span>{formatCurrency(10000, settings.currency)}</span>
                    </div>
                    <Progress value={40} className="h-2" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Reports;
