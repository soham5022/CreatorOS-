import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CreatorProvider } from './context/CreatorContext';
import { ToastProvider } from './context/ToastContext';

import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { SignupPage } from './pages/SignupPage';
import { OnboardingPage } from './pages/OnboardingPage';

import { Sidebar } from './components/common/Sidebar';
import { Header } from './components/common/Header';
import { MobileNav } from './components/common/MobileNav';
import { CommandPalette } from './components/common/CommandPalette';
import { AICopilotDrawer } from './components/ai/AICopilotDrawer';

import { DashboardPage } from './pages/DashboardPage';
import { CreateStudioPage } from './pages/CreateStudioPage';
import { ContentHubPage } from './pages/ContentHubPage';
import { CalendarPage } from './pages/CalendarPage';
import { AudiencePage } from './pages/AudiencePage';
import { ProductsPage } from './pages/ProductsPage';
import { PublicStorePage } from './pages/PublicStorePage';
import { RevenuePage } from './pages/RevenuePage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { AICopilotPage } from './pages/AICopilotPage';
import { CustomersPage } from './pages/CustomersPage';
import { MediaKitPage } from './pages/MediaKitPage';
import { SettingsPage } from './pages/SettingsPage';
import { PricingPage } from './pages/PricingPage';

const MainAppContent: React.FC = () => {
  const { isOnboarded } = useAuth();
  const [viewState, setViewState] = useState<'landing' | 'login' | 'signup' | 'onboarding' | 'app' | 'public-store'>('app');
  const [activeTab, setActiveTab] = useState('dashboard');

  // Handle View state logic
  if (viewState === 'landing') {
    return <LandingPage onStartCreating={() => setViewState('onboarding')} />;
  }

  if (viewState === 'login') {
    return <LoginPage onSuccess={() => setViewState('app')} onSwitchToSignup={() => setViewState('signup')} />;
  }

  if (viewState === 'signup') {
    return <SignupPage onSuccess={() => setViewState('onboarding')} onSwitchToLogin={() => setViewState('login')} />;
  }

  if (viewState === 'onboarding' || (!isOnboarded && viewState === 'app')) {
    return <OnboardingPage onComplete={() => setViewState('app')} />;
  }

  if (viewState === 'public-store') {
    return <PublicStorePage onBackToApp={() => setViewState('app')} />;
  }

  // Application Shell Render
  const renderActivePage = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardPage setActiveTab={setActiveTab} />;
      case 'create':
        return <CreateStudioPage />;
      case 'content':
        return <ContentHubPage setActiveTab={setActiveTab} />;
      case 'calendar':
        return <CalendarPage setActiveTab={setActiveTab} />;
      case 'audience':
        return <AudiencePage />;
      case 'products':
        return <ProductsPage openPublicStore={() => setViewState('public-store')} />;
      case 'storefront':
        return <PublicStorePage onBackToApp={() => setActiveTab('dashboard')} />;
      case 'revenue':
        return <RevenuePage />;
      case 'analytics':
        return <AnalyticsPage />;
      case 'ai-copilot':
        return <AICopilotPage setActiveTab={setActiveTab} />;
      case 'customers':
        return <CustomersPage />;
      case 'media-kit':
        return <MediaKitPage />;
      case 'settings':
        return <SettingsPage />;
      case 'pricing':
        return <PricingPage onSelectPlan={() => setActiveTab('dashboard')} />;
      default:
        return <DashboardPage setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: 'var(--bg-main)' }}>
      {/* Sidebar Desktop */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Area */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <Header setActiveTab={setActiveTab} openPublicStore={() => setViewState('public-store')} />

        <main style={{ flex: 1, padding: '24px', overflowY: 'auto' }}>
          {renderActivePage()}
        </main>
      </div>

      {/* Mobile Navigation */}
      <MobileNav activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Global Command Palette */}
      <CommandPalette onNavigate={(route) => setActiveTab(route)} />

      {/* AI Copilot Side Drawer */}
      <AICopilotDrawer onNavigate={(route) => setActiveTab(route)} />
    </div>
  );
};

export default function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <CreatorProvider>
          <MainAppContent />
        </CreatorProvider>
      </AuthProvider>
    </ToastProvider>
  );
}
