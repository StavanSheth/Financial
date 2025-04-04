
export type GoalType = {
  id: string;
  name: string;
  type: "home" | "education" | "retirement" | "travel" | "business" | "emergency" | "passive-income" | "other";
  targetAmount: number;
  currentAmount: number;
  monthlyContribution: number;
  targetDate: Date;
  expectedReturn: number;
  priority: "low" | "medium" | "high";
  description?: string;
  // Additional fields for enhanced goal analysis
  inflationRate?: number;
  riskFactor?: number;
  alternativeStrategies?: {
    name: string;
    returnRate: number;
    monthlyContribution: number;
  }[];
};

// Types for impact analysis
export type FireImpactType = {
  baseline: number;
  adjusted: number;
  difference: number;
  percentageIncrease: number;
  delayYears?: number;
};

// Type for goal-specific calculations and formulas
export type GoalCalculationType = {
  goalId: string;
  yearsToAchieve: number;
  monthlyImpact: number;
  projectedValue: number;
  successProbability: number;
};
