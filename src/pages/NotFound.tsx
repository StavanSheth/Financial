
import React from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="text-center space-y-4 sm:space-y-6 max-w-md">
        <h1 className="text-5xl sm:text-6xl font-bold text-primary">404</h1>
        <h2 className="text-2xl sm:text-3xl font-semibold">Page Not Found</h2>
        <p className="text-sm sm:text-base text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Button asChild className="mt-4">
          <Link to="/dashboard">Return to Dashboard</Link>
        </Button>
      </div>
    </div>
  );
};

export default NotFound;
