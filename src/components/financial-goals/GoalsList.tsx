
import React from "react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { GoalType } from "@/types/goals";
import { format } from "date-fns";
import { Trash2 } from "lucide-react";
import { 
  Home, GraduationCap, Plane, Building, Shield, 
  CircleDollarSign, FileQuestion
} from "lucide-react";

interface GoalsListProps {
  goals: GoalType[];
  selectedGoalId: string;
  onSelectGoal: (id: string) => void;
  onDeleteGoal: (id: string) => void;
}

export const GoalsList: React.FC<GoalsListProps> = ({
  goals,
  selectedGoalId,
  onSelectGoal,
  onDeleteGoal
}) => {
  const getGoalIcon = (type: string) => {
    switch (type) {
      case "home":
        return <Home className="h-4 w-4" />;
      case "education":
        return <GraduationCap className="h-4 w-4" />;
      case "travel":
        return <Plane className="h-4 w-4" />;
      case "business":
        return <Building className="h-4 w-4" />;
      case "emergency":
        return <Shield className="h-4 w-4" />;
      case "retirement":
        return <CircleDollarSign className="h-4 w-4" />;
      default:
        return <FileQuestion className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-4">
      {goals.length === 0 ? (
        <div className="text-center py-8 text-muted-foreground">
          No financial goals added yet. Click "Add Goal" to get started.
        </div>
      ) : (
        goals.map((goal) => {
          const progress = (goal.currentAmount / goal.targetAmount) * 100;
          
          return (
            <div
              key={goal.id}
              className={`border p-4 rounded-lg transition-colors cursor-pointer ${
                selectedGoalId === goal.id ? "border-primary bg-primary/5" : "hover:bg-muted/50"
              }`}
              onClick={() => onSelectGoal(goal.id)}
            >
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center space-x-2">
                  {getGoalIcon(goal.type)}
                  <h3 className="font-medium">{goal.name}</h3>
                </div>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="h-6 w-6 text-muted-foreground hover:text-destructive"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteGoal(goal.id);
                  }}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">
                    ${goal.currentAmount.toLocaleString()} of ${goal.targetAmount.toLocaleString()}
                  </span>
                  <span className="font-medium">{progress.toFixed(0)}%</span>
                </div>
                
                <Progress value={progress} className="h-2" />
                
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Target: {format(goal.targetDate, "MMM yyyy")}</span>
                  <span className={`
                    ${goal.priority === "high" ? "text-destructive" : 
                      goal.priority === "medium" ? "text-amber-500" : "text-green-500"}
                  `}>
                    {goal.priority.charAt(0).toUpperCase() + goal.priority.slice(1)} Priority
                  </span>
                </div>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
};
