import React from "react";
import { Link } from "react-router-dom";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Calculator,
  PiggyBank,
  LineChart,
  CreditCard,
  Home,
  FileText,
  Shield,
  ArrowRight,
  Landmark,
  BarChart,
  AreaChart,
  BarChart4,
  Scale
} from "lucide-react";

const Index = () => {
  const tools = [
    {
      id: "fire-calculator",
      title: "FIRE Calculator",
      description: "Calculate your Financial Independence & Retirement plan",
      icon: <Calculator className="h-8 w-8 text-blue-500" />,
      link: "/fire-calculator",
      color: "from-blue-500 to-purple-600"
    },
    {
      id: "financial-planner",
      title: "Master Financial Planner",
      description: "Organize your income, expenses, budget and goals",
      icon: <LineChart className="h-8 w-8 text-green-500" />,
      link: "/financial-planner",
      color: "from-green-400 to-teal-500"
    },
    {
      id: "financial-organizer",
      title: "Financial Organizer",
      description: "Track loans, insurance, investments and documents",
      icon: <FileText className="h-8 w-8 text-indigo-500" />,
      link: "/financial-organizer",
      color: "from-indigo-400 to-blue-600"
    },
    {
      id: "tax-planner",
      title: "Tax Planning Tool",
      description: "Compare tax regimes and optimize your tax savings",
      icon: <CreditCard className="h-8 w-8 text-amber-500" />,
      link: "/tax-planner",
      color: "from-amber-400 to-orange-500"
    },
    {
      id: "rent-vs-buy",
      title: "Rent vs Buy Calculator",
      description: "Analyze whether to rent or buy your home",
      icon: <Home className="h-8 w-8 text-rose-500" />,
      link: "/rent-vs-buy",
      color: "from-rose-400 to-pink-600"
    },
    {
      id: "loan-analyzer",
      title: "Loan Prepayment Analyzer",
      description: "Calculate savings by prepaying your loans",
      icon: <Landmark className="h-8 w-8 text-cyan-500" />,
      link: "/loan-analyzer",
      color: "from-cyan-400 to-blue-500"
    },
    {
      id: "equity-fund-selector",
      title: "Equity Fund Selector",
      description: "Find the right equity mutual funds for your goals",
      icon: <BarChart className="h-8 w-8 text-emerald-500" />,
      link: "/equity-fund-selector",
      color: "from-emerald-400 to-green-600"
    },
    {
      id: "debt-fund-selector",
      title: "Debt Fund Selector",
      description: "Find the right debt mutual funds for your goals",
      icon: <AreaChart className="h-8 w-8 text-violet-500" />,
      link: "/debt-fund-selector",
      color: "from-violet-400 to-purple-600"
    },
    {
      id: "index-fund-selector",
      title: "Index Fund Selector",
      description: "Compare and select the best index mutual funds",
      icon: <BarChart4 className="h-8 w-8 text-fuchsia-500" />,
      link: "/index-fund-selector",
      color: "from-fuchsia-400 to-pink-600"
    },
    {
      id: "fd-vs-debt",
      title: "FD vs Debt Fund Comparator",
      description: "Compare post-tax returns of fixed deposits vs debt funds",
      icon: <Scale className="h-8 w-8 text-yellow-500" />,
      link: "/fd-vs-debt",
      color: "from-yellow-400 to-amber-600"
    },
    {
      id: "insurance-comparison",
      title: "Insurance Comparison Tool",
      description: "Compare and find the right insurance plans",
      icon: <Shield className="h-8 w-8 text-teal-500" />,
      link: "/insurance-comparison",
      color: "from-teal-400 to-cyan-600"
    },
    {
      id: "will-generator",
      title: "Will Template Generator",
      description: "Generate a basic will template for your assets",
      icon: <FileText className="h-8 w-8 text-red-500" />,
      link: "/will-generator",
      color: "from-red-400 to-rose-600"
    }
  ];

  return (
    <div className="container mx-auto py-8 animate-fade-in">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold tracking-tight mb-3 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400">
          Stavan Finance Ecosystem
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          Comprehensive Wealth Planning, AI Institutional Equity Research, and Persona-Driven Council Debates
        </p>
      </div>

      {/* 3 Major Sections Showcase */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
        {/* Section 1 */}
        <div className="p-5 rounded-2xl border-2 border-blue-500/30 bg-gradient-to-b from-blue-500/10 to-transparent relative overflow-hidden shadow-lg shadow-blue-500/5">
          <div className="flex items-center justify-between mb-3">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-blue-500/20 text-blue-600 dark:text-blue-400 border border-blue-500/30">SECTION 1 &bull; ACTIVE</span>
            <span className="text-2xl">📊</span>
          </div>
          <h3 className="text-xl font-bold text-foreground mb-1.5">Wealth &amp; FIRE Platform</h3>
          <p className="text-xs text-muted-foreground mb-4 leading-relaxed">
            FIRE calculator, Master Financial Planner, Tax Optimizer, Loan Prepayment Analyzer, and Fund Selectors.
          </p>
          <div className="flex items-center text-xs font-semibold text-blue-600 dark:text-blue-400">
            <span>Explore tools below</span> &darr;
          </div>
        </div>

        {/* Section 2 */}
        <a href="/finrobot" className="group p-5 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-indigo-500/40 bg-gradient-to-b from-indigo-500/5 to-transparent hover:bg-indigo-500/10 transition-all duration-300 shadow-sm hover:shadow-lg hover:shadow-indigo-500/10 block">
          <div className="flex items-center justify-between mb-3">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">SECTION 2</span>
            <span className="text-2xl">🔬</span>
          </div>
          <h3 className="text-xl font-bold text-foreground mb-1.5 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">FinRobot Pro</h3>
          <p className="text-xs text-muted-foreground mb-4 leading-relaxed">
            AI-powered quantitative equity research, DCF fair value models, DuPont 3-stage ROE, and ReportLab PDF downloads.
          </p>
          <div className="flex items-center text-xs font-semibold text-indigo-600 dark:text-indigo-400 gap-1 group-hover:translate-x-1 transition-transform">
            <span>Launch FinRobot</span> &rarr;
          </div>
        </a>

        {/* Section 3 */}
        <a href="/roast-room" className="group p-5 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-amber-500/40 bg-gradient-to-b from-amber-500/5 to-transparent hover:bg-amber-500/10 transition-all duration-300 shadow-sm hover:shadow-lg hover:shadow-amber-500/10 block">
          <div className="flex items-center justify-between mb-3">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">SECTION 3</span>
            <span className="text-2xl">🏛️</span>
          </div>
          <h3 className="text-xl font-bold text-foreground mb-1.5 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">Roast Room Council</h3>
          <p className="text-xs text-muted-foreground mb-4 leading-relaxed">
            12 legendary investor personas deliberating financial dilemmas with live SSE streaming, 95% VaR &amp; consensus votes.
          </p>
          <div className="flex items-center text-xs font-semibold text-amber-600 dark:text-amber-400 gap-1 group-hover:translate-x-1 transition-transform">
            <span>Convene Council</span> &rarr;
          </div>
        </a>
      </div>

      <div className="flex items-center justify-between mb-4 border-b pb-3">
        <h2 className="text-xl font-bold tracking-tight">Financial Tools &amp; Calculators</h2>
        <span className="text-xs text-muted-foreground font-medium">{tools.length} Modules Available</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
        {tools.map((tool) => (
          <Link to={tool.link} key={tool.id} className="group transition-transform hover:scale-[1.02]">
            <Card className="h-full overflow-hidden border-2 border-transparent transition-all duration-300 hover:shadow-lg hover:border-primary/20 dark:hover:border-primary/30">
              <div className={`h-2 w-full bg-gradient-to-r ${tool.color}`} />
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-lg flex items-center gap-2">
                      {tool.title}
                    </CardTitle>
                    <CardDescription className="mt-1">
                      {tool.description}
                    </CardDescription>
                  </div>
                  <div className="p-2 rounded-xl bg-muted/40 dark:bg-slate-800/60">
                    {tool.icon}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className={`mt-2 w-full group-hover:bg-gradient-to-r group-hover:from-${tool.color.split('-')[1]}-500 group-hover:to-${tool.color.split('-')[3]}-500 group-hover:text-white transition-all duration-300 group-hover:border-transparent group-hover:shadow-md dark:group-hover:shadow-primary/20 group-hover:shadow-primary/10`}
                >
                  <span className="mr-2">Open Tool</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
      
      <div className="mt-16 p-6 rounded-xl border bg-gradient-to-r from-blue-100/40 to-purple-100/40 dark:from-blue-900/20 dark:to-purple-900/20 text-center flex flex-col items-center gap-4">
        <h2 className="text-2xl font-bold">Need more tools for your financial journey?</h2>
        <p className="text-muted-foreground max-w-xl">
          Our extensive suite of financial tools is designed to help you make informed decisions at every stage of your financial journey.
        </p>
        <Button size="lg" className="mt-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white">
          Explore All Tools
        </Button>
      </div>
    </div>
  );
};

export default Index;
