
import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Shield } from "lucide-react";

const InsuranceComparison = () => {
  return (
    <div className="container mx-auto py-8 space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Insurance Comparison Tool</h1>
        <p className="text-muted-foreground">
          Compare term and health insurance plans to find the right coverage
        </p>
      </div>
      
      <Card className="bg-gradient-to-r from-teal-50/50 to-cyan-50/50 dark:from-teal-950/30 dark:to-cyan-950/30">
        <CardContent className="p-8 text-center">
          <Shield className="h-16 w-16 mx-auto mb-4 text-teal-500" />
          <h2 className="text-xl font-bold mb-2">Insurance Comparison Tool</h2>
          <p className="text-muted-foreground mb-6">
            This tool will be implemented soon. It will help you compare term and health insurance plans
            based on coverage, premiums, and claim settlement ratios.
          </p>
          <Button className="bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700">
            Coming Soon
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default InsuranceComparison;
