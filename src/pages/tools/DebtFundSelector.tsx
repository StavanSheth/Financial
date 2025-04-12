
import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LineChart } from "lucide-react";

const DebtFundSelector = () => {
  return (
    <div className="container mx-auto py-8 space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Debt Mutual Fund Selector</h1>
        <p className="text-muted-foreground">
          Find the right debt mutual funds based on your risk profile and investment horizon
        </p>
      </div>
      
      <Card className="bg-gradient-to-r from-blue-50/50 to-violet-50/50 dark:from-blue-950/30 dark:to-violet-950/30">
        <CardContent className="p-8 text-center">
          <LineChart className="h-16 w-16 mx-auto mb-4 text-violet-500" />
          <h2 className="text-xl font-bold mb-2">Debt Fund Selector Tool</h2>
          <p className="text-muted-foreground mb-6">
            This tool will be implemented soon. It will help you select the best debt mutual funds
            based on your safety preference, liquidity needs, and taxation benefits.
          </p>
          <Button className="bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700">
            Coming Soon
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default DebtFundSelector;
