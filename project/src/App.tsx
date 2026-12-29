// React hooks for managing theme
import { useEffect, useState } from 'react';

// React Router for page navigation
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';

// Common layout for internal pages
import { AppShell } from '@/components/Shell';

// Import all SkillSwap pages
import Auth from '@/pages/Auth';
import ForgotPassword from '@/pages/ForgotPassword';
import Communities from '@/pages/Communities';
import Discover from '@/pages/Discover';
import Landing from '@/pages/Landing';
import LiveRoom from '@/pages/LiveRoom';
import Messages from '@/pages/Messages';
import Profile from '@/pages/Profile';
import Settings from '@/pages/Settings';
import Whiteboard from '@/pages/Whiteboard';

// Functions to load and save theme
import { getTheme, saveTheme } from '@/services/storage';

// Temporary Matches page
const Matches = () => <div>Skill Matches</div>;

export default function App() {

  // Store current theme (light or dark)
  const [theme, setTheme] = useState<'light' | 'dark'>(
    () => getTheme()
  );

  // Run whenever the theme changes
  useEffect(() => {

    // Apply or remove dark mode
    document.documentElement.classList.toggle(
      'dark',
      theme === 'dark'
    );

    // Save selected theme
    saveTheme(theme);

  }, [theme]);

  // Switch between light and dark mode
  function toggleTheme() {
    setTheme((current) =>
      current === 'light' ? 'dark' : 'light'
    );
  }

  return (

    // Enable routing and opt into React Router v7 behaviour
    <BrowserRouter
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true
      }}
    >

      {/* Define all application routes */}
      <Routes>

        {/* Public pages */}
        <Route path="/" element={<Landing />} />

        <Route
          path="/login"
          element={<Auth mode="login" />}
        />

        <Route
          path="/signup"
          element={<Auth mode="signup" />}
        />

        <Route
          path="/forgot-password"
          element={<ForgotPassword />}
        />

        {/* Common layout for internal pages */}
        <Route
          element={
            <AppShell
              theme={theme}
              toggleTheme={toggleTheme}
            />
          }
        >

          {/* Internal application pages */}
          <Route path="/discover" element={<Discover />} />

          <Route path="/matches" element={<Matches />} />

          <Route path="/communities" element={<Communities />} />

          <Route path="/messages" element={<Messages />} />

          <Route path="/live-room" element={<LiveRoom />} />

          <Route path="/whiteboard" element={<Whiteboard />} />

          <Route path="/profile" element={<Profile />} />

          <Route path="/settings" element={<Settings />} />

        </Route>

        {/* Redirect unknown URLs to homepage */}
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>

    </BrowserRouter>
  );
}