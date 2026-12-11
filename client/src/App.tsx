import { lazy, Suspense } from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import TawkToChat from "@/components/TawkToChat";
import ScrollProgress from "@/components/ScrollProgress";
import FloatingActionButton from "@/components/FloatingActionButton";
import ScrollToTop from "@/components/ScrollToTop";
import PageTransition from "@/components/PageTransition";
import { useScrollAnimations } from "@/hooks/useScrollAnimations";
import { useCanonicalUrl } from "@/hooks/useCanonicalUrl";
import "@/styles/enhanced-ux.css";

const Home = lazy(() => import("@/pages/Home"));
const About = lazy(() => import("@/pages/About"));
const Programs = lazy(() => import("@/pages/Programs"));
const Impact = lazy(() => import("@/pages/Impact"));
const GetInvolved = lazy(() => import("@/pages/GetInvolved"));
const Events = lazy(() => import("@/pages/Events"));
const Stories = lazy(() => import("@/pages/Stories"));
const StoryDetail = lazy(() => import("@/pages/StoryDetail"));
const Contact = lazy(() => import("@/pages/Contact"));
const Privacy = lazy(() => import("@/pages/Privacy"));
const Terms = lazy(() => import("@/pages/Terms"));
const Careers = lazy(() => import("@/pages/Careers"));
const Admin = lazy(() => import("@/pages/Admin"));
const NotFound = lazy(() => import("@/pages/not-found"));

function PageFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <span className="h-8 w-8 animate-spin rounded-full border-2 border-primary/20 border-t-primary" />
    </div>
  );
}

function Router() {
  return (
    <Suspense fallback={<PageFallback />}>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/about" component={About} />
        <Route path="/programs" component={Programs} />
        <Route path="/impact" component={Impact} />
        <Route path="/get-involved" component={GetInvolved} />
        <Route path="/events" component={Events} />
        <Route path="/stories" component={Stories} />
        <Route path="/stories/:slug" component={StoryDetail} />
        <Route path="/contact" component={Contact} />
        <Route path="/privacy" component={Privacy} />
        <Route path="/terms" component={Terms} />
        <Route path="/careers" component={Careers} />
        <Route path="/admin" component={Admin} />
        <Route component={NotFound} />
      </Switch>
    </Suspense>
  );
}

function App() {
  useScrollAnimations();
  useCanonicalUrl();

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <ScrollProgress />
        <ScrollToTop />
        <Toaster />
        <TawkToChat />
        <FloatingActionButton />
        <PageTransition>
          <Router />
        </PageTransition>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
