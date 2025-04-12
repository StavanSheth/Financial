
import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Shield, Heart, Briefcase, Check, Info, AlertTriangle, BarChart, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const InsuranceComparison = () => {
  const [insuranceType, setInsuranceType] = useState<"term" | "health">("term");
  const [userProfile, setUserProfile] = useState({
    age: 30,
    gender: "male",
    smoker: "no",
    annualIncome: 1200000,
    city: "metro",
    familySize: 3,
    existingConditions: "none"
  });

  const termInsuranceData = [
    {
      provider: "LIC",
      plan: "Tech Term Elite",
      coverAmount: "1 Crore",
      premium: 12500,
      claimSettlementRatio: 98.4,
      features: ["Terminal Illness Cover", "Accidental Death Benefit", "Premium Return Option"],
      criticalIllnessRider: true,
      riderCost: 3200,
      exclusions: ["Suicide in first year", "Self-inflicted injuries"],
      rating: 4.7
    },
    {
      provider: "HDFC Life",
      plan: "Click 2 Protect",
      coverAmount: "1 Crore",
      premium: 11000,
      claimSettlementRatio: 97.9,
      features: ["Level Cover", "Increasing Cover Option", "Income Benefit"],
      criticalIllnessRider: true,
      riderCost: 2800,
      exclusions: ["Pre-existing conditions", "Hazardous activities"],
      rating: 4.5
    },
    {
      provider: "Max Life",
      plan: "Smart Secure Plus",
      coverAmount: "1 Crore",
      premium: 12800,
      claimSettlementRatio: 99.2,
      features: ["Joint Life Option", "Waiver of Premium", "Special Exit Value"],
      criticalIllnessRider: true,
      riderCost: 3500,
      exclusions: ["Undisclosed conditions", "War and civil commotion"],
      rating: 4.8
    }
  ];

  const healthInsuranceData = [
    {
      provider: "Star Health",
      plan: "Comprehensive Health",
      coverAmount: "5 Lakhs",
      premium: 15800,
      claimSettlementRatio: 92.4,
      features: ["No-claim Bonus", "Free Health Check-up", "Daycare Procedures"],
      roomRentLimit: "Single private room",
      waitingPeriod: "3 years for pre-existing",
      copay: "10% after age 65",
      rating: 4.2
    },
    {
      provider: "HDFC ERGO",
      plan: "My Health Suraksha",
      coverAmount: "5 Lakhs",
      premium: 14200,
      claimSettlementRatio: 94.8,
      features: ["Restore Benefit", "Unlimited Tele-consultations", "Wellness Rewards"],
      roomRentLimit: "1% of sum insured per day",
      waitingPeriod: "2 years for pre-existing",
      copay: "No co-pay",
      rating: 4.5
    },
    {
      provider: "Niva Bupa",
      plan: "Health Companion",
      coverAmount: "5 Lakhs",
      premium: 13800,
      claimSettlementRatio: 96.1,
      features: ["Cumulative Bonus", "Alternative Treatments", "Domiciliary Hospitalization"],
      roomRentLimit: "2% of sum insured per day",
      waitingPeriod: "3 years for pre-existing",
      copay: "No co-pay",
      rating: 4.7
    }
  ];

  const calculateRecommendedCover = () => {
    // Simple calculation based on income
    const termCover = userProfile.annualIncome * 15;
    const formattedTermCover = termCover >= 10000000 ? 
      `${(termCover / 10000000).toFixed(1)} Crore` : 
      `${(termCover / 100000).toFixed(0)} Lakh`;
    
    const healthCover = userProfile.city === "metro" ? 
      Math.max(500000, userProfile.familySize * 200000) : 
      Math.max(300000, userProfile.familySize * 150000);
    const formattedHealthCover = healthCover >= 10000000 ? 
      `${(healthCover / 10000000).toFixed(1)} Crore` : 
      `${(healthCover / 100000).toFixed(0)} Lakh`;
    
    return {
      term: formattedTermCover,
      health: formattedHealthCover
    };
  };

  const recommendedCover = calculateRecommendedCover();

  return (
    <div className="container mx-auto py-8 space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Insurance Comparison Tool</h1>
        <p className="text-muted-foreground">
          Compare term and health insurance plans to find the right coverage
        </p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Your Profile</CardTitle>
            <CardDescription>Enter your details to get personalized recommendations</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-center gap-4 mb-4">
              <Button 
                variant={insuranceType === "term" ? "default" : "outline"} 
                className="w-full"
                onClick={() => setInsuranceType("term")}
              >
                <Briefcase className="mr-2 h-4 w-4" />
                Term Insurance
              </Button>
              
              <Button 
                variant={insuranceType === "health" ? "default" : "outline"} 
                className="w-full"
                onClick={() => setInsuranceType("health")}
              >
                <Heart className="mr-2 h-4 w-4" />
                Health Insurance
              </Button>
            </div>
            
            <div>
              <Label htmlFor="age">Age</Label>
              <Input 
                id="age" 
                type="number" 
                value={userProfile.age}
                onChange={(e) => setUserProfile({...userProfile, age: parseInt(e.target.value)})}
              />
            </div>
            
            <div>
              <Label htmlFor="gender">Gender</Label>
              <Select 
                value={userProfile.gender}
                onValueChange={(value) => setUserProfile({...userProfile, gender: value})}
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
            
            <div>
              <Label htmlFor="smoker">Smoker</Label>
              <Select 
                value={userProfile.smoker}
                onValueChange={(value) => setUserProfile({...userProfile, smoker: value})}
              >
                <SelectTrigger id="smoker">
                  <SelectValue placeholder="Smoking status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="no">Non-smoker</SelectItem>
                  <SelectItem value="yes">Smoker</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label htmlFor="annualIncome">Annual Income (₹)</Label>
              <Input 
                id="annualIncome" 
                type="number" 
                value={userProfile.annualIncome}
                onChange={(e) => setUserProfile({...userProfile, annualIncome: parseInt(e.target.value)})}
              />
            </div>
            
            {insuranceType === "health" && (
              <>
                <div>
                  <Label htmlFor="city">City Type</Label>
                  <Select 
                    value={userProfile.city}
                    onValueChange={(value) => setUserProfile({...userProfile, city: value})}
                  >
                    <SelectTrigger id="city">
                      <SelectValue placeholder="City type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="metro">Metro City</SelectItem>
                      <SelectItem value="non-metro">Non-Metro City</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label htmlFor="familySize">Family Size</Label>
                  <Input 
                    id="familySize" 
                    type="number" 
                    value={userProfile.familySize}
                    onChange={(e) => setUserProfile({...userProfile, familySize: parseInt(e.target.value)})}
                  />
                </div>
                
                <div>
                  <Label htmlFor="conditions">Existing Medical Conditions</Label>
                  <Select 
                    value={userProfile.existingConditions}
                    onValueChange={(value) => setUserProfile({...userProfile, existingConditions: value})}
                  >
                    <SelectTrigger id="conditions">
                      <SelectValue placeholder="Medical conditions" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">None</SelectItem>
                      <SelectItem value="diabetes">Diabetes</SelectItem>
                      <SelectItem value="hypertension">Hypertension</SelectItem>
                      <SelectItem value="multiple">Multiple Conditions</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </>
            )}
            
            <div className="bg-muted/50 p-4 rounded-md mt-4">
              <h3 className="text-sm font-medium mb-2">Recommended Coverage</h3>
              <div className="flex justify-between items-center">
                <span className="text-sm">
                  {insuranceType === "term" ? "Life Cover:" : "Health Cover:"}
                </span>
                <Badge variant="secondary" className="font-bold">
                  ₹{insuranceType === "term" ? recommendedCover.term : recommendedCover.health}
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                {insuranceType === "term" 
                  ? "Based on 15x annual income for financial security"
                  : "Based on city type, family size, and healthcare costs"}
              </p>
            </div>
          </CardContent>
        </Card>
        
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Insurance Plans Comparison</CardTitle>
            <CardDescription>Compare features and premiums across providers</CardDescription>
            <Badge className="mt-1 bg-green-500/10 text-green-600 dark:text-green-400 flex w-fit items-center gap-1">
              <span className="animate-pulse">🔄</span> Auto Synced
            </Badge>
          </CardHeader>
          <CardContent>
            {insuranceType === "term" ? (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 font-medium">Provider</th>
                      <th className="text-left py-3 font-medium">Premium (Yearly)</th>
                      <th className="text-left py-3 font-medium">Cover Amount</th>
                      <th className="text-left py-3 font-medium">Claim Settlement</th>
                      <th className="text-left py-3 font-medium">Key Features</th>
                      <th className="text-left py-3 font-medium">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {termInsuranceData.map((plan, index) => (
                      <tr key={index} className="border-b hover:bg-muted/30 transition-colors">
                        <td className="py-4">
                          <div className="font-medium">{plan.provider}</div>
                          <div className="text-xs text-muted-foreground">{plan.plan}</div>
                        </td>
                        <td className="py-4">
                          <div className="font-medium">₹{plan.premium.toLocaleString()}</div>
                          {plan.criticalIllnessRider && (
                            <div className="text-xs text-muted-foreground">
                              +₹{plan.riderCost} with CI Rider
                            </div>
                          )}
                        </td>
                        <td className="py-4">₹{plan.coverAmount}</td>
                        <td className="py-4">
                          <div className="flex items-center">
                            <span className={`font-medium ${plan.claimSettlementRatio > 98 ? "text-green-600" : ""}`}>
                              {plan.claimSettlementRatio}%
                            </span>
                          </div>
                        </td>
                        <td className="py-4">
                          <ul className="list-disc list-inside text-xs space-y-1">
                            {plan.features.slice(0, 2).map((feature, i) => (
                              <li key={i}>{feature}</li>
                            ))}
                          </ul>
                        </td>
                        <td className="py-4">
                          <Button size="sm">Compare</Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 font-medium">Provider</th>
                      <th className="text-left py-3 font-medium">Premium (Yearly)</th>
                      <th className="text-left py-3 font-medium">Cover Amount</th>
                      <th className="text-left py-3 font-medium">Room Limit</th>
                      <th className="text-left py-3 font-medium">Waiting Period</th>
                      <th className="text-left py-3 font-medium">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {healthInsuranceData.map((plan, index) => (
                      <tr key={index} className="border-b hover:bg-muted/30 transition-colors">
                        <td className="py-4">
                          <div className="font-medium">{plan.provider}</div>
                          <div className="text-xs text-muted-foreground">{plan.plan}</div>
                        </td>
                        <td className="py-4">
                          <div className="font-medium">₹{plan.premium.toLocaleString()}</div>
                        </td>
                        <td className="py-4">₹{plan.coverAmount}</td>
                        <td className="py-4">{plan.roomRentLimit}</td>
                        <td className="py-4">{plan.waitingPeriod}</td>
                        <td className="py-4">
                          <Button size="sm">Compare</Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            
            <div className="mt-8 space-y-4">
              <h3 className="text-lg font-medium">Detailed Comparison</h3>
              
              <Tabs defaultValue="features" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="features">Key Features</TabsTrigger>
                  <TabsTrigger value="exclusions">Exclusions</TabsTrigger>
                  <TabsTrigger value="analysis">Analysis</TabsTrigger>
                </TabsList>
                
                <TabsContent value="features" className="space-y-4 p-4 border rounded-md mt-4">
                  {insuranceType === "term" ? (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                        {termInsuranceData.map((plan, index) => (
                          <Card key={index}>
                            <CardHeader className="pb-2">
                              <CardTitle className="text-base">{plan.provider}</CardTitle>
                              <CardDescription>{plan.plan}</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-2">
                              <h4 className="text-sm font-medium">Features</h4>
                              <ul className="space-y-1">
                                {plan.features.map((feature, i) => (
                                  <li key={i} className="text-sm flex items-start gap-2">
                                    <Check className="h-4 w-4 text-green-500 shrink-0 mt-0.5" />
                                    <span>{feature}</span>
                                  </li>
                                ))}
                              </ul>
                              
                              <div className="mt-2 pt-2 border-t">
                                <h4 className="text-sm font-medium">Rider Options</h4>
                                <p className="text-sm mt-1">
                                  {plan.criticalIllnessRider ? 
                                    `Critical Illness Cover available at ₹${plan.riderCost}/year` : 
                                    "No Critical Illness Rider available"}
                                </p>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                        {healthInsuranceData.map((plan, index) => (
                          <Card key={index}>
                            <CardHeader className="pb-2">
                              <CardTitle className="text-base">{plan.provider}</CardTitle>
                              <CardDescription>{plan.plan}</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-2">
                              <h4 className="text-sm font-medium">Features</h4>
                              <ul className="space-y-1">
                                {plan.features.map((feature, i) => (
                                  <li key={i} className="text-sm flex items-start gap-2">
                                    <Check className="h-4 w-4 text-green-500 shrink-0 mt-0.5" />
                                    <span>{feature}</span>
                                  </li>
                                ))}
                              </ul>
                              
                              <div className="mt-2 pt-2 border-t">
                                <h4 className="text-sm font-medium">Co-Payment</h4>
                                <p className="text-sm mt-1">{plan.copay}</p>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </div>
                  )}
                </TabsContent>
                
                <TabsContent value="exclusions" className="space-y-4 p-4 border rounded-md mt-4">
                  {insuranceType === "term" ? (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                        {termInsuranceData.map((plan, index) => (
                          <Card key={index}>
                            <CardHeader className="pb-2">
                              <CardTitle className="text-base">{plan.provider}</CardTitle>
                              <CardDescription>{plan.plan}</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-2">
                              <h4 className="text-sm font-medium">Exclusions</h4>
                              <ul className="space-y-1">
                                {plan.exclusions.map((exclusion, i) => (
                                  <li key={i} className="text-sm flex items-start gap-2">
                                    <AlertTriangle className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                                    <span>{exclusion}</span>
                                  </li>
                                ))}
                                <li className="text-sm flex items-start gap-2">
                                  <AlertTriangle className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                                  <span>Standard industry exclusions also apply</span>
                                </li>
                              </ul>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                        {healthInsuranceData.map((plan, index) => (
                          <Card key={index}>
                            <CardHeader className="pb-2">
                              <CardTitle className="text-base">{plan.provider}</CardTitle>
                              <CardDescription>{plan.plan}</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-2">
                              <h4 className="text-sm font-medium">Waiting Periods</h4>
                              <p className="text-sm">{plan.waitingPeriod}</p>
                              
                              <h4 className="text-sm font-medium mt-3">Common Exclusions</h4>
                              <ul className="space-y-1">
                                <li className="text-sm flex items-start gap-2">
                                  <AlertTriangle className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                                  <span>Pre-existing diseases (as per waiting period)</span>
                                </li>
                                <li className="text-sm flex items-start gap-2">
                                  <AlertTriangle className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                                  <span>Cosmetic treatments</span>
                                </li>
                                <li className="text-sm flex items-start gap-2">
                                  <AlertTriangle className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                                  <span>Self-inflicted injuries</span>
                                </li>
                              </ul>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </div>
                  )}
                </TabsContent>
                
                <TabsContent value="analysis" className="space-y-4 p-4 border rounded-md mt-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-base">What's Right for You?</CardTitle>
                        <CardDescription>Personalized recommendation based on your profile</CardDescription>
                      </CardHeader>
                      <CardContent>
                        {insuranceType === "term" ? (
                          <div className="space-y-4">
                            <div className="flex justify-between items-center p-3 bg-green-50 dark:bg-green-950/30 rounded-md">
                              <div className="flex items-center gap-2">
                                <User className="h-5 w-5 text-green-600" />
                                <div>
                                  <p className="text-sm font-medium">Your Profile</p>
                                  <p className="text-xs text-muted-foreground">Age: {userProfile.age}, Income: ₹{userProfile.annualIncome.toLocaleString()}</p>
                                </div>
                              </div>
                              <Badge variant="outline" className="text-green-600 bg-green-100/50 dark:bg-green-900/30">Ideal: ₹{recommendedCover.term}</Badge>
                            </div>
                            
                            <div className="space-y-2">
                              <h4 className="text-sm font-medium">Recommended Features</h4>
                              <ul className="space-y-1">
                                <li className="text-sm flex items-start gap-2">
                                  <Check className="h-4 w-4 text-green-500 shrink-0 mt-0.5" />
                                  <span>Term + Critical Illness Rider (for comprehensive coverage)</span>
                                </li>
                                <li className="text-sm flex items-start gap-2">
                                  <Check className="h-4 w-4 text-green-500 shrink-0 mt-0.5" />
                                  <span>Accidental Death Benefit (important for breadwinners)</span>
                                </li>
                                <li className="text-sm flex items-start gap-2">
                                  <Check className="h-4 w-4 text-green-500 shrink-0 mt-0.5" />
                                  <span>Premium payment term equal to policy term</span>
                                </li>
                              </ul>
                            </div>
                            
                            <div className="pt-2 border-t">
                              <h4 className="text-sm font-medium">Best Option for You</h4>
                              <p className="text-sm mt-1">Based on your profile and needs, <span className="font-medium">Max Life Smart Secure Plus</span> offers the best balance of coverage and value.</p>
                            </div>
                          </div>
                        ) : (
                          <div className="space-y-4">
                            <div className="flex justify-between items-center p-3 bg-green-50 dark:bg-green-950/30 rounded-md">
                              <div className="flex items-center gap-2">
                                <User className="h-5 w-5 text-green-600" />
                                <div>
                                  <p className="text-sm font-medium">Your Family Profile</p>
                                  <p className="text-xs text-muted-foreground">City: {userProfile.city === "metro" ? "Metro" : "Non-Metro"}, Family Size: {userProfile.familySize}</p>
                                </div>
                              </div>
                              <Badge variant="outline" className="text-green-600 bg-green-100/50 dark:bg-green-900/30">Ideal: ₹{recommendedCover.health}</Badge>
                            </div>
                            
                            <div className="space-y-2">
                              <h4 className="text-sm font-medium">Recommended Features</h4>
                              <ul className="space-y-1">
                                <li className="text-sm flex items-start gap-2">
                                  <Check className="h-4 w-4 text-green-500 shrink-0 mt-0.5" />
                                  <span>No room rent capping (for metro cities)</span>
                                </li>
                                <li className="text-sm flex items-start gap-2">
                                  <Check className="h-4 w-4 text-green-500 shrink-0 mt-0.5" />
                                  <span>No co-payment clause (especially if above 45)</span>
                                </li>
                                <li className="text-sm flex items-start gap-2">
                                  <Check className="h-4 w-4 text-green-500 shrink-0 mt-0.5" />
                                  <span>Restoration benefit for family floater plans</span>
                                </li>
                              </ul>
                            </div>
                            
                            <div className="pt-2 border-t">
                              <h4 className="text-sm font-medium">Best Option for You</h4>
                              <p className="text-sm mt-1">Based on your profile and needs, <span className="font-medium">Niva Bupa Health Companion</span> offers the best balance of coverage and value.</p>
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                    
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-base">Comparison Chart</CardTitle>
                        <CardDescription>Visual comparison of key metrics</CardDescription>
                      </CardHeader>
                      <CardContent className="flex items-center justify-center">
                        <div className="text-center space-y-2">
                          <BarChart className="h-16 w-16 mx-auto text-muted-foreground" />
                          <p className="text-sm text-muted-foreground">
                            Comparison chart would display here, showing {insuranceType === "term" ? "premiums, coverage, and claim ratios" : "premiums, coverage limits, and hospital networks"}
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                  
                  <div className="bg-amber-50 dark:bg-amber-950/30 p-4 rounded-md border border-amber-200 dark:border-amber-900 mt-4">
                    <div className="flex items-start gap-2">
                      <Info className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                      <div>
                        <h3 className="text-sm font-medium text-amber-800 dark:text-amber-400">Important Considerations</h3>
                        <p className="text-xs mt-1 text-amber-700 dark:text-amber-500">
                          {insuranceType === "term" ? 
                            "Ensure your term insurance coverage is at least 15-20 times your annual income to provide adequate financial security for your dependents." : 
                            "For health insurance, consider medical inflation of 15-20% annually when deciding on coverage amount. A minimum of ₹5 lakh is recommended for metro cities."}
                        </p>
                      </div>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default InsuranceComparison;
