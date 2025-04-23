
import React from "react";
import { Button } from "@/components/ui/button";
import { RefreshCw } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";

export const DashboardHeader: React.FC = () => {
  const isMobile = useIsMobile();
  
  return (
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 sm:mb-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Financial Dashboard</h1>
        <p className="text-muted-foreground mt-1 text-sm sm:text-base">
          Your journey to financial independence at a glance
        </p>
      </div>
      <div className="mt-3 md:mt-0 flex items-center space-x-2 sm:space-x-3">
        <Button variant="outline" size={isMobile ? "sm" : "default"} className="h-8 sm:h-9 text-xs sm:text-sm">
          <RefreshCw className="mr-1 sm:mr-2 h-3 w-3 sm:h-4 sm:w-4" />
          <span className="hidden xs:inline">Refresh Data</span>
          <span className="inline xs:hidden">Refresh</span>
        </Button>
        <Button size={isMobile ? "sm" : "default"} className="h-8 sm:h-9 text-xs sm:text-sm">
          <span className="hidden xs:inline">Update Numbers</span>
          <span className="inline xs:hidden">Update</span>
        </Button>
      </div>
    </div>
  );
};
