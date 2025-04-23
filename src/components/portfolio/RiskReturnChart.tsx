import React from "react";
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, Label, ResponsiveContainer, ZAxis } from "recharts";
import { useFinancialSettings } from "@/context/FinancialSettingsContext";
import { formatCurrency } from "@/utils/currencyUtils";

interface RiskReturnChartProps {
  data: {
    name: string;
    value: number;
    amount: number;
    color: string;
    risk: number;
    return: number;
  }[];
}

export const RiskReturnChart: React.FC<RiskReturnChartProps> = ({ data }) => {
  const { settings } = useFinancialSettings();
  
  const formattedData = data.map(item => ({
    name: item.name,
    risk: item.risk,
    return: item.return,
    size: item.amount,
    color: item.color
  }));

  return (
    <ResponsiveContainer width="100%" height="100%">
      <ScatterChart
        margin={{ top: 20, right: 20, bottom: 20, left: 20 }}
      >
        <CartesianGrid strokeDasharray="3 3" opacity={0.4} />
        <XAxis 
          type="number" 
          dataKey="risk" 
          name="Risk" 
          domain={[0, 10]} 
          label={{ value: "Risk (Volatility)", position: "bottom", offset: 0, fill: "hsl(var(--foreground))" }}
        />
        <YAxis 
          type="number" 
          dataKey="return" 
          name="Return" 
          domain={[0, 12]}
          label={{ value: "Expected Return (%)", angle: -90, position: "insideLeft", fill: "hsl(var(--foreground))" }}
        />
        <ZAxis 
          type="number" 
          dataKey="size" 
          range={[50, 500]} 
          name="Portfolio Size" 
        />
        <Tooltip 
          cursor={{ strokeDasharray: '3 3' }}
          formatter={(value: number, name: string, props: any) => {
            if (name === "Portfolio Size") {
              return [formatCurrency(Number(value), settings.currency), "Amount"];
            }
            return [name === "Risk" ? `${value} (volatility)` : `${value}%`, name];
          }}
          labelFormatter={(value) => null}
          contentStyle={{
            backgroundColor: "hsl(var(--card))",
            borderColor: "hsl(var(--border))",
            borderRadius: "var(--radius)",
          }}
          itemStyle={{ textTransform: 'capitalize' }}
          wrapperStyle={{ paddingLeft: 20 }}
        />
        {formattedData.map((entry, index) => (
          <Scatter 
            key={`scatter-${index}`} 
            name={entry.name} 
            data={[entry]} 
            fill={entry.color} 
            shape="circle"
          />
        ))}
      </ScatterChart>
    </ResponsiveContainer>
  );
};
