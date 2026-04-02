import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import LandingPage from '@/components/LandingPage';
import AuthPage from '@/components/AuthPage';
import Dashboard from '@/components/Dashboard';
import AttendanceMarker from '@/components/AttendanceMarker';
import type { UserProfile } from '@/lib/mockData';

const Index = () => {
  const [view, setView] = useState<'landing' | 'auth' | 'dashboard'>('landing');
  const [user, setUser] = useState<UserProfile | null>(null);
  const [showScanner, setShowScanner] = useState(false);

  const handleLogin = (loggedInUser: UserProfile) => {
    setUser(loggedInUser);
    setView('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setView('landing');
  };

  const handleAttendanceSuccess = () => {
    setShowScanner(false);
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#00f2ff', '#bc13fe', '#ffffff']
    });
  };

  return (
    <div className="antialiased bg-background text-foreground min-h-screen">
      <AnimatePresence mode="wait">
        {view === 'landing' && (
          <motion.div key="landing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <LandingPage onGetStarted={() => setView('auth')} />
          </motion.div>
        )}
        {view === 'auth' && (
          <motion.div key="auth" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <AuthPage onLogin={handleLogin} onBack={() => setView('landing')} />
          </motion.div>
        )}
        {view === 'dashboard' && user && (
          <motion.div key="dashboard" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <Dashboard user={user} onLogout={handleLogout} onMarkAttendance={() => setShowScanner(true)} />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showScanner && user && (
          <AttendanceMarker
            user={user}
            onClose={() => setShowScanner(false)}
            onSuccess={handleAttendanceSuccess}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default Index;
