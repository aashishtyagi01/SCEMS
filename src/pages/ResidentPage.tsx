import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import ResidentForm from '@/components/ResidentForm';

export default function ResidentPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Link to="/">
              <Button variant="outline" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Button>
            </Link>
            <div>
              <h1 className="text-xl font-semibold">Resident Energy Calculator</h1>
              <p className="text-sm text-muted-foreground">Calculate your household energy requirements</p>
            </div>
          </div>
        </div>
      </div>
      <ResidentForm />
    </div>
  );
}