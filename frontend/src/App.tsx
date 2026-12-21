import { useEffect, useState } from 'react';
import { getApplications } from './api/applications';
import ApplicationsTable from './components/ApplicationsTable/ApplicationsTable.tsx';
import type { Application } from './types/application';
import './App.css';

function App() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    async function loadApplications() {
      try {
        const data = await getApplications();
        setApplications(data);
      } catch {
        setError('Bewerbungen konnten nicht geladen werden.');
      } finally {
        setIsLoading(false);
      }
    }

    loadApplications();
  }, []);

  return (
    <main className="app-container" data-theme={isDarkMode ? 'dark' : 'light'}>
      <div className="app-topbar">
        <span className="app-label">APPLICATION TRACKER</span>

        <button className="theme-toggle" type="button" onClick={() => setIsDarkMode(!isDarkMode)}>
          {isDarkMode ? 'Light Mode' : 'Dark Mode'}
        </button>
      </div>

      <header className="app-header">
        <h1>Meine Bewerbungen</h1>
        <p>Behalte den Überblick über deine Bewerbungen und deinen Bewerbungsprozess.</p>
      </header>

      {isLoading && <p>Bewerbungen werden geladen...</p>}

      {error && <p>{error}</p>}

      {!isLoading && !error && applications.length === 0 && (
        <p>Du hast noch keine Bewerbungen angelegt.</p>
      )}

      {!isLoading && !error && applications.length > 0 && (
        <>
          <p className="application-count">{applications.length} Bewerbungen gefunden</p>
          <ApplicationsTable applications={applications} />
        </>
      )}
    </main>
  );
}

export default App;
