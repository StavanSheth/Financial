
import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { BarChart } from "lucide-react";

const FdVsDebtComparator = () => {
  return (
    <div className="container mx-auto py-8 space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">FD vs Debt Fund Comparator</h1>
        <p className="text-muted-foreground">
          Compare post-tax returns of fixed deposits versus debt mutual funds
        </p>
      </div>
      
      <Card className="bg-gradient-to-r from-amber-50/50 to-yellow-50/50 dark:from-amber-950/30 dark:to-yellow-950/30">
        <CardContent className="p-8 text-center">
          <BarChart className="h-16 w-16 mx-auto mb-4 text-amber-500" />
          <h2 className="text-xl font-bold mb-2">FD vs Debt Fund Comparison Tool</h2>
          <p className="text-muted-foreground mb-6">
            This tool will be implemented soon. It will help you compare the post-tax returns
            of fixed deposits and debt mutual funds based on your tax bracket and investment horizon.
          </p>
          <Button className="bg-gradient-to-r from-amber-600 to-yellow-600 hover:from-amber-700 hover:to-yellow-700">
            Coming Soon
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default FdVsDebtComparator;
