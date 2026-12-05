import { Suspense, lazy } from "react";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Analytics } from "@vercel/analytics/react";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import { ScrollToTop } from "@/components/ScrollToTop";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import ChatBot from "@/components/ChatBot";
import { RouteError } from "@/components/RouteError";

const Index = lazy(() => import("./pages/Index"));
const NotFound = lazy(() => import("./pages/NotFound"));
const BookACall = lazy(() => import("./pages/BookACall"));
const CaseStudyIntelligentWorkflow = lazy(
  () => import("./pages/CaseStudyIntelligentWorkflow"),
);
const CaseStudyTeacherAIAssistant = lazy(
  () => import("./pages/CaseStudyTeacherAIAssistant"),
);
const CaseStudyEcommerceSalesAutomation = lazy(
  () => import("./pages/CaseStudyEcommerceSalesAutomation"),
);
const CaseStudySandtonSchool = lazy(
  () => import("./pages/CaseStudySandtonSchool"),
);
const CaseStudyDashboard = lazy(() => import("./pages/CaseStudyDashboard"));
const CaseStudyBywayBackendAPI = lazy(
  () => import("./pages/CaseStudyBywayBackendAPI"),
);
const CaseStudyBYCEcommerce = lazy(
  () => import("./pages/CaseStudyBYCEcommerce"),
);
const CaseStudyEmotionalAI = lazy(() => import("./pages/CaseStudyEmotionalAI"));
const CaseStudyPropertyIntelligence = lazy(
  () => import("./pages/CaseStudyPropertyIntelligence"),
);
const CaseStudyEkoya = lazy(() => import("./pages/CaseStudyEkoya"));
const CaseStudyGatePassSystem = lazy(
  () => import("./pages/CaseStudyGatePassSystem"),
);
const CaseStudyGatePassWebsite = lazy(
  () => import("./pages/CaseStudyGatePassWebsite"),
);
const CaseStudyAIJobIntelligence = lazy(
  () => import("./pages/CaseStudyAIJobIntelligence"),
);
const CaseStudyQAKnowledgeBase = lazy(
  () => import("./pages/CaseStudyQAKnowledgeBase"),
);
const CaseStudyConnectedSystems = lazy(
  () => import("./pages/CaseStudyConnectedSystems"),
);

const queryClient = new QueryClient();

const RouteFallback = () => (
  <div className="min-h-screen bg-background flex items-center justify-center px-4">
    <p className="text-sm text-muted-foreground">Loading...</p>
  </div>
);

const withSuspense = (element: React.ReactNode) => (
  <Suspense fallback={<RouteFallback />}>{element}</Suspense>
);

const Root = () => (
  <>
    <ScrollToTop />
    <Outlet />
    <ChatBot />
  </>
);

const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <Root />,
      errorElement: <RouteError />,
      children: [
        { path: "/", element: withSuspense(<Index />) },
        { path: "/book-call", element: withSuspense(<BookACall />) },
        {
          path: "/case-study/teacher-ai",
          element: withSuspense(<CaseStudyTeacherAIAssistant />),
        },
        {
          path: "/case-study/intelligent-workflow-systems",
          element: withSuspense(<CaseStudyIntelligentWorkflow />),
        },
        {
          path: "/case-study/ai-teaching-assistant-system",
          element: withSuspense(<CaseStudyTeacherAIAssistant />),
        },
        {
          path: "/case-study/ecommerce-sales-automation",
          element: withSuspense(<CaseStudyEcommerceSalesAutomation />),
        },
        {
          path: "/case-study/sandton-school",
          element: withSuspense(<CaseStudySandtonSchool />),
        },
        {
          path: "/case-study/dashboard",
          element: withSuspense(<CaseStudyDashboard />),
        },
        {
          path: "/case-study/byway-backend-api",
          element: withSuspense(<CaseStudyBywayBackendAPI />),
        },
        {
          path: "/case-study/byc-ecommerce",
          element: withSuspense(<CaseStudyBYCEcommerce />),
        },
        {
          path: "/case-study/emotional-ai",
          element: withSuspense(<CaseStudyEmotionalAI />),
        },
        {
          path: "/case-study/property-intelligence-assistant",
          element: withSuspense(<CaseStudyPropertyIntelligence />),
        },
        {
          path: "/case-study/ekoya",
          element: withSuspense(<CaseStudyEkoya />),
        },
        {
          path: "/case-study/gatepass-system",
          element: withSuspense(<CaseStudyGatePassSystem />),
        },
        {
          path: "/case-study/gatepass-website",
          element: withSuspense(<CaseStudyGatePassWebsite />),
        },
        {
          path: "/case-study/ai-job-intelligence",
          element: withSuspense(<CaseStudyAIJobIntelligence />),
        },
        {
          path: "/case-study/qa-knowledge-base-assistant",
          element: withSuspense(<CaseStudyQAKnowledgeBase />),
        },
        {
          path: "/case-study/connected-systems-integration",
          element: withSuspense(<CaseStudyConnectedSystems />),
        },
        { path: "*", element: withSuspense(<NotFound />) },
      ],
    },
  ],
  {
    future: {
      v7_relativeSplatPath: true,
    },
  },
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <div className="fixed inset-0 -z-50 pointer-events-none">
        <AnimatedBackground opacity={0.5} subtle={true} />
      </div>
      <RouterProvider router={router} />
      <Analytics />
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
