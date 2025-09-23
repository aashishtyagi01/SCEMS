import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Zap, Users, BarChart3, Settings, ArrowRight } from 'lucide-react';
import heroImage from '@/assets/colony-street-bg.jpg';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section with Background */}
      <div className="relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/90 to-background/95" />
        <div className="relative">
          <div className="container mx-auto px-4 py-12">
            <div className="text-center max-w-4xl mx-auto">
              <div className="flex items-center justify-center gap-3 mb-6">
                <div className="p-3 bg-gradient-to-r from-primary to-secondary rounded-full shadow-lg">
                  <Zap className="h-10 w-10 text-white" />
                </div>
              </div>
              <h1 className="text-5xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-4">
                Smart Colony Energy Management
              </h1>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                Intelligent energy distribution and monitoring for residential colonies with AI-powered optimization
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link to="/resident">
                  <Button size="lg" className="group shadow-lg hover:shadow-xl transition-all duration-300">
                    Get Started
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link to="/admin">
                  <Button variant="outline" size="lg" className="shadow-lg hover:shadow-xl transition-all duration-300">
                    Admin Portal
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          {/* Action Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <Card className="group hover:shadow-2xl transition-all duration-300 border-0 bg-gradient-to-br from-card to-card/50 backdrop-blur-sm">
              <CardHeader className="pb-4">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-gradient-to-r from-primary to-primary/80 rounded-xl shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <Users className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-xl">Resident Portal</CardTitle>
                    <CardDescription className="text-base">Calculate your energy requirements</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Enter your appliances and usage patterns to get personalized connection recommendations
                  with safety margins and load calculations.
                </p>
                <Link to="/resident">
                  <Button className="w-full group/button shadow-lg hover:shadow-xl transition-all duration-300">
                    Calculate My Energy Needs
                    <ArrowRight className="ml-2 h-4 w-4 group-hover/button:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-2xl transition-all duration-300 border-0 bg-gradient-to-br from-card to-card/50 backdrop-blur-sm">
              <CardHeader className="pb-4">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-gradient-to-r from-secondary to-secondary/80 rounded-xl shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <BarChart3 className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-xl">Admin Dashboard</CardTitle>
                    <CardDescription className="text-base">Monitor colony energy distribution</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  View real-time energy distribution, detect potential theft, and monitor transformer
                  capacity utilization across all houses.
                </p>
                <Link to="/admin">
                  <Button variant="secondary" className="w-full group/button shadow-lg hover:shadow-xl transition-all duration-300">
                    Open Admin Dashboard
                    <ArrowRight className="ml-2 h-4 w-4 group-hover/button:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="text-center p-8 bg-gradient-to-br from-card to-card/50 rounded-2xl border border-border/50 hover:shadow-lg transition-all duration-300 group">
              <div className="p-4 bg-gradient-to-r from-primary to-primary/80 rounded-2xl w-16 h-16 mx-auto mb-6 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Zap className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-bold text-lg mb-3">Smart Load Calculation</h3>
              <p className="text-muted-foreground leading-relaxed">
                Automated calculations with 20% safety margins for optimal connection sizing and efficiency
              </p>
            </div>
            <div className="text-center p-8 bg-gradient-to-br from-card to-card/50 rounded-2xl border border-border/50 hover:shadow-lg transition-all duration-300 group">
              <div className="p-4 bg-gradient-to-r from-secondary to-secondary/80 rounded-2xl w-16 h-16 mx-auto mb-6 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                <BarChart3 className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-bold text-lg mb-3">Real-time Monitoring</h3>
              <p className="text-muted-foreground leading-relaxed">
                Live dashboard with charts and alerts for transformer capacity management and optimization
              </p>
            </div>
            <div className="text-center p-8 bg-gradient-to-br from-card to-card/50 rounded-2xl border border-border/50 hover:shadow-lg transition-all duration-300 group">
              <div className="p-4 bg-gradient-to-r from-warning to-warning/80 rounded-2xl w-16 h-16 mx-auto mb-6 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Settings className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-bold text-lg mb-3">Theft Detection</h3>
              <p className="text-muted-foreground leading-relaxed">
                AI-powered suspicious usage pattern detection and automated flagging system for security
              </p>
            </div>
          </div>

          {/* Status Footer */}
          <div className="text-center bg-gradient-to-r from-muted/50 to-muted/30 rounded-2xl p-6 border border-border/50 shadow-lg">
            <div className="flex items-center justify-center gap-2 text-success font-medium mb-2">
              <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
              System Status: Operational
            </div>
            <p className="text-sm text-muted-foreground">Last Updated: {new Date().toLocaleString()}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
