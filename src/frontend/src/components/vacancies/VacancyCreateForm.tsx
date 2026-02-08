import { useState } from 'react';
import { useCreateVacancy } from '../../hooks/useVacancies';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';

interface VacancyCreateFormProps {
  onSuccess?: () => void;
}

export function VacancyCreateForm({ onSuccess }: VacancyCreateFormProps) {
  const [position, setPosition] = useState('');
  const [licenseRequired, setLicenseRequired] = useState('');
  const [experienceRequired, setExperienceRequired] = useState('');
  
  const createMutation = useCreateVacancy();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!position || !licenseRequired || !experienceRequired) {
      toast.error('Please fill in all fields');
      return;
    }

    const experienceNum = parseInt(experienceRequired);
    if (isNaN(experienceNum) || experienceNum < 0) {
      toast.error('Please enter a valid experience value');
      return;
    }

    createMutation.mutate(
      {
        position,
        licenseRequired,
        experienceRequired: BigInt(experienceNum)
      },
      {
        onSuccess: () => {
          toast.success('Vacancy posted successfully!');
          setPosition('');
          setLicenseRequired('');
          setExperienceRequired('');
          onSuccess?.();
        },
        onError: (error) => {
          toast.error(`Failed to post vacancy: ${error.message}`);
        }
      }
    );
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="position">Position / Job Title</Label>
        <Input
          id="position"
          placeholder="e.g., Delivery Driver, Long-haul Truck Driver"
          value={position}
          onChange={(e) => setPosition(e.target.value)}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="licenseRequired">License Type Required</Label>
        <Select value={licenseRequired} onValueChange={setLicenseRequired}>
          <SelectTrigger id="licenseRequired">
            <SelectValue placeholder="Select license type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Four-wheeler">Four-wheeler</SelectItem>
            <SelectItem value="Truck">Truck</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="experienceRequired">Minimum Years of Experience</Label>
        <Input
          id="experienceRequired"
          type="number"
          min="0"
          placeholder="Enter minimum years required"
          value={experienceRequired}
          onChange={(e) => setExperienceRequired(e.target.value)}
        />
      </div>

      <Button type="submit" className="w-full" disabled={createMutation.isPending}>
        {createMutation.isPending ? (
          <>
            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
            Posting Vacancy...
          </>
        ) : (
          'Post Vacancy'
        )}
      </Button>
    </form>
  );
}
