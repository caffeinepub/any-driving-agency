import { useState } from 'react';
import { VacanciesList } from '../components/vacancies/VacanciesList';
import { VacancyDetail } from '../components/vacancies/VacancyDetail';
import { VacancyCreateForm } from '../components/vacancies/VacancyCreateForm';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';

export function VacanciesView() {
  const [selectedVacancyId, setSelectedVacancyId] = useState<bigint | null>(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">Job Vacancies</h2>
          <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Post Vacancy
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Post New Vacancy</DialogTitle>
              </DialogHeader>
              <VacancyCreateForm onSuccess={() => setIsCreateOpen(false)} />
            </DialogContent>
          </Dialog>
        </div>
        <VacanciesList 
          selectedVacancyId={selectedVacancyId} 
          onSelectVacancy={setSelectedVacancyId} 
        />
      </div>
      
      <div className="lg:col-span-1">
        {selectedVacancyId !== null ? (
          <VacancyDetail vacancyId={selectedVacancyId} />
        ) : (
          <div className="bg-card border border-border rounded-lg p-8 text-center text-muted-foreground">
            Select a vacancy to view details
          </div>
        )}
      </div>
    </div>
  );
}
