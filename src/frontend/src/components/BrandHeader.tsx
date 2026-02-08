import { Truck } from 'lucide-react';

export function BrandHeader() {
  return (
    <header className="border-b border-border bg-card">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center gap-3">
          <img 
            src="/assets/generated/any-driving-agency-logo.dim_512x512.png" 
            alt="Any Driving Agency Logo" 
            className="h-12 w-12 object-contain"
          />
          <div>
            <h1 className="text-2xl font-bold text-foreground">Any Driving Agency</h1>
            <p className="text-sm text-muted-foreground">Professional Driver Placement</p>
          </div>
        </div>
      </div>
    </header>
  );
}
