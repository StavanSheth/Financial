
import React from "react";
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ZAxis, LabelList, Label } from "recharts";

export const SharpeRatioChart: React.FC = () => {
  // Sample portfolio data with different risk/return characteristics
  const data = [
    { name: "100% Bonds", risk: 3.5, return: 3, sharpe: 0.3, size: 100 },
    { name: "20/80 Portfolio", risk: 4.2, return: 3.5, sharpe: 0.5, size: 100 },
    { name: "40/60 Portfolio", risk: 5.5, return: 4.5, sharpe: 0.6, size: 100 },
    { name: "60/40 Portfolio", risk: 6.5, return: 6, sharpe: 0.8, size: 150 },
    { name: "80/20 Portfolio", risk: 8, return: 7.5, sharpe: 0.9, size: 100 },
    { name: "100% Stocks", risk: 9, return: 8, sharpe: 1.0, size: 100 },
    { name: "Your Portfolio", risk: 7, return: 7, sharpe: 0.85, size: 200 }
  ];

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      
      return (
        <div className="bg-card p-3 border shadow-sm rounded-md">
          <p className="font-medium">{data.name}</p>
          <p className="text-sm">{`Risk: ${data.risk}%`}</p>
          <p className="text-sm">{`Return: ${data.return}%`}</p>
          <p className="text-sm">{`Sharpe Ratio: ${data.sharpe.toFixed(2)}`}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <ResponsiveContainer width="100%" height="100%">
      <ScatterChart
        margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
      >
        <CartesianGrid strokeDasharray="3 3" opacity={0.4} />
        <XAxis 
          type="number" 
          dataKey="risk" 
          name="Risk (Volatility)" 
          domain={[0, 12]}
        >
          <Label value="Risk (Volatility %)" position="bottom" offset={0} />
        </XAxis>
        <YAxis 
          type="number" 
          dataKey="return" 
          name="Return" 
          domain={[0, 10]}
        >
          <Label value="Expected Return (%)" angle={-90} position="insideLeft" />
        </YAxis>
        <ZAxis 
          type="number" 
          dataKey="size" 
          range={[50, 300]} 
        />
        <Tooltip content={<CustomTooltip />} />
        
        {data.map((entry, index) => (
          <Scatter 
            key={`scatter-${index}`}
            name={entry.name} 
            data={[entry]} 
            fill={entry.name === "Your Portfolio" ? "hsl(var(--primary))" : "hsl(var(--muted-foreground))"} 
            shape="circle"
          />
        ))}
      </ScatterChart>
    </ResponsiveContainer>
  );
};
