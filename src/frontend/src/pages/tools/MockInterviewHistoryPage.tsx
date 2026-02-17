import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft } from 'lucide-react';

export default function MockInterviewHistoryPage() {
  const navigate = useNavigate();

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <Button variant="ghost" onClick={() => navigate({ to: '/tools/mock-interview' })}>
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Mock Interviews
      </Button>

      <div>
        <h1 className="text-3xl font-bold mb-2">Interview History</h1>
        <p className="text-muted-foreground">Review your past practice sessions</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>No Sessions Yet</CardTitle>
          <CardDescription>Complete mock interviews to see your history here</CardDescription>
        </CardHeader>
      </Card>
    </div>
  );
}
