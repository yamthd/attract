import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
// Base styles first, so page styles can override the UI kit.
import './styles/global.css';
import './ui/ui.css';
import App from './App';
import { startCloud } from './store/cloud';

// A link that ends in `#add` (the Home Screen widget) goes straight to adding an idea.
if (window.location.hash === '#add') window.location.replace('#/studio?add=1');

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <App />
    </HashRouter>
  </StrictMode>,
);

void startCloud();
