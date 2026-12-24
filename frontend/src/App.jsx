import { useState } from 'react';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import MyFilesPage from './pages/MyFilesPage';
import SharedFilesPage from './pages/SharedFilesPage';
import PersonalProfilePage from './pages/PersonalProfilePage';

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
    return (
      <DashboardPage
        onNavigate={setPage}
        onBackHome={() => setPage('dashboard')}
        onLogout={() => setPage('landing')}
      />
    );
  }

  if (page === 'my-files') {
    return (
      <MyFilesPage
        onNavigate={setPage}
        onBackHome={() => setPage('dashboard')}
        onLogout={() => setPage('landing')}
      />
    );
  }

  if (page === 'shared-files') {
    return (
      <SharedFilesPage
        onNavigate={setPage}
        onBackHome={() => setPage('dashboard')}
        onLogout={() => setPage('landing')}
      />
    );
  }

  if (page === 'profile') {
    return (
      <PersonalProfilePage
        onNavigate={setPage}
        onBackHome={() => setPage('dashboard')}
        onLogout={() => setPage('landing')}
      />
    );
  }

  return (
    <LandingPage
      onNavigateRegister={() => setPage('register')}
      onNavigateLogin={() => setPage('login')}
    />
  );
}
