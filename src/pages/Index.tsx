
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
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold tracking-tight mb-3 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400">
          Financial Tools Dashboard
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          All the tools you need to plan, track, and achieve your financial goals in one place
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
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
                  className="mt-2 w-full group-hover:bg-gradient-to-r group-hover:text-white transition-all duration-300 group-hover:border-transparent group-hover:shadow-md dark:group-hover:shadow-primary/20 group-hover:shadow-primary/10"
                  style={{
                    backgroundImage: `linear-gradient(to right, transparent, transparent)`,
                    backgroundPosition: 'left',
                    backgroundSize: '0% 100%',
                    backgroundRepeat: 'no-repeat',
                    '--hover-bg': `linear-gradient(to right, ${tool.color.replace('from-', '').replace('to-', '')})`,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundImage = `linear-gradient(to right, var(--${tool.color.split('-')[1]}-500), var(--${tool.color.split('-')[3]}-500))`;
                    e.currentTarget.style.backgroundSize = '100% 100%';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundImage = 'linear-gradient(to right, transparent, transparent)';
                    e.currentTarget.style.backgroundSize = '0% 100%';
                  }}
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
