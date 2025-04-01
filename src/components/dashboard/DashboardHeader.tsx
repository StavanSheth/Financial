
import React from "react";
import { Button } from "@/components/ui/button";
import { RefreshCw } from "lucide-react";

export const DashboardHeader: React.FC = () => {
  return (
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Financial Dashboard</h1>
        <p className="text-muted-foreground mt-1">
          Your journey to financial independence at a glance
        </p>
      </div>
      <div className="mt-4 md:mt-0 flex items-center space-x-2">
        <Button variant="outline" size="sm" className="h-9">
          <RefreshCw className="mr-2 h-4 w-4" />
          Refresh Data
        </Button>
        <Button size="sm" className="h-9">Update Numbers</Button>
      </div>
    </div>
  );
};
