
import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Shield, Download, Copy, Info, Check, X, BarChart, DollarSign, RefreshCw, ArrowUpDown, Filter, Heart, User } from "lucide-react";
import { toast } from "sonner";
import { Progress } from "@/components/ui/progress";
import { CurrencySelector } from "@/components/ui/currency-selector";
import { formatCurrency } from "@/utils/currencyUtils";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { BarChart as RechartsBarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Legend } from "recharts";

const InsuranceComparison = () => {
  const [selectedInsurance, setSelectedInsurance] = useState("term");
  const [selectedCurrency, setSelectedCurrency] = useState("INR");
  const [formData, setFormData] = useState({
    age: 35,
    gender: "male",
    smoker: false,
    coverageAmount: 1000000,
    term: 20,
    coverageFamily: true,
    occupation: "office",
    annualIncome: 75000,
    preExistingConditions: false,
    medicalHistory: "none",
    healthCoverageAmount: 500000,
    isFamily: true,
    familyMembers: 3
  });
  
  // Sample insurance plans
  const termLifePlans = [
    {
      id: 1,
      provider: "Protector Life",
      name: "Essential Term",
      coverageAmount: 1000000,
      term: 20,
      monthlyPremium: 25.50,
      annualPremium: 306,
      features: ["No medical exam option", "Convertible to permanent", "Level premiums"],
      riderOptions: ["Accelerated death benefit", "Child rider", "Disability waiver"],
      claimSettlement: 95,
      customerRating: 4.3
    },
    {
      id: 2,
      provider: "SecureHealth",
      name: "ValueProtect Term",
      coverageAmount: 1000000,
      term: 20,
      monthlyPremium: 28.75,
      annualPremium: 345,
      features: ["Online application", "Quick approval", "Terminal illness coverage"],
      riderOptions: ["Accidental death", "Return of premium", "Critical illness"],
      claimSettlement: 92,
      customerRating: 4.1
    },
    {
      id: 3,
      provider: "Guardian Shield",
      name: "Premium Term 20",
      coverageAmount: 1000000,
      term: 20,
      monthlyPremium: 31.25,
      annualPremium: 375,
      features: ["Premium lock guarantee", "Physical required", "Higher coverage options"],
      riderOptions: ["Long-term care", "Family income benefit", "Spouse rider"],
      claimSettlement: 97,
      customerRating: 4.7
    },
    {
      id: 4,
      provider: "Liberty Assurance",
      name: "FlexTerm Basic",
      coverageAmount: 1000000,
      term: 20,
      monthlyPremium: 22.92,
      annualPremium: 275,
      features: ["Simplified issue", "Renewable", "Fixed premium"],
      riderOptions: ["Child protection", "Accelerated benefit", "Disability income"],
      claimSettlement: 90,
      customerRating: 3.9
    }
  ];
  
  const healthInsurancePlans = [
    {
      id: 1,
      provider: "BlueStar Health",
      name: "Comprehensive Plus",
      type: "PPO",
      monthlyPremium: 425,
      annualPremium: 5100,
      coverageAmount: 500000,
      deductible: 1500,
      copay: 25,
      outOfPocketMax: 5000,
      networkSize: "Large",
      features: ["Nationwide coverage", "Prescription drug coverage", "Preventive care"],
      customerRating: 4.2
    },
    {
      id: 2,
      provider: "HealthGuard",
      name: "Value Care",
      type: "HMO",
      monthlyPremium: 350,
      annualPremium: 4200,
      coverageAmount: 500000,
      deductible: 2500,
      copay: 30,
      outOfPocketMax: 6000,
      networkSize: "Medium",
      features: ["Low cost visits", "Wellness program", "Telemedicine"],
      customerRating: 3.9
    },
    {
      id: 3,
      provider: "National Health",
      name: "Premium Family Plan",
      type: "PPO",
      monthlyPremium: 625,
      annualPremium: 7500,
      coverageAmount: 750000,
      deductible: 1000,
      copay: 20,
      outOfPocketMax: 4000,
      networkSize: "Very Large",
      features: ["Family coverage", "Dental & vision included", "Mental health"],
      customerRating: 4.5
    },
    {
      id: 4,
      provider: "EssentialCare",
      name: "Basic Health",
      type: "EPO",
      monthlyPremium: 295,
      annualPremium: 3540,
      coverageAmount: 400000,
      deductible: 3000,
      copay: 40,
      outOfPocketMax: 7500,
      networkSize: "Medium",
      features: ["Preventive care", "Emergency services", "Limited specialists"],
      customerRating: 3.7
    }
  ];

  const handleInputChange = (field: string, value: any) => {
    setFormData({
      ...formData,
      [field]: value
    });
  };
  
  // Adjust premiums based on user inputs
  const getAdjustedTermPlans = () => {
    const ageFactor = formData.age < 30 ? 0.8 : formData.age < 40 ? 1.0 : formData.age < 50 ? 1.3 : formData.age < 60 ? 1.8 : 2.5;
    const smokerFactor = formData.smoker ? 2.0 : 1.0;
    const coverageFactor = formData.coverageAmount / 1000000;
    const termFactor = formData.term === 10 ? 0.7 : formData.term === 20 ? 1.0 : 1.4;
    
    return termLifePlans.map(plan => ({
      ...plan,
      coverageAmount: formData.coverageAmount,
      term: formData.term,
      monthlyPremium: Math.round((plan.monthlyPremium * ageFactor * smokerFactor * coverageFactor * termFactor) * 100) / 100,
      annualPremium: Math.round((plan.annualPremium * ageFactor * smokerFactor * coverageFactor * termFactor))
    }));
  };
  
  const getAdjustedHealthPlans = () => {
    const ageFactor = formData.age < 30 ? 0.8 : formData.age < 40 ? 1.0 : formData.age < 50 ? 1.3 : formData.age < 60 ? 1.7 : 2.2;
    const familyFactor = formData.isFamily ? formData.familyMembers * 0.7 : 1.0;
    const coverageFactor = formData.healthCoverageAmount / 500000;
    const conditionFactor = formData.preExistingConditions ? 1.4 : 1.0;
    
    return healthInsurancePlans.map(plan => ({
      ...plan,
      coverageAmount: formData.healthCoverageAmount,
      monthlyPremium: Math.round((plan.monthlyPremium * ageFactor * familyFactor * coverageFactor * conditionFactor)),
      annualPremium: Math.round((plan.annualPremium * ageFactor * familyFactor * coverageFactor * conditionFactor))
    }));
  };
  
  const adjustedTermPlans = getAdjustedTermPlans();
  const adjustedHealthPlans = getAdjustedHealthPlans();
  
  // Sort plans by premium (low to high)
  const sortedTermPlans = [...adjustedTermPlans].sort((a, b) => a.monthlyPremium - b.monthlyPremium);
  const sortedHealthPlans = [...adjustedHealthPlans].sort((a, b) => a.monthlyPremium - b.monthlyPremium);

  // Generate comparative chart data
  const termChartData = sortedTermPlans.map(plan => ({
    name: plan.provider,
    monthlyPremium: plan.monthlyPremium,
    annualPremium: plan.annualPremium,
    rating: plan.customerRating * 20 // Convert rating to percentage for chart
  }));
  
  const healthChartData = sortedHealthPlans.map(plan => ({
    name: plan.provider,
    monthlyPremium: plan.monthlyPremium,
    annualPremium: plan.annualPremium,
    deductible: plan.deductible,
    outOfPocketMax: plan.outOfPocketMax,
    rating: plan.customerRating * 20 // Convert rating to percentage for chart
  }));

  const downloadComparison = () => {
    let content = "INSURANCE COMPARISON REPORT\n";
    content += "==============================\n\n";
    content += `Generated on: ${new Date().toLocaleDateString()}\n\n`;
    
    if (selectedInsurance === "term") {
      content += "TERM LIFE INSURANCE COMPARISON\n";
      content += "------------------------------\n\n";
      content += `Coverage Amount: ${formatCurrency(formData.coverageAmount, selectedCurrency)}\n`;
      content += `Term Length: ${formData.term} years\n`;
      content += `Age: ${formData.age} | Gender: ${formData.gender} | Smoker: ${formData.smoker ? "Yes" : "No"}\n\n`;
      
      content += "PLAN COMPARISON:\n\n";
      sortedTermPlans.forEach((plan, index) => {
        content += `${index + 1}. ${plan.provider} - ${plan.name}\n`;
        content += `   Monthly Premium: ${formatCurrency(plan.monthlyPremium, selectedCurrency)}\n`;
        content += `   Annual Premium: ${formatCurrency(plan.annualPremium, selectedCurrency)}\n`;
        content += `   Features: ${plan.features.join(", ")}\n`;
        content += `   Customer Rating: ${plan.customerRating}/5.0\n`;
        content += `   Claim Settlement: ${plan.claimSettlement}%\n\n`;
      });
    } else {
      content += "HEALTH INSURANCE COMPARISON\n";
      content += "----------------------------\n\n";
      content += `Coverage Amount: ${formatCurrency(formData.healthCoverageAmount, selectedCurrency)}\n`;
      content += `Family Coverage: ${formData.isFamily ? "Yes" : "No"}\n`;
      content += `Age: ${formData.age} | Pre-existing Conditions: ${formData.preExistingConditions ? "Yes" : "No"}\n\n`;
      
      content += "PLAN COMPARISON:\n\n";
      sortedHealthPlans.forEach((plan, index) => {
        content += `${index + 1}. ${plan.provider} - ${plan.name} (${plan.type})\n`;
        content += `   Monthly Premium: ${formatCurrency(plan.monthlyPremium, selectedCurrency)}\n`;
        content += `   Annual Premium: ${formatCurrency(plan.annualPremium, selectedCurrency)}\n`;
        content += `   Deductible: ${formatCurrency(plan.deductible, selectedCurrency)}\n`;
        content += `   Co-pay: ${formatCurrency(plan.copay, selectedCurrency)}\n`;
        content += `   Out-of-pocket Maximum: ${formatCurrency(plan.outOfPocketMax, selectedCurrency)}\n`;
        content += `   Features: ${plan.features.join(", ")}\n`;
        content += `   Customer Rating: ${plan.customerRating}/5.0\n\n`;
      });
    }
    
    content += "RECOMMENDATION:\n";
    content += "Based on premium cost and coverage benefits, we recommend reviewing the top 2 plans in detail.\n\n";
    content += "DISCLAIMER: This comparison is for informational purposes only. Actual premiums and coverage may vary.";
    
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `insurance_comparison_${selectedInsurance}_${new Date().toISOString().slice(0,10)}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    toast.success("Insurance comparison downloaded successfully");
  };
  
  const copyComparison = () => {
    let content = "INSURANCE COMPARISON SUMMARY\n\n";
    
    if (selectedInsurance === "term") {
      content += `Term Life Insurance - ${formatCurrency(formData.coverageAmount, selectedCurrency)} for ${formData.term} years\n\n`;
      
      sortedTermPlans.slice(0, 3).forEach((plan, index) => {
        content += `${index + 1}. ${plan.provider} - ${plan.name}: ${formatCurrency(plan.monthlyPremium, selectedCurrency)}/month\n`;
      });
    } else {
      content += `Health Insurance - ${formatCurrency(formData.healthCoverageAmount, selectedCurrency)} coverage\n\n`;
      
      sortedHealthPlans.slice(0, 3).forEach((plan, index) => {
        content += `${index + 1}. ${plan.provider} - ${plan.name}: ${formatCurrency(plan.monthlyPremium, selectedCurrency)}/month\n`;
      });
    }
    
    navigator.clipboard.writeText(content)
      .then(() => toast.success("Comparison copied to clipboard"))
      .catch(() => toast.error("Failed to copy to clipboard"));
  };

  return (
    <div className="container mx-auto py-8 space-y-8 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Insurance Comparison Tool</h1>
          <p className="text-muted-foreground">
            Compare insurance plans to find the best coverage for your needs
          </p>
        </div>
        <div className="flex items-center gap-2">
          <CurrencySelector 
            value={selectedCurrency} 
            onValueChange={setSelectedCurrency} 
            className="w-[140px]" 
          />
          <Button 
            variant="outline" 
            size="sm" 
            className="gap-1"
            onClick={copyComparison}
          >
            <Copy className="h-4 w-4" />
            Copy
          </Button>
          <Button 
            size="sm" 
            className="gap-1"
            onClick={downloadComparison}
          >
            <Download className="h-4 w-4" />
            Download
          </Button>
        </div>
      </div>
      
      <div className="flex items-center space-x-2 mb-2">
        <div className="flex items-center p-1 px-2 bg-emerald-100 dark:bg-emerald-950 rounded text-xs text-emerald-700 dark:text-emerald-400">
          <RefreshCw className="h-3 w-3 mr-1" />
          <span>🔄 Auto Synced</span>
        </div>
        <span className="text-xs text-muted-foreground">Last updated: Today at {new Date().toLocaleTimeString()}</span>
      </div>
      
      <Tabs defaultValue="term" onValueChange={setSelectedInsurance} className="space-y-6">
        <TabsList className="grid w-full grid-cols-2 max-w-md">
          <TabsTrigger value="term" className="flex items-center gap-2">
            <Shield className="h-4 w-4" />
            Term Life Insurance
          </TabsTrigger>
          <TabsTrigger value="health" className="flex items-center gap-2">
            <Heart className="h-4 w-4" />
            Health Insurance
          </TabsTrigger>
        </TabsList>
        
        {/* Term Life Insurance Tab */}
        <TabsContent value="term" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-1 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Your Information</CardTitle>
                  <CardDescription>Provide details to get personalized quotes</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="age">Age</Label>
                    <div className="flex items-center gap-2">
                      <Input
                        id="age"
                        type="number"
                        min="18"
                        max="75"
                        value={formData.age}
                        onChange={(e) => handleInputChange('age', parseInt(e.target.value))}
                      />
                      <span className="text-sm text-muted-foreground">years</span>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="gender">Gender</Label>
                    <Select
                      value={formData.gender}
                      onValueChange={(value) => handleInputChange('gender', value)}
                    >
                      <SelectTrigger id="gender">
                        <SelectValue placeholder="Select gender" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="female">Female</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="smoker"
                      checked={formData.smoker}
                      onCheckedChange={(checked) => handleInputChange('smoker', checked)}
                    />
                    <Label htmlFor="smoker">I am a smoker</Label>
                  </div>
                  
                  <Separator />
                  
                  <div className="space-y-2">
                    <Label htmlFor="coverageAmount">Coverage Amount</Label>
                    <div className="flex flex-col gap-2">
                      <div className="flex justify-between text-sm">
                        <span>₹250,000</span>
                        <span>₹5,000,000</span>
                      </div>
                      <Slider
                        id="coverageAmount"
                        min={250000}
                        max={5000000}
                        step={50000}
                        value={[formData.coverageAmount]}
                        onValueChange={([value]) => handleInputChange('coverageAmount', value)}
                      />
                      <div className="text-center font-medium">
                        {formatCurrency(formData.coverageAmount, selectedCurrency)}
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="term">Term Length</Label>
                    <Select
                      value={formData.term.toString()}
                      onValueChange={(value) => handleInputChange('term', parseInt(value))}
                    >
                      <SelectTrigger id="term">
                        <SelectValue placeholder="Select term length" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="10">10 Years</SelectItem>
                        <SelectItem value="15">15 Years</SelectItem>
                        <SelectItem value="20">20 Years</SelectItem>
                        <SelectItem value="25">25 Years</SelectItem>
                        <SelectItem value="30">30 Years</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="annualIncome">Annual Income</Label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="annualIncome"
                        type="number"
                        placeholder="Enter your annual income"
                        className="pl-9"
                        value={formData.annualIncome}
                        onChange={(e) => handleInputChange('annualIncome', parseInt(e.target.value))}
                      />
                    </div>
                  </div>
                  
                  <div className="p-4 bg-blue-50 dark:bg-blue-950 rounded-lg">
                    <div className="flex gap-2">
                      <Info className="h-5 w-5 text-blue-500 flex-shrink-0" />
                      <div>
                        <h4 className="text-sm font-medium text-blue-700 dark:text-blue-300">Coverage Recommendation</h4>
                        <p className="text-xs text-blue-600 dark:text-blue-400">
                          Based on your annual income of {formatCurrency(formData.annualIncome, selectedCurrency)}, 
                          experts recommend a coverage amount of {formatCurrency(formData.annualIncome * 10, selectedCurrency)}
                          to {formatCurrency(formData.annualIncome * 15, selectedCurrency)}.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Insurance Tips</CardTitle>
                  <CardDescription>Quick tips to choose the right policy</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex gap-2">
                    <Shield className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-medium">Coverage Amount</h4>
                      <p className="text-xs text-muted-foreground">
                        Aim for 10-15x your annual income to provide adequate financial security for your family.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <Shield className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-medium">Term Length</h4>
                      <p className="text-xs text-muted-foreground">
                        Choose a term that covers your longest financial obligation (e.g., mortgage, children's education).
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <Shield className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-medium">Riders</h4>
                      <p className="text-xs text-muted-foreground">
                        Consider additional features like critical illness or waiver of premium for enhanced protection.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
            
            <div className="md:col-span-2 space-y-6">
              <div className="p-4 bg-muted/20 rounded-lg border">
                <h3 className="text-lg font-medium mb-2">Term Life Insurance Comparison</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Comparing {sortedTermPlans.length} plans based on your profile: {formData.age} year old {formData.gender}, 
                  {formData.smoker ? " smoker" : " non-smoker"}, seeking {formatCurrency(formData.coverageAmount, selectedCurrency)} coverage for {formData.term} years.
                </p>
                
                <div className="border rounded-md">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Insurance Provider</TableHead>
                        <TableHead className="text-right">Monthly Premium</TableHead>
                        <TableHead className="text-right">Coverage</TableHead>
                        <TableHead>Features</TableHead>
                        <TableHead className="text-right">Rating</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {sortedTermPlans.map((plan) => (
                        <TableRow key={plan.id}>
                          <TableCell>
                            <div>
                              <p className="font-medium">{plan.provider}</p>
                              <p className="text-sm text-muted-foreground">{plan.name}</p>
                            </div>
                          </TableCell>
                          <TableCell className="text-right font-medium">
                            {formatCurrency(plan.monthlyPremium, selectedCurrency)}/mo
                            <p className="text-xs text-muted-foreground">{formatCurrency(plan.annualPremium, selectedCurrency)}/yr</p>
                          </TableCell>
                          <TableCell className="text-right">
                            <div>
                              <p>{formatCurrency(plan.coverageAmount, selectedCurrency)}</p>
                              <p className="text-xs text-muted-foreground">{plan.term} years</p>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="text-xs space-y-1">
                              {plan.features.slice(0, 2).map((feature, index) => (
                                <div key={index} className="flex items-center gap-1">
                                  <Check className="h-3 w-3 text-green-500" />
                                  <span>{feature}</span>
                                </div>
                              ))}
                              {plan.features.length > 2 && (
                                <span className="text-xs text-muted-foreground pl-4">+ {plan.features.length - 2} more</span>
                              )}
                            </div>
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex flex-col items-end gap-1">
                              <span className="font-medium">{plan.customerRating}/5.0</span>
                              <div className="w-16">
                                <Progress value={plan.customerRating * 20} className="h-1.5" />
                              </div>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>
              
              {/* Premium Comparison Chart */}
              <Card>
                <CardHeader>
                  <CardTitle>Premium Comparison Chart</CardTitle>
                  <CardDescription>
                    Visual comparison of premiums across different insurance providers
                  </CardDescription>
                </CardHeader>
                <CardContent className="h-80">
                  <ChartContainer
                    config={{
                      monthlyPremium: { theme: { light: "#4f46e5", dark: "#818cf8" }, label: "Monthly Premium" },
                      annualPremium: { theme: { light: "#16a34a", dark: "#4ade80" }, label: "Annual Premium (Monthly Equivalent)" },
                    }}
                  >
                    <ResponsiveContainer width="100%" height="100%">
                      <RechartsBarChart 
                        data={termChartData} 
                        layout="vertical"
                        margin={{ top: 10, right: 30, left: 70, bottom: 10 }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis 
                          type="number" 
                          tickFormatter={(value) => formatCurrency(value, selectedCurrency, { 
                            maximumFractionDigits: 0 
                          })}
                        />
                        <YAxis 
                          dataKey="name" 
                          type="category" 
                          width={60}
                        />
                        <ChartTooltip
                          content={
                            <ChartTooltipContent
                              formatter={(value: number, name: string) => [
                                formatCurrency(value, selectedCurrency),
                                name === "monthlyPremium" ? "Monthly Premium" : 
                                name === "annualPremium" ? "Annual Premium" : 
                                name === "rating" ? "Customer Rating" : name
                              ]}
                            />
                          }
                        />
                        <Legend />
                        <Bar 
                          dataKey="monthlyPremium" 
                          fill="var(--color-monthlyPremium)" 
                          name="Monthly Premium" 
                        />
                        <Bar 
                          dataKey="annualPremium" 
                          fill="var(--color-annualPremium)" 
                          name="Annual Premium" 
                          radius={[0, 4, 4, 0]}
                        />
                      </RechartsBarChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Featured Plan Details</CardTitle>
                  <CardDescription>
                    Detailed information about our recommended plan
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex flex-col sm:flex-row gap-6">
                    <div className="flex-1">
                      <h3 className="font-medium text-lg mb-2">{sortedTermPlans[0]?.provider} - {sortedTermPlans[0]?.name}</h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        This plan offers a good balance of affordability and comprehensive coverage for your needs.
                      </p>
                      
                      <div className="space-y-3">
                        <div className="flex justify-between text-sm">
                          <span>Monthly Premium:</span>
                          <span className="font-medium">{formatCurrency(sortedTermPlans[0]?.monthlyPremium, selectedCurrency)}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Annual Premium:</span>
                          <span className="font-medium">{formatCurrency(sortedTermPlans[0]?.annualPremium, selectedCurrency)}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Coverage Amount:</span>
                          <span className="font-medium">{formatCurrency(sortedTermPlans[0]?.coverageAmount, selectedCurrency)}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Term Length:</span>
                          <span className="font-medium">{sortedTermPlans[0]?.term} years</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Claim Settlement Ratio:</span>
                          <span className="font-medium">{sortedTermPlans[0]?.claimSettlement}%</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex-1 space-y-4">
                      <div>
                        <h4 className="text-sm font-medium mb-2">Key Features</h4>
                        <ul className="text-sm space-y-1">
                          {sortedTermPlans[0]?.features.map((feature, index) => (
                            <li key={index} className="flex items-start gap-2">
                              <Check className="h-4 w-4 text-green-500 mt-0.5" />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div>
                        <h4 className="text-sm font-medium mb-2">Available Riders</h4>
                        <ul className="text-sm space-y-1">
                          {sortedTermPlans[0]?.riderOptions.map((rider, index) => (
                            <li key={index} className="flex items-start gap-2">
                              <Check className="h-4 w-4 text-primary mt-0.5" />
                              <span>{rider}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex justify-between">
                  <Button variant="outline" size="sm" className="gap-1">
                    <Info className="h-4 w-4" />
                    Request More Info
                  </Button>
                  <Button size="sm" className="gap-1">
                    <Shield className="h-4 w-4" />
                    Apply Now
                  </Button>
                </CardFooter>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Compare Plan Features</CardTitle>
                  <CardDescription>Side-by-side comparison of top plans</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="border rounded-md">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Feature</TableHead>
                          {sortedTermPlans.slice(0, 3).map((plan) => (
                            <TableHead key={plan.id}>{plan.provider}</TableHead>
                          ))}
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        <TableRow>
                          <TableCell className="font-medium">Premium</TableCell>
                          {sortedTermPlans.slice(0, 3).map((plan) => (
                            <TableCell key={plan.id}>{formatCurrency(plan.monthlyPremium, selectedCurrency)}/mo</TableCell>
                          ))}
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-medium">Medical Exam</TableCell>
                          {sortedTermPlans.slice(0, 3).map((plan, index) => (
                            <TableCell key={plan.id}>
                              {index === 0 || index === 3 ? (
                                <span className="flex items-center text-green-500">
                                  <Check className="h-4 w-4 mr-1" /> No exam option
                                </span>
                              ) : (
                                <span className="flex items-center text-amber-500">
                                  <Info className="h-4 w-4 mr-1" /> May be required
                                </span>
                              )}
                            </TableCell>
                          ))}
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-medium">Critical Illness Cover</TableCell>
                          {sortedTermPlans.slice(0, 3).map((plan, index) => (
                            <TableCell key={plan.id}>
                              {index === 1 ? (
                                <span className="flex items-center text-green-500">
                                  <Check className="h-4 w-4 mr-1" /> Included
                                </span>
                              ) : (
                                <span className="flex items-center text-muted-foreground">
                                  <X className="h-4 w-4 mr-1" /> Optional rider
                                </span>
                              )}
                            </TableCell>
                          ))}
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-medium">Claim Settlement</TableCell>
                          {sortedTermPlans.slice(0, 3).map((plan) => (
                            <TableCell key={plan.id}>
                              <div className="flex flex-col gap-1">
                                <span>{plan.claimSettlement}%</span>
                                <Progress value={plan.claimSettlement} className="h-1.5" />
                              </div>
                            </TableCell>
                          ))}
                        </TableRow>
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>
        
        {/* Health Insurance Tab */}
        <TabsContent value="health" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-1 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Your Health Information</CardTitle>
                  <CardDescription>Provide details to get personalized quotes</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="h-age">Age</Label>
                    <div className="flex items-center gap-2">
                      <Input
                        id="h-age"
                        type="number"
                        min="18"
                        max="75"
                        value={formData.age}
                        onChange={(e) => handleInputChange('age', parseInt(e.target.value))}
                      />
                      <span className="text-sm text-muted-foreground">years</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="preExistingConditions"
                      checked={formData.preExistingConditions}
                      onCheckedChange={(checked) => handleInputChange('preExistingConditions', checked)}
                    />
                    <Label htmlFor="preExistingConditions">I have pre-existing conditions</Label>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="healthCoverageAmount">Coverage Amount</Label>
                    <div className="flex flex-col gap-2">
                      <div className="flex justify-between text-sm">
                        <span>₹100,000</span>
                        <span>₹2,000,000</span>
                      </div>
                      <Slider
                        id="healthCoverageAmount"
                        min={100000}
                        max={2000000}
                        step={100000}
                        value={[formData.healthCoverageAmount]}
                        onValueChange={([value]) => handleInputChange('healthCoverageAmount', value)}
                      />
                      <div className="text-center font-medium">
                        {formatCurrency(formData.healthCoverageAmount, selectedCurrency)}
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="isFamily">Family Coverage</Label>
                      <Switch
                        id="isFamily"
                        checked={formData.isFamily}
                        onCheckedChange={(checked) => handleInputChange('isFamily', checked)}
                      />
                    </div>
                    {formData.isFamily && (
                      <div className="pt-2">
                        <Label htmlFor="familyMembers" className="text-sm mb-1 block">Number of family members</Label>
                        <Select
                          value={formData.familyMembers.toString()}
                          onValueChange={(value) => handleInputChange('familyMembers', parseInt(value))}
                        >
                          <SelectTrigger id="familyMembers">
                            <SelectValue placeholder="Select number of members" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="2">2 members</SelectItem>
                            <SelectItem value="3">3 members</SelectItem>
                            <SelectItem value="4">4 members</SelectItem>
                            <SelectItem value="5">5+ members</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    )}
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="occupation">Occupation</Label>
                    <Select
                      value={formData.occupation}
                      onValueChange={(value) => handleInputChange('occupation', value)}
                    >
                      <SelectTrigger id="occupation">
                        <SelectValue placeholder="Select occupation" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="office">Office/Desk Job</SelectItem>
                        <SelectItem value="field">Field Work</SelectItem>
                        <SelectItem value="manual">Manual Labor</SelectItem>
                        <SelectItem value="hazardous">Hazardous Occupation</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Health Insurance Tips</CardTitle>
                  <CardDescription>Quick tips to choose the right policy</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex gap-2">
                    <Heart className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-medium">Network Hospitals</h4>
                      <p className="text-xs text-muted-foreground">
                        Check if your preferred hospitals are in the insurer's network for cashless claims.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <Heart className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-medium">Waiting Period</h4>
                      <p className="text-xs text-muted-foreground">
                        Look for policies with shorter waiting periods for pre-existing conditions.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <Heart className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-medium">Sub-limits</h4>
                      <p className="text-xs text-muted-foreground">
                        Check for sub-limits on room rent, specific treatments, or procedures.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
            
            <div className="md:col-span-2 space-y-6">
              <div className="p-4 bg-muted/20 rounded-lg border">
                <h3 className="text-lg font-medium mb-2">Health Insurance Comparison</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Comparing {sortedHealthPlans.length} plans based on your profile: {formData.age} year old, 
                  {formData.preExistingConditions ? " with pre-existing conditions" : " without pre-existing conditions"}, 
                  seeking {formatCurrency(formData.healthCoverageAmount, selectedCurrency)} coverage
                  {formData.isFamily ? ` for ${formData.familyMembers} family members` : " for individual"}.
                </p>
                
                <div className="border rounded-md">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Insurance Provider</TableHead>
                        <TableHead className="text-right">Monthly Premium</TableHead>
                        <TableHead className="text-right">Coverage Details</TableHead>
                        <TableHead>Plan Features</TableHead>
                        <TableHead className="text-right">Rating</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {sortedHealthPlans.map((plan) => (
                        <TableRow key={plan.id}>
                          <TableCell>
                            <div>
                              <p className="font-medium">{plan.provider}</p>
                              <p className="text-sm text-muted-foreground">{plan.name} ({plan.type})</p>
                            </div>
                          </TableCell>
                          <TableCell className="text-right font-medium">
                            {formatCurrency(plan.monthlyPremium, selectedCurrency)}/mo
                            <p className="text-xs text-muted-foreground">{formatCurrency(plan.annualPremium, selectedCurrency)}/yr</p>
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="space-y-1 text-sm">
                              <p>Coverage: {formatCurrency(plan.coverageAmount, selectedCurrency)}</p>
                              <p className="text-xs text-muted-foreground">Deductible: {formatCurrency(plan.deductible, selectedCurrency)}</p>
                              <p className="text-xs text-muted-foreground">Co-pay: {formatCurrency(plan.copay, selectedCurrency)}</p>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="text-xs space-y-1">
                              {plan.features.slice(0, 2).map((feature, index) => (
                                <div key={index} className="flex items-center gap-1">
                                  <Check className="h-3 w-3 text-green-500" />
                                  <span>{feature}</span>
                                </div>
                              ))}
                              {plan.features.length > 2 && (
                                <span className="text-xs text-muted-foreground pl-4">+ {plan.features.length - 2} more</span>
                              )}
                            </div>
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex flex-col items-end gap-1">
                              <span className="font-medium">{plan.customerRating}/5.0</span>
                              <div className="w-16">
                                <Progress value={plan.customerRating * 20} className="h-1.5" />
                              </div>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>
              
              {/* Health Insurance Premium Comparison Chart */}
              <Card>
                <CardHeader>
                  <CardTitle>Health Plan Premium Comparison</CardTitle>
                  <CardDescription>
                    Visual comparison of premiums and costs across different health insurers
                  </CardDescription>
                </CardHeader>
                <CardContent className="h-80">
                  <ChartContainer
                    config={{
                      monthlyPremium: { theme: { light: "#4f46e5", dark: "#818cf8" }, label: "Monthly Premium" },
                      deductible: { theme: { light: "#f97316", dark: "#fb923c" }, label: "Deductible" },
                      outOfPocketMax: { theme: { light: "#e11d48", dark: "#fb7185" }, label: "Out-of-Pocket Max" },
                    }}
                  >
                    <ResponsiveContainer width="100%" height="100%">
                      <RechartsBarChart 
                        data={healthChartData} 
                        layout="vertical"
                        margin={{ top: 10, right: 30, left: 70, bottom: 10 }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis 
                          type="number" 
                          tickFormatter={(value) => formatCurrency(value, selectedCurrency, { 
                            maximumFractionDigits: 0,
                            notation: "compact"
                          })}
                        />
                        <YAxis 
                          dataKey="name" 
                          type="category" 
                          width={60}
                        />
                        <ChartTooltip
                          content={
                            <ChartTooltipContent
                              formatter={(value: number, name: string) => [
                                formatCurrency(value, selectedCurrency),
                                name === "monthlyPremium" ? "Monthly Premium" : 
                                name === "deductible" ? "Deductible" :
                                name === "outOfPocketMax" ? "Out-of-Pocket Maximum" : name
                              ]}
                            />
                          }
                        />
                        <Legend />
                        <Bar 
                          dataKey="monthlyPremium" 
                          fill="var(--color-monthlyPremium)" 
                          name="Monthly Premium" 
                        />
                        <Bar 
                          dataKey="deductible" 
                          fill="var(--color-deductible)" 
                          name="Deductible" 
                        />
                        <Bar 
                          dataKey="outOfPocketMax" 
                          fill="var(--color-outOfPocketMax)" 
                          name="Out-of-Pocket Max" 
                          radius={[0, 4, 4, 0]}
                        />
                      </RechartsBarChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Featured Health Plan Details</CardTitle>
                  <CardDescription>
                    Detailed information about our recommended health plan
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex flex-col sm:flex-row gap-6">
                    <div className="flex-1">
                      <h3 className="font-medium text-lg mb-2">{sortedHealthPlans[0]?.provider} - {sortedHealthPlans[0]?.name}</h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        This {sortedHealthPlans[0]?.type} plan offers comprehensive coverage with a good network of hospitals.
                      </p>
                      
                      <div className="space-y-3">
                        <div className="flex justify-between text-sm">
                          <span>Monthly Premium:</span>
                          <span className="font-medium">{formatCurrency(sortedHealthPlans[0]?.monthlyPremium, selectedCurrency)}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Annual Premium:</span>
                          <span className="font-medium">{formatCurrency(sortedHealthPlans[0]?.annualPremium, selectedCurrency)}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Coverage Amount:</span>
                          <span className="font-medium">{formatCurrency(sortedHealthPlans[0]?.coverageAmount, selectedCurrency)}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Deductible:</span>
                          <span className="font-medium">{formatCurrency(sortedHealthPlans[0]?.deductible, selectedCurrency)}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Co-pay:</span>
                          <span className="font-medium">{formatCurrency(sortedHealthPlans[0]?.copay, selectedCurrency)}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Out-of-Pocket Maximum:</span>
                          <span className="font-medium">{formatCurrency(sortedHealthPlans[0]?.outOfPocketMax, selectedCurrency)}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex-1 space-y-4">
                      <div>
                        <h4 className="text-sm font-medium mb-2">Key Features</h4>
                        <ul className="text-sm space-y-1">
                          {sortedHealthPlans[0]?.features.map((feature, index) => (
                            <li key={index} className="flex items-start gap-2">
                              <Check className="h-4 w-4 text-green-500 mt-0.5" />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div>
                        <h4 className="text-sm font-medium mb-2">Network Size</h4>
                        <div className="flex items-center gap-2">
                          <Progress 
                            value={
                              sortedHealthPlans[0]?.networkSize === "Very Large" ? 95 :
                              sortedHealthPlans[0]?.networkSize === "Large" ? 80 :
                              sortedHealthPlans[0]?.networkSize === "Medium" ? 60 : 40
                            } 
                            className="h-2" 
                          />
                          <span className="text-sm font-medium">{sortedHealthPlans[0]?.networkSize}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex justify-between">
                  <Button variant="outline" size="sm" className="gap-1">
                    <Info className="h-4 w-4" />
                    View Network Hospitals
                  </Button>
                  <Button size="sm" className="gap-1">
                    <Heart className="h-4 w-4" />
                    Apply Now
                  </Button>
                </CardFooter>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Compare Health Plan Features</CardTitle>
                  <CardDescription>Side-by-side comparison of top health plans</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="border rounded-md">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Feature</TableHead>
                          {sortedHealthPlans.slice(0, 3).map((plan) => (
                            <TableHead key={plan.id}>{plan.provider}</TableHead>
                          ))}
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        <TableRow>
                          <TableCell className="font-medium">Premium</TableCell>
                          {sortedHealthPlans.slice(0, 3).map((plan) => (
                            <TableCell key={plan.id}>{formatCurrency(plan.monthlyPremium, selectedCurrency)}/mo</TableCell>
                          ))}
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-medium">Deductible</TableCell>
                          {sortedHealthPlans.slice(0, 3).map((plan) => (
                            <TableCell key={plan.id}>{formatCurrency(plan.deductible, selectedCurrency)}</TableCell>
                          ))}
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-medium">Co-pay</TableCell>
                          {sortedHealthPlans.slice(0, 3).map((plan) => (
                            <TableCell key={plan.id}>{formatCurrency(plan.copay, selectedCurrency)}</TableCell>
                          ))}
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-medium">Out-of-Pocket Max</TableCell>
                          {sortedHealthPlans.slice(0, 3).map((plan) => (
                            <TableCell key={plan.id}>{formatCurrency(plan.outOfPocketMax, selectedCurrency)}</TableCell>
                          ))}
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-medium">Network Size</TableCell>
                          {sortedHealthPlans.slice(0, 3).map((plan) => (
                            <TableCell key={plan.id}>{plan.networkSize}</TableCell>
                          ))}
                        </TableRow>
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default InsuranceComparison;
