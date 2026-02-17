import { useNavigate } from '@tanstack/react-router';
import { useInternetIdentity } from '../../hooks/useInternetIdentity';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileSignature, Lock } from 'lucide-react';

export default function LetterGeneratorPage() {
  const { identity } = useInternetIdentity();
  const navigate = useNavigate();

  const isAuthenticated = !!identity;

  if (!isAuthenticated) {
    return (
      <div className="max-w-2xl mx-auto text-center space-y-6">
        <Lock className="h-16 w-16 mx-auto text-primary" />
        <h1 className="text-3xl font-bold">Accommodation Letter Generator</h1>
        <p className="text-lg text-muted-foreground">
          Please log in to generate accommodation request letters.
        </p>
        <Button onClick={() => navigate({ to: '/' })}>Go to Home</Button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Generate Accommodation Letter</h1>
        <p className="text-muted-foreground">Create professional accommodation request letters</p>
      </div>

      <Card>
        <CardHeader>
          <FileSignature className="h-8 w-8 mb-2 text-primary" />
          <CardTitle>Coming Soon</CardTitle>
          <CardDescription>Letter generation features are being developed</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            This feature will help you create professional accommodation request letters for educational institutions and employers.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
