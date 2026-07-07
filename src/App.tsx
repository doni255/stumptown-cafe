import { useState, useEffect } from 'react';
import { CafePage } from './CafePage';
import { UninotePage } from './UninotePage';
import { MeetingsDashboard } from './MeetingsDashboard';
import './App.css';

function App() {
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  useEffect(() => {
    const handleLocationChange = () => {
      setCurrentPath(window.location.pathname);
      // Scroll to top when changing paths
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };

    // Listen to custom popstate events
    window.addEventListener('popstate', handleLocationChange);
    return () => window.removeEventListener('popstate', handleLocationChange);
  }, []);

  const navigateTo = (path: string) => {
    window.history.pushState({}, '', path);
    setCurrentPath(path);
  };

  // Render correct page component based on the URL path
  if (currentPath === '/uninote') {
    return <UninotePage onNavigate={navigateTo} />;
  }

  if (currentPath === '/meetings') {
    return <MeetingsDashboard onNavigate={navigateTo} />;
  }

  // Default path serves the Stumptown Cafe landing page
  return <CafePage onNavigate={navigateTo} />;
}

export default App;
