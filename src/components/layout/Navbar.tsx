
import React from "react";
import { NavLink } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDown, LayoutDashboard, Settings, Calculator, PieChart, BarChart, PiggyBank, BookOpen, Target, ChevronRight, LucideIcon } from "lucide-react";
import { useFinancialSettings } from "@/context/FinancialSettingsContext";
import { getCurrencySymbol } from "@/utils/currencyUtils";

interface NavItemProps {
  to: string;
  icon: React.ReactNode;
  label: string;
  isActive?: boolean;
}

const NavItem: React.FC<NavItemProps> = ({ to, icon, label, isActive = false }) => {
  return (
    <NavLink 
      to={to} 
      className={({ isActive }) => 
        `flex items-center rounded-md px-3 py-2 text-sm font-medium transition-colors ${
          isActive 
            ? "bg-primary text-primary-foreground"
            : "hover:bg-muted"
        }`
      }
    >
      <div className="flex items-center">
        <span className="mr-2">{icon}</span>
        {label}
      </div>
    </NavLink>
  );
};

interface ToolsDropdownProps {
  tools: {
    label: string;
    path: string;
    icon: LucideIcon;
  }[];
}

const ToolsDropdown: React.FC<ToolsDropdownProps> = ({ tools }) => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="flex items-center">
          Tools
          <ChevronDown className="ml-1 h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel>Financial Tools</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {tools.map((tool) => (
          <DropdownMenuItem key={tool.path} asChild>
            <NavLink to={tool.path} className="flex items-center cursor-pointer">
              <tool.icon className="mr-2 h-4 w-4" />
              <span>{tool.label}</span>
              <ChevronRight className="ml-auto h-4 w-4" />
            </NavLink>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export const Navbar: React.FC = () => {
  const { settings } = useFinancialSettings();
  const currencySymbol = getCurrencySymbol(settings.currency);
  
  const tools = [
    { label: "Financial Planner", path: "/financial-planner", icon: Calculator },
    { label: "Financial Organizer", path: "/financial-organizer", icon: PieChart },
    { label: "Tax Planner", path: "/tax-planner", icon: BarChart },
    { label: "Rent vs. Buy Calculator", path: "/rent-vs-buy", icon: Target },
    { label: "Loan Analyzer", path: "/loan-analyzer", icon: Calculator },
    { label: `${currencySymbol} FD vs. Debt Comparison`, path: "/fd-vs-debt", icon: PiggyBank },
    { label: "Insurance Comparison", path: "/insurance-comparison", icon: Calculator },
  ];

  return (
    <nav className="bg-card border-b shadow-sm">
      <div className="container mx-auto flex justify-between items-center h-14">
        <div className="flex items-center space-x-4">
          <NavLink to="/" className="text-lg font-semibold">
            Financial Future Journey
          </NavLink>
          
          <div className="hidden md:flex items-center space-x-1">
            <NavItem to="/dashboard" icon={<LayoutDashboard className="h-4 w-4" />} label="Dashboard" />
            <NavItem to="/fire-calculator" icon={<Calculator className="h-4 w-4" />} label="FIRE Calculator" />
            <NavItem to="/portfolio" icon={<PieChart className="h-4 w-4" />} label="Portfolio" />
            <NavItem to="/financial-goals" icon={<Target className="h-4 w-4" />} label="Goals" />
            <NavItem to="/analysis" icon={<BarChart className="h-4 w-4" />} label="Analysis" />
            <NavItem to="/learning" icon={<BookOpen className="h-4 w-4" />} label="Learning" />
            <ToolsDropdown tools={tools} />
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button variant="ghost" size="icon" asChild>
            <NavLink to="/settings">
              <Settings className="h-5 w-5" />
            </NavLink>
          </Button>
        </div>
      </div>
    </nav>
  );
};
