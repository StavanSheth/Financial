
import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { GoalType, FireImpactType } from "@/types/goals";
import { GoalForm } from "@/components/financial-goals/GoalForm";
import { GoalsList } from "@/components/financial-goals/GoalsList";
import { GoalBreakdownChart } from "@/components/financial-goals/GoalBreakdownChart";
import { GoalTimelineChart } from "@/components/financial-goals/GoalTimelineChart";
import { GoalImpactAnalysis } from "@/components/financial-goals/GoalImpactAnalysis";
import { GoalSensitivityAnalysis } from "@/components/financial-goals/GoalSensitivityAnalysis";
import { useToast } from "@/components/ui/use-toast";
import { useFinancialSettings } from "@/context/FinancialSettingsContext";

const OtherFinancialGoals = () => {
  const { toast } = useToast();
  const { settings } = useFinancialSettings();
  
  // Sample financial goals
  const [goals, setGoals] = useState<GoalType[]>([
    {
      id: "1",
      name: "Home Purchase",
      type: "home",
      targetAmount: 100000,
      currentAmount: 25000,
      monthlyContribution: 1000,
      targetDate: new Date(2028, 0, 1),
      expectedReturn: 5,
      priority: "high",
      inflationRate: 3
    },
    {
      id: "2",
      name: "Children's Education",
      type: "education",
      targetAmount: 50000,
      currentAmount: 10000,
      monthlyContribution: 500,
      targetDate: new Date(2030, 0, 1),
      expectedReturn: 7,
      priority: "medium",
      inflationRate: 5
    },
    {
      id: "3",
      name: "Business Startup",
      type: "business",
      targetAmount: 75000,
      currentAmount: 15000, 
      monthlyContribution: 750,
      targetDate: new Date(2027, 0, 1),
      expectedReturn: 8,
      priority: "high",
      inflationRate: 3,
      riskFactor: 0.7
    },
    {
      id: "4",
      name: "Travel Fund",
      type: "travel",
      targetAmount: 20000,
      currentAmount: 5000,
      monthlyContribution: 300,
      targetDate: new Date(2025, 0, 1),
      expectedReturn: 4,
      priority: "low"
    },
    {
      id: "5",
      name: "Emergency Fund",
      type: "emergency",
      targetAmount: 30000,
      currentAmount: 15000,
      monthlyContribution: 500,
      targetDate: new Date(2024, 6, 1),
      expectedReturn: 2,
      priority: "medium"
    }
  ]);
  
  const [selectedGoal, setSelectedGoal] = useState<string>(goals[0]?.id || "");
  const [activeTab, setActiveTab] = useState("overview");

  // Calculate years to achieve target for a goal
  const calculateYearsToTarget = (goal: GoalType) => {
    const { targetAmount, currentAmount, monthlyContribution, expectedReturn } = goal;
    const annualContribution = monthlyContribution * 12;
    const annualReturnRate = expectedReturn / 100;
    
    if (annualReturnRate === 0) {
      return (targetAmount - currentAmount) / annualContribution;
    }
    
    const yearsToTarget = Math.log(
      (targetAmount * annualReturnRate - annualContribution * annualReturnRate + annualContribution) / 
      (currentAmount * annualReturnRate + annualContribution)
    ) / Math.log(1 + annualReturnRate);
    
    return isNaN(yearsToTarget) || !isFinite(yearsToTarget) ? 0 : yearsToTarget;
  };

  // Calculate impact on FIRE number
  const calculateFIREImpact = (): FireImpactType => {
    // Baseline FIRE number (annual expenses * 25, assuming 4% withdrawal rate)
    const annualExpenses = 40000; // Example value
    const baselineFIRE = annualExpenses * 25;
    
    // Additional expenses for goals
    const additionalMonthlyExpenses = goals.reduce((sum, goal) => sum + goal.monthlyContribution, 0);
    const additionalAnnualExpenses = additionalMonthlyExpenses * 12;
    
    // Adjusted FIRE number
    const adjustedFIRE = (annualExpenses + additionalAnnualExpenses) * 25;
    
    // Calculate delay in years based on savings rate impact
    const monthlySavings = 3000; // Example value 
    const originalSavingsRate = monthlySavings / (monthlySavings + annualExpenses/12);
    const newSavingsRate = (monthlySavings - additionalMonthlyExpenses) / 
                          (monthlySavings - additionalMonthlyExpenses + annualExpenses/12);
    
    // Simplified calculation of delay years (based on savings rate change)
    const delayYears = originalSavingsRate > 0 && newSavingsRate > 0 
      ? (1/newSavingsRate - 1/originalSavingsRate) * 10 // Approximation 
      : 0;
    
    return {
      baseline: baselineFIRE,
      adjusted: adjustedFIRE,
      difference: adjustedFIRE - baselineFIRE,
      percentageIncrease: ((adjustedFIRE - baselineFIRE) / baselineFIRE) * 100,
      delayYears: Math.max(0, delayYears)
    };
  };

  // Function to add a new goal
  const addGoal = (goal: GoalType) => {
    setGoals([...goals, goal]);
    toast({
      title: "Goal Added",
      description: `${goal.name} has been added to your financial goals.`
    });
  };

  // Function to update an existing goal
  const updateGoal = (updatedGoal: GoalType) => {
    setGoals(goals.map(goal => goal.id === updatedGoal.id ? updatedGoal : goal));
    toast({
      title: "Goal Updated",
      description: `${updatedGoal.name} has been updated successfully.`
    });
  };

  // Function to delete a goal
  const deleteGoal = (id: string) => {
    const goalToDelete = goals.find(g => g.id === id);
    setGoals(goals.filter(goal => goal.id !== id));
    
    if (selectedGoal === id && goals.length > 1) {
      setSelectedGoal(goals.find(goal => goal.id !== id)?.id || "");
    }
    
    toast({
      title: "Goal Deleted",
      description: `${goalToDelete?.name || 'Goal'} has been deleted.`
    });
  };

  // Find the selected goal
  const currentGoal = goals.find(g => g.id === selectedGoal) || goals[0];
  
  // Calculate FIRE impact
  const fireImpact = calculateFIREImpact();

  // Handle tab changes
  const handleTabChange = (value: string) => {
    setActiveTab(value);
  };

  return (
    <div className="container mx-auto space-y-8 py-6 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Other Financial Goals</h1>
          <p className="text-muted-foreground mt-1">
            Analyze and track progress of various financial goals and their impact on your FIRE journey
          </p>
        </div>
        <div className="mt-4 md:mt-0">
          <Dialog>
            <DialogTrigger asChild>
              <Button>Add New Goal</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[600px]">
              <DialogHeader>
                <DialogTitle>Add New Financial Goal</DialogTitle>
              </DialogHeader>
              <GoalForm onSubmit={(goal) => addGoal(goal)} />
            </DialogContent>
          </Dialog>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Goals List */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Your Financial Goals</CardTitle>
            <CardDescription>Track and manage your various financial objectives</CardDescription>
          </CardHeader>
          <CardContent>
            <GoalsList 
              goals={goals} 
              selectedGoalId={selectedGoal}
              onSelectGoal={(id) => setSelectedGoal(id)}
              onDeleteGoal={deleteGoal}
            />
          </CardContent>
        </Card>
        
        {/* FIRE Impact Analysis */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>FIRE Impact Analysis</CardTitle>
            <CardDescription>How your financial goals affect your path to financial independence</CardDescription>
          </CardHeader>
          <CardContent>
            <GoalImpactAnalysis 
              fireImpact={fireImpact} 
              goals={goals}
              baselineExpenses={40000}
              currency={settings.currency}
            />
          </CardContent>
        </Card>
      </div>
      
      {currentGoal && (
        <Tabs value={activeTab} onValueChange={handleTabChange} className="space-y-6">
          <TabsList className="grid grid-cols-4 w-full max-w-2xl">
            <TabsTrigger value="overview">Goal Overview</TabsTrigger>
            <TabsTrigger value="timeline">Timeline Analysis</TabsTrigger>
            <TabsTrigger value="breakdown">Allocation Breakdown</TabsTrigger>
            <TabsTrigger value="sensitivity">Sensitivity Analysis</TabsTrigger>
          </TabsList>
          
          <TabsContent value="overview">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>{currentGoal.name}</CardTitle>
                  <CardDescription>Detailed analysis and progress</CardDescription>
                </div>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="outline">Edit Goal</Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[600px]">
                    <DialogHeader>
                      <DialogTitle>Edit {currentGoal.name}</DialogTitle>
                    </DialogHeader>
                    <GoalForm goal={currentGoal} onSubmit={updateGoal} />
                  </DialogContent>
                </Dialog>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="border rounded-lg p-4">
                    <h3 className="text-sm text-muted-foreground mb-1">Target Amount</h3>
                    <p className="text-2xl font-bold">${currentGoal.targetAmount.toLocaleString()}</p>
                  </div>
                  
                  <div className="border rounded-lg p-4">
                    <h3 className="text-sm text-muted-foreground mb-1">Current Savings</h3>
                    <p className="text-2xl font-bold">${currentGoal.currentAmount.toLocaleString()}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {((currentGoal.currentAmount / currentGoal.targetAmount) * 100).toFixed(1)}% of target
                    </p>
                  </div>
                  
                  <div className="border rounded-lg p-4">
                    <h3 className="text-sm text-muted-foreground mb-1">Monthly Contribution</h3>
                    <p className="text-2xl font-bold">${currentGoal.monthlyContribution.toLocaleString()}</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="border rounded-lg p-4">
                    <h3 className="text-sm text-muted-foreground mb-1">Expected Return</h3>
                    <p className="text-2xl font-bold">{currentGoal.expectedReturn}% annually</p>
                    {currentGoal.inflationRate && (
                      <p className="text-xs text-muted-foreground mt-1">
                        Inflation adjusted: {(currentGoal.expectedReturn - (currentGoal.inflationRate || 0)).toFixed(1)}%
                      </p>
                    )}
                  </div>
                  
                  <div className="border rounded-lg p-4">
                    <h3 className="text-sm text-muted-foreground mb-1">Years to Goal</h3>
                    <p className="text-2xl font-bold">{calculateYearsToTarget(currentGoal).toFixed(1)} years</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Target date: {currentGoal.targetDate.toLocaleDateString()}
                    </p>
                  </div>
                </div>
                
                <div className="h-[300px]">
                  <GoalTimelineChart goal={currentGoal} currency={settings.currency} />
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="timeline">
            <Card>
              <CardHeader>
                <CardTitle>Financial Goals Timeline</CardTitle>
                <CardDescription>Projected completion timeline for all goals</CardDescription>
              </CardHeader>
              <CardContent className="h-[400px]">
                <GoalTimelineChart goal={currentGoal} showAllGoals goals={goals} currency={settings.currency} />
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="breakdown">
            <Card>
              <CardHeader>
                <CardTitle>Goal Allocation Breakdown</CardTitle>
                <CardDescription>How your savings are allocated across different goals</CardDescription>
              </CardHeader>
              <CardContent className="h-[400px]">
                <GoalBreakdownChart goals={goals} currency={settings.currency} />
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="sensitivity">
            <Card>
              <CardHeader>
                <CardTitle>Sensitivity Analysis</CardTitle>
                <CardDescription>Explore how changes in variables affect your goal achievement</CardDescription>
              </CardHeader>
              <CardContent className="h-[400px]">
                <GoalSensitivityAnalysis goal={currentGoal} />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      )}
    </div>
  );
};

export default OtherFinancialGoals;
