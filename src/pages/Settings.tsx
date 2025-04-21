
import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useFinancialSettings } from "@/context/FinancialSettingsContext";
import { toast } from "sonner";
import { formatCurrency } from "@/utils/currencyUtils";
import { Separator } from "@/components/ui/separator";
import { UserRound, ShieldCheck } from "lucide-react";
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

const sectionBg =
  "bg-gradient-to-br from-[#E5DEFF] via-[#F2FCE2] to-[#D6BCFA] dark:from-[#23193A] dark:via-[#2D3A34] dark:to-[#2E2846]";
const cardRing =
  "ring-2 ring-vivid-purple/50 dark:ring-magenta-pink/20 shadow-2xl";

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
    <div className={`container mx-auto py-12 px-2 md:px-0 ${sectionBg} min-h-screen`}>
      <h1 className="text-4xl font-bold mb-8 text-center text-vivid-purple dark:text-soft-purple drop-shadow-lg">
        Settings & Profile
      </h1>
      
      <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        <Card className={`${cardRing} col-span-1 transition-shadow hover:shadow-vivid-purple`}>
          <CardHeader className="flex flex-row items-center gap-4">
            <div className="p-2 bg-vivid-purple/20 rounded-full">
              <UserRound className="h-9 w-9 text-vivid-purple" />
            </div>
            <div>
              <CardTitle className="text-lg">Profile Information</CardTitle>
              <CardDescription>
                Update your personal info to personalize your dashboard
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
                
                <Button type="submit" className="w-full bg-vivid-purple hover:bg-magenta-pink/90 text-white mt-4 rounded-full shadow-lg transition">
                  Update Profile
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        <Card className={`${cardRing} transition-shadow hover:shadow-vivid-purple`}>
          <CardHeader>
            <CardTitle className="text-lg">Financial Preferences</CardTitle>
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
                      <Input value={field.value} readOnly className="bg-gray-100 cursor-not-allowed" />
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
                        Percentage of your portfolio withdrawn annually in retirement, typically 4%.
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
                        <br />
                        Current: <strong className="text-vivid-purple">{formatCurrency(settings.annualExpenses, settings.currency)}</strong>
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <Button type="submit" className="w-full bg-vivid-purple hover:bg-magenta-pink/90 text-white rounded-full shadow-lg transition">
                  Save Settings
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        {/* Insurance & Security Section */}
        <Card className={`col-span-1 xl:col-span-1 transition-shadow hover:shadow-vivid-purple ring-2 ring-bright-orange/30 shadow-lg`}>
          <CardHeader className="flex flex-row items-center gap-4">
            <div className="p-2 bg-bright-orange/20 rounded-full">
              <ShieldCheck className="h-9 w-9 text-bright-orange" />
            </div>
            <div>
              <CardTitle className="text-lg">Insurance &amp; Security</CardTitle>
              <CardDescription>
                Secure your financial future
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4 py-2">
              <div className="flex justify-between items-center bg-soft-yellow rounded-lg p-3">
                <span className="text-md font-medium text-bright-orange">Health Insurance</span>
                <span className="text-sm text-slate-700">Covered</span>
              </div>
              <div className="flex justify-between items-center bg-soft-green rounded-lg p-3">
                <span className="text-md font-medium text-success-700">Life Insurance</span>
                <span className="text-sm text-slate-700">Active</span>
              </div>
              <div className="flex justify-between items-center bg-soft-blue rounded-lg p-3">
                <span className="text-md font-medium text-ocean-blue">Cyber Protection</span>
                <span className="text-sm text-slate-700">Enabled</span>
              </div>
              <Button className="w-full mt-2 bg-bright-orange text-white rounded-full font-medium shadow hover:bg-orange-500">
                Manage Insurance
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <Separator className="my-8" />
      <Card className="mx-auto max-w-2xl shadow-lg ring-1 ring-vivid-purple/20 mt-6 hover:shadow-magenta-pink transition">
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
              <dd className="text-2xl font-bold text-vivid-purple">
                {formatCurrency(settings.annualExpenses, settings.currency)}
              </dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-muted-foreground">Withdrawal Rate</dt>
              <dd className="text-2xl font-bold">{settings.fireWithdrawalRate}%</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-sm font-medium text-muted-foreground">FIRE Number (25x expenses)</dt>
              <dd className="text-2xl font-bold text-magenta-pink">
                {formatCurrency(settings.annualExpenses * (100 / settings.fireWithdrawalRate), settings.currency)}
              </dd>
            </div>
          </dl>
        </CardContent>
      </Card>
    </div>
  );
}
