import { useDriver } from '../../hooks/useDrivers';
import { useVacancies } from '../../hooks/useVacancies';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Loader2, User, Award, Calendar, Briefcase, CheckCircle2 } from 'lucide-react';

interface DriverDetailProps {
  driverId: bigint;
}

export function DriverDetail({ driverId }: DriverDetailProps) {
  const { data: driver, isLoading } = useDriver(driverId);
  const { data: vacancies } = useVacancies();

  if (isLoading) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </CardContent>
      </Card>
    );
  }

  if (!driver) {
    return (
      <Card>
        <CardContent className="py-12 text-center text-muted-foreground">
          Driver not found
        </CardContent>
      </Card>
    );
  }

  const assignedVacancy = vacancies?.find(v => v.assignedDriverId?.toString() === driver.id.toString());

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <User className="h-5 w-5" />
          Driver Details
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Basic Info */}
        <div className="space-y-4">
          <div>
            <div className="text-sm text-muted-foreground mb-1">Full Name</div>
            <div className="font-medium text-lg">{driver.name}</div>
          </div>

          <Separator />

          <div>
            <div className="text-sm text-muted-foreground mb-2">License Type</div>
            <Badge variant="default" className="text-sm">
              {driver.licenseType}
            </Badge>
          </div>

          <Separator />

          <div className="flex items-center gap-2">
            <Award className="h-4 w-4 text-muted-foreground" />
            <div>
              <div className="text-sm text-muted-foreground">Experience</div>
              <div className="font-medium">{driver.experience.toString()} years</div>
            </div>
          </div>

          <Separator />

          <div className="flex items-center gap-2">
            <CheckCircle2 className={cn(
              'h-4 w-4',
              driver.assigned ? 'text-green-600' : 'text-muted-foreground'
            )} />
            <div>
              <div className="text-sm text-muted-foreground">Assignment Status</div>
              <div className="font-medium">
                {driver.assigned ? (
                  <span className="text-green-600">Assigned</span>
                ) : (
                  <span>Available</span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Assigned Vacancy */}
        {driver.assigned && assignedVacancy && (
          <>
            <Separator />
            <div className="space-y-2">
              <div className="text-sm font-medium flex items-center gap-2">
                <Briefcase className="h-4 w-4" />
                Assigned Vacancy
              </div>
              <Card className="bg-muted/50">
                <CardContent className="pt-4">
                  <div className="space-y-2">
                    <div className="font-medium">{assignedVacancy.position}</div>
                    <div className="text-sm text-muted-foreground">
                      Experience Required: {assignedVacancy.experienceRequired.toString()} years
                    </div>
                  </div>
                </CardContent>
              </Card>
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
