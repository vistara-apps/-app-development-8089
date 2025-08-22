import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import HomePage from './pages/HomePage';
import StakingPage from './pages/StakingPage';
import PresalesPage from './pages/PresalesPage';
import AutomationPage from './pages/AutomationPage';
import DashboardPage from './pages/DashboardPage';
import { NotificationProvider } from './hooks/useNotification';
import NotificationContainer from './components/ui/NotificationContainer';
import { useNotification } from './hooks/useNotification';
import { ThemeProvider } from './hooks/useTheme';

// Component to render notifications
const NotificationHandler = () => {
  const { notifications, hideNotification } = useNotification();
  return <NotificationContainer notifications={notifications} onClose={hideNotification} />;
};

function App() {
  return (
    <ThemeProvider>
      <NotificationProvider>
        <Router>
          <div className="min-h-screen flex flex-col bg-background dark:bg-background-dark transition-colors">
            <Header />
            <main className="flex-1 pb-8">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/staking" element={<StakingPage />} />
                <Route path="/presales" element={<PresalesPage />} />
                <Route path="/automation" element={<AutomationPage />} />
                <Route path="/dashboard" element={<DashboardPage />} />
              </Routes>
            </main>
            <Footer />
            <NotificationHandler />
          </div>
        </Router>
      </NotificationProvider>
    </ThemeProvider>
  );
}

export default App;
