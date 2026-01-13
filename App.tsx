
import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useAppContext } from './providers/AppContext';

// Screens
import OnboardingScreen from './screens/onboarding_screen';
import MoodCheckinScreen from './screens/mood_checkin_screen';
import SupportChoiceScreen from './screens/support_choice_screen';
import ComfortScreen from './screens/comfort_screen';
import BreathingScreen from './screens/breathing_screen';
import ReflectionScreen from './screens/reflection_screen';
import HistoryScreen from './screens/history_screen';
import ResourcesScreen from './screens/resources_screen';
import SettingsScreen from './screens/settings_screen';

// Layout Wrapper
import Layout from './components/Layout';

const AppRoutes = () => {
  const { state } = useAppContext();

  return (
    <Routes>
      <Route path="/" element={!state.hasOnboarded ? <OnboardingScreen /> : <Navigate to="/mood-checkin" />} />
      <Route path="/mood-checkin" element={<Layout><MoodCheckinScreen /></Layout>} />
      <Route path="/support-choice" element={<Layout><SupportChoiceScreen /></Layout>} />
      <Route path="/comfort" element={<Layout><ComfortScreen /></Layout>} />
      <Route path="/breathing" element={<Layout><BreathingScreen /></Layout>} />
      <Route path="/reflection" element={<Layout><ReflectionScreen /></Layout>} />
      <Route path="/history" element={<Layout><HistoryScreen /></Layout>} />
      <Route path="/resources" element={<Layout><ResourcesScreen /></Layout>} />
      <Route path="/settings" element={<Layout><SettingsScreen /></Layout>} />
    </Routes>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <HashRouter>
        <AppRoutes />
      </HashRouter>
    </AppProvider>
  );
};

export default App;
