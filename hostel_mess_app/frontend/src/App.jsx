import { useCallback, useEffect, useState } from 'react';
import Sidebar from './components/Sidebar';
import ToastContainer from './components/ToastContainer';
import Dashboard from './pages/Dashboard';
import ManageData from './pages/ManageData';
import Reports from './pages/Reports';

export default function App() {
  const [activeTab, setActiveTab] = useState('dash');
  const [dark, setDark] = useState(() => window.matchMedia('(prefers-color-scheme: dark)').matches);
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : '';
  }, [dark]);

  const addToast = useCallback((msg, type = 'ok') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, msg, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  }, []);

  return (
    <div className="app-shell">
      <Sidebar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onToggleTheme={() => setDark((d) => !d)}
      />

      <main id="view">
        {activeTab === 'dash' && <Dashboard dark={dark} onToast={addToast} />}
        {activeTab === 'reports' && <Reports dark={dark} onToast={addToast} />}
        {activeTab === 'manage' && <ManageData onToast={addToast} />}
      </main>

      <ToastContainer toasts={toasts} />
    </div>
  );
}
