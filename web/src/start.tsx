import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

/** Called by main.tsx once the code the first page needs is in. */
export function render() {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}
