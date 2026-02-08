import { useState } from 'react';
import { useVacancies } from '../hooks/useVacancies';
import { useDrivers } from '../hooks/useDrivers';
import { useAssignDriver } from '../hooks/useAssignments';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Loader2, CheckCircle2, Briefcase, User } from 'lucide-react';
import { toast } from 'sonner';

export function MatchFillView() {
  const [selectedVacancyId, setSelectedVacancyId] = useState<string>('');
  const [selectedDriverId, setSelectedDriverId] = useState<string>('');
  
  const { data: vacancies, isLoading: vacanciesLoading } = useVacancies();
  const { data: drivers, isLoading: driversLoading } = useDrivers();
  const assignMutation = useAssignDriver();

  const openVacancies = vacancies?.filter(v => !v.assignedDriverId) || [];
  const selectedVacancy = vacancies?.find(v => v.id.toString() === selectedVacancyId);
  
  const matchingDrivers = drivers?.filter(d => 
    !d.assigned && 
    selectedVacancy && 
    d.licenseType === selectedVacancy.licenseRequired
  ) || [];

  const handleAssign = () => {
    if (!selectedVacancyId || !selectedDriverId) {
      toast.error('Please select both a vacancy and a driver');
      return;
    }

    assignMutation.mutate(
      {
        driverId: BigInt(selectedDriverId),
        vacancyId: BigInt(selectedVacancyId)
      },
      {
        onSuccess: () => {
          toast.success('Driver successfully assigned to vacancy!');
          setSelectedVacancyId('');
          setSelectedDriverId('');
        },
        onError: (error) => {
          toast.error(`Assignment failed: ${error.message}`);
        }
      }
    );
  };

  if (vacanciesLoading || driversLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Briefcase className="h-5 w-5" />
            Match & Fill Vacancy
          </CardTitle>
          <CardDescription>
            Select an open vacancy and assign a matching driver
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Step 1: Select Vacancy */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Step 1: Select Open Vacancy</label>
            <Select value={selectedVacancyId} onValueChange={setSelectedVacancyId}>
              <SelectTrigger>
                <SelectValue placeholder="Choose a vacancy..." />
              </SelectTrigger>
              <SelectContent>
                {openVacancies.length === 0 ? (
                  <div className="p-2 text-sm text-muted-foreground">No open vacancies</div>
                ) : (
                  openVacancies.map(vacancy => (
                    <SelectItem key={vacancy.id.toString()} value={vacancy.id.toString()}>
                      {vacancy.position} - {vacancy.licenseRequired}
                    </SelectItem>
                  ))
                )}
              </SelectContent>
            </Select>
          </div>

          {/* Vacancy Details */}
          {selectedVacancy && (
            <Card className="bg-muted/50">
              <CardContent className="pt-6">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Position:</span>
                    <span className="text-sm">{selectedVacancy.position}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">License Required:</span>
                    <Badge variant="outline">{selectedVacancy.licenseRequired}</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Experience Required:</span>
                    <span className="text-sm">{selectedVacancy.experienceRequired.toString()} years</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 2: Select Driver */}
          {selectedVacancy && (
            <div className="space-y-2">
              <label className="text-sm font-medium">
                Step 2: Select Matching Driver ({matchingDrivers.length} available)
              </label>
              <Select value={selectedDriverId} onValueChange={setSelectedDriverId}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose a driver..." />
                </SelectTrigger>
                <SelectContent>
                  {matchingDrivers.length === 0 ? (
                    <div className="p-2 text-sm text-muted-foreground">
                      No available drivers with {selectedVacancy.licenseRequired} license
                    </div>
                  ) : (
                    matchingDrivers.map(driver => (
                      <SelectItem key={driver.id.toString()} value={driver.id.toString()}>
                        {driver.name} - {driver.experience.toString()} years exp.
                      </SelectItem>
                    ))
                  )}
                </SelectContent>
              </Select>
            </div>
          )}

          {/* Selected Driver Details */}
          {selectedDriverId && drivers && (
            <Card className="bg-muted/50">
              <CardContent className="pt-6">
                {(() => {
                  const driver = drivers.find(d => d.id.toString() === selectedDriverId);
                  if (!driver) return null;
                  return (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Driver:</span>
                        <span className="text-sm">{driver.name}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">License Type:</span>
                        <Badge variant="outline">{driver.licenseType}</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Experience:</span>
                        <span className="text-sm">{driver.experience.toString()} years</span>
                      </div>
                    </div>
                  );
                })()}
              </CardContent>
            </Card>
          )}

          {/* Assign Button */}
          <Button 
            onClick={handleAssign} 
            disabled={!selectedVacancyId || !selectedDriverId || assignMutation.isPending}
            className="w-full"
            size="lg"
          >
            {assignMutation.isPending ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Assigning...
              </>
            ) : (
              <>
                <CheckCircle2 className="h-4 w-4 mr-2" />
                Assign Driver to Vacancy
              </>
            )}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
