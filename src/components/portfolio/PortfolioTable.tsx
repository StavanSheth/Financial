
import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatCurrency } from "@/utils/currencyUtils";

interface PortfolioTableProps {
  data: {
    name: string;
    value: number;
    amount: number;
    color: string;
    risk: number;
    return: number;
  }[];
}

export const PortfolioTable: React.FC<PortfolioTableProps> = ({ data }) => {
  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Asset Class</TableHead>
            <TableHead>Allocation</TableHead>
            <TableHead>Amount</TableHead>
            <TableHead>Exp. Return</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((item) => (
            <TableRow key={item.name}>
              <TableCell className="font-medium">
                <div className="flex items-center">
                  <div 
                    className="w-3 h-3 rounded-full mr-2"
                    style={{ backgroundColor: item.color }}
                  ></div>
                  {item.name}
                </div>
              </TableCell>
              <TableCell>{item.value}%</TableCell>
              <TableCell>{formatCurrency(item.amount, "INR")}</TableCell>
              <TableCell>{item.return}%</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};
