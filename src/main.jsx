import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

window.gm_authFailure = () => {
  window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
};

const originalConsoleError = console.error;
console.error = (...args) => {
  originalConsoleError.apply(console, args);
  const message = args.map((arg) => String(arg)).join(' ');
  if (message.includes('OverQuotaMapError') || message.includes('QuotaExceededError')) {
    window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
  }
};

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('React root element was not found.');
}

createRoot(rootElement).render(<App />);
