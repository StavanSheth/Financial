
import React from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

interface AssetType {
  name: string;
  value: number;
  amount: number;
  color: string;
  risk: number;
  return: number;
}

interface AddInvestmentDialogProps {
  onAddInvestment: (investment: AssetType) => void;
}

export const AddInvestmentDialog: React.FC<AddInvestmentDialogProps> = ({ onAddInvestment }) => {
  const [name, setName] = React.useState("");
  const [amount, setAmount] = React.useState("");
  const [type, setType] = React.useState("");
  const { toast } = useToast();

  // Predefined colors for asset types
  const assetColors: Record<string, string> = {
    "US Stocks": "#0088FE",
    "International Stocks": "#00C49F",
    "Bonds": "#FFBB28",
    "Real Estate": "#FF8042",
    "Alternative": "#8884d8",
    "Cash": "#82ca9d",
    "Commodities": "#ffc658",
    "Crypto": "#ff8042"
  };

  // Risk and return profiles for asset types
  const assetProfiles: Record<string, { risk: number; return: number }> = {
    "US Stocks": { risk: 7, return: 9 },
    "International Stocks": { risk: 8, return: 8 },
    "Bonds": { risk: 3, return: 4 },
    "Real Estate": { risk: 6, return: 7 },
    "Alternative": { risk: 9, return: 10 },
    "Cash": { risk: 1, return: 2 },
    "Commodities": { risk: 7, return: 6 },
    "Crypto": { risk: 10, return: 12 }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name || !amount || !type) {
      toast({
        title: "Missing information",
        description: "Please fill in all fields",
        variant: "destructive"
      });
      return;
    }

    const amountValue = parseFloat(amount);
    if (isNaN(amountValue) || amountValue <= 0) {
      toast({
        title: "Invalid amount",
        description: "Please enter a valid positive number",
        variant: "destructive"
      });
      return;
    }

    const newInvestment: AssetType = {
      name: type,
      amount: amountValue,
      value: 0, // Will be calculated in parent component
      color: assetColors[type] || "#" + Math.floor(Math.random()*16777215).toString(16),
      risk: assetProfiles[type]?.risk || 5,
      return: assetProfiles[type]?.return || 5
    };

    onAddInvestment(newInvestment);
    
    // Reset form
    setName("");
    setAmount("");
    setType("");
    
    toast({
      title: "Investment added",
      description: `Added ${type} investment of $${amountValue.toLocaleString()}`
    });
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add Investment
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add New Investment</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="assetType">Asset Type</Label>
            <Select value={type} onValueChange={setType}>
              <SelectTrigger id="assetType">
                <SelectValue placeholder="Select investment type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="US Stocks">US Stocks</SelectItem>
                <SelectItem value="International Stocks">International Stocks</SelectItem>
                <SelectItem value="Bonds">Bonds</SelectItem>
                <SelectItem value="Real Estate">Real Estate</SelectItem>
                <SelectItem value="Alternative">Alternative</SelectItem>
                <SelectItem value="Cash">Cash</SelectItem>
                <SelectItem value="Commodities">Commodities</SelectItem>
                <SelectItem value="Crypto">Crypto</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="amount">Investment Amount ($)</Label>
            <Input 
              id="amount" 
              type="number" 
              min="0"
              value={amount} 
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Enter amount" 
            />
          </div>
          
          <DialogFooter>
            <Button type="submit">Add Investment</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
