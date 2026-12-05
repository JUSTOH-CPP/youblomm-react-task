import { useEffect, useState } from 'react';
import { DirectoryPage } from '@/pages/DirectoryPage';
import { LoginPage } from '@/pages/LoginPage';
import { ProfilePage } from '@/pages/ProfilePage';

function readRoute() {
  const hash = window.location.hash;
  const profileMatch = hash.match(/^#member\/(\d+)$/);
  if (profileMatch) return { page: 'profile', id: Number(profileMatch[1]) };
  return { page: 'directory' };
}

function navigate(route) {
  window.location.hash = route.page === 'profile' ? `member/${route.id}` : 'directory';
}

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(() => window.localStorage.getItem('youbloom-authenticated') === 'true');
  const [route, setRoute] = useState(readRoute);

  useEffect(() => {
    const handleNavigation = () => setRoute(readRoute());
    window.addEventListener('hashchange', handleNavigation);
    return () => window.removeEventListener('hashchange', handleNavigation);
  }, []);

  function handleLogin() {
    setIsAuthenticated(true);
    navigate({ page: 'directory' });
  }

  function handleSignOut() {
    window.localStorage.removeItem('youbloom-authenticated');
    setIsAuthenticated(false);
    navigate({ page: 'directory' });
  }

  if (!isAuthenticated) return <LoginPage onLogin={handleLogin} />;
  if (route.page === 'profile') return <ProfilePage id={route.id} onBack={() => navigate({ page: 'directory' })} onSignOut={handleSignOut} />;
  return <DirectoryPage onOpenProfile={(id) => navigate({ page: 'profile', id })} onSignOut={handleSignOut} />;
}

export default App;
