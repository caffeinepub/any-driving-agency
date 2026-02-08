import { useState, useMemo } from 'react';
import { useDrivers } from '../../hooks/useDrivers';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Search, Loader2, User, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface DriversListProps {
  selectedDriverId: bigint | null;
  onSelectDriver: (id: bigint) => void;
}

export function DriversList({ selectedDriverId, onSelectDriver }: DriversListProps) {
  const { data: drivers, isLoading } = useDrivers();
  const [searchTerm, setSearchTerm] = useState('');
  const [licenseFilter, setLicenseFilter] = useState<string>('all');

  const filteredDrivers = useMemo(() => {
    if (!drivers) return [];
    
    return drivers.filter(driver => {
      const matchesSearch = 
        driver.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        driver.licenseType.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesLicense = 
        licenseFilter === 'all' || driver.licenseType === licenseFilter;
      
      return matchesSearch && matchesLicense;
    });
  }, [drivers, searchTerm, licenseFilter]);

  if (isLoading) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by name or license..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={licenseFilter} onValueChange={setLicenseFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Filter by license type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All License Types</SelectItem>
                <SelectItem value="Four-wheeler">Four-wheeler</SelectItem>
                <SelectItem value="Truck">Truck</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Drivers List */}
      <div className="space-y-2">
        {filteredDrivers.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center text-muted-foreground">
              No drivers found
            </CardContent>
          </Card>
        ) : (
          filteredDrivers.map(driver => (
            <Card
              key={driver.id.toString()}
              className={cn(
                'cursor-pointer transition-colors hover:bg-accent/50',
                selectedDriverId?.toString() === driver.id.toString() && 'bg-accent border-accent-foreground'
              )}
              onClick={() => onSelectDriver(driver.id)}
            >
              <CardContent className="py-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
                      <User className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <div>
                      <div className="font-medium flex items-center gap-2">
                        {driver.name}
                        {driver.assigned && (
                          <CheckCircle2 className="h-4 w-4 text-green-600" />
                        )}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {driver.experience.toString()} years experience
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={driver.assigned ? 'secondary' : 'default'}>
                      {driver.licenseType}
                    </Badge>
                    {driver.assigned && (
                      <Badge variant="outline" className="text-green-600 border-green-600">
                        Assigned
                      </Badge>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
