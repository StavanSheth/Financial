
import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, Calculator, Banknote, Shield } from "lucide-react";

const TaxPlanner = () => {
  const [activeRegime, setActiveRegime] = useState<'old' | 'new'>('new');
  
  return (
    <div className="container mx-auto py-8 space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Tax Planning Tool</h1>
        <p className="text-muted-foreground">
          Optimize your tax strategy by comparing old and new tax regimes
        </p>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Income Details</CardTitle>
          <CardDescription>Enter your income and deduction details</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-1 block">Gross Annual Income</label>
                <Input type="number" placeholder="Enter your gross annual income" defaultValue="1200000" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">House Rent Allowance (HRA)</label>
                <Input type="number" placeholder="Enter HRA if applicable" defaultValue="240000" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Annual Rent Paid</label>
                <Input type="number" placeholder="Enter annual rent paid" defaultValue="300000" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Leave Travel Allowance (LTA)</label>
                <Input type="number" placeholder="Enter LTA if applicable" defaultValue="60000" />
              </div>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-1 block">Section 80C Investments</label>
                <Input type="number" placeholder="EPF, ELSS, PPF, etc." defaultValue="150000" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Section 80D (Health Insurance)</label>
                <Input type="number" placeholder="Health insurance premiums" defaultValue="25000" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Home Loan Interest</label>
                <Input type="number" placeholder="Annual interest paid on home loan" defaultValue="200000" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Standard Deduction</label>
                <Input type="number" placeholder="Standard deduction amount" defaultValue="50000" readOnly />
              </div>
            </div>
          </div>
          
          <Button className="w-full mt-6 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
            Calculate Tax
          </Button>
        </CardContent>
      </Card>
      
      <Tabs defaultValue="comparison" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="comparison">Tax Comparison</TabsTrigger>
          <TabsTrigger value="old-regime">Old Regime Details</TabsTrigger>
          <TabsTrigger value="new-regime">New Regime Details</TabsTrigger>
        </TabsList>
        
        <TabsContent value="comparison" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Old vs New Tax Regime Comparison</CardTitle>
              <CardDescription>See which regime is better for you</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className={`p-6 rounded-xl border-2 ${activeRegime === 'old' ? 'border-green-500 bg-green-50/50 dark:bg-green-950/20' : 'border-muted'}`}>
                  <div className="flex items-center gap-3 mb-4">
                    <Shield className={`h-8 w-8 ${activeRegime === 'old' ? 'text-green-500' : 'text-muted-foreground'}`} />
                    <div>
                      <h3 className="font-semibold text-lg">Old Tax Regime</h3>
                      <p className="text-sm text-muted-foreground">With all deductions & exemptions</p>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm">Gross Income</span>
                      <span className="font-medium">₹12,00,000</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Total Deductions</span>
                      <span className="font-medium">₹4,25,000</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Taxable Income</span>
                      <span className="font-medium">₹7,75,000</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm font-semibold">Tax Payable</span>
                      <span className="font-semibold text-lg">₹67,600</span>
                    </div>
                  </div>
                  
                  <Button 
                    className={`w-full mt-4 ${activeRegime === 'old' ? 'bg-green-500 hover:bg-green-600' : 'bg-muted hover:bg-muted/80'}`}
                    onClick={() => setActiveRegime('old')}
                    variant={activeRegime === 'old' ? 'default' : 'outline'}
                  >
                    {activeRegime === 'old' ? 'Recommended' : 'Select This Regime'}
                  </Button>
                </div>
                
                <div className={`p-6 rounded-xl border-2 ${activeRegime === 'new' ? 'border-blue-500 bg-blue-50/50 dark:bg-blue-950/20' : 'border-muted'}`}>
                  <div className="flex items-center gap-3 mb-4">
                    <Calculator className={`h-8 w-8 ${activeRegime === 'new' ? 'text-blue-500' : 'text-muted-foreground'}`} />
                    <div>
                      <h3 className="font-semibold text-lg">New Tax Regime</h3>
                      <p className="text-sm text-muted-foreground">Lower rates, fewer deductions</p>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm">Gross Income</span>
                      <span className="font-medium">₹12,00,000</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Total Deductions</span>
                      <span className="font-medium">₹50,000</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Taxable Income</span>
                      <span className="font-medium">₹11,50,000</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm font-semibold">Tax Payable</span>
                      <span className="font-semibold text-lg">₹73,125</span>
                    </div>
                  </div>
                  
                  <Button 
                    className={`w-full mt-4 ${activeRegime === 'new' ? 'bg-blue-500 hover:bg-blue-600' : 'bg-muted hover:bg-muted/80'}`}
                    onClick={() => setActiveRegime('new')}
                    variant={activeRegime === 'new' ? 'default' : 'outline'}
                  >
                    {activeRegime === 'new' ? 'Recommended' : 'Select This Regime'}
                  </Button>
                </div>
              </div>
              
              <div className="mt-6 p-4 bg-muted/20 rounded-lg">
                <h3 className="font-semibold mb-2 flex items-center">
                  <Banknote className="h-5 w-5 mr-2 text-green-500" />
                  Recommendation
                </h3>
                <p className="text-sm">
                  Based on your income and deductions, the <span className="font-semibold text-green-500">Old Tax Regime</span> is more 
                  beneficial for you, saving approximately <span className="font-semibold">₹5,525</span> in taxes.
                </p>
                <div className="mt-4">
                  <h4 className="font-medium text-sm mb-2">Tax Saving Opportunities:</h4>
                  <ul className="space-y-1 text-sm">
                    <li className="flex items-center">
                      <ArrowRight className="h-3 w-3 mr-2 text-blue-500" />
                      Invest more in ELSS funds to maximize 80C benefits
                    </li>
                    <li className="flex items-center">
                      <ArrowRight className="h-3 w-3 mr-2 text-blue-500" />
                      Consider NPS additional deduction under Section 80CCD(1B)
                    </li>
                    <li className="flex items-center">
                      <ArrowRight className="h-3 w-3 mr-2 text-blue-500" />
                      Increase health insurance coverage for more 80D benefits
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="old-regime" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Old Tax Regime Calculation</CardTitle>
              <CardDescription>Detailed breakdown of your tax calculation under the old regime</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <h3 className="font-medium">Income</h3>
                <div className="space-y-2">
                  <div className="flex justify-between py-1 border-b">
                    <span>Gross Salary</span>
                    <span className="font-medium">₹12,00,000</span>
                  </div>
                  <div className="flex justify-between py-1 border-b">
                    <span>Standard Deduction</span>
                    <span className="font-medium">-₹50,000</span>
                  </div>
                  <div className="flex justify-between py-1 border-b">
                    <span>HRA Exemption</span>
                    <span className="font-medium">-₹2,40,000</span>
                  </div>
                  <div className="flex justify-between py-1 border-b">
                    <span>LTA Exemption</span>
                    <span className="font-medium">-₹60,000</span>
                  </div>
                </div>
                
                <h3 className="font-medium pt-2">Deductions</h3>
                <div className="space-y-2">
                  <div className="flex justify-between py-1 border-b">
                    <span>Section 80C</span>
                    <span className="font-medium">-₹1,50,000</span>
                  </div>
                  <div className="flex justify-between py-1 border-b">
                    <span>Section 80D</span>
                    <span className="font-medium">-₹25,000</span>
                  </div>
                  <div className="flex justify-between py-1 border-b">
                    <span>Home Loan Interest</span>
                    <span className="font-medium">-₹2,00,000</span>
                  </div>
                </div>
                
                <div className="flex justify-between py-2 font-medium">
                  <span>Taxable Income</span>
                  <span>₹7,75,000</span>
                </div>
                
                <h3 className="font-medium pt-2">Tax Calculation</h3>
                <div className="space-y-2">
                  <div className="flex justify-between py-1 border-b">
                    <span>Up to ₹2,50,000</span>
                    <span className="font-medium">₹0</span>
                  </div>
                  <div className="flex justify-between py-1 border-b">
                    <span>₹2,50,001 to ₹5,00,000 @ 5%</span>
                    <span className="font-medium">₹12,500</span>
                  </div>
                  <div className="flex justify-between py-1 border-b">
                    <span>₹5,00,001 to ₹7,75,000 @ 20%</span>
                    <span className="font-medium">₹55,000</span>
                  </div>
                  <div className="flex justify-between py-1 border-b">
                    <span>Health & Education Cess @ 4%</span>
                    <span className="font-medium">₹2,700</span>
                  </div>
                </div>
                
                <div className="flex justify-between py-2 font-semibold text-lg">
                  <span>Total Tax Payable</span>
                  <span>₹70,200</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="new-regime" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>New Tax Regime Calculation</CardTitle>
              <CardDescription>Detailed breakdown of your tax calculation under the new regime</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <h3 className="font-medium">Income</h3>
                <div className="space-y-2">
                  <div className="flex justify-between py-1 border-b">
                    <span>Gross Salary</span>
                    <span className="font-medium">₹12,00,000</span>
                  </div>
                  <div className="flex justify-between py-1 border-b">
                    <span>Standard Deduction</span>
                    <span className="font-medium">-₹50,000</span>
                  </div>
                </div>
                
                <div className="flex justify-between py-2 font-medium">
                  <span>Taxable Income</span>
                  <span>₹11,50,000</span>
                </div>
                
                <h3 className="font-medium pt-2">Tax Calculation</h3>
                <div className="space-y-2">
                  <div className="flex justify-between py-1 border-b">
                    <span>Up to ₹3,00,000</span>
                    <span className="font-medium">₹0</span>
                  </div>
                  <div className="flex justify-between py-1 border-b">
                    <span>₹3,00,001 to ₹6,00,000 @ 5%</span>
                    <span className="font-medium">₹15,000</span>
                  </div>
                  <div className="flex justify-between py-1 border-b">
                    <span>₹6,00,001 to ₹9,00,000 @ 10%</span>
                    <span className="font-medium">₹30,000</span>
                  </div>
                  <div className="flex justify-between py-1 border-b">
                    <span>₹9,00,001 to ₹11,50,000 @ 15%</span>
                    <span className="font-medium">₹37,500</span>
                  </div>
                  <div className="flex justify-between py-1 border-b">
                    <span>Health & Education Cess @ 4%</span>
                    <span className="font-medium">₹3,300</span>
                  </div>
                </div>
                
                <div className="flex justify-between py-2 font-semibold text-lg">
                  <span>Total Tax Payable</span>
                  <span>₹85,800</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default TaxPlanner;
