
import React from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";
import { useFinancialSettings } from "@/context/FinancialSettingsContext";
import { formatCurrency } from "@/utils/currencyUtils";
import { useIsMobile } from "@/hooks/use-mobile";

interface AssetAllocationChartProps {
  data: {
    name: string;
    value: number;
    amount: number;
    color: string;
    risk: number;
    return: number;
  }[];
}

export const AssetAllocationChart: React.FC<AssetAllocationChartProps> = ({ data }) => {
  const { settings } = useFinancialSettings();
  const isMobile = useIsMobile();
  
  const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent, index }) => {
    const RADIAN = Math.PI / 180;
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);
    
    // Only display labels on larger screens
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
          label={renderCustomizedLabel}
          outerRadius={isMobile ? 70 : 120}
          innerRadius={isMobile ? 35 : 50}
          fill="#8884d8"
          dataKey="value"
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
          wrapperStyle={isMobile ? { fontSize: "10px", marginTop: "10px" } : { fontSize: "12px", right: 0 }}
        />
      </PieChart>
    </ResponsiveContainer>
  );
};
