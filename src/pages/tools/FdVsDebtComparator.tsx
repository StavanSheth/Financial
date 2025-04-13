
import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import FdVsDebtComparison from "@/components/comparisons/FdVsDebtComparison";

const FdVsDebtComparator = () => {
  return (
    <div className="container mx-auto py-6">
      <Tabs defaultValue="comparison" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="comparison">Comparison</TabsTrigger>
          <TabsTrigger value="calculator">Calculator</TabsTrigger>
        </TabsList>
        
        <TabsContent value="comparison" className="mt-6">
          <FdVsDebtComparison />
        </TabsContent>
        
        <TabsContent value="calculator" className="mt-6">
          <div className="flex items-center justify-center h-64 border rounded-lg">
            <p className="text-muted-foreground">Calculator feature coming soon...</p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default FdVsDebtComparator;
