import { useNavigate } from '@tanstack/react-router';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetCallerUserProfile } from '../hooks/useUserProfile';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BookOpen, Wrench, FileText, TrendingUp, Users, FileSignature, Briefcase, MessageSquare } from 'lucide-react';
import { getStageIcon, getStageName } from '../components/branding/BrandAssets';
import { LifeStage } from '../backend';

export default function DashboardPage() {
  const { identity } = useInternetIdentity();
  const { data: userProfile, isLoading } = useGetCallerUserProfile();
  const navigate = useNavigate();

  const isAuthenticated = !!identity;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="text-muted-foreground">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated || !userProfile) {
    return (
      <div className="max-w-2xl mx-auto text-center space-y-6">
        <h1 className="text-3xl font-bold">Welcome to Neurodiversity Guide</h1>
        <p className="text-lg text-muted-foreground">
          Please log in to access your personalized dashboard and resources.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
          <Card className="cursor-pointer hover:shadow-lg transition-all" onClick={() => navigate({ to: '/community/resources' })}>
            <CardHeader>
              <Users className="h-8 w-8 mb-2 text-primary" />
              <CardTitle>Browse Resources</CardTitle>
              <CardDescription>Access guides and materials</CardDescription>
            </CardHeader>
          </Card>
          <Card className="cursor-pointer hover:shadow-lg transition-all" onClick={() => navigate({ to: '/community/forum' })}>
            <CardHeader>
              <MessageSquare className="h-8 w-8 mb-2 text-primary" />
              <CardTitle>Community Forum</CardTitle>
              <CardDescription>Read community discussions</CardDescription>
            </CardHeader>
          </Card>
        </div>
      </div>
    );
  }

  const currentStage = userProfile.currentStage;
  const stageModules = getStageModules(currentStage);

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <img src={getStageIcon(currentStage)} alt={getStageName(currentStage)} className="h-16 w-16" />
        <div>
          <h1 className="text-3xl font-bold">Your Dashboard</h1>
          <p className="text-muted-foreground">Current Stage: {getStageName(currentStage)}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {stageModules.map((module) => (
          <Card key={module.id} className="cursor-pointer hover:shadow-lg transition-all" onClick={() => navigate({ to: `/stage/${module.id}` })}>
            <CardHeader>
              <module.icon className="h-8 w-8 mb-2 text-primary" />
              <CardTitle>{module.title}</CardTitle>
              <CardDescription>{module.description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>

      <div>
        <h2 className="text-2xl font-semibold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="cursor-pointer hover:shadow-lg transition-all" onClick={() => navigate({ to: '/tools' })}>
            <CardHeader>
              <Wrench className="h-6 w-6 mb-2 text-primary" />
              <CardTitle className="text-lg">Interactive Tools</CardTitle>
            </CardHeader>
          </Card>
          <Card className="cursor-pointer hover:shadow-lg transition-all" onClick={() => navigate({ to: '/documents' })}>
            <CardHeader>
              <FileText className="h-6 w-6 mb-2 text-primary" />
              <CardTitle className="text-lg">My Documents</CardTitle>
            </CardHeader>
          </Card>
          <Card className="cursor-pointer hover:shadow-lg transition-all" onClick={() => navigate({ to: '/progress' })}>
            <CardHeader>
              <TrendingUp className="h-6 w-6 mb-2 text-primary" />
              <CardTitle className="text-lg">Track Progress</CardTitle>
            </CardHeader>
          </Card>
          <Card className="cursor-pointer hover:shadow-lg transition-all" onClick={() => navigate({ to: '/community/resources' })}>
            <CardHeader>
              <Users className="h-6 w-6 mb-2 text-primary" />
              <CardTitle className="text-lg">Community</CardTitle>
            </CardHeader>
          </Card>
        </div>
      </div>

      {(currentStage === LifeStage.assessments || currentStage === LifeStage.careerPreparation || currentStage === LifeStage.workplaceInclusion) && (
        <div>
          <h2 className="text-2xl font-semibold mb-4">Stage-Specific Tools</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {currentStage === LifeStage.assessments && (
              <Card className="cursor-pointer hover:shadow-lg transition-all" onClick={() => navigate({ to: '/letters/generate' })}>
                <CardHeader>
                  <FileSignature className="h-6 w-6 mb-2 text-primary" />
                  <CardTitle className="text-lg">Generate Accommodation Letter</CardTitle>
                  <CardDescription>Create formal accommodation requests</CardDescription>
                </CardHeader>
              </Card>
            )}
            {currentStage === LifeStage.careerPreparation && (
              <>
                <Card className="cursor-pointer hover:shadow-lg transition-all" onClick={() => navigate({ to: '/resume' })}>
                  <CardHeader>
                    <Briefcase className="h-6 w-6 mb-2 text-primary" />
                    <CardTitle className="text-lg">Resume Builder</CardTitle>
                    <CardDescription>Create your professional resume</CardDescription>
                  </CardHeader>
                </Card>
                <Card className="cursor-pointer hover:shadow-lg transition-all" onClick={() => navigate({ to: '/tools/mock-interview' })}>
                  <CardHeader>
                    <MessageSquare className="h-6 w-6 mb-2 text-primary" />
                    <CardTitle className="text-lg">Mock Interview Practice</CardTitle>
                    <CardDescription>Prepare for job interviews</CardDescription>
                  </CardHeader>
                </Card>
              </>
            )}
            {currentStage === LifeStage.workplaceInclusion && (
              <Card className="cursor-pointer hover:shadow-lg transition-all" onClick={() => navigate({ to: '/accommodations' })}>
                <CardHeader>
                  <FileText className="h-6 w-6 mb-2 text-primary" />
                  <CardTitle className="text-lg">Request Accommodations</CardTitle>
                  <CardDescription>Submit workplace accommodation requests</CardDescription>
                </CardHeader>
              </Card>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function getStageModules(stage: LifeStage) {
  const allModules = {
    [LifeStage.earlyChildhood]: [
      { id: 'neurodiversity-basics', title: 'Neurodiversity Basics', description: 'Types, signs, and milestones', icon: BookOpen },
      { id: 'parenting-support', title: 'Parenting Support', description: 'Daily routines and sensory care', icon: Users },
      { id: 'medical-documentation', title: 'Medical Documentation', description: 'Request and store assessments', icon: FileText },
    ],
    [LifeStage.schooling]: [
      { id: 'school-challenges', title: 'School Challenges', description: 'Peer interaction and classroom adjustments', icon: BookOpen },
      { id: 'overcoming-barriers', title: 'Overcoming Barriers', description: 'Visual timetables and assistive tech', icon: Wrench },
      { id: 'parent-teacher-toolkit', title: 'Parent-Teacher Toolkit', description: 'Collaboration strategies', icon: Users },
    ],
    [LifeStage.higherEducation]: [
      { id: 'choosing-degree', title: 'Choosing the Right Degree', description: 'Strengths-based guidance', icon: BookOpen },
      { id: 'college-selection', title: 'College Selection', description: 'Accessibility and inclusive policies', icon: FileText },
      { id: 'transition-planning', title: 'Transition Planning', description: 'School to university', icon: TrendingUp },
    ],
    [LifeStage.assessments]: [
      { id: 'assessment-guide', title: 'Assessment Guide', description: 'Medical and psychological assessments', icon: FileText },
      { id: 'document-storage', title: 'Document Storage', description: 'Secure storage and sharing', icon: FileText },
      { id: 'accommodation-requests', title: 'Accommodation Requests', description: 'Exam support and devices', icon: FileSignature },
    ],
    [LifeStage.careerPreparation]: [
      { id: 'job-readiness', title: 'Job Readiness Training', description: 'Resume and interview prep', icon: Briefcase },
      { id: 'workplace-etiquette', title: 'Workplace Etiquette', description: 'Professional conduct and disclosure', icon: Users },
      { id: 'mock-interviews', title: 'Mock Interviews', description: 'Practice with feedback', icon: MessageSquare },
    ],
    [LifeStage.workplaceInclusion]: [
      { id: 'sensitization-training', title: 'Sensitization Training', description: 'For managers and co-workers', icon: Users },
      { id: 'inclusive-onboarding', title: 'Inclusive Onboarding', description: 'Getting started right', icon: BookOpen },
      { id: 'ongoing-support', title: 'Ongoing Support', description: 'Mentorship and accommodations', icon: TrendingUp },
    ],
    [LifeStage.communityResources]: [
      { id: 'parenting-guides', title: 'Parenting Guides', description: 'Across all life stages', icon: BookOpen },
      { id: 'community-forums', title: 'Community Forums', description: 'Peer support and discussions', icon: MessageSquare },
      { id: 'resource-library', title: 'Resource Library', description: 'Checklists and visual guides', icon: FileText },
    ],
  };

  return allModules[stage] || [];
}
