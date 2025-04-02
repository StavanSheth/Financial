
export type GoalType = {
  id: string;
  name: string;
  type: "home" | "education" | "retirement" | "travel" | "business" | "emergency" | "other";
  targetAmount: number;
  currentAmount: number;
  monthlyContribution: number;
  targetDate: Date;
  expectedReturn: number;
  priority: "low" | "medium" | "high";
  description?: string;
};
