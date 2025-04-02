
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import NotFound from "./pages/NotFound";
import Layout from "./components/layout/Layout";

// Pages
import Dashboard from "./pages/Dashboard";
import FireCalculator from "./pages/FireCalculator";
import Portfolio from "./pages/Portfolio";
import Reports from "./pages/Reports";
import Analysis from "./pages/Analysis";
import FinancialGoals from "./pages/FinancialGoals";
import OtherFinancialGoals from "./pages/OtherFinancialGoals";
import Learning from "./pages/Learning";
import Settings from "./pages/Settings";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout><Dashboard /></Layout>} />
          <Route path="/dashboard" element={<Layout><Dashboard /></Layout>} />
          <Route path="/fire-calculator" element={<Layout><FireCalculator /></Layout>} />
          <Route path="/portfolio" element={<Layout><Portfolio /></Layout>} />
          <Route path="/reports" element={<Layout><Reports /></Layout>} />
          <Route path="/analysis" element={<Layout><Analysis /></Layout>} />
          <Route path="/financial-goals" element={<Layout><FinancialGoals /></Layout>} />
          <Route path="/other-financial-goals" element={<Layout><OtherFinancialGoals /></Layout>} />
          <Route path="/learning" element={<Layout><Learning /></Layout>} />
          <Route path="/settings" element={<Layout><Settings /></Layout>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
