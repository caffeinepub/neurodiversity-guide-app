import { useNavigate } from '@tanstack/react-router';
import { useInternetIdentity } from '../../hooks/useInternetIdentity';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileText, Lock } from 'lucide-react';

export default function LettersLibraryPage() {
  const { identity } = useInternetIdentity();
  const navigate = useNavigate();

  const isAuthenticated = !!identity;

  if (!isAuthenticated) {
    return (
      <div className="max-w-2xl mx-auto text-center space-y-6">
        <Lock className="h-16 w-16 mx-auto text-primary" />
        <h1 className="text-3xl font-bold">My Letters</h1>
        <p className="text-lg text-muted-foreground">
          Please log in to access your saved letters.
        </p>
        <Button onClick={() => navigate({ to: '/' })}>Go to Home</Button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">My Letters</h1>
        <p className="text-muted-foreground">View and manage your generated letters</p>
      </div>

      <Card>
        <CardHeader>
          <FileText className="h-8 w-8 mb-2 text-primary" />
          <CardTitle>No Letters Yet</CardTitle>
          <CardDescription>Generate your first accommodation letter to see it here</CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={() => navigate({ to: '/letters/generate' })}>Generate Letter</Button>
        </CardContent>
      </Card>
    </div>
  );
}
