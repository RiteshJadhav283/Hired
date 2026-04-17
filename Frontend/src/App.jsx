import { Routes, Route } from 'react-router-dom';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import OnboardingPage from './pages/OnboardingPage';
import HomeHubPage from './pages/HomeHubPage';
import SwipeDiscoveryPage from './pages/SwipeDiscoveryPage';
import CareerCopilotPage from './pages/CareerCopilotPage';
import DashboardPage from './pages/DashboardPage';

const WorkspaceLayout = ({ children }) => (
  <div style={{ display: 'flex', height: '100vh', overflow: 'hidden', background: 'var(--bg)' }}>
    <Sidebar />
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <Header />
      <main style={{ flex: 1, padding: '32px 48px', overflowY: 'auto' }}>
        {children}
      </main>
    </div>
  </div>
);

function App() {
  return (
    <Routes>
      {/* Public Pages */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/auth" element={<AuthPage />} />
      
      {/* Workspace Pages */}
      <Route path="/onboarding" element={<WorkspaceLayout><OnboardingPage /></WorkspaceLayout>} />
      <Route path="/home" element={<WorkspaceLayout><HomeHubPage /></WorkspaceLayout>} />
      <Route path="/swipe" element={<WorkspaceLayout><SwipeDiscoveryPage /></WorkspaceLayout>} />
      <Route path="/copilot" element={<WorkspaceLayout><CareerCopilotPage /></WorkspaceLayout>} />
      <Route path="/dashboard" element={<WorkspaceLayout><DashboardPage /></WorkspaceLayout>} />
    </Routes>
  )
}

export default App
