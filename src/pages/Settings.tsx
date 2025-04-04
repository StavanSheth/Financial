
import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";
import { User, CreditCard, Bell, Lock, Globe, Wallet, Sliders, Shield } from "lucide-react";

const Settings = () => {
  const handleSave = () => {
    toast("Settings updated successfully!");
  };

  return (
    <div className="container mx-auto space-y-8 py-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">Settings</h1>
          <p className="text-muted-foreground mt-1">
            Customize your FIRE calculator preferences
          </p>
        </div>
        <Button onClick={handleSave} size="lg" className="gap-2">
          Save All Settings
        </Button>
      </div>
      
      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList className="grid grid-cols-4 w-full max-w-3xl bg-muted/50 p-1 rounded-xl">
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
        </TabsList>
        
        <TabsContent value="profile" className="space-y-6">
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
              </div>
              
              <div className="flex justify-end">
                <Button onClick={handleSave} className="bg-primary hover:bg-primary/90 transition-colors">Save Profile</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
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
              </div>
              
              <div className="flex justify-end">
                <Button onClick={handleSave} className="bg-primary hover:bg-primary/90 transition-colors">Save Preferences</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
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
              </div>
              
              <div className="flex justify-end">
                <Button onClick={handleSave} className="bg-primary hover:bg-primary/90 transition-colors">Save Notification Settings</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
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
                
                <Button variant="outline" disabled className="border-input/70 hover:bg-muted/30 transition-colors">Set Up Two-Factor</Button>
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
      </Tabs>
    </div>
  );
};

export default Settings;
