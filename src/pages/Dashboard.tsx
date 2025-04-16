
import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Circle, ArrowUp, ArrowDown, TrendingUp, Calendar, Target, Calculator, LineChart, PiggyBank, CreditCard, Home, FileText, Shield, BarChart, AreaChart, BarChart4, Scale, Landmark } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useFinancialSettings } from "@/context/FinancialSettingsContext";
import { formatCurrency } from "@/utils/currencyUtils";

const Dashboard = () => {
  // Sample data - in a real app, this would come from user's saved data
  const userData = {
    fireNumber: 1250000,
    currentSavings: 375000,
    yearsToFire: 12.5,
    savingsRate: 35,
    passiveIncomeRatio: 30,
    progress: 30
  };

  const { settings } = useFinancialSettings();
  const { currency } = settings;

  const tools = [
    {
      id: "fire-calculator",
      title: "FIRE Calculator",
      description: "Plan your financial independence",
      icon: <Calculator className="h-6 w-6 text-blue-500" />,
      link: "/fire-calculator",
      color: "from-blue-500 to-purple-600"
    },
    {
      id: "financial-planner",
      title: "Financial Planner",
      description: "Budget & expense tracking",
      icon: <LineChart className="h-6 w-6 text-green-500" />,
      link: "/financial-planner",
      color: "from-green-400 to-teal-500"
    },
    {
      id: "financial-organizer",
      title: "Financial Organizer",
      description: "Track loans & investments",
      icon: <FileText className="h-6 w-6 text-indigo-500" />,
      link: "/financial-organizer",
      color: "from-indigo-400 to-blue-600" 
    },
    {
      id: "tax-planner",
      title: "Tax Planner",
      description: "Optimize tax savings",
      icon: <CreditCard className="h-6 w-6 text-amber-500" />,
      link: "/tax-planner",
      color: "from-amber-400 to-orange-500"
    },
    {
      id: "rent-vs-buy",
      title: "Rent vs Buy",
      description: "Home buying analysis",
      icon: <Home className="h-6 w-6 text-rose-500" />,
      link: "/rent-vs-buy",
      color: "from-rose-400 to-pink-600"
    },
    {
      id: "loan-analyzer",
      title: "Loan Analyzer",
      description: "Calculate prepayment benefits",
      icon: <Landmark className="h-6 w-6 text-cyan-500" />,
      link: "/loan-analyzer",
      color: "from-cyan-400 to-blue-500"
    }
  ];

  const investmentTools = [
    {
      id: "equity-fund-selector",
      title: "Equity Funds",
      icon: <BarChart className="h-5 w-5 text-emerald-500" />,
      link: "/equity-fund-selector"
    },
    {
      id: "debt-fund-selector",
      title: "Debt Funds",
      icon: <AreaChart className="h-5 w-5 text-violet-500" />,
      link: "/debt-fund-selector"
    },
    {
      id: "index-fund-selector",
      title: "Index Funds",
      icon: <BarChart4 className="h-5 w-5 text-fuchsia-500" />,
      link: "/index-fund-selector"
    },
    {
      id: "fd-vs-debt",
      title: "FD vs Debt",
      icon: <Scale className="h-5 w-5 text-yellow-500" />,
      link: "/fd-vs-debt"
    }
  ];

  return (
    <div className="container mx-auto space-y-6 py-6 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Financial Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Your journey to financial independence at a glance
          </p>
        </div>
        <div className="mt-4 md:mt-0 space-x-2">
          <Link to="/">
            <Button variant="outline" size="sm" className="h-9">
              All Tools
            </Button>
          </Link>
          <Link to="/unified-dashboard">
            <Button variant="outline" size="sm" className="h-9 bg-gradient-to-r from-blue-100 to-purple-100 hover:from-blue-200 hover:to-purple-200 dark:from-blue-900/20 dark:to-purple-900/20 dark:hover:from-blue-800/30 dark:hover:to-purple-800/30 border-blue-200 dark:border-blue-700">
              Enhanced Dashboard
            </Button>
          </Link>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium flex items-center">
              <Target className="h-4 w-4 mr-2 text-blue-500" />
              FIRE Number
            </CardTitle>
            <CardDescription>Your target retirement amount</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(userData.fireNumber, currency)}</div>
            <Progress 
              value={userData.progress} 
              className="h-2 mt-2" 
            />
            <p className="text-xs text-muted-foreground mt-1">
              {userData.progress}% of goal achieved
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium flex items-center">
              <Circle className="h-4 w-4 mr-2 text-green-500" />
              Current Savings
            </CardTitle>
            <CardDescription>Total savings & investments</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(userData.currentSavings, currency)}</div>
            <div className="flex items-center mt-2 text-green-500">
              <ArrowUp className="h-4 w-4 mr-1" />
              <span className="text-sm">+8.5% from last month</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium flex items-center">
              <Calendar className="h-4 w-4 mr-2 text-blue-500" />
              Years to FIRE
            </CardTitle>
            <CardDescription>Estimated time to independence</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{userData.yearsToFire} years</div>
            <div className="flex items-center mt-2 text-green-500">
              <ArrowDown className="h-4 w-4 mr-1" />
              <span className="text-sm">-0.5 years from projection</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium flex items-center">
              <TrendingUp className="h-4 w-4 mr-2 text-green-500" />
              Savings Rate
            </CardTitle>
            <CardDescription>Monthly income percentage</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{userData.savingsRate}%</div>
            <Progress 
              value={userData.savingsRate} 
              className="h-2 mt-2" 
            />
            <p className="text-xs text-muted-foreground mt-1">
              Target: 40%
            </p>
          </CardContent>
        </Card>
      </div>

      <h2 className="text-xl font-semibold mt-10 mb-4">Financial Tools</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tools.map((tool) => (
          <Link to={tool.link} key={tool.id} className="group transition-transform hover:scale-[1.02]">
            <Card className="h-full overflow-hidden border-2 border-transparent transition-all duration-300 hover:shadow-lg hover:border-primary/20 dark:hover:border-primary/30">
              <div className={`h-1.5 w-full bg-gradient-to-r ${tool.color}`} />
              <CardHeader className="pb-2">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-lg bg-muted/40 dark:bg-slate-800/60">
                    {tool.icon}
                  </div>
                  <div>
                    <CardTitle className="text-base">
                      {tool.title}
                    </CardTitle>
                    <CardDescription className="text-xs">
                      {tool.description}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-0 pb-4">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="mt-2 w-full group-hover:bg-gradient-to-r group-hover:text-white transition-all duration-300 group-hover:border-transparent group-hover:shadow-md"
                  style={{
                    backgroundImage: `linear-gradient(to right, transparent, transparent)`,
                    backgroundPosition: 'left',
                    backgroundSize: '0% 100%',
                    backgroundRepeat: 'no-repeat',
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
                  Open Tool
                </Button>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
      
      <div className="grid grid-cols-1 gap-6 mt-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-medium flex items-center">
              <PiggyBank className="h-5 w-5 mr-2 text-blue-500" />
              Investment Tools
            </CardTitle>
            <CardDescription>Research and compare different investment options</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {investmentTools.map((tool) => (
                <Link to={tool.link} key={tool.id}>
                  <Button variant="outline" className="w-full h-auto py-3 flex flex-col gap-2 hover:bg-muted/50">
                    <span className="flex items-center gap-2">
                      {tool.icon}
                      <span>{tool.title}</span>
                    </span>
                  </Button>
                </Link>
              ))}
            </div>
            
            <div className="grid grid-cols-2 gap-4 mt-4">
              <Link to="/insurance-comparison">
                <Button variant="outline" className="w-full h-auto py-3 flex items-center gap-2 hover:bg-muted/50">
                  <Shield className="h-5 w-5 text-teal-500" />
                  <span>Insurance Comparison</span>
                </Button>
              </Link>
              
              <Link to="/will-generator">
                <Button variant="outline" className="w-full h-auto py-3 flex items-center gap-2 hover:bg-muted/50">
                  <FileText className="h-5 w-5 text-rose-500" />
                  <span>Will Generator</span>
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
