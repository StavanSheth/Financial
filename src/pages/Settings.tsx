import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useFinancialSettings } from "@/context/FinancialSettingsContext";
import { toast } from "sonner";
import { formatCurrency } from "@/utils/currencyUtils";
import { Separator } from "@/components/ui/separator";
import { UserRound } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";

const profileFormSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  bio: z.string().optional(),
});

const settingsFormSchema = z.object({
  currency: z.string({
    required_error: "Please select a currency.",
  }),
  fireWithdrawalRate: z.coerce
    .number()
    .min(1, { message: "Withdrawal rate must be at least 1%." })
    .max(10, { message: "Withdrawal rate should not exceed 10%." }),
  annualExpenses: z.coerce
    .number()
    .min(1000, { message: "Annual expenses must be at least 1,000." })
});

export default function Settings() {
  const { settings, updateSettings } = useFinancialSettings();
  
  const profileForm = useForm<z.infer<typeof profileFormSchema>>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: {
      name: "",
      email: "",
      bio: "",
    },
  });

  const settingsForm = useForm<z.infer<typeof settingsFormSchema>>({
    resolver: zodResolver(settingsFormSchema),
    defaultValues: {
      currency: settings.currency,
      fireWithdrawalRate: settings.fireWithdrawalRate,
      annualExpenses: settings.annualExpenses,
    },
  });

  function onProfileSubmit(data: z.infer<typeof profileFormSchema>) {
    toast.success("Profile updated successfully");
  }

  function onSettingsSubmit(data: z.infer<typeof settingsFormSchema>) {
    updateSettings(data);
    toast.success("Settings updated successfully");
  }

  return (
    <div className="container mx-auto py-6">
      <h1 className="text-3xl font-bold mb-6">Settings</h1>
      
      <div className="grid gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center gap-4">
            <div className="p-2 bg-primary/10 rounded-full">
              <UserRound className="h-8 w-8 text-primary" />
            </div>
            <div>
              <CardTitle>Profile Information</CardTitle>
              <CardDescription>
                Update your personal information
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <Form {...profileForm}>
              <form onSubmit={profileForm.handleSubmit(onProfileSubmit)} className="space-y-6">
                <FormField
                  control={profileForm.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter your name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={profileForm.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input type="email" placeholder="Enter your email" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={profileForm.control}
                  name="bio"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Bio</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Tell us a bit about yourself" 
                          className="resize-none" 
                          {...field} 
                        />
                      </FormControl>
                      <FormDescription>
                        Brief description for your profile.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <Button type="submit">Update Profile</Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        <Separator className="my-4" />
        
        <Card>
          <CardHeader>
            <CardTitle>Financial Preferences</CardTitle>
            <CardDescription>
              Customize your financial settings and FIRE parameters
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...settingsForm}>
              <form onSubmit={settingsForm.handleSubmit(onSettingsSubmit)} className="space-y-6">
                <FormField
                  control={settingsForm.control}
                  name="currency"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Currency</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a currency" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="USD">US Dollar ($)</SelectItem>
                          <SelectItem value="EUR">Euro (€)</SelectItem>
                          <SelectItem value="GBP">British Pound (£)</SelectItem>
                          <SelectItem value="INR">Indian Rupee (₹)</SelectItem>
                          <SelectItem value="JPY">Japanese Yen (¥)</SelectItem>
                          <SelectItem value="CAD">Canadian Dollar (CAD$)</SelectItem>
                          <SelectItem value="AUD">Australian Dollar (A$)</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormDescription>
                        This will change the currency displayed throughout the application.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={settingsForm.control}
                  name="fireWithdrawalRate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>FIRE Withdrawal Rate (%)</FormLabel>
                      <FormControl>
                        <Input type="number" step="0.1" {...field} />
                      </FormControl>
                      <FormDescription>
                        The percentage of your portfolio you plan to withdraw annually in retirement.
                        The standard recommended rate is 4%.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={settingsForm.control}
                  name="annualExpenses"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Annual Expenses</FormLabel>
                      <FormControl>
                        <Input type="number" {...field} />
                      </FormControl>
                      <FormDescription>
                        Your estimated annual expenses in retirement.
                        Current value: {formatCurrency(settings.annualExpenses, settings.currency)}
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <Button type="submit">Save Settings</Button>
              </form>
            </Form>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>FIRE Calculation Summary</CardTitle>
            <CardDescription>
              Based on your current settings
            </CardDescription>
          </CardHeader>
          <CardContent>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <dt className="text-sm font-medium text-muted-foreground">Annual Expenses</dt>
                <dd className="text-2xl font-bold">
                  {formatCurrency(settings.annualExpenses, settings.currency)}
                </dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-muted-foreground">Withdrawal Rate</dt>
                <dd className="text-2xl font-bold">{settings.fireWithdrawalRate}%</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-sm font-medium text-muted-foreground">FIRE Number (25x expenses)</dt>
                <dd className="text-2xl font-bold">
                  {formatCurrency(settings.annualExpenses * (100 / settings.fireWithdrawalRate), settings.currency)}
                </dd>
              </div>
            </dl>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
