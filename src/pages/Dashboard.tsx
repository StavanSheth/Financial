import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { FinancialDashboard } from "@/components/dashboard/FinancialDashboard";
import { InvestmentGrowthChart } from "@/components/dashboard/InvestmentGrowthChart";
import { PortfolioChart } from "@/components/dashboard/PortfolioChart";
import { SavingsChart } from "@/components/dashboard/SavingsChart";
import { useFinancialSettings } from "@/context/FinancialSettingsContext";

export default function Dashboard() {
  const { settings } = useFinancialSettings();
  
  // Demo data - would be from API or user-input in a real app
  const portfolioValue = 375000;
  const fireNumber = settings.annualExpenses * (100 / settings.fireWithdrawalRate);
  const monthlyContribution = 2500 * 83.5; // USD to INR
  const yearsToFire = ((fireNumber - portfolioValue) / (monthlyContribution * 12)) / (1 + 0.07); // Simple calculation
  const currentReturn = 7.2;
  const savingsRate = 35;

  return (
    <div className="container mx-auto py-6">
      <DashboardHeader />
      
      {/* Financial Dashboard */}
      <FinancialDashboard 
        portfolioValue={portfolioValue}
        fireNumber={fireNumber}
        monthlyContribution={monthlyContribution}
        yearsToFire={yearsToFire}
        currentReturn={currentReturn}
        savingsRate={savingsRate}
        currency="INR"
      />
      
      <Tabs defaultValue="overview" className="mt-6">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="portfolio">Portfolio</TabsTrigger>
          <TabsTrigger value="savings">Savings</TabsTrigger>
        </TabsList>
        
        <TabsContent value="overview" className="space-y-4 mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Investment Growth</CardTitle>
            </CardHeader>
            <CardContent className="h-[300px]">
              <InvestmentGrowthChart />
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="portfolio" className="space-y-4 mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Asset Allocation</CardTitle>
            </CardHeader>
            <CardContent className="h-[350px]">
              <PortfolioChart />
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="savings" className="space-y-4 mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Monthly Savings & Expenses</CardTitle>
            </CardHeader>
            <CardContent className="h-[350px]">
              <SavingsChart />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
