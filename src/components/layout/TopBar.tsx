
import React from "react";
import { Button } from "@/components/ui/button";
import { Menu, Sun, Moon, User, LogOut } from "lucide-react";
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

interface TopBarProps {
  sidebarOpen: boolean;
  toggleSidebar: () => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

const TopBar: React.FC<TopBarProps> = ({
  sidebarOpen,
  toggleSidebar,
  isDarkMode,
  toggleDarkMode
}) => {
  return (
    <header className={cn(
      "sticky top-0 z-50 backdrop-blur-sm border-b h-16 flex items-center justify-between px-2 sm:px-4 shadow-sm transition-colors duration-300",
      isDarkMode
        ? "bg-gradient-to-r from-slate-900 via-slate-900/95 to-slate-800/90 border-slate-700/50"
        : "bg-gradient-to-r from-white/90 via-blue-50/80 to-white/90 border-slate-200/50"
    )}>
      <div className="flex items-center">
        <Button 
          variant="ghost" 
          size="icon" 
          className="mr-4 text-foreground hover:bg-primary/10"
          onClick={toggleSidebar}
          aria-label="Toggle Sidebar"
        >
          <Menu className="h-5 w-5" />
        </Button>
        <Link to="/" className={cn(
          "text-base sm:text-xl font-bold tracking-tight bg-clip-text text-transparent transition-colors duration-300",
          isDarkMode
            ? "bg-gradient-to-r from-blue-400 to-purple-400"
            : "bg-gradient-to-r from-blue-600 to-purple-600"
        )}>
          {window.innerWidth < 500 ? "FIRE App" : "Stavan Finance"}
        </Link>
      </div>

      {/* 3-Section Switcher Tabs */}
      <nav className="hidden lg:flex items-center gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 shadow-inner">
        <Link
          to="/"
          className="flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm border border-slate-200/80 dark:border-slate-700 transition-all"
        >
          <span>📊</span>
          <span>Section 1: Wealth & FIRE</span>
        </Link>
        <a
          href="/finrobot"
          className="flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-white/60 dark:hover:bg-slate-700/50 transition-all"
        >
          <span>🔬</span>
          <span>Section 2: FinRobot Pro</span>
        </a>
        <a
          href="/roast-room"
          className="flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-amber-600 dark:hover:text-amber-400 hover:bg-white/60 dark:hover:bg-slate-700/50 transition-all"
        >
          <span>🏛️</span>
          <span>Section 3: Roast Room</span>
        </a>
      </nav>

      <div className="flex items-center space-x-2">
        <Button 
          variant="ghost" 
          size="icon"
          onClick={toggleDarkMode}
          aria-label={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
          className={cn(
            "text-foreground transition-colors duration-300 hover:bg-primary/10",
            isDarkMode ? "hover:bg-slate-800" : "hover:bg-slate-100"
          )}
        >
          {isDarkMode ? (
            <Sun className="h-5 w-5 text-yellow-400" />
          ) : (
            <Moon className="h-5 w-5 text-slate-700" />
          )}
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="rounded-full text-foreground hover:bg-primary/10">
              <User className="h-5 w-5" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className={isDarkMode ? "bg-slate-800 border-slate-700" : "bg-white"}>
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <User className="mr-2 h-4 w-4" />
              <span>Profile</span>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <LogOut className="mr-2 h-4 w-4" />
              <span>Log out</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
};

export default TopBar;
