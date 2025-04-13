
import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Plus, Trash2 } from "lucide-react";
import { GoalForm } from "@/components/financial-goals/GoalForm";
import { GoalImpactChart } from "@/components/financial-goals/GoalImpactChart";
import { GoalBreakdownChart } from "@/components/financial-goals/GoalBreakdownChart";
import { GoalTimelineChart } from "@/components/financial-goals/GoalTimelineChart";
import { GoalsList } from "@/components/financial-goals/GoalsList";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { GoalType } from "@/types/goals";
import { useFinancialSettings } from "@/context/FinancialSettingsContext";
import { formatCurrency } from "@/utils/currencyUtils";

const FinancialGoals = () => {
  const { settings } = useFinancialSettings();
  // State for financial goals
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
      priority: "high"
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
      priority: "medium"
    },
    {
      id: "3",
      name: "Travel Fund",
      type: "travel",
      targetAmount: 20000,
      currentAmount: 5000,
      monthlyContribution: 300,
      targetDate: new Date(2025, 0, 1),
      expectedReturn: 4,
      priority: "low"
    }
  ]);
  const [selectedGoal, setSelectedGoal] = useState<string>(goals[0].id);

  // Calculate years to achieve target
  const calculateYearsToTarget = (goal: GoalType) => {
    const { targetAmount, currentAmount, monthlyContribution, expectedReturn } = goal;
    const annualContribution = monthlyContribution * 12;
    const annualReturnRate = expectedReturn / 100;
    
    // Formula: n = log(FV/P * r - c/P * r + c/P) / log(1 + r)
    // Where: 
    // n = years, FV = target amount, P = current amount
    // r = annual return rate, c = annual contribution
    
    if (annualReturnRate === 0) {
      return (targetAmount - currentAmount) / annualContribution;
    }
    
    const yearsToTarget = Math.log(
      (targetAmount * annualReturnRate - annualContribution * annualReturnRate + annualContribution) / 
      (currentAmount * annualReturnRate + annualContribution)
    ) / Math.log(1 + annualReturnRate);
    
    return isNaN(yearsToTarget) || !isFinite(yearsToTarget) ? 0 : yearsToTarget;
  };

  // Function to add a new goal
  const addGoal = (goal: GoalType) => {
    setGoals([...goals, goal]);
  };

  // Function to update an existing goal
  const updateGoal = (updatedGoal: GoalType) => {
    setGoals(goals.map(goal => goal.id === updatedGoal.id ? updatedGoal : goal));
  };

  // Function to delete a goal
  const deleteGoal = (id: string) => {
    setGoals(goals.filter(goal => goal.id !== id));
    if (selectedGoal === id && goals.length > 1) {
      setSelectedGoal(goals.find(goal => goal.id !== id)?.id || "");
    }
  };

  // Calculate impact on FIRE number (simplified calculation)
  const calculateFIREImpact = () => {
    // Baseline FIRE number (annual expenses * 25, assuming 4% withdrawal rate)
    const annualExpenses = 40000; // Example value
    const baselineFIRE = annualExpenses * 25;
    
    // Additional expenses for goals
    const additionalMonthlyExpenses = goals.reduce((sum, goal) => sum + goal.monthlyContribution, 0);
    const additionalAnnualExpenses = additionalMonthlyExpenses * 12;
    
    // Adjusted FIRE number
    const adjustedFIRE = (annualExpenses + additionalAnnualExpenses) * 25;
    
    return {
      baseline: baselineFIRE,
      adjusted: adjustedFIRE,
      difference: adjustedFIRE - baselineFIRE,
      percentageIncrease: ((adjustedFIRE - baselineFIRE) / baselineFIRE) * 100
    };
  };

  // Find the selected goal
  const currentGoal = goals.find(g => g.id === selectedGoal) || goals[0];
  
  // Calculate FIRE impact
  const fireImpact = calculateFIREImpact();

  return (
    <div className="container mx-auto space-y-8 py-6 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Financial Goals</h1>
          <p className="text-muted-foreground mt-1">
            Track and analyze your progress towards financial goals
          </p>
        </div>
        <div className="mt-4 md:mt-0">
          <Dialog>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Add Goal
              </Button>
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
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Your Goals</CardTitle>
            <CardDescription>Financial goals and their progress</CardDescription>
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
        
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>FIRE Impact Analysis</CardTitle>
            <CardDescription>How your financial goals affect your path to financial independence</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="border rounded-lg p-4">
                <h3 className="text-sm text-muted-foreground mb-1">Baseline FIRE Number</h3>
                <p className="text-2xl font-bold">{formatCurrency(fireImpact.baseline, settings.currency)}</p>
              </div>
              
              <div className="border rounded-lg p-4">
                <h3 className="text-sm text-muted-foreground mb-1">Adjusted FIRE Number</h3>
                <p className="text-2xl font-bold">{formatCurrency(fireImpact.adjusted, settings.currency)}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  +{fireImpact.percentageIncrease.toFixed(1)}% increase due to financial goals
                </p>
              </div>
            </div>
            
            <div className="h-[300px]">
              <GoalImpactChart 
                baselineFIRE={fireImpact.baseline} 
                goals={goals} 
                currency={settings.currency}
              />
            </div>
          </CardContent>
        </Card>
      </div>
      
      <Tabs defaultValue="details" className="space-y-6">
        <TabsList className="grid grid-cols-3 w-full max-w-md">
          <TabsTrigger value="details">Goal Details</TabsTrigger>
          <TabsTrigger value="timeline">Timeline</TabsTrigger>
          <TabsTrigger value="breakdown">Breakdown</TabsTrigger>
        </TabsList>
        
        {currentGoal && (
          <>
            <TabsContent value="details">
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
                      <p className="text-2xl font-bold">{formatCurrency(currentGoal.targetAmount, settings.currency)}</p>
                    </div>
                    
                    <div className="border rounded-lg p-4">
                      <h3 className="text-sm text-muted-foreground mb-1">Current Savings</h3>
                      <p className="text-2xl font-bold">{formatCurrency(currentGoal.currentAmount, settings.currency)}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {((currentGoal.currentAmount / currentGoal.targetAmount) * 100).toFixed(1)}% of target
                      </p>
                    </div>
                    
                    <div className="border rounded-lg p-4">
                      <h3 className="text-sm text-muted-foreground mb-1">Monthly Contribution</h3>
                      <p className="text-2xl font-bold">{formatCurrency(currentGoal.monthlyContribution, settings.currency)}</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="border rounded-lg p-4">
                      <h3 className="text-sm text-muted-foreground mb-1">Expected Return</h3>
                      <p className="text-2xl font-bold">{currentGoal.expectedReturn}% annually</p>
                    </div>
                    
                    <div className="border rounded-lg p-4">
                      <h3 className="text-sm text-muted-foreground mb-1">Years to Goal</h3>
                      <p className="text-2xl font-bold">{calculateYearsToTarget(currentGoal).toFixed(1)} years</p>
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
          </>
        )}
      </Tabs>
    </div>
  );
};

export default FinancialGoals;
