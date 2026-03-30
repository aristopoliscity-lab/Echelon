import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { TopNav, Sidebar, BottomNav, Footer } from "./components/layout";
import LandingPage from "./pages/LandingPage";
import Dashboard from "./pages/Dashboard";
import InsightsFeed from "./pages/InsightsFeed";
import TeamAnalytics from "./pages/TeamAnalytics";
import Profile from "./pages/Profile";
import DecisionEngine from "./pages/DecisionEngine";
import Pricing from "./pages/Pricing";
import ProductOverview from "./pages/ProductOverview";
import ProductDetail from "./pages/ProductDetail";
import Solutions from "./pages/Solutions";
import Demo from "./pages/Demo";
import Integrations from "./pages/Integrations";
import Security from "./pages/Security";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import Compliance from "./pages/Compliance";
import Docs from "./pages/Docs";
import Support from "./pages/Support";
import Resources from "./pages/Resources";
import Customers from "./pages/Customers";
import Company from "./pages/Company";
import Comparison from "./pages/Comparison";
import OnboardingFlow from "./pages/OnboardingFlow";
import Predictions from "./pages/Predictions";
import PeopleDirectory from "./pages/PeopleDirectory";
import PeopleDetail from "./pages/PeopleDetail";
import Performance from "./pages/Performance";
import Goals from "./pages/Goals";
import Feedback from "./pages/Feedback";
import Meetings from "./pages/Meetings";
import AdvancedAnalytics from "./pages/AdvancedAnalytics";
import Reports from "./pages/Reports";
import ManageIntegrations from "./pages/ManageIntegrations";
import Settings from "./pages/Settings";
import Admin from "./pages/Admin";
import Auth from "./pages/Auth";
import { useAuth } from "./hooks/useAuth";
import { RoleGate } from "./components/auth/RoleGate";
import { Loader2 } from "lucide-react";
import { PagePlaceholder } from "./components/PagePlaceholder";
import ScrollToTop from "./components/ScrollToTop";

function AppLayout({ children, showSidebar = true }: { children: React.ReactNode, showSidebar?: boolean }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-primary-container animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface">
      <TopNav />
      {showSidebar && <Sidebar />}
      <main className={showSidebar ? "lg:ml-64 pt-16 pb-24 lg:pb-8" : "pt-16"}>
        {children}
      </main>
      {!showSidebar && <Footer />}
      <BottomNav />
    </div>
  );
}

function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-surface">
      <TopNav />
      <main className="pt-16">
        {children}
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  const { user } = useAuth();

  return (
    <Router>
      <ScrollToTop />
      <Routes>
        {/* Marketing Site */}
        <Route path="/" element={<MarketingLayout><LandingPage /></MarketingLayout>} />
        <Route path="/product" element={<MarketingLayout><ProductOverview /></MarketingLayout>} />
        <Route path="/product/overview" element={<MarketingLayout><ProductOverview /></MarketingLayout>} />
        <Route path="/product/:feature" element={<MarketingLayout><ProductDetail /></MarketingLayout>} />
        
        <Route path="/solutions" element={<MarketingLayout><Solutions /></MarketingLayout>} />
        <Route path="/solutions/:type" element={<MarketingLayout><Solutions /></MarketingLayout>} />

        <Route path="/pricing" element={<AppLayout showSidebar={false}><Pricing /></AppLayout>} />
        <Route path="/demo" element={<MarketingLayout><Demo /></MarketingLayout>} />
        
        <Route path="/customers" element={<MarketingLayout><Customers /></MarketingLayout>} />
        <Route path="/customers/case-studies" element={<MarketingLayout><Customers /></MarketingLayout>} />
        
        <Route path="/compare" element={<MarketingLayout><Comparison /></MarketingLayout>} />
        <Route path="/compare/:competitor" element={<MarketingLayout><Comparison /></MarketingLayout>} />
        
        <Route path="/integrations" element={<MarketingLayout><Integrations /></MarketingLayout>} />
        <Route path="/security" element={<MarketingLayout><Security /></MarketingLayout>} />
        <Route path="/privacy" element={<MarketingLayout><Privacy /></MarketingLayout>} />
        <Route path="/terms" element={<MarketingLayout><Terms /></MarketingLayout>} />
        <Route path="/compliance" element={<MarketingLayout><Compliance /></MarketingLayout>} />
        <Route path="/docs" element={<MarketingLayout><Docs /></MarketingLayout>} />
        <Route path="/support" element={<MarketingLayout><Support /></MarketingLayout>} />
        
        <Route path="/resources" element={<MarketingLayout><Resources /></MarketingLayout>} />
        <Route path="/company" element={<MarketingLayout><Company /></MarketingLayout>} />

        {/* Auth & Onboarding */}
        <Route path="/auth/:type" element={<Auth />} />
        <Route path="/onboarding" element={<OnboardingFlow />} />
        
        {/* Admin */}
        <Route path="/admin/*" element={<AppLayout><Admin /></AppLayout>} />

        {/* Product App (Core System) */}
        <Route path="/app/dashboard" element={
          <AppLayout>
            <RoleGate role={user?.role || null} requiredPermission={{ action: 'read', resource: 'dashboard' }}>
              <Dashboard />
            </RoleGate>
          </AppLayout>
        } />
        <Route path="/app/insights" element={
          <AppLayout>
            <RoleGate role={user?.role || null} requiredPermission={{ action: 'read', resource: 'insights' }}>
              <InsightsFeed />
            </RoleGate>
          </AppLayout>
        } />
        <Route path="/app/people" element={<AppLayout><PeopleDirectory /></AppLayout>} />
        <Route path="/app/people/:id" element={<AppLayout><PeopleDetail /></AppLayout>} />
        <Route path="/app/teams" element={
          <AppLayout>
            <RoleGate role={user?.role || null} requiredPermission={{ action: 'read', resource: 'team' }}>
              <TeamAnalytics />
            </RoleGate>
          </AppLayout>
        } />
        <Route path="/app/performance" element={<AppLayout><Performance /></AppLayout>} />
        <Route path="/app/goals" element={<AppLayout><Goals /></AppLayout>} />
        <Route path="/app/feedback" element={<AppLayout><Feedback /></AppLayout>} />
        <Route path="/app/meetings" element={<AppLayout><Meetings /></AppLayout>} />
        <Route path="/app/predictions" element={<AppLayout><Predictions /></AppLayout>} />
        <Route path="/app/actions" element={
          <AppLayout>
            <RoleGate role={user?.role || null} requiredPermission={{ action: 'read', resource: 'decisions' }}>
              <DecisionEngine />
            </RoleGate>
          </AppLayout>
        } />
        <Route path="/app/analytics" element={<AppLayout><AdvancedAnalytics /></AppLayout>} />
        <Route path="/app/reports" element={<AppLayout><Reports /></AppLayout>} />
        <Route path="/app/integrations" element={<AppLayout><ManageIntegrations /></AppLayout>} />
        <Route path="/app/settings" element={<AppLayout><Settings /></AppLayout>} />
        <Route path="/app/profile" element={<AppLayout><Profile /></AppLayout>} />
        
        {/* Legacy Redirects */}
        <Route path="/dashboard" element={<Navigate to="/app/dashboard" replace />} />
        <Route path="/insights" element={<Navigate to="/app/insights" replace />} />
        <Route path="/analytics" element={<Navigate to="/app/analytics" replace />} />
        <Route path="/team" element={<Navigate to="/app/teams" replace />} />
        <Route path="/actions" element={<Navigate to="/app/actions" replace />} />
        <Route path="/profile" element={<Navigate to="/app/profile" replace />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}
