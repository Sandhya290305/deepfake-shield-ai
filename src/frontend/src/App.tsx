import {
  Navigate,
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Shield } from "lucide-react";
import { Suspense, lazy } from "react";
import { ProtectedRoute } from "./components/ProtectedRoute";

// Lazy-load all pages
const SplashPage = lazy(() => import("./pages/SplashPage"));
const LoginPage = lazy(() => import("./pages/LoginPage"));
const DashboardPage = lazy(() => import("./pages/DashboardPage"));
const AnalysisPage = lazy(() => import("./pages/AnalysisPage"));
const ResultPage = lazy(() => import("./pages/ResultPage"));
const HistoryPage = lazy(() => import("./pages/HistoryPage"));
const SettingsPage = lazy(() => import("./pages/SettingsPage"));
const CameraPage = lazy(() => import("./pages/CameraPage"));

function PageLoader() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-primary/20 border border-primary/40 flex items-center justify-center glow-blue">
          <Shield className="w-6 h-6 neon-blue animate-pulse" />
        </div>
        <p className="text-xs text-muted-foreground font-mono tracking-widest uppercase">
          Loading...
        </p>
      </div>
    </div>
  );
}

// Root route
const rootRoute = createRootRoute({
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <Outlet />
    </Suspense>
  ),
});

// Public routes
const splashRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => <SplashPage />,
});

const splashAliasRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/splash",
  component: () => <SplashPage />,
});

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  component: () => <LoginPage />,
});

// Protected routes
const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/dashboard",
  component: () => (
    <ProtectedRoute>
      <DashboardPage />
    </ProtectedRoute>
  ),
});

const analysisRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/analysis",
  component: () => (
    <ProtectedRoute>
      <AnalysisPage />
    </ProtectedRoute>
  ),
});

const resultRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/result",
  component: () => (
    <ProtectedRoute>
      <ResultPage />
    </ProtectedRoute>
  ),
});

const historyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/history",
  component: () => (
    <ProtectedRoute>
      <HistoryPage />
    </ProtectedRoute>
  ),
});

const settingsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/settings",
  component: () => (
    <ProtectedRoute>
      <SettingsPage />
    </ProtectedRoute>
  ),
});

const cameraRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/camera",
  component: () => (
    <ProtectedRoute>
      <CameraPage />
    </ProtectedRoute>
  ),
});

// Catch-all redirect
const catchAllRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/*",
  component: () => <Navigate to="/" />,
});

const routeTree = rootRoute.addChildren([
  splashRoute,
  splashAliasRoute,
  loginRoute,
  dashboardRoute,
  analysisRoute,
  resultRoute,
  historyRoute,
  settingsRoute,
  cameraRoute,
  catchAllRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
