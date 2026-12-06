import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

if (typeof window !== 'undefined') {
  const isExtensionError = (detail: unknown, filename?: string): boolean => {
    if (
      filename &&
      /^(chrome|moz|safari-web|ms-browser)-extension:\/\//i.test(filename)
    ) {
      return true;
    }
    let text = '';
    if (typeof detail === 'string') {
      text = detail;
    } else if (detail && typeof detail === 'object') {
      const obj = detail as { message?: unknown; stack?: unknown; name?: unknown };
      text = [obj.name, obj.message, obj.stack].filter(Boolean).join(' ');
      if (!text) {
        try {
          text = JSON.stringify(detail);
        } catch {
          text = String(detail);
        }
      }
    } else {
      text = String(detail ?? '');
    }
    return /chrome-extension:\/\/|moz-extension:\/\/|safari-web-extension:\/\/|Failed to connect to MetaMask/i.test(
      text
    );
  };

  window.addEventListener(
    'unhandledrejection',
    (event) => {
      if (isExtensionError(event.reason)) {
        event.preventDefault();
        event.stopImmediatePropagation();
      }
    },
    true
  );

  window.addEventListener(
    'error',
    (event) => {
      if (isExtensionError(event.error ?? event.message, event.filename)) {
        event.preventDefault();
        event.stopImmediatePropagation();
      }
    },
    true
  );
}

createRoot(document.getElementById('root')!).render(<App />);
