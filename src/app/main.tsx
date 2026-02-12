import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import '@/index.css';

async function enableMocking() {
  // Only enable MSW in development
  if (import.meta.env.DEV) {
    const { worker } = await import('@/mocks/browser');
    return worker.start({
      onUnhandledRequest: 'bypass',
      serviceWorker: {
        url: '/mockServiceWorker.js',
      },
    });
  }
}

enableMocking().then(() => {
  ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
});
