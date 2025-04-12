
import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Tabs as TabsIcon, User, CreditCard, Bell, Lock, Globe, Wallet, Sliders, Shield, Download, Upload, Mail, Smartphone, Link, UserPlus, Save, Monitor, Fingerprint, LogOut, HelpCircle, Heart } from "lucide-react";
import { Link as RouterLink } from "react-router-dom";

const Settings = () => {
  const [avatarUrl, setAvatarUrl] = useState('/placeholder.svg');
  const [profileTab, setProfileTab] = useState("basic");
  const [loading, setLoading] = useState(false);
  
  const handleSave = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success("Settings updated successfully!");
    }, 1000);
  };
  
  const handleAvatarChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        if (e.target?.result) {
          setAvatarUrl(e.target.result as string);
          toast.success("Profile picture updated!");
        }
      };
      reader.readAsDataURL(file);
    }
  };
  
  const handleDownloadProfile = () => {
    const profileData = {
      personalInfo: {
        name: "John Doe",
        email: "john.doe@example.com",
        age: 35,
        country: "United States"
      },
      financialPreferences: {
        currency: "USD",
        riskTolerance: "Moderate",
        withdrawalRate: 4,
        investmentReturn: 7
      },
      notificationSettings: {
        monthlyReports: true,
        milestoneAlerts: true,
        financialTips: false,
        savingsReminders: true,
        marketNews: false
      }
    };
    
    const dataStr = JSON.stringify(profileData, null, 2);
    const dataUri = `data:application/json;charset=utf-8,${encodeURIComponent(dataStr)}`;
    
    const exportFileDefaultName = `profile_settings_${new Date().toISOString().slice(0,10)}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
    
    toast.success("Profile data downloaded successfully!");
  };

  const mockLinkedAccounts = [
    { id: 1, name: "Google Account", connected: true, icon: <Mail className="h-5 w-5 text-red-500" /> },
    { id: 2, name: "Apple ID", connected: false, icon: <Monitor className="h-5 w-5 text-gray-500" /> },
    { id: 3, name: "Facebook", connected: true, icon: <Link className="h-5 w-5 text-blue-600" /> },
    { id: 4, name: "Twitter", connected: false, icon: <Link className="h-5 w-5 text-sky-500" /> }
  ];

  return (
    <div className="container mx-auto space-y-8 py-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">Profile & Settings</h1>
          <p className="text-muted-foreground mt-1">
            Manage your account preferences and FIRE journey settings
          </p>
        </div>
        <Button onClick={handleSave} size="lg" className="gap-2" disabled={loading}>
          {loading ? (
            <>Saving...</>
          ) : (
            <>
              <Save className="h-4 w-4" />
              Save All Settings
            </>
          )}
        </Button>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Left sidebar with profile overview */}
        <div className="space-y-6">
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col items-center space-y-4">
                <div className="relative group">
                  <Avatar className="h-24 w-24 border-2 border-primary/20">
                    <AvatarImage src={avatarUrl} alt="Profile picture" />
                    <AvatarFallback>JD</AvatarFallback>
                  </Avatar>
                  <label className="absolute bottom-0 right-0 p-1 bg-primary text-primary-foreground rounded-full cursor-pointer h-8 w-8 flex items-center justify-center">
                    <Upload className="h-4 w-4" />
                    <input type="file" className="hidden" accept="image/*" onChange={handleAvatarChange} />
                  </label>
                </div>
                
                <div className="text-center">
                  <h2 className="text-xl font-bold">John Doe</h2>
                  <p className="text-sm text-muted-foreground">john.doe@example.com</p>
                </div>
                
                <div className="flex items-center justify-center text-xs text-muted-foreground">
                  <span className="flex items-center gap-1.5 px-2 py-1 bg-primary/10 rounded-full">
                    <span className="h-2 w-2 bg-green-500 rounded-full"></span>
                    Active Member
                  </span>
                </div>
              </div>
            </CardContent>
            <Separator />
            <CardFooter className="flex justify-between py-4">
              <Button variant="outline" size="sm" className="gap-1" onClick={handleDownloadProfile}>
                <Download className="h-4 w-4" />
                Export Data
              </Button>
              
              <Button variant="destructive" size="sm" className="gap-1">
                <LogOut className="h-4 w-4" />
                Sign Out
              </Button>
            </CardFooter>
          </Card>
          
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <TabsIcon className="h-4 w-4 text-primary" />
                Navigation
              </CardTitle>
            </CardHeader>
            <CardContent className="pb-3">
              <div className="space-y-1">
                <RouterLink to="/dashboard">
                  <Button variant="ghost" size="sm" className="w-full justify-start">
                    Dashboard
                  </Button>
                </RouterLink>
                <RouterLink to="/fire-calculator">
                  <Button variant="ghost" size="sm" className="w-full justify-start">
                    FIRE Calculator
                  </Button>
                </RouterLink>
                <RouterLink to="/portfolio">
                  <Button variant="ghost" size="sm" className="w-full justify-start">
                    Portfolio
                  </Button>
                </RouterLink>
                <RouterLink to="/financial-goals">
                  <Button variant="ghost" size="sm" className="w-full justify-start">
                    Financial Goals
                  </Button>
                </RouterLink>
                <RouterLink to="/reports">
                  <Button variant="ghost" size="sm" className="w-full justify-start">
                    Reports
                  </Button>
                </RouterLink>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <HelpCircle className="h-4 w-4 text-primary" />
                Help & Support
              </CardTitle>
            </CardHeader>
            <CardContent className="pb-3">
              <div className="space-y-1">
                <Button variant="ghost" size="sm" className="w-full justify-start">
                  Documentation
                </Button>
                <Button variant="ghost" size="sm" className="w-full justify-start">
                  FAQs
                </Button>
                <Button variant="ghost" size="sm" className="w-full justify-start">
                  Contact Support
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
        
        {/* Main settings area */}
        <div className="lg:col-span-3">
          <Tabs defaultValue="profile" className="space-y-6">
            <TabsList className="grid grid-cols-5 w-full bg-muted/50 p-1 rounded-xl">
              <TabsTrigger value="profile" className="flex items-center gap-2 data-[state=active]:bg-background rounded-lg data-[state=active]:shadow-sm">
                <User className="h-4 w-4" />
                <span>Profile</span>
              </TabsTrigger>
              <TabsTrigger value="financial" className="flex items-center gap-2 data-[state=active]:bg-background rounded-lg data-[state=active]:shadow-sm">
                <Wallet className="h-4 w-4" />
                <span>Financial</span>
              </TabsTrigger>
              <TabsTrigger value="notifications" className="flex items-center gap-2 data-[state=active]:bg-background rounded-lg data-[state=active]:shadow-sm">
                <Bell className="h-4 w-4" />
                <span>Notifications</span>
              </TabsTrigger>
              <TabsTrigger value="security" className="flex items-center gap-2 data-[state=active]:bg-background rounded-lg data-[state=active]:shadow-sm">
                <Shield className="h-4 w-4" />
                <span>Security</span>
              </TabsTrigger>
              <TabsTrigger value="connections" className="flex items-center gap-2 data-[state=active]:bg-background rounded-lg data-[state=active]:shadow-sm">
                <Link className="h-4 w-4" />
                <span>Connections</span>
              </TabsTrigger>
            </TabsList>
            
            {/* Profile Tab */}
            <TabsContent value="profile" className="space-y-6">
              {/* Sub-tabs for profile section */}
              <Tabs value={profileTab} onValueChange={setProfileTab}>
                <div className="flex items-center border-b pb-2 mb-6">
                  <TabsList className="bg-transparent p-0 h-auto">
                    <TabsTrigger 
                      value="basic" 
                      className="data-[state=active]:bg-transparent data-[state=active]:shadow-none px-4 py-1 h-auto data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none"
                    >
                      Basic Information
                    </TabsTrigger>
                    <TabsTrigger 
                      value="preferences" 
                      className="data-[state=active]:bg-transparent data-[state=active]:shadow-none px-4 py-1 h-auto data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none"
                    >
                      Preferences
                    </TabsTrigger>
                    <TabsTrigger 
                      value="biography" 
                      className="data-[state=active]:bg-transparent data-[state=active]:shadow-none px-4 py-1 h-auto data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none"
                    >
                      Biography
                    </TabsTrigger>
                  </TabsList>
                </div>
                
                <TabsContent value="basic">
                  <Card className="overflow-hidden border-none shadow-md bg-gradient-to-br from-card to-card/95">
                    <CardHeader className="bg-muted/30 pb-4">
                      <CardTitle className="flex items-center gap-2">
                        <User className="h-5 w-5 text-primary" />
                        Personal Information
                      </CardTitle>
                      <CardDescription>Update your profile details</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6 pt-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="name" className="text-sm font-medium">Full Name</Label>
                          <Input id="name" placeholder="Your name" defaultValue="John Doe" className="border-input/50 focus-visible:ring-primary/70" />
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor="email" className="text-sm font-medium">Email Address</Label>
                          <Input id="email" type="email" placeholder="Your email" defaultValue="john.doe@example.com" className="border-input/50 focus-visible:ring-primary/70" />
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="age" className="text-sm font-medium">Age</Label>
                          <Input id="age" type="number" min="18" max="100" defaultValue="35" className="border-input/50 focus-visible:ring-primary/70" />
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor="phone" className="text-sm font-medium">Phone Number</Label>
                          <Input id="phone" type="tel" placeholder="Phone number" defaultValue="(555) 123-4567" className="border-input/50 focus-visible:ring-primary/70" />
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="country" className="text-sm font-medium">Country</Label>
                          <Select defaultValue="us">
                            <SelectTrigger id="country" className="border-input/50 focus-visible:ring-primary/70">
                              <SelectValue placeholder="Select country" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="us">United States</SelectItem>
                              <SelectItem value="ca">Canada</SelectItem>
                              <SelectItem value="uk">United Kingdom</SelectItem>
                              <SelectItem value="au">Australia</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor="timezone" className="text-sm font-medium">Timezone</Label>
                          <Select defaultValue="est">
                            <SelectTrigger id="timezone" className="border-input/50 focus-visible:ring-primary/70">
                              <SelectValue placeholder="Select timezone" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="est">Eastern Time (ET)</SelectItem>
                              <SelectItem value="cst">Central Time (CT)</SelectItem>
                              <SelectItem value="mst">Mountain Time (MT)</SelectItem>
                              <SelectItem value="pst">Pacific Time (PT)</SelectItem>
                              <SelectItem value="utc">Coordinated Universal Time (UTC)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      
                      <div className="flex justify-end">
                        <Button onClick={handleSave} className="bg-primary hover:bg-primary/90 transition-colors">Save Profile</Button>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
                
                <TabsContent value="preferences">
                  <Card className="overflow-hidden border-none shadow-md bg-gradient-to-br from-card to-card/95">
                    <CardHeader className="bg-muted/30 pb-4">
                      <CardTitle className="flex items-center gap-2">
                        <Sliders className="h-5 w-5 text-primary" />
                        User Preferences
                      </CardTitle>
                      <CardDescription>Customize your account preferences</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6 pt-6">
                      <div className="space-y-4">
                        <h3 className="text-lg font-medium text-foreground/90">Display Settings</h3>
                        
                        <div className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/30 transition-colors">
                          <div>
                            <Label htmlFor="theme" className="text-sm font-medium">Dark Mode</Label>
                            <p className="text-sm text-muted-foreground">Enable dark mode for the application</p>
                          </div>
                          <Switch id="theme" defaultChecked />
                        </div>
                        
                        <div className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/30 transition-colors">
                          <div>
                            <Label htmlFor="compact" className="text-sm font-medium">Compact Mode</Label>
                            <p className="text-sm text-muted-foreground">Display more information in less space</p>
                          </div>
                          <Switch id="compact" />
                        </div>
                        
                        <div className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/30 transition-colors">
                          <div>
                            <Label htmlFor="animations" className="text-sm font-medium">Enable Animations</Label>
                            <p className="text-sm text-muted-foreground">Show animations and transitions</p>
                          </div>
                          <Switch id="animations" defaultChecked />
                        </div>
                      </div>
                      
                      <Separator className="my-2" />
                      
                      <div className="space-y-4">
                        <h3 className="text-lg font-medium text-foreground/90">Language & Region</h3>
                        
                        <div className="space-y-2">
                          <Label htmlFor="language" className="text-sm font-medium">Language</Label>
                          <Select defaultValue="en">
                            <SelectTrigger id="language" className="border-input/50 focus-visible:ring-primary/70">
                              <SelectValue placeholder="Select language" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="en">English</SelectItem>
                              <SelectItem value="es">Español</SelectItem>
                              <SelectItem value="fr">Français</SelectItem>
                              <SelectItem value="de">Deutsch</SelectItem>
                              <SelectItem value="zh">中文</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor="dateFormat" className="text-sm font-medium">Date Format</Label>
                          <Select defaultValue="mdy">
                            <SelectTrigger id="dateFormat" className="border-input/50 focus-visible:ring-primary/70">
                              <SelectValue placeholder="Select date format" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="mdy">MM/DD/YYYY</SelectItem>
                              <SelectItem value="dmy">DD/MM/YYYY</SelectItem>
                              <SelectItem value="ymd">YYYY/MM/DD</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      
                      <div className="flex justify-end">
                        <Button onClick={handleSave} className="bg-primary hover:bg-primary/90 transition-colors">Save Preferences</Button>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
                
                <TabsContent value="biography">
                  <Card className="overflow-hidden border-none shadow-md bg-gradient-to-br from-card to-card/95">
                    <CardHeader className="bg-muted/30 pb-4">
                      <CardTitle className="flex items-center gap-2">
                        <User className="h-5 w-5 text-primary" />
                        Biography & Goals
                      </CardTitle>
                      <CardDescription>Tell us about yourself and your financial journey</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6 pt-6">
                      <div className="space-y-2">
                        <Label htmlFor="bio" className="text-sm font-medium">Personal Bio</Label>
                        <Textarea 
                          id="bio" 
                          placeholder="Write a brief bio about yourself..." 
                          className="border-input/50 focus-visible:ring-primary/70 min-h-28"
                          defaultValue="I'm a technology professional focused on achieving financial independence by 45. I enjoy investing in index funds and learning about personal finance."
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="goals" className="text-sm font-medium">Financial Goals</Label>
                        <Textarea 
                          id="goals" 
                          placeholder="Share your key financial goals..." 
                          className="border-input/50 focus-visible:ring-primary/70 min-h-28"
                          defaultValue="My main goal is reaching financial independence in the next 10 years. Secondary goals include purchasing a vacation home and funding my children's education."
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="investmentStyle" className="text-sm font-medium">Investment Style</Label>
                        <Select defaultValue="passive">
                          <SelectTrigger id="investmentStyle" className="border-input/50 focus-visible:ring-primary/70">
                            <SelectValue placeholder="Select your investment style" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="passive">Passive Index Investor</SelectItem>
                            <SelectItem value="dividend">Dividend Growth Investor</SelectItem>
                            <SelectItem value="value">Value Investor</SelectItem>
                            <SelectItem value="growth">Growth Investor</SelectItem>
                            <SelectItem value="mixed">Mixed/Balanced Approach</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div className="flex justify-end">
                        <Button onClick={handleSave} className="bg-primary hover:bg-primary/90 transition-colors">Save Biography</Button>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </TabsContent>
            
            {/* Financial Tab */}
            <TabsContent value="financial" className="space-y-6">
              <Card className="overflow-hidden border-none shadow-md bg-gradient-to-br from-card to-card/95">
                <CardHeader className="bg-muted/30 pb-4">
                  <CardTitle className="flex items-center gap-2">
                    <Wallet className="h-5 w-5 text-primary" />
                    Financial Preferences
                  </CardTitle>
                  <CardDescription>Adjust your financial calculation settings</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6 pt-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="currency" className="text-sm font-medium">Currency</Label>
                      <Select defaultValue="usd">
                        <SelectTrigger id="currency" className="border-input/50 focus-visible:ring-primary/70">
                          <SelectValue placeholder="Select currency" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="usd">USD ($)</SelectItem>
                          <SelectItem value="eur">EUR (€)</SelectItem>
                          <SelectItem value="gbp">GBP (£)</SelectItem>
                          <SelectItem value="cad">CAD ($)</SelectItem>
                          <SelectItem value="aud">AUD ($)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="risk" className="text-sm font-medium">Risk Tolerance</Label>
                      <Select defaultValue="moderate">
                        <SelectTrigger id="risk" className="border-input/50 focus-visible:ring-primary/70">
                          <SelectValue placeholder="Select risk level" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="conservative">Conservative</SelectItem>
                          <SelectItem value="moderate">Moderate</SelectItem>
                          <SelectItem value="aggressive">Aggressive</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="defaultWithdrawal" className="text-sm font-medium">Default Withdrawal Rate (%)</Label>
                      <Input id="defaultWithdrawal" type="number" min="2" max="10" step="0.1" defaultValue="4" className="border-input/50 focus-visible:ring-primary/70" />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="defaultReturn" className="text-sm font-medium">Default Investment Return (%)</Label>
                      <Input id="defaultReturn" type="number" min="1" max="15" step="0.1" defaultValue="7" className="border-input/50 focus-visible:ring-primary/70" />
                    </div>
                  </div>
                  
                  <Separator className="my-2" />
                  
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium text-foreground/90">Default Calculation Assumptions</h3>
                    
                    <div className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/30 transition-colors">
                      <div>
                        <Label htmlFor="inflation" className="text-sm font-medium">Account for Inflation</Label>
                        <p className="text-sm text-muted-foreground">Include inflation adjustments in projections</p>
                      </div>
                      <Switch id="inflation" defaultChecked />
                    </div>
                    
                    <div className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/30 transition-colors">
                      <div>
                        <Label htmlFor="taxes" className="text-sm font-medium">Account for Taxes</Label>
                        <p className="text-sm text-muted-foreground">Include tax implications in calculations</p>
                      </div>
                      <Switch id="taxes" defaultChecked />
                    </div>
                    
                    <div className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/30 transition-colors">
                      <div>
                        <Label htmlFor="autoSync" className="text-sm font-medium">Auto-Sync Market Data</Label>
                        <p className="text-sm text-muted-foreground">Automatically fetch current market data</p>
                      </div>
                      <Switch id="autoSync" defaultChecked />
                    </div>
                  </div>
                  
                  <div className="flex justify-end">
                    <Button onClick={handleSave} className="bg-primary hover:bg-primary/90 transition-colors">Save Preferences</Button>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="overflow-hidden border-none shadow-md bg-gradient-to-br from-card to-card/95">
                <CardHeader className="bg-muted/30 pb-4">
                  <CardTitle className="flex items-center gap-2">
                    <CreditCard className="h-5 w-5 text-primary" />
                    Payment & Subscription
                  </CardTitle>
                  <CardDescription>Manage your payment methods and premium features</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6 pt-6">
                  <div className="p-4 bg-muted/30 rounded-lg">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="font-medium">Current Plan</h3>
                        <p className="text-sm text-muted-foreground">Free Plan</p>
                      </div>
                      <Button variant="outline" size="sm">Upgrade to Pro</Button>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span>Basic FIRE calculator</span>
                        <span className="text-green-500">✓</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span>Portfolio tracking</span>
                        <span className="text-green-500">✓</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span>Advanced simulations</span>
                        <span className="text-muted-foreground">Pro only</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span>API data integrations</span>
                        <span className="text-muted-foreground">Pro only</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label className="text-sm font-medium">Payment Methods</Label>
                    <div className="border rounded-lg p-4 flex items-center justify-between">
                      <div className="flex items-center">
                        <CreditCard className="h-10 w-10 mr-4 text-muted-foreground" />
                        <div>
                          <p className="font-medium">No payment methods added</p>
                          <p className="text-sm text-muted-foreground">Add a card to upgrade to Pro</p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">Add Payment Method</Button>
                    </div>
                  </div>
                  
                  <div className="flex justify-end">
                    <Button onClick={handleSave} className="bg-primary hover:bg-primary/90 transition-colors">Save Payment Settings</Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            {/* Notifications Tab */}
            <TabsContent value="notifications" className="space-y-6">
              <Card className="overflow-hidden border-none shadow-md bg-gradient-to-br from-card to-card/95">
                <CardHeader className="bg-muted/30 pb-4">
                  <CardTitle className="flex items-center gap-2">
                    <Bell className="h-5 w-5 text-primary" />
                    Notification Settings
                  </CardTitle>
                  <CardDescription>Manage your notification preferences</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6 pt-6">
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium text-foreground/90">Email Notifications</h3>
                    
                    <div className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/30 transition-colors">
                      <div>
                        <Label htmlFor="monthly-report" className="text-sm font-medium">Monthly Reports</Label>
                        <p className="text-sm text-muted-foreground">Receive monthly progress reports</p>
                      </div>
                      <Switch id="monthly-report" defaultChecked />
                    </div>
                    
                    <div className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/30 transition-colors">
                      <div>
                        <Label htmlFor="milestone" className="text-sm font-medium">Milestone Alerts</Label>
                        <p className="text-sm text-muted-foreground">Get notified when you reach savings milestones</p>
                      </div>
                      <Switch id="milestone" defaultChecked />
                    </div>
                    
                    <div className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/30 transition-colors">
                      <div>
                        <Label htmlFor="tips" className="text-sm font-medium">Financial Tips</Label>
                        <p className="text-sm text-muted-foreground">Receive occasional financial advice</p>
                      </div>
                      <Switch id="tips" />
                    </div>
                  </div>
                  
                  <Separator className="my-2" />
                  
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium text-foreground/90">App Notifications</h3>
                    
                    <div className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/30 transition-colors">
                      <div>
                        <Label htmlFor="reminder" className="text-sm font-medium">Savings Reminders</Label>
                        <p className="text-sm text-muted-foreground">Remind you to update your savings data</p>
                      </div>
                      <Switch id="reminder" defaultChecked />
                    </div>
                    
                    <div className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/30 transition-colors">
                      <div>
                        <Label htmlFor="news" className="text-sm font-medium">Market News</Label>
                        <p className="text-sm text-muted-foreground">Important market updates related to your portfolio</p>
                      </div>
                      <Switch id="news" />
                    </div>
                    
                    <div className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/30 transition-colors">
                      <div>
                        <Label htmlFor="goalUpdates" className="text-sm font-medium">Goal Progress Updates</Label>
                        <p className="text-sm text-muted-foreground">Updates on your financial goals progress</p>
                      </div>
                      <Switch id="goalUpdates" defaultChecked />
                    </div>
                  </div>
                  
                  <Separator className="my-2" />
                  
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium text-foreground/90">Delivery Methods</h3>
                    
                    <div className="space-y-2">
                      <Label htmlFor="notificationMethod" className="text-sm font-medium">Primary Notification Method</Label>
                      <Select defaultValue="email">
                        <SelectTrigger id="notificationMethod" className="border-input/50 focus-visible:ring-primary/70">
                          <SelectValue placeholder="Select primary method" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="email">Email</SelectItem>
                          <SelectItem value="push">Push Notifications</SelectItem>
                          <SelectItem value="sms">SMS</SelectItem>
                          <SelectItem value="none">None</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="notificationFrequency" className="text-sm font-medium">Notification Frequency</Label>
                      <Select defaultValue="weekly">
                        <SelectTrigger id="notificationFrequency" className="border-input/50 focus-visible:ring-primary/70">
                          <SelectValue placeholder="Select frequency" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="daily">Daily</SelectItem>
                          <SelectItem value="weekly">Weekly</SelectItem>
                          <SelectItem value="biweekly">Bi-weekly</SelectItem>
                          <SelectItem value="monthly">Monthly</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <div className="flex justify-end">
                    <Button onClick={handleSave} className="bg-primary hover:bg-primary/90 transition-colors">Save Notification Settings</Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            {/* Security Tab */}
            <TabsContent value="security" className="space-y-6">
              <Card className="overflow-hidden border-none shadow-md bg-gradient-to-br from-card to-card/95">
                <CardHeader className="bg-muted/30 pb-4">
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="h-5 w-5 text-primary" />
                    Security Settings
                  </CardTitle>
                  <CardDescription>Manage your account security</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6 pt-6">
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium text-foreground/90">Change Password</h3>
                    
                    <div className="space-y-2">
                      <Label htmlFor="current-password" className="text-sm font-medium">Current Password</Label>
                      <Input id="current-password" type="password" className="border-input/50 focus-visible:ring-primary/70" />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="new-password" className="text-sm font-medium">New Password</Label>
                      <Input id="new-password" type="password" className="border-input/50 focus-visible:ring-primary/70" />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="confirm-password" className="text-sm font-medium">Confirm New Password</Label>
                      <Input id="confirm-password" type="password" className="border-input/50 focus-visible:ring-primary/70" />
                    </div>
                    
                    <Button variant="outline" className="border-input/70 hover:bg-muted/30 transition-colors">Change Password</Button>
                  </div>
                  
                  <Separator className="my-2" />
                  
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium text-foreground/90">Two-Factor Authentication</h3>
                    
                    <div className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/30 transition-colors">
                      <div>
                        <Label htmlFor="2fa" className="text-sm font-medium">Enable Two-Factor Authentication</Label>
                        <p className="text-sm text-muted-foreground">Add an extra layer of security to your account</p>
                      </div>
                      <Switch id="2fa" />
                    </div>
                    
                    <div className="p-4 bg-muted/30 rounded-lg">
                      <h4 className="text-sm font-medium mb-2">Two-Factor Authentication Methods</h4>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Smartphone className="h-5 w-5 text-muted-foreground" />
                            <span className="text-sm">Authenticator App</span>
                          </div>
                          <Button variant="outline" size="sm" disabled>Setup</Button>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Mail className="h-5 w-5 text-muted-foreground" />
                            <span className="text-sm">Email Authentication</span>
                          </div>
                          <Button variant="outline" size="sm" disabled>Setup</Button>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Smartphone className="h-5 w-5 text-muted-foreground" />
                            <span className="text-sm">SMS Authentication</span>
                          </div>
                          <Button variant="outline" size="sm" disabled>Setup</Button>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <Separator className="my-2" />
                  
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium text-foreground/90">Login History</h3>
                    
                    <div className="border rounded-md divide-y">
                      <div className="p-3 flex justify-between">
                        <div>
                          <p className="text-sm font-medium">Current Session</p>
                          <p className="text-xs text-muted-foreground">Chrome on Windows • IP: 192.168.1.1</p>
                        </div>
                        <p className="text-xs text-muted-foreground">Now</p>
                      </div>
                      <div className="p-3 flex justify-between">
                        <div>
                          <p className="text-sm font-medium">Previous Login</p>
                          <p className="text-xs text-muted-foreground">Chrome on Windows • IP: 192.168.1.1</p>
                        </div>
                        <p className="text-xs text-muted-foreground">Yesterday, 15:42</p>
                      </div>
                      <div className="p-3 flex justify-between">
                        <div>
                          <p className="text-sm font-medium">Previous Login</p>
                          <p className="text-xs text-muted-foreground">Chrome on Windows • IP: 192.168.1.1</p>
                        </div>
                        <p className="text-xs text-muted-foreground">Apr 10, 2025, 09:15</p>
                      </div>
                    </div>
                    
                    <Button variant="outline" size="sm" className="gap-1">
                      <Download className="h-4 w-4" />
                      Download Full Login History
                    </Button>
                  </div>
                  
                  <Separator className="my-2" />
                  
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium text-foreground/90">Data & Privacy</h3>
                    
                    <div className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/30 transition-colors">
                      <div>
                        <Label htmlFor="data-collection" className="text-sm font-medium">Anonymous Data Collection</Label>
                        <p className="text-sm text-muted-foreground">Allow us to collect anonymous usage data to improve the app</p>
                      </div>
                      <Switch id="data-collection" defaultChecked />
                    </div>
                    
                    <Button variant="destructive" className="hover:bg-destructive/90 transition-colors">Delete Account</Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            {/* Connections Tab */}
            <TabsContent value="connections" className="space-y-6">
              <Card className="overflow-hidden border-none shadow-md bg-gradient-to-br from-card to-card/95">
                <CardHeader className="bg-muted/30 pb-4">
                  <CardTitle className="flex items-center gap-2">
                    <Link className="h-5 w-5 text-primary" />
                    Connected Accounts
                  </CardTitle>
                  <CardDescription>Manage your linked accounts and services</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6 pt-6">
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium text-foreground/90">Social Accounts</h3>
                    
                    <div className="space-y-3">
                      {mockLinkedAccounts.map(account => (
                        <div key={account.id} className="flex items-center justify-between p-3 border rounded-lg">
                          <div className="flex items-center gap-3">
                            {account.icon}
                            <div>
                              <p className="font-medium">{account.name}</p>
                              <p className="text-xs text-muted-foreground">{account.connected ? "Connected" : "Not connected"}</p>
                            </div>
                          </div>
                          <Button 
                            variant={account.connected ? "outline" : "default"} 
                            size="sm"
                          >
                            {account.connected ? "Disconnect" : "Connect"}
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <Separator className="my-2" />
                  
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium text-foreground/90">Financial Data Connections</h3>
                    
                    <div className="p-4 bg-muted/30 rounded-lg">
                      <h4 className="text-sm font-medium mb-2">Connect Financial Institutions</h4>
                      <p className="text-sm text-muted-foreground mb-4">
                        Safely connect your bank accounts and investment platforms to automatically sync your financial data.
                      </p>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <UserPlus className="h-5 w-5 text-muted-foreground" />
                            <span className="text-sm">Add Bank Account</span>
                          </div>
                          <Button variant="outline" size="sm">Connect</Button>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <CreditCard className="h-5 w-5 text-muted-foreground" />
                            <span className="text-sm">Add Investment Account</span>
                          </div>
                          <Button variant="outline" size="sm">Connect</Button>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <CreditCard className="h-5 w-5 text-muted-foreground" />
                            <span className="text-sm">Add Credit Card</span>
                          </div>
                          <Button variant="outline" size="sm">Connect</Button>
                        </div>
                      </div>
                    </div>
                    
                    <div className="p-4 border rounded-lg flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Fingerprint className="h-6 w-6 text-primary" />
                        <div>
                          <p className="font-medium">Data Security</p>
                          <p className="text-xs text-muted-foreground">
                            Your financial data is encrypted and securely stored
                          </p>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm">Learn More</Button>
                    </div>
                  </div>
                  
                  <Separator className="my-2" />
                  
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium text-foreground/90">API Integrations</h3>
                    
                    <div className="p-4 border rounded-lg">
                      <h4 className="text-sm font-medium mb-2">API Access</h4>
                      <p className="text-sm text-muted-foreground mb-4">
                        Generate API keys to integrate with third-party services.
                      </p>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-xs font-medium">No active API keys</p>
                        </div>
                        <Button variant="outline" size="sm">Generate API Key</Button>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex justify-end">
                    <Button onClick={handleSave} className="bg-primary hover:bg-primary/90 transition-colors">Save Connection Settings</Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default Settings;
