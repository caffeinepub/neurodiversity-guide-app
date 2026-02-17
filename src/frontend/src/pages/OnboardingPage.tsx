import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useSaveCallerUserProfile } from '../hooks/useUserProfile';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { UserRole, LifeStage } from '../backend';
import { toast } from 'sonner';
import { getRoleIcon, getStageIcon } from '../components/branding/BrandAssets';

const roles = [
  { value: UserRole.parent, label: 'Parent', description: 'Supporting a child with neurodiversity' },
  { value: UserRole.student, label: 'Student', description: 'Navigating education and career' },
  { value: UserRole.educator, label: 'Educator', description: 'Teaching and supporting students' },
  { value: UserRole.employer, label: 'Employer', description: 'Creating inclusive workplaces' },
];

const stages = [
  { value: LifeStage.earlyChildhood, label: 'Early Childhood', description: 'Birth to Age 6' },
  { value: LifeStage.schooling, label: 'Schooling', description: 'Primary & Secondary Education' },
  { value: LifeStage.higherEducation, label: 'Higher Education', description: 'College & University' },
  { value: LifeStage.assessments, label: 'Assessments', description: 'Documentation & Support' },
  { value: LifeStage.careerPreparation, label: 'Career Preparation', description: 'Job Readiness' },
  { value: LifeStage.workplaceInclusion, label: 'Workplace', description: 'Employment & Inclusion' },
  { value: LifeStage.communityResources, label: 'Community', description: 'Resources & Support' },
];

export default function OnboardingPage() {
  const { identity } = useInternetIdentity();
  const navigate = useNavigate();
  const saveProfile = useSaveCallerUserProfile();
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [selectedStage, setSelectedStage] = useState<LifeStage | null>(null);
  const [step, setStep] = useState<'role' | 'stage'>('role');

  const isAuthenticated = !!identity;

  const handleRoleSelect = (role: UserRole) => {
    setSelectedRole(role);
    setStep('stage');
  };

  const handleStageSelect = async (stage: LifeStage) => {
    setSelectedStage(stage);

    if (!isAuthenticated) {
      toast.error('Please log in to save your profile');
      return;
    }

    if (!selectedRole) {
      toast.error('Please select a role first');
      return;
    }

    try {
      await saveProfile.mutateAsync({
        role: selectedRole,
        currentStage: stage,
        completedChecklists: [],
        toolProgress: [],
        documents: [],
      });
      toast.success('Profile created successfully!');
      navigate({ to: '/dashboard' });
    } catch (error) {
      console.error('Error saving profile:', error);
      toast.error('Failed to save profile. Please try again.');
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="max-w-2xl mx-auto text-center space-y-6">
        <img src="/assets/generated/ndg-logo.dim_512x512.png" alt="Neurodiversity Guide" className="h-24 w-24 mx-auto" />
        <h1 className="text-4xl font-bold">Welcome to Neurodiversity Guide</h1>
        <p className="text-lg text-muted-foreground">
          Please log in to create your personalized profile and access all features.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center space-y-4">
        <img src="/assets/generated/ndg-logo.dim_512x512.png" alt="Neurodiversity Guide" className="h-20 w-20 mx-auto" />
        <h1 className="text-3xl font-bold">Welcome! Let's Get Started</h1>
        <p className="text-muted-foreground">
          {step === 'role' ? 'First, tell us about your role' : 'Now, select your current life stage'}
        </p>
      </div>

      {step === 'role' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {roles.map((role) => (
            <Card
              key={role.value}
              className={`cursor-pointer transition-all hover:shadow-lg ${
                selectedRole === role.value ? 'ring-2 ring-primary' : ''
              }`}
              onClick={() => handleRoleSelect(role.value)}
            >
              <CardHeader>
                <div className="flex items-center gap-3">
                  <img src={getRoleIcon(role.value)} alt={role.label} className="h-12 w-12" />
                  <div>
                    <CardTitle>{role.label}</CardTitle>
                    <CardDescription>{role.description}</CardDescription>
                  </div>
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>
      )}

      {step === 'stage' && (
        <>
          <Button variant="outline" onClick={() => setStep('role')} className="mb-4">
            ← Back to Role Selection
          </Button>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {stages.map((stage) => (
              <Card
                key={stage.value}
                className={`cursor-pointer transition-all hover:shadow-lg ${
                  selectedStage === stage.value ? 'ring-2 ring-primary' : ''
                }`}
                onClick={() => handleStageSelect(stage.value)}
              >
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <img src={getStageIcon(stage.value)} alt={stage.label} className="h-12 w-12" />
                    <div>
                      <CardTitle>{stage.label}</CardTitle>
                      <CardDescription>{stage.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
