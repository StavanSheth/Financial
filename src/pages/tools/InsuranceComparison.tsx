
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

const InsuranceComparison = () => {
  const [selectedInsurance, setSelectedInsurance] = useState("term");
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

  const downloadComparison = () => {
    let content = "INSURANCE COMPARISON REPORT\n";
    content += "==============================\n\n";
    content += `Generated on: ${new Date().toLocaleDateString()}\n\n`;
    
    if (selectedInsurance === "term") {
      content += "TERM LIFE INSURANCE COMPARISON\n";
      content += "------------------------------\n\n";
      content += `Coverage Amount: $${formData.coverageAmount.toLocaleString()}\n`;
      content += `Term Length: ${formData.term} years\n`;
      content += `Age: ${formData.age} | Gender: ${formData.gender} | Smoker: ${formData.smoker ? "Yes" : "No"}\n\n`;
      
      content += "PLAN COMPARISON:\n\n";
      sortedTermPlans.forEach((plan, index) => {
        content += `${index + 1}. ${plan.provider} - ${plan.name}\n`;
        content += `   Monthly Premium: $${plan.monthlyPremium.toFixed(2)}\n`;
        content += `   Annual Premium: $${plan.annualPremium.toFixed(2)}\n`;
        content += `   Features: ${plan.features.join(", ")}\n`;
        content += `   Customer Rating: ${plan.customerRating}/5.0\n`;
        content += `   Claim Settlement: ${plan.claimSettlement}%\n\n`;
      });
    } else {
      content += "HEALTH INSURANCE COMPARISON\n";
      content += "----------------------------\n\n";
      content += `Coverage Amount: $${formData.healthCoverageAmount.toLocaleString()}\n`;
      content += `Family Coverage: ${formData.isFamily ? "Yes" : "No"}\n`;
      content += `Age: ${formData.age} | Pre-existing Conditions: ${formData.preExistingConditions ? "Yes" : "No"}\n\n`;
      
      content += "PLAN COMPARISON:\n\n";
      sortedHealthPlans.forEach((plan, index) => {
        content += `${index + 1}. ${plan.provider} - ${plan.name} (${plan.type})\n`;
        content += `   Monthly Premium: $${plan.monthlyPremium.toFixed(2)}\n`;
        content += `   Annual Premium: $${plan.annualPremium.toFixed(2)}\n`;
        content += `   Deductible: $${plan.deductible}\n`;
        content += `   Co-pay: $${plan.copay}\n`;
        content += `   Out-of-pocket Maximum: $${plan.outOfPocketMax}\n`;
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
      content += `Term Life Insurance - $${formData.coverageAmount.toLocaleString()} for ${formData.term} years\n\n`;
      
      sortedTermPlans.slice(0, 3).forEach((plan, index) => {
        content += `${index + 1}. ${plan.provider} - ${plan.name}: $${plan.monthlyPremium.toFixed(2)}/month\n`;
      });
    } else {
      content += `Health Insurance - $${formData.healthCoverageAmount.toLocaleString()} coverage\n\n`;
      
      sortedHealthPlans.slice(0, 3).forEach((plan, index) => {
        content += `${index + 1}. ${plan.provider} - ${plan.name}: $${plan.monthlyPremium.toFixed(2)}/month\n`;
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
                        <span>$250,000</span>
                        <span>$5,000,000</span>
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
                        ${formData.coverageAmount.toLocaleString()}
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
                          Based on your annual income of ${formData.annualIncome.toLocaleString()}, 
                          experts recommend a coverage amount of ${(formData.annualIncome * 10).toLocaleString()} 
                          to ${(formData.annualIncome * 15).toLocaleString()}.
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
                  {formData.smoker ? " smoker" : " non-smoker"}, seeking ${formData.coverageAmount.toLocaleString()} coverage for {formData.term} years.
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
                            ${plan.monthlyPremium.toFixed(2)}/mo
                            <p className="text-xs text-muted-foreground">${plan.annualPremium}/yr</p>
                          </TableCell>
                          <TableCell className="text-right">
                            <div>
                              <p>${plan.coverageAmount.toLocaleString()}</p>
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
                          <span className="font-medium">${sortedTermPlans[0]?.monthlyPremium.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Annual Premium:</span>
                          <span className="font-medium">${sortedTermPlans[0]?.annualPremium}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Coverage Amount:</span>
                          <span className="font-medium">${sortedTermPlans[0]?.coverageAmount.toLocaleString()}</span>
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
                            <TableCell key={plan.id}>${plan.monthlyPremium.toFixed(2)}/mo</TableCell>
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
                                  <Check className="h-4 w-4 mr-1" /> Required
                                </span>
                              )}
                            </TableCell>
                          ))}
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-medium">Convertible</TableCell>
                          {sortedTermPlans.slice(0, 3).map((plan, index) => (
                            <TableCell key={plan.id}>
                              {index === 0 || index === 2 ? (
                                <span className="flex items-center text-green-500">
                                  <Check className="h-4 w-4 mr-1" /> Yes
                                </span>
                              ) : (
                                <span className="flex items-center text-red-500">
                                  <X className="h-4 w-4 mr-1" /> No
                                </span>
                              )}
                            </TableCell>
                          ))}
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-medium">Claim Settlement</TableCell>
                          {sortedTermPlans.slice(0, 3).map((plan) => (
                            <TableCell key={plan.id}>{plan.claimSettlement}%</TableCell>
                          ))}
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-medium">Customer Rating</TableCell>
                          {sortedTermPlans.slice(0, 3).map((plan) => (
                            <TableCell key={plan.id}>{plan.customerRating}/5.0</TableCell>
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
                  <CardTitle>Your Health Profile</CardTitle>
                  <CardDescription>Provide details to get personalized quotes</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="healthAge">Age</Label>
                    <div className="flex items-center gap-2">
                      <Input
                        id="healthAge"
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
                    <Label htmlFor="occupation">Occupation</Label>
                    <Select
                      value={formData.occupation}
                      onValueChange={(value) => handleInputChange('occupation', value)}
                    >
                      <SelectTrigger id="occupation">
                        <SelectValue placeholder="Select occupation type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="office">Office/Desk Job</SelectItem>
                        <SelectItem value="light">Light Physical Work</SelectItem>
                        <SelectItem value="heavy">Heavy Physical Work</SelectItem>
                        <SelectItem value="hazardous">Hazardous Occupation</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="preExistingConditions"
                      checked={formData.preExistingConditions}
                      onCheckedChange={(checked) => handleInputChange('preExistingConditions', checked)}
                    />
                    <Label htmlFor="preExistingConditions">I have pre-existing conditions</Label>
                  </div>
                  
                  {formData.preExistingConditions && (
                    <div className="space-y-2">
                      <Label htmlFor="medicalHistory">Medical History</Label>
                      <Select
                        value={formData.medicalHistory}
                        onValueChange={(value) => handleInputChange('medicalHistory', value)}
                      >
                        <SelectTrigger id="medicalHistory">
                          <SelectValue placeholder="Select condition type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="none">None</SelectItem>
                          <SelectItem value="diabetes">Diabetes</SelectItem>
                          <SelectItem value="hypertension">Hypertension</SelectItem>
                          <SelectItem value="heart">Heart Condition</SelectItem>
                          <SelectItem value="multiple">Multiple Conditions</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  )}
                  
                  <Separator />
                  
                  <div className="space-y-2">
                    <Label htmlFor="healthCoverageAmount">Coverage Amount</Label>
                    <div className="flex flex-col gap-2">
                      <div className="flex justify-between text-sm">
                        <span>$200,000</span>
                        <span>$1,000,000</span>
                      </div>
                      <Slider
                        id="healthCoverageAmount"
                        min={200000}
                        max={1000000}
                        step={50000}
                        value={[formData.healthCoverageAmount]}
                        onValueChange={([value]) => handleInputChange('healthCoverageAmount', value)}
                      />
                      <div className="text-center font-medium">
                        ${formData.healthCoverageAmount.toLocaleString()}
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
                      <div className="space-y-2 mt-2">
                        <Label htmlFor="familyMembers">Number of Family Members</Label>
                        <div className="flex items-center gap-2">
                          <Select
                            value={formData.familyMembers.toString()}
                            onValueChange={(value) => handleInputChange('familyMembers', parseInt(value))}
                          >
                            <SelectTrigger id="familyMembers">
                              <SelectValue placeholder="Select number" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="2">2 members</SelectItem>
                              <SelectItem value="3">3 members</SelectItem>
                              <SelectItem value="4">4 members</SelectItem>
                              <SelectItem value="5">5 members</SelectItem>
                              <SelectItem value="6">6+ members</SelectItem>
                            </SelectContent>
                          </Select>
                          <User className="h-4 w-4 text-muted-foreground" />
                        </div>
                      </div>
                    )}
                  </div>
                  
                  <div className="p-4 bg-blue-50 dark:bg-blue-950 rounded-lg">
                    <div className="flex gap-2">
                      <Info className="h-5 w-5 text-blue-500 flex-shrink-0" />
                      <div>
                        <h4 className="text-sm font-medium text-blue-700 dark:text-blue-300">Coverage Tips</h4>
                        <p className="text-xs text-blue-600 dark:text-blue-400">
                          {formData.isFamily 
                            ? `For a family of ${formData.familyMembers}, we recommend minimum coverage of $500,000 with a deductible under $3,000.`
                            : "For individual coverage, consider plans with lower deductibles if you have regular healthcare needs."}
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Insurance Glossary</CardTitle>
                  <CardDescription>Key health insurance terms explained</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 text-sm">
                  <div>
                    <h4 className="font-medium">Premium</h4>
                    <p className="text-muted-foreground">The amount you pay for your health insurance every month.</p>
                  </div>
                  
                  <div>
                    <h4 className="font-medium">Deductible</h4>
                    <p className="text-muted-foreground">The amount you pay for covered healthcare services before your insurance plan starts to pay.</p>
                  </div>
                  
                  <div>
                    <h4 className="font-medium">Copay</h4>
                    <p className="text-muted-foreground">A fixed amount you pay for a covered healthcare service, usually when you receive the service.</p>
                  </div>
                  
                  <div>
                    <h4 className="font-medium">Out-of-Pocket Maximum</h4>
                    <p className="text-muted-foreground">The most you have to pay for covered services in a plan year.</p>
                  </div>
                  
                  <div>
                    <h4 className="font-medium">Network</h4>
                    <p className="text-muted-foreground">The facilities, providers and suppliers your health insurer has contracted with to provide healthcare services.</p>
                  </div>
                </CardContent>
              </Card>
            </div>
            
            <div className="md:col-span-2 space-y-6">
              <div className="p-4 bg-muted/20 rounded-lg border">
                <h3 className="text-lg font-medium mb-2">Health Insurance Plans</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Comparing {sortedHealthPlans.length} plans based on your profile: 
                  {formData.age} year old, {formData.isFamily ? `family of ${formData.familyMembers}` : "individual"}, 
                  seeking coverage of ${formData.healthCoverageAmount.toLocaleString()}.
                </p>
                
                <div className="border rounded-md">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Insurance Provider</TableHead>
                        <TableHead className="text-right">Monthly Premium</TableHead>
                        <TableHead className="text-right">Deductible</TableHead>
                        <TableHead>Type & Features</TableHead>
                        <TableHead className="text-right">Rating</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {sortedHealthPlans.map((plan) => (
                        <TableRow key={plan.id}>
                          <TableCell>
                            <div>
                              <p className="font-medium">{plan.provider}</p>
                              <p className="text-sm text-muted-foreground">{plan.name}</p>
                            </div>
                          </TableCell>
                          <TableCell className="text-right font-medium">
                            ${plan.monthlyPremium}/mo
                            <p className="text-xs text-muted-foreground">${plan.annualPremium}/yr</p>
                          </TableCell>
                          <TableCell className="text-right">
                            <div>
                              <p>${plan.deductible.toLocaleString()}</p>
                              <p className="text-xs text-muted-foreground">
                                ${plan.outOfPocketMax.toLocaleString()} max
                              </p>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="text-xs space-y-1">
                              <div className="px-2 py-0.5 bg-primary/10 text-primary rounded-full w-fit mb-1">
                                {plan.type}
                              </div>
                              {plan.features.slice(0, 2).map((feature, index) => (
                                <div key={index} className="flex items-center gap-1">
                                  <Check className="h-3 w-3 text-green-500" />
                                  <span>{feature}</span>
                                </div>
                              ))}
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
              
              <Card>
                <CardHeader>
                  <CardTitle>Featured Health Plan</CardTitle>
                  <CardDescription>
                    Detailed information about our recommended health plan
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex flex-col sm:flex-row gap-6">
                    <div className="flex-1">
                      <h3 className="font-medium text-lg mb-2">{sortedHealthPlans[0]?.provider} - {sortedHealthPlans[0]?.name}</h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        {sortedHealthPlans[0]?.type} plan with comprehensive coverage and a strong provider network.
                      </p>
                      
                      <div className="space-y-3">
                        <div className="flex justify-between text-sm">
                          <span>Monthly Premium:</span>
                          <span className="font-medium">${sortedHealthPlans[0]?.monthlyPremium}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Annual Premium:</span>
                          <span className="font-medium">${sortedHealthPlans[0]?.annualPremium}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Deductible:</span>
                          <span className="font-medium">${sortedHealthPlans[0]?.deductible}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Copay:</span>
                          <span className="font-medium">${sortedHealthPlans[0]?.copay} per visit</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Out-of-Pocket Maximum:</span>
                          <span className="font-medium">${sortedHealthPlans[0]?.outOfPocketMax}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Network Size:</span>
                          <span className="font-medium">{sortedHealthPlans[0]?.networkSize}</span>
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
                      
                      <div className="p-4 bg-blue-50 dark:bg-blue-950 rounded-lg">
                        <h4 className="text-sm font-medium text-blue-700 dark:text-blue-300 mb-2">Why We Recommend This Plan</h4>
                        <p className="text-xs text-blue-600 dark:text-blue-400">
                          This plan offers an excellent balance of premium cost and coverage benefits. 
                          {formData.isFamily
                            ? ` The family coverage is comprehensive with a reasonable deductible for a family of ${formData.familyMembers}.`
                            : " For individual coverage, it provides strong preventive care benefits with a robust provider network."}
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex justify-between">
                  <Button variant="outline" size="sm" className="gap-1">
                    <Info className="h-4 w-4" />
                    View Network Providers
                  </Button>
                  <Button size="sm" className="gap-1">
                    <Heart className="h-4 w-4" />
                    Enroll Now
                  </Button>
                </CardFooter>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Compare Plans</CardTitle>
                  <CardDescription>Detailed comparison of top health plans</CardDescription>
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
                          <TableCell className="font-medium">Plan Type</TableCell>
                          {sortedHealthPlans.slice(0, 3).map((plan) => (
                            <TableCell key={plan.id}>{plan.type}</TableCell>
                          ))}
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-medium">Monthly Premium</TableCell>
                          {sortedHealthPlans.slice(0, 3).map((plan) => (
                            <TableCell key={plan.id}>${plan.monthlyPremium}</TableCell>
                          ))}
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-medium">Deductible</TableCell>
                          {sortedHealthPlans.slice(0, 3).map((plan) => (
                            <TableCell key={plan.id}>${plan.deductible}</TableCell>
                          ))}
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-medium">Copay</TableCell>
                          {sortedHealthPlans.slice(0, 3).map((plan) => (
                            <TableCell key={plan.id}>${plan.copay}</TableCell>
                          ))}
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-medium">Out-of-Pocket Max</TableCell>
                          {sortedHealthPlans.slice(0, 3).map((plan) => (
                            <TableCell key={plan.id}>${plan.outOfPocketMax}</TableCell>
                          ))}
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-medium">Network Size</TableCell>
                          {sortedHealthPlans.slice(0, 3).map((plan) => (
                            <TableCell key={plan.id}>{plan.networkSize}</TableCell>
                          ))}
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-medium">Rating</TableCell>
                          {sortedHealthPlans.slice(0, 3).map((plan) => (
                            <TableCell key={plan.id}>{plan.customerRating}/5.0</TableCell>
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
