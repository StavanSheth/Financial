
import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FileText } from "lucide-react";

const WillGenerator = () => {
  return (
    <div className="container mx-auto py-8 space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Will Template Generator</h1>
        <p className="text-muted-foreground">
          Generate a simple will template based on your assets and dependents
        </p>
      </div>
      
      <Card className="bg-gradient-to-r from-rose-50/50 to-red-50/50 dark:from-rose-950/30 dark:to-red-950/30">
        <CardContent className="p-8 text-center">
          <FileText className="h-16 w-16 mx-auto mb-4 text-rose-500" />
          <h2 className="text-xl font-bold mb-2">Will Template Generator</h2>
          <p className="text-muted-foreground mb-6">
            This tool will be implemented soon. It will help you create a basic will template
            based on your assets, beneficiaries, and legal requirements.
          </p>
          <Button className="bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-700 hover:to-red-700">
            Coming Soon
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default WillGenerator;
