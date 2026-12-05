import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { GameProvider } from './hooks/useGame';
import App from './app/App';
import './styles/tokens.css';
import './styles/base.css';
import './styles/components.css';
import './styles/menu.css';
import './styles/game.css';
import './styles/panels.css';
import './styles/screens.css';

/**
 * Build identifier used to version the service worker cache. In production the entry chunk's
 * file name contains Vite's content hash, so it changes with every build that changes code.
 */
const BUILD_ID: string = (import.meta.env.VITE_BUILD_ID as string | undefined)
  ?? new URL(import.meta.url).pathname.split('/').pop()?.replace(/\.js$/, '')
  ?? 'dev';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <GameProvider>
      <App />
    </GameProvider>
  </StrictMode>,
);

// Offline support (production only). Relative URL keeps it working in any GitHub Pages subdirectory.
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register(`./sw.js?v=${encodeURIComponent(BUILD_ID)}`).catch(() => { /* offline support is optional */ });
  });
}
