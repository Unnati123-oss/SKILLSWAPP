import { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppShell } from '@/components/Shell';
import Auth from '@/pages/Auth';
import Communities from '@/pages/Communities';
import Discover from '@/pages/Discover';
import Landing from '@/pages/Landing';
import LiveRoom from '@/pages/LiveRoom';
import Messages from '@/pages/Messages';
import Profile from '@/pages/Profile';
import Settings from '@/pages/Settings';
import Whiteboard from '@/pages/Whiteboard';
import { getTheme, saveTheme } from '@/services/storage';

// Temporary Matches page to avoid the export error
const Matches = () => (
  <div className="p-6">
    <h1 className="text-3xl font-bold">Skill Matches</h1>
    <p>Find people who match your skills and learning goals.</p>
  </div>
);

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => getTheme());

  // Apply and save the selected theme
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    saveTheme(theme);
  }, [theme]);

  // Switch between light and dark mode
  function toggleTheme() {
    setTheme((current) => current === 'light' ? 'dark' : 'light');
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Auth mode="login" />} />
        <Route path="/signup" element={<Auth mode="signup" />} />

        <Route element={<AppShell theme={theme} toggleTheme={toggleTheme} />}>
          <Route path="/discover" element={<Discover />} />
          <Route path="/matches" element={<Matches />} />
          <Route path="/communities" element={<Communities />} />
          <Route path="/messages" element={<Messages />} />
          <Route path="/live-room" element={<LiveRoom />} />
          <Route path="/whiteboard" element={<Whiteboard />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}