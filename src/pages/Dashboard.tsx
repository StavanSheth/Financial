
import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Circle, ArrowUp, ArrowDown, TrendingUp, Calendar, Target } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { SavingsChart } from "@/components/dashboard/SavingsChart";
import { InvestmentGrowthChart } from "@/components/dashboard/InvestmentGrowthChart";
import { PortfolioChart } from "@/components/dashboard/PortfolioChart";

const Dashboard = () => {
  // Sample data - in a real app, this would come from user's saved data
  const userData = {
    fireNumber: 1250000,
    currentSavings: 375000,
    yearsToFire: 12.5,
    savingsRate: 35,
    passiveIncomeRatio: 30,
    progress: 30
  };

  return (
    <div className="container mx-auto space-y-6 py-6 animate-fade-in">
      <DashboardHeader />
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium flex items-center">
              <Target className="h-4 w-4 mr-2 text-fire-500" />
              FIRE Number
            </CardTitle>
            <CardDescription>Your target retirement amount</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${userData.fireNumber.toLocaleString()}</div>
            <Progress 
              value={userData.progress} 
              className="h-2 mt-2" 
            />
            <p className="text-xs text-muted-foreground mt-1">
              {userData.progress}% of goal achieved
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium flex items-center">
              <Circle className="h-4 w-4 mr-2 text-success-500" />
              Current Savings
            </CardTitle>
            <CardDescription>Total savings & investments</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${userData.currentSavings.toLocaleString()}</div>
            <div className="flex items-center mt-2 text-success-500">
              <ArrowUp className="h-4 w-4 mr-1" />
              <span className="text-sm">+8.5% from last month</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium flex items-center">
              <Calendar className="h-4 w-4 mr-2 text-fire-500" />
              Years to FIRE
            </CardTitle>
            <CardDescription>Estimated time to independence</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{userData.yearsToFire} years</div>
            <div className="flex items-center mt-2 text-success-500">
              <ArrowDown className="h-4 w-4 mr-1" />
              <span className="text-sm">-0.5 years from projection</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium flex items-center">
              <TrendingUp className="h-4 w-4 mr-2 text-success-500" />
              Savings Rate
            </CardTitle>
            <CardDescription>Monthly income percentage</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{userData.savingsRate}%</div>
            <Progress 
              value={userData.savingsRate} 
              className="h-2 mt-2" 
            />
            <p className="text-xs text-muted-foreground mt-1">
              Target: 40%
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="col-span-1">
          <CardHeader>
            <CardTitle>Monthly Savings vs. Expenses</CardTitle>
            <CardDescription>Last 12 months comparison</CardDescription>
          </CardHeader>
          <CardContent className="h-80">
            <SavingsChart />
          </CardContent>
        </Card>

        <Card className="col-span-1">
          <CardHeader>
            <CardTitle>Investment Growth</CardTitle>
            <CardDescription>Projected vs. actual growth</CardDescription>
          </CardHeader>
          <CardContent className="h-80">
            <InvestmentGrowthChart />
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-6">
        <Card className="col-span-1">
          <CardHeader>
            <CardTitle>Portfolio Allocation</CardTitle>
            <CardDescription>Asset class distribution</CardDescription>
          </CardHeader>
          <CardContent className="h-80">
            <PortfolioChart />
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
