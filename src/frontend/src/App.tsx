import { createRouter, createRoute, createRootRoute, RouterProvider, Outlet } from '@tanstack/react-router';
import { useInternetIdentity } from './hooks/useInternetIdentity';
import { useGetCallerUserProfile } from './hooks/useUserProfile';
import AppLayout from './components/layout/AppLayout';
import OnboardingPage from './pages/OnboardingPage';
import DashboardPage from './pages/DashboardPage';
import SettingsPage from './pages/SettingsPage';
import StageModulePage from './pages/modules/StageModulePage';
import ToolsHubPage from './pages/tools/ToolsHubPage';
import FlashcardsPage from './pages/tools/FlashcardsPage';
import QuizPage from './pages/tools/QuizPage';
import RolePlayPage from './pages/tools/RolePlayPage';
import MockInterviewPage from './pages/tools/MockInterviewPage';
import MockInterviewHistoryPage from './pages/tools/MockInterviewHistoryPage';
import ProgressPage from './pages/ProgressPage';
import ResourcesPage from './pages/community/ResourcesPage';
import ForumPage from './pages/community/ForumPage';
import ForumPostPage from './pages/community/ForumPostPage';
import DocumentsHubPage from './pages/documents/DocumentsHubPage';
import SharedDocumentPage from './pages/documents/SharedDocumentPage';
import LetterGeneratorPage from './pages/letters/LetterGeneratorPage';
import LettersLibraryPage from './pages/letters/LettersLibraryPage';
import ResumeBuilderPage from './pages/resume/ResumeBuilderPage';
import AccommodationRequestPage from './pages/accommodations/AccommodationRequestPage';
import SignedOutReadOnlyPage from './pages/SignedOutReadOnlyPage';
import { ThemeProvider } from 'next-themes';
import { Toaster } from '@/components/ui/sonner';

function RootLayout() {
  return (
    <AppLayout>
      <Outlet />
    </AppLayout>
  );
}

const rootRoute = createRootRoute({
  component: RootLayout,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: IndexPage,
});

function IndexPage() {
  const { identity, isInitializing } = useInternetIdentity();
  const { data: userProfile, isLoading: profileLoading, isFetched } = useGetCallerUserProfile();

  if (isInitializing || profileLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  const isAuthenticated = !!identity;
  const showOnboarding = isAuthenticated && isFetched && userProfile === null;

  if (showOnboarding) {
    return <OnboardingPage />;
  }

  return <DashboardPage />;
}

const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/dashboard',
  component: DashboardPage,
});

const settingsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/settings',
  component: SettingsPage,
});

const onboardingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/onboarding',
  component: OnboardingPage,
});

const stageModuleRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/stage/$stageId',
  component: StageModulePage,
});

const toolsHubRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/tools',
  component: ToolsHubPage,
});

const flashcardsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/tools/flashcards',
  component: FlashcardsPage,
});

const quizRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/tools/quiz',
  component: QuizPage,
});

const rolePlayRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/tools/roleplay',
  component: RolePlayPage,
});

const mockInterviewRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/tools/mock-interview',
  component: MockInterviewPage,
});

const mockInterviewHistoryRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/tools/mock-interview/history',
  component: MockInterviewHistoryPage,
});

const progressRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/progress',
  component: ProgressPage,
});

const resourcesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/community/resources',
  component: ResourcesPage,
});

const forumRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/community/forum',
  component: ForumPage,
});

const forumPostRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/community/forum/$postId',
  component: ForumPostPage,
});

const documentsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/documents',
  component: DocumentsHubPage,
});

const sharedDocumentRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/documents/shared/$token',
  component: SharedDocumentPage,
});

const letterGeneratorRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/letters/generate',
  component: LetterGeneratorPage,
});

const lettersLibraryRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/letters',
  component: LettersLibraryPage,
});

const resumeBuilderRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/resume',
  component: ResumeBuilderPage,
});

const accommodationRequestRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/accommodations',
  component: AccommodationRequestPage,
});

const signedOutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/signed-out',
  component: SignedOutReadOnlyPage,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  dashboardRoute,
  settingsRoute,
  onboardingRoute,
  stageModuleRoute,
  toolsHubRoute,
  flashcardsRoute,
  quizRoute,
  rolePlayRoute,
  mockInterviewRoute,
  mockInterviewHistoryRoute,
  progressRoute,
  resourcesRoute,
  forumRoute,
  forumPostRoute,
  documentsRoute,
  sharedDocumentRoute,
  letterGeneratorRoute,
  lettersLibraryRoute,
  resumeBuilderRoute,
  accommodationRequestRoute,
  signedOutRoute,
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <RouterProvider router={router} />
      <Toaster />
    </ThemeProvider>
  );
}
