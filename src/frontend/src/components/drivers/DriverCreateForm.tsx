import { useState } from 'react';
import { useCreateDriver } from '../../hooks/useDrivers';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';

interface DriverCreateFormProps {
  onSuccess?: () => void;
}

export function DriverCreateForm({ onSuccess }: DriverCreateFormProps) {
  const [name, setName] = useState('');
  const [licenseType, setLicenseType] = useState('');
  const [experience, setExperience] = useState('');
  
  const createMutation = useCreateDriver();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name || !licenseType || !experience) {
      toast.error('Please fill in all fields');
      return;
    }

    const experienceNum = parseInt(experience);
    if (isNaN(experienceNum) || experienceNum < 0) {
      toast.error('Please enter a valid experience value');
      return;
    }

    createMutation.mutate(
      {
        name,
        licenseType,
        experience: BigInt(experienceNum)
      },
      {
        onSuccess: () => {
          toast.success('Driver added successfully!');
          setName('');
          setLicenseType('');
          setExperience('');
          onSuccess?.();
        },
        onError: (error) => {
          toast.error(`Failed to add driver: ${error.message}`);
        }
      }
    );
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="name">Full Name</Label>
        <Input
          id="name"
          placeholder="Enter driver's full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="licenseType">License Type</Label>
        <Select value={licenseType} onValueChange={setLicenseType}>
          <SelectTrigger id="licenseType">
            <SelectValue placeholder="Select license type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Four-wheeler">Four-wheeler</SelectItem>
            <SelectItem value="Truck">Truck</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="experience">Years of Experience</Label>
        <Input
          id="experience"
          type="number"
          min="0"
          placeholder="Enter years of experience"
          value={experience}
          onChange={(e) => setExperience(e.target.value)}
        />
      </div>

      <Button type="submit" className="w-full" disabled={createMutation.isPending}>
        {createMutation.isPending ? (
          <>
            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
            Adding Driver...
          </>
        ) : (
          'Add Driver'
        )}
      </Button>
    </form>
  );
}
