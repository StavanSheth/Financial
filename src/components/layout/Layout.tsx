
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

  useEffect(() => {
    // Default to dark mode unless explicitly set to light
    const storedTheme = localStorage.getItem("theme");
    if (storedTheme === "light") {
      setIsDarkMode(false);
      document.documentElement.classList.remove("dark");
    } else {
      setIsDarkMode(true);
      document.documentElement.classList.add("dark");
      if (!storedTheme) {
        localStorage.setItem("theme", "dark");
      }
    }

    const handleStorage = (e: StorageEvent) => {
      if (e.key === "theme") {
        const isDark = e.newValue !== "light";
        setIsDarkMode(isDark);
        if (isDark) {
          document.documentElement.classList.add("dark");
        } else {
          document.documentElement.classList.remove("dark");
        }
      }
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  const toggleDarkMode = () => {
    const nextDark = !isDarkMode;
    setIsDarkMode(nextDark);
    if (nextDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
    // Dispatch custom event for same-window listeners
    window.dispatchEvent(new Event("theme-change"));
  };

  return (
    <div className={cn(
      "min-h-screen flex flex-col transition-colors duration-300", 
      isDarkMode ? "dark" : "",
      isDarkMode 
        ? "bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900/90" 
        : "bg-gradient-to-br from-blue-50 via-slate-50 to-blue-50/50"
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
          "flex-1 overflow-y-auto p-2 sm:p-4 transition-all duration-300 ease-in-out w-full",
          sidebarCollapsed ? "md:ml-16" : "md:ml-64",
          isDarkMode 
            ? "bg-gradient-to-br from-transparent via-slate-800/50 to-slate-700/20" 
            : "bg-gradient-to-br from-transparent via-blue-50/30 to-slate-100/20"
        )}>
          {children || <Outlet />}
        </main>
      </div>
    </div>
  );
};

export default Layout;
