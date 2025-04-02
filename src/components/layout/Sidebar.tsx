
import React from "react";
import { NavLink } from "react-router-dom";
import { 
  Home, 
  Calculator, 
  PieChart, 
  BarChart3, 
  Settings, 
  FileText,
  Lightbulb,
  Target,
  Wallet
} from "lucide-react";
import { cn } from "@/lib/utils";

interface SidebarProps {
  isOpen: boolean;
}

const navItems = [
  {
    name: "Dashboard",
    icon: Home,
    path: "/dashboard"
  },
  {
    name: "FIRE Calculator",
    icon: Calculator,
    path: "/fire-calculator"
  },
  {
    name: "Investment Portfolio",
    icon: PieChart,
    path: "/portfolio"
  },
  {
    name: "Financial Goals",
    icon: Target,
    path: "/financial-goals"
  },
  {
    name: "Other Financial Goals",
    icon: Wallet,
    path: "/other-financial-goals"
  },
  {
    name: "Reports",
    icon: BarChart3,
    path: "/reports"
  },
  {
    name: "Analysis",
    icon: FileText,
    path: "/analysis"
  },
  {
    name: "Learning Hub",
    icon: Lightbulb,
    path: "/learning"
  },
  {
    name: "Settings",
    icon: Settings,
    path: "/settings"
  }
];

const Sidebar: React.FC<SidebarProps> = ({ isOpen }) => {
  return (
    <aside className={cn(
      "fixed left-0 top-16 z-40 h-[calc(100vh-64px)] w-64 bg-sidebar text-sidebar-foreground transform transition-transform duration-300 ease-in-out overflow-y-auto border-r border-sidebar-border",
      isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0 md:w-16"
    )}>
      <div className="py-4">
        <div className="px-4 pb-4 mb-4 border-b border-sidebar-border">
          {isOpen ? (
            <h2 className="text-xl font-bold tracking-tight animate-fade-in">Financial Journey</h2>
          ) : (
            <h2 className="text-center text-xl font-bold">FJ</h2>
          )}
        </div>
        <nav className="space-y-1 px-2">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) => cn(
                "flex items-center px-4 py-3 text-sm rounded-md transition-colors",
                isActive 
                  ? "bg-sidebar-primary text-sidebar-primary-foreground" 
                  : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                !isOpen && "justify-center"
              )}
            >
              <item.icon className={cn("h-5 w-5", isOpen ? "mr-3" : "")} />
              {isOpen && <span>{item.name}</span>}
            </NavLink>
          ))}
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;
