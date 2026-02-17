import { useParams, useNavigate } from '@tanstack/react-router';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileText } from 'lucide-react';

export default function SharedDocumentPage() {
  const { token } = useParams({ from: '/documents/shared/$token' });
  const navigate = useNavigate();

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Shared Document</h1>
        <p className="text-muted-foreground">Access token: {token}</p>
      </div>

      <Card>
        <CardHeader>
          <FileText className="h-8 w-8 mb-2 text-primary" />
          <CardTitle>Coming Soon</CardTitle>
          <CardDescription>Document sharing features are being developed</CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={() => navigate({ to: '/' })}>Go to Home</Button>
        </CardContent>
      </Card>
    </div>
  );
}
