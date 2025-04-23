import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Landmark, CreditCard, Briefcase, Home, FileText, Plus } from "lucide-react";

const toINR = (usd: number) => `₹${(usd * 83.5).toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;

const FinancialOrganizer = () => {
  return (
    <div className="container mx-auto py-8 space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Financial Organizer</h1>
        <p className="text-muted-foreground">
          Keep track of all your financial accounts, documents, and assets in one place
        </p>
      </div>
      
      <Tabs defaultValue="loans" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="loans">Loans</TabsTrigger>
          <TabsTrigger value="accounts">Bank Accounts</TabsTrigger>
          <TabsTrigger value="investments">Investments</TabsTrigger>
          <TabsTrigger value="property">Real Estate</TabsTrigger>
          <TabsTrigger value="documents">Documents</TabsTrigger>
        </TabsList>
        
        <TabsContent value="loans" className="space-y-6">
          <div className="flex justify-between">
            <h2 className="text-xl font-semibold">Your Loans</h2>
            <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
              <Plus className="mr-2 h-4 w-4" />
              Add Loan
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader className="pb-2">
                <div className="flex justify-between">
                  <CardTitle className="text-lg font-medium">Mortgage</CardTitle>
                  <Landmark className="h-5 w-5 text-muted-foreground" />
                </div>
                <CardDescription>Home Loan #45778</CardDescription>
              </CardHeader>
              <CardContent>
                <dl className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Principal</dt>
                    <dd className="font-medium">{toINR(320000)}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Balance</dt>
                    <dd className="font-medium">{toINR(280500)}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Interest Rate</dt>
                    <dd className="font-medium">3.75%</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Monthly Payment</dt>
                    <dd className="font-medium">{toINR(1482)}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">End Date</dt>
                    <dd className="font-medium">Apr 2052</dd>
                  </div>
                </dl>
                <div className="flex space-x-2 mt-4">
                  <Button variant="outline" size="sm" className="flex-1">Edit</Button>
                  <Button variant="outline" size="sm" className="flex-1">Details</Button>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <div className="flex justify-between">
                  <CardTitle className="text-lg font-medium">Auto Loan</CardTitle>
                  <CreditCard className="h-5 w-5 text-muted-foreground" />
                </div>
                <CardDescription>Vehicle Financing</CardDescription>
              </CardHeader>
              <CardContent>
                <dl className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Principal</dt>
                    <dd className="font-medium">{toINR(32000)}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Balance</dt>
                    <dd className="font-medium">{toINR(18750)}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Interest Rate</dt>
                    <dd className="font-medium">4.25%</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Monthly Payment</dt>
                    <dd className="font-medium">{toINR(586)}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">End Date</dt>
                    <dd className="font-medium">Aug 2026</dd>
                  </div>
                </dl>
                <div className="flex space-x-2 mt-4">
                  <Button variant="outline" size="sm" className="flex-1">Edit</Button>
                  <Button variant="outline" size="sm" className="flex-1">Details</Button>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <div className="flex justify-between">
                  <CardTitle className="text-lg font-medium">Student Loan</CardTitle>
                  <Briefcase className="h-5 w-5 text-muted-foreground" />
                </div>
                <CardDescription>Federal Loan</CardDescription>
              </CardHeader>
              <CardContent>
                <dl className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Principal</dt>
                    <dd className="font-medium">{toINR(45000)}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Balance</dt>
                    <dd className="font-medium">{toINR(28500)}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Interest Rate</dt>
                    <dd className="font-medium">4.99%</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Monthly Payment</dt>
                    <dd className="font-medium">{toINR(425)}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">End Date</dt>
                    <dd className="font-medium">Nov 2028</dd>
                  </div>
                </dl>
                <div className="flex space-x-2 mt-4">
                  <Button variant="outline" size="sm" className="flex-1">Edit</Button>
                  <Button variant="outline" size="sm" className="flex-1">Details</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="accounts" className="space-y-6">
          <div className="flex justify-between">
            <h2 className="text-xl font-semibold">Your Bank Accounts</h2>
            <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
              <Plus className="mr-2 h-4 w-4" />
              Add Account
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg font-medium">Checking Account</CardTitle>
                <CardDescription>Chase Bank</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{toINR(4850.75)}</div>
                <p className="text-xs text-muted-foreground mt-1">Last updated: Today</p>
                <div className="flex space-x-2 mt-4">
                  <Button variant="outline" size="sm" className="flex-1">Edit</Button>
                  <Button variant="outline" size="sm" className="flex-1">Transactions</Button>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg font-medium">Savings Account</CardTitle>
                <CardDescription>Ally Bank</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{toINR(22450)}</div>
                <p className="text-xs text-muted-foreground mt-1">Last updated: Yesterday</p>
                <div className="flex space-x-2 mt-4">
                  <Button variant="outline" size="sm" className="flex-1">Edit</Button>
                  <Button variant="outline" size="sm" className="flex-1">Transactions</Button>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg font-medium">Emergency Fund</CardTitle>
                <CardDescription>Marcus by Goldman Sachs</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{toINR(15000)}</div>
                <p className="text-xs text-muted-foreground mt-1">Last updated: 3 days ago</p>
                <div className="flex space-x-2 mt-4">
                  <Button variant="outline" size="sm" className="flex-1">Edit</Button>
                  <Button variant="outline" size="sm" className="flex-1">Transactions</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="investments" className="space-y-6">
          <div className="flex justify-between">
            <h2 className="text-xl font-semibold">Your Investments</h2>
            <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
              <Plus className="mr-2 h-4 w-4" />
              Add Investment
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg font-medium">401(k)</CardTitle>
                <CardDescription>Fidelity</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{toINR(148750.32)}</div>
                <p className="text-sm text-green-500 mt-1">+8.2% YTD</p>
                <div className="flex space-x-2 mt-4">
                  <Button variant="outline" size="sm" className="flex-1">Edit</Button>
                  <Button variant="outline" size="sm" className="flex-1">Details</Button>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg font-medium">Roth IRA</CardTitle>
                <CardDescription>Vanguard</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{toINR(42680.15)}</div>
                <p className="text-sm text-green-500 mt-1">+7.5% YTD</p>
                <div className="flex space-x-2 mt-4">
                  <Button variant="outline" size="sm" className="flex-1">Edit</Button>
                  <Button variant="outline" size="sm" className="flex-1">Details</Button>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg font-medium">Brokerage Account</CardTitle>
                <CardDescription>Charles Schwab</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{toINR(35410.87)}</div>
                <p className="text-sm text-green-500 mt-1">+6.8% YTD</p>
                <div className="flex space-x-2 mt-4">
                  <Button variant="outline" size="sm" className="flex-1">Edit</Button>
                  <Button variant="outline" size="sm" className="flex-1">Details</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="property" className="space-y-6">
          <div className="flex justify-between">
            <h2 className="text-xl font-semibold">Your Real Estate</h2>
            <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
              <Plus className="mr-2 h-4 w-4" />
              Add Property
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader className="pb-2">
                <div className="flex justify-between">
                  <CardTitle className="text-lg font-medium">Primary Residence</CardTitle>
                  <Home className="h-5 w-5 text-muted-foreground" />
                </div>
                <CardDescription>123 Main Street, City, State</CardDescription>
              </CardHeader>
              <CardContent>
                <dl className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Purchase Price</dt>
                    <dd className="font-medium">{toINR(350000)}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Current Value</dt>
                    <dd className="font-medium">{toINR(425000)}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Mortgage Balance</dt>
                    <dd className="font-medium">{toINR(280500)}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Equity</dt>
                    <dd className="font-medium">{toINR(144500)}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Purchase Date</dt>
                    <dd className="font-medium">June 2020</dd>
                  </div>
                </dl>
                <div className="flex space-x-2 mt-4">
                  <Button variant="outline" size="sm" className="flex-1">Edit</Button>
                  <Button variant="outline" size="sm" className="flex-1">Details</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="documents" className="space-y-6">
          <div className="flex justify-between">
            <h2 className="text-xl font-semibold">Your Documents</h2>
            <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
              <Plus className="mr-2 h-4 w-4" />
              Add Document
            </Button>
          </div>
          
          <Card>
            <CardHeader>
              <CardTitle>Important Financial Documents</CardTitle>
              <CardDescription>Secure storage for your essential documents</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center">
                    <FileText className="h-5 w-5 mr-3 text-blue-500" />
                    <div>
                      <h3 className="font-medium">Will and Testament</h3>
                      <p className="text-xs text-muted-foreground">Uploaded: Jan 15, 2023</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">View</Button>
                </div>
                
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center">
                    <FileText className="h-5 w-5 mr-3 text-blue-500" />
                    <div>
                      <h3 className="font-medium">Life Insurance Policy</h3>
                      <p className="text-xs text-muted-foreground">Uploaded: Mar 22, 2023</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">View</Button>
                </div>
                
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center">
                    <FileText className="h-5 w-5 mr-3 text-blue-500" />
                    <div>
                      <h3 className="font-medium">Property Deed</h3>
                      <p className="text-xs text-muted-foreground">Uploaded: Jun 10, 2023</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">View</Button>
                </div>
                
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center">
                    <FileText className="h-5 w-5 mr-3 text-blue-500" />
                    <div>
                      <h3 className="font-medium">Tax Return 2023</h3>
                      <p className="text-xs text-muted-foreground">Uploaded: Apr 15, 2023</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">View</Button>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Upload New Document</CardTitle>
              <CardDescription>Add new financial documents to your secure storage</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-1 block">Document Name</label>
                  <Input placeholder="Enter document name" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Document Type</label>
                  <Input placeholder="e.g., Insurance, Tax, Will, Deed" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Description (Optional)</label>
                  <Input placeholder="Brief description of the document" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Date</label>
                  <Input type="date" />
                </div>
                <div className="border-2 border-dashed rounded-lg p-6 text-center">
                  <FileText className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground mb-2">Drag and drop your document here, or click to browse</p>
                  <Button variant="outline" size="sm">Browse Files</Button>
                </div>
                <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                  Upload Document
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default FinancialOrganizer;
