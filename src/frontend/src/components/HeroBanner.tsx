export function HeroBanner() {
  return (
    <div className="relative overflow-hidden rounded-lg bg-card border border-border">
      <img 
        src="/assets/generated/any-driving-agency-hero.dim_1600x600.png" 
        alt="Any Driving Agency" 
        className="w-full h-48 object-cover opacity-60"
      />
      <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-r from-background/80 to-background/40">
        <div className="text-center px-4">
          <h2 className="text-3xl font-bold text-foreground mb-2">
            Connect Drivers with Opportunities
          </h2>
          <p className="text-muted-foreground max-w-2xl">
            Manage your driver directory and fill vacancies efficiently with our comprehensive placement platform.
          </p>
        </div>
      </div>
    </div>
  );
}
