import { Routes, Route } from 'react-router-dom';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import OnboardingPage from './pages/OnboardingPage';
import HomeHubPage from './pages/HomeHubPage';
import SwipeDiscoveryPage from './pages/SwipeDiscoveryPage';
import CareerCopilotPage from './pages/CareerCopilotPage';
import DashboardPage from './pages/DashboardPage';

function App() {
  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
      <Sidebar />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <Header />
        <main style={{ flex: 1, padding: '32px 48px', overflowY: 'auto' }}>
          <Routes>
            <Route path="/" element={<OnboardingPage />} />
            <Route path="/home" element={<HomeHubPage />} />
            <Route path="/swipe" element={<SwipeDiscoveryPage />} />
            <Route path="/copilot" element={<CareerCopilotPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}

export default App
