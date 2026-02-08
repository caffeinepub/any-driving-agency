import { useState, useMemo } from 'react';
import { useVacancies } from '../../hooks/useVacancies';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Search, Loader2, Briefcase, CheckCircle2, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';

interface VacanciesListProps {
  selectedVacancyId: bigint | null;
  onSelectVacancy: (id: bigint) => void;
}

export function VacanciesList({ selectedVacancyId, onSelectVacancy }: VacanciesListProps) {
  const { data: vacancies, isLoading } = useVacancies();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [licenseFilter, setLicenseFilter] = useState<string>('all');

  const filteredVacancies = useMemo(() => {
    if (!vacancies) return [];
    
    return vacancies.filter(vacancy => {
      const matchesSearch = 
        vacancy.position.toLowerCase().includes(searchTerm.toLowerCase()) ||
        vacancy.licenseRequired.toLowerCase().includes(searchTerm.toLowerCase());
      
      const isOpen = !vacancy.assignedDriverId;
      const matchesStatus = 
        statusFilter === 'all' || 
        (statusFilter === 'open' && isOpen) ||
        (statusFilter === 'closed' && !isOpen);
      
      const matchesLicense = 
        licenseFilter === 'all' || vacancy.licenseRequired === licenseFilter;
      
      return matchesSearch && matchesStatus && matchesLicense;
    });
  }, [vacancies, searchTerm, statusFilter, licenseFilter]);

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
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search vacancies..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="open">Open</SelectItem>
                <SelectItem value="closed">Closed</SelectItem>
              </SelectContent>
            </Select>
            <Select value={licenseFilter} onValueChange={setLicenseFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Filter by license" />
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

      {/* Vacancies List */}
      <div className="space-y-2">
        {filteredVacancies.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center text-muted-foreground">
              No vacancies found
            </CardContent>
          </Card>
        ) : (
          filteredVacancies.map(vacancy => {
            const isOpen = !vacancy.assignedDriverId;
            return (
              <Card
                key={vacancy.id.toString()}
                className={cn(
                  'cursor-pointer transition-colors hover:bg-accent/50',
                  selectedVacancyId?.toString() === vacancy.id.toString() && 'bg-accent border-accent-foreground'
                )}
                onClick={() => onSelectVacancy(vacancy.id)}
              >
                <CardContent className="py-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
                        <Briefcase className="h-5 w-5 text-muted-foreground" />
                      </div>
                      <div>
                        <div className="font-medium flex items-center gap-2">
                          {vacancy.position}
                          {isOpen ? (
                            <Clock className="h-4 w-4 text-orange-600" />
                          ) : (
                            <CheckCircle2 className="h-4 w-4 text-green-600" />
                          )}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {vacancy.experienceRequired.toString()} years experience required
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="default">
                        {vacancy.licenseRequired}
                      </Badge>
                      <Badge 
                        variant={isOpen ? 'default' : 'secondary'}
                        className={isOpen ? 'bg-orange-600 hover:bg-orange-700' : 'text-green-600 border-green-600'}
                      >
                        {isOpen ? 'Open' : 'Closed'}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })
        )}
      </div>
    </div>
  );
}
