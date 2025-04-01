
import React from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from "recharts";

export const MonteCarloChart: React.FC = () => {
  // Generate sample Monte Carlo data
  // In a real implementation, this would use actual statistical modeling
  const generateMonteCarloData = () => {
    const simulationCount = 50; // Number of simulation lines
    const years = 20; // Number of years to simulate
    const targetAmount = 1250000; // FIRE target amount
    const startingAmount = 375000; // Starting amount
    
    let data: any[] = [];
    
    // Generate data for each year
    for (let year = 0; year <= years; year++) {
      const yearData: any = { year };
      
      // For the first year, all simulations start at the same point
      if (year === 0) {
        yearData.median = startingAmount;
        for (let i = 1; i <= simulationCount; i++) {
          yearData[`sim${i}`] = startingAmount;
        }
      } else {
        // For subsequent years, calculate random growth
        const simulations = [];
        for (let i = 1; i <= simulationCount; i++) {
          // Get previous year's value for this simulation
          const prevValue = data[year - 1][`sim${i}`];
          
          // Generate random return between -10% and 25%
          const annualReturn = (Math.random() * 0.35) - 0.1;
          
          // Add annual savings (assuming $30,000/year)
          const annualSavings = 30000;
          
          // Calculate new value with compound growth plus new savings
          const newValue = prevValue * (1 + annualReturn) + annualSavings;
          yearData[`sim${i}`] = Math.max(0, newValue); // Prevent negative values
          
          simulations.push(yearData[`sim${i}`]);
        }
        
        // Calculate median for this year
        simulations.sort((a, b) => a - b);
        yearData.median = simulations[Math.floor(simulations.length / 2)];
      }
      
      data.push(yearData);
    }
    
    return data;
  };

  const monteCarloData = generateMonteCarloData();
  
  // Create a custom tooltip that shows information only for median line
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      // Filter to only show the median value
      const medianData = payload.find(p => p.dataKey === 'median');
      
      if (medianData) {
        return (
          <div className="bg-card p-3 border shadow-sm rounded-md">
            <p className="font-medium">{`Year: ${label}`}</p>
            <p className="text-primary">{`Median: $${Math.round(medianData.value).toLocaleString()}`}</p>
          </div>
        );
      }
    }
    return null;
  };

  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart
        data={monteCarloData}
        margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
      >
        <CartesianGrid strokeDasharray="3 3" opacity={0.4} />
        <XAxis 
          dataKey="year" 
          label={{ value: "Years", position: "insideBottomRight", offset: -10 }}
        />
        <YAxis
          tickFormatter={(value) => `$${value/1000}k`}
          label={{ value: "Portfolio Value ($)", angle: -90, position: "insideLeft" }}
        />
        <Tooltip content={<CustomTooltip />} />
        
        {/* Draw simulation lines with low opacity */}
        {Array.from({ length: 50 }, (_, i) => i + 1).map(i => (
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
          y={1250000} 
          stroke="hsl(var(--destructive))" 
          strokeDasharray="3 3" 
          label={{ value: "FIRE Target", position: "right", fill: "hsl(var(--destructive))" }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
};
