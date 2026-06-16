import React from 'react';
import ReactDOM from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import './index.css';
import './i18n/config';
import App from './App';
import { useAppStore } from './stores';

const updateSW = registerSW({ immediate: true });
if (updateSW) {
  // Optionally, we could show a toast to refresh
}

function mount() {
  const root = document.getElementById('root');
  if (!root) return;
  ReactDOM.createRoot(root).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  );
}

mount();

// Online/offline events could be wired to the store later
window.addEventListener('online', () => {
  useAppStore.getState().setOnlineStatus(true);
});
window.addEventListener('offline', () => {
  useAppStore.getState().setOnlineStatus(false);
});
