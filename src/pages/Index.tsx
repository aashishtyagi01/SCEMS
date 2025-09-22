import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Zap, Users, BarChart3, Settings } from 'lucide-react';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-card">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-primary flex items-center gap-2">
                <Zap className="h-8 w-8" />
                Smart Colony Energy Management
              </h1>
              <p className="text-muted-foreground mt-2">
                Intelligent energy distribution and monitoring for residential colonies
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Welcome Section */}
          <div className="text-center mb-12">
            <h2 className="text-2xl font-semibold mb-4">Welcome to the Energy Management Portal</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Our smart system helps residents calculate their energy needs and enables administrators 
              to optimize power distribution across the entire colony.
            </p>
          </div>

          {/* Action Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <CardTitle>Resident Portal</CardTitle>
                    <CardDescription>Calculate your energy requirements</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Enter your appliances and usage patterns to get personalized connection recommendations
                  with safety margins and load calculations.
                </p>
                <Link to="/resident">
                  <Button className="w-full">
                    Calculate My Energy Needs
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-secondary/10 rounded-lg">
                    <BarChart3 className="h-6 w-6 text-secondary" />
                  </div>
                  <div>
                    <CardTitle>Admin Dashboard</CardTitle>
                    <CardDescription>Monitor colony energy distribution</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  View real-time energy distribution, detect potential theft, and monitor transformer
                  capacity utilization across all houses.
                </p>
                <Link to="/admin">
                  <Button variant="secondary" className="w-full">
                    Open Admin Dashboard
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="text-center p-4">
              <div className="p-3 bg-primary/10 rounded-full w-12 h-12 mx-auto mb-3 flex items-center justify-center">
                <Zap className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Smart Load Calculation</h3>
              <p className="text-sm text-muted-foreground">
                Automated calculations with 20% safety margins for optimal connection sizing
              </p>
            </div>
            <div className="text-center p-4">
              <div className="p-3 bg-secondary/10 rounded-full w-12 h-12 mx-auto mb-3 flex items-center justify-center">
                <BarChart3 className="h-6 w-6 text-secondary" />
              </div>
              <h3 className="font-semibold mb-2">Real-time Monitoring</h3>
              <p className="text-sm text-muted-foreground">
                Live dashboard with charts and alerts for transformer capacity management
              </p>
            </div>
            <div className="text-center p-4">
              <div className="p-3 bg-warning/10 rounded-full w-12 h-12 mx-auto mb-3 flex items-center justify-center">
                <Settings className="h-6 w-6 text-warning" />
              </div>
              <h3 className="font-semibold mb-2">Theft Detection</h3>
              <p className="text-sm text-muted-foreground">
                AI-powered suspicious usage pattern detection and flagging system
              </p>
            </div>
          </div>

          {/* Status Footer */}
          <div className="text-center text-sm text-muted-foreground bg-muted/30 rounded-lg p-4">
            <p>System Status: ✅ Operational | Last Updated: {new Date().toLocaleString()}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
