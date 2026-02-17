import { useNavigate } from '@tanstack/react-router';
import { useInternetIdentity } from '../../hooks/useInternetIdentity';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileText, Lock } from 'lucide-react';

export default function AccommodationRequestPage() {
  const { identity } = useInternetIdentity();
  const navigate = useNavigate();

  const isAuthenticated = !!identity;

  if (!isAuthenticated) {
    return (
      <div className="max-w-2xl mx-auto text-center space-y-6">
        <Lock className="h-16 w-16 mx-auto text-primary" />
        <h1 className="text-3xl font-bold">Accommodation Requests</h1>
        <p className="text-lg text-muted-foreground">
          Please log in to submit accommodation requests.
        </p>
        <Button onClick={() => navigate({ to: '/' })}>Go to Home</Button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Accommodation Requests</h1>
        <p className="text-muted-foreground">Submit and track workplace accommodation requests</p>
      </div>

      <Card>
        <CardHeader>
          <FileText className="h-8 w-8 mb-2 text-primary" />
          <CardTitle>Coming Soon</CardTitle>
          <CardDescription>Accommodation request features are being developed</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            This feature will allow you to submit accommodation requests to your employer and track their status.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
