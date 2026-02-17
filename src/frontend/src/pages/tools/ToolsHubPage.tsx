import { useNavigate } from '@tanstack/react-router';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Layers, Brain, MessageSquare, Mic } from 'lucide-react';

export default function ToolsHubPage() {
  const navigate = useNavigate();

  const tools = [
    {
      id: 'flashcards',
      title: 'Flashcards',
      description: 'Interactive learning cards',
      icon: Layers,
      path: '/tools/flashcards',
    },
    {
      id: 'quiz',
      title: 'Quizzes',
      description: 'Test your knowledge',
      icon: Brain,
      path: '/tools/quiz',
    },
    {
      id: 'roleplay',
      title: 'Role-Play Scenarios',
      description: 'Practice social situations',
      icon: MessageSquare,
      path: '/tools/roleplay',
    },
    {
      id: 'mock-interview',
      title: 'Mock Interviews',
      description: 'Prepare for job interviews',
      icon: Mic,
      path: '/tools/mock-interview',
    },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Interactive Tools</h1>
        <p className="text-muted-foreground">Practice and build skills with our interactive learning tools</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {tools.map((tool) => (
          <Card
            key={tool.id}
            className="cursor-pointer hover:shadow-lg transition-all"
            onClick={() => navigate({ to: tool.path })}
          >
            <CardHeader>
              <tool.icon className="h-10 w-10 mb-3 text-primary" />
              <CardTitle>{tool.title}</CardTitle>
              <CardDescription>{tool.description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
    </div>
  );
}
