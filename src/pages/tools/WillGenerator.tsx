
import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { FileText, Download, Plus, Trash2, Info, Copy } from "lucide-react";

const WillGenerator = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    address: "",
    relationship: "married-with-children",
    assets: [{ name: "", description: "", beneficiary: "" }],
    witnesses: [{ name: "", address: "" }, { name: "", address: "" }],
    executor: { name: "", address: "" },
    additionalInstructions: ""
  });

  const handleAssetChange = (index: number, field: string, value: string) => {
    const newAssets = [...formData.assets];
    newAssets[index] = { ...newAssets[index], [field]: value };
    setFormData({ ...formData, assets: newAssets });
  };

  const addAsset = () => {
    setFormData({
      ...formData,
      assets: [...formData.assets, { name: "", description: "", beneficiary: "" }]
    });
  };

  const removeAsset = (index: number) => {
    const newAssets = [...formData.assets];
    newAssets.splice(index, 1);
    setFormData({ ...formData, assets: newAssets });
  };

  const handleWitnessChange = (index: number, field: string, value: string) => {
    const newWitnesses = [...formData.witnesses];
    newWitnesses[index] = { ...newWitnesses[index], [field]: value };
    setFormData({ ...formData, witnesses: newWitnesses });
  };

  const handleExecutorChange = (field: string, value: string) => {
    setFormData({
      ...formData,
      executor: { ...formData.executor, [field]: value }
    });
  };

  const generateWill = () => {
    // In a real implementation, this would generate a formatted will
    alert("Will template generated! (In a real implementation, this would create a downloadable document)");
  };

  return (
    <div className="container mx-auto py-8 space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Will Template Generator</h1>
        <p className="text-muted-foreground">
          Generate a simple will template based on your assets and dependents
        </p>
      </div>
      
      <Tabs defaultValue="editor" className="space-y-6">
        <TabsList className="grid grid-cols-3 w-full">
          <TabsTrigger value="editor">Will Editor</TabsTrigger>
          <TabsTrigger value="preview">Preview</TabsTrigger>
          <TabsTrigger value="guide">Legal Guide</TabsTrigger>
        </TabsList>
        
        <TabsContent value="editor" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Personal Information</CardTitle>
                <CardDescription>Enter your personal details to be included in the will</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="fullName">Full Legal Name</Label>
                  <Input 
                    id="fullName" 
                    value={formData.fullName}
                    onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                    placeholder="As per government ID"
                  />
                </div>
                
                <div>
                  <Label htmlFor="address">Current Address</Label>
                  <Textarea 
                    id="address" 
                    value={formData.address}
                    onChange={(e) => setFormData({...formData, address: e.target.value})}
                    placeholder="Your current permanent address"
                    rows={2}
                  />
                </div>
                
                <div>
                  <Label htmlFor="relationship">Family Situation</Label>
                  <Select 
                    value={formData.relationship}
                    onValueChange={(value) => setFormData({...formData, relationship: value})}
                  >
                    <SelectTrigger id="relationship">
                      <SelectValue placeholder="Select your family status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="single">Single</SelectItem>
                      <SelectItem value="married-no-children">Married without Children</SelectItem>
                      <SelectItem value="married-with-children">Married with Children</SelectItem>
                      <SelectItem value="single-with-children">Single with Children</SelectItem>
                      <SelectItem value="other">Other Situation</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Templates</CardTitle>
                <CardDescription>Start from a pre-filled template</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button variant="outline" className="w-full justify-start" onClick={() => alert("This would load a template for a simple will")}>
                  <FileText className="mr-2 h-4 w-4" />
                  Simple Will
                </Button>
                <Button variant="outline" className="w-full justify-start" onClick={() => alert("This would load a template for family with children")}>
                  <FileText className="mr-2 h-4 w-4" />
                  Family with Children
                </Button>
                <Button variant="outline" className="w-full justify-start" onClick={() => alert("This would load a template for business assets")}>
                  <FileText className="mr-2 h-4 w-4" />
                  Business Owner
                </Button>
                <div className="pt-4 text-sm text-muted-foreground">
                  <Info className="h-4 w-4 inline mr-2" />
                  Templates provide a starting point but should be customized to your specific needs.
                </div>
              </CardContent>
            </Card>
          </div>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Assets and Beneficiaries</CardTitle>
                <CardDescription>List your assets and who should receive them</CardDescription>
              </div>
              <Button size="sm" onClick={addAsset}>
                <Plus className="h-4 w-4 mr-1" /> Add Asset
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {formData.assets.map((asset, index) => (
                  <div key={index} className="grid grid-cols-1 md:grid-cols-3 gap-4 pb-4 border-b last:border-0">
                    <div>
                      <Label htmlFor={`asset-name-${index}`}>Asset Name</Label>
                      <Input 
                        id={`asset-name-${index}`}
                        value={asset.name}
                        onChange={(e) => handleAssetChange(index, "name", e.target.value)}
                        placeholder="Property, Bank Account, etc."
                      />
                    </div>
                    <div>
                      <Label htmlFor={`asset-desc-${index}`}>Description/Details</Label>
                      <Input 
                        id={`asset-desc-${index}`}
                        value={asset.description}
                        onChange={(e) => handleAssetChange(index, "description", e.target.value)}
                        placeholder="Account number, address, etc."
                      />
                    </div>
                    <div className="relative">
                      <Label htmlFor={`asset-beneficiary-${index}`}>Beneficiary</Label>
                      <div className="flex gap-2">
                        <Input 
                          id={`asset-beneficiary-${index}`}
                          value={asset.beneficiary}
                          onChange={(e) => handleAssetChange(index, "beneficiary", e.target.value)}
                          placeholder="Full name of recipient"
                          className="flex-1"
                        />
                        {formData.assets.length > 1 && (
                          <Button 
                            variant="ghost" 
                            size="icon"
                            onClick={() => removeAsset(index)}
                          >
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Executor</CardTitle>
                <CardDescription>Person responsible for executing your will</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="executor-name">Executor Name</Label>
                  <Input 
                    id="executor-name"
                    value={formData.executor.name}
                    onChange={(e) => handleExecutorChange("name", e.target.value)}
                    placeholder="Full name of executor"
                  />
                </div>
                <div>
                  <Label htmlFor="executor-address">Executor Address</Label>
                  <Textarea 
                    id="executor-address"
                    value={formData.executor.address}
                    onChange={(e) => handleExecutorChange("address", e.target.value)}
                    placeholder="Current address of executor"
                    rows={2}
                  />
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Witnesses</CardTitle>
                <CardDescription>Two witnesses are required for a valid will</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {formData.witnesses.map((witness, index) => (
                  <div key={index} className="space-y-2">
                    <h3 className="text-sm font-medium">Witness {index + 1}</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <Input 
                        value={witness.name}
                        onChange={(e) => handleWitnessChange(index, "name", e.target.value)}
                        placeholder="Full name"
                      />
                      <Input 
                        value={witness.address}
                        onChange={(e) => handleWitnessChange(index, "address", e.target.value)}
                        placeholder="Current address"
                      />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
          
          <Card>
            <CardHeader>
              <CardTitle>Additional Instructions</CardTitle>
              <CardDescription>Any other wishes or instructions</CardDescription>
            </CardHeader>
            <CardContent>
              <Textarea 
                value={formData.additionalInstructions}
                onChange={(e) => setFormData({...formData, additionalInstructions: e.target.value})}
                placeholder="E.g., funeral preferences, specific instructions about personal possessions, etc."
                rows={4}
              />
            </CardContent>
          </Card>
          
          <div className="flex justify-end gap-4">
            <Button variant="outline">Save Draft</Button>
            <Button onClick={generateWill}>Generate Will</Button>
          </div>
        </TabsContent>
        
        <TabsContent value="preview" className="space-y-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Will Preview</CardTitle>
                <CardDescription>Preview of your generated will document</CardDescription>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Copy className="h-4 w-4 mr-1" /> Copy
                </Button>
                <Button size="sm">
                  <Download className="h-4 w-4 mr-1" /> Download
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="border rounded-md p-6 space-y-4 font-serif">
                <h2 className="text-xl font-bold text-center mb-4">LAST WILL AND TESTAMENT</h2>
                
                <p className="text-sm">
                  I, {formData.fullName || "[YOUR FULL NAME]"}, residing at {formData.address || "[YOUR ADDRESS]"}, being of sound mind and memory, do hereby make, publish, and declare this to be my Last Will and Testament, hereby revoking all wills and codicils previously made by me.
                </p>
                
                <h3 className="text-lg font-bold mt-6">ARTICLE I - EXECUTOR</h3>
                <p className="text-sm">
                  I appoint {formData.executor.name || "[EXECUTOR NAME]"}, residing at {formData.executor.address || "[EXECUTOR ADDRESS]"}, as Executor of this, my Last Will and Testament.
                </p>
                
                <h3 className="text-lg font-bold mt-6">ARTICLE II - SPECIFIC BEQUESTS</h3>
                {formData.assets.length > 0 ? (
                  <div className="text-sm space-y-2">
                    {formData.assets.map((asset, index) => (
                      <p key={index}>
                        I give and bequeath my {asset.name || "[ASSET NAME]"} {asset.description ? `(${asset.description})` : ""} to {asset.beneficiary || "[BENEFICIARY NAME]"}.
                      </p>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm">[SPECIFIC BEQUESTS WILL APPEAR HERE]</p>
                )}
                
                {formData.additionalInstructions && (
                  <>
                    <h3 className="text-lg font-bold mt-6">ARTICLE III - ADDITIONAL INSTRUCTIONS</h3>
                    <p className="text-sm">{formData.additionalInstructions}</p>
                  </>
                )}
                
                <h3 className="text-lg font-bold mt-6">ARTICLE IV - WITNESSES</h3>
                <p className="text-sm">
                  The foregoing instrument was signed, published, and declared by the Testator as the Last Will, in our presence, and we, at the Testator's request and in the Testator's presence and in the presence of each other, have subscribed our names as witnesses.
                </p>
                
                <div className="grid grid-cols-2 gap-6 mt-8 text-sm">
                  <div className="space-y-6">
                    <div>
                      <p className="border-b border-dashed pb-1">Witness 1 Signature</p>
                      <p>{formData.witnesses[0]?.name || "[WITNESS 1 NAME]"}</p>
                      <p>{formData.witnesses[0]?.address || "[WITNESS 1 ADDRESS]"}</p>
                    </div>
                  </div>
                  <div className="space-y-6">
                    <div>
                      <p className="border-b border-dashed pb-1">Witness 2 Signature</p>
                      <p>{formData.witnesses[1]?.name || "[WITNESS 2 NAME]"}</p>
                      <p>{formData.witnesses[1]?.address || "[WITNESS 2 ADDRESS]"}</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="guide" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Legal Guide</CardTitle>
              <CardDescription>Important information about creating a legally valid will</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-yellow-50 dark:bg-yellow-950/30 border border-yellow-200 dark:border-yellow-900 p-4 rounded-md mb-4">
                <h3 className="text-sm font-medium flex items-center text-yellow-800 dark:text-yellow-400">
                  <Info className="h-4 w-4 mr-2" />
                  Legal Disclaimer
                </h3>
                <p className="text-sm mt-1 text-yellow-700 dark:text-yellow-500">
                  This tool generates informal will formats. It is not a substitute for professional legal drafting. 
                  For a legally binding document, please consult with a legal professional in your jurisdiction.
                </p>
              </div>
              
              <h3 className="font-medium">What Makes a Will Valid?</h3>
              <ul className="space-y-2 text-sm">
                <li className="flex gap-2">
                  <Badge className="h-5 shrink-0">1</Badge>
                  <span><span className="font-medium">Legal Age:</span> You must be at least 18 years old (or as required by your jurisdiction).</span>
                </li>
                <li className="flex gap-2">
                  <Badge className="h-5 shrink-0">2</Badge>
                  <span><span className="font-medium">Sound Mind:</span> You must be of sound mind and memory at the time of signing.</span>
                </li>
                <li className="flex gap-2">
                  <Badge className="h-5 shrink-0">3</Badge>
                  <span><span className="font-medium">Witnesses:</span> Generally requires two witnesses who are not beneficiaries.</span>
                </li>
                <li className="flex gap-2">
                  <Badge className="h-5 shrink-0">4</Badge>
                  <span><span className="font-medium">Signature:</span> Must be signed by you and dated.</span>
                </li>
                <li className="flex gap-2">
                  <Badge className="h-5 shrink-0">5</Badge>
                  <span><span className="font-medium">Free Will:</span> Must be created voluntarily, without undue influence.</span>
                </li>
              </ul>
              
              <h3 className="font-medium mt-4">What to Include in a Basic Will</h3>
              <ul className="space-y-2 text-sm">
                <li className="flex gap-2">
                  <span className="text-primary">•</span>
                  <span><span className="font-medium">Executor:</span> Person who will carry out your wishes.</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary">•</span>
                  <span><span className="font-medium">Guardian:</span> For minor children (if applicable).</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary">•</span>
                  <span><span className="font-medium">Assets:</span> List of important properties and who should receive them.</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary">•</span>
                  <span><span className="font-medium">Residual Clause:</span> Who receives anything not specifically mentioned.</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary">•</span>
                  <span><span className="font-medium">Special Instructions:</span> Funeral arrangements, digital assets, etc.</span>
                </li>
              </ul>
              
              <h3 className="font-medium mt-4">After Creating Your Will</h3>
              <ul className="space-y-2 text-sm">
                <li className="flex gap-2">
                  <span className="text-primary">•</span>
                  <span>Store the original in a safe place (fireproof box, bank safe deposit).</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary">•</span>
                  <span>Inform your executor where to find your will.</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary">•</span>
                  <span>Review and update your will after major life events (marriage, children, divorce).</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary">•</span>
                  <span>Consider having your will reviewed by a lawyer in your jurisdiction.</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default WillGenerator;
