import { useParams, useNavigate } from '@tanstack/react-router';
import { useInternetIdentity } from '../../hooks/useInternetIdentity';
import { useGetMyChecklistItems, useMarkChecklistItemCompleted, useAddChecklistItem } from '../../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { ArrowLeft } from 'lucide-react';
import { stage1Modules, stage2Modules } from '../../data/modules/stage1-2';
import { stage3Modules, stage4Modules } from '../../data/modules/stage3-4';
import { stage5Modules, stage6Modules } from '../../data/modules/stage5-6';
import { toast } from 'sonner';
import { useEffect } from 'react';

const allModules = {
  ...stage1Modules,
  ...stage2Modules,
  ...stage3Modules,
  ...stage4Modules,
  ...stage5Modules,
  ...stage6Modules,
};

export default function StageModulePage() {
  const { stageId } = useParams({ from: '/stage/$stageId' });
  const navigate = useNavigate();
  const { identity } = useInternetIdentity();
  const { data: checklistItems = [], isLoading } = useGetMyChecklistItems();
  const markCompleted = useMarkChecklistItemCompleted();
  const addChecklistItem = useAddChecklistItem();

  const isAuthenticated = !!identity;
  const module = allModules[stageId as keyof typeof allModules];

  useEffect(() => {
    if (module && isAuthenticated && checklistItems.length === 0) {
      module.checklists.forEach((item) => {
        addChecklistItem.mutate(item);
      });
    }
  }, [module, isAuthenticated, checklistItems.length]);

  if (!module) {
    return (
      <div className="text-center space-y-4">
        <h1 className="text-2xl font-bold">Module Not Found</h1>
        <Button onClick={() => navigate({ to: '/dashboard' })}>Return to Dashboard</Button>
      </div>
    );
  }

  const handleChecklistToggle = async (itemId: string, currentlyCompleted: boolean) => {
    if (!isAuthenticated) {
      toast.error('Please log in to save your progress');
      return;
    }

    if (!currentlyCompleted) {
      try {
        await markCompleted.mutateAsync(itemId);
        toast.success('Progress saved!');
      } catch (error) {
        console.error('Error marking item completed:', error);
        toast.error('Failed to save progress');
      }
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <Button variant="ghost" onClick={() => navigate({ to: '/dashboard' })} className="mb-4">
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Dashboard
      </Button>

      <div>
        <h1 className="text-3xl font-bold mb-2">{module.title}</h1>
        <p className="text-lg text-muted-foreground">{module.description}</p>
      </div>

      <div className="space-y-6">
        {module.sections.map((section, index) => (
          <Card key={index}>
            <CardHeader>
              <CardTitle>{section.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">{section.content}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Action Checklist</CardTitle>
          <CardDescription>
            {isAuthenticated ? 'Track your progress through this module' : 'Log in to save your progress'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <p className="text-muted-foreground">Loading checklist...</p>
          ) : (
            <div className="space-y-3">
              {module.checklists.map((item) => {
                const savedItem = checklistItems.find((ci) => ci.id === item.id);
                const isCompleted = savedItem?.completed || false;

                return (
                  <div key={item.id} className="flex items-start gap-3">
                    <Checkbox
                      id={item.id}
                      checked={isCompleted}
                      onCheckedChange={() => handleChecklistToggle(item.id, isCompleted)}
                      disabled={!isAuthenticated || isCompleted}
                    />
                    <label
                      htmlFor={item.id}
                      className={`text-sm leading-relaxed cursor-pointer ${
                        isCompleted ? 'line-through text-muted-foreground' : ''
                      }`}
                    >
                      {item.description}
                    </label>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
