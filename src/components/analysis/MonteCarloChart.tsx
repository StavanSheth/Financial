import React, { useMemo, useRef } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from "recharts";
import { Button } from "@/components/ui/button";
import { Download, Copy } from "lucide-react";
import { toast } from "sonner";
import { useFinancialSettings } from "@/context/FinancialSettingsContext";
import { formatCurrency } from "@/utils/currencyUtils";

interface MonteCarloChartProps {
  initialAmount: number;
  monthlyContribution: number;
  years: number;
  targetAmount: number;
  meanReturn: number;
  stdDev: number;
}

export const MonteCarloChart: React.FC<MonteCarloChartProps> = ({
  initialAmount,
  monthlyContribution,
  years,
  targetAmount,
  meanReturn,
  stdDev,
}) => {
  const chartRef = useRef<HTMLDivElement>(null);
  const simulationCount = 50; // Number of simulations to run
  
  const { settings } = useFinancialSettings();

  const simulationData = useMemo(() => {
    // Generate Monte Carlo simulation data
    const data: any[] = [];
    
    // For each year in the projection
    for (let year = 0; year <= years; year++) {
      const yearData: any = { year };
      
      // For the first year, all simulations start at the same point
      if (year === 0) {
        yearData.median = initialAmount;
        for (let i = 1; i <= simulationCount; i++) {
          yearData[`sim${i}`] = initialAmount;
        }
      } else {
        // For subsequent years, calculate different growth paths
        const simulations = [];
        for (let i = 1; i <= simulationCount; i++) {
          // Get previous year's value for this simulation
          const prevValue = data[year - 1][`sim${i}`];
          
          // Generate random return based on normal distribution
          // Using mean and standard deviation for this risk profile
          const annualReturn = (meanReturn / 100) + 
            (stdDev / 100) * ((Math.random() + Math.random() + Math.random() + Math.random() + Math.random() + Math.random() - 3) / 3);
          
          // Add annual contributions (monthly * 12)
          const annualContribution = monthlyContribution * 12;
          
          // Calculate new value with compound growth plus new contributions
          const newValue = prevValue * (1 + annualReturn) + annualContribution;
          yearData[`sim${i}`] = Math.max(0, newValue); // Prevent negative values
          
          simulations.push(yearData[`sim${i}`]);
        }
        
        // Calculate median value for this year (50th percentile)
        simulations.sort((a, b) => a - b);
        yearData.median = simulations[Math.floor(simulations.length / 2)];
        
        // Also calculate 10th and 90th percentiles for showing range
        yearData.p10 = simulations[Math.floor(simulations.length * 0.1)];
        yearData.p90 = simulations[Math.floor(simulations.length * 0.9)];
      }
      
      data.push(yearData);
    }
    
    return data;
  }, [initialAmount, monthlyContribution, years, meanReturn, stdDev]);

  // Calculate success probability
  const successProbability = useMemo(() => {
    if (!simulationData || simulationData.length === 0) return 0;
    
    // Get the final year's data
    const finalYearData = simulationData[simulationData.length - 1];
    
    // Count how many simulations exceeded the target amount
    let successCount = 0;
    for (let i = 1; i <= simulationCount; i++) {
      if (finalYearData[`sim${i}`] >= targetAmount) {
        successCount++;
      }
    }
    
    // Return as percentage
    return (successCount / simulationCount) * 100;
  }, [simulationData, targetAmount, simulationCount]);

  // Custom tooltip that shows only the key metrics
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      // Get simulation data for this year
      const median = payload.find((p: any) => p.dataKey === 'median');
      const p10 = payload.find((p: any) => p.dataKey === 'p10');
      const p90 = payload.find((p: any) => p.dataKey === 'p90');
      
      return (
        <div className="bg-card p-3 border shadow-sm rounded-md max-w-xs z-50">
          <p className="font-medium mb-1">Year {label}</p>
          {median && <p className="text-sm">Median: {formatCurrency(Math.round(median.value), settings.currency)}</p>}
          {p10 && <p className="text-xs text-muted-foreground">Lower Range: {formatCurrency(Math.round(p10.value), settings.currency)}</p>}
          {p90 && <p className="text-xs text-muted-foreground">Upper Range: {formatCurrency(Math.round(p90.value), settings.currency)}</p>}
        </div>
      );
    }
    return null;
  };

  // Safely format numbers with toLocaleString
  const formatNumber = (value: any): string => {
    if (value === undefined || value === null) return '0';
    if (typeof value === 'number') {
      return value.toLocaleString();
    }
    return '0';
  };

  // Format y-axis ticks to show in thousands/millions with INR
  const formatYAxis = (value: number) => {
    return formatCurrency(value, settings.currency, { notation: 'compact', maximumFractionDigits: 1 });
  };

  // download/copy functions: update all $ to INR display
  const downloadChartData = () => {
    let csvContent = "Year,Median,10th Percentile,90th Percentile\n";
    simulationData.forEach(data => {
      csvContent += `${data.year},${Math.round(data.median)},${Math.round(data.p10)},${Math.round(data.p90)}\n`;
    });
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', 'monte_carlo_simulation.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    toast.success("Downloaded Monte Carlo simulation data");
  };

  const copyChartData = () => {
    let textContent = "Monte Carlo Simulation Results\n\n";
    textContent += `Initial Amount: ${formatCurrency(initialAmount, settings.currency)}\n`;
    textContent += `Monthly Contribution: ${formatCurrency(monthlyContribution, settings.currency)}\n`;
    textContent += `Years: ${years}\n`;
    textContent += `Target Amount: ${formatCurrency(targetAmount, settings.currency)}\n`;
    textContent += `Expected Return: ${meanReturn}%\n`;
    textContent += `Standard Deviation: ${stdDev}%\n\n`;
    textContent += `Success Probability: ${successProbability.toFixed(1)}%\n\n`;
    
    textContent += "Year-by-Year Projection:\n";
    textContent += "Year | Median | Lower Range | Upper Range\n";
    textContent += "------|--------|------------|------------\n";
    
    simulationData.forEach(data => {
      textContent += `${data.year} | ${formatCurrency(Math.round(data.median), settings.currency)} | ${formatCurrency(Math.round(data.p10), settings.currency)} | ${formatCurrency(Math.round(data.p90), settings.currency)}\n`;
    });
    
    navigator.clipboard.writeText(textContent)
      .then(() => toast.success("Copied Monte Carlo simulation data to clipboard"))
      .catch(() => toast.error("Failed to copy data"));
  };

  return (
    <div className="space-y-6" ref={chartRef}>
      <div className="bg-muted/30 p-4 rounded-lg flex justify-between items-center">
        <div>
          <h3 className="text-sm font-medium">Success Probability</h3>
          <p className="text-lg font-bold">
            {successProbability.toFixed(1)}%
          </p>
        </div>
        <div className="text-right">
          <h3 className="text-sm font-medium">Target Amount</h3>
          <p className="text-lg font-bold">{formatCurrency(targetAmount, settings.currency)}</p>
        </div>
      </div>
      
      <div className="h-[400px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={simulationData}
            margin={{ top: 20, right: 30, left: 20, bottom: 10 }}
          >
            <CartesianGrid strokeDasharray="3 3" opacity={0.4} />
            <XAxis 
              dataKey="year" 
              label={{ 
                value: "Years", 
                position: "bottom", 
                offset: -5,
                fill: "hsl(var(--foreground))"
              }}
            />
            <YAxis 
              tickFormatter={formatYAxis}
              label={{ 
                value: "Portfolio Value", 
                angle: -90, 
                position: "insideLeft",
                fill: "hsl(var(--foreground))" 
              }}
            />
            <Tooltip content={<CustomTooltip />} wrapperStyle={{ zIndex: 50 }} />
            
            {/* Draw simulation lines with low opacity */}
            {Array.from({ length: simulationCount }, (_, i) => i + 1).map(i => (
              <Line 
                key={`sim${i}`}
                type="monotone" 
                dataKey={`sim${i}`} 
                stroke="hsl(var(--primary))" 
                dot={false}
                strokeWidth={1}
                strokeOpacity={0.1}
                activeDot={false}
              />
            ))}
            
            {/* Draw 10th and 90th percentile lines */}
            <Line 
              type="monotone" 
              dataKey="p10" 
              name="10th Percentile"
              stroke="hsl(var(--primary))" 
              strokeDasharray="5 5"
              strokeWidth={2}
              dot={false}
              strokeOpacity={0.6}
            />
            
            <Line 
              type="monotone" 
              dataKey="p90" 
              name="90th Percentile"
              stroke="hsl(var(--primary))" 
              strokeDasharray="5 5"
              strokeWidth={2}
              dot={false}
              strokeOpacity={0.6}
            />
            
            {/* Draw median line with full opacity */}
            <Line 
              type="monotone" 
              dataKey="median" 
              name="Median Outcome"
              stroke="hsl(var(--primary))" 
              strokeWidth={3}
              dot={false}
            />
            
            {/* Add reference line for FIRE target */}
            <ReferenceLine 
              y={targetAmount} 
              stroke="hsl(var(--destructive))" 
              strokeDasharray="3 3" 
              label={{ 
                value: "FIRE Target", 
                position: "right", 
                fill: "hsl(var(--destructive))"
              }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="flex justify-end space-x-2">
        <Button
          variant="outline" 
          size="sm" 
          onClick={copyChartData}
          className="flex items-center gap-1"
        >
          <Copy className="h-4 w-4" />
          Copy Data
        </Button>
        <Button
          variant="outline" 
          size="sm" 
          onClick={downloadChartData}
          className="flex items-center gap-1"
        >
          <Download className="h-4 w-4" />
          Download CSV
        </Button>
      </div>
    </div>
  );
};
