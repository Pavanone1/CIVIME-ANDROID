import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import LoginScreen from './src/screens/LoginScreen';
import { LOGIN_ROLES } from './src/constants/loginThemes';

export default function App() {
  const [role, setRole] = useState('engineer');
  const activeTheme = LOGIN_ROLES[role] || LOGIN_ROLES.engineer;

  return (
    <>
      <StatusBar style={activeTheme.statusBarStyle} />
      <LoginScreen initialRole={role} onRoleChange={setRole} />
    </>
  );
}
