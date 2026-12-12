import { useState } from 'react';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';

export default function App() {
  const [page, setPage] = useState('landing');

  if (page === 'login') {
    return (
      <LoginPage
        onBackHome={() => setPage('landing')}
        onNavigateRegister={() => setPage('register')}
        onLoginSuccess={() => setPage('dashboard')}
      />
    );
  }

  if (page === 'register') {
    return (
      <RegisterPage
        onBackHome={() => setPage('landing')}
        onNavigateLogin={() => setPage('login')}
        onRegisterSuccess={() => setPage('dashboard')}
      />
    );
  }

  if (page === 'dashboard') {
    return <DashboardPage onBackHome={() => setPage('landing')} />;
  }

  return (
    <LandingPage
      onNavigateRegister={() => setPage('register')}
      onNavigateLogin={() => setPage('login')}
    />
  );
}
