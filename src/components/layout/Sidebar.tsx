
import React, { useEffect } from "react";
import { NavLink } from "react-router-dom";
import { cn } from "@/lib/utils";
import { useIsMobile } from "@/hooks/use-mobile";
import { 
  LayoutDashboard, 
  LineChart, 
  PieChart, 
  Goal, 
  BarChart4, 
  BookOpen, 
  Settings,
  TrendingUp,
  PiggyBank,
  Calculator,
  CreditCard,
  Home as HomeIcon,
  Landmark,
  Shield,
  FileText,
  Scale
} from "lucide-react";

const links = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Unified Dashboard",
    href: "/unified-dashboard",
    icon: TrendingUp,
  },
  {
    title: "FIRE Calculator",
    href: "/fire-calculator",
    icon: PiggyBank,
  },
  {
    title: "Financial Planner",
    href: "/financial-planner",
    icon: LineChart,
  },
  {
    title: "Financial Organizer",
    href: "/financial-organizer",
    icon: FileText,
  },
  {
    title: "Tax Planning",
    href: "/tax-planner",
    icon: CreditCard,
  },
  {
    title: "Rent vs Buy",
    href: "/rent-vs-buy",
    icon: HomeIcon,
  },
  {
    title: "Loan Analyzer",
    href: "/loan-analyzer",
    icon: Landmark,
  },
  {
    title: "Fund Selectors",
    href: "/equity-fund-selector",
    icon: BarChart4,
  },
  {
    title: "FD vs Debt",
    href: "/fd-vs-debt",
    icon: Scale,
  },
  {
    title: "Insurance",
    href: "/insurance-comparison",
    icon: Shield,
  },
  {
    title: "Will Generator",
    href: "/will-generator",
    icon: FileText,
  },
  {
    title: "Portfolio",
    href: "/portfolio",
    icon: PieChart,
  },
  {
    title: "Financial Goals",
    href: "/financial-goals",
    icon: Goal,
  },
  {
    title: "Reports",
    href: "/reports",
    icon: BarChart4,
  },
  {
    title: "Analysis",
    href: "/analysis",
    icon: LineChart,
  },
  {
    title: "Learning",
    href: "/learning",
    icon: BookOpen,
  },
  {
    title: "Settings",
    href: "/settings",
    icon: Settings,
  },
];

const Sidebar = ({ collapsed, setCollapsed }: { collapsed: boolean; setCollapsed: (collapsed: boolean) => void }) => {
  const isMobile = useIsMobile();

  // Close sidebar on mobile when navigating
  useEffect(() => {
    if (isMobile) {
      setCollapsed(true);
    }
  }, [isMobile, setCollapsed]);

  return (
    <aside
      className={cn(
        "h-screen fixed top-0 left-0 z-20 flex flex-col border-r bg-card shadow-lg transition-all duration-300 ease-in-out",
        collapsed ? "w-16" : "w-64",
        isMobile && !collapsed ? "w-full" : ""
      )}
    >
      <div className="flex items-center justify-between px-4 py-2 h-14">
        {!collapsed && (
          <span className="text-lg font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400">Stavan Finance</span>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-2 rounded-md hover:bg-accent"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={cn("transition-transform", collapsed ? "rotate-180" : "")}
          >
            <path d="M15 6l-6 6l6 6" />
          </svg>
        </button>
      </div>

      <nav className="flex-1 py-3 overflow-y-auto">
        <ul className="space-y-1 px-2">
          {links.map((link) => (
            <li key={link.href}>
              <NavLink
                to={link.href}
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2 transition-colors",
                    isActive
                      ? "bg-accent text-accent-foreground font-medium"
                      : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                  )
                }
              >
                <link.icon className={cn("h-5 w-5 flex-shrink-0")} />
                {!collapsed && <span>{link.title}</span>}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Dedicated Sections 2 & 3 */}
        <div className="pt-3 mt-3 border-t border-border px-2 space-y-1">
          {!collapsed && (
            <p className="px-3 pb-1 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Platform Sections</p>
          )}
          <a
            href="/finrobot"
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground hover:bg-blue-500/10 hover:text-blue-500 transition-colors text-sm font-medium"
          >
            <span className="text-base flex-shrink-0">🔬</span>
            {!collapsed && <span>Section 2: FinRobot</span>}
          </a>
          <a
            href="/roast-room"
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground hover:bg-amber-500/10 hover:text-amber-500 transition-colors text-sm font-medium"
          >
            <span className="text-base flex-shrink-0">🏛️</span>
            {!collapsed && <span>Section 3: Roast Room</span>}
          </a>
        </div>
      </nav>
    </aside>
  );
};

export default Sidebar;
