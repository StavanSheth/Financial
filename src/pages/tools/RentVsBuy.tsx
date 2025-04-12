
import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Home, LineChart, ArrowRight, Clock } from "lucide-react";

const RentVsBuy = () => {
  return (
    <div className="container mx-auto py-8 space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Rent vs Buy Calculator</h1>
        <p className="text-muted-foreground">
          Compare the financial impact of renting versus buying your home
        </p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Home Purchase Details</CardTitle>
            <CardDescription>Enter details about the home you're considering buying</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-1 block">Property Price</label>
                <Input type="number" placeholder="Home purchase price" defaultValue="5000000" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Down Payment</label>
                <Input type="number" placeholder="Initial payment amount" defaultValue="1000000" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Loan Amount</label>
                <Input type="number" placeholder="Loan amount" defaultValue="4000000" readOnly />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Loan Interest Rate (%)</label>
                <Input type="number" placeholder="Annual interest rate" defaultValue="7.5" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Loan Term (Years)</label>
                <Input type="number" placeholder="Loan duration in years" defaultValue="20" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Monthly Maintenance</label>
                <Input type="number" placeholder="Society maintenance, repairs, etc." defaultValue="3500" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Property Tax (Yearly)</label>
                <Input type="number" placeholder="Annual property tax" defaultValue="15000" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Expected Annual Appreciation (%)</label>
                <Input type="number" placeholder="Expected property value growth" defaultValue="5" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Rental Details</CardTitle>
            <CardDescription>Enter details about the rental alternative</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-1 block">Monthly Rent</label>
                <Input type="number" placeholder="Current monthly rent" defaultValue="25000" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Security Deposit</label>
                <Input type="number" placeholder="Refundable deposit amount" defaultValue="100000" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Annual Rent Increase (%)</label>
                <Input type="number" placeholder="Expected yearly rent hike" defaultValue="8" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Monthly Renter's Insurance</label>
                <Input type="number" placeholder="Insurance premium if any" defaultValue="500" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Investment Return Rate (%)</label>
                <Input type="number" placeholder="Return on down payment if invested" defaultValue="8" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Comparison Period (Years)</label>
                <Input type="number" placeholder="How many years to compare" defaultValue="15" />
              </div>
              <Button className="w-full mt-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                Calculate Comparison
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
      
      <Tabs defaultValue="summary" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="summary">Summary</TabsTrigger>
          <TabsTrigger value="breakdown">Detailed Breakdown</TabsTrigger>
          <TabsTrigger value="chart">Comparison Chart</TabsTrigger>
        </TabsList>
        
        <TabsContent value="summary" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Analysis Summary</CardTitle>
              <CardDescription>Financial comparison over 15 years</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 rounded-xl border-2 border-blue-500 bg-blue-50/50 dark:bg-blue-950/20">
                  <div className="flex items-center gap-3 mb-4">
                    <Home className="h-8 w-8 text-blue-500" />
                    <div>
                      <h3 className="font-semibold text-lg">Buying</h3>
                      <p className="text-sm text-muted-foreground">Total cost of ownership</p>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm">Mortgage Payments</span>
                      <span className="font-medium">₹76,20,000</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Property Tax</span>
                      <span className="font-medium">₹2,25,000</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Maintenance</span>
                      <span className="font-medium">₹6,30,000</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Total Cost</span>
                      <span className="font-medium">₹84,75,000</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Property Value</span>
                      <span className="font-medium text-green-500">₹1,04,38,723</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm font-semibold">Net Position</span>
                      <span className="font-semibold text-lg text-green-500">+₹19,63,723</span>
                    </div>
                  </div>
                </div>
                
                <div className="p-6 rounded-xl border-2 border-purple-500 bg-purple-50/50 dark:bg-purple-950/20">
                  <div className="flex items-center gap-3 mb-4">
                    <LineChart className="h-8 w-8 text-purple-500" />
                    <div>
                      <h3 className="font-semibold text-lg">Renting</h3>
                      <p className="text-sm text-muted-foreground">Total cost and investment</p>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm">Rent Paid</span>
                      <span className="font-medium">₹69,77,143</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Renter's Insurance</span>
                      <span className="font-medium">₹90,000</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Total Cost</span>
                      <span className="font-medium">₹70,67,143</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Investment Value</span>
                      <span className="font-medium text-green-500">₹31,72,168</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm font-semibold">Net Position</span>
                      <span className="font-semibold text-lg text-red-500">-₹38,94,975</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mt-8 p-6 rounded-xl border bg-gradient-to-r from-blue-100/50 to-purple-100/50 dark:from-blue-900/20 dark:to-purple-900/20">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Home className="h-6 w-6 text-blue-500 mr-3" />
                    <h3 className="font-semibold text-lg">Recommendation</h3>
                  </div>
                  <div className="flex items-center">
                    <Clock className="h-5 w-5 mr-2 text-muted-foreground" />
                    <span className="text-sm">Breakeven Point: Year 8</span>
                  </div>
                </div>
                
                <div className="mt-4 space-y-4">
                  <p>
                    Based on your inputs, <span className="font-semibold text-blue-500">buying is financially advantageous</span> in the long run. 
                    Over 15 years, buying results in a better financial position by approximately <span className="font-semibold">₹58,58,698</span> compared to renting.
                  </p>
                  
                  <div className="space-y-2">
                    <h4 className="font-medium">Key Considerations:</h4>
                    <ul className="space-y-1 text-sm">
                      <li className="flex items-center">
                        <ArrowRight className="h-3 w-3 mr-2 text-blue-500" />
                        Property appreciation (5%) exceeds your investment return rate (8%) when combined with mortgage principal repayment
                      </li>
                      <li className="flex items-center">
                        <ArrowRight className="h-3 w-3 mr-2 text-blue-500" />
                        You'll break even on buying vs. renting in approximately 8 years
                      </li>
                      <li className="flex items-center">
                        <ArrowRight className="h-3 w-3 mr-2 text-blue-500" />
                        Remember to factor in non-financial benefits of ownership: stability, freedom to renovate, etc.
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="breakdown" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Year-by-Year Comparison</CardTitle>
              <CardDescription>Detailed financial breakdown over time</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left font-medium py-2">Year</th>
                      <th className="text-right font-medium py-2">Rent Cost</th>
                      <th className="text-right font-medium py-2">Buy Cost</th>
                      <th className="text-right font-medium py-2">Rent Investment</th>
                      <th className="text-right font-medium py-2">Property Value</th>
                      <th className="text-right font-medium py-2">Advantage</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b">
                      <td className="py-2">1</td>
                      <td className="text-right">₹3,06,000</td>
                      <td className="text-right">₹5,73,000</td>
                      <td className="text-right">₹1,08,000</td>
                      <td className="text-right">₹52,50,000</td>
                      <td className="text-right text-purple-500">Rent</td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-2">2</td>
                      <td className="text-right">₹6,36,480</td>
                      <td className="text-right">₹11,46,000</td>
                      <td className="text-right">₹2,24,640</td>
                      <td className="text-right">₹55,12,500</td>
                      <td className="text-right text-purple-500">Rent</td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-2">3</td>
                      <td className="text-right">₹9,93,398</td>
                      <td className="text-right">₹17,19,000</td>
                      <td className="text-right">₹3,51,011</td>
                      <td className="text-right">₹57,88,125</td>
                      <td className="text-right text-purple-500">Rent</td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-2">4</td>
                      <td className="text-right">₹13,79,870</td>
                      <td className="text-right">₹22,92,000</td>
                      <td className="text-right">₹4,88,092</td>
                      <td className="text-right">₹60,77,531</td>
                      <td className="text-right text-purple-500">Rent</td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-2">5</td>
                      <td className="text-right">₹17,98,259</td>
                      <td className="text-right">₹28,65,000</td>
                      <td className="text-right">₹6,37,139</td>
                      <td className="text-right">₹63,81,408</td>
                      <td className="text-right text-purple-500">Rent</td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-2">6</td>
                      <td className="text-right">₹22,51,120</td>
                      <td className="text-right">₹34,38,000</td>
                      <td className="text-right">₹8,00,110</td>
                      <td className="text-right">₹67,00,478</td>
                      <td className="text-right text-purple-500">Rent</td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-2">7</td>
                      <td className="text-right">₹27,41,209</td>
                      <td className="text-right">₹40,11,000</td>
                      <td className="text-right">₹9,78,919</td>
                      <td className="text-right">₹70,35,502</td>
                      <td className="text-right text-purple-500">Rent</td>
                    </tr>
                    <tr className="border-b bg-blue-50/30 dark:bg-blue-950/20">
                      <td className="py-2">8</td>
                      <td className="text-right">₹32,71,506</td>
                      <td className="text-right">₹45,84,000</td>
                      <td className="text-right">₹11,75,633</td>
                      <td className="text-right">₹73,87,277</td>
                      <td className="text-right text-blue-500">Buy</td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-2">9</td>
                      <td className="text-right">₹38,45,227</td>
                      <td className="text-right">₹51,57,000</td>
                      <td className="text-right">₹13,92,484</td>
                      <td className="text-right">₹77,56,641</td>
                      <td className="text-right text-blue-500">Buy</td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-2">10</td>
                      <td className="text-right">₹44,65,845</td>
                      <td className="text-right">₹57,30,000</td>
                      <td className="text-right">₹16,31,882</td>
                      <td className="text-right">₹81,44,473</td>
                      <td className="text-right text-blue-500">Buy</td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-2">15</td>
                      <td className="text-right">₹70,67,143</td>
                      <td className="text-right">₹84,75,000</td>
                      <td className="text-right">₹31,72,168</td>
                      <td className="text-right">₹1,04,38,723</td>
                      <td className="text-right text-blue-500">Buy</td>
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
              <CardDescription>Rent vs Buy financial trajectory</CardDescription>
            </CardHeader>
            <CardContent className="h-96 flex items-center justify-center">
              <div className="text-center text-muted-foreground flex flex-col items-center gap-4">
                <LineChart className="h-16 w-16 opacity-50" />
                <p>Rent vs Buy comparison chart will appear here</p>
                <p className="text-sm max-w-md">This chart would show the long-term financial position when renting vs buying, including the breakeven point around year 8</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default RentVsBuy;
