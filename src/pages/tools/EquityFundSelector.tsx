
import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { BarChart, TrendingUp, Filter, Search, Info, ArrowUp, ArrowDown, Clock, Percent, Target, AlertTriangle, CheckCircle, XCircle, BarChart4 } from "lucide-react";

const EquityFundSelector = () => {
  const [investmentAmount, setInvestmentAmount] = useState(10000);
  const [investmentMode, setInvestmentMode] = useState<"lumpsum" | "sip">("sip");
  const [riskProfile, setRiskProfile] = useState<"conservative" | "moderate" | "aggressive">("moderate");
  const [investmentHorizon, setInvestmentHorizon] = useState(5);
  const [filterCategory, setFilterCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  
  // Sample mutual fund data (would be fetched from an API in a real implementation)
  const equityFunds = [
    {
      id: 1,
      name: "Axis Bluechip Fund",
      category: "Large Cap",
      aum: 30240,
      expenseRatio: 0.98,
      returns: { oneYear: 15.2, threeYear: 12.8, fiveYear: 14.5 },
      riskRating: 3,
      rating: 5,
      managers: ["Shreyash Devalkar"],
      benchmark: "Nifty 50 TRI",
      deviationFromBenchmark: -0.8,
      topHoldings: ["HDFC Bank", "ICICI Bank", "Reliance Industries"],
      sipMinimum: 500,
      lumpsumMinimum: 5000,
      exitLoad: "1% if redeemed within 12 months"
    },
    {
      id: 2,
      name: "Mirae Asset Large Cap Fund",
      category: "Large Cap",
      aum: 28560,
      expenseRatio: 0.92,
      returns: { oneYear: 16.8, threeYear: 13.2, fiveYear: 15.1 },
      riskRating: 3,
      rating: 5,
      managers: ["Neelesh Surana"],
      benchmark: "Nifty 100 TRI",
      deviationFromBenchmark: 1.2,
      topHoldings: ["HDFC Bank", "ICICI Bank", "Infosys"],
      sipMinimum: 1000,
      lumpsumMinimum: 5000,
      exitLoad: "1% if redeemed within 12 months"
    },
    {
      id: 3,
      name: "SBI Small Cap Fund",
      category: "Small Cap",
      aum: 12750,
      expenseRatio: 1.05,
      returns: { oneYear: 22.5, threeYear: 15.8, fiveYear: 18.7 },
      riskRating: 5,
      rating: 4,
      managers: ["R. Srinivasan"],
      benchmark: "Nifty Smallcap 250 TRI",
      deviationFromBenchmark: 3.5,
      topHoldings: ["Navin Fluorine", "Timken India", "JK Cement"],
      sipMinimum: 500,
      lumpsumMinimum: 5000,
      exitLoad: "1% if redeemed within 12 months"
    },
    {
      id: 4,
      name: "Kotak Emerging Equity Fund",
      category: "Mid Cap",
      aum: 16980,
      expenseRatio: 1.02,
      returns: { oneYear: 20.1, threeYear: 14.7, fiveYear: 16.9 },
      riskRating: 4,
      rating: 5,
      managers: ["Pankaj Tibrewal"],
      benchmark: "Nifty Midcap 150 TRI",
      deviationFromBenchmark: 2.1,
      topHoldings: ["Federal Bank", "Cholamandalam Investment", "Max Healthcare"],
      sipMinimum: 1000,
      lumpsumMinimum: 5000,
      exitLoad: "1% if redeemed within 12 months"
    },
    {
      id: 5,
      name: "Parag Parikh Flexi Cap Fund",
      category: "Flexi Cap",
      aum: 24680,
      expenseRatio: 0.85,
      returns: { oneYear: 18.6, threeYear: 16.2, fiveYear: 17.3 },
      riskRating: 3,
      rating: 5,
      managers: ["Rajeev Thakkar"],
      benchmark: "Nifty 500 TRI",
      deviationFromBenchmark: 4.7,
      topHoldings: ["Alphabet", "Amazon", "ITC"],
      sipMinimum: 1000,
      lumpsumMinimum: 5000,
      exitLoad: "2% if redeemed within 365 days, 1% if redeemed between 365-730 days"
    },
    {
      id: 6,
      name: "Canara Robeco Emerging Equities",
      category: "Mid Cap",
      aum: 15240,
      expenseRatio: 0.97,
      returns: { oneYear: 19.2, threeYear: 13.8, fiveYear: 15.8 },
      riskRating: 4,
      rating: 4,
      managers: ["Miyush Gandhi"],
      benchmark: "Nifty Midcap 150 TRI",
      deviationFromBenchmark: 1.8,
      topHoldings: ["Persistent Systems", "Trent", "CreditAccess Grameen"],
      sipMinimum: 1000,
      lumpsumMinimum: 5000,
      exitLoad: "1% if redeemed within 12 months"
    }
  ];
  
  // Filter funds based on search query and category
  const filteredFunds = equityFunds.filter(fund => {
    const matchesSearch = fund.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = filterCategory === "all" || fund.category === filterCategory;
    return matchesSearch && matchesCategory;
  });
  
  // Sort funds based on risk profile and investment horizon
  const getRecommendedFunds = () => {
    let recommendedFunds = [...equityFunds];
    
    // Sort based on risk profile
    if (riskProfile === "conservative") {
      recommendedFunds.sort((a, b) => a.riskRating - b.riskRating);
    } else if (riskProfile === "aggressive") {
      recommendedFunds.sort((a, b) => b.riskRating - a.riskRating);
    }
    
    // Then factor in investment horizon (longer horizon can handle more risk)
    if (investmentHorizon >= 7) {
      // For long-term, prioritize 5-year returns
      recommendedFunds.sort((a, b) => b.returns.fiveYear - a.returns.fiveYear);
    } else if (investmentHorizon >= 3) {
      // For medium-term, prioritize 3-year returns
      recommendedFunds.sort((a, b) => b.returns.threeYear - a.returns.threeYear);
    } else {
      // For short-term, prioritize 1-year returns and lower risk
      recommendedFunds.sort((a, b) => {
        if (b.returns.oneYear !== a.returns.oneYear) {
          return b.returns.oneYear - a.returns.oneYear;
        }
        return a.riskRating - b.riskRating;
      });
    }
    
    return recommendedFunds.slice(0, 3); // Return top 3 recommended funds
  };
  
  const recommendedFunds = getRecommendedFunds();
  const topRecommendedFund = recommendedFunds[0];
  
  // Calculate suggested allocation based on risk profile and investment horizon
  const getSuggestedAllocation = () => {
    if (riskProfile === "conservative") {
      return {
        largeCap: 60,
        midCap: 30,
        smallCap: 10
      };
    } else if (riskProfile === "moderate") {
      return {
        largeCap: 40,
        midCap: 40,
        smallCap: 20
      };
    } else {
      return {
        largeCap: 20,
        midCap: 40,
        smallCap: 40
      };
    }
  };
  
  const allocation = getSuggestedAllocation();

  return (
    <div className="container mx-auto py-8 space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Equity Mutual Fund Selector</h1>
        <p className="text-muted-foreground">
          Find the right equity mutual funds based on your risk profile and goals
        </p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Investment Preferences</CardTitle>
            <CardDescription>Tell us about your investment goals</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="investment-mode">Investment Mode</Label>
              <div className="grid grid-cols-2 gap-2 mt-1">
                <Button 
                  variant={investmentMode === "sip" ? "default" : "outline"}
                  onClick={() => setInvestmentMode("sip")}
                  className="w-full"
                >
                  Monthly SIP
                </Button>
                <Button 
                  variant={investmentMode === "lumpsum" ? "default" : "outline"}
                  onClick={() => setInvestmentMode("lumpsum")}
                  className="w-full"
                >
                  Lumpsum
                </Button>
              </div>
            </div>
            
            <div>
              <Label htmlFor="investment-amount">
                {investmentMode === "sip" ? "Monthly SIP Amount (₹)" : "Lumpsum Amount (₹)"}
              </Label>
              <Input 
                id="investment-amount"
                type="number"
                value={investmentAmount}
                onChange={(e) => setInvestmentAmount(parseInt(e.target.value))}
              />
            </div>
            
            <div>
              <Label htmlFor="risk-profile">Risk Profile</Label>
              <Select 
                value={riskProfile}
                onValueChange={(value: "conservative" | "moderate" | "aggressive") => setRiskProfile(value)}
              >
                <SelectTrigger id="risk-profile">
                  <SelectValue placeholder="Select your risk tolerance" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="conservative">Conservative (Low Risk)</SelectItem>
                  <SelectItem value="moderate">Moderate (Medium Risk)</SelectItem>
                  <SelectItem value="aggressive">Aggressive (High Risk)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between">
                <Label htmlFor="investment-horizon">Investment Horizon (Years)</Label>
                <span className="text-sm text-muted-foreground">{investmentHorizon} years</span>
              </div>
              <Slider 
                id="investment-horizon" 
                min={1} 
                max={10} 
                step={1} 
                value={[investmentHorizon]} 
                onValueChange={(values) => setInvestmentHorizon(values[0])}
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>1</span>
                <span>5</span>
                <span>10</span>
              </div>
            </div>
            
            <div className="pt-4 space-y-3">
              <h3 className="text-sm font-medium">Suggested Allocation</h3>
              <Badge className="bg-green-500/10 text-green-600 dark:text-green-400 flex w-fit items-center gap-1 mb-2">
                <span className="animate-pulse">🔄</span> Auto Synced
              </Badge>
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Large Cap Funds</span>
                  <span>{allocation.largeCap}%</span>
                </div>
                <div className="h-2 bg-muted overflow-hidden rounded-full">
                  <div className="h-full bg-blue-500" style={{ width: `${allocation.largeCap}%` }}></div>
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Mid Cap Funds</span>
                  <span>{allocation.midCap}%</span>
                </div>
                <div className="h-2 bg-muted overflow-hidden rounded-full">
                  <div className="h-full bg-indigo-500" style={{ width: `${allocation.midCap}%` }}></div>
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Small Cap Funds</span>
                  <span>{allocation.smallCap}%</span>
                </div>
                <div className="h-2 bg-muted overflow-hidden rounded-full">
                  <div className="h-full bg-violet-500" style={{ width: `${allocation.smallCap}%` }}></div>
                </div>
              </div>
            </div>
            
            <Button className="w-full mt-4">
              Find Best Funds
            </Button>
          </CardContent>
        </Card>
        
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Recommended Funds</CardTitle>
            <CardDescription>Based on your risk profile and investment horizon</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between gap-4">
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4 text-muted-foreground" />
                <Select
                  value={filterCategory}
                  onValueChange={setFilterCategory}
                >
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="All Categories" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="Large Cap">Large Cap</SelectItem>
                    <SelectItem value="Mid Cap">Mid Cap</SelectItem>
                    <SelectItem value="Small Cap">Small Cap</SelectItem>
                    <SelectItem value="Flexi Cap">Flexi Cap</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="relative flex-1 max-w-sm">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search funds by name..."
                  className="pl-8"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
            
            <Tabs defaultValue="recommended" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="recommended">Recommended</TabsTrigger>
                <TabsTrigger value="all">All Funds</TabsTrigger>
                <TabsTrigger value="comparison">Comparison</TabsTrigger>
              </TabsList>
              
              <TabsContent value="recommended" className="space-y-6">
                <div className="pt-4">
                  <h3 className="text-lg font-medium mb-4">Top Recommendation</h3>
                  
                  <Card className="overflow-hidden border-2 border-primary/20 bg-primary/5">
                    <CardHeader className="pb-2">
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle>{topRecommendedFund.name}</CardTitle>
                          <CardDescription>{topRecommendedFund.category}</CardDescription>
                        </div>
                        <Badge>Top Pick</Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-3 gap-4">
                        <div className="text-center p-3 bg-muted/30 rounded-md">
                          <p className="text-xs text-muted-foreground">1Y Return</p>
                          <p className="text-xl font-bold text-green-600">{topRecommendedFund.returns.oneYear}%</p>
                        </div>
                        <div className="text-center p-3 bg-muted/30 rounded-md">
                          <p className="text-xs text-muted-foreground">3Y Return</p>
                          <p className="text-xl font-bold">{topRecommendedFund.returns.threeYear}%</p>
                        </div>
                        <div className="text-center p-3 bg-muted/30 rounded-md">
                          <p className="text-xs text-muted-foreground">5Y Return</p>
                          <p className="text-xl font-bold">{topRecommendedFund.returns.fiveYear}%</p>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground">AUM</p>
                          <p className="font-medium">₹{topRecommendedFund.aum} Cr</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Expense Ratio</p>
                          <p className="font-medium">{topRecommendedFund.expenseRatio}%</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Risk Rating</p>
                          <div className="flex">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <div 
                                key={i}
                                className={`h-2 w-4 rounded-full mt-2 mr-0.5 ${
                                  i < topRecommendedFund.riskRating ? 'bg-primary' : 'bg-muted'
                                }`}
                              ></div>
                            ))}
                          </div>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Min Investment</p>
                          <p className="font-medium">
                            ₹{investmentMode === "sip" ? topRecommendedFund.sipMinimum : topRecommendedFund.lumpsumMinimum}
                          </p>
                        </div>
                      </div>
                      
                      <div className="pt-2 text-sm">
                        <h4 className="font-medium mb-2">Top Holdings</h4>
                        <div className="flex flex-wrap gap-2">
                          {topRecommendedFund.topHoldings.map((holding, index) => (
                            <Badge key={index} variant="outline" className="font-normal">
                              {holding}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      
                      <div className="pt-2 bg-green-50/50 dark:bg-green-950/20 p-3 rounded-md text-sm">
                        <h4 className="font-medium text-green-700 dark:text-green-400 flex items-center gap-1 mb-2">
                          <CheckCircle className="h-4 w-4" />
                          Why We Recommend This
                        </h4>
                        <ul className="space-y-1 text-green-700 dark:text-green-400">
                          <li className="flex items-start gap-1">
                            <span>•</span>
                            <span>Aligns with your {riskProfile} risk profile and {investmentHorizon}-year horizon</span>
                          </li>
                          <li className="flex items-start gap-1">
                            <span>•</span>
                            <span>Consistent performance across market cycles</span>
                          </li>
                          <li className="flex items-start gap-1">
                            <span>•</span>
                            <span>Experienced fund management team</span>
                          </li>
                        </ul>
                      </div>
                      
                      <div className="flex gap-4 pt-2">
                        <Button className="flex-1">
                          <Info className="h-4 w-4 mr-2" />
                          Fund Details
                        </Button>
                        <Button className="flex-1">
                          Invest Now
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {recommendedFunds.slice(1).map((fund) => (
                    <Card key={fund.id}>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-base">{fund.name}</CardTitle>
                        <CardDescription>{fund.category}</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid grid-cols-3 gap-2 text-sm">
                          <div className="text-center p-2 bg-muted/30 rounded-md">
                            <p className="text-xs text-muted-foreground">1Y</p>
                            <p className="font-bold text-green-600">{fund.returns.oneYear}%</p>
                          </div>
                          <div className="text-center p-2 bg-muted/30 rounded-md">
                            <p className="text-xs text-muted-foreground">3Y</p>
                            <p className="font-bold">{fund.returns.threeYear}%</p>
                          </div>
                          <div className="text-center p-2 bg-muted/30 rounded-md">
                            <p className="text-xs text-muted-foreground">5Y</p>
                            <p className="font-bold">{fund.returns.fiveYear}%</p>
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-2 text-sm">
                          <div>
                            <p className="text-xs text-muted-foreground">AUM</p>
                            <p className="font-medium">₹{fund.aum} Cr</p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Expense Ratio</p>
                            <p className="font-medium">{fund.expenseRatio}%</p>
                          </div>
                        </div>
                        
                        <Button className="w-full" variant="outline">View Details</Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
              
              <TabsContent value="all" className="space-y-4">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 font-medium">Fund Name</th>
                        <th className="text-left py-3 font-medium">Category</th>
                        <th className="text-right py-3 font-medium">1Y Return</th>
                        <th className="text-right py-3 font-medium">3Y Return</th>
                        <th className="text-right py-3 font-medium">5Y Return</th>
                        <th className="text-right py-3 font-medium">Risk Level</th>
                        <th className="text-right py-3 font-medium">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredFunds.map((fund) => (
                        <tr key={fund.id} className="border-b hover:bg-muted/30 transition-colors">
                          <td className="py-3">
                            <div className="font-medium">{fund.name}</div>
                            <div className="text-xs text-muted-foreground">AUM: ₹{fund.aum} Cr</div>
                          </td>
                          <td className="py-3">{fund.category}</td>
                          <td className="text-right py-3 font-medium text-green-600">{fund.returns.oneYear}%</td>
                          <td className="text-right py-3">{fund.returns.threeYear}%</td>
                          <td className="text-right py-3">{fund.returns.fiveYear}%</td>
                          <td className="text-right py-3">
                            <div className="flex justify-end">
                              {Array.from({ length: 5 }).map((_, i) => (
                                <div 
                                  key={i}
                                  className={`h-2 w-3 rounded-full mt-2 mr-0.5 ${
                                    i < fund.riskRating ? 'bg-primary' : 'bg-muted'
                                  }`}
                                ></div>
                              ))}
                            </div>
                          </td>
                          <td className="text-right py-3">
                            <Button size="sm">Details</Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </TabsContent>
              
              <TabsContent value="comparison" className="space-y-6">
                <div className="flex justify-end">
                  <Button variant="outline" size="sm">
                    <BarChart4 className="h-4 w-4 mr-2" />
                    View Comparison Chart
                  </Button>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b">
                        <th className="w-1/4"></th>
                        {recommendedFunds.map((fund) => (
                          <th key={fund.id} className="text-center py-3 font-medium">{fund.name}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b">
                        <td className="py-3 font-medium">Category</td>
                        {recommendedFunds.map((fund) => (
                          <td key={fund.id} className="text-center py-3">{fund.category}</td>
                        ))}
                      </tr>
                      <tr className="border-b">
                        <td className="py-3 font-medium">1 Year Return</td>
                        {recommendedFunds.map((fund) => (
                          <td key={fund.id} className="text-center py-3 font-medium text-green-600">{fund.returns.oneYear}%</td>
                        ))}
                      </tr>
                      <tr className="border-b">
                        <td className="py-3 font-medium">3 Year Return</td>
                        {recommendedFunds.map((fund) => (
                          <td key={fund.id} className="text-center py-3">{fund.returns.threeYear}%</td>
                        ))}
                      </tr>
                      <tr className="border-b">
                        <td className="py-3 font-medium">5 Year Return</td>
                        {recommendedFunds.map((fund) => (
                          <td key={fund.id} className="text-center py-3">{fund.returns.fiveYear}%</td>
                        ))}
                      </tr>
                      <tr className="border-b">
                        <td className="py-3 font-medium">Risk Rating</td>
                        {recommendedFunds.map((fund) => (
                          <td key={fund.id} className="text-center py-3">
                            <div className="flex justify-center">
                              {Array.from({ length: 5 }).map((_, i) => (
                                <div 
                                  key={i}
                                  className={`h-2 w-3 rounded-full mt-2 mr-0.5 ${
                                    i < fund.riskRating ? 'bg-primary' : 'bg-muted'
                                  }`}
                                ></div>
                              ))}
                            </div>
                          </td>
                        ))}
                      </tr>
                      <tr className="border-b">
                        <td className="py-3 font-medium">Expense Ratio</td>
                        {recommendedFunds.map((fund) => (
                          <td key={fund.id} className="text-center py-3">{fund.expenseRatio}%</td>
                        ))}
                      </tr>
                      <tr className="border-b">
                        <td className="py-3 font-medium">Fund Size</td>
                        {recommendedFunds.map((fund) => (
                          <td key={fund.id} className="text-center py-3">₹{fund.aum} Cr</td>
                        ))}
                      </tr>
                      <tr className="border-b">
                        <td className="py-3 font-medium">{investmentMode === "sip" ? "Min SIP" : "Min Lumpsum"}</td>
                        {recommendedFunds.map((fund) => (
                          <td key={fund.id} className="text-center py-3">
                            ₹{investmentMode === "sip" ? fund.sipMinimum : fund.lumpsumMinimum}
                          </td>
                        ))}
                      </tr>
                      <tr>
                        <td className="py-3 font-medium">Exit Load</td>
                        {recommendedFunds.map((fund) => (
                          <td key={fund.id} className="text-center py-3 text-xs">{fund.exitLoad}</td>
                        ))}
                      </tr>
                    </tbody>
                  </table>
                </div>
              </TabsContent>
            </Tabs>
            
            <div className="bg-blue-50/50 dark:bg-blue-950/20 p-4 rounded-md border border-blue-100 dark:border-blue-900">
              <div className="flex items-start gap-2">
                <Info className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-medium text-blue-700 dark:text-blue-400">Equity Investment Best Practices</h3>
                  <ul className="mt-2 space-y-1 text-sm text-blue-700 dark:text-blue-400">
                    <li className="flex items-start gap-1">
                      <span className="text-blue-600">•</span>
                      <span>Invest in equity mutual funds with a minimum horizon of 5 years.</span>
                    </li>
                    <li className="flex items-start gap-1">
                      <span className="text-blue-600">•</span>
                      <span>SIP (Systematic Investment Plan) helps in rupee cost averaging and managing volatility.</span>
                    </li>
                    <li className="flex items-start gap-1">
                      <span className="text-blue-600">•</span>
                      <span>Diversify across market caps based on your risk profile and goals.</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default EquityFundSelector;
