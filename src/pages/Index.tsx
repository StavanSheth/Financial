
import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LayoutDashboard, PiggyBank, LineChart, Goal } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Index = () => {
  const navigate = useNavigate();
  
  return (
    <div className="container mx-auto py-8 px-4">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Welcome to Your FIRE Journey</h1>
        <p className="text-xl text-muted-foreground">Plan, track, and achieve your financial independence</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => navigate('/dashboard')}>
          <CardHeader className="pb-2">
            <LayoutDashboard className="h-6 w-6 mb-2" />
            <CardTitle>Dashboard</CardTitle>
            <CardDescription>View your financial overview</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm">Get a comprehensive view of your financial health and progress toward FIRE.</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => navigate('/fire-calculator')}>
          <CardHeader className="pb-2">
            <PiggyBank className="h-6 w-6 mb-2" />
            <CardTitle>FIRE Calculator</CardTitle>
            <CardDescription>Plan your path to financial independence</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm">Calculate your FIRE number and see how long it will take to reach your goals.</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => navigate('/portfolio')}>
          <CardHeader className="pb-2">
            <LineChart className="h-6 w-6 mb-2" />
            <CardTitle>Portfolio</CardTitle>
            <CardDescription>Manage your investment portfolio</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm">Track your investments, analyze performance, and optimize asset allocation.</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => navigate('/financial-goals')}>
          <CardHeader className="pb-2">
            <Goal className="h-6 w-6 mb-2" />
            <CardTitle>Financial Goals</CardTitle>
            <CardDescription>Set and track your financial goals</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm">Define clear financial targets and monitor your progress toward achieving them.</p>
          </CardContent>
        </Card>
      </div>

      <div className="flex justify-center gap-4">
        <Button size="lg" onClick={() => navigate('/dashboard')}>
          Go to Dashboard
        </Button>
        <Button size="lg" variant="outline" onClick={() => navigate('/fire-calculator')}>
          Try FIRE Calculator
        </Button>
      </div>
    </div>
  );
};

export default Index;
