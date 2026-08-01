import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { applyDirection, site } from './site.config';
import { hydrateFromApi } from './lib/manifest';
import './styles/base.css';

applyDirection(site);

void hydrateFromApi();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
