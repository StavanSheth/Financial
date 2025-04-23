
import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ArrowUpRight, ArrowDownRight, TrendingUp, PiggyBank, LineChart, Goal } from "lucide-react";
import { formatCurrency } from "@/utils/currencyUtils";
import { useFinancialSettings } from "@/context/FinancialSettingsContext";

interface FinancialDashboardProps {
  portfolioValue: number;
  fireNumber: number;
  monthlyContribution: number;
  yearsToFire: number;
  currentReturn: number;
  savingsRate: number;
  currency?: string;
}

export function FinancialDashboard({
  portfolioValue,
  fireNumber,
  monthlyContribution,
  yearsToFire,
  currentReturn,
  savingsRate,
  currency: propCurrency
}: FinancialDashboardProps) {
  const { settings } = useFinancialSettings();
  const currency = propCurrency || settings.currency;
  
  // Calculate fire progress percentage
  const fireProgress = Math.min(Math.round((portfolioValue / fireNumber) * 100), 100);
  
  // Monthly contribution required to stay on track
  const requiredMonthlyContribution = fireNumber / (yearsToFire * 12);
  // Simplified contribution gap calculation
  const contributionGap = requiredMonthlyContribution - monthlyContribution;
  
  // Format years to fire string
  const formatYearsToFire = () => {
    if (yearsToFire === Infinity) return "∞";
    if (yearsToFire <= 0) return "Already achieved!";
    
    const years = Math.floor(yearsToFire);
    const months = Math.round((yearsToFire - years) * 12);
    
    if (months === 0) return `${years} years`;
    if (years === 0) return `${months} months`;
    return `${years} years, ${months} months`;
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-3 sm:gap-4 grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Portfolio Value
            </CardTitle>
            <PiggyBank className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {formatCurrency(portfolioValue, currency)}
            </div>
            <p className="text-xs text-muted-foreground">
              {fireProgress}% of FIRE goal
            </p>
            <Progress value={fireProgress} className="mt-2" />
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Current Return
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {currentReturn > 0 ? (
                <span className="text-green-500 flex items-center">
                  +{currentReturn}% <ArrowUpRight className="ml-1 h-4 w-4" />
                </span>
              ) : (
                <span className="text-red-500 flex items-center">
                  {currentReturn}% <ArrowDownRight className="ml-1 h-4 w-4" />
                </span>
              )}
            </div>
            <p className="text-xs text-muted-foreground">
              YTD portfolio performance
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Savings Rate
            </CardTitle>
            <LineChart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {savingsRate}%
            </div>
            <p className="text-xs text-muted-foreground">
              {savingsRate >= 25 
                ? "On track for FIRE" 
                : "Consider increasing savings"}
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Time to FIRE
            </CardTitle>
            <Goal className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {formatYearsToFire()}
            </div>
            <p className="text-xs text-muted-foreground">
              {contributionGap > 0 
                ? `Need ${formatCurrency(contributionGap, currency)}/month more` 
                : "On track or ahead of schedule"}
            </p>
          </CardContent>
        </Card>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Action Items</CardTitle>
          <CardDescription>Steps to accelerate your FIRE journey</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {contributionGap > 0 && (
            <div className="p-4 border rounded-lg">
              <h3 className="font-medium text-sm">Increase Monthly Contribution</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Consider increasing your monthly contribution by {formatCurrency(contributionGap, currency)} to stay on track.
              </p>
            </div>
          )}
          
          {savingsRate < 25 && (
            <div className="p-4 border rounded-lg">
              <h3 className="font-medium text-sm">Boost Your Savings Rate</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Aim for at least 25% savings rate. Currently at {savingsRate}%.
              </p>
            </div>
          )}
          
          <div className="p-4 border rounded-lg">
            <h3 className="font-medium text-sm">Review Portfolio Allocation</h3>
            <p className="text-sm text-muted-foreground mt-1">
              Ensure your investments are optimally allocated based on your risk profile and time horizon.
            </p>
          </div>
          
          <div className="p-4 border rounded-lg">
            <h3 className="font-medium text-sm">Track Expenses</h3>
            <p className="text-sm text-muted-foreground mt-1">
              Regularly review your spending habits to find opportunities for increasing your savings.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
