import { useNavigate } from '@tanstack/react-router';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Lock, BookOpen, Users } from 'lucide-react';

export default function SignedOutReadOnlyPage() {
  const navigate = useNavigate();

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center space-y-4">
        <Lock className="h-16 w-16 mx-auto text-primary" />
        <h1 className="text-3xl font-bold">Authentication Required</h1>
        <p className="text-lg text-muted-foreground">
          Some features require you to be logged in to save your progress and access personalized content.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <BookOpen className="h-8 w-8 mb-2 text-primary" />
            <CardTitle>Available Without Login</CardTitle>
            <CardDescription>You can browse these areas</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Module guides and educational content</li>
              <li>• Community resources library</li>
              <li>• Forum discussions (read-only)</li>
              <li>• Interactive tools (without saving progress)</li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <Lock className="h-8 w-8 mb-2 text-primary" />
            <CardTitle>Requires Login</CardTitle>
            <CardDescription>Sign in to access these features</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Save your progress and checklists</li>
              <li>• Upload and store documents securely</li>
              <li>• Generate accommodation letters</li>
              <li>• Build and save your resume</li>
              <li>• Create forum posts and comments</li>
              <li>• Track your milestones</li>
            </ul>
          </CardContent>
        </Card>
      </div>

      <div className="flex justify-center gap-4">
        <Button onClick={() => navigate({ to: '/' })}>Go to Home</Button>
        <Button variant="outline" onClick={() => navigate({ to: '/community/resources' })}>
          Browse Resources
        </Button>
      </div>
    </div>
  );
}
