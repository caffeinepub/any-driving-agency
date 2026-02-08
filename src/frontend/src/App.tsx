import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BrandHeader } from './components/BrandHeader';
import { HeroBanner } from './components/HeroBanner';
import { DriversView } from './views/DriversView';
import { VacanciesView } from './views/VacanciesView';
import { MatchFillView } from './views/MatchFillView';
import { Toaster } from '@/components/ui/sonner';

function App() {
  const [activeTab, setActiveTab] = useState('drivers');

  return (
    <div className="min-h-screen bg-background">
      <BrandHeader />
      
      <main className="container mx-auto px-4 py-6">
        <HeroBanner />
        
        <Tabs value={activeTab} onValueChange={setActiveTab} className="mt-8">
          <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-3 mb-8">
            <TabsTrigger value="drivers">Drivers</TabsTrigger>
            <TabsTrigger value="vacancies">Vacancies</TabsTrigger>
            <TabsTrigger value="match">Match & Fill</TabsTrigger>
          </TabsList>
          
          <TabsContent value="drivers">
            <DriversView />
          </TabsContent>
          
          <TabsContent value="vacancies">
            <VacanciesView />
          </TabsContent>
          
          <TabsContent value="match">
            <MatchFillView />
          </TabsContent>
        </Tabs>
      </main>
      
      <footer className="mt-16 border-t border-border py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          © 2026. Built with ❤️ using{' '}
          <a 
            href="https://caffeine.ai" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-accent-foreground hover:underline"
          >
            caffeine.ai
          </a>
        </div>
      </footer>
      
      <Toaster />
    </div>
  );
}

export default App;
