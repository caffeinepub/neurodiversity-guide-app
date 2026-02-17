import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetCallerUserProfile, useSaveCallerUserProfile } from '../hooks/useUserProfile';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { UserRole, LifeStage } from '../backend';
import { toast } from 'sonner';
import { Settings as SettingsIcon } from 'lucide-react';

export default function SettingsPage() {
  const { identity } = useInternetIdentity();
  const { data: userProfile, isLoading } = useGetCallerUserProfile();
  const saveProfile = useSaveCallerUserProfile();
  const navigate = useNavigate();

  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [selectedStage, setSelectedStage] = useState<LifeStage | null>(null);

  const isAuthenticated = !!identity;

  if (!isAuthenticated) {
    return (
      <div className="max-w-2xl mx-auto text-center space-y-6">
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-lg text-muted-foreground">Please log in to access settings.</p>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="text-muted-foreground">Loading settings...</p>
        </div>
      </div>
    );
  }

  if (!userProfile) {
    return (
      <div className="max-w-2xl mx-auto text-center space-y-6">
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-lg text-muted-foreground">No profile found. Please complete onboarding first.</p>
        <Button onClick={() => navigate({ to: '/onboarding' })}>Go to Onboarding</Button>
      </div>
    );
  }

  const handleSave = async () => {
    const updatedProfile = {
      ...userProfile,
      role: selectedRole || userProfile.role,
      currentStage: selectedStage || userProfile.currentStage,
    };

    try {
      await saveProfile.mutateAsync(updatedProfile);
      toast.success('Settings updated successfully!');
      navigate({ to: '/dashboard' });
    } catch (error) {
      console.error('Error updating settings:', error);
      toast.error('Failed to update settings. Please try again.');
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="flex items-center gap-3">
        <SettingsIcon className="h-8 w-8" />
        <h1 className="text-3xl font-bold">Settings</h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Profile Settings</CardTitle>
          <CardDescription>Update your role and current life stage</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="role">Your Role</Label>
            <Select
              value={selectedRole || userProfile.role}
              onValueChange={(value) => setSelectedRole(value as UserRole)}
            >
              <SelectTrigger id="role">
                <SelectValue placeholder="Select your role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={UserRole.parent}>Parent</SelectItem>
                <SelectItem value={UserRole.student}>Student</SelectItem>
                <SelectItem value={UserRole.educator}>Educator</SelectItem>
                <SelectItem value={UserRole.employer}>Employer</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="stage">Current Life Stage</Label>
            <Select
              value={selectedStage || userProfile.currentStage}
              onValueChange={(value) => setSelectedStage(value as LifeStage)}
            >
              <SelectTrigger id="stage">
                <SelectValue placeholder="Select your current stage" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={LifeStage.earlyChildhood}>Early Childhood</SelectItem>
                <SelectItem value={LifeStage.schooling}>Schooling</SelectItem>
                <SelectItem value={LifeStage.higherEducation}>Higher Education</SelectItem>
                <SelectItem value={LifeStage.assessments}>Assessments & Documentation</SelectItem>
                <SelectItem value={LifeStage.careerPreparation}>Career Preparation</SelectItem>
                <SelectItem value={LifeStage.workplaceInclusion}>Workplace Inclusion</SelectItem>
                <SelectItem value={LifeStage.communityResources}>Community Resources</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button onClick={handleSave} disabled={saveProfile.isPending} className="w-full">
            {saveProfile.isPending ? 'Saving...' : 'Save Changes'}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
