
import React from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from "recharts";
import { formatCurrency } from "@/utils/currencyUtils";

// Sample data - would come from user's actual data in a real app
const data = [
  { month: "Jan 2023", assets: 350000, liabilities: 35000, netWorth: 315000 },
  { month: "Feb 2023", assets: 355000, liabilities: 34000, netWorth: 321000 },
  { month: "Mar 2023", assets: 360000, liabilities: 33000, netWorth: 327000 },
  { month: "Apr 2023", assets: 365000, liabilities: 32000, netWorth: 333000 },
  { month: "May 2023", assets: 370000, liabilities: 31000, netWorth: 339000 },
  { month: "Jun 2023", assets: 375000, liabilities: 30000, netWorth: 345000 },
  { month: "Jul 2023", assets: 380000, liabilities: 29000, netWorth: 351000 },
  { month: "Aug 2023", assets: 385000, liabilities: 28000, netWorth: 357000 },
  { month: "Sep 2023", assets: 390000, liabilities: 27000, netWorth: 363000 },
  { month: "Oct 2023", assets: 400000, liabilities: 26000, netWorth: 374000 },
  { month: "Nov 2023", assets: 410000, liabilities: 25500, netWorth: 384500 },
  { month: "Dec 2023", assets: 425000, liabilities: 25000, netWorth: 400000 },
];

interface NetWorthChartProps {
  currency: string;
}

export const NetWorthChart: React.FC<NetWorthChartProps> = ({ currency }) => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart
        data={data}
        margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
      >
        <CartesianGrid strokeDasharray="3 3" opacity={0.4} />
        <XAxis dataKey="month" />
        <YAxis tickFormatter={(value) => formatCurrency(value, currency, { notation: 'compact' })} />
        <Tooltip 
          formatter={(value: number) => [formatCurrency(value, currency), undefined]}
          contentStyle={{
            backgroundColor: "hsl(var(--card))",
            borderColor: "hsl(var(--border))",
            borderRadius: "var(--radius)",
          }}
        />
        <Area 
          type="monotone" 
          dataKey="assets" 
          stackId="1"
          stroke="#0088FE" 
          fill="#0088FE"
          fillOpacity={0.6} 
          name="Assets"
        />
        <Area 
          type="monotone" 
          dataKey="liabilities" 
          stackId="2" 
          stroke="#FF8042" 
          fill="#FF8042" 
          fillOpacity={0.6}
          name="Liabilities"
        />
        <Line 
          type="monotone" 
          dataKey="netWorth" 
          stroke="#00C49F" 
          strokeWidth={3}
          name="Net Worth"
          dot={{ r: 3 }}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
};
