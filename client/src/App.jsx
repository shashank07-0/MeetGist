import { useState, useEffect } from 'react';
import { BookOpen, LogOut, Sun, Moon } from 'lucide-react';
import LandingPage from './components/LandingPage';
import AuthPage from './components/AuthPage';
import LiveMeetingRoom from './components/LiveMeetingRoom';
import PastMeetings from './components/PastMeetings';

export default function App() {
  const [user, setUser] = useState(null);
  const [showAuth, setShowAuth] = useState(false);
  const [view, setView] = useState('live');
  const [newlySaved, setNewlySaved] = useState(null);
  const [theme, setTheme] = useState(
    () => localStorage.getItem('meetgist_theme') || 'light'
  );

  useEffect(() => {
    const savedUser = localStorage.getItem('meetgist_user');
    const token = localStorage.getItem('meetgist_token');
    if (savedUser && token) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('meetgist_theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  const handleLogout = () => {
    localStorage.removeItem('meetgist_token');
    localStorage.removeItem('meetgist_user');
    setUser(null);
    setShowAuth(false);
  };

  if (!user) {
    if (!showAuth) {
      return (
        <LandingPage
          onGetStarted={() => setShowAuth(true)}
          onSignIn={() => setShowAuth(true)}
          theme={theme}
          onToggleTheme={toggleTheme}
        />
      );
    }
    return <AuthPage onAuth={setUser} />;
  }

  const initials = (user.name || 'U')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');

  return (
    <div className="min-h-screen flex bg-canvas text-on-canvas transition-colors duration-200">
      {/* Stitch Left Navigation Sidebar */}
      <aside className="w-[220px] shrink-0 bg-surface-subtle border-r border-border flex flex-col justify-between p-4 sticky top-0 h-screen transition-colors duration-200">
        <div className="flex flex-col gap-6">
          <button
            type="button"
            onClick={() => {
              setView('live');
              setNewlySaved(null);
            }}
            className="flex items-center gap-2 px-2 py-1 group cursor-pointer text-left"
          >
            <span className="w-6 h-6 rounded-[4px] bg-accent text-on-accent inline-flex items-center justify-center shrink-0 transition-transform duration-150 group-hover:scale-105">
              <svg className="w-3.5 h-3.5" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 12V4l5 4 5-4v8" />
              </svg>
            </span>
            <span className="text-[15px] font-semibold text-on-surface tracking-tight">MeetGist</span>
          </button>

          <nav aria-label="Primary" className="flex flex-col gap-1">
            <button
              type="button"
              onClick={() => {
                setView('live');
                setNewlySaved(null);
              }}
              className={`w-full flex items-center gap-2 px-2.5 py-2 rounded-[6px] text-[13px] font-medium transition-colors cursor-pointer ${
                view === 'live'
                  ? 'bg-surface border border-border text-on-surface'
                  : 'border border-transparent text-on-surface-subtle hover:text-on-surface hover:bg-surface'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-recording rec-pulse shrink-0" />
              <span>Live Meeting</span>
            </button>

            <button
              type="button"
              onClick={() => setView('history')}
              className={`w-full flex items-center gap-2 px-2.5 py-2 rounded-[6px] text-[13px] font-medium transition-colors cursor-pointer ${
                view === 'history'
                  ? 'bg-surface border border-border text-on-surface'
                  : 'border border-transparent text-on-surface-subtle hover:text-on-surface hover:bg-surface'
              }`}
            >
              <BookOpen className="w-4 h-4 text-muted shrink-0" />
              <span>Meetings</span>
            </button>
          </nav>
        </div>

        <div className="pt-4 border-t border-border flex items-center justify-between gap-2 px-1">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-7 h-7 rounded-[6px] bg-accent-subtle text-on-accent-subtle border border-border inline-flex items-center justify-center text-[12px] font-medium shrink-0">
              {initials}
            </span>
            <div className="flex flex-col min-w-0">
              <span className="text-[12px] font-medium text-on-surface truncate">{user.name}</span>
              <span className="text-[11px] text-on-surface-subtle truncate">Workspace</span>
            </div>
          </div>

          <div className="flex items-center gap-0.5 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="p-1.5 rounded-[6px] text-muted hover:text-on-surface hover:bg-surface transition-colors cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={handleLogout}
              aria-label="Log out"
              title="Log out"
              className="p-1.5 rounded-[6px] text-muted hover:text-on-surface hover:bg-surface transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      <main className="flex-1 min-w-0 px-8 py-6">
        {view === 'live' ? (
          <LiveMeetingRoom
            onMeetingSaved={(saved) => {
              setNewlySaved(saved);
              setView('history');
            }}
          />
        ) : (
          <PastMeetings initialSelected={newlySaved} />
        )}
      </main>
    </div>
  );
}