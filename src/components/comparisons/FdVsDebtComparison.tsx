
import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Download, Copy, InfoIcon } from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { toast } from "sonner";
import { formatCurrency } from "@/utils/currencyUtils";

interface FdVsDebtComparisonProps {
  currency: string;
}

const FdVsDebtComparison: React.FC<FdVsDebtComparisonProps> = ({ currency }) => {
  // Sample data - in a real app this would come from user inputs or API
  const returnData = {
    fdReturn: 5.45,
    debtReturn: 6.86,
    fdTaxRate: 30,
    debtTaxRate: 20,
    investmentAmount: 100000,
    duration: 3 // years
  };

  // Calculate effective returns and values
  const fdEffectiveReturn = returnData.fdReturn;
  const debtEffectiveReturn = returnData.debtReturn;
  
  const fdFinalValue = returnData.investmentAmount * Math.pow((1 + fdEffectiveReturn / 100), returnData.duration);
  const debtFundFinalValue = returnData.investmentAmount * Math.pow((1 + debtEffectiveReturn / 100), returnData.duration);
  
  const difference = debtFundFinalValue - fdFinalValue;
  const percentageDifference = ((debtFundFinalValue - fdFinalValue) / fdFinalValue) * 100;

  // Download comparison as text
  const downloadComparison = () => {
    const content = `FD VS DEBT FUND COMPARISON\n\n` +
      `Investment Amount: ${formatCurrency(returnData.investmentAmount, currency)}\n` +
      `Investment Duration: ${returnData.duration} years\n\n` +
      `FIXED DEPOSIT (FD)\n` +
      `Interest Rate: ${returnData.fdReturn.toFixed(2)}%\n` +
      `Tax Rate: ${returnData.fdTaxRate}%\n` +
      `Net Effective Return: ${fdEffectiveReturn.toFixed(2)}%\n` +
      `Maturity Amount: ${formatCurrency(Math.round(fdFinalValue), currency)}\n\n` +
      `DEBT FUND\n` +
      `Expected Return: ${returnData.debtReturn.toFixed(2)}%\n` +
      `Tax Rate: ${returnData.debtTaxRate}%\n` +
      `Net Effective Return: ${debtEffectiveReturn.toFixed(2)}%\n` +
      `Maturity Amount: ${formatCurrency(Math.round(debtFundFinalValue), currency)}\n\n` +
      `COMPARISON\n` +
      `Absolute Difference: ${formatCurrency(Math.round(difference), currency)}\n` +
      `Percentage Difference: ${percentageDifference.toFixed(2)}%\n`;
    
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "fd_vs_debt_comparison.txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    toast.success("Comparison downloaded successfully");
  };

  // Copy comparison to clipboard
  const copyComparison = () => {
    const content = 
      `FD vs Debt Fund Comparison\n\n` +
      `FD Net Return: ${fdEffectiveReturn.toFixed(2)}%\n` +
      `Debt Fund Net Return: ${debtEffectiveReturn.toFixed(2)}%\n` +
      `Advantage: ${percentageDifference.toFixed(2)}% better returns with Debt Fund`;
    
    navigator.clipboard.writeText(content)
      .then(() => toast.success("Comparison copied to clipboard"))
      .catch(() => toast.error("Failed to copy comparison"));
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">FD vs Debt Fund</h1>
          <p className="text-muted-foreground">Compare post-tax returns of Fixed Deposits & Debt Funds</p>
        </div>
        <div className="flex space-x-2 mt-4 md:mt-0">
          <Button variant="outline" size="sm" onClick={copyComparison} className="flex items-center gap-1">
            <Copy className="h-4 w-4" />
            Copy
          </Button>
          <Button variant="default" size="sm" onClick={downloadComparison} className="flex items-center gap-1">
            <Download className="h-4 w-4" />
            Download
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        {/* FD Return Card */}
        <Card className="overflow-hidden border-2 border-blue-900/20 bg-gradient-to-br from-blue-950 to-blue-900">
          <CardHeader className="pb-2">
            <CardTitle className="text-white">Net Effective Return</CardTitle>
            <CardDescription className="text-blue-200">Annualized post-tax return</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-white tracking-tight">
              {fdEffectiveReturn.toFixed(8)}%
            </div>
            <div className="mt-4 text-sm text-blue-200">
              <div className="flex justify-between mb-1">
                <span>Pre-Tax Return</span>
                <span>{returnData.fdReturn.toFixed(2)}%</span>
              </div>
              <div className="flex justify-between">
                <span>Tax Rate</span>
                <span>{returnData.fdTaxRate}%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Debt Fund Return Card */}
        <Card className="overflow-hidden border-2 border-green-900/20 bg-gradient-to-br from-green-950 to-green-900">
          <CardHeader className="pb-2">
            <CardTitle className="text-white">Net Effective Return</CardTitle>
            <CardDescription className="text-green-200">Annualized post-tax return</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-white tracking-tight">
              {debtEffectiveReturn.toFixed(8)}%
            </div>
            <div className="mt-4 text-sm text-green-200">
              <div className="flex justify-between mb-1">
                <span>Pre-Tax Return</span>
                <span>{returnData.debtReturn.toFixed(2)}%</span>
              </div>
              <div className="flex justify-between">
                <span>Tax Rate</span>
                <span>{returnData.debtTaxRate}%</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border-none shadow-md mt-6">
        <CardHeader className="bg-muted/30">
          <CardTitle className="text-xl">Investment Outcome Comparison</CardTitle>
          <CardDescription>
            Projected growth of {formatCurrency(returnData.investmentAmount, currency)} over {returnData.duration} years
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="font-medium text-lg flex items-center gap-2">
                Fixed Deposit
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <InfoIcon className="h-4 w-4 text-muted-foreground" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="max-w-xs">Fixed Deposits are taxed at your income tax slab rate on the interest earned annually, even if not withdrawn.</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </h3>
              <div className="grid gap-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Initial Investment</span>
                  <span>{formatCurrency(returnData.investmentAmount, currency)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Interest Rate</span>
                  <span>{returnData.fdReturn.toFixed(2)}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Tax Rate</span>
                  <span>{returnData.fdTaxRate}%</span>
                </div>
                <div className="flex justify-between font-medium border-t pt-2 mt-2">
                  <span>Maturity Amount</span>
                  <span>{formatCurrency(Math.round(fdFinalValue), currency)}</span>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <h3 className="font-medium text-lg flex items-center gap-2">
                Debt Fund
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <InfoIcon className="h-4 w-4 text-muted-foreground" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="max-w-xs">Debt funds held for more than 3 years are taxed at 20% after indexation benefits, potentially reducing effective tax rate.</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </h3>
              <div className="grid gap-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Initial Investment</span>
                  <span>{formatCurrency(returnData.investmentAmount, currency)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Expected Return</span>
                  <span>{returnData.debtReturn.toFixed(2)}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Tax Rate</span>
                  <span>{returnData.debtTaxRate}%</span>
                </div>
                <div className="flex justify-between font-medium border-t pt-2 mt-2">
                  <span>Maturity Amount</span>
                  <span>{formatCurrency(Math.round(debtFundFinalValue), currency)}</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-8 p-4 bg-muted/50 rounded-lg border">
            <h3 className="font-medium mb-2">Analysis Summary</h3>
            <p className="text-sm mb-4">
              Based on the current rates and tax implications, investing in debt funds would yield 
              <span className="font-medium text-green-600"> {formatCurrency(Math.round(difference), currency)}</span> more 
              (<span className="font-medium text-green-600">{percentageDifference.toFixed(2)}%</span> higher return) 
              compared to a fixed deposit over the {returnData.duration}-year period.
            </p>
            <div className="text-sm text-muted-foreground">
              <p>
                <strong>Key considerations:</strong> FDs offer guaranteed returns but lower effective yield due to higher taxation. 
                Debt funds provide potentially higher returns and tax efficiency but come with market risk.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default FdVsDebtComparison;
