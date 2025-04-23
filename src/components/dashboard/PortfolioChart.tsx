
import React from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";
import { useFinancialSettings } from "@/context/FinancialSettingsContext";
import { formatCurrency } from "@/utils/currencyUtils";
import { useIsMobile } from "@/hooks/use-mobile";

// Sample data - would come from user's actual portfolio in a real app
const data = [
  { name: "US Stocks", value: 50, amount: 50 * 83.5, color: "#0088FE" },
  { name: "International Stocks", value: 20, amount: 20 * 83.5, color: "#00C49F" },
  { name: "Bonds", value: 15, amount: 15 * 83.5, color: "#FFBB28" },
  { name: "Real Estate", value: 10, amount: 10 * 83.5, color: "#FF8042" },
  { name: "Alternative", value: 5, amount: 5 * 83.5, color: "#8884d8" },
];

export const PortfolioChart: React.FC = () => {
  const { settings } = useFinancialSettings();
  const isMobile = useIsMobile();
  
  const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent, index }) => {
    const RADIAN = Math.PI / 180;
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);
    
    // Only show labels on larger screens to avoid clutter on mobile
    if (isMobile) return null;
    
    return (
      <text 
        x={x} 
        y={y} 
        fill="white" 
        textAnchor={x > cx ? 'start' : 'end'} 
        dominantBaseline="central"
        fontSize={12}
      >
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          labelLine={false}
          outerRadius={isMobile ? 70 : 120}
          innerRadius={isMobile ? 40 : 60}
          dataKey="value"
          label={renderCustomLabel}
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip 
          formatter={(value, name, props) => [
            `${value}% (${formatCurrency(props.payload.amount, settings.currency)})`, 
            name
          ]}
          contentStyle={{
            backgroundColor: "hsl(var(--card))",
            borderColor: "hsl(var(--border))",
            borderRadius: "var(--radius)",
            padding: "8px 12px",
            fontSize: isMobile ? "12px" : "14px"
          }}
        />
        <Legend 
          layout={isMobile ? "horizontal" : "vertical"} 
          verticalAlign={isMobile ? "bottom" : "middle"} 
          align={isMobile ? "center" : "right"}
          iconSize={isMobile ? 8 : 10}
          wrapperStyle={isMobile ? { fontSize: "10px" } : { fontSize: "12px", right: 0 }}
        />
      </PieChart>
    </ResponsiveContainer>
  );
};
