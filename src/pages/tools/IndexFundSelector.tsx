
import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { TrendingUp } from "lucide-react";

const IndexFundSelector = () => {
  return (
    <div className="container mx-auto py-8 space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Index Mutual Fund Selector</h1>
        <p className="text-muted-foreground">
          Compare and find the best index funds with low tracking error and expense ratio
        </p>
      </div>
      
      <Card className="bg-gradient-to-r from-blue-50/50 to-fuchsia-50/50 dark:from-blue-950/30 dark:to-fuchsia-950/30">
        <CardContent className="p-8 text-center">
          <TrendingUp className="h-16 w-16 mx-auto mb-4 text-fuchsia-500" />
          <h2 className="text-xl font-bold mb-2">Index Fund Selector Tool</h2>
          <p className="text-muted-foreground mb-6">
            This tool will be implemented soon. It will help you select the best index funds
            by comparing tracking error, expense ratio, and fund performance.
          </p>
          <Button className="bg-gradient-to-r from-blue-600 to-fuchsia-600 hover:from-blue-700 hover:to-fuchsia-700">
            Coming Soon
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default IndexFundSelector;
