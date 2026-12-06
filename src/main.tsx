import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

if (typeof window !== 'undefined') {
  const isExtensionError = (detail: unknown): boolean => {
    const text =
      detail instanceof Error
        ? `${detail.message} ${detail.stack ?? ''}`
        : String(detail ?? '');
    return (
      text.includes('chrome-extension://') ||
      text.includes('moz-extension://') ||
      text.includes('Failed to connect to MetaMask')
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
      if (
        (event.filename &&
          (event.filename.startsWith('chrome-extension://') ||
            event.filename.startsWith('moz-extension://'))) ||
        isExtensionError(event.error ?? event.message)
      ) {
        event.preventDefault();
        event.stopImmediatePropagation();
      }
    },
    true
  );
}

createRoot(document.getElementById('root')!).render(<App />);
