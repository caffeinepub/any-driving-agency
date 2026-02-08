import { useVacancy } from '../../hooks/useVacancies';
import { useDrivers } from '../../hooks/useDrivers';
import { useAssignDriver } from '../../hooks/useAssignments';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Loader2, Briefcase, Award, User, CheckCircle2, Users } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

interface VacancyDetailProps {
  vacancyId: bigint;
}

export function VacancyDetail({ vacancyId }: VacancyDetailProps) {
  const { data: vacancy, isLoading } = useVacancy(vacancyId);
  const { data: drivers } = useDrivers();
  const assignMutation = useAssignDriver();
  const [showMatching, setShowMatching] = useState(false);

  if (isLoading) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </CardContent>
      </Card>
    );
  }

  if (!vacancy) {
    return (
      <Card>
        <CardContent className="py-12 text-center text-muted-foreground">
          Vacancy not found
        </CardContent>
      </Card>
    );
  }

  const isOpen = !vacancy.assignedDriverId;
  const assignedDriver = drivers?.find(d => d.id.toString() === vacancy.assignedDriverId?.toString());
  
  const matchingDrivers = drivers?.filter(d => 
    !d.assigned && 
    d.licenseType === vacancy.licenseRequired &&
    d.experience >= vacancy.experienceRequired
  ) || [];

  const handleAssign = (driverId: bigint) => {
    assignMutation.mutate(
      { driverId, vacancyId },
      {
        onSuccess: () => {
          toast.success('Driver assigned successfully!');
          setShowMatching(false);
        },
        onError: (error) => {
          toast.error(`Assignment failed: ${error.message}`);
        }
      }
    );
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Briefcase className="h-5 w-5" />
          Vacancy Details
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Basic Info */}
        <div className="space-y-4">
          <div>
            <div className="text-sm text-muted-foreground mb-1">Position</div>
            <div className="font-medium text-lg">{vacancy.position}</div>
          </div>

          <Separator />

          <div>
            <div className="text-sm text-muted-foreground mb-2">License Required</div>
            <Badge variant="default" className="text-sm">
              {vacancy.licenseRequired}
            </Badge>
          </div>

          <Separator />

          <div className="flex items-center gap-2">
            <Award className="h-4 w-4 text-muted-foreground" />
            <div>
              <div className="text-sm text-muted-foreground">Experience Required</div>
              <div className="font-medium">{vacancy.experienceRequired.toString()} years</div>
            </div>
          </div>

          <Separator />

          <div className="flex items-center gap-2">
            <CheckCircle2 className={cn(
              'h-4 w-4',
              isOpen ? 'text-orange-600' : 'text-green-600'
            )} />
            <div>
              <div className="text-sm text-muted-foreground">Status</div>
              <div className="font-medium">
                {isOpen ? (
                  <span className="text-orange-600">Open</span>
                ) : (
                  <span className="text-green-600">Closed</span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Assigned Driver */}
        {!isOpen && assignedDriver && (
          <>
            <Separator />
            <div className="space-y-2">
              <div className="text-sm font-medium flex items-center gap-2">
                <User className="h-4 w-4" />
                Assigned Driver
              </div>
              <Card className="bg-muted/50">
                <CardContent className="pt-4">
                  <div className="space-y-2">
                    <div className="font-medium">{assignedDriver.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {assignedDriver.experience.toString()} years experience
                    </div>
                    <Badge variant="outline">{assignedDriver.licenseType}</Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          </>
        )}

        {/* Find Matching Drivers */}
        {isOpen && (
          <>
            <Separator />
            <div className="space-y-3">
              <Button 
                onClick={() => setShowMatching(!showMatching)} 
                variant="outline" 
                className="w-full"
              >
                <Users className="h-4 w-4 mr-2" />
                {showMatching ? 'Hide' : 'Find'} Matching Drivers ({matchingDrivers.length})
              </Button>

              {showMatching && (
                <div className="space-y-2">
                  {matchingDrivers.length === 0 ? (
                    <div className="text-sm text-muted-foreground text-center py-4">
                      No matching drivers available
                    </div>
                  ) : (
                    matchingDrivers.map(driver => (
                      <Card key={driver.id.toString()} className="bg-muted/50">
                        <CardContent className="pt-4">
                          <div className="flex items-center justify-between">
                            <div>
                              <div className="font-medium">{driver.name}</div>
                              <div className="text-sm text-muted-foreground">
                                {driver.experience.toString()} years exp.
                              </div>
                            </div>
                            <Button 
                              size="sm" 
                              onClick={() => handleAssign(driver.id)}
                              disabled={assignMutation.isPending}
                            >
                              {assignMutation.isPending ? (
                                <Loader2 className="h-4 w-4 animate-spin" />
                              ) : (
                                'Assign'
                              )}
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))
                  )}
                </div>
              )}
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(' ');
}
