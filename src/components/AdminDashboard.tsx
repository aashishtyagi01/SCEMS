import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

interface HouseData {
  houseId: string;
  currentConnection: number;
  recommendedConnection: number;
  totalLoad: number;
  appliances: { name: string; quantity: number; wattage: number; hours: number }[];
  usageHours: Record<string, number>;
  suspiciousFlag: boolean;
}

// Mock data for demonstration
const mockHouseData: HouseData[] = [
  {
    houseId: 'H001',
    currentConnection: 5,
    recommendedConnection: 8,
    totalLoad: 6.5,
    appliances: [
      { name: 'Air Conditioner', quantity: 2, wattage: 1500, hours: 8 },
      { name: 'Refrigerator', quantity: 1, wattage: 200, hours: 24 },
      { name: 'Ceiling Fan', quantity: 4, wattage: 75, hours: 12 },
      { name: 'Water Heater', quantity: 1, wattage: 2000, hours: 2 }
    ],
    usageHours: { ac: 8, fridge: 24, fan: 12, geyser: 2 },
    suspiciousFlag: false,
  },
  {
    houseId: 'H002',
    currentConnection: 3,
    recommendedConnection: 12,
    totalLoad: 10.2,
    appliances: [
      { name: 'Air Conditioner', quantity: 1, wattage: 1500, hours: 6 },
      { name: 'Refrigerator', quantity: 1, wattage: 200, hours: 24 },
      { name: 'EV Charger', quantity: 1, wattage: 3000, hours: 4 },
      { name: 'Washing Machine', quantity: 1, wattage: 500, hours: 2 }
    ],
    usageHours: { ac: 6, fridge: 24, ev_charger: 4, washing_machine: 2 },
    suspiciousFlag: false,
  },
  {
    houseId: 'H003',
    currentConnection: 10,
    recommendedConnection: 4,
    totalLoad: 1.2,
    appliances: [
      { name: 'Air Conditioner', quantity: 3, wattage: 1500, hours: 1 },
      { name: 'Water Heater', quantity: 2, wattage: 2000, hours: 1 },
      { name: 'Washing Machine', quantity: 1, wattage: 500, hours: 1 }
    ],
    usageHours: { ac: 1, geyser: 1, washing_machine: 1 },
    suspiciousFlag: true,
  },
  {
    houseId: 'H004',
    currentConnection: 7,
    recommendedConnection: 9,
    totalLoad: 7.8,
    appliances: [
      { name: 'Refrigerator', quantity: 1, wattage: 200, hours: 24 },
      { name: 'Ceiling Fan', quantity: 5, wattage: 75, hours: 16 },
      { name: 'Water Heater', quantity: 1, wattage: 2000, hours: 3 },
      { name: 'Washing Machine', quantity: 1, wattage: 500, hours: 3 }
    ],
    usageHours: { fridge: 24, fan: 16, geyser: 3, washing_machine: 3 },
    suspiciousFlag: false,
  },
];

const TRANSFORMER_CAPACITY = 250; // kVA

export default function AdminDashboard() {
  const [houses, setHouses] = useState<HouseData[]>(mockHouseData);
  const [selectedHouse, setSelectedHouse] = useState<HouseData | null>(null);
  const [isHouseModalOpen, setIsHouseModalOpen] = useState(false);

  const totalColonyLoad = houses.reduce((sum, house) => sum + house.totalLoad, 0);
  const isOverloaded = totalColonyLoad > TRANSFORMER_CAPACITY;
  const suspiciousHouses = houses.filter(house => house.suspiciousFlag);

  const chartData = houses.map(house => ({
    houseId: house.houseId,
    current: house.currentConnection,
    recommended: house.recommendedConnection,
    load: house.totalLoad,
  }));

  const loadDistribution = [
    { name: 'Used', value: Math.round(totalColonyLoad) },
    { name: 'Available', value: Math.max(0, TRANSFORMER_CAPACITY - Math.round(totalColonyLoad)) },
  ];

  const COLORS = ['hsl(var(--primary))', 'hsl(var(--secondary))'];

  const handleHouseClick = (house: HouseData) => {
    setSelectedHouse(house);
    setIsHouseModalOpen(true);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-primary">Smart Colony Energy Management</h1>
          <p className="text-muted-foreground">Monitor and optimize energy distribution across the colony</p>
        </div>
      </div>

      {/* Alerts */}
      {isOverloaded && (
        <Alert className="border-destructive bg-destructive/10">
          <AlertDescription className="font-medium text-destructive">
            ⚠️ TRANSFORMER OVERLOADED: Colony load ({Math.round(totalColonyLoad)} kVA) exceeds transformer capacity ({TRANSFORMER_CAPACITY} kVA)
          </AlertDescription>
        </Alert>
      )}

      {suspiciousHouses.length > 0 && (
        <Alert className="border-warning bg-warning/10">
          <AlertDescription className="font-medium text-warning-foreground">
            🔍 {suspiciousHouses.length} house(s) flagged for potential energy theft - low usage despite high-power appliances
          </AlertDescription>
        </Alert>
      )}

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">Total Houses</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">{houses.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">Colony Load</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">{Math.round(totalColonyLoad)} kVA</div>
            <div className="text-xs text-muted-foreground">of {TRANSFORMER_CAPACITY} kVA capacity</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">Capacity Utilization</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">{Math.round((totalColonyLoad / TRANSFORMER_CAPACITY) * 100)}%</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">Suspicious Houses</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-warning">{suspiciousHouses.length}</div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Connection Comparison by House</CardTitle>
            <CardDescription>Current vs Recommended connections</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="houseId" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="current" fill="hsl(var(--primary))" name="Current (kW)" />
                <Bar dataKey="recommended" fill="hsl(var(--secondary))" name="Recommended (kW)" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Transformer Load Distribution</CardTitle>
            <CardDescription>Colony load vs available capacity</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={loadDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {loadDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Houses Table */}
      <Card>
        <CardHeader>
          <CardTitle>Houses Overview</CardTitle>
          <CardDescription>Detailed view of all houses in the colony</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-2 font-medium">House ID</th>
                  <th className="text-left p-2 font-medium">Current (kW)</th>
                  <th className="text-left p-2 font-medium">Recommended (kW)</th>
                  <th className="text-left p-2 font-medium">Load (kVA)</th>
                  <th className="text-left p-2 font-medium">Status</th>
                  <th className="text-left p-2 font-medium">Flags</th>
                </tr>
              </thead>
              <tbody>
                {houses.map((house) => (
                  <tr 
                    key={house.houseId} 
                    className="border-b hover:bg-muted/50 cursor-pointer"
                    onClick={() => handleHouseClick(house)}
                  >
                    <td className="p-2 font-medium">{house.houseId}</td>
                    <td className="p-2">{house.currentConnection}</td>
                    <td className="p-2">{house.recommendedConnection}</td>
                    <td className="p-2">{house.totalLoad}</td>
                    <td className="p-2">
                      {house.currentConnection >= house.recommendedConnection ? (
                        <Badge className="bg-success text-success-foreground">Adequate</Badge>
                      ) : (
                        <Badge variant="destructive">Under-sized</Badge>
                      )}
                    </td>
                    <td className="p-2">
                      {house.suspiciousFlag && (
                        <Badge className="bg-warning text-warning-foreground">Theft Risk</Badge>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Future Scope */}
      <Card className="bg-accent/50 border-dashed">
        <CardHeader>
          <CardTitle className="text-accent-foreground">🚀 Future Enhancements</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <h4 className="font-medium mb-2">Machine Learning Integration</h4>
              <ul className="space-y-1 text-muted-foreground">
                <li>• Predictive load forecasting</li>
                <li>• Automatic theft detection algorithms</li>
                <li>• Demand pattern analysis</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-2">Smart Meter Integration</h4>
              <ul className="space-y-1 text-muted-foreground">
                <li>• Real-time energy monitoring</li>
                <li>• Automated data collection</li>
                <li>• IoT device management</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* House Details Modal */}
      <Dialog open={isHouseModalOpen} onOpenChange={setIsHouseModalOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>House Details - {selectedHouse?.houseId}</DialogTitle>
            <DialogDescription>
              Complete appliance breakdown and energy consumption details
            </DialogDescription>
          </DialogHeader>
          {selectedHouse && (
            <div className="space-y-4">
              {/* Summary Cards */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <div className="bg-accent/30 p-3 rounded-lg text-center">
                  <div className="text-sm text-muted-foreground">Current</div>
                  <div className="text-lg font-bold text-primary">{selectedHouse.currentConnection} kW</div>
                </div>
                <div className="bg-accent/30 p-3 rounded-lg text-center">
                  <div className="text-sm text-muted-foreground">Recommended</div>
                  <div className="text-lg font-bold text-secondary">{selectedHouse.recommendedConnection} kW</div>
                </div>
                <div className="bg-accent/30 p-3 rounded-lg text-center">
                  <div className="text-sm text-muted-foreground">Total Load</div>
                  <div className="text-lg font-bold">{selectedHouse.totalLoad} kVA</div>
                </div>
                <div className="bg-accent/30 p-3 rounded-lg text-center">
                  <div className="text-sm text-muted-foreground">Status</div>
                  <div className="text-lg font-bold">
                    {selectedHouse.suspiciousFlag ? (
                      <Badge className="bg-warning text-warning-foreground">⚠️ Flagged</Badge>
                    ) : selectedHouse.currentConnection >= selectedHouse.recommendedConnection ? (
                      <Badge className="bg-success text-success-foreground">✓ Good</Badge>
                    ) : (
                      <Badge variant="destructive">⚠ Under-sized</Badge>
                    )}
                  </div>
                </div>
              </div>

              {/* Appliances Table */}
              <div>
                <h3 className="text-lg font-semibold mb-3">Appliances Breakdown</h3>
                <div className="border rounded-lg overflow-hidden">
                  <table className="w-full">
                    <thead className="bg-muted/50">
                      <tr>
                        <th className="text-left p-3 font-medium">Appliance</th>
                        <th className="text-left p-3 font-medium">Qty</th>
                        <th className="text-left p-3 font-medium">Wattage</th>
                        <th className="text-left p-3 font-medium">Hours/Day</th>
                        <th className="text-left p-3 font-medium">Daily kWh</th>
                      </tr>
                    </thead>
                    <tbody>
                      {selectedHouse.appliances.map((appliance, index) => (
                        <tr key={index} className="border-t">
                          <td className="p-3 font-medium">{appliance.name}</td>
                          <td className="p-3">{appliance.quantity}</td>
                          <td className="p-3">{appliance.wattage}W</td>
                          <td className="p-3">{appliance.hours}h</td>
                          <td className="p-3 font-medium">
                            {((appliance.quantity * appliance.wattage * appliance.hours) / 1000).toFixed(1)} kWh
                          </td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot className="bg-muted/30 border-t">
                      <tr>
                        <td colSpan={4} className="p-3 font-bold">Total Daily Consumption</td>
                        <td className="p-3 font-bold text-primary">
                          {selectedHouse.appliances.reduce((sum, app) => 
                            sum + (app.quantity * app.wattage * app.hours) / 1000, 0
                          ).toFixed(1)} kWh
                        </td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}