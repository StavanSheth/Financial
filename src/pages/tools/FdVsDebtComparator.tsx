
import React from "react";
import FdVsDebtComparison from "@/components/comparisons/FdVsDebtComparison";
import { useFinancialSettings } from "@/context/FinancialSettingsContext";

export default function FdVsDebtComparator() {
  const { settings } = useFinancialSettings();
  
  return (
    <div className="container mx-auto py-6">
      <FdVsDebtComparison currency={settings.currency} />
    </div>
  );
}
