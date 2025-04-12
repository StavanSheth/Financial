
import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "next-themes";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "sonner";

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

// Financial Tools pages (placeholders for now)
import FinancialPlanner from "@/pages/tools/FinancialPlanner";
import FinancialOrganizer from "@/pages/tools/FinancialOrganizer";
import TaxPlanner from "@/pages/tools/TaxPlanner";
import RentVsBuy from "@/pages/tools/RentVsBuy";
import LoanAnalyzer from "@/pages/tools/LoanAnalyzer";
import EquityFundSelector from "@/pages/tools/EquityFundSelector";
import DebtFundSelector from "@/pages/tools/DebtFundSelector";
import IndexFundSelector from "@/pages/tools/IndexFundSelector";
import FdVsDebtComparator from "@/pages/tools/FdVsDebtComparator";
import InsuranceComparison from "@/pages/tools/InsuranceComparison";
import WillGenerator from "@/pages/tools/WillGenerator";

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
                <Route element={<Layout />}>
                  <Route path="/" element={<Index />} />
                  <Route path="dashboard" element={<Dashboard />} />
                  <Route path="unified-dashboard" element={<UnifiedDashboard />} />
                  <Route path="fire-calculator" element={<FireCalculator />} />
                  <Route path="portfolio" element={<Portfolio />} />
                  <Route path="financial-goals" element={<OtherFinancialGoals />} />
                  <Route path="reports" element={<Reports />} />
                  <Route path="analysis" element={<Analysis />} />
                  <Route path="learning" element={<Learning />} />
                  <Route path="settings" element={<Settings />} />
                  
                  {/* Financial Tools routes */}
                  <Route path="financial-planner" element={<FinancialPlanner />} />
                  <Route path="financial-organizer" element={<FinancialOrganizer />} />
                  <Route path="tax-planner" element={<TaxPlanner />} />
                  <Route path="rent-vs-buy" element={<RentVsBuy />} />
                  <Route path="loan-analyzer" element={<LoanAnalyzer />} />
                  <Route path="equity-fund-selector" element={<EquityFundSelector />} />
                  <Route path="debt-fund-selector" element={<DebtFundSelector />} />
                  <Route path="index-fund-selector" element={<IndexFundSelector />} />
                  <Route path="fd-vs-debt" element={<FdVsDebtComparator />} />
                  <Route path="insurance-comparison" element={<InsuranceComparison />} />
                  <Route path="will-generator" element={<WillGenerator />} />
                  
                  <Route path="*" element={<NotFound />} />
                </Route>
              </Routes>
              <Toaster position="bottom-right" />
            </BrowserRouter>
          </FinancialSettingsProvider>
        </ThemeProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
