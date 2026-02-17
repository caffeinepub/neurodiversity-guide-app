import { useNavigate } from '@tanstack/react-router';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetProgressTrackerData, useGetMyChecklistItems, useGetMyGuidedTools } from '../hooks/useQueries';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { TrendingUp, CheckCircle2, Target } from 'lucide-react';

export default function ProgressPage() {
  const { identity } = useInternetIdentity();
  const navigate = useNavigate();
  const { data: progressData, isLoading: progressLoading } = useGetProgressTrackerData();
  const { data: checklistItems = [] } = useGetMyChecklistItems();
  const { data: guidedTools = [] } = useGetMyGuidedTools();

  const isAuthenticated = !!identity;

  if (!isAuthenticated) {
    return (
      <div className="max-w-2xl mx-auto text-center space-y-6">
        <TrendingUp className="h-16 w-16 mx-auto text-primary" />
        <h1 className="text-3xl font-bold">Progress Tracker</h1>
        <p className="text-lg text-muted-foreground">Please log in to track your progress and milestones.</p>
        <Button onClick={() => navigate({ to: '/' })}>Go to Home</Button>
      </div>
    );
  }

  if (progressLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="text-muted-foreground">Loading your progress...</p>
        </div>
      </div>
    );
  }

  const completedChecklists = checklistItems.filter((item) => item.completed).length;
  const totalChecklists = checklistItems.length;
  const checklistProgress = totalChecklists > 0 ? (completedChecklists / totalChecklists) * 100 : 0;

  const completedTools = guidedTools.filter((tool) => tool.completed).length;
  const totalTools = guidedTools.length;
  const toolProgress = totalTools > 0 ? (completedTools / totalTools) * 100 : 0;

  const overallProgress = ((completedChecklists + completedTools) / (totalChecklists + totalTools || 1)) * 100;

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex items-center gap-3">
        <TrendingUp className="h-8 w-8 text-primary" />
        <h1 className="text-3xl font-bold">Your Progress</h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Overall Progress</CardTitle>
          <CardDescription>Your journey through the Neurodiversity Guide</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-sm font-medium">Overall Completion</span>
              <span className="text-sm text-muted-foreground">{Math.round(overallProgress)}%</span>
            </div>
            <Progress value={overallProgress} className="h-3" />
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CheckCircle2 className="h-6 w-6 mb-2 text-primary" />
            <CardTitle>Checklist Items</CardTitle>
            <CardDescription>
              {completedChecklists} of {totalChecklists} completed
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Progress value={checklistProgress} className="h-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <Target className="h-6 w-6 mb-2 text-primary" />
            <CardTitle>Interactive Tools</CardTitle>
            <CardDescription>
              {completedTools} of {totalTools} completed
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Progress value={toolProgress} className="h-2" />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Milestones</CardTitle>
          <CardDescription>Key achievements in your journey</CardDescription>
        </CardHeader>
        <CardContent>
          {progressData && progressData.completedMilestones.length > 0 ? (
            <ul className="space-y-2">
              {progressData.completedMilestones.map((milestone, index) => (
                <li key={index} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  <span className="text-sm">{milestone}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-muted-foreground">Complete checklist items and tools to earn milestones!</p>
          )}
        </CardContent>
      </Card>

      <div className="flex gap-4">
        <Button onClick={() => navigate({ to: '/dashboard' })}>Back to Dashboard</Button>
        <Button variant="outline" onClick={() => navigate({ to: '/tools' })}>
          Explore Tools
        </Button>
      </div>
    </div>
  );
}
