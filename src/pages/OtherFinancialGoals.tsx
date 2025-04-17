
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, PiggyBank, GraduationCap, Car, Home, Luggage, Target, BarChart4 } from "lucide-react";
import { GoalForm } from "@/components/financial-goals/GoalForm";
import { GoalType, FireImpactType } from "@/types/goals";
import { useFinancialSettings } from "@/context/FinancialSettingsContext";
import { formatCurrency } from "@/utils/currencyUtils";
import { GoalBreakdownChart } from "@/components/financial-goals/GoalBreakdownChart";
import { GoalImpactChart } from "@/components/financial-goals/GoalImpactChart";
import { GoalImpactAnalysis } from "@/components/financial-goals/GoalImpactAnalysis";
import { GoalTimelineChart } from "@/components/financial-goals/GoalTimelineChart";
import { GoalSensitivityAnalysis } from "@/components/financial-goals/GoalSensitivityAnalysis";
import { toast } from "sonner";

export default function OtherFinancialGoals() {
  const { settings } = useFinancialSettings();
  const [activeGoal, setActiveGoal] = useState<GoalType | null>(null);
  const [goals, setGoals] = useState<GoalType[]>([
    {
      id: "1",
      name: "Home Purchase",
      type: "home",
      targetAmount: 800000,
      currentAmount: 150000,
      monthlyContribution: 2000,
      targetDate: new Date(2028, 5, 15),
      expectedReturn: 5,
      priority: "high",
      description: "Purchase a family home in the suburbs",
      inflationRate: 3
    },
    {
      id: "2",
      name: "Child's Education",
      type: "education",
      targetAmount: 250000,
      currentAmount: 40000,
      monthlyContribution: 500,
      targetDate: new Date(2032, 8, 1),
      expectedReturn: 7,
      priority: "medium",
      description: "College fund for my daughter",
      inflationRate: 4
    },
    {
      id: "3",
      name: "Travel Fund",
      type: "travel",
      targetAmount: 25000,
      currentAmount: 5000,
      monthlyContribution: 300,
      targetDate: new Date(2026, 2, 10),
      expectedReturn: 6,
      priority: "low",
      description: "European vacation",
      inflationRate: 3
    }
  ]);
  
  // Calculate FIRE impact of goals
  const fireImpact: FireImpactType = {
    baseline: settings.annualExpenses * (100 / settings.fireWithdrawalRate),
    adjusted: settings.annualExpenses * (100 / settings.fireWithdrawalRate) + (goals.reduce((sum, goal) => sum + goal.monthlyContribution * 12, 0) * (100 / settings.fireWithdrawalRate)),
    percentageIncrease: (goals.reduce((sum, goal) => sum + goal.monthlyContribution * 12, 0) * (100 / settings.fireWithdrawalRate)) / (settings.annualExpenses * (100 / settings.fireWithdrawalRate)) * 100,
    delayYears: (goals.reduce((sum, goal) => sum + goal.monthlyContribution * 12, 0) * (100 / settings.fireWithdrawalRate)) / (settings.annualExpenses * 0.04) * 0.4 // Approximate delay calculation
  };

  const handleAddGoal = (newGoal: GoalType) => {
    setGoals([...goals, newGoal]);
    toast.success("New financial goal added successfully");
  };

  const handleUpdateGoal = (updatedGoal: GoalType) => {
    setGoals(goals.map(goal => goal.id === updatedGoal.id ? updatedGoal : goal));
    setActiveGoal(null);
    toast.success("Goal updated successfully");
  };

  const handleDeleteGoal = (id: string) => {
    setGoals(goals.filter(goal => goal.id !== id));
    setActiveGoal(null);
    toast.success("Goal deleted successfully");
  };

  // Helper to get icon for goal type
  const getGoalIcon = (type: string) => {
    switch (type) {
      case "home": return <Home className="h-5 w-5" />;
      case "education": return <GraduationCap className="h-5 w-5" />;
      case "travel": return <Luggage className="h-5 w-5" />;
      case "retirement": return <PiggyBank className="h-5 w-5" />;
      case "vehicle": return <Car className="h-5 w-5" />;
      default: return <Target className="h-5 w-5" />;
    }
  };

  // Calculate goal progress percentage
  const calculateProgress = (goal: GoalType) => {
    return Math.min(Math.round((goal.currentAmount / goal.targetAmount) * 100), 100);
  };

  // Calculate years remaining
  const calculateYearsRemaining = (targetDate: Date) => {
    const today = new Date();
    const differenceMs = targetDate.getTime() - today.getTime();
    const years = differenceMs / (1000 * 60 * 60 * 24 * 365.25);
    return years.toFixed(1);
  };

  return (
    <div className="container mx-auto py-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Financial Goals</h1>
          <p className="text-muted-foreground mt-1">
            Track and manage your financial milestones beyond FIRE
          </p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="mt-4 md:mt-0">
              <Plus className="mr-2 h-4 w-4" />
              Add New Goal
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Add New Financial Goal</DialogTitle>
              <DialogDescription>
                Define a new financial goal to track alongside your FIRE journey
              </DialogDescription>
            </DialogHeader>
            <GoalForm onSubmit={handleAddGoal} />
          </DialogContent>
        </Dialog>
      </div>

      <Tabs defaultValue="goals">
        <TabsList className="mb-6">
          <TabsTrigger value="goals">Goals List</TabsTrigger>
          <TabsTrigger value="impact">FIRE Impact</TabsTrigger>
          <TabsTrigger value="analysis">Goal Analysis</TabsTrigger>
        </TabsList>

        <TabsContent value="goals" className="space-y-6">
          {goals.length === 0 ? (
            <Card>
              <CardContent className="py-10 text-center">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-muted">
                  <Target className="h-10 w-10 text-muted-foreground" />
                </div>
                <h3 className="mt-4 text-lg font-medium">No Financial Goals</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  You haven't set up any financial goals yet. Add your first goal to start tracking your progress.
                </p>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="mt-4">
                      <Plus className="mr-2 h-4 w-4" />
                      Add Your First Goal
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[600px]">
                    <DialogHeader>
                      <DialogTitle>Add New Financial Goal</DialogTitle>
                      <DialogDescription>
                        Define a new financial goal to track alongside your FIRE journey
                      </DialogDescription>
                    </DialogHeader>
                    <GoalForm onSubmit={handleAddGoal} />
                  </DialogContent>
                </Dialog>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {goals.map((goal) => (
                <Card key={goal.id} className="overflow-hidden">
                  <CardHeader className="flex flex-row items-center gap-2 pb-2">
                    <div className={`p-2 rounded-md ${
                      goal.priority === "high" ? "bg-destructive/10 text-destructive" :
                      goal.priority === "medium" ? "bg-amber-500/10 text-amber-500" :
                      "bg-green-500/10 text-green-500"
                    }`}>
                      {getGoalIcon(goal.type)}
                    </div>
                    <div>
                      <CardTitle>{goal.name}</CardTitle>
                      <CardDescription>
                        {calculateYearsRemaining(goal.targetDate)} years to target
                      </CardDescription>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Current: {formatCurrency(goal.currentAmount, settings.currency)}</span>
                          <span>Target: {formatCurrency(goal.targetAmount, settings.currency)}</span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <div 
                            className={`h-full ${
                              goal.priority === "high" ? "bg-destructive" :
                              goal.priority === "medium" ? "bg-amber-500" :
                              "bg-green-500"
                            }`}
                            style={{ width: `${calculateProgress(goal)}%` }}
                          />
                        </div>
                        <div className="text-xs text-right text-muted-foreground">
                          {calculateProgress(goal)}% complete
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-2 text-sm">
                        <div className="border rounded-md p-2">
                          <div className="text-muted-foreground text-xs">Monthly</div>
                          <div className="font-medium">{formatCurrency(goal.monthlyContribution, settings.currency)}</div>
                        </div>
                        <div className="border rounded-md p-2">
                          <div className="text-muted-foreground text-xs">Expected Return</div>
                          <div className="font-medium">{goal.expectedReturn}%</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button variant="outline" className="w-full" onClick={() => setActiveGoal(goal)}>
                      View Details
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          )}
          
          {/* Goal Details Dialog */}
          {activeGoal && (
            <Dialog open={!!activeGoal} onOpenChange={(open) => !open && setActiveGoal(null)}>
              <DialogContent className="sm:max-w-[900px]">
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-2">
                    {getGoalIcon(activeGoal.type)}
                    {activeGoal.name}
                  </DialogTitle>
                  <DialogDescription>
                    {activeGoal.description || `Target Date: ${activeGoal.targetDate.toLocaleDateString()}`}
                  </DialogDescription>
                </DialogHeader>
                
                <Tabs defaultValue="details">
                  <TabsList className="mb-4">
                    <TabsTrigger value="details">Details</TabsTrigger>
                    <TabsTrigger value="timeline">Timeline</TabsTrigger>
                    <TabsTrigger value="sensitivity">Sensitivity</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="details">
                    <GoalForm goal={activeGoal} onSubmit={handleUpdateGoal} />
                  </TabsContent>
                  
                  <TabsContent value="timeline">
                    <div className="h-[300px] mb-4">
                      <GoalTimelineChart goal={activeGoal} currency={settings.currency} />
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="sensitivity">
                    <GoalSensitivityAnalysis goal={activeGoal} currency={settings.currency} />
                  </TabsContent>
                </Tabs>
                
                <DialogFooter className="flex justify-between">
                  <Button variant="destructive" onClick={() => handleDeleteGoal(activeGoal.id)}>
                    Delete Goal
                  </Button>
                  <Button variant="outline" onClick={() => setActiveGoal(null)}>
                    Close
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          )}
        </TabsContent>

        <TabsContent value="impact">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Goals Breakdown</CardTitle>
                <CardDescription>Monthly contribution allocation</CardDescription>
              </CardHeader>
              <CardContent className="h-[350px]">
                <GoalBreakdownChart goals={goals} currency={settings.currency} />
              </CardContent>
              <CardFooter className="text-sm text-muted-foreground">
                Total monthly contribution: {formatCurrency(goals.reduce((sum, goal) => sum + goal.monthlyContribution, 0), settings.currency)}
              </CardFooter>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>FIRE Impact</CardTitle>
                <CardDescription>How your goals affect your FIRE number</CardDescription>
              </CardHeader>
              <CardContent className="h-[350px]">
                <GoalImpactChart 
                  baselineFIRE={fireImpact.baseline}
                  goals={goals}
                  currency={settings.currency}
                />
              </CardContent>
              <CardFooter className="text-sm text-muted-foreground">
                Your goals increase your FIRE number by {formatCurrency(fireImpact.adjusted - fireImpact.baseline, settings.currency)} ({fireImpact.percentageIncrease.toFixed(1)}%)
              </CardFooter>
            </Card>
          </div>
          
          <Card className="mt-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart4 className="h-5 w-5" />
                Detailed FIRE Impact Analysis
              </CardTitle>
              <CardDescription>
                Understand how your financial goals affect your journey to financial independence
              </CardDescription>
            </CardHeader>
            <CardContent>
              <GoalImpactAnalysis 
                fireImpact={fireImpact} 
                goals={goals}
                baselineExpenses={settings.annualExpenses}
                currency={settings.currency}
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analysis">
          <Card>
            <CardHeader>
              <CardTitle>Financial Goals Analysis</CardTitle>
              <CardDescription>Compare and analyze your goals</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {goals.map((goal) => (
                    <div key={goal.id} className="border rounded-lg p-4">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-medium flex items-center gap-1">
                          {getGoalIcon(goal.type)}
                          {goal.name}
                        </h3>
                        <span className={`text-xs px-2 py-0.5 rounded-full ${
                          goal.priority === "high" ? "bg-destructive/10 text-destructive" :
                          goal.priority === "medium" ? "bg-amber-500/10 text-amber-500" :
                          "bg-green-500/10 text-green-500"
                        }`}>
                          {goal.priority.charAt(0).toUpperCase() + goal.priority.slice(1)}
                        </span>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-2 mb-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Target:</span> 
                          <span className="font-medium ml-1">{formatCurrency(goal.targetAmount, settings.currency)}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Current:</span> 
                          <span className="font-medium ml-1">{formatCurrency(goal.currentAmount, settings.currency)}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Monthly:</span> 
                          <span className="font-medium ml-1">{formatCurrency(goal.monthlyContribution, settings.currency)}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Return:</span> 
                          <span className="font-medium ml-1">{goal.expectedReturn}%</span>
                        </div>
                      </div>
                      
                      <Button variant="outline" size="sm" className="w-full" onClick={() => setActiveGoal(goal)}>
                        Analyze Goal
                      </Button>
                    </div>
                  ))}
                </div>
                
                <div className="rounded-lg bg-muted p-4">
                  <h3 className="font-medium mb-2">Goal Optimization Tips</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Focus on high-priority goals for better resource allocation</li>
                    <li>• Review goals quarterly to ensure they remain aligned with your life plans</li>
                    <li>• Consider increasing contributions to goals with higher expected returns</li>
                    <li>• Balance short-term and long-term goals for better financial stability</li>
                    <li>• Adjust your retirement planning to account for your other financial goals</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
