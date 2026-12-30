import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import LandingScreen from './src/screens/LandingScreen';
import LoginScreen from './src/screens/LoginScreen';
import { LOGIN_ROLES } from './src/constants/loginThemes';

export default function App() {
  const [showLanding, setShowLanding] = useState(true);
  const [role, setRole] = useState('engineer');
  const activeTheme = LOGIN_ROLES[role] || LOGIN_ROLES.engineer;

  if (showLanding) {
    return (
      <>
        <StatusBar style="dark" />
        <LandingScreen onContinue={() => setShowLanding(false)} />
      </>
    );
  }

  return (
    <>
      <StatusBar style={activeTheme.statusBarStyle} />
      <LoginScreen initialRole={role} onRoleChange={setRole} />
    </>
  );
}
