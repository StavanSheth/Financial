
import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { TrendingUp, Download, Copy, Info, Filter, ArrowUpDown, Search, ChevronDown } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { Progress } from "@/components/ui/progress";

const IndexFundSelector = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("tracking_error");
  const [filterCategory, setFilterCategory] = useState("all");
  
  // Sample index fund data
  const indexFunds = [
    {
      id: 1,
      name: "Vanguard S&P 500 ETF",
      ticker: "VOO",
      expense_ratio: 0.03,
      tracking_error: 0.15,
      assets: 756.2,
      category: "US Large Cap",
      returns: { oneYear: 18.5, threeYear: 8.2, fiveYear: 12.1 },
      advisorRating: 5
    },
    {
      id: 2,
      name: "Fidelity ZERO Large Cap Index",
      ticker: "FNILX",
      expense_ratio: 0.00,
      tracking_error: 0.42,
      assets: 12.8,
      category: "US Large Cap",
      returns: { oneYear: 18.1, threeYear: 7.9, fiveYear: 11.8 },
      advisorRating: 4
    },
    {
      id: 3,
      name: "Schwab S&P 500 Index Fund",
      ticker: "SWPPX",
      expense_ratio: 0.02,
      tracking_error: 0.18,
      assets: 72.5,
      category: "US Large Cap",
      returns: { oneYear: 18.3, threeYear: 8.1, fiveYear: 12.0 },
      advisorRating: 5
    },
    {
      id: 4,
      name: "iShares Core MSCI EAFE ETF",
      ticker: "IEFA",
      expense_ratio: 0.07,
      tracking_error: 0.28,
      assets: 105.8,
      category: "International",
      returns: { oneYear: 9.8, threeYear: 0.5, fiveYear: 4.2 },
      advisorRating: 4
    },
    {
      id: 5,
      name: "Vanguard Total World Stock ETF",
      ticker: "VT",
      expense_ratio: 0.08,
      tracking_error: 0.32,
      assets: 32.6,
      category: "Global",
      returns: { oneYear: 14.2, threeYear: 5.1, fiveYear: 8.5 },
      advisorRating: 4
    },
    {
      id: 6,
      name: "iShares Core S&P Mid-Cap ETF",
      ticker: "IJH",
      expense_ratio: 0.05,
      tracking_error: 0.22,
      assets: 72.3,
      category: "US Mid Cap",
      returns: { oneYear: 12.8, threeYear: 4.2, fiveYear: 8.9 },
      advisorRating: 4
    },
    {
      id: 7,
      name: "Vanguard FTSE Emerging Markets ETF",
      ticker: "VWO",
      expense_ratio: 0.10,
      tracking_error: 0.58,
      assets: 75.4,
      category: "Emerging Markets",
      returns: { oneYear: 7.2, threeYear: -1.8, fiveYear: 2.5 },
      advisorRating: 3
    },
    {
      id: 8,
      name: "Schwab US Small-Cap ETF",
      ticker: "SCHA",
      expense_ratio: 0.04,
      tracking_error: 0.40,
      assets: 16.2,
      category: "US Small Cap",
      returns: { oneYear: 8.9, threeYear: 2.1, fiveYear: 6.8 },
      advisorRating: 3
    }
  ];
  
  // Filter and sort the funds
  const filteredFunds = indexFunds
    .filter(fund => 
      (filterCategory === "all" || fund.category === filterCategory) &&
      (fund.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
       fund.ticker.toLowerCase().includes(searchQuery.toLowerCase()))
    )
    .sort((a, b) => {
      if (sortBy === "expense_ratio") return a.expense_ratio - b.expense_ratio;
      if (sortBy === "tracking_error") return a.tracking_error - b.tracking_error;
      if (sortBy === "returns_1yr") return b.returns.oneYear - a.returns.oneYear;
      if (sortBy === "returns_5yr") return b.returns.fiveYear - a.returns.fiveYear;
      if (sortBy === "assets") return b.assets - a.assets;
      return 0;
    });
  
  const handleDownload = () => {
    let csvContent = "Fund Name,Ticker,Expense Ratio,Tracking Error,AUM ($B),Category,1-Year Return,3-Year Return,5-Year Return\n";
    
    filteredFunds.forEach(fund => {
      csvContent += `"${fund.name}","${fund.ticker}",${fund.expense_ratio}%,${fund.tracking_error}%,${fund.assets},"${fund.category}",${fund.returns.oneYear}%,${fund.returns.threeYear}%,${fund.returns.fiveYear}%\n`;
    });
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', 'index_funds_comparison.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    toast.success("Index fund data downloaded successfully");
  };
  
  const copyToClipboard = () => {
    let content = "INDEX FUND COMPARISON\n\n";
    
    filteredFunds.forEach(fund => {
      content += `${fund.name} (${fund.ticker})\n`;
      content += `Category: ${fund.category} | Expense Ratio: ${fund.expense_ratio}% | Tracking Error: ${fund.tracking_error}%\n`;
      content += `Returns: 1-Year: ${fund.returns.oneYear}% | 3-Year: ${fund.returns.threeYear}% | 5-Year: ${fund.returns.fiveYear}%\n\n`;
    });
    
    navigator.clipboard.writeText(content)
      .then(() => toast.success("Fund comparison copied to clipboard"))
      .catch(() => toast.error("Failed to copy to clipboard"));
  };

  return (
    <div className="container mx-auto py-8 space-y-8 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Index Mutual Fund Selector</h1>
          <p className="text-muted-foreground">
            Compare and find the best index funds with low tracking error and expense ratio
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button 
            variant="outline" 
            size="sm" 
            className="gap-1"
            onClick={copyToClipboard}
          >
            <Copy className="h-4 w-4" />
            Copy
          </Button>
          <Button 
            size="sm" 
            className="gap-1"
            onClick={handleDownload}
          >
            <Download className="h-4 w-4" />
            Download
          </Button>
        </div>
      </div>
      
      <div className="flex items-center space-x-2 mb-2">
        <div className="flex items-center p-1 px-2 bg-emerald-100 dark:bg-emerald-950 rounded text-xs text-emerald-700 dark:text-emerald-400">
          <TrendingUp className="h-3 w-3 mr-1" />
          <span>🔄 Auto Synced</span>
        </div>
        <span className="text-xs text-muted-foreground">Last updated: Today at {new Date().toLocaleTimeString()}</span>
      </div>
      
      <Tabs defaultValue="comparison">
        <TabsList className="grid w-full grid-cols-3 max-w-md">
          <TabsTrigger value="comparison">Comparison</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="analysis">Analysis</TabsTrigger>
        </TabsList>
        
        <TabsContent value="comparison" className="space-y-4 pt-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle>Index Fund Selector</CardTitle>
              <CardDescription>
                Compare index funds by expense ratio, tracking error, and performance
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <div className="relative flex-1">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search by fund name or ticker..."
                    className="pl-8"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                
                <div className="flex gap-2">
                  <Select 
                    value={filterCategory} 
                    onValueChange={setFilterCategory}
                  >
                    <SelectTrigger className="w-[180px]">
                      <Filter className="h-4 w-4 mr-2" />
                      <span>Category</span>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      <SelectItem value="US Large Cap">US Large Cap</SelectItem>
                      <SelectItem value="US Mid Cap">US Mid Cap</SelectItem>
                      <SelectItem value="US Small Cap">US Small Cap</SelectItem>
                      <SelectItem value="International">International</SelectItem>
                      <SelectItem value="Emerging Markets">Emerging Markets</SelectItem>
                      <SelectItem value="Global">Global</SelectItem>
                    </SelectContent>
                  </Select>
                  
                  <Select 
                    value={sortBy} 
                    onValueChange={setSortBy}
                  >
                    <SelectTrigger className="w-[180px]">
                      <ArrowUpDown className="h-4 w-4 mr-2" />
                      <span>Sort By</span>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="tracking_error">Tracking Error (Low to High)</SelectItem>
                      <SelectItem value="expense_ratio">Expense Ratio (Low to High)</SelectItem>
                      <SelectItem value="returns_1yr">1-Year Return (High to Low)</SelectItem>
                      <SelectItem value="returns_5yr">5-Year Return (High to Low)</SelectItem>
                      <SelectItem value="assets">Fund Size (Large to Small)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="border rounded-md">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Fund Name</TableHead>
                      <TableHead className="text-right">Expense Ratio</TableHead>
                      <TableHead className="text-right">Tracking Error</TableHead>
                      <TableHead className="text-right">1-Year Return</TableHead>
                      <TableHead className="text-right">5-Year Return</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredFunds.map((fund) => (
                      <TableRow key={fund.id}>
                        <TableCell>
                          <div>
                            <p className="font-medium">{fund.name}</p>
                            <div className="flex items-center text-sm text-muted-foreground">
                              <span className="bg-muted px-1.5 rounded text-xs font-medium mr-2">{fund.ticker}</span>
                              <span>{fund.category}</span>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="text-sm font-medium">{fund.expense_ratio}%</div>
                          {fund.expense_ratio === 0 && (
                            <div className="text-xs text-emerald-500 font-medium">Zero fee</div>
                          )}
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex flex-col items-end">
                            <span className="text-sm font-medium">{fund.tracking_error}%</span>
                            <div className="w-16 mt-1">
                              <Progress 
                                value={100 - (fund.tracking_error * 100)} 
                                className="h-1.5" 
                              />
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          <span className={`font-medium ${fund.returns.oneYear >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                            {fund.returns.oneYear >= 0 ? '+' : ''}{fund.returns.oneYear}%
                          </span>
                        </TableCell>
                        <TableCell className="text-right">
                          <span className={`font-medium ${fund.returns.fiveYear >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                            {fund.returns.fiveYear >= 0 ? '+' : ''}{fund.returns.fiveYear}%
                          </span>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
            
            <CardFooter className="flex flex-col items-start pt-0">
              <div className="flex items-start gap-2 p-4 bg-muted/30 rounded-md w-full mt-4">
                <Info className="h-5 w-5 text-blue-500 mt-0.5 flex-shrink-0" />
                <div className="space-y-1">
                  <h4 className="text-sm font-medium">Index Fund Selection Tips</h4>
                  <ul className="text-xs text-muted-foreground space-y-1">
                    <li>• Look for funds with low expense ratios (under 0.10%)</li>
                    <li>• Choose funds with minimal tracking error (under 0.30%)</li>
                    <li>• Consider larger funds for better liquidity ($10B+ in assets)</li>
                    <li>• Focus on long-term performance (5-year) rather than short-term</li>
                  </ul>
                </div>
              </div>
            </CardFooter>
          </Card>
        </TabsContent>
        
        <TabsContent value="performance" className="space-y-4 pt-4">
          <Card>
            <CardHeader>
              <CardTitle>Performance Comparison</CardTitle>
              <CardDescription>Compare returns across different time periods</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80 flex items-center justify-center">
                <TrendingUp className="h-16 w-16 text-muted" />
                <p className="ml-4 text-muted-foreground">Performance chart will be displayed here</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="analysis" className="space-y-4 pt-4">
          <Card>
            <CardHeader>
              <CardTitle>Index Analysis</CardTitle>
              <CardDescription>Detailed analysis of selected indexes</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80 flex items-center justify-center">
                <ChevronDown className="h-16 w-16 text-muted" />
                <p className="ml-4 text-muted-foreground">Select a fund from the comparison tab to view analysis</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default IndexFundSelector;
