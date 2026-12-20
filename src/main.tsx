import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';

// Conditionally load popover polyfill only when native support is missing
if (!Object.hasOwn(HTMLElement.prototype, 'popover')) {
  const polyfillUrl = 'https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js';
  void import(/* @vite-ignore */ polyfillUrl).catch(() => {
    // Optional progressive enhancement
  });
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
