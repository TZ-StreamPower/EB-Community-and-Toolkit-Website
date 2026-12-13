import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/app.css';
import './styles/cocreate-toolkit.css';
import './motion/motion.css';
import './styles/motion-site.css';
import './styles/a11y.css';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
