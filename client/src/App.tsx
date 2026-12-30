import { Toaster } from "@/components/ui/sonner";
import AnalyticsTracker from "@/analytics/AnalyticsTracker";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/contexts/AuthContext";
import About from "@/pages/About";
import ConnectedClients from "@/pages/ConnectedClients";
import { PrivacyPolicyPage, TermsOfServicePage } from "@/pages/LegalPage";
import Login from "@/pages/Login";
import Mcp from "@/pages/Mcp";
import McpConsent from "@/pages/McpConsent";
import McpSetup from "@/pages/McpSetup";
import NotFound from "@/pages/NotFound";
import Profile from "@/pages/Profile";
import Journal from "@/pages/Journal";
import JournalArticle from "@/pages/JournalArticle";
import Support from "@/pages/Support";
import { lazy, Suspense, useEffect } from "react";
import { Redirect, Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import SiteMetadata from "./seo/SiteMetadata";
import SpaNavigation from "./navigation/SpaNavigation";

const HomeFrameworkPreview = lazy(() => import("@/pages/HomeFrameworkPreview"));
const ProductJournal = lazy(() => import("@/pages/ProductJournal"));

export const privacyPolicyPaths = ["/privacy", "/privacy-policy"] as const;

function ProductJournalRoute() {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-[#f8faff]" />}>
      <ProductJournal />
    </Suspense>
  );
}

function HomeFrameworkPreviewRoute() {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-[#fbfcff]" />}>
      <HomeFrameworkPreview />
    </Suspense>
  );
}

function ProductionHomepageRoute() {
  useEffect(() => {
    if (!import.meta.env.DEV) window.location.replace("/#top");
  }, []);

  if (import.meta.env.DEV) return <HomeFrameworkPreviewRoute />;
  return <div className="min-h-dvh bg-[#fbfcff]" />;
}

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={ProductionHomepageRoute} />
      <Route
        path={"/framework-preview"}
        component={HomeFrameworkPreviewRoute}
      />
      <Route path={"/ios"}>
        <Redirect to="/#waitlist" replace />
      </Route>
      <Route path={"/agent-memory"}>
        <Redirect to="/#capture" replace />
      </Route>
      <Route path={"/how-it-works"}>
        <Redirect to="/#act" replace />
      </Route>
      <Route path={"/journal/:slug"}>
        {params => <JournalArticle slug={params.slug} />}
      </Route>
      <Route path={"/about"} component={About} />
      <Route path={"/journal"} component={Journal} />
      <Route path={"/product-journal"} component={ProductJournalRoute} />
      <Route path={"/use-cases/:slug"}>
        <Redirect to="/#capture" replace />
      </Route>
      <Route path={"/user-cases"}>
        <Redirect to="/#capture" replace />
      </Route>
      <Route path={"/bay-area-agent-demo-2"}>
        <Redirect to="/" replace />
      </Route>
      <Route path={"/login"} component={Login} />
      <Route path={"/mcp/login"} component={Login} />
      <Route path={"/profile"} component={Profile} />
      <Route path={"/connected-clients"} component={ConnectedClients} />
      {privacyPolicyPaths.map(path => (
        <Route key={path} path={path} component={PrivacyPolicyPage} />
      ))}
      <Route path={"/terms"} component={TermsOfServicePage} />
      <Route path={"/support"} component={Support} />
      <Route
        path={"/settings/connected-clients"}
        component={ConnectedClients}
      />
      <Route path={"/mcp/oauth/consent"} component={McpConsent} />
      <Route path={"/mcp/setup"} component={McpSetup} />
      <Route path={"/mcp"} component={Mcp} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        // switchable
      >
        <AuthProvider>
          <TooltipProvider>
            <SiteMetadata />
            <SpaNavigation />
            <AnalyticsTracker />
            <Toaster />
            <Router />
          </TooltipProvider>
        </AuthProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
