
import React from "react";
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, Label, ResponsiveContainer, ZAxis } from "recharts";
import { useFinancialSettings } from "@/context/FinancialSettingsContext";
import { formatCurrency } from "@/utils/currencyUtils";
import { useIsMobile } from "@/hooks/use-mobile";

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
  const isMobile = useIsMobile();
  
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
        margin={isMobile ? 
          { top: 15, right: 10, bottom: 40, left: 10 } : 
          { top: 20, right: 20, bottom: 20, left: 20 }
        }
      >
        <CartesianGrid strokeDasharray="3 3" opacity={0.4} />
        <XAxis 
          type="number" 
          dataKey="risk" 
          name="Risk" 
          domain={[0, 10]} 
          tickCount={5}
          tick={{ fontSize: isMobile ? 10 : 12 }}
          label={!isMobile ? { 
            value: "Risk (Volatility)", 
            position: "bottom", 
            offset: 0, 
            fill: "hsl(var(--foreground))",
            fontSize: 12 
          } : null}
        />
        <YAxis 
          type="number" 
          dataKey="return" 
          name="Return" 
          domain={[0, 12]}
          tickCount={5}
          tick={{ fontSize: isMobile ? 10 : 12 }}
          label={!isMobile ? { 
            value: "Expected Return (%)", 
            angle: -90, 
            position: "insideLeft", 
            fill: "hsl(var(--foreground))",
            fontSize: 12
          } : null}
        />
        <ZAxis 
          type="number" 
          dataKey="size" 
          range={isMobile ? [30, 250] : [50, 500]} 
          name="Portfolio Size" 
        />
        <Tooltip 
          cursor={{ strokeDasharray: '3 3' }}
          formatter={(value: any, name, props) => {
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
            padding: "6px 10px",
            fontSize: isMobile ? "10px" : "12px"
          }}
          itemStyle={{ textTransform: 'capitalize' }}
          wrapperStyle={{ paddingLeft: isMobile ? 10 : 20 }}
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
