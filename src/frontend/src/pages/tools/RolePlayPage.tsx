import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft } from 'lucide-react';

export default function RolePlayPage() {
  const navigate = useNavigate();

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <Button variant="ghost" onClick={() => navigate({ to: '/tools' })}>
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Tools
      </Button>

      <div>
        <h1 className="text-3xl font-bold mb-2">Role-Play Scenarios</h1>
        <p className="text-muted-foreground">Practice social situations in a safe environment</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Coming Soon</CardTitle>
          <CardDescription>Interactive role-play scenarios are being developed</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            This feature will allow you to practice various social situations and receive feedback on your responses.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
