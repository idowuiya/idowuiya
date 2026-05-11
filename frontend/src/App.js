import React from 'react';
import './App.css';
import { LanguageProvider } from './i18n/LanguageContext';
import { AppProvider, useApp } from './state/AppContext';

import AuthScreen from './screens/AuthScreen';
import OnboardScreen from './screens/OnboardScreen';
import MainApp from './screens/MainApp';
import InstallPrompt from './components/InstallPrompt';

const Router = () => {
  const { state } = useApp();
  if (!state.authed) return <AuthScreen />;
  if (!state.onboarded) return <OnboardScreen />;
  return <MainApp />;
};

function App() {
  return (
    <div className="App">
      <LanguageProvider>
        <AppProvider>
          <Router />
          <InstallPrompt />
        </AppProvider>
      </LanguageProvider>
    </div>
  );
}

export default App;
