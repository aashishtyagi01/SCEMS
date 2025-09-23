import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Plus, Trash2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface Appliance {
  id: string;
  name: string;
  defaultWattage: number;
  isCustom?: boolean;
}

const defaultAppliances: Appliance[] = [
  { id: 'ac', name: 'Air Conditioner', defaultWattage: 1500 },
  { id: 'fridge', name: 'Refrigerator', defaultWattage: 200 },
  { id: 'fan', name: 'Ceiling Fan', defaultWattage: 75 },
  { id: 'geyser', name: 'Water Heater (Geyser)', defaultWattage: 2000 },
  { id: 'ev_charger', name: 'EV Charger', defaultWattage: 3000 },
  { id: 'washing_machine', name: 'Washing Machine', defaultWattage: 500 },
];

export default function ResidentForm() {
  const { toast } = useToast();
  const [houseId, setHouseId] = useState('');
  const [currentKw, setCurrentKw] = useState('');
  const [appliances, setAppliances] = useState<Appliance[]>(defaultAppliances);
  const [selectedAppliances, setSelectedAppliances] = useState<Set<string>>(new Set());
  const [applianceQuantities, setApplianceQuantities] = useState<Record<string, number>>({});
  const [usageHours, setUsageHours] = useState<Record<string, number>>({});
  const [customWattages, setCustomWattages] = useState<Record<string, number>>({});
  const [showCustomForm, setShowCustomForm] = useState(false);
  const [customAppliance, setCustomAppliance] = useState({ name: '', wattage: '' });
  const [result, setResult] = useState<{
    totalLoad: number;
    recommendedConnection: number;
    peakLoad: number;
  } | null>(null);

  const handleApplianceChange = (applianceId: string, checked: boolean) => {
    const newSelected = new Set(selectedAppliances);
    if (checked) {
      newSelected.add(applianceId);
      // Set default quantity to 1 when selecting
      if (!applianceQuantities[applianceId]) {
        setApplianceQuantities({ ...applianceQuantities, [applianceId]: 1 });
      }
    } else {
      newSelected.delete(applianceId);
      const newUsageHours = { ...usageHours };
      const newQuantities = { ...applianceQuantities };
      delete newUsageHours[applianceId];
      delete newQuantities[applianceId];
      setUsageHours(newUsageHours);
      setApplianceQuantities(newQuantities);
    }
    setSelectedAppliances(newSelected);
  };

  const handleQuantityChange = (applianceId: string, quantity: number) => {
    setApplianceQuantities({ ...applianceQuantities, [applianceId]: quantity });
  };

  const handleUsageHoursChange = (applianceId: string, hours: number) => {
    setUsageHours({ ...usageHours, [applianceId]: hours });
  };

  const handleWattageChange = (applianceId: string, wattage: number) => {
    setCustomWattages({ ...customWattages, [applianceId]: wattage });
  };

  const getActualWattage = (appliance: Appliance) => {
    return customWattages[appliance.id] || appliance.defaultWattage;
  };

  const addCustomAppliance = () => {
    if (!customAppliance.name.trim() || !customAppliance.wattage) {
      toast({
        title: "Error",
        description: "Please enter both appliance name and wattage",
        variant: "destructive",
      });
      return;
    }

    const newAppliance: Appliance = {
      id: `custom_${Date.now()}`,
      name: customAppliance.name,
      defaultWattage: Number(customAppliance.wattage),
      isCustom: true,
    };

    setAppliances([...appliances, newAppliance]);
    setCustomAppliance({ name: '', wattage: '' });
    setShowCustomForm(false);
    
    toast({
      title: "Appliance Added",
      description: `${newAppliance.name} has been added to your list`,
    });
  };

  const removeCustomAppliance = (applianceId: string) => {
    setAppliances(appliances.filter(app => app.id !== applianceId));
    
    // Clean up related state
    const newSelected = new Set(selectedAppliances);
    newSelected.delete(applianceId);
    setSelectedAppliances(newSelected);
    
    const newUsageHours = { ...usageHours };
    const newQuantities = { ...applianceQuantities };
    const newCustomWattages = { ...customWattages };
    delete newUsageHours[applianceId];
    delete newQuantities[applianceId];
    delete newCustomWattages[applianceId];
    setUsageHours(newUsageHours);
    setApplianceQuantities(newQuantities);
    setCustomWattages(newCustomWattages);
  };

  const calculateLoad = () => {
    if (!houseId.trim()) {
      toast({
        title: "Error",
        description: "Please enter a House ID",
        variant: "destructive",
      });
      return;
    }

    let totalLoad = 0;
    let peakLoad = 0;
    const selectedApplianceList = appliances.filter(app => selectedAppliances.has(app.id));
    
    selectedApplianceList.forEach(appliance => {
      const hours = usageHours[appliance.id] || 0;
      const quantity = applianceQuantities[appliance.id] || 1;
      const actualWattage = getActualWattage(appliance);
      
      // Total energy consumption per day (kWh)
      totalLoad += (actualWattage * quantity * hours) / 1000;
      
      // Peak load assumes all appliances run simultaneously (kW)
      peakLoad += (actualWattage * quantity) / 1000;
    });

    // Apply 20% safety margin and round up
    const recommendedConnection = Math.ceil(peakLoad * 1.2);

    setResult({
      totalLoad: Math.round(totalLoad * 100) / 100,
      recommendedConnection,
      peakLoad: Math.round(peakLoad * 100) / 100,
    });

    toast({
      title: "Calculation Complete",
      description: `Recommended connection: ${recommendedConnection} kW`,
    });
  };

  const saveToDatabase = () => {
    // Mock save functionality - in real app this would call your backend API
    const data = {
      houseId,
      currentConnection: Number(currentKw),
      appliances: Array.from(selectedAppliances),
      usageHours,
      calculatedLoad: result?.totalLoad,
      recommendedConnection: result?.recommendedConnection,
    };
    
    console.log('Saving to database:', data);
    toast({
      title: "Saved Successfully",
      description: "Energy data has been saved to the system",
    });
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-primary">
            ⚡ Energy Load Calculator
          </CardTitle>
          <CardDescription>
            Calculate your household's energy requirements and get connection recommendations
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="houseId">House ID</Label>
              <Input
                id="houseId"
                placeholder="Enter your House ID (e.g., H001)"
                value={houseId}
                onChange={(e) => setHouseId(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="currentKw">Current Connection (kW)</Label>
              <Input
                id="currentKw"
                type="number"
                placeholder="Enter your current kW connection"
                value={currentKw}
                onChange={(e) => setCurrentKw(e.target.value)}
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Select Your Appliances</h3>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowCustomForm(!showCustomForm)}
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Custom Appliance
              </Button>
            </div>

            {/* Custom Appliance Form */}
            {showCustomForm && (
              <Card className="mb-4 bg-accent/50">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm">Add Custom Appliance</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div>
                      <Label htmlFor="custom-name" className="text-xs">Appliance Name</Label>
                      <Input
                        id="custom-name"
                        placeholder="e.g., Microwave"
                        value={customAppliance.name}
                        onChange={(e) => setCustomAppliance({ ...customAppliance, name: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label htmlFor="custom-wattage" className="text-xs">Wattage (W)</Label>
                      <Input
                        id="custom-wattage"
                        type="number"
                        placeholder="e.g., 1000"
                        value={customAppliance.wattage}
                        onChange={(e) => setCustomAppliance({ ...customAppliance, wattage: e.target.value })}
                      />
                    </div>
                    <div className="flex items-end gap-2">
                      <Button onClick={addCustomAppliance} size="sm" className="flex-1">
                        Add
                      </Button>
                      <Button 
                        onClick={() => setShowCustomForm(false)} 
                        variant="outline" 
                        size="sm"
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Appliances Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {appliances.map((appliance) => (
                <div key={appliance.id} className="border rounded-lg p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id={appliance.id}
                        checked={selectedAppliances.has(appliance.id)}
                        onCheckedChange={(checked) =>
                          handleApplianceChange(appliance.id, checked as boolean)
                        }
                      />
                      <Label htmlFor={appliance.id} className="font-medium">
                        {appliance.name}
                      </Label>
                      <span className="text-sm text-muted-foreground">
                        (Default: {appliance.defaultWattage}W)
                      </span>
                      {appliance.isCustom && (
                        <Badge variant="secondary" className="text-xs">Custom</Badge>
                      )}
                    </div>
                    {appliance.isCustom && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeCustomAppliance(appliance.id)}
                        className="h-6 w-6 p-0 text-destructive hover:text-destructive"
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    )}
                  </div>
                  
                  {selectedAppliances.has(appliance.id) && (
                    <div className="grid grid-cols-3 gap-3">
                      <div>
                        <Label htmlFor={`quantity-${appliance.id}`} className="text-sm">
                          Quantity
                        </Label>
                        <Input
                          id={`quantity-${appliance.id}`}
                          type="number"
                          min="1"
                          max="20"
                          placeholder="1"
                          value={applianceQuantities[appliance.id] || 1}
                          onChange={(e) =>
                            handleQuantityChange(appliance.id, Number(e.target.value))
                          }
                        />
                      </div>
                      <div>
                        <Label htmlFor={`wattage-${appliance.id}`} className="text-sm">
                          Wattage (W)
                        </Label>
                        <Input
                          id={`wattage-${appliance.id}`}
                          type="number"
                          min="1"
                          max="10000"
                          placeholder={appliance.defaultWattage.toString()}
                          value={customWattages[appliance.id] || appliance.defaultWattage}
                          onChange={(e) =>
                            handleWattageChange(appliance.id, Number(e.target.value))
                          }
                        />
                      </div>
                      <div>
                        <Label htmlFor={`hours-${appliance.id}`} className="text-sm">
                          Hours per day
                        </Label>
                        <Input
                          id={`hours-${appliance.id}`}
                          type="number"
                          min="0"
                          max="24"
                          step="0.5"
                          placeholder="0"
                          value={usageHours[appliance.id] || ''}
                          onChange={(e) =>
                            handleUsageHoursChange(appliance.id, Number(e.target.value))
                          }
                        />
                      </div>
                      <div className="col-span-3 text-xs text-muted-foreground bg-muted/30 p-2 rounded">
                        <div className="flex justify-between">
                          <span>Total Power: {(applianceQuantities[appliance.id] || 1)} × {getActualWattage(appliance)}W = <strong>{((applianceQuantities[appliance.id] || 1) * getActualWattage(appliance))}W</strong></span>
                          {customWattages[appliance.id] && customWattages[appliance.id] !== appliance.defaultWattage && (
                            <Badge variant="outline" className="text-xs">Modified</Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <Button onClick={calculateLoad} className="w-full" size="lg">
            Calculate Energy Requirements
          </Button>

          {result && (
            <Card className="bg-accent">
              <CardHeader>
                <CardTitle className="text-primary">Calculation Results</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-primary">{result.totalLoad} kWh</div>
                    <div className="text-sm text-muted-foreground">Daily Energy Consumption</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-primary">{result.peakLoad} kW</div>
                    <div className="text-sm text-muted-foreground">Peak Load</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-secondary">{result.recommendedConnection} kW</div>
                    <div className="text-sm text-muted-foreground">Recommended Connection</div>
                  </div>
                </div>
                <Button onClick={saveToDatabase} className="w-full mt-4" variant="secondary">
                  Save to System
                </Button>
              </CardContent>
            </Card>
          )}
        </CardContent>
      </Card>
    </div>
  );
}