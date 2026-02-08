import { useState } from 'react';
import { DriversList } from '../components/drivers/DriversList';
import { DriverDetail } from '../components/drivers/DriverDetail';
import { DriverCreateForm } from '../components/drivers/DriverCreateForm';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';

export function DriversView() {
  const [selectedDriverId, setSelectedDriverId] = useState<bigint | null>(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">Drivers Directory</h2>
          <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Driver
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Driver</DialogTitle>
              </DialogHeader>
              <DriverCreateForm onSuccess={() => setIsCreateOpen(false)} />
            </DialogContent>
          </Dialog>
        </div>
        <DriversList 
          selectedDriverId={selectedDriverId} 
          onSelectDriver={setSelectedDriverId} 
        />
      </div>
      
      <div className="lg:col-span-1">
        {selectedDriverId !== null ? (
          <DriverDetail driverId={selectedDriverId} />
        ) : (
          <div className="bg-card border border-border rounded-lg p-8 text-center text-muted-foreground">
            Select a driver to view details
          </div>
        )}
      </div>
    </div>
  );
}
