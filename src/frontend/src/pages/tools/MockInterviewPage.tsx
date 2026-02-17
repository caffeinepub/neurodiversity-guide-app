import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft } from 'lucide-react';

export default function MockInterviewPage() {
  const navigate = useNavigate();

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <Button variant="ghost" onClick={() => navigate({ to: '/tools' })}>
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Tools
      </Button>

      <div>
        <h1 className="text-3xl font-bold mb-2">Mock Interview Practice</h1>
        <p className="text-muted-foreground">Prepare for job interviews with guided practice</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Coming Soon</CardTitle>
          <CardDescription>Mock interview practice with self-assessment rubrics</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            This feature will provide structured interview practice with common questions and self-assessment tools.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
