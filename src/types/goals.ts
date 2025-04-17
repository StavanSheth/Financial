
export interface GoalType {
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
  inflationRate?: number;
}

export interface FireImpactType {
  baseline: number;
  adjusted: number;
  percentageIncrease: number;
  delayYears?: number;
}
