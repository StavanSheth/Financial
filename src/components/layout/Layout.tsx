
import React, { ReactNode, useState, useEffect } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import TopBar from "./TopBar";
import { cn } from "@/lib/utils";
import { useIsMobile } from "@/hooks/use-mobile";

interface LayoutProps {
  children?: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const isMobile = useIsMobile();

  // Set sidebar collapsed by default on mobile
  useEffect(() => {
    if (isMobile) {
      setSidebarCollapsed(true);
    }
  }, [isMobile]);

  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle("dark");
  };

  return (
    <div className={cn(
      "min-h-screen flex flex-col", 
      isDarkMode ? "dark" : "",
      "bg-gradient-to-br from-background via-background/90 to-muted/40 dark:from-background dark:via-background/95 dark:to-background/90"
    )}>
      <TopBar 
        sidebarOpen={!sidebarCollapsed} 
        toggleSidebar={toggleSidebar}
        isDarkMode={isDarkMode}
        toggleDarkMode={toggleDarkMode}
      />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar collapsed={sidebarCollapsed} setCollapsed={setSidebarCollapsed} />
        <main className={cn(
          "flex-1 overflow-y-auto p-4 transition-all duration-300 ease-in-out bg-gradient-to-br from-transparent via-muted/5 to-muted/10 dark:from-transparent dark:via-muted/5 dark:to-muted/10",
          sidebarCollapsed ? "md:ml-16" : "md:ml-64"
        )}>
          {children || <Outlet />}
        </main>
      </div>
    </div>
  );
};

export default Layout;

