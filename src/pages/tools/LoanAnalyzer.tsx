
import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Landmark, Calculator, CreditCard, ArrowRight, BarChart4, Home as HomeIcon } from "lucide-react";

const LoanAnalyzer = () => {
  return (
    <div className="container mx-auto py-8 space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Loan Prepayment Analyzer</h1>
        <p className="text-muted-foreground">
          Calculate how much you can save by prepaying your loans
        </p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Loan Details</CardTitle>
            <CardDescription>Enter your existing loan information</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-1 block">Loan Amount</label>
                <Input type="number" placeholder="Original loan amount" defaultValue="3000000" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Interest Rate (%)</label>
                <Input type="number" placeholder="Annual interest rate" defaultValue="8.5" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Loan Tenure (Years)</label>
                <Input type="number" placeholder="Total loan duration" defaultValue="20" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">EMI Amount</label>
                <Input type="number" placeholder="Monthly payment amount" defaultValue="26057" readOnly />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Loan Start Date</label>
                <Input type="date" defaultValue="2022-01-15" />
              </div>
              
              <div className="pt-4">
                <h3 className="text-sm font-medium mb-3">Loan Type</h3>
                <div className="grid grid-cols-3 gap-4">
                  <Button variant="outline" className="bg-blue-100/50 dark:bg-blue-900/20 border-blue-500">
                    <Home className="h-4 w-4 mr-2" />
                    Home
                  </Button>
                  <Button variant="outline">
                    <CreditCard className="h-4 w-4 mr-2" />
                    Personal
                  </Button>
                  <Button variant="outline">
                    <Landmark className="h-4 w-4 mr-2" />
                    Auto
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Prepayment Details</CardTitle>
            <CardDescription>Enter details about how you want to prepay</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-1 block">Prepayment Amount</label>
                <Input type="number" placeholder="Amount you want to prepay" defaultValue="500000" />
              </div>
              
              <div>
                <label className="text-sm font-medium mb-1 block">Prepayment Date</label>
                <Input type="date" defaultValue="2023-10-15" />
              </div>
              
              <div className="pt-2">
                <h3 className="text-sm font-medium mb-3">Prepayment Option</h3>
                <div className="grid grid-cols-2 gap-4">
                  <Button variant="outline" className="bg-blue-100/50 dark:bg-blue-900/20 border-blue-500">
                    Reduce Tenure
                  </Button>
                  <Button variant="outline">
                    Reduce EMI
                  </Button>
                </div>
              </div>
              
              <div className="pt-2">
                <h3 className="text-sm font-medium mb-3">Additional Options</h3>
                <div className="space-y-2">
                  <div className="flex items-center">
                    <input id="prepay-regular" type="checkbox" className="h-4 w-4 mr-2" />
                    <label htmlFor="prepay-regular" className="text-sm">Make this a regular annual prepayment</label>
                  </div>
                  <div className="flex items-center">
                    <input id="foreclosure-charges" type="checkbox" className="h-4 w-4 mr-2" />
                    <label htmlFor="foreclosure-charges" className="text-sm">Include prepayment/foreclosure charges</label>
                  </div>
                </div>
              </div>
              
              <div>
                <label className="text-sm font-medium mb-1 block">Prepayment Charges (%)</label>
                <Input type="number" placeholder="If applicable" defaultValue="0" />
              </div>
              
              <Button className="w-full mt-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                Calculate Savings
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
      
      <Tabs defaultValue="summary" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="summary">Summary</TabsTrigger>
          <TabsTrigger value="schedule">Amortization Schedule</TabsTrigger>
          <TabsTrigger value="chart">Comparison Chart</TabsTrigger>
        </TabsList>
        
        <TabsContent value="summary" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Prepayment Impact</CardTitle>
              <CardDescription>How prepayment affects your loan</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 rounded-xl border-2 border-red-500 bg-red-50/50 dark:bg-red-950/20">
                  <div className="flex items-center gap-3 mb-4">
                    <Calculator className="h-8 w-8 text-red-500" />
                    <div>
                      <h3 className="font-semibold text-lg">Original Loan</h3>
                      <p className="text-sm text-muted-foreground">Without prepayment</p>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm">Loan Amount</span>
                      <span className="font-medium">₹30,00,000</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Interest Rate</span>
                      <span className="font-medium">8.5%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Monthly EMI</span>
                      <span className="font-medium">₹26,057</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Loan Tenure</span>
                      <span className="font-medium">20 years</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">End Date</span>
                      <span className="font-medium">Jan 15, 2042</span>
                    </div>
                    <div className="flex justify-between pt-2 border-t">
                      <span className="text-sm font-semibold">Total Interest Paid</span>
                      <span className="font-semibold text-red-500">₹32,53,680</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm font-semibold">Total Amount Paid</span>
                      <span className="font-semibold">₹62,53,680</span>
                    </div>
                  </div>
                </div>
                
                <div className="p-6 rounded-xl border-2 border-green-500 bg-green-50/50 dark:bg-green-950/20">
                  <div className="flex items-center gap-3 mb-4">
                    <Calculator className="h-8 w-8 text-green-500" />
                    <div>
                      <h3 className="font-semibold text-lg">With Prepayment</h3>
                      <p className="text-sm text-muted-foreground">After ₹5,00,000 prepayment</p>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm">Loan Amount</span>
                      <span className="font-medium">₹30,00,000</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Interest Rate</span>
                      <span className="font-medium">8.5%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Monthly EMI</span>
                      <span className="font-medium">₹26,057</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">New Loan Tenure</span>
                      <span className="font-medium text-green-600">15 years 2 months</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">New End Date</span>
                      <span className="font-medium text-green-600">Dec 15, 2037</span>
                    </div>
                    <div className="flex justify-between pt-2 border-t">
                      <span className="text-sm font-semibold">Total Interest Paid</span>
                      <span className="font-semibold text-green-600">₹22,62,694</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm font-semibold">Total Amount Paid</span>
                      <span className="font-semibold">₹52,62,694</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mt-8 p-6 rounded-xl border bg-gradient-to-r from-green-100/50 to-blue-100/50 dark:from-green-900/20 dark:to-blue-900/20">
                <h3 className="font-semibold text-lg mb-4">Prepayment Benefits</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="p-4 border rounded-lg bg-white/50 dark:bg-slate-800/50">
                    <h4 className="text-sm text-muted-foreground">Interest Saved</h4>
                    <div className="text-2xl font-bold text-green-500 mt-1">₹9,90,986</div>
                  </div>
                  
                  <div className="p-4 border rounded-lg bg-white/50 dark:bg-slate-800/50">
                    <h4 className="text-sm text-muted-foreground">Time Saved</h4>
                    <div className="text-2xl font-bold text-green-500 mt-1">4 years 10 months</div>
                  </div>
                  
                  <div className="p-4 border rounded-lg bg-white/50 dark:bg-slate-800/50">
                    <h4 className="text-sm text-muted-foreground">Return on Prepayment</h4>
                    <div className="text-2xl font-bold text-green-500 mt-1">19.8% p.a.</div>
                  </div>
                </div>
                
                <div className="mt-4">
                  <h4 className="font-medium mb-2">Recommendations:</h4>
                  <ul className="space-y-1 text-sm">
                    <li className="flex items-center">
                      <ArrowRight className="h-3 w-3 mr-2 text-green-500" />
                      The prepayment has an effective return of 19.8%, which is higher than most investments.
                    </li>
                    <li className="flex items-center">
                      <ArrowRight className="h-3 w-3 mr-2 text-green-500" />
                      Consider making regular annual prepayments to further reduce your loan burden.
                    </li>
                    <li className="flex items-center">
                      <ArrowRight className="h-3 w-3 mr-2 text-green-500" />
                      You'll be debt-free almost 5 years earlier with this prepayment.
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="schedule" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Loan Amortization Schedule</CardTitle>
              <CardDescription>Detailed breakdown of your loan payments</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left font-medium py-2">Year</th>
                      <th className="text-right font-medium py-2">Beginning Balance</th>
                      <th className="text-right font-medium py-2">EMI Paid</th>
                      <th className="text-right font-medium py-2">Principal Paid</th>
                      <th className="text-right font-medium py-2">Interest Paid</th>
                      <th className="text-right font-medium py-2">Ending Balance</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b">
                      <td className="py-2">1</td>
                      <td className="text-right">₹30,00,000</td>
                      <td className="text-right">₹3,12,684</td>
                      <td className="text-right">₹57,582</td>
                      <td className="text-right">₹2,55,102</td>
                      <td className="text-right">₹29,42,418</td>
                    </tr>
                    <tr className="border-b bg-blue-50/30 dark:bg-blue-950/20">
                      <td className="py-2">2</td>
                      <td className="text-right">₹29,42,418</td>
                      <td className="text-right">₹3,12,684</td>
                      <td className="text-right">₹62,712</td>
                      <td className="text-right">₹2,49,972</td>
                      <td className="text-right">₹23,79,706</td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-2 font-medium" colSpan={6}>Prepayment of ₹5,00,000 in October 2023</td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-2">3</td>
                      <td className="text-right">₹23,79,706</td>
                      <td className="text-right">₹3,12,684</td>
                      <td className="text-right">₹1,07,112</td>
                      <td className="text-right">₹2,05,572</td>
                      <td className="text-right">₹22,72,594</td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-2">4</td>
                      <td className="text-right">₹22,72,594</td>
                      <td className="text-right">₹3,12,684</td>
                      <td className="text-right">₹1,16,568</td>
                      <td className="text-right">₹1,96,116</td>
                      <td className="text-right">₹21,56,026</td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-2">5</td>
                      <td className="text-right">₹21,56,026</td>
                      <td className="text-right">₹3,12,684</td>
                      <td className="text-right">₹1,26,820</td>
                      <td className="text-right">₹1,85,864</td>
                      <td className="text-right">₹20,29,206</td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-2">10</td>
                      <td className="text-right">₹13,52,364</td>
                      <td className="text-right">₹3,12,684</td>
                      <td className="text-right">₹1,90,824</td>
                      <td className="text-right">₹1,21,860</td>
                      <td className="text-right">₹11,61,540</td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-2">15</td>
                      <td className="text-right">₹3,12,832</td>
                      <td className="text-right">₹3,12,684</td>
                      <td className="text-right">₹2,87,130</td>
                      <td className="text-right">₹25,554</td>
                      <td className="text-right">₹25,702</td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-2">16</td>
                      <td className="text-right">₹25,702</td>
                      <td className="text-right">₹54,286</td>
                      <td className="text-right">₹25,702</td>
                      <td className="text-right">₹1,157</td>
                      <td className="text-right">₹0</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="chart" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Visual Comparison</CardTitle>
              <CardDescription>How prepayment affects your loan trajectory</CardDescription>
            </CardHeader>
            <CardContent className="h-96 flex items-center justify-center">
              <div className="text-center text-muted-foreground flex flex-col items-center gap-4">
                <BarChart4 className="h-16 w-16 opacity-50" />
                <p>Loan comparison chart will appear here</p>
                <p className="text-sm max-w-md">This chart would show a side-by-side comparison of original vs. prepayment loan schedule, highlighting interest savings and reduced tenure</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default LoanAnalyzer;
