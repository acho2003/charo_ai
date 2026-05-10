import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.tsx';
import './index.css';

// Fix for "Cannot set property fetch of #<Window> which has only a getter"
// This common issue happens when polyfills try to overwrite a read-only fetch property.
if (typeof window !== 'undefined') {
  try {
    const descriptor = Object.getOwnPropertyDescriptor(window, 'fetch');
    if (descriptor && (!descriptor.writable || !descriptor.configurable)) {
      // If it's a getter-only or not configurable, we try to redefine it if possible
      // Note: If configurable is false, this will still fail, but we catch it.
      const originalFetch = window.fetch;
      Object.defineProperty(window, 'fetch', {
        value: originalFetch,
        writable: true,
        configurable: true,
        enumerable: true
      });
    }
  } catch (e) {
    // If we can't redefine it, we just hope whatever is trying to set it handles the error
    // or we've at least tried to prevent the crash.
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
