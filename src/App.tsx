
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "next-themes";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";

import Layout from "@/components/layout/Layout";
import Dashboard from "@/pages/Dashboard";
import FireCalculator from "@/pages/FireCalculator";
import Portfolio from "@/pages/Portfolio";
import OtherFinancialGoals from "@/pages/OtherFinancialGoals";
import UnifiedDashboard from "@/pages/UnifiedDashboard";
import Reports from "@/pages/Reports";
import Analysis from "@/pages/Analysis";
import Learning from "@/pages/Learning";
import Settings from "@/pages/Settings";
import NotFound from "@/pages/NotFound";
import Index from "@/pages/Index";
import { FinancialSettingsProvider } from "@/context/FinancialSettingsContext";

// Create a client
const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <ThemeProvider defaultTheme="system" attribute="class">
          <FinancialSettingsProvider>
            <BrowserRouter>
              <Routes>
                <Route path="/" element={<Layout />}>
                  <Route index element={<Index />} />
                  <Route path="dashboard" element={<Dashboard />} />
                  <Route path="unified-dashboard" element={<UnifiedDashboard />} />
                  <Route path="fire-calculator" element={<FireCalculator />} />
                  <Route path="portfolio" element={<Portfolio />} />
                  <Route path="financial-goals" element={<OtherFinancialGoals />} />
                  <Route path="reports" element={<Reports />} />
                  <Route path="analysis" element={<Analysis />} />
                  <Route path="learning" element={<Learning />} />
                  <Route path="settings" element={<Settings />} />
                  <Route path="*" element={<NotFound />} />
                </Route>
              </Routes>
            </BrowserRouter>
            <Toaster position="bottom-right" />
          </FinancialSettingsProvider>
        </ThemeProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
