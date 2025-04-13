
import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { FileText, Download, Copy, PlusCircle, MinusCircle, Info, RefreshCw } from "lucide-react";
import { toast } from "sonner";

const WillGenerator = () => {
  const [activeTab, setActiveTab] = useState("personal");
  const [formData, setFormData] = useState({
    fullName: "",
    address: "",
    birthDate: "",
    maritalStatus: "single",
    spouseName: "",
    children: [{ name: "", age: "", share: "" }],
    assets: [{ description: "", value: "", beneficiary: "" }],
    executor: { name: "", relation: "", contact: "" },
    alternateExecutor: { name: "", relation: "", contact: "" },
    specialInstructions: "",
    guardianName: "",
    guardianRelation: "",
    willDate: new Date().toISOString().split('T')[0]
  });
  
  const handleChange = (field: string, value: string) => {
    setFormData({
      ...formData,
      [field]: value
    });
  };
  
  const handleChildChange = (index: number, field: string, value: string) => {
    const updatedChildren = [...formData.children];
    updatedChildren[index] = {
      ...updatedChildren[index],
      [field]: value
    };
    setFormData({
      ...formData,
      children: updatedChildren
    });
  };
  
  const handleAssetChange = (index: number, field: string, value: string) => {
    const updatedAssets = [...formData.assets];
    updatedAssets[index] = {
      ...updatedAssets[index],
      [field]: value
    };
    setFormData({
      ...formData,
      assets: updatedAssets
    });
  };
  
  const handleExecutorChange = (type: 'executor' | 'alternateExecutor', field: string, value: string) => {
    setFormData({
      ...formData,
      [type]: {
        ...formData[type],
        [field]: value
      }
    });
  };
  
  const addChild = () => {
    setFormData({
      ...formData,
      children: [...formData.children, { name: "", age: "", share: "" }]
    });
  };
  
  const removeChild = (index: number) => {
    const updatedChildren = [...formData.children];
    updatedChildren.splice(index, 1);
    setFormData({
      ...formData,
      children: updatedChildren
    });
  };
  
  const addAsset = () => {
    setFormData({
      ...formData,
      assets: [...formData.assets, { description: "", value: "", beneficiary: "" }]
    });
  };
  
  const removeAsset = (index: number) => {
    const updatedAssets = [...formData.assets];
    updatedAssets.splice(index, 1);
    setFormData({
      ...formData,
      assets: updatedAssets
    });
  };
  
  const nextTab = () => {
    if (activeTab === "personal") setActiveTab("beneficiaries");
    else if (activeTab === "beneficiaries") setActiveTab("assets");
    else if (activeTab === "assets") setActiveTab("executors");
    else if (activeTab === "executors") setActiveTab("preview");
  };
  
  const prevTab = () => {
    if (activeTab === "beneficiaries") setActiveTab("personal");
    else if (activeTab === "assets") setActiveTab("beneficiaries");
    else if (activeTab === "executors") setActiveTab("assets");
    else if (activeTab === "preview") setActiveTab("executors");
  };

  const downloadWill = () => {
    // Generate will content
    let willContent = generateFormattedWill();
    
    // Create file for download
    const blob = new Blob([willContent], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `last_will_and_testament_${formData.fullName.replace(/\s+/g, "_").toLowerCase()}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    toast.success("Will document downloaded successfully");
  };
  
  const copyWill = () => {
    const willContent = generateFormattedWill();
    
    navigator.clipboard.writeText(willContent)
      .then(() => toast.success("Will document copied to clipboard"))
      .catch(() => toast.error("Failed to copy to clipboard"));
  };
  
  const generateFormattedWill = () => {
    const dateOptions: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
    const formattedDate = new Date(formData.willDate).toLocaleDateString('en-US', dateOptions);
    
    let willContent = `LAST WILL AND TESTAMENT OF ${formData.fullName.toUpperCase()}\n\n`;
    
    willContent += `I, ${formData.fullName}, residing at ${formData.address}, being of sound mind and memory, do hereby make, publish, and declare this to be my Last Will and Testament, hereby revoking all wills and codicils heretofore made by me.\n\n`;
    
    // Article I - Personal Declaration
    willContent += `ARTICLE I - PERSONAL DECLARATION\n\n`;
    willContent += `I declare that I am ${formData.maritalStatus === "married" ? `married to ${formData.spouseName}` : formData.maritalStatus}`;
    
    if (formData.children.length > 0 && formData.children[0].name) {
      if (formData.children.length === 1) {
        willContent += ` and I have one child, namely ${formData.children[0].name}`;
      } else {
        willContent += ` and I have ${formData.children.length} children, namely `;
        formData.children.forEach((child, index) => {
          if (index === formData.children.length - 1) {
            willContent += `and ${child.name}`;
          } else {
            willContent += `${child.name}, `;
          }
        });
      }
    }
    willContent += `.\n\n`;
    
    // Article II - Appointment of Executor
    willContent += `ARTICLE II - APPOINTMENT OF EXECUTOR\n\n`;
    willContent += `I hereby nominate, constitute and appoint ${formData.executor.name}, my ${formData.executor.relation}, as Executor of this, my Last Will and Testament. `;
    
    if (formData.alternateExecutor.name) {
      willContent += `If ${formData.executor.name} is unable or unwilling to serve, then I appoint ${formData.alternateExecutor.name}, my ${formData.alternateExecutor.relation}, as alternate Executor.\n\n`;
    } else {
      willContent += `\n\n`;
    }
    
    // Article III - Disposition of Property
    willContent += `ARTICLE III - DISPOSITION OF PROPERTY\n\n`;
    
    if (formData.assets.length > 0 && formData.assets[0].description) {
      willContent += `I make the following specific bequests:\n\n`;
      
      formData.assets.forEach((asset, index) => {
        willContent += `${index + 1}. I give and bequeath my ${asset.description} to ${asset.beneficiary}.\n`;
      });
      
      willContent += `\n`;
    }
    
    willContent += `All the rest, residue and remainder of my property and estate, both real and personal, of whatever kind and wherever situated, of which I may die seized or possessed, or to which I may be entitled at the time of my death, I give, devise and bequeath `;
    
    if (formData.maritalStatus === "married" && formData.spouseName) {
      willContent += `to my spouse, ${formData.spouseName}, if they survive me. `;
      
      if (formData.children.length > 0 && formData.children[0].name) {
        willContent += `If my spouse does not survive me, then I give, devise and bequeath my residuary estate to my children in equal shares.\n\n`;
      } else {
        willContent += `\n\n`;
      }
    } else if (formData.children.length > 0 && formData.children[0].name) {
      willContent += `to my children in the following proportions:\n\n`;
      
      formData.children.forEach((child) => {
        const share = child.share ? child.share : "in equal shares with my other children";
        willContent += `- ${child.name}: ${share}\n`;
      });
      
      willContent += `\n`;
    } else {
      willContent += `as follows: [THIS SECTION REQUIRES COMPLETION]\n\n`;
    }
    
    // Article IV - Guardian for Minor Children
    if (formData.children.length > 0 && formData.children.some(child => child.age && parseInt(child.age) < 18)) {
      willContent += `ARTICLE IV - GUARDIAN FOR MINOR CHILDREN\n\n`;
      
      if (formData.guardianName) {
        willContent += `In the event that at the time of my death I have any minor children, I hereby nominate and appoint ${formData.guardianName}, my ${formData.guardianRelation}, as guardian of the person and property of such minor children.\n\n`;
      } else {
        willContent += `[GUARDIAN FOR MINOR CHILDREN SECTION REQUIRES COMPLETION]\n\n`;
      }
    }
    
    // Article V - Additional Instructions
    if (formData.specialInstructions) {
      willContent += `ARTICLE V - ADDITIONAL INSTRUCTIONS\n\n`;
      willContent += `${formData.specialInstructions}\n\n`;
    }
    
    // Testimonium Clause
    willContent += `IN WITNESS WHEREOF, I have hereunto set my hand to this, my Last Will and Testament, on this ${formattedDate}.\n\n`;
    
    willContent += `_______________________________\n${formData.fullName}, Testator\n\n`;
    
    // Attestation Clause
    willContent += `ATTESTATION CLAUSE\n\n`;
    willContent += `The foregoing instrument was on the date thereof signed, published and declared by ${formData.fullName}, the Testator, as their Last Will and Testament, in our presence, and we, at their request and in their presence, and in the presence of each other, have subscribed our names as witnesses thereto, believing said ${formData.fullName} to be of sound mind and memory.\n\n`;
    
    willContent += `_______________________________\nWitness Signature\n\n`;
    willContent += `_______________________________\nWitness Name\n\n`;
    willContent += `_______________________________\nWitness Address\n\n`;
    
    willContent += `_______________________________\nWitness Signature\n\n`;
    willContent += `_______________________________\nWitness Name\n\n`;
    willContent += `_______________________________\nWitness Address\n\n`;
    
    willContent += `DISCLAIMER: This document is a simplified template and may not comply with all legal requirements in your jurisdiction. Consult with a qualified attorney before finalizing your will.`;
    
    return willContent;
  };

  const loadSampleData = (type: string) => {
    if (type === "single") {
      setFormData({
        fullName: "John Smith",
        address: "123 Main Street, Anytown, USA 12345",
        birthDate: "1985-05-15",
        maritalStatus: "single",
        spouseName: "",
        children: [],
        assets: [
          { description: "Primary Residence", value: "450000", beneficiary: "My brother, Michael Smith" },
          { description: "Investment Account at Fidelity", value: "180000", beneficiary: "My sister, Jane Smith" },
          { description: "Personal items and furniture", value: "15000", beneficiary: "My friend, Robert Johnson" }
        ],
        executor: { name: "Michael Smith", relation: "brother", contact: "555-123-4567" },
        alternateExecutor: { name: "Jane Smith", relation: "sister", contact: "555-987-6543" },
        specialInstructions: "I would like my pet dog Rex to be cared for by my friend Sarah Williams. I leave $5,000 to be used for Rex's care.",
        guardianName: "",
        guardianRelation: "",
        willDate: new Date().toISOString().split('T')[0]
      });
      toast.success("Sample data for single person loaded");
    } else if (type === "married") {
      setFormData({
        fullName: "Emily Johnson",
        address: "456 Oak Avenue, Somewhere City, USA 54321",
        birthDate: "1980-11-22",
        maritalStatus: "married",
        spouseName: "Thomas Johnson",
        children: [
          { name: "Jacob Johnson", age: "12", share: "25%" },
          { name: "Sophie Johnson", age: "8", share: "25%" },
          { name: "Olivia Johnson", age: "5", share: "25%" }
        ],
        assets: [
          { description: "Family Home", value: "650000", beneficiary: "My spouse, Thomas Johnson" },
          { description: "401(k) Retirement Account", value: "320000", beneficiary: "My spouse, Thomas Johnson" },
          { description: "Vacation Property", value: "250000", beneficiary: "To be divided equally among my children" }
        ],
        executor: { name: "Thomas Johnson", relation: "spouse", contact: "555-333-2222" },
        alternateExecutor: { name: "David Miller", relation: "brother-in-law", contact: "555-444-3333" },
        specialInstructions: "I wish for my children's education to be prioritized. Each child should receive funds for college from my estate.",
        guardianName: "Elizabeth Miller",
        guardianRelation: "sister",
        willDate: new Date().toISOString().split('T')[0]
      });
      toast.success("Sample data for married person with children loaded");
    }
  };

  return (
    <div className="container mx-auto py-8 space-y-8 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Last Will and Testament Generator</h1>
          <p className="text-muted-foreground">
            Create a simple will document based on your personal information and wishes
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Select
            defaultValue="placeholder"
            onValueChange={loadSampleData}
          >
            <SelectTrigger className="w-[180px]">
              <RefreshCw className="h-4 w-4 mr-2" />
              <span>Load Sample</span>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="placeholder" disabled>Select a template</SelectItem>
              <SelectItem value="single">Single Person</SelectItem>
              <SelectItem value="married">Married with Children</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      
      <div className="bg-muted/20 p-4 rounded-lg border border-amber-200 dark:border-amber-900">
        <div className="flex gap-3">
          <Info className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-medium text-amber-700 dark:text-amber-400">Legal Disclaimer</h3>
            <p className="text-sm text-muted-foreground">
              This will generator creates a basic document and is not a substitute for professional legal advice. Laws vary by jurisdiction. 
              We strongly recommend consulting with an attorney to ensure your will is legally valid in your location.
            </p>
          </div>
        </div>
      </div>
      
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="personal">Personal Info</TabsTrigger>
          <TabsTrigger value="beneficiaries">Beneficiaries</TabsTrigger>
          <TabsTrigger value="assets">Assets</TabsTrigger>
          <TabsTrigger value="executors">Executors</TabsTrigger>
          <TabsTrigger value="preview">Preview</TabsTrigger>
        </TabsList>
        
        {/* Personal Info Tab */}
        <TabsContent value="personal" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
              <CardDescription>
                Enter your basic personal information for the will
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="fullName">Full Legal Name</Label>
                  <Input
                    id="fullName"
                    placeholder="Enter your full legal name"
                    value={formData.fullName}
                    onChange={(e) => handleChange('fullName', e.target.value)}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="birthDate">Date of Birth</Label>
                  <Input
                    id="birthDate"
                    type="date"
                    value={formData.birthDate}
                    onChange={(e) => handleChange('birthDate', e.target.value)}
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="address">Current Address</Label>
                <Textarea
                  id="address"
                  placeholder="Enter your current legal address"
                  value={formData.address}
                  onChange={(e) => handleChange('address', e.target.value)}
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="maritalStatus">Marital Status</Label>
                  <Select
                    value={formData.maritalStatus}
                    onValueChange={(value) => handleChange('maritalStatus', value)}
                  >
                    <SelectTrigger id="maritalStatus">
                      <SelectValue placeholder="Select marital status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="single">Single</SelectItem>
                      <SelectItem value="married">Married</SelectItem>
                      <SelectItem value="divorced">Divorced</SelectItem>
                      <SelectItem value="widowed">Widowed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                {formData.maritalStatus === "married" && (
                  <div className="space-y-2">
                    <Label htmlFor="spouseName">Spouse's Full Name</Label>
                    <Input
                      id="spouseName"
                      placeholder="Enter your spouse's full name"
                      value={formData.spouseName}
                      onChange={(e) => handleChange('spouseName', e.target.value)}
                    />
                  </div>
                )}
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="willDate">Date of Will</Label>
                <Input
                  id="willDate"
                  type="date"
                  value={formData.willDate}
                  onChange={(e) => handleChange('willDate', e.target.value)}
                />
              </div>
            </CardContent>
            <CardFooter className="flex justify-end space-x-2">
              <Button onClick={nextTab}>
                Continue to Beneficiaries
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
        
        {/* Beneficiaries Tab */}
        <TabsContent value="beneficiaries" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Beneficiaries</CardTitle>
              <CardDescription>
                Add information about your children or other primary beneficiaries
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-medium">Children</h3>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={addChild}
                    className="gap-1"
                  >
                    <PlusCircle className="h-4 w-4" />
                    Add Child
                  </Button>
                </div>
                
                {formData.children.map((child, index) => (
                  <div key={index} className="p-4 border rounded-lg space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium">Child {index + 1}</h4>
                      {formData.children.length > 1 && (
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => removeChild(index)}
                          className="text-destructive hover:text-destructive gap-1"
                        >
                          <MinusCircle className="h-4 w-4" />
                          Remove
                        </Button>
                      )}
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor={`childName-${index}`}>Child's Full Name</Label>
                        <Input
                          id={`childName-${index}`}
                          placeholder="Enter full name"
                          value={child.name}
                          onChange={(e) => handleChildChange(index, 'name', e.target.value)}
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor={`childAge-${index}`}>Age</Label>
                        <Input
                          id={`childAge-${index}`}
                          placeholder="Enter age"
                          type="number"
                          value={child.age}
                          onChange={(e) => handleChildChange(index, 'age', e.target.value)}
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor={`childShare-${index}`}>Share of Estate (optional)</Label>
                        <Input
                          id={`childShare-${index}`}
                          placeholder="e.g., 25% or equal share"
                          value={child.share}
                          onChange={(e) => handleChildChange(index, 'share', e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              {formData.children.some(child => child.age && parseInt(child.age) < 18) && (
                <div className="space-y-4">
                  <h3 className="text-lg font-medium">Guardian for Minor Children</h3>
                  <p className="text-sm text-muted-foreground">
                    You have indicated you have minor children. You should designate a guardian to care for them if needed.
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="guardianName">Guardian's Full Name</Label>
                      <Input
                        id="guardianName"
                        placeholder="Enter guardian's name"
                        value={formData.guardianName}
                        onChange={(e) => handleChange('guardianName', e.target.value)}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="guardianRelation">Relationship to You</Label>
                      <Input
                        id="guardianRelation"
                        placeholder="e.g., sister, brother, friend"
                        value={formData.guardianRelation}
                        onChange={(e) => handleChange('guardianRelation', e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button variant="outline" onClick={prevTab}>
                Back
              </Button>
              <Button onClick={nextTab}>
                Continue to Assets
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
        
        {/* Assets Tab */}
        <TabsContent value="assets" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Assets</CardTitle>
              <CardDescription>
                Add information about specific assets you wish to distribute
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-medium">Specific Bequests</h3>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={addAsset}
                    className="gap-1"
                  >
                    <PlusCircle className="h-4 w-4" />
                    Add Asset
                  </Button>
                </div>
                
                <p className="text-sm text-muted-foreground">
                  List any specific items or assets you want to leave to particular people. All remaining assets will be distributed according to your general wishes.
                </p>
                
                {formData.assets.map((asset, index) => (
                  <div key={index} className="p-4 border rounded-lg space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium">Asset {index + 1}</h4>
                      {formData.assets.length > 1 && (
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => removeAsset(index)}
                          className="text-destructive hover:text-destructive gap-1"
                        >
                          <MinusCircle className="h-4 w-4" />
                          Remove
                        </Button>
                      )}
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor={`assetDescription-${index}`}>Asset Description</Label>
                        <Input
                          id={`assetDescription-${index}`}
                          placeholder="e.g., House, Car, Jewelry"
                          value={asset.description}
                          onChange={(e) => handleAssetChange(index, 'description', e.target.value)}
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor={`assetValue-${index}`}>Estimated Value</Label>
                        <Input
                          id={`assetValue-${index}`}
                          placeholder="Enter estimated value"
                          value={asset.value}
                          onChange={(e) => handleAssetChange(index, 'value', e.target.value)}
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor={`assetBeneficiary-${index}`}>Beneficiary</Label>
                        <Input
                          id={`assetBeneficiary-${index}`}
                          placeholder="Who should receive this asset"
                          value={asset.beneficiary}
                          onChange={(e) => handleAssetChange(index, 'beneficiary', e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="specialInstructions">Special Instructions (Optional)</Label>
                <Textarea
                  id="specialInstructions"
                  placeholder="Enter any special instructions or additional wishes"
                  className="min-h-32"
                  value={formData.specialInstructions}
                  onChange={(e) => handleChange('specialInstructions', e.target.value)}
                />
              </div>
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button variant="outline" onClick={prevTab}>
                Back
              </Button>
              <Button onClick={nextTab}>
                Continue to Executors
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
        
        {/* Executors Tab */}
        <TabsContent value="executors" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Executors</CardTitle>
              <CardDescription>
                Select who will be responsible for executing your will
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="p-4 bg-muted/20 rounded-lg">
                <h3 className="font-medium mb-2">What is an Executor?</h3>
                <p className="text-sm text-muted-foreground">
                  An executor is the person responsible for carrying out the instructions in your will, paying any debts or taxes, 
                  and distributing your assets according to your wishes. Choose someone you trust who is organized and responsible.
                </p>
              </div>
              
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Primary Executor</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="executorName">Executor's Full Name</Label>
                    <Input
                      id="executorName"
                      placeholder="Enter executor's name"
                      value={formData.executor.name}
                      onChange={(e) => handleExecutorChange('executor', 'name', e.target.value)}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="executorRelation">Relationship to You</Label>
                    <Input
                      id="executorRelation"
                      placeholder="e.g., spouse, sibling, friend"
                      value={formData.executor.relation}
                      onChange={(e) => handleExecutorChange('executor', 'relation', e.target.value)}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="executorContact">Contact Information</Label>
                    <Input
                      id="executorContact"
                      placeholder="Phone number or email"
                      value={formData.executor.contact}
                      onChange={(e) => handleExecutorChange('executor', 'contact', e.target.value)}
                    />
                  </div>
                </div>
              </div>
              
              <Separator />
              
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Alternate Executor (Optional)</h3>
                <p className="text-sm text-muted-foreground">
                  In case your primary executor is unable or unwilling to serve, you should name an alternate.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="altExecutorName">Alternate Executor's Name</Label>
                    <Input
                      id="altExecutorName"
                      placeholder="Enter alternate executor's name"
                      value={formData.alternateExecutor.name}
                      onChange={(e) => handleExecutorChange('alternateExecutor', 'name', e.target.value)}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="altExecutorRelation">Relationship to You</Label>
                    <Input
                      id="altExecutorRelation"
                      placeholder="e.g., sibling, friend, child"
                      value={formData.alternateExecutor.relation}
                      onChange={(e) => handleExecutorChange('alternateExecutor', 'relation', e.target.value)}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="altExecutorContact">Contact Information</Label>
                    <Input
                      id="altExecutorContact"
                      placeholder="Phone number or email"
                      value={formData.alternateExecutor.contact}
                      onChange={(e) => handleExecutorChange('alternateExecutor', 'contact', e.target.value)}
                    />
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button variant="outline" onClick={prevTab}>
                Back
              </Button>
              <Button onClick={nextTab}>
                Preview Will
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
        
        {/* Preview Tab */}
        <TabsContent value="preview" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-primary" />
                Will Preview
              </CardTitle>
              <CardDescription>
                Review your will and make any necessary changes
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg p-6 font-mono text-sm whitespace-pre-wrap">
                {generateFormattedWill()}
              </div>
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button variant="outline" onClick={prevTab}>
                Go Back & Edit
              </Button>
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  onClick={copyWill}
                  className="gap-1"
                >
                  <Copy className="h-4 w-4" />
                  Copy to Clipboard
                </Button>
                <Button 
                  onClick={downloadWill}
                  className="gap-1"
                >
                  <Download className="h-4 w-4" />
                  Download Will
                </Button>
              </div>
            </CardFooter>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Next Steps</CardTitle>
              <CardDescription>Important steps to take after creating your will</CardDescription>
            </CardHeader>
            <CardContent>
              <ol className="list-decimal pl-5 space-y-3">
                <li className="text-sm">
                  <span className="font-medium">Legal Review:</span> Have your will reviewed by an attorney in your jurisdiction to ensure it meets all legal requirements.
                </li>
                <li className="text-sm">
                  <span className="font-medium">Proper Signing:</span> Sign your will in the presence of at least two witnesses who are not beneficiaries in the will. Some states may require notarization.
                </li>
                <li className="text-sm">
                  <span className="font-medium">Safe Storage:</span> Keep the original in a safe place such as a fireproof box or safe deposit box. Inform your executor of its location.
                </li>
                <li className="text-sm">
                  <span className="font-medium">Provide Copies:</span> Give copies to your executor and alternate executor.
                </li>
                <li className="text-sm">
                  <span className="font-medium">Regular Review:</span> Review your will every 3-5 years or after major life events (marriage, divorce, birth of children, etc.).
                </li>
              </ol>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default WillGenerator;
